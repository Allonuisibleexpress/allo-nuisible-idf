import { parNom } from '@/lib/tri-villes'
import { GERANT } from '@/lib/seo'
import { DatesTexte } from '@/components/DatesPage'
import { datesPage } from '@/lib/dates-pages'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'
import { notFound } from 'next/navigation'
import DeratEco from '@/components/DeratEco'
import { VILLES_PUCES } from '@/lib/villes-puces'
import MaillageVille from '@/components/MaillageVille'
import LocalVille from '@/components/LocalVille'
import { LOCAL_DERATISATION_94 } from '@/lib/local-deratisation-94'
import { LOCAL_POLE_DERATISATION } from '@/lib/local-pole'
import { LOCAL_DERATISATION_75_92 } from '@/lib/local-deratisation-75-92'
import { LOCAL_DERATISATION_GC } from '@/lib/local-deratisation-gc'
import { LOCAL_DERATISATION_NOUVELLES } from '@/lib/local-deratisation-nouvelles'
import ContenuNuisible, { MiniaturesChantier } from '@/components/ContenuNuisible'
import ProtocoleCondense, { PROTOCOLE_DERATISATION } from '@/components/ProtocoleCondense'
import { CONTENU_DERATISATION } from '@/lib/contenu-nuisibles/deratisation'
import DepartementServicePage, { metaDep } from '@/components/DepartementServicePage'
import { DEP_SLUGS, estDep, filDepartement } from '@/lib/departements-services'
import { voisinesGaranties } from '@/lib/centres-villes'
import { ficheDeratisation } from '@/lib/fiche-nuisible'
import { Phone, ArrowRight, MapPin, Check, BookOpen, ShieldCheck } from '@/components/icones'
import Navbar from '@/components/Navbar'
import { avecPrix } from '@/components/PrixGros'
import { HeroVille, TarifsVille, AutresServicesVille, phraseDistance, schemaPrestataire, schemaOffre } from '@/components/VilleBlocs'
import AvisDefilants from '@/components/AvisDefilants'
import GalerieChantiersVille, { photosChantierVille } from '@/components/GalerieChantiersVille'
import SituationsVille from '@/components/SituationsVille'
import { autresServicesVille } from '@/lib/services-ville'
import { codePostal } from '@/lib/codes-postaux'
import { enrichi } from '@/components/ArticleService'
import { faqLongueTraine } from '@/lib/faq-longue-traine'
import { saisonVille } from '@/lib/saisons-faq'
import { faqLocaleDeratisation } from '@/lib/faq-locale'
import PoleSaintMaurice from '@/components/PoleSaintMaurice'
import PhotoNuisibleVille from '@/components/PhotoNuisibleVille'
import BandeauDevis from '@/components/BandeauDevis'
import Footer from '@/components/Footer'
import { pageMetadata, SITE_URL } from '@/lib/seo'
import ContexteLocal from '@/components/ContexteLocal'
import UrgenceDeratisation from '@/components/UrgenceDeratisation'
import GuideVille from '@/components/GuideVille'
import { GUIDE_DERATISATION, GUIDE_PLUS } from '@/lib/guide-deratisation-villes'
import ContactMairie from '@/components/ContactMairie'
import AvisGoogle from '@/components/AvisGoogle'
import { avisVille } from '@/lib/avis-google'
import MediasChantier from '@/components/MediasChantier'
import VideosEnHaut from '@/components/VideosEnHaut'
import LogementsVille from '@/components/LogementsVille'
import { distanceDe, mentionDistance, deVille } from '@/lib/videos-proches'
import FaqLien from '@/components/FaqLien'
import { existePage, depDeCode } from '@/lib/villes-famille'
import DossierLocal from '@/components/DossierLocal'
import { DOSSIERS_DERATISATION } from '@/lib/dossiers-deratisation'
import VignettesChantier from '@/components/VignettesChantier'
import { CHANTIER_DIOGENE, CHANTIER_RAT_PARIS_16, CHANTIER_SOURIS_PARIS_11, PHOTOS_CHANTIERS } from '@/lib/photos-chantiers'
import { refonteDerat } from '@/lib/refonte-deratisation'
import { blocsDerat } from '@/lib/blocs-deratisation'
import { DeratPourquoi, DeratSaisons, DeratErreurs, DeratApres } from '@/components/DeratBlocsPlus'
import { RefonteEssentiel, RefonteSignes, RefonteSoiMeme, RefonteLieux } from '@/components/RefonteEnrichi'
import { RefonteSociete, RefonteQuartiers, RefonteIntervention, RefonteDeratiseur, RefonteMairie } from '@/components/RefonteDeratisation'
import { VILLES_SOURIS } from '@/lib/villes-souris'
import {
  VILLES_DERATISATION, GUIDES_RONGEURS, SOURCES_DERATISATION, MAJ_DERATISATION, getVilleDeratisation,
} from '@/lib/villes-deratisation'

const ACCENT = '#E8441A'
const PHONE = '07 68 07 72 19'
const PHONE_HREF = 'tel:+33768077219'

export const dynamicParams = false

export function generateStaticParams() {
  return [...VILLES_DERATISATION.map((v) => ({ ville: v.slug })), ...DEP_SLUGS.map((d) => ({ ville: d }))]
}

export function generateMetadata({ params }: { params: { ville: string } }) {
  if (estDep(params.ville)) return metaDep('deratisation', params.ville)
  const v = getVilleDeratisation(params.ville)
  if (!v) return {}
  const cp = codePostal(v.slug)
  // Titre (12/11/2026) : structure d'Express (rats et souris + prix) avec un argument en plus (7j/7) quand il tient en 60 caractères.
  // Ordre de repli : argument, puis code postal, puis département ; jamais sans « rats et souris » ni « dès 120 € ».
  const dep = cp ? cp.slice(0, 2) : ''
  // 19/11/2026 : le code postal complet passe en priorité, comme les premiers résultats Google (« Dératisation Ville (94410) »).
  const titres = [
    ...(cp ? [`Dératisation ${v.nom} (${cp}) : rats et souris dès 120 €`, `Dératisation ${v.nom} (${cp}) : rats, souris dès 120 €`, `Dératisation ${v.nom} (${cp}) : dès 120 €, 7j/7`] : []),
    ...(cp ? [`Dératisation ${v.nom} (${dep}) : rats et souris dès 120 €, 7j/7`] : []),
    `Dératisation ${v.nom} : rats et souris dès 120 €, 7j/7`,
    ...(cp ? [`Dératisation ${v.nom} (${cp}) : rats et souris dès 120 €`, `Dératisation ${v.nom} (${dep}) : rats et souris dès 120 €`] : []),
    `Dératisation ${v.nom} : rats et souris dès 120 €`,
  ]
  // 13/11/2026 : noms très longs, « Saint » et « Sainte » abrégés dans le titre seulement (le texte garde le nom complet)
  const court = v.nom.replace(/\bSainte-/g, 'Ste-').replace(/\bSaint-/g, 'St-')
  titres.push(`Dératisation ${v.nom} : rats, souris dès 120 €`, `Dératisation ${court} : rats et souris dès 120 €`, `Dératisation ${court} : rats, souris dès 120 €`)
  const title = titres.find((t) => t.length <= 60) ?? `Dératisation ${court} : rats, souris dès 120 €`
  // 27/11/2026 : le 16e a deux codes postaux (75016 au sud, 75116 au nord), les deux dans la description
  const cpDesc = v.slug === 'paris-16' ? '75016, 75116' : cp
  const desc = `Dératisation ${v.a}${cpDesc ? ` (${cpDesc})` : ''} : rats et souris, postes sécurisés ou pièges, accès rebouchés. Dès 120 € TTC, devis gratuit, garantie 1 an, 7j/7.`
  const description = desc.length <= 160 ? desc : desc.replace(', 7j/7.', '.')
  return pageMetadata({ title, description, path: `/deratisation/${v.slug}` })
}

const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }

// Accroche du haut de page, en rotation d'une ville à l'autre
const ACCROCHES = [
  'Rats ou souris : un technicien certifié trouve par où ils entrent, pose les bons dispositifs et rebouche les accès.',
  'Bruits la nuit, crottes, emballages rongés ? Nous intervenons vite, en général le jour même, avec une garantie d’un an.',
  'Postes sécurisés, pièges ou piège Ekomille sans raticide : la méthode est choisie avec vous selon le lieu.',
  'Appartement, maison, commerce ou copropriété : diagnostic, traitement et colmatage, avec attestation pour les pros.',
  'Le plus important n’est pas seulement d’éliminer les rongeurs, mais de les empêcher de revenir : c’est notre méthode.',
]

const ETAPES = [
  ['Appel ou photo|Une photo des crottes ou des dégâts suffit en général pour savoir s’il s’agit de rats ou de souris. Vous avez le prix tout de suite.', 'Devis gratuit|Vous décrivez la situation, nous vous annonçons le tarif avant de nous déplacer.', 'Premier contact|Un appel ou un message WhatsApp : nous identifions le rongeur et fixons le prix, sans engagement.'],
  ['Diagnostic|Le technicien identifie l’espèce (surmulot, rat noir, souris), les couloirs de passage et les points d’entrée.', 'Recherche des accès|Gaines, passages de tuyaux, bas de portes, grilles : chaque entrée possible est repérée.', 'Inspection|Caves, cuisine, combles et extérieurs sont contrôlés pour localiser les nids et les passages.'],
  ['Dispositif adapté|Postes d’appâtage sécurisés et verrouillés, pièges mécaniques ou connectés, ou piège Ekomille sans raticide.', 'Traitement|Les dispositifs sont placés sur les passages, hors de portée des enfants et des animaux.', 'Pose des postes|Raticide professionnel en postes fermés à clé, ou pièges selon le lieu et vos préférences.'],
  ['Colmatage et garantie|Les accès trouvés sont rebouchés, les postes contrôlés. Garantie 1 an, attestation pour les professionnels.', 'Suivi|Contrôle des dispositifs, accès fermés pour éviter le retour des rongeurs, garantie 1 an.', 'Fermeture des accès|Sans colmatage, d’autres rongeurs reviennent : nous bouchons les passages et vous garantissons 1 an.'],
]

export default function DeratisationVillePage({ params }: { params: { ville: string } }) {
  if (estDep(params.ville)) return <DepartementServicePage s="deratisation" d={params.ville} />
  const v = getVilleDeratisation(params.ville)
  if (!v) notFound()

  const url = `${SITE_URL}/deratisation/${v.slug}`
  const filDep = filDepartement('/deratisation', v.code)
  // Maillage (13/11/2026) : les 12 villes les plus proches avec une page dératisation
  const autres = voisinesGaranties(VILLES_DERATISATION, v.slug)
  // Refonte page par page (22/11/2026) : dossier local original, à la place des blocs communs répétés
  const r0 = refonteDerat(v.slug)
  // 07/12/2026 : textes écrits pour la ville (lib/blocs-deratisation/<slug>.json), à la place des blocs communs
  const b = r0 ? blocsDerat(v.slug) : undefined
  const r = r0 && b ? { ...r0, intervention: { ...r0.intervention, etapes: b.intervention }, dératiseur: b.cas ? { ...r0.dératiseur, cas: b.cas } : r0.dératiseur, mairie: b.quiFait ? { ...r0.mairie, paras: b.quiFait } : r0.mairie } : r0
  const dateMaj = b?.maj ?? r?.maj ?? MAJ_DERATISATION
  const chemin = `/deratisation/${v.slug}`
  const dates = datesPage(chemin, dateMaj)

  // Résumé factuel, repris tel quel pour les moteurs et les assistants IA
  const rang = Math.max(0, VILLES_DERATISATION.findIndex((x) => x.slug === v.slug))
  const faqBase = [...v.faq, ...(GUIDE_DERATISATION[v.slug]?.faq ?? []), saisonVille('deratisation', v.slug)]
  // 18/11/2026 : 8 questions par page, les nouvelles construites sur les données locales de la ville (lib/faq-locale.ts)
  const faq = b ? b.faq : r ? [...r.faq, ...faqLongueTraine(v.slug, v.a)] : [...faqBase, ...faqLocaleDeratisation(v, faqBase)]
  // 22/11/2026 : les réponses des pages refondues peuvent contenir **gras** et [liens](/url) ; texte brut pour Google
  const brut = (s: string) => s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const enBref = b?.enBref ?? [
    v.code === '75'
      ? `Allo Nuisible IDF réalise la dératisation ${v.a} et dans les arrondissements voisins.`
      : `Allo Nuisible IDF réalise la dératisation ${v.a} (${v.departement}, ${v.code}) et dans les communes proches.`,
    `Points à contrôler en priorité ${v.a} : ${v.lieux.map((l) => l.charAt(0).toLowerCase() + l.slice(1)).join(', ')}.`,
    'Rongeurs traités : surmulot (rat d\'égout), rat noir, souris domestique.',
    'Méthodes : postes d\'appâtage sécurisés avec raticide professionnel, pièges mécaniques ou connectés, colmatage des points d\'entrée.',
    'Techniciens certifiés Certibiocide, intervention possible le jour même, 7j/7.',
    'Devis gratuit avant intervention, garantie 1 an, attestation fournie aux professionnels.',
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `Dératisation ${v.a}`,
        serviceType: 'Dératisation',
        url,
        description: v.description,
        areaServed: { '@type': 'City', name: v.nom, postalCode: codePostal(v.slug) || undefined, containedInPlace: { '@type': 'AdministrativeArea', name: v.departement } },
        provider: schemaPrestataire(),
        offers: schemaOffre('120', 'appartement, rats ou souris'),
      },
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: `Dératisation des rats et souris ${v.a}`,
        datePublished: dates.pub,
        dateModified: dates.maj,
        inLanguage: 'fr-FR',
        author: GERANT,
        publisher: { '@id': 'https://allonuisibleidf.fr/#entreprise' },
        about: { '@type': 'Thing', name: 'Dératisation' },
      },
      ...(v.slug === CHANTIER_RAT_PARIS_16.ville ? CHANTIER_RAT_PARIS_16.photos.map((k) => ({
        '@type': 'ImageObject',
        contentUrl: `${SITE_URL}${PHOTOS_CHANTIERS[k].src}`,
        name: PHOTOS_CHANTIERS[k].alt,
        caption: PHOTOS_CHANTIERS[k].legende,
        creditText: 'Allo Nuisible IDF',
      })) : []),
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: brut(f.a) } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Dératisation', item: `${SITE_URL}/services/deratisation` },
          ...(filDep ? [{ '@type': 'ListItem', position: 3, name: filDep.label, item: `${SITE_URL}${filDep.href}` }] : []),
          { '@type': 'ListItem', position: filDep ? 4 : 3, name: v.nom, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <HeroVille slug={v.slug} nom={v.nom} a={v.a} titre="Dératisation des rats et souris"
          fil={{ href: '/services/deratisation', label: 'Dératisation' }} dep={filDep} dates={{ chemin, maj: dateMaj }}
          prix="120 €" prixNote="Appartement, rats ou souris. Devis gratuit."
          accroche={r ? r.accroche : `${phraseDistance(v.slug, v.nom)} ${ACCROCHES[rang % ACCROCHES.length]}`} />
        <MiniaturesChantier a={v.a} photos={photosChantierVille('deratisation', v.slug, v.slug === CHANTIER_DIOGENE.ville ? CHANTIER_DIOGENE.photos : [], 5)} />

        {/* En bref */}
        <section className="px-4 pb-4" style={{ background: '#080808' }}>
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl p-6 md:p-7" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.25)' }}>
              <p className="text-xs font-bold uppercase tracking-widest mb-3 text-center" style={{ color: '#F0562A' }}>En bref</p>
              <ul className="space-y-2">
                {enBref.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-white/85 text-sm md:text-base leading-relaxed">
                    <Check className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#F0562A' }} /><span>{b ? enrichi(t) : avecPrix(t)}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Lien clair vers la page de référence (22/11/2026) : c'est elle qui doit porter « dératisation » seul */}
            <p className="text-center text-sm text-white/65 mt-4">
              Méthodes, prix et garanties : tout savoir sur notre{' '}
              <a href="/services/deratisation" className="font-bold underline underline-offset-4" style={{ color: '#F0562A' }}>dératisation en Île-de-France</a>.
            </p>
          </div>
        </section>

        {/* 24/12/2026 : maison dératisée à Paris 16e, rongeurs morts récupérés au deuxième passage */}
        {v.slug === CHANTIER_RAT_PARIS_16.ville && (
          <section id="chantier-paris-16" className="py-12 md:py-16 px-4 scroll-mt-20" style={{ background: '#0d0d0d' }}>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#F0562A' }}>
                Intervention du <time dateTime={CHANTIER_RAT_PARIS_16.date}>15 décembre 2026</time>
              </p>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-4">Rats dans une maison à Paris 16e : les rongeurs morts récupérés au deuxième passage</h2>
              <p className="text-white/75 leading-relaxed mb-8">
                Nous avons <strong className="text-white">dératisé une maison dans le 16e arrondissement de Paris</strong>. Ces photos ont été prises lors de notre <strong className="text-white">deuxième passage</strong> : notre équipe est revenue sur place pour <strong className="text-white">récupérer les rongeurs morts</strong> après le traitement.
              </p>
              <MediasChantier photos={CHANTIER_RAT_PARIS_16.photos} titre="" />
            </div>
          </section>
        )}

        {/* Vidéos du chantier, juste sous « En bref » (19/11/2026) */}
        {v.slug === CHANTIER_DIOGENE.ville && (
          <VideosEnHaut videos={[...CHANTIER_DIOGENE.videos.filter((x) => !x.src.includes('avant-apres')), ...CHANTIER_DIOGENE.videos.filter((x) => x.src.includes('avant-apres'))]} titre={`Notre dernier chantier ${v.a} en vidéo`} lien={{ href: CHANTIER_DIOGENE.article, label: 'Lire le récit complet de l’intervention' }} />
        )}
        {/* Autres villes : le chantier filmé le plus proche (Maisons-Alfort), lieu et distance indiqués (19/11/2026) */}
        {/* 06/12/2026 : chantier filmé à Paris 11e (trois souris sur une plaque), en tête de la page Paris 11e */}
        {v.slug === CHANTIER_SOURIS_PARIS_11.ville && (
          <VideosEnHaut videos={[CHANTIER_SOURIS_PARIS_11.video, ...CHANTIER_DIOGENE.videos.filter((x) => !x.src.includes('avant-apres')).slice(0, 1)]} titre={`Notre chantier ${v.a} en vidéo`}
            mentions={(() => { const d = distanceDe(v.slug, CHANTIER_DIOGENE.ville); return d ? { [CHANTIER_DIOGENE.videos.filter((x) => !x.src.includes('avant-apres'))[0].src]: mentionDistance({ ville: CHANTIER_DIOGENE.ville, distance: d }, v.nom) } : undefined })()}
            lien={{ href: CHANTIER_SOURIS_PARIS_11.article, label: 'Lire le récit de l’intervention à Paris 11e' }} />
        )}
        {v.slug !== CHANTIER_DIOGENE.ville && v.slug !== CHANTIER_SOURIS_PARIS_11.ville && (() => {
          const d = distanceDe(v.slug, CHANTIER_DIOGENE.ville)
          if (d === null) return null
          // 20/11 : pas la vidéo avant/après du logement (demande de l'utilisateur), seulement les rats : ramassage + rats 2 jours après
          const vidsD = CHANTIER_DIOGENE.videos.filter((x) => !x.src.includes('avant-apres')).slice(0, 2)
          const m = mentionDistance({ ville: CHANTIER_DIOGENE.ville, distance: d }, v.nom)
          // 06/12/2026 : à Paris, le chantier des souris du 11e passe en premier (plus proche)
          const d11 = v.slug.startsWith('paris-') ? distanceDe(v.slug, CHANTIER_SOURIS_PARIS_11.ville) : null
          const vids = d11 !== null ? [CHANTIER_SOURIS_PARIS_11.video, ...vidsD] : vidsD
          const mentions: Record<string, string> = Object.fromEntries(vidsD.map((x) => [x.src, m]))
          if (d11 !== null) mentions[CHANTIER_SOURIS_PARIS_11.video.src] = mentionDistance({ ville: CHANTIER_SOURIS_PARIS_11.ville, distance: d11 }, v.nom)
          return (
            <VideosEnHaut videos={vids} titre={r ? 'Dératisation : notre intervention en vidéo' : `Dératisation : notre intervention en vidéo près ${deVille(v.nom)}`}
              intro={d11 !== null ? `Nous n’avons pas encore filmé d’intervention ${v.a}. Voici nos chantiers filmés les plus proches, à Paris 11e et à Maisons-Alfort : la méthode est la même chez vous.` : `Nous n’avons pas encore filmé d’intervention ${v.a}. Voici notre chantier filmé le plus proche, à Maisons-Alfort : la méthode est la même chez vous.`}
              mentions={mentions} />
          )
        })()}

        <BandeauDevis slug={v.slug} mot="dératisation" a={v.a} prix="120 €" />

        {r ? (
          <>
            <RefonteEssentiel r={r} slug={v.slug} nom={v.nom} a={v.a} cp={codePostal(v.slug)} de={deVille(v.nom)} b={b} />
            <RefonteSociete r={r} />
            <PhotoNuisibleVille basePath="/deratisation" a={r ? '' : v.a} />
            <RefonteQuartiers r={r} />
            {/* paris-16 : page en 1re position, à ne pas modifier */}
            {v.slug !== 'paris-16' && <LogementsVille slug={v.slug} nom={v.nom} a={v.a} famille="rats" />}
            <RefonteSignes r={r} slug={v.slug} nom={v.nom} a={v.a} cp={codePostal(v.slug)} b={b} />
            {b && <DeratPourquoi b={b} />}
          </>
        ) : (
          <>
        {/* ── CONTEXTE LOCAL ── */}
          <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-6 text-center">Rats et souris {v.a} : <span style={{ color: '#F0562A' }}>ce que nous constatons</span></h2>
              {v.contexte.map((p) => (
                <p key={p.slice(0, 24)} className="text-white/70 leading-relaxed mb-4 text-center">{p}</p>
              ))}
              <h3 className="text-lg md:text-xl font-black text-white mt-10 mb-4 text-center">Où chercher les signes de passage {v.a}</h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {v.lieux.map((l) => (
                  <li key={l} className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-white/80 text-sm cs-carte" >
                    <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: '#F0562A' }} />{l}
                  </li>
                ))}
              </ul>
              <p className="text-white/60 text-sm mt-4 text-center">
                Indices fréquents : déjections, traces de grignotage, bruits la nuit dans les cloisons, terriers au pied des murs.
              </p>
            </div>
          </section>
  
          <ContexteLocal slug={v.slug} service="deratisation" a={v.a} />
          <PhotoNuisibleVille basePath="/deratisation" a={r ? '' : v.a} />
          <LocalVille slug={v.slug} base="/deratisation" nom={v.nom} titre={`Dératiseur ${v.a} : ce que nous savons de ${v.nom}`} paras={[...(LOCAL_DERATISATION_94[v.slug] ?? LOCAL_DERATISATION_75_92[v.slug] ?? LOCAL_DERATISATION_GC[v.slug] ?? LOCAL_DERATISATION_NOUVELLES[v.slug] ?? []), ...(LOCAL_POLE_DERATISATION[v.slug] ?? []), ...ficheDeratisation(v)]} />
          {DOSSIERS_DERATISATION[v.slug] && <DossierLocal blocs={DOSSIERS_DERATISATION[v.slug]} surtitre={`Le dossier complet : dératisation ${v.a}`} />}
          <GuideVille guide={GUIDE_DERATISATION[v.slug]} plus={GUIDE_PLUS[v.slug]} nom={v.nom} slug={v.slug} />
          </>
        )}

        {/* 28/11/2026 : urgence, exterminateur, société de dératisation, traitement (mots-clés demandés, 3 versions par paragraphe) */}
        <UrgenceDeratisation slug={v.slug} a={v.a} cp={codePostal(v.slug)} perso={b?.urgence} />

        {/* Page souris de la même ville : chaque page garde son sujet */}
        {VILLES_SOURIS.some((x) => x.slug === v.slug) && (
          <p className="max-w-4xl mx-auto px-4 -mt-6 mb-10 text-sm text-white/60 text-center">
            Uniquement des souris ? Voir notre page <a href={`/souris/${v.slug}`} className="underline" style={{ color: '#F0562A' }}>souris {v.a}</a>.
          </p>
        )}
        {VILLES_PUCES.some((x) => x.slug === v.slug) && (
          <p className="max-w-4xl mx-auto px-4 -mt-6 mb-10 text-sm text-white/60 text-center">
            Rats et souris transportent des puces, qui peuvent rester après leur départ : voir notre page <a href={`/puces/${v.slug}`} className="underline font-bold" style={{ color: '#F0562A' }}>puces {v.a}</a>.
          </p>
        )}

        {/* Avis Google d'un client de cette ville, s'il y en a un */}
        {r ? (
          <>
            <RefonteIntervention r={r} />
            <RefonteLieux r={r} slug={v.slug} nom={v.nom} a={v.a} cp={codePostal(v.slug)} b={b} />
            {b && <DeratSaisons b={b} />}
            <RefonteDeratiseur r={r} />
            <RefonteSoiMeme r={r} slug={v.slug} nom={v.nom} a={v.a} cp={codePostal(v.slug)} de={deVille(v.nom)} b={b} />
            {b && <DeratErreurs b={b} />}
          </>
        ) : (
          <>
            <SituationsVille famille="deratisation" slug={v.slug} a={v.a} />
            <ProtocoleCondense p={PROTOCOLE_DERATISATION} a={v.a} />
          </>
        )}
        <DeratEco a={r ? undefined : v.a} intro={b ? enrichi(b.eco) : undefined} />
        {b && <DeratApres b={b} />}


        <TarifsVille titre={`Quel prix pour une dératisation ${v.a}${codePostal(v.slug) ? ` (${codePostal(v.slug)})` : ""} ?`} prix="120 €" objet="une dératisation" lieu={v.a}
          intro={b?.prix ?? 'Le devis est gratuit et le prix est fixé avant l’intervention. Rats ou souris, le tarif dépend du lieu et de l’ampleur.'}
          lignes={[
            { label: 'Appartement', prix: 'dès 120 €', detail: 'Rats ou souris, postes sécurisés ou pièges' },
            { label: 'Commerce, restaurant', prix: 'sur devis', detail: 'Attestation fournie' },
            { label: 'Copropriété, contrat annuel', prix: 'sur devis', detail: 'Parties communes, passages réguliers' },
          ]}
          note="Prix TTC. Garantie 1 an sur nos traitements." />

        {avisVille('deratisation', v.slug).length > 0 && <AvisGoogle ordre={avisVille('deratisation', v.slug)} />}
        <AvisDefilants depart={rang + 7} />
        <GalerieChantiersVille famille="deratisation" slug={v.slug} a={v.a} exclure={v.slug === CHANTIER_DIOGENE.ville ? CHANTIER_DIOGENE.photos : []} />

        {/* Vrai chantier dans cette ville, en photo et vidéos */}
        {v.slug === CHANTIER_DIOGENE.ville && (
          <section id="chantier-en-images" className="py-14 md:py-20 px-4 scroll-mt-20" style={{ background: '#0d0d0d' }}>
            <div className="max-w-3xl mx-auto">
              <MediasChantier photos={CHANTIER_DIOGENE.photos}
                titre={`Notre dernier chantier ${v.a} : logement très encombré`}
                lien={{ href: CHANTIER_DIOGENE.article, label: 'Lire le récit complet de l’intervention' }} />
            </div>
          </section>
        )}

        {/* ── GUIDES DU BLOG ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6 text-center">Nos guides pour tout comprendre sur les rats</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[...v.guides.slice(0, 2), 'rat-ou-souris-comment-reconnaitre' as const, 'guide-des-rongeurs' as const].map((g) => (
                <a key={g} href={`/blog/${g}`} className="group rounded-xl p-5 transition-colors hover:bg-white/[0.06] cs-carte" >
                  <BookOpen className="w-5 h-5 mb-3" style={{ color: '#F0562A' }} />
                  <p className="text-white font-bold text-sm leading-snug mb-2">{GUIDES_RONGEURS[g]}</p>
                  <span className="k-xb" style={{ color: '#F0562A' }}>
                    Lire le guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {r ? <RefonteMairie r={r} /> : (
          <>
            <ContenuNuisible data={CONTENU_DERATISATION} slug={v.slug} a={v.a} nom={v.nom} partie={3} />
            <ContactMairie slug={v.slug} service="deratisation" a={v.a} />
          </>
        )}

        {/* ── FAQ ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#111' }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-center">Vos questions sur la dératisation {v.a}</h2>
            <div className="space-y-3">
              {faq.map((f, i, liste) => (
                <details key={f.q} className="k-fd group" >
                  <summary className="k-fq">
                    <h3 className="text-base font-bold text-white m-0">{f.q}</h3><span className="k-fx">+</span>
                  </summary>
                  <p className="k-fr">{enrichi(f.a)}</p>
                  <FaqLien wa={i === liste.length - 1} q={f.q} a={brut(f.a)} ctx={{ page: `/deratisation/${v.slug}`, base: '/deratisation', slug: v.slug, a: v.a, dep: depDeCode(v.code), existe: existePage }} />
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── E-E-A-T : auteur, certification, sources ── */}
        <section className="py-12 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7 cs-carte" >
            <div className="flex items-start gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 flex-shrink-0" style={{ color: '#F0562A' }} />
              <div>
                <p className="k-tb">Rédigé par Houssem Hattab, gérant d&apos;Allo Nuisible IDF, et notre équipe technique</p>
                <p className="text-white/55 text-sm">
                  Techniciens titulaires du Certibiocide, la certification obligatoire pour utiliser des raticides professionnels.
                  <DatesTexte chemin={chemin} maj={dateMaj} />.
                </p>
              </div>
            </div>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-2">Sources</p>
            <ul className="space-y-1">
              {[...(r?.sources ?? []), ...SOURCES_DERATISATION].filter((s, i, l) => l.findIndex((x) => x.url === s.url) === i).map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="k-lu">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PoleSaintMaurice slug={v.slug} famille="deratisation" sobre={!!r} />
        <MaillageVille basePath="/deratisation" mot="Dératisation" code={v.code} slug={v.slug} a={v.a} sobre={!!r} />
        <AutresServicesVille nom={v.nom} a={v.a} liens={autresServicesVille(v.slug, 'deratisation')} />

        {/* ── APPEL FINAL + MAILLAGE ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-6">{r ? 'Des rats ou des souris chez vous ?' : `Des rats ou des souris ${v.a} ?`}</h2>
            <a href={PHONE_HREF}
              className="inline-flex items-center gap-2.5 font-black text-white px-8 py-4 rounded-2xl transition-all hover:brightness-110"
              style={{ background: ACCENT, boxShadow: '0 6px 28px rgba(232,68,26,0.4)' }}>
              <Phone className="w-5 h-5" /> {PHONE}
            </a>
<BoutonWhatsApp />
            <p className="text-white/60 text-sm mt-8">
              Nous intervenons aussi à {v.proches.join(', ')}.{' '}
              <a href={v.zoneHref} className="underline hover:text-white">Voir la zone {v.departement}</a>
            </p>
            <div className="mt-12">
              <h3 className="text-lg md:text-xl font-black text-white mb-2">Dératisation près de {v.nom}</h3>
              <p className="text-white/60 text-sm mb-5">Les villes voisines où nous intervenons pour les rats et les souris, même prix dès 120 €.</p>
              <div className="flex flex-wrap justify-center gap-2">
                {parNom(autres).map((x) => (
                  <a key={x.slug} href={`/deratisation/${x.slug}`}
                    className="text-sm text-white/75 hover:text-white rounded-full px-3.5 py-1.5 transition-colors"
                    style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
                    {r ? x.nom : `Dératisation ${x.nom}`}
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
