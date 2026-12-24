'use client'
// Panneau « Un problème de nuisibles ? » en bas à droite, sur toutes les pages (06/12/2026, demande de l'utilisateur,
// inspiré du panneau de rappel vu chez un concurrent). Il suit le défilement, s'ouvre une seule fois par visite au bout
// de 4 secondes et se replie seul 5 secondes plus tard, puis le client peut le réduire : il reste alors une pastille « Appeler / Être rappelé » en bas à droite.
// Le formulaire de rappel part par e-mail (lib/envoi-formulaire.ts).
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Phone, PhoneCall, X, ChevronDown, CheckCircle2, MessageCircle, Clock, BadgeCheck, Zap, ArrowLeft } from '@/components/icones'
import { envoyerDemande, telValide, lienSecours, type Demande } from '@/lib/envoi-formulaire'
import { NUISIBLES, nuisibleDeLaPage } from '@/components/FormulaireDemande'
import { lienWa } from '@/components/LienWhatsApp'

const ACCENT = '#E8441A'
const JAUNE = '#F5B400'
const VERT = '#0E7A3E'
const champ = { background: 'rgba(255,255,255,0.08)', border: '1.5px solid rgba(255,255,255,0.22)' }
const CHAMP = 'w-full min-w-0 rounded-xl px-4 py-3.5 text-[17px] font-normal text-white placeholder-white/45 focus:outline-none focus:ring-2 focus:ring-[#F0562A]'
const LABEL = 'grid gap-2 text-[15px] font-bold min-w-0'
const CRENEAUX = ['Dès que possible', 'Ce matin', 'Cet après-midi', 'Ce soir', 'Demain']
// Trois repères en couleur sous le texte d'accueil
const REPERES = [
  { Icone: Clock, texte: '7j/7', couleur: '#F5B400' },
  { Icone: BadgeCheck, texte: 'Devis gratuit', couleur: '#3DDC84' },
  { Icone: Zap, texte: 'Réponse en 5 min', couleur: '#F0562A' },
]

export default function RappelFlottant() {
  const chemin = usePathname() ?? ''
  const [ouvert, setOuvert] = useState(false)
  const [vue, setVue] = useState<'accueil' | 'form' | 'secours' | 'ok'>('accueil')
  const [nom, setNom] = useState('')
  const [tel, setTel] = useState('')
  const [ville, setVille] = useState('')
  const [nuisible, setNuisible] = useState('')
  const [creneau, setCreneau] = useState('Dès que possible')
  const [piege, setPiege] = useState('')
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [secours, setSecours] = useState<Demande | null>(null)
  const premierChamp = useRef<HTMLInputElement>(null)

  // Ouverture automatique une seule fois par visite : le panneau s'ouvre 4 secondes après l'arrivée sur le site,
  // reste 5 secondes, puis se replie tout seul en pastille (07/12/2026, demande de l'utilisateur).
  // Si le visiteur le survole, clique ou tape dedans, il reste ouvert.
  const fermetureAuto = useRef<ReturnType<typeof setTimeout> | null>(null)
  const annulerFermetureAuto = () => {
    if (fermetureAuto.current) { clearTimeout(fermetureAuto.current); fermetureAuto.current = null }
  }
  useEffect(() => {
    // Pas d'ouverture automatique sur téléphone : un panneau qui couvre l'écran gêne la lecture (et Google le pénalise)
    if (window.innerWidth < 768) return
    try {
      if (sessionStorage.getItem('rappel-vu')) return
    } catch { return }
    const t = setTimeout(() => {
      setOuvert(true)
      try { sessionStorage.setItem('rappel-vu', '1') } catch { /* navigation privée */ }
      fermetureAuto.current = setTimeout(() => { fermetureAuto.current = null; setOuvert(false) }, 5000)
    }, 4000)
    return () => { clearTimeout(t); annulerFermetureAuto() }
  }, [])

  // Les boutons « Être rappelé » du site peuvent ouvrir directement le formulaire
  useEffect(() => {
    const f = () => { annulerFermetureAuto(); setOuvert(true); setVue('form') }
    window.addEventListener('ouvrirRappel', f)
    return () => window.removeEventListener('ouvrirRappel', f)
  }, [])

  useEffect(() => { setNuisible((n) => n || nuisibleDeLaPage(chemin)) }, [chemin])
  useEffect(() => { if (vue === 'form') premierChamp.current?.focus() }, [vue])
  useEffect(() => {
    if (!ouvert) return
    const echap = (e: KeyboardEvent) => { if (e.key === 'Escape') setOuvert(false) }
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [ouvert])

  async function valider(e: React.FormEvent) {
    e.preventDefault()
    if (!nom.trim()) return setErreur('Indiquez votre nom.')
    if (!telValide(tel)) return setErreur('Indiquez un numéro à 10 chiffres pour que nous puissions vous rappeler.')
    setErreur('')
    setEnvoi(true)
    const d: Demande = { origine: 'Panneau de rappel', nom: nom.trim(), telephone: tel.trim(), ville: ville.trim(), nuisible, creneau, page: chemin, piege }
    const ok = await envoyerDemande(d)
    setEnvoi(false)
    if (ok) { setSecours(null); setVue('ok') }
    else { setSecours(d); setVue('secours') }
  }

  const bas = 'calc(14px + env(safe-area-inset-bottom, 0px))'
  const droite = 'calc(14px + env(safe-area-inset-right, 0px))'

  if (!ouvert) {
    return (
      <div className="fixed z-[60] flex items-stretch rounded-full overflow-hidden" style={{ right: droite, bottom: bas, boxShadow: '0 10px 32px rgba(0,0,0,0.55)', border: '1.5px solid rgba(255,255,255,0.16)' }}>
        <a href="tel:+33768077219" aria-label="Appeler le 07 68 07 72 19" className="flex items-center gap-2.5 pl-3 pr-4 sm:pr-5 py-2.5 font-black text-white text-[19px]" style={{ background: '#141414' }}>
          <span className="flex items-center justify-center w-10 h-10 rounded-full" style={{ background: JAUNE }}><Phone className="w-5 h-5" style={{ color: '#111' }} aria-hidden="true" /></span>
          <span className="hidden sm:inline">07 68 07 72 19</span>
        </a>
        <button type="button" onClick={() => { setOuvert(true); setVue('form') }} className="flex items-center gap-2.5 pl-5 pr-6 py-2.5 font-black text-white text-[19px] hover:brightness-110" style={{ background: ACCENT }}>
          <PhoneCall className="w-5 h-5" aria-hidden="true" /> Être rappelé
        </button>
      </div>
    )
  }

  const accueil = vue === 'accueil'
  return (
    <div role="dialog" aria-modal="false" aria-labelledby="rappel-titre"
      onPointerEnter={annulerFermetureAuto} onPointerDown={annulerFermetureAuto} onFocusCapture={annulerFermetureAuto}
      className="fixed z-[60] rounded-3xl text-white overflow-y-auto overflow-x-hidden"
      style={{ right: droite, bottom: bas, width: 'min(440px, calc(100vw - 28px))', maxHeight: 'calc(100dvh - 28px)', background: '#111', border: '1.5px solid rgba(232,68,26,0.55)', boxShadow: '0 24px 70px rgba(0,0,0,0.7)' }}>

      {/* Bandeau orange : titre de la vue en cours */}
      <div className={`relative px-6 sm:px-7 ${accueil ? 'pt-6 pb-6' : 'pt-5 pb-5'}`} style={{ background: `linear-gradient(135deg, ${ACCENT} 0%, #B8330D 100%)` }}>
        <button type="button" onClick={() => setOuvert(false)} aria-label="Réduire le panneau"
          className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center hover:bg-black/40" style={{ background: 'rgba(0,0,0,0.28)' }}>
          {accueil ? <ChevronDown className="w-6 h-6" aria-hidden="true" /> : <X className="w-6 h-6" aria-hidden="true" />}
        </button>
        {accueil && (
          <>
            <p id="rappel-titre" className="text-[27px] font-black leading-tight pr-14">Un problème de nuisibles ?</p>
            <p className="text-[21px] font-black leading-snug mt-1.5" style={{ color: '#FFE08A' }}>Nous vous rappelons.</p>
          </>
        )}
        {vue === 'form' && (
          <>
            <p id="rappel-titre" className="text-[24px] font-black leading-tight pr-14">Être rappelé gratuitement</p>
            <p className="text-[16px] font-semibold leading-snug mt-1.5 pr-10">Laissez votre numéro, un technicien vous rappelle.</p>
          </>
        )}
        {vue === 'secours' && <p id="rappel-titre" className="text-[24px] font-black leading-tight pr-14">Dernière étape</p>}
        {vue === 'ok' && <p id="rappel-titre" className="text-[24px] font-black leading-tight pr-14">Demande bien reçue</p>}
      </div>

      <div className="p-6 sm:p-7">
        {accueil && (
          <div className="grid gap-6">
            <p className="text-[17px] leading-relaxed text-white/90">Punaises de lit, rats, souris, cafards, nid de frelons : un technicien Certibiocide vous conseille et vous donne le prix, <strong className="text-white">gratuitement</strong>.</p>
            <ul className="grid grid-cols-3 gap-2.5">
              {REPERES.map(({ Icone, texte, couleur }) => (
                <li key={texte} className="flex flex-col items-center justify-center gap-2 rounded-2xl px-2 py-3.5 text-center text-[14px] font-bold leading-tight" style={{ background: `${couleur}1F`, border: `1.5px solid ${couleur}66` }}>
                  <Icone className="w-6 h-6" style={{ color: couleur }} aria-hidden="true" />{texte}
                </li>
              ))}
            </ul>
            <div className="grid gap-3.5">
              <a href="tel:+33768077219" className="flex items-center justify-center gap-3 rounded-2xl px-4 py-4 font-black hover:brightness-105" style={{ background: JAUNE, color: '#111' }}>
                <Phone className="w-6 h-6" aria-hidden="true" />
                <span className="text-[22px] leading-none">07 68 07 72 19</span>
              </a>
              <button type="button" onClick={() => setVue('form')} className="flex items-center justify-center gap-3 rounded-2xl px-4 py-4 font-black text-white text-[20px] leading-none hover:brightness-110" style={{ background: ACCENT }}>
                <PhoneCall className="w-6 h-6" aria-hidden="true" />Être rappelé
              </button>
              <a href={lienWa()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 rounded-2xl px-4 py-4 font-bold text-white text-[17px] leading-none hover:brightness-110" style={{ background: VERT }}>
                <MessageCircle className="w-6 h-6" aria-hidden="true" />Envoyer une photo sur WhatsApp
              </a>
            </div>
          </div>
        )}

        {vue === 'form' && (
          <form onSubmit={valider} noValidate className="grid gap-4 sm:gap-5">
            <input type="text" name="_honey" value={piege} onChange={(e) => setPiege(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <label htmlFor="rappel-nom" className={LABEL}>Votre nom
              <input id="rappel-nom" ref={premierChamp} autoComplete="name" value={nom} onChange={(e) => setNom(e.target.value)} className={CHAMP} style={champ} placeholder="Votre nom" />
            </label>
            <label htmlFor="rappel-tel" className={LABEL}>Votre téléphone
              <input id="rappel-tel" type="tel" inputMode="tel" autoComplete="tel" value={tel} onChange={(e) => setTel(e.target.value)} className={CHAMP} style={champ} placeholder="06 12 34 56 78" />
            </label>
            <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
              <label htmlFor="rappel-ville" className={LABEL}><span className="sm:hidden">Votre ville</span><span className="hidden sm:inline">Ville ou code postal</span>
                <input id="rappel-ville" autoComplete="address-level2" value={ville} onChange={(e) => setVille(e.target.value)} className={CHAMP} style={champ} placeholder="Ex. Créteil" />
              </label>
              <label htmlFor="rappel-nuisible" className={LABEL}>Nuisible
                <select id="rappel-nuisible" value={nuisible} onChange={(e) => setNuisible(e.target.value)} className={CHAMP} style={champ}>
                  <option value="" className="text-black">Choisir</option>
                  {NUISIBLES.map((n) => <option key={n} value={n} className="text-black">{n}</option>)}
                </select>
              </label>
            </div>
            <fieldset className="grid gap-2.5 min-w-0">
              <legend className="text-[15px] font-bold mb-2.5">Quand vous rappeler ?</legend>
              <div className="flex flex-wrap gap-2.5">
                {CRENEAUX.map((c) => {
                  const actif = creneau === c
                  return (
                    <button key={c} type="button" aria-pressed={actif} onClick={() => setCreneau(c)} className="rounded-full px-4 py-2.5 text-[15px] font-bold"
                      style={actif ? { background: JAUNE, color: '#111', border: `1.5px solid ${JAUNE}` } : { background: 'rgba(255,255,255,0.06)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.22)' }}>
                      {c}
                    </button>
                  )
                })}
              </div>
            </fieldset>
            {erreur && <p role="alert" className="text-[15px] font-bold rounded-xl px-4 py-3" style={{ color: '#FFC2B0', background: 'rgba(232,68,26,0.16)', border: '1.5px solid rgba(232,68,26,0.45)' }}>{erreur}</p>}
            <button type="submit" disabled={envoi} className="flex items-center justify-center gap-3 rounded-2xl px-4 py-4 font-black text-white text-[20px] leading-none hover:brightness-110 disabled:opacity-60" style={{ background: ACCENT }}>
              <PhoneCall className="w-6 h-6" aria-hidden="true" /> {envoi ? 'Envoi…' : 'Être rappelé'}
            </button>
            <p className="text-[14px] text-white/70 leading-relaxed">Vos coordonnées servent uniquement à vous rappeler. <a href="/politique-de-confidentialite" className="underline">Confidentialité</a>. Vous préférez appeler ? <a href="tel:+33768077219" className="underline font-bold text-white">07 68 07 72 19</a></p>
          </form>
        )}

        {/* L'envoi par e-mail n'a pas abouti : la même demande, déjà écrite, part en un geste par WhatsApp ou SMS */}
        {vue === 'secours' && secours && (
          <div className="grid gap-5" role="status">
            <p className="text-[17px] leading-relaxed text-white/90"><strong className="text-white">Votre demande est prête, {secours.nom}.</strong> Choisissez comment nous l’envoyer : le message est déjà écrit, il ne reste qu’à appuyer sur « envoyer ».</p>
            <div className="grid gap-3.5">
              <a href={lienSecours(secours, 'wa')} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 rounded-2xl px-4 py-4 font-black text-white text-[18px] sm:text-[20px] whitespace-nowrap leading-none hover:brightness-110" style={{ background: VERT }}>
                <MessageCircle className="w-6 h-6" aria-hidden="true" />Envoyer par WhatsApp
              </a>
              <a href={lienSecours(secours, 'sms')} className="flex items-center justify-center gap-3 rounded-2xl px-4 py-4 font-black text-white text-[18px] sm:text-[20px] whitespace-nowrap leading-none hover:brightness-110" style={{ background: '#B8330D' }}>
                <MessageCircle className="w-6 h-6" aria-hidden="true" />Envoyer par SMS
              </a>
              <a href="tel:+33768077219" className="flex items-center justify-center gap-3 rounded-2xl px-4 py-4 font-black hover:brightness-105" style={{ background: JAUNE, color: '#111' }}>
                <Phone className="w-6 h-6" aria-hidden="true" /><span className="text-[22px] leading-none">07 68 07 72 19</span>
              </a>
            </div>
            <button type="button" onClick={() => setVue('form')} className="flex items-center justify-center gap-2 text-[15px] font-bold text-white/80 hover:text-white">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />Modifier ma demande
            </button>
          </div>
        )}

        {vue === 'ok' && (
          <div className="grid gap-5 text-center" role="status">
            <CheckCircle2 className="w-16 h-16 mx-auto" style={{ color: '#3DDC84' }} aria-hidden="true" />
            <p className="text-[17px] leading-relaxed text-white/90">Un technicien vous rappelle au <strong className="text-white">{tel}</strong>. En cas d’urgence, appelez directement le <a href="tel:+33768077219" className="font-bold underline text-white">07 68 07 72 19</a>.</p>
            <button type="button" onClick={() => setOuvert(false)} className="rounded-2xl px-5 py-3.5 text-[17px] font-bold hover:bg-white/10" style={{ border: '1.5px solid rgba(255,255,255,0.3)' }}>Fermer</button>
          </div>
        )}
      </div>
    </div>
  )
}
