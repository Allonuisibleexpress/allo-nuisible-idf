import { ENTREPRISE } from '@/lib/entreprise'
import { enrichi } from '@/components/ArticleService'
import { DatesTexte } from '@/components/DatesPage'
import { GERANT } from '@/lib/seo'
import { deVille } from '@/lib/elision'
import { CHAINE_YOUTUBE, PAGE_FACEBOOK, COMPTE_INSTAGRAM, COMPTE_PINTEREST, COMPTE_TIKTOK } from '@/lib/youtube'
// Blocs communs aux pages service + ville (refonte du 08/11/2026) : haut de page, étapes d'intervention,
// tarifs, autres services dans la même ville. Formulations en rotation d'une ville à l'autre (similarité ≤ 0,50).
import { Phone, Camera, Star, ShieldCheck, Clock, BadgeCheck, ArrowRight, MapPin } from '@/components/icones'
import { NOTE_GOOGLE, FICHE_GOOGLE_URL } from '@/lib/avis-google'
import { REPERES } from '@/lib/reperes-villes'
import { codePostal } from '@/lib/codes-postaux'
import { PHOTOS_MAIRIES } from '@/lib/photos-mairies'
import { MAIRIES } from '@/lib/mairies'

const ACCENT = '#E8441A'
export const WHATSAPP = 'https://wa.me/33768077219?text=Bonjour%2C%20voici%20une%20photo%20du%20probl%C3%A8me%20chez%20moi%20%3A'
const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }
const h = (s: string) => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 11)
const nf = (n: number) => n.toLocaleString('fr-FR')
const km = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })

// « à 1,8 km de notre base de Saint-Maurice » ou « depuis notre base, ici même »
export function phraseDistance(slug: string, nom: string) {
  const r = REPERES[slug]
  if (!r) return ''
  if (slug === 'saint-maurice') return `Notre base est à Saint-Maurice même : nous sommes vos voisins.`
  const v = [
    `Notre base de Saint-Maurice n'est qu'à ${km(r.km)} km ${deVille(nom)} à vol d'oiseau.`,
    `${nom} se trouve à ${km(r.km)} km de notre base de Saint-Maurice, à vol d'oiseau.`,
    `Depuis Saint-Maurice, où nous sommes installés, ${nom} est à ${km(r.km)} km à vol d'oiseau.`,
  ]
  return v[h(slug) % v.length]
}

export function titreGoogle(motCle: string, nom: string, slug: string, suffixes: string[]) {
  const cp = codePostal(slug)
  const court = nom.replace(/^Saint-/, 'St-').replace(/^Sainte-/, 'Ste-').replace(/-Saint-/g, '-St-').replace(/-Sainte-/g, '-Ste-')
  // 13/11/2026 : le prix (premier complément) passe avant le code postal complet. Pour les noms longs, on essaie
  // le département seul, puis l'abréviation St-/Ste- (titre Google uniquement) avant de retirer le prix.
  const bases = [
    `${motCle} ${nom}${cp ? ` (${cp})` : ''}`,
    ...(cp ? [`${motCle} ${nom} (${cp.slice(0, 2)})`] : []),
    `${motCle} ${nom}`,
    ...(court !== nom ? [`${motCle} ${court}${cp ? ` (${cp.slice(0, 2)})` : ''}`] : []),
  ]
  for (const s of suffixes) {
    const t = bases.map((b) => b + s).find((x) => x.length <= 60)
    if (t) return t
  }
  return bases[bases.length - 1]
}

// Description Google de 160 caractères au plus (13/11/2026) : on retire d'abord les compléments les moins utiles.
export function descriptionCourte(d: string) {
  if (d.length <= 160) return d
  // 17/12/2026 : villes à nom long (guêpes) : « volet roulant, toiture, mur ou sol » raccourci
  for (const [r, n] of [[', devis gratuit', ''], [' TTC', ''], [', 7j/7', ''], ['volet roulant, toiture, mur ou sol', 'volet roulant ou toiture'], ['coffre de volet roulant ou toiture', 'volet roulant ou toiture']]) {
    d = d.replace(r, n)
    if (d.length <= 160) return d
  }
  return d
}

export function HeroVille({ slug, nom, a, titre, accroche, prix, prixNote, fil, maj, dates, dep, garantie = '1 an' }: {
  slug: string; nom: string; a: string; titre: string; accroche: string; prix: string; prixNote: string
  garantie?: string // 13/11/2026 : 3 mois pour les nids de guêpes et de frelons, 1 an ailleurs
  fil: { href: string; label: string }
  maj?: string // date de mise à jour affichée sous le titre (signature de l'équipe technique)
  dates?: { chemin: string; maj?: string } // dates de publication et de mise à jour réelles (13/12/2026)
  dep?: { href: string; label: string } // niveau département du fil d'Ariane
}) {
  const cp = codePostal(slug)
  const pop = REPERES[slug]?.population
  return (
    <section className="relative pt-10 md:pt-14 pb-12 px-4 overflow-hidden" style={{ background: '#080808' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 90% 60% at 50% -10%, rgba(232,68,26,0.18) 0%, transparent 65%)' }} />
      <div className={`relative mx-auto ${PHOTOS_MAIRIES[slug] ? 'max-w-6xl lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 lg:items-center' : 'max-w-4xl'}`}>
      <div className="text-center">
        <nav className="text-xs text-white/60 mb-5" aria-label="Fil d'Ariane">
          <a href="/" className="hover:text-white/70">Accueil</a>{' / '}
          <a href={fil.href} className="hover:text-white/70">{fil.label}</a>{' / '}
          {dep && <><a href={dep.href} className="hover:text-white/70">{dep.label}</a>{' / '}</>}
          <span className="text-white/60">{nom}</span>
        </nav>

        <a href={FICHE_GOOGLE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}>
          <span className="flex text-yellow-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}</span>
          <strong className="text-white">{NOTE_GOOGLE.note}/5</strong><span className="text-white/60">sur Google</span>
        </a>

        <h1 className="text-[2.1rem] sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-3 tracking-tight">
          {titre} <span style={{ color: '#F0562A' }}>{a}</span>
        </h1>
        {cp && <p className="text-white/60 font-bold tracking-widest mb-6">{cp}{pop ? ` · ${nf(pop)} habitants` : ''}</p>}
        {(maj || dates) && (
          <p className="inline-flex flex-wrap justify-center items-center gap-x-2 gap-y-1 text-xs text-white/55 -mt-3 mb-6">
            <BadgeCheck className="w-3.5 h-3.5" style={{ color: '#F0562A' }} />
            <span>Rédigé par <a href="/auteur/houssem-hattab" className="font-bold text-white/80 underline underline-offset-2">Houssem Hattab</a>, gérant d&apos;Allo Nuisible IDF, avec nos techniciens certifiés Certibiocide</span>
            <span className="text-white/60">·</span><span>{dates ? <DatesTexte chemin={dates.chemin} maj={dates.maj} /> : <>Mis à jour le {maj}</>}</span>
          </p>
        )}

        <p className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed mb-7">{enrichi(accroche)}</p>

        <div className="flex flex-wrap justify-center items-center gap-3 mb-7">
          <span className="inline-flex items-baseline gap-2 rounded-2xl px-5 py-3" style={{ background: 'rgba(232,68,26,0.12)', border: '1.5px solid rgba(232,68,26,0.45)' }}>
            {/^sur devis/i.test(prix) ? (
              <span className="font-black text-3xl" style={{ color: '#F0562A' }}>{prix}</span>
            ) : (<>
              <span className="text-white/80 font-bold text-sm">À partir de</span>
              <span className="font-black text-4xl" style={{ color: '#F0562A' }}>{prix}</span>
              <span className="text-white/80 font-bold text-sm">TTC</span>
            </>)}
          </span>
          <span className="text-white/70 text-sm font-bold max-w-[13rem] text-left leading-snug">{prixNote}</span>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <a href="tel:+33768077219" className="inline-flex items-center gap-2.5 font-black text-white px-7 py-4 rounded-2xl hover:brightness-110" style={{ background: ACCENT, boxShadow: '0 6px 28px rgba(232,68,26,0.45)' }}>
            <Phone className="w-5 h-5" /> Devis gratuit : 07 68 07 72 19
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 font-black text-white px-7 py-4 rounded-2xl hover:bg-white/10" style={{ border: '1px solid rgba(255,255,255,0.25)' }}>
            <Camera className="w-5 h-5" /> Envoyer une photo sur WhatsApp
          </a>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-4 gap-2.5 max-w-3xl mx-auto">
          {[
            { i: Clock, t: titre === 'Dépigeonnage' ? '7j/7, soirs et week-ends' : '7j/7, en général le jour même' },
            { i: BadgeCheck, t: 'Techniciens Certibiocide' },
            { i: ShieldCheck, t: `Garantie ${garantie}` },
            { i: MapPin, t: `Basés à ${REPERES[slug]?.km ? `${km(REPERES[slug].km)} km` : 'Saint-Maurice'}` },
          ].map(({ i: I, t }) => (
            <li key={t} className="flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs md:text-sm font-bold text-white/85 cs-carte" >
              <I className="w-4 h-4 flex-shrink-0" style={{ color: '#F0562A' }} />{t}
            </li>
          ))}
        </ul>
      </div>
      {PHOTOS_MAIRIES[slug] && (
        <figure className="mt-10 lg:mt-0 max-w-md mx-auto lg:max-w-none w-full">
          <div className="relative rounded-3xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 20px 60px rgba(0,0,0,0.55)' }}>
            {/* 01/12/2026 : version 900 px (mairies/mini) sur mobile et tablette, pleine qualité sur ordinateur */}
            <picture>
            <source media="(min-width: 1024px)" srcSet={PHOTOS_MAIRIES[slug].src} />
            <img src={PHOTOS_MAIRIES[slug].src.replace(/^\/mairies\/([^/]+)$/, '/mairies/mini/$1')} alt={PHOTOS_MAIRIES[slug].lieu ? `${PHOTOS_MAIRIES[slug].lieu} : ${titre.toLowerCase()} ${a} par Allo Nuisible IDF` : `${MAIRIES[slug]?.mairie ?? `Mairie ${deVille(nom)}`}, façade`} width={760} height={900}
              className="w-full h-64 sm:h-80 lg:h-[440px] object-cover" fetchPriority="high" />
            </picture>
            <div className="absolute inset-x-0 bottom-0 p-5 text-left" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.85))' }}>
              <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#F0562A' }}>Nous intervenons {a}</p>
              <p className="text-white font-black text-lg leading-tight">{PHOTOS_MAIRIES[slug].lieu ?? MAIRIES[slug]?.mairie ?? `Mairie ${deVille(nom)}`}</p>
            </div>
          </div>
          <figcaption className="text-[10px] text-white/60 mt-2 text-center lg:text-right">
            Photo : <a href={PHOTOS_MAIRIES[slug].page} target="_blank" rel="noopener noreferrer" className="underline">{PHOTOS_MAIRIES[slug].credit}</a>, {PHOTOS_MAIRIES[slug].licence}
          </figcaption>
        </figure>
      )}
      </div>
    </section>
  )
}

export function EtapesVille({ slug, a, titre, etapes }: { slug: string; a: string; titre: string; etapes: string[][] }) {
  const k = h(slug)
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3">{titre}</h2>
        <p className="text-white/55 mb-10">De votre appel à la garantie, voici comment nous intervenons {a}.</p>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {etapes.map((variantes, i) => {
            const [t, x] = variantes[(k >>> (i * 3)) % variantes.length].split('|')
            return (
              <li key={i} className="rounded-2xl p-5 relative cs-carte" >
                <span className="absolute -top-3 left-5 w-8 h-8 rounded-full flex items-center justify-center font-black text-white text-sm" style={{ background: ACCENT }}>{i + 1}</span>
                <p className="text-white font-black mt-3 mb-2">{t}</p>
                <p className="text-white/65 text-sm leading-relaxed">{x}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

// 03/12/2026 : le H2 est la question exacte tapée dans Google (« Quel prix pour une dératisation à Vitry-sur-Seine ? »),
// suivie du prix de départ bien visible et d'une réponse directe en une phrase (format repris par Google en extrait).
// Condition confirmée par le gérant le 25/12/2026, pour les punaises de lit uniquement
export const ATOUT_PUNAISES = 'Devis et déplacement gratuits. Si le technicien ne trouve aucune punaise de lit, vous ne payez rien.'

export function TarifsVille({ titre, intro, lignes, note, prix, objet, lieu, atout }: { atout?: string; titre: string; intro: string; lignes: { label: string; prix: string; detail: string }[]; note: string; prix?: string; objet?: string; lieu?: string }) {
  const reponse = prix && objet && lieu ? `${objet.charAt(0).toUpperCase()}${objet.slice(1)} ${lieu} coûte à partir de ${prix} TTC.` : null
  return (
    <section id="prix" className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-4">{titre}</h2>
        {prix && (
          <p className="inline-flex items-baseline gap-2 rounded-full px-5 py-2 mb-4" style={{ background: 'rgba(232,68,26,0.12)', border: '1px solid rgba(232,68,26,0.35)' }}>
            <span className="text-white/80 text-sm font-bold">À partir de</span>
            <strong className="font-black text-2xl md:text-3xl" style={{ color: '#F0562A' }}>{prix}</strong>
            <span className="text-white/80 text-sm font-bold">TTC</span>
          </p>
        )}
        {reponse && <p className="text-white text-lg font-bold mb-3">{reponse}</p>}
        <p className="text-white/60 mb-8">{enrichi(intro)}</p>
        {/* Vrai tableau HTML (13/12/2026) : prestation en en-tête de ligne, prix TTC en cellule */}
        <div className="rounded-2xl overflow-hidden text-left cs-carte" >
          <table className="w-full border-collapse">
            <caption className="sr-only">{titre} : prix TTC par type d’intervention</caption>
            <thead className="sr-only">
              <tr><th scope="col">Intervention</th><th scope="col">Prix TTC</th></tr>
            </thead>
            <tbody>
              {lignes.map((l, i) => (
                <tr key={l.label} style={i ? { borderTop: '1px solid rgba(255,255,255,0.08)' } : undefined}>
                  <th scope="row" className="p-5 pr-2 text-left font-normal align-middle">
                    <span className="block text-white font-black">{l.label}</span>
                    <span className="block text-white/55 text-sm">{l.detail}</span>
                  </th>
                  <td className="p-5 pl-2 text-right align-middle font-black text-xl md:text-2xl whitespace-nowrap" style={{ color: '#F0562A' }}>{l.prix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {atout && <p className="text-white font-bold mt-6">{atout}</p>}
        <p className="text-white/55 text-sm mt-5">{note}</p>
      </div>
    </section>
  )
}

export function AutresServicesVille({ nom, a, liens }: { nom: string; a: string; liens: { href: string; label: string; prix: string; dep?: string }[] }) {
  if (!liens.length) return null
  return (
    <section className="py-14 md:py-16 px-4" style={{ background: '#111' }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Nos autres interventions {a}</h2>
        <p className="text-white/55 mb-8">Un autre nuisible à {nom} ? Le même technicien s&apos;en occupe, avec le même devis gratuit.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {liens.map((l) => (
            <a key={l.href} href={l.href} className="k-ml group" >
              <span>
                <span className="block text-white font-bold">{l.label} {l.dep ?? a}</span>
                <span className="block text-sm" style={{ color: '#F0562A' }}>{l.prix} TTC</span>
              </span>
              <ArrowRight className="k-fl" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// Données structurées : l'entreprise (adresse réelle) et l'offre « à partir de » pour une page service + ville
export function schemaPrestataire() {
  // Fiche entreprise complète, la même sur tout le site (lib/entreprise.ts, 22/11/2026)
  return ENTREPRISE
}

export function schemaOffre(prix: string, libelle: string) {
  return { '@type': 'Offer', priceCurrency: 'EUR', price: prix, description: `À partir de ${prix} € TTC, ${libelle}`, availability: 'https://schema.org/InStock' }
}
