import { parNom } from '@/lib/tri-villes'
import { CafEspeces } from '@/components/RefonteCafards'
import { DatesTexte, PageLd } from '@/components/DatesPage'
import UrgenceNuisible, { familleDepuisBase } from '@/components/UrgenceNuisible'
import { filDepartement } from '@/lib/departements-services'
import { Phone, ArrowRight, MapPin, Check, BookOpen, ShieldCheck } from '@/components/icones'
import { VILLES_PUCES } from '@/lib/villes-puces'
import SectionsTexte from '@/components/SectionsTexte'
import { ficheTextile } from '@/lib/villes-textile'
import MaillageVille from '@/components/MaillageVille'
import { voisinesGaranties } from '@/lib/centres-villes'
import { premierePhrase } from '@/lib/maillage'
import Navbar from '@/components/Navbar'
import { avecPrix, premierPrix, EtiquettePrix } from '@/components/PrixGros'
import BandeauDevis from '@/components/BandeauDevis'
import Footer from '@/components/Footer'
import ContexteLocal from '@/components/ContexteLocal'
import ChiffresVille from '@/components/ChiffresVille'
import LogementsVille from '@/components/LogementsVille'
import { PucesBloc1, PucesBloc2, melange } from '@/components/PucesVilleExtra'
import ContactMairie from '@/components/ContactMairie'
import type { ServiceLocal } from '@/components/ContexteLocal'
import AvisGoogle from '@/components/AvisGoogle'
import { avisVille } from '@/lib/avis-google'
import { VILLES_DERATISATION } from '@/lib/villes-deratisation'
import { VILLES_GUEPES } from '@/lib/villes-guepes'
import { SITE_URL, pageMetadata } from '@/lib/seo'
import { HeroVille, EtapesVille, TarifsVille, AutresServicesVille, titreGoogle, descriptionCourte, phraseDistance, schemaPrestataire, schemaOffre } from '@/components/VilleBlocs'
import AvisDefilants from '@/components/AvisDefilants'
import GalerieChantiersVille, { photosChantierVille } from '@/components/GalerieChantiersVille'
import { MiniaturesChantier } from '@/components/ContenuNuisible'
import MediasChantier from '@/components/MediasChantier'
import VideosEnHaut from '@/components/VideosEnHaut'
import { deVille, videosNids } from '@/lib/videos-proches'
import FaqLien from '@/components/FaqLien'
import { existePage, depDeCode } from '@/lib/villes-famille'
import { CHANTIERS_VILLE } from '@/lib/photos-chantiers'
import SituationsVille from '@/components/SituationsVille'
import LocalVille from '@/components/LocalVille'
import { autresServicesVille } from '@/lib/services-ville'
import { codePostal } from '@/lib/codes-postaux'
import { PROFILS } from '@/lib/profils-ville'
import { saisonVille } from '@/lib/saisons-faq'
import { faqLocaleFamille } from '@/lib/faq-locale'
import { faqElargie } from '@/lib/faq-elargie'
import PoleSaintMaurice from '@/components/PoleSaintMaurice'
import { LOCAL_POLE_FAMILLES } from '@/lib/local-pole-familles'
import PhotoNuisibleVille from '@/components/PhotoNuisibleVille'
import type { Famille } from '@/lib/pole-saint-maurice'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'
// 01/12/2026 : contenu écrit à la main par ville (frelons d'abord), mêmes composants que la refonte punaises de lit
import type { RefontePun } from '@/lib/refonte-punaises'
import { PunSociete, PunQuartiers, PunIntervention, PunCas, PunQuiPaie, PunLocal, PunBloc, PunEssentielVille, PunAttenteVille } from '@/components/RefontePunaises'
import { enrichi } from '@/components/ArticleService'

// Page « [service] à [ville] » commune aux cocons locaux (cafards, souris…).
// Même structure que /punaises-de-lit/[ville] : En bref (GEO), contexte, méthodes, guides, FAQ, E-E-A-T, maillage.

const ACCENT = '#E8441A'
const PHONE = '07 68 07 72 19'
const PHONE_HREF = 'tel:+33768077219'
// Prix de départ affichés en gros (alignés sur /tarifs)
const PRIX_DEPART: Partial<Record<ServiceLocal, string>> = { puces: '120 €', mites: '120 €', pigeons: '150 €', cafards: '120 €', souris: '120 €', fourmis: '120 €', acariens: '120 €', anthrenes: '120 €', chenilles: '89 €', frelons: '89 €', guepes: '89 €' }
// Mot-clé du bandeau « devis gratuit » selon le service
const MOT_DEVIS: Record<ServiceLocal, string> = { puces: 'traitement des puces', mites: 'traitement des mites', pigeons: 'dépigeonnage', frelons: 'destruction de nid de frelons', guepes: 'destruction de nid de guêpes', fourmis: 'traitement des fourmis', cafards: 'traitement des cafards', souris: 'traitement contre les souris', chenilles: 'chenilles processionnaires', acariens: 'traitement des acariens', anthrenes: 'traitement des anthrènes', punaises: 'punaises de lit', deratisation: 'dératisation', commune: 'nuisibles' }
const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }
// Angle du texte local (components/ContexteLocal) selon la page service de la famille
const serviceLocal = (href: string, base?: string): ServiceLocal =>
  base === '/destruction-nid-guepes' ? 'guepes' : href.includes('puces') ? 'puces' : href.includes('/mites') ? 'mites' : href.includes('/pigeons') ? 'pigeons' : href.includes('anthrenes') ? 'anthrenes' : href.includes('fourmis') ? 'fourmis' : href.includes('guepes-frelons') ? 'frelons' : href.includes('cafards') ? 'cafards' : href.includes('souris') || href.includes('rongeurs') || href.includes('deratisation') ? 'souris' : href.includes('chenilles') ? 'chenilles' : 'acariens'

export type Ville = {
  slug: string
  nom: string
  a: string
  code: string
  departement: string
  zoneHref: string
  description: string
  contexte: string[]
  proches: string[]
  faq: { q: string; a: string }[]
  // Questions supplémentaires propres à la ville
  faqPlus?: { q: string; a: string }[]
}

export type VilleServiceConfig = {
  basePath: string // '/cafards'
  garantie?: string // durée de garantie affichée ('3 mois' pour les frelons) ; 1 an par défaut
  titre: string // « Cafards » (début du H1)
  serviceType: string
  pilier: { href: string; label: string; lien: string } // fil d'Ariane et lien vers la page service
  enBref: string[]
  cachettes: { titre: string; items: string[]; signes: string }
  methodes: { titre: string; tag: string; texte: string; href?: string }[]
  encadre: { titre: string; intro?: string; items: string[] }
  // Méthode alternative, présentée après les méthodes principales (ex. Ekomille pour les souris)
  alternative?: { surtitre: string; titre: string; texte: string; href: string; lien: string }
  guides: { href: string; label: string }[]
  sources: { label: string; url: string }[]
  maj: string
  certification: string
  autresTitre: string
  // Contenu éditorial détaillé (texte, tableaux, listes) affiché après le contexte local
  sectionsParPage?: number // nombre de sections affichées par page (1 par défaut), 11/11/2026
  sections?: { titre: string; paras: string[]; table?: { head: string[]; rows: string[][] }; liste?: string[] }[]
  protocole?: { titre: string; etapes: { titre: string; texte: string }[] }
  publics?: { titre: string; cartes: { titre: string; texte: string }[] }
  // Contenu approfondi en rotation (protocole détaillé, cycle, prévention de la récidive, FAQ élargie), 10/11/2026
  approfondi?: {
    protocoleTitre: (a: string) => string
    protocoleIntro: string[]
    etapes: string[][] // pour chaque étape, plusieurs variantes « Titre|texte »
    cycleTitre: (a: string) => string
    cycle: string[][] // paragraphes, plusieurs variantes chacun
    recidiveTitre: (a: string) => string
    recidiveIntro: string[]
    recidive: string[] // conseils, 6 affichés par page en rotation
    faqPool: { q: string; a: string }[] // 4 questions par page en rotation
  }
  // Contenu local rédigé à la main, propre à chaque ville (bloc « Spécial ville », comme les pages dératisation), 11/11/2026
  local?: Record<string, string[]>
  // Fiche nuisible générée à partir des données de la ville (lib/fiche-nuisible.ts)
  fiche?: (v: { slug: string; nom: string; a: string; code: string }, voisines: { slug: string; nom: string }[]) => string[]
  localTitre?: (a: string, nom: string) => string
  centre?: boolean // page entièrement centrée (règle de l'utilisateur pour les nouvelles pages)
}

// Titre et description Google d'une page nuisible + ville (modèle du 09/11/2026)
export function metaVille(v: Ville, c: VilleServiceConfig) {
  const p = PROFILS[serviceLocal(c.pilier.href, c.basePath) as keyof typeof PROFILS]
  const title = titreGoogle(p.motCle, v.nom, v.slug, p.suffixes)
  return pageMetadata({ title, description: descriptionCourte(p.description(v.a, codePostal(v.slug))), path: `${c.basePath}/${v.slug}` })
}

// Texte riche : **gras** et [ancre](/lien)
function inline(text: string) {
  const out: React.ReactNode[] = []
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) out.push(<strong key={i++} className="k-tb">{m[1].includes('](') ? enrichi(m[1]) : m[1]}</strong>)
    else out.push(<a key={i++} href={m[3]} className="underline" style={{ color: '#F0562A' }}>{m[2]}</a>)
    last = re.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export default function VilleServicePage({ v, villes, c, r }: { v: Ville; villes: Ville[]; c: VilleServiceConfig; r?: RefontePun }) {
  // 25/12/2026 : acariens et anthrènes, texte écrit pour la ville à la place des blocs communs
  const tx = ficheTextile(`${c.basePath}/${v.slug}`)
  const brut = (t: string) => t.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const url = `${SITE_URL}${c.basePath}/${v.slug}`
  const filDep = filDepartement(c.basePath, v.code)
  // Maillage (12/11/2026) : les 16 villes les plus proches pour ce nuisible, 20 liens reçus minimum par page
  const autres = voisinesGaranties(villes, v.slug)
  // Une seule section détaillée par ville, différente d'une ville à l'autre (le guide complet est sur la page service) :
  // évite que toutes les pages villes répètent le même texte.
  const rang = Math.max(0, villes.findIndex((x) => x.slug === v.slug))
  const nbSections = Math.min(c.sectionsParPage ?? 1, c.sections?.length ?? 0)
  const sections = c.sections ? Array.from({ length: nbSections }, (_, i) => c.sections![(rang + i * 3) % c.sections!.length]).filter((x, i, l) => l.indexOf(x) === i) : undefined
  // Encadré de conseils et cartes « publics » en alternance d'une ville à l'autre
  const avecEncadre = rang % 2 === 0
  // Blocs communs en rotation : chaque page n'en montre qu'une partie, différente de ses voisines
  const tourne = <T,>(l: T[], k: number) => [...l.slice(k % Math.max(1, l.length)), ...l.slice(0, k % Math.max(1, l.length))]
  const methodes = tourne(c.methodes, rang).slice(0, Math.min(2, c.methodes.length))
  const cachettes = tourne(c.cachettes.items, rang).slice(0, Math.min(3, c.cachettes.items.length))
  const introMethodes = [
    'Avec ou sans produit : le technicien vous propose la méthode adaptée à votre logement et à l\'infestation, et vous explique son choix avant d\'intervenir.',
    'Le choix dépend du lieu, de l\'ampleur de l\'infestation et de la présence d\'enfants ou d\'animaux.',
    'Deux exemples de dispositifs que nous utilisons, toujours associés à la fermeture des accès.',
  ][rang % 3]
  const sl = serviceLocal(c.pilier.href, c.basePath)
  const profil = PROFILS[sl as keyof typeof PROFILS]
  const nids = c.basePath === '/destruction-nid-guepes' ? videosNids('guepes', v.slug, v.nom, v.a) : c.basePath === '/destruction-nid-frelon' ? videosNids('frelons', v.slug, v.nom, v.a) : null
  const avisLocaux = sl === 'souris' || sl === 'cafards' ? avisVille(sl, v.slug) : []
  // FAQ : la question propre à la ville, puis 2 questions générales en rotation
  const generales = v.faq.slice(1)
  const d = rang % Math.max(1, generales.length)
  const profilFaq = PROFILS[serviceLocal(c.pilier.href, c.basePath) as keyof typeof PROFILS]
  // Variante déterministe selon la ville (k) et la position (i)
  const hv = v.slug.split('').reduce((h, ch) => (h * 33 + ch.charCodeAt(0)) >>> 0, 7)
  const pick = <T,>(l: T[], i: number) => l[melange((hv ^ Math.imul(i + 3, 0x9e3779b1)) >>> 0) % l.length]
  const ap = c.approfondi
  const poolFaq = ap ? tourne(ap.faqPool, melange(hv + 17) % ap.faqPool.length).slice(0, 4) : []
  const faqBase = [v.faq[0], ...(v.faqPlus ?? []), ...[...generales.slice(d), ...generales.slice(0, d)].slice(0, 2), ...poolFaq, saisonVille(profilFaq.famille, v.slug)]
  // 18/11/2026 : au moins 8 questions, complétées par des questions locales (lib/faq-locale.ts)
  const faq8 = r ? r.faq : [...faqBase, ...faqLocaleFamille(v, profilFaq.famille, profilFaq.tarifs, faqBase)]
  // 18/12/2026 : FAQ portées à 18 questions (lib/faq-elargie.ts) quand la page n'en avait que 8
  const faq = tx ? [v.faq[0], ...(v.faqPlus ?? []), ...tx.faq] : r ? faq8 : [...faq8, ...faqElargie(profilFaq.famille as Parameters<typeof faqElargie>[0], { slug: v.slug, nom: v.nom, a: v.a, code: v.code }, faq8)]
  const db = rang % Math.max(1, c.enBref.length)
  const enBref = tx ? tx.enBref : [`Intervention ${v.a} (${v.departement}, ${v.code}) et dans les communes voisines : ${v.proches.slice(0, 4).join(', ')}.`, ...[...c.enBref.slice(db), ...c.enBref.slice(0, db)].slice(0, 3)]
  const majIso = r?.maj ?? tx?.maj ?? c.maj
  const chemin = `${c.basePath}/${v.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${c.serviceType} ${v.a}`,
        serviceType: c.serviceType,
        url,
        description: v.description,
        areaServed: { '@type': 'City', name: v.nom, postalCode: codePostal(v.slug) || undefined, containedInPlace: { '@type': 'AdministrativeArea', name: v.departement } },
        provider: schemaPrestataire(),
        offers: schemaOffre(profil.prixNum, profil.offre),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: brut(f.a) } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: c.pilier.label, item: `${SITE_URL}${c.pilier.href}` },
          ...(filDep ? [{ '@type': 'ListItem', position: 3, name: filDep.label, item: `${SITE_URL}${filDep.href}` }] : []),
          { '@type': 'ListItem', position: filDep ? 4 : 3, name: v.nom, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageLd chemin={chemin} nom={`${profil.heroTitre} ${v.a}`} maj={majIso} />
      <Navbar />
      <main className={c.centre ? 'recit-centre' : undefined}>
        <HeroVille slug={v.slug} nom={v.nom} a={v.a} titre={profil.heroTitre}
          fil={{ href: c.pilier.href, label: c.pilier.label }} dep={filDep} dates={{ chemin, maj: majIso }}
          prix={profil.prix} prixNote={profil.prixNote} garantie={c.garantie}
          accroche={r ? r.accroche : `${phraseDistance(v.slug, v.nom)} ${profil.accroches[rang % profil.accroches.length]}`} />
        {CHANTIERS_VILLE[sl]?.[v.slug] ? (
          <MiniaturesChantier a={v.a} ancre="#chantier-en-images" photos={CHANTIERS_VILLE[sl][v.slug].photos} />
        ) : (
          <MiniaturesChantier a={v.a} photos={photosChantierVille(profil.famille, v.slug, [], 5)} />
        )}
        {(CHANTIERS_VILLE[sl]?.[v.slug]?.photos?.length ?? 0) > 0 && (
          <section id="chantier-en-images" className="py-14 md:py-20 px-4 scroll-mt-20" style={{ background: '#0d0d0d' }}>
            <div className="max-w-5xl mx-auto">
              <MediasChantier photos={CHANTIERS_VILLE[sl][v.slug].photos} titre={CHANTIERS_VILLE[sl][v.slug].titre} lien={CHANTIERS_VILLE[sl][v.slug].lien} />
            </div>
          </section>
        )}

        {/* En bref */}
        <section className="px-4 pb-4" style={{ background: '#080808' }}>
          <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.25)' }}>
            <p className="text-xs font-bold uppercase tracking-widest mb-3 text-center" style={{ color: '#F0562A' }}>En bref</p>
            <ul className="space-y-2">
              {enBref.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-white/85 text-sm md:text-base leading-relaxed">
                  <Check className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#F0562A' }} /><span>{avecPrix(t)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Vidéos de chantier juste sous « En bref » (19/11/2026) */}
        {(CHANTIERS_VILLE[sl]?.[v.slug]?.videos?.length ?? 0) > 0 && (
          <VideosEnHaut videos={CHANTIERS_VILLE[sl][v.slug].videos!} titre={`Notre chantier ${v.a} en vidéo`} lien={CHANTIERS_VILLE[sl][v.slug].lien} />
        )}
        {/* 29/12/2026 : guêpes et frelons, chantiers filmés les plus proches (lieu et distance réels), données VideoObject */}
        {!(CHANTIERS_VILLE[sl]?.[v.slug]?.videos?.length) && nids && (
          <VideosEnHaut videos={nids.videos} titre={`${c.basePath.includes('guepes') ? 'Destruction de nid de guêpes' : 'Destruction de nid de frelons'} : nos interventions en vidéo près ${deVille(v.nom)}`}
            intro={nids.surPlace ? undefined : `Nous n’avons pas encore filmé d’intervention ${v.a}. Voici nos chantiers filmés les plus proches : la méthode est la même chez vous.`}
            mentions={nids.mentions} />
        )}

        <BandeauDevis slug={v.slug} mot={MOT_DEVIS[sl]} a={v.a} prix={premierPrix(c.enBref) ?? PRIX_DEPART[sl] ?? null} />

        {r ? (
          <>
            <PunEssentielVille r={r} />
            <PunSociete r={r} sur={sl === 'pigeons' ? 'Votre société de dépigeonnage' : undefined} />
            <PunQuartiers r={r} />
            <CafEspeces r={r} />
            <PunLocal r={r} />
            {(c.basePath === '/destruction-nid-guepes' || c.basePath === '/destruction-nid-frelon') && <LogementsVille slug={v.slug} nom={v.nom} a={v.a} famille={c.basePath.includes('guepes') ? 'guepes' : 'frelons'} />}
          </>
        ) : (<>
        {/* ── CONTEXTE LOCAL ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-6">{c.titre} {v.a} : <span style={{ color: '#F0562A' }}>ce que nous constatons</span></h2>
            {v.contexte.map((p) => (
              <p key={p.slice(0, 24)} className="text-white/70 leading-relaxed mb-4">{inline(p)}</p>
            ))}
            {!tx && <><h3 className="text-lg md:text-xl font-black text-white mt-10 mb-4">{c.cachettes.titre} {v.a}</h3>
            <ul className="grid sm:grid-cols-2 gap-3 text-left">
              {cachettes.map((l) => (
                <li key={l} className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-white/80 text-sm cs-carte" >
                  <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: '#F0562A' }} />{l}
                </li>
              ))}
            </ul>
            {rang % 2 === 1 && <p className="text-white/60 text-sm mt-4">{c.cachettes.signes}</p>}</>}
          </div>
        </section>

        <ContexteLocal slug={v.slug} service={serviceLocal(c.pilier.href, c.basePath)} a={v.a} />
        <ChiffresVille slug={v.slug} nuisible={c.titre} />
        <PhotoNuisibleVille basePath={c.basePath} a={v.a} />
        <LocalVille slug={v.slug} base={c.basePath} nom={v.nom} titre={c.localTitre ? c.localTitre(v.a, v.nom) : `${c.titre} ${v.a} : ce qui est propre à ${v.nom}`} paras={[...(c.local?.[v.slug] ?? []), ...(LOCAL_POLE_FAMILLES[c.basePath]?.[v.slug] ?? []), ...(c.fiche && (c.local?.[v.slug]?.length ?? 0) < 10 ? c.fiche(v, autres) : [])]} />
        </>)}
        {sl === 'puces' && !r && <PucesBloc1 slug={v.slug} a={v.a} nom={v.nom} />}

        {/* 12/12/2026 : guêpes et frelons ont chacun leur page ; chaque page renvoie vers l'autre dans la même ville */}
        {c.basePath === '/destruction-nid-frelon' && VILLES_GUEPES.some((x) => x.slug === v.slug) && (
          <p className="max-w-4xl mx-auto px-4 mb-10 text-sm text-white/60 text-center">
            Un nid de guêpes plutôt (coffre de volet roulant, tuiles, trou de mur, pelouse) ? Voir notre page <a href={`/destruction-nid-guepes/${v.slug}`} className="underline font-bold" style={{ color: '#F0562A' }}>destruction de nid de guêpes {v.a}</a>.
          </p>
        )}
        {c.basePath === '/destruction-nid-guepes' && (
          <p className="max-w-4xl mx-auto px-4 mb-10 text-sm text-white/60 text-center">
            Des frelons plutôt que des guêpes (nid en boule dans un arbre, gros insectes à tête orange ou à pattes jaunes) ? Voir notre page <a href={`/destruction-nid-frelon/${v.slug}`} className="underline font-bold" style={{ color: '#F0562A' }}>destruction de nid de frelons {v.a}</a>.
          </p>
        )}
        {/* Rats aussi ? page dératisation de la même ville */}
        {VILLES_DERATISATION.some((x) => x.slug === v.slug) && (
          <p className="max-w-4xl mx-auto px-4 -mt-6 mb-10 text-sm text-white/60 text-center">
            {serviceLocal(c.pilier.href, c.basePath) === 'souris' ? 'Des rats plutôt que des souris ?' : `Des rats ou des souris ${v.a} aussi ?`} Voir notre page <a href={`/deratisation/${v.slug}`} className="underline font-bold" style={{ color: '#F0562A' }}>dératisation {v.a}</a>, rats et souris dès 120 €.
          </p>
        )}
        {serviceLocal(c.pilier.href, c.basePath) === 'souris' && VILLES_PUCES.some((x) => x.slug === v.slug) && (
          <p className="max-w-4xl mx-auto px-4 -mt-6 mb-10 text-sm text-white/60 text-center">
            Les souris transportent des puces : si vous êtes piqué, voir aussi notre page <a href={`/puces/${v.slug}`} className="underline font-bold" style={{ color: '#F0562A' }}>puces {v.a}</a>.
          </p>
        )}

        {/* Avis Google d'un client de cette ville pour ce nuisible, s'il y en a un */}
        {r?.blocs ? (
          <>
            <PunIntervention r={r} />
            <PunBloc b={r.blocs.methodes} sur="Le bon traitement" />
            <PunCas r={r} />
            <PunBloc b={r.blocs.pourquoi} sur="Nos engagements" bg="#0d0d0d" />
            <PunAttenteVille r={r} />
          </>
        ) : tx ? <SectionsTexte blocs={tx.blocs} /> : (
          <>
            <SituationsVille famille={profil.famille} slug={v.slug} a={v.a} />
            <EtapesVille slug={v.slug} a={v.a} titre={profil.etapesTitre(v.a)} etapes={profil.etapes} />
          </>
        )}

        <TarifsVille titre={`Quel prix pour ${profil.tarifsObjet} ${v.a}${codePostal(v.slug) ? ` (${codePostal(v.slug)})` : ''} ?`} prix={premierPrix(c.enBref) ?? PRIX_DEPART[sl] ?? undefined} objet={profil.tarifsObjet} lieu={v.a} intro={r?.blocs ? r.blocs.tarifsIntro : profil.tarifsIntro} lignes={profil.tarifs}
          note={`Prix TTC. Garantie ${c.garantie ?? '1 an'} sur ${c.basePath === '/depigeonnage' ? 'nos poses' : 'nos traitements'}, devis gratuit.${c.basePath === '/destruction-nid-guepes' ? ' Véhicule discret (banalisé) sur demande.' : ''}`} />

        {/* 28/11/2026 : urgence, traitement, société, exterminateur (mots-clés demandés, 3 versions par paragraphe) */}
        {r?.blocs ? <PunBloc b={r.blocs.urgence} sur={({ cafards: 'Urgence cafards', souris: 'Urgence souris', puces: 'Urgence puces', mites: 'Urgence mites', pigeons: 'Urgence pigeons', fourmis: 'Urgence fourmis', chenilles: 'Urgence chenilles' } as Partial<Record<ServiceLocal, string>>)[sl] ?? 'Urgence guêpes et frelons'} bg="#0d0d0d" /> : familleDepuisBase(c.basePath) && <UrgenceNuisible famille={familleDepuisBase(c.basePath)!} slug={v.slug} a={v.a} cp={codePostal(v.slug)} />}
        {avisLocaux.length > 0 && <AvisGoogle ordre={avisLocaux} />}
        <AvisDefilants depart={rang + 3} />
        <GalerieChantiersVille famille={profil.famille} slug={v.slug} a={v.a} />

        {r?.blocs ? (
          <>
            <PunBloc b={r.blocs.garantie} sur="Garantie" />
            <PunBloc b={r.blocs.pros} sur="Professionnels" bg="#0d0d0d" />
            <PunBloc b={r.blocs.prevention} sur="Prévention" />
            <PunQuiPaie r={r} />
          </>
        ) : tx ? null : (<>
        {/* ── CONTENU DÉTAILLÉ ── */}
        {sections && (
          <section className="py-14 md:py-20 px-4" style={{ background: '#0a0a0a' }}>
            <div className="max-w-4xl mx-auto space-y-12">
              {sections.map((s) => (
                <div key={s.titre}>
                  <h2 className="text-2xl md:text-3xl font-black text-white mb-5 text-center">{s.titre}</h2>
                  {s.paras.map((p) => (
                    <p key={p.slice(0, 30)} className="text-white/70 leading-relaxed mb-4 text-center">{inline(p)}</p>
                  ))}
                  {s.table && (
                    <div className="overflow-x-auto rounded-2xl mt-2 cs-carte" >
                      <table className="w-full text-sm">
                        <thead>
                          <tr>{s.table.head.map((h, j) => <th key={h || j} scope="col" className="text-left font-bold px-4 py-3" style={{ color: '#F0562A' }}>{h || <span className="sr-only">Critère</span>}</th>)}</tr>
                        </thead>
                        <tbody>
                          {s.table.rows.map((r) => (
                            <tr key={r[0]} className="border-t border-white/10">
                              {r.map((cell, j) => j === 0
                                ? <th key={j} scope="row" className="px-4 py-3 align-top text-left text-white font-bold">{inline(cell)}</th>
                                : <td key={j} className="px-4 py-3 align-top text-white/70">{inline(cell)}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {s.liste && (
                    <ul className="space-y-2 mt-2">
                      {s.liste.map((t) => (
                        <li key={t.slice(0, 30)} className="flex items-start gap-2.5 text-white/75 leading-relaxed">
                          <Check className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#F0562A' }} /><span>{inline(t)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {rang % 2 === 0 && <p className="text-white/55 text-sm text-center">
                Espèces, causes, risques et erreurs à éviter : tout est détaillé sur{' '}
                <a href={c.pilier.href} className="underline" style={{ color: '#F0562A' }}>{c.pilier.lien}</a>.
              </p>}
            </div>
          </section>
        )}

        {/* ── MÉTHODES ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#111' }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3 text-center">Nos méthodes {v.a} : <span style={{ color: '#F0562A' }}>avec ou sans produit</span></h2>
            <p className="text-white/55 mb-8 max-w-2xl mx-auto text-center">{introMethodes}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {methodes.map((m) => {
                const contenu = (
                  <>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-widest rounded-full px-2.5 py-1 mb-3"
                      style={{ color: '#F0562A', background: 'rgba(232,68,26,0.12)' }}>{m.tag}</span>
                    <h3 className="text-xl font-black text-white mb-2">{m.titre}</h3>
                    <p className="text-white/65 text-sm leading-relaxed">{premierePhrase(m.texte)}</p>
                  </>
                )
                return m.href ? (
                  <a key={m.titre} href={m.href} className="rounded-2xl p-6 transition-colors hover:bg-white/[0.06] cs-carte" >{contenu}</a>
                ) : (
                  <div key={m.titre} className="rounded-2xl p-6 cs-carte" >{contenu}</div>
                )
              })}
            </div>
            {avecEncadre && (
            <div className="rounded-2xl p-6 mt-6 cs-carte" >
              <h3 className="text-lg font-black text-white mb-3 text-center">{c.encadre.titre}</h3>
              {c.encadre.intro && <p className="text-white/60 text-sm mb-3">{c.encadre.intro}</p>}
              <ul className="space-y-2">
                {c.encadre.items.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-sm text-white/75">
                    <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#F0562A' }} />{t}
                  </li>
                ))}
              </ul>
            </div>
            )}
            {c.alternative && !avecEncadre && (
              <div className="rounded-2xl p-6 mt-6" style={{ background: 'rgba(232,68,26,0.08)', border: '1px solid rgba(232,68,26,0.35)' }}>
                <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#F0562A' }}>{c.alternative.surtitre}</p>
                <p className="text-lg font-black text-white mb-2">{c.alternative.titre}</p>
                <p className="text-white/70 text-sm leading-relaxed mb-3">{c.alternative.texte}</p>
                <a href={c.alternative.href} className="text-sm font-bold underline" style={{ color: '#F0562A' }}>{c.alternative.lien}</a>
              </div>
            )}
          </div>
        </section>

        {/* ── DÉROULÉ DE L'INTERVENTION + PUBLICS ── */}
        {c.publics && !avecEncadre && (
          <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
            <div className="max-w-4xl mx-auto space-y-14">
              {/* Déroulé et publics en alternance d'une ville à l'autre (les méthodes restent sur toutes les pages) */}
              {c.publics && !avecEncadre && (
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-white mb-6 text-center">{c.publics.titre}</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    {c.publics.cartes.map((p) => (
                      <div key={p.titre} className="rounded-2xl p-6 cs-carte" >
                        <h3 className="text-lg font-black text-white mb-2">{p.titre}</h3>
                        <p className="text-white/65 text-sm leading-relaxed">{inline(p.texte)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── CONTENU APPROFONDI ── */}
        {ap && (
          <>
            <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-4 text-center leading-tight">{ap.protocoleTitre(v.a)}</h2>
                <p className="text-white/60 mb-8 max-w-3xl mx-auto text-center leading-relaxed">{inline(pick(ap.protocoleIntro, 1))}</p>
                <ol className="space-y-4">
                  {ap.etapes.map((variantes, i) => {
                    const [t, x] = pick(variantes, i + 2).replaceAll('{a}', v.a).split('|')
                    return (
                      <li key={i} className="flex gap-4 rounded-2xl p-5 cs-carte" >
                        <span className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-black text-white" style={{ background: ACCENT }}>{i + 1}</span>
                        <div>
                          <h3 className="font-black text-white mb-1">{t}</h3>
                          <p className="text-white/65 text-sm leading-relaxed">{inline(x)}</p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </section>
            <section className="py-14 md:py-20 px-4" style={{ background: '#111' }}>
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-6 text-center leading-tight">{ap.cycleTitre(v.a)}</h2>
                <div className="space-y-4 text-white/65 leading-relaxed">
                  {ap.cycle.map((variantes, i) => <p key={i}>{inline(pick(variantes, i + 9).replaceAll('{a}', v.a))}</p>)}
                </div>
              </div>
            </section>
            <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-4 text-center leading-tight">{ap.recidiveTitre(v.a)}</h2>
                <p className="text-white/60 mb-8 max-w-3xl mx-auto text-center leading-relaxed">{inline(pick(ap.recidiveIntro, 4))}</p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {tourne(ap.recidive, melange(hv + 29) % ap.recidive.length).slice(0, 6).map((t) => (
                    <li key={t} className="flex items-start gap-3 rounded-xl p-4 text-sm text-white/75 leading-relaxed cs-carte" >
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#F0562A' }} /><span>{inline(t)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </>
        )}

        </>)}

        {sl === 'puces' && !r && <PucesBloc2 slug={v.slug} a={v.a} nom={v.nom} />}

        {/* ── GUIDES ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6 text-center">Nos guides : {c.titre.toLowerCase()}, traitement et prévention</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {c.guides.map((g) => (
                <a key={g.href} href={g.href} className="group rounded-xl p-5 transition-colors hover:bg-white/[0.06] cs-carte" >
                  <BookOpen className="w-5 h-5 mb-3" style={{ color: '#F0562A' }} />
                  <p className="text-white font-bold text-sm leading-snug mb-2">{g.label}</p>
                  <span className="k-xb" style={{ color: '#F0562A' }}>
                    Lire <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
            <p className="text-white/60 text-sm mt-6 text-center">
              Voir aussi <a href={c.pilier.href} className="underline" style={{ color: '#F0562A' }}>{c.pilier.lien}</a>.
            </p>
          </div>
        </section>

        {r?.blocs ? (
          <section className="py-10 px-4" style={{ background: '#080808' }}>
            <p className="max-w-3xl mx-auto text-center text-white/75 leading-relaxed">{enrichi(r.blocs.mairieNote)}</p>
          </section>
        ) : <ContactMairie slug={v.slug} service={serviceLocal(c.pilier.href, c.basePath)} a={v.a} />}

        {/* ── FAQ ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#111' }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-center">Vos questions : {c.titre.toLowerCase()} {v.a}</h2>
            <div className="space-y-3">
              {faq.map((f, i, liste) => (
                <details key={f.q} className="k-fd group" >
                  <summary className="k-fq">
                    {f.q}<span className="k-fx">+</span>
                  </summary>
                  <p className="k-fr">{enrichi(f.a)}</p>
                  <FaqLien wa={i === liste.length - 1} q={f.q} a={brut(f.a)} ctx={{ page: `${c.basePath}/${v.slug}`, base: c.basePath, slug: v.slug, a: v.a, dep: depDeCode(v.code), existe: existePage }} />
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── E-E-A-T ── */}
        <section className="py-12 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7 cs-carte" >
            <div className="flex items-start gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 flex-shrink-0" style={{ color: '#F0562A' }} />
              <div>
                <p className="k-tb">Rédigé par Houssem Hattab, gérant d&apos;Allo Nuisible IDF, et notre équipe technique</p>
                <p className="text-white/55 text-sm">{c.certification} <DatesTexte chemin={chemin} maj={majIso} />.</p>
              </div>
            </div>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-2">Sources</p>
            <ul className="space-y-1">
              {[...(r?.sources ?? []), ...(tx?.sources ?? []), ...c.sources].filter((x, i, l) => l.findIndex((y) => y.url === x.url) === i).map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="k-lu">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PoleSaintMaurice slug={v.slug} famille={c.basePath.slice(1) as Famille} />
        <MaillageVille basePath={c.basePath} mot={c.titre} code={v.code} slug={v.slug} a={v.a} />
        <AutresServicesVille nom={v.nom} a={v.a} liens={autresServicesVille(v.slug, profil.famille)} />

        {/* ── APPEL FINAL + MAILLAGE ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-6">{c.titre} {v.a} ?</h2>
            <a href={PHONE_HREF}
              className="inline-flex items-center gap-2.5 font-black text-white px-8 py-4 rounded-2xl transition-all hover:brightness-110"
              style={{ background: ACCENT, boxShadow: '0 6px 28px rgba(232,68,26,0.4)' }}>
              <Phone className="w-5 h-5" /> {PHONE}
            </a>
<BoutonWhatsApp />
            <p className="text-white/60 text-sm mt-8">
              Nous intervenons aussi à {v.proches.join(', ')}.{' '}
              <a href={v.zoneHref} className="underline hover:text-white">Tous nos services {v.a}</a>
            </p>
            <div className="mt-10">
              <p className="text-white/60 text-xs uppercase tracking-widest mb-4">{c.autresTitre}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {parNom(autres).map((x) => (
                  <a key={x.slug} href={`${c.basePath}/${x.slug}`}
                    className="k-pl3"
                    style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
                    {x.nom}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
