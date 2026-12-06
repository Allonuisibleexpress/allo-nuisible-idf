'use client'
// Panneau « Un problème de nuisibles ? » en bas à droite, sur toutes les pages (06/12/2026, demande de l'utilisateur,
// inspiré du panneau de rappel vu chez un concurrent). Il suit le défilement, s'ouvre une seule fois par visite au bout
// de 5 secondes, puis le client peut le réduire : il reste alors une pastille « Appeler / Être rappelé » en bas à droite.
// Le formulaire de rappel part par e-mail (lib/envoi-formulaire.ts).
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Phone, PhoneCall, X, ChevronDown, CheckCircle2, MessageCircle } from 'lucide-react'
import { envoyerDemande, telValide, lienSecours, type Demande } from '@/lib/envoi-formulaire'
import { NUISIBLES, nuisibleDeLaPage } from '@/components/FormulaireDemande'
import { lienWa } from '@/components/LienWhatsApp'

const ACCENT = '#E8441A'
const champ = { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.18)' }

export default function RappelFlottant() {
  const chemin = usePathname() ?? ''
  const [ouvert, setOuvert] = useState(false)
  const [vue, setVue] = useState<'accueil' | 'form' | 'ok'>('accueil')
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

  // Ouverture automatique une seule fois par visite, après 5 secondes
  useEffect(() => {
    // Pas d'ouverture automatique sur téléphone : un panneau qui couvre l'écran gêne la lecture (et Google le pénalise)
    if (window.innerWidth < 768) return
    try {
      if (sessionStorage.getItem('rappel-vu')) return
    } catch { return }
    const t = setTimeout(() => {
      setOuvert(true)
      try { sessionStorage.setItem('rappel-vu', '1') } catch { /* navigation privée */ }
    }, 5000)
    return () => clearTimeout(t)
  }, [])

  // Les boutons « Être rappelé » du site peuvent ouvrir directement le formulaire
  useEffect(() => {
    const f = () => { setOuvert(true); setVue('form') }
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
    else { setSecours(d); setErreur('L’envoi n’a pas abouti. Envoyez votre demande en un geste, elle est déjà écrite :') }
  }

  const bas = 'calc(14px + env(safe-area-inset-bottom, 0px))'
  const droite = 'calc(14px + env(safe-area-inset-right, 0px))'

  if (!ouvert) {
    return (
      <div className="fixed z-[60] flex items-stretch rounded-full overflow-hidden" style={{ right: droite, bottom: bas, boxShadow: '0 8px 28px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.14)' }}>
        <a href="tel:+33768077219" aria-label="Appeler le 07 68 07 72 19" className="flex items-center gap-2 px-4 py-3 font-black text-white text-sm" style={{ background: '#141414' }}>
          <Phone className="w-4 h-4" style={{ color: '#F0562A' }} aria-hidden="true" />
          <span className="hidden sm:inline">07 68 07 72 19</span>
        </a>
        <button type="button" onClick={() => { setOuvert(true); setVue('form') }} className="flex items-center gap-2 px-4 py-3 font-black text-white text-sm" style={{ background: ACCENT }} aria-label="Être rappelé gratuitement">
          <PhoneCall className="w-4 h-4" aria-hidden="true" /> Être rappelé
        </button>
      </div>
    )
  }

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="rappel-titre"
      className="fixed z-[60] rounded-2xl text-white overflow-y-auto overflow-x-hidden"
      style={{ right: droite, bottom: bas, width: 'min(360px, calc(100vw - 28px))', maxHeight: 'calc(100vh - 100px)', background: '#111', border: '1px solid rgba(232,68,26,0.45)', boxShadow: '0 18px 50px rgba(0,0,0,0.6)' }}>
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${ACCENT}, #F0562A)` }} />
      <button type="button" onClick={() => setOuvert(false)} aria-label="Réduire le panneau"
        className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10" style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
        {vue === 'accueil' ? <ChevronDown className="w-4 h-4" aria-hidden="true" /> : <X className="w-4 h-4" aria-hidden="true" />}
      </button>

      <div className="p-5 pt-6">
        {vue === 'accueil' && (
          <>
            <p id="rappel-titre" className="text-xl font-black leading-tight pr-8 text-center">Un problème de nuisibles ?<br /><span style={{ color: '#F0562A' }}>Nous vous rappelons.</span></p>
            <p className="text-sm text-white/80 text-center mt-3">Punaises de lit, rats, souris, cafards, nid de frelons : un technicien Certibiocide vous conseille et vous donne le prix, <strong className="text-white">gratuitement</strong>.</p>
            <p className="text-xs font-bold text-center mt-3 rounded-lg px-3 py-2" style={{ background: 'rgba(255,255,255,0.06)' }}>7j/7, devis gratuit, même prix la nuit et le week-end</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <a href="tel:+33768077219" className="flex flex-col items-center justify-center rounded-xl px-3 py-3 text-center font-black" style={{ background: '#F5B400', color: '#111' }}>
                <span className="flex items-center gap-1.5 text-sm"><Phone className="w-4 h-4" aria-hidden="true" />Appeler</span>
                <span className="text-sm">07 68 07 72 19</span>
              </a>
              <button type="button" onClick={() => setVue('form')} className="flex flex-col items-center justify-center rounded-xl px-3 py-3 text-center font-black text-white" style={{ background: ACCENT }}>
                <span className="flex items-center gap-1.5 text-sm"><PhoneCall className="w-4 h-4" aria-hidden="true" />Être rappelé</span>
                <span className="text-xs font-semibold text-white/90">Formulaire de rappel</span>
              </button>
            </div>
            <a href={lienWa()} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-2 text-sm font-bold text-white/85 hover:text-white">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> Ou envoyez une photo sur WhatsApp
            </a>
          </>
        )}

        {vue === 'form' && (
          <form onSubmit={valider} noValidate className="grid gap-3">
            <p id="rappel-titre" className="text-lg font-black pr-8">Être rappelé gratuitement</p>
            <p className="text-xs text-white/75 -mt-1">Laissez votre numéro : un technicien vous rappelle pour comprendre la situation et vous donner le prix.</p>
            <input type="text" name="_honey" value={piege} onChange={(e) => setPiege(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <label className="grid gap-1 text-xs font-bold min-w-0">Votre nom
              <input ref={premierChamp} autoComplete="name" value={nom} onChange={(e) => setNom(e.target.value)} className="w-full min-w-0 rounded-lg px-3 py-2.5 text-sm font-normal text-white placeholder-white/40" style={champ} placeholder="Votre nom" />
            </label>
            <label className="grid gap-1 text-xs font-bold min-w-0">Votre téléphone
              <input type="tel" inputMode="tel" autoComplete="tel" value={tel} onChange={(e) => setTel(e.target.value)} className="w-full min-w-0 rounded-lg px-3 py-2.5 text-sm font-normal text-white placeholder-white/40" style={champ} placeholder="06 12 34 56 78" />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="grid gap-1 text-xs font-bold min-w-0">Ville ou code postal
                <input autoComplete="address-level2" value={ville} onChange={(e) => setVille(e.target.value)} className="w-full min-w-0 rounded-lg px-3 py-2.5 text-sm font-normal text-white placeholder-white/40" style={champ} placeholder="Ex. Créteil" />
              </label>
              <label className="grid gap-1 text-xs font-bold min-w-0">Nuisible
                <select value={nuisible} onChange={(e) => setNuisible(e.target.value)} className="w-full min-w-0 rounded-lg px-2 py-2.5 text-sm font-normal text-white" style={champ}>
                  <option value="" className="text-black">Choisir</option>
                  {NUISIBLES.map((n) => <option key={n} value={n} className="text-black">{n}</option>)}
                </select>
              </label>
            </div>
            <label className="grid gap-1 text-xs font-bold min-w-0">Quand vous rappeler ?
              <select value={creneau} onChange={(e) => setCreneau(e.target.value)} className="w-full min-w-0 rounded-lg px-2 py-2.5 text-sm font-normal text-white" style={champ}>
                {['Dès que possible', 'Ce matin', 'Cet après-midi', 'Ce soir', 'Demain'].map((c) => <option key={c} value={c} className="text-black">{c}</option>)}
              </select>
            </label>
            {erreur && <p role="alert" className="text-xs font-bold rounded-lg px-3 py-2" style={{ color: '#ffb4a0', background: 'rgba(232,68,26,0.14)' }}>{erreur}</p>}
            {secours && (
              <div className="grid grid-cols-2 gap-2">
                <a href={lienSecours(secours, 'wa')} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-black text-white" style={{ background: '#157A40' }}><MessageCircle className="w-4 h-4" aria-hidden="true" />WhatsApp</a>
                <a href={lienSecours(secours, 'sms')} className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-black text-white" style={{ background: '#B8330D' }}>SMS</a>
              </div>
            )}
            <button type="submit" disabled={envoi} className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-black text-white disabled:opacity-60" style={{ background: ACCENT }}>
              <PhoneCall className="w-4 h-4" aria-hidden="true" /> {envoi ? 'Envoi…' : 'Être rappelé'}
            </button>
            <p className="text-[11px] text-white/60 leading-snug">Vos coordonnées servent uniquement à vous rappeler. <a href="/politique-de-confidentialite" className="underline">Confidentialité</a>. Vous préférez appeler ? <a href="tel:+33768077219" className="underline font-bold text-white/80">07 68 07 72 19</a></p>
          </form>
        )}

        {vue === 'ok' && (
          <div className="text-center py-3" role="status">
            <CheckCircle2 className="w-12 h-12 mx-auto" style={{ color: '#22c55e' }} aria-hidden="true" />
            <p id="rappel-titre" className="text-lg font-black mt-3">Demande bien reçue</p>
            <p className="text-sm text-white/80 mt-2">Un technicien vous rappelle au <strong className="text-white">{tel}</strong>. En cas d’urgence, appelez directement le <a href="tel:+33768077219" className="font-bold underline">07 68 07 72 19</a>.</p>
            <button type="button" onClick={() => setOuvert(false)} className="mt-4 rounded-xl px-5 py-2.5 text-sm font-bold" style={{ border: '1px solid rgba(255,255,255,0.25)' }}>Fermer</button>
          </div>
        )}
      </div>
    </div>
  )
}
