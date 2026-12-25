import { enrichi } from '@/components/ArticleService'
import { DatesTexte, PageLd } from '@/components/DatesPage'
import { parNom } from '@/lib/tri-villes'
import UrgenceNuisible from '@/components/UrgenceNuisible'
import { refontePunaises } from '@/lib/refonte-punaises'
// 23/12/2026 : compléments écrits ville par ville (tableaux Insee, logements, guide, calendrier, choisir, questions)
import { punPlus } from '@/lib/punaises-plus'
import { sourceInseeCommune } from '@/lib/punaises-plus/type'
import { PlusSignes, PlusChiffres, PlusLogements, PlusGuide, PlusCalendrier, PlusChoisir } from '@/components/PunPlus'
import { faqLongueTrainePunaises } from '@/lib/faq-longue-traine-punaises'
import { PunSociete, PunQuartiers, PunIntervention, PunCas, PunQuiPaie, PunLocal, PunBloc, PunEssentielVille, PunAttenteVille } from '@/components/RefontePunaises'
import { PunEssentiel, PunSignes, PunMethodes, PunEnAttendant, PunLiensCles, PunPourquoi, PunGarantie, PunPros, PunPrevention, PunMairie } from '@/components/PunEnrichi'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'
import { notFound } from 'next/navigation'
import MaillageVille from '@/components/MaillageVille'
import LocalVille from '@/components/LocalVille'
import { LOCAL_PUNAISES_94 } from '@/lib/local-punaises-94'
import { LOCAL_POLE_PUNAISES } from '@/lib/local-pole'
import { LOCAL_PUNAISES_75 } from '@/lib/local-punaises-75'
import { LOCAL_PUNAISES_GC } from '@/lib/local-punaises-gc'
import { LOCAL_PUNAISES_9293 } from '@/lib/villes-punaises-92-93'
import ContenuNuisible, { MiniaturesChantier } from '@/components/ContenuNuisible'
import ProtocoleCondense, { PROTOCOLE_PUNAISES } from '@/components/ProtocoleCondense'
import CyclePunaises from '@/components/CyclePunaises'
import { CONTENU_PUNAISES } from '@/lib/contenu-nuisibles/punaises'
import DepartementServicePage, { metaDep } from '@/components/DepartementServicePage'
import { filDepartement, DEP_SLUGS, estDep } from '@/lib/departements-services'
import { voisinesGaranties } from '@/lib/centres-villes'
import { premierePhrase } from '@/lib/maillage'
import { fichePunaises } from '@/lib/fiche-nuisible'
import CryoPunaisesLien from '@/components/CryoPunaisesLien'
import CryoParis16Lien, { VOISINES_PARIS_16 } from '@/components/CryoParis16Lien'
import { Phone, ArrowRight, MapPin, Check, BookOpen, ShieldCheck } from '@/components/icones'
import Navbar from '@/components/Navbar'
import { avecPrix } from '@/components/PrixGros'
import { ATOUT_PUNAISES, HeroVille, TarifsVille, AutresServicesVille, titreGoogle, phraseDistance, schemaPrestataire, schemaOffre } from '@/components/VilleBlocs'
import { autresServicesVille } from '@/lib/services-ville'
import { codePostal } from '@/lib/codes-postaux'
import { saisonVille } from '@/lib/saisons-faq'
import { faqLocalePunaises } from '@/lib/faq-locale'
import PoleSaintMaurice from '@/components/PoleSaintMaurice'
import PhotoNuisibleVille from '@/components/PhotoNuisibleVille'
import BandeauDevis from '@/components/BandeauDevis'
import Footer from '@/components/Footer'
import { pageMetadata, SITE_URL } from '@/lib/seo'
import ContexteLocal from '@/components/ContexteLocal'
import ContactMairie from '@/components/ContactMairie'
import AvisGoogle from '@/components/AvisGoogle'
import AvisDefilants from '@/components/AvisDefilants'
import GalerieChantiersVille, { photosChantierVille } from '@/components/GalerieChantiersVille'
import SituationsVille from '@/components/SituationsVille'
import { avisVille } from '@/lib/avis-google'
import MediasChantier from '@/components/MediasChantier'
import VideosEnHaut from '@/components/VideosEnHaut'
import DossierLocal from '@/components/DossierLocal'
import { DOSSIERS_PUNAISES } from '@/lib/dossiers-punaises'
import FaqLien from '@/components/FaqLien'
import { existePage, depDeCode } from '@/lib/villes-famille'
import { CHANTIERS_PUNAISES_VILLE, VIDEO_CRYO_TETE_DE_LIT } from '@/lib/photos-chantiers'
import { videosProchesPunaises, mentionDistance, deVille, distanceDe } from '@/lib/videos-proches'
import {
  VILLES_PUNAISES, GUIDES_PUNAISES, METHODES_PUNAISES, SOURCES_PUNAISES, MAJ_PUNAISES, getVillePunaises,
} from '@/lib/villes-punaises'

const ACCENT = '#E8441A'
const PHONE = '07 68 07 72 19'
const PHONE_HREF = 'tel:+33768077219'

export const dynamicParams = false

export function generateStaticParams() {
  return [...VILLES_PUNAISES.map((v) => ({ ville: v.slug })), ...DEP_SLUGS.map((d) => ({ ville: d }))]
}

export function generateMetadata({ params }: { params: { ville: string } }) {
  if (estDep(params.ville)) return metaDep('punaises', params.ville)
  const v = getVillePunaises(params.ville)
  if (!v) return {}
  const cp = codePostal(v.slug)
  // 13/11/2026 : le prix dans tous les titres ; sans le code postal quand il ne tient pas en 60 caractères
  const titres = [
    `Punaises de lit ${v.nom}${cp ? ` (${cp})` : ''} : traitement dès 290 €`,
    `Punaises de lit ${v.nom}${cp ? ` (${cp})` : ''} : dès 290 €`,
    `Punaises de lit ${v.nom} : traitement dès 290 €`,
    `Punaises de lit ${v.nom} : dès 290 €`,
  ]
  const title = titres.find((t) => t.length <= 60) ?? titreGoogle('Punaises de lit', v.nom, v.slug, [' : traitement dès 290 €', ' : dès 290 €', ''])
  const description = `Punaises de lit ${v.a}${cp ? ` (${cp})` : ''} : insecticide, cryogénie ou vapeur sèche. 2 passages dès 290 € TTC, devis gratuit, garantie 1 an, 7j/7.`
  return pageMetadata({ title, description, path: `/punaises-de-lit/${v.slug}` })
}

const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }

// Phrase d'accroche du haut de page, en rotation d'une ville à l'autre
const ACCROCHES = [
  'Un technicien certifié vient chez vous 7j/7, avec ou sans insecticide, et revient pour un deuxième passage.',
  'Inspection complète, traitement adapté à votre logement et deuxième passage inclus : on règle le problème pour de bon.',
  'Cryogénie, vapeur sèche ou insecticide professionnel : nous choisissons avec vous la méthode la plus efficace.',
  'Piqûres au réveil, taches sur les draps ? Nous intervenons vite, en général le jour même, avec une garantie d’un an.',
  'Logement, location saisonnière ou hôtel : nous traitons chaque pièce touchée et vous laissons des consignes simples pour la suite.',
]

const ETAPES = [
  ['Appel ou photo|Vous nous appelez ou envoyez une photo sur WhatsApp : nous confirmons qu’il s’agit bien de punaises et vous donnons le prix.', 'Devis gratuit|Quelques questions sur votre logement suffisent : vous connaissez le tarif avant tout déplacement.', 'Premier contact|Un appel, une photo : nous identifions l’insecte et vous annonçons le prix, sans engagement.'],
  ['Inspection|Le technicien vérifie le matelas, le sommier, la tête de lit, les plinthes et le canapé pour repérer tous les foyers.', 'Recherche des foyers|Coutures, cadre de lit, prises, fentes du parquet : chaque cachette est contrôlée avant de traiter.', 'Diagnostic sur place|Nous mesurons l’ampleur de l’infestation pièce par pièce et vous expliquons la méthode retenue.'],
  ['Premier traitement|Cryogénie, vapeur sèche, protocole mixte ou insecticide : le traitement vise les punaises et leurs œufs.', 'Traitement ciblé|Le froid, la vapeur ou l’insecticide professionnel sont appliqués sur chaque zone touchée.', 'Élimination|Nous traitons literie, mobilier et zones de passage, avec des consignes claires pour la suite.'],
  ['Deuxième passage|Nous revenons traiter les éventuelles éclosions. Votre traitement est garanti 1 an.', 'Contrôle et garantie|Un second passage est inclus pour finir le travail, puis la garantie d’un an vous couvre.', 'Suivi|Deuxième passage inclus, conseils pour éviter une nouvelle infestation et garantie 1 an.'],
]

const CACHETTES = [
  'Coutures et passepoil du matelas',
  'Sommier et cadre de lit',
  'Tête de lit et table de chevet',
  'Plinthes et prises près du lit',
  'Canapé et canapé-lit',
  'Rideaux et fentes du parquet',
]

export default function PunaisesVillePage({ params }: { params: { ville: string } }) {
  if (estDep(params.ville)) return <DepartementServicePage s="punaises" d={params.ville} />
  const v = getVillePunaises(params.ville)
  if (!v) notFound()
  const avisLocaux = avisVille('punaises', v.slug)

  const url = `${SITE_URL}/punaises-de-lit/${v.slug}`
  const filDep = filDepartement('/punaises-de-lit', v.code)
  // Maillage (12/11/2026) : les 16 villes les plus proches avec une page punaises, 20 liens reçus minimum
  const autres = voisinesGaranties(VILLES_PUNAISES, v.slug)
  // Refonte page par page (28/11/2026) : dossier local original à la place des blocs communs répétés
  const r = refontePunaises(v.slug)
  const plus = r?.blocs ? punPlus(v.slug) : undefined
  const majIso = plus?.maj ?? r?.maj ?? MAJ_PUNAISES
  const chemin = `/punaises-de-lit/${v.slug}`

  // Résumé factuel, repris tel quel pour les moteurs et les assistants IA
  const rang = Math.max(0, VILLES_PUNAISES.findIndex((x) => x.slug === v.slug))
  const enBrefComplet = [
    v.code === '75'
      ? `Allo Nuisible IDF traite les punaises de lit ${v.a}, par traitement insecticide ou sans insecticide (cryogénie et vapeur sèche), et dans les arrondissements voisins : ${v.proches.join(', ')}.`
      : `Allo Nuisible IDF traite les punaises de lit ${v.a} (${v.departement}, ${v.code}), par traitement insecticide ou sans insecticide (cryogénie et vapeur sèche), et dans les communes proches : ${v.proches.join(', ')}.`,
    'Sans insecticide : cryogénie (neige carbonique à environ −78 °C) et vapeur sèche, qui tuent punaises et œufs au contact.',
    'Protocole mixte : cryogénie et vapeur, plus une barrière insecticide très légère et rémanente, renouvelée au deuxième passage.',
    'Infestation importante : traitement insecticide professionnel par un technicien certifié Certibiocide.',
    'Intervention possible le jour même, 7j/7. Devis gratuit, deuxième passage et garantie 1 an.',
  ]
  const generales = enBrefComplet.slice(1)
  const db = rang % generales.length
  // Encadré « en attendant » et questions générales en alternance d'une ville à l'autre
  const avecEncadre = rang % 2 === 0
  const generalesFaq = v.faq.filter((f) => !v.faq.slice(0, v.faq.length - 2).includes(f))
  const faqBase = [...v.faq.slice(0, v.faq.length - 2), generalesFaq[rang % generalesFaq.length], saisonVille('punaises', v.slug)]
  // 18/11/2026 : 8 questions par page, les nouvelles construites sur les données locales de la ville (lib/faq-locale.ts)
  const faq = r ? [...r.faq, ...(plus?.faq ?? []), ...(r.faqComplete ? [] : faqLongueTrainePunaises(v.slug, v.a))] : [...faqBase, ...faqLocalePunaises(v, faqBase)]
  // Réponses des pages refondues avec **gras** et [liens](/url) : texte brut pour Google et pour l'affichage de la FAQ
  const brut = (s: string) => s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const enBref = [enBrefComplet[0], ...[...generales.slice(db), ...generales.slice(0, db)].slice(0, 3)]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `Traitement des punaises de lit ${v.a}`,
        serviceType: 'Traitement des punaises de lit',
        url,
        description: v.description,
        areaServed: { '@type': 'City', name: v.nom, postalCode: codePostal(v.slug) || undefined, containedInPlace: { '@type': 'AdministrativeArea', name: v.departement } },
        provider: schemaPrestataire(),
        offers: schemaOffre('290', 'studio ou T1, 2 passages inclus'),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: brut(f.a) } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Punaises de lit', item: `${SITE_URL}/services/punaises-de-lit` },
          ...(filDep ? [{ '@type': 'ListItem', position: 3, name: filDep.label, item: `${SITE_URL}${filDep.href}` }] : []),
          { '@type': 'ListItem', position: filDep ? 4 : 3, name: v.nom, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageLd chemin={chemin} nom={`Traitement punaises de lit ${v.a}`} maj={majIso} />
      <Navbar />
      <main>
        <HeroVille slug={v.slug} nom={v.nom} a={v.a} titre="Traitement punaises de lit"
          fil={{ href: '/services/punaises-de-lit', label: 'Punaises de lit' }} dep={filDep} dates={{ chemin, maj: majIso }}
          prix="290 €" prixNote="Studio ou T1, 2 passages inclus. Devis gratuit."
          accroche={`${phraseDistance(v.slug, v.nom)} ${ACCROCHES[rang % ACCROCHES.length]}`} />
        <MiniaturesChantier a={v.a} photos={photosChantierVille('punaises', v.slug, CHANTIERS_PUNAISES_VILLE[v.slug]?.photos ?? [], 5)} />

        {/* En bref (masqué sur les pages 100 % originales : l'essentiel écrit pour la ville le remplace) */}
        {!r?.blocs && <section className="px-4 pb-4" style={{ background: '#080808' }}>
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
        </section>}

        {/* 22/12/2026 : l'essentiel de la ville remonte au-dessus des vidéos (règle « résumé, puis vidéos ») */}
        {r?.blocs && <PunEssentielVille r={r} />}

        {/* Vidéo du chantier dans cette ville, juste sous « En bref » (19/11/2026) */}
        {CHANTIERS_PUNAISES_VILLE[v.slug] && (
          <VideosEnHaut videos={[...(CHANTIERS_PUNAISES_VILLE[v.slug].autres ?? []), CHANTIERS_PUNAISES_VILLE[v.slug].video, ...(CHANTIERS_PUNAISES_VILLE[v.slug].video.src === VIDEO_CRYO_TETE_DE_LIT.src ? [] : [VIDEO_CRYO_TETE_DE_LIT])]} titre={`Notre chantier ${v.a} en vidéo`}
            mentions={v.slug === 'paris-16' ? undefined : (() => { const d = distanceDe(v.slug, 'paris-16'); return d ? { [VIDEO_CRYO_TETE_DE_LIT.src]: mentionDistance({ ville: 'paris-16', distance: d }, v.nom) } : undefined })()}
            lien={CHANTIERS_PUNAISES_VILLE[v.slug].article ? { href: CHANTIERS_PUNAISES_VILLE[v.slug].article!, label: 'Lire le récit de l’intervention' } : undefined} pageActuelle={chemin} />
        )}
        {/* Pas de vidéo tournée dans la ville : les chantiers les plus proches, lieu et distance indiqués (19/11/2026) */}
        {!CHANTIERS_PUNAISES_VILLE[v.slug] && (() => {
          // 04/12/2026 : la tête de lit traitée par cryogénie (Paris 16e) s'ajoute aux chantiers les plus proches, sur toutes les pages
          const base = videosProchesPunaises(v.slug)
          const dCryo = distanceDe(v.slug, 'paris-16')
          const proches = [...base, ...(dCryo !== null ? [{ ...VIDEO_CRYO_TETE_DE_LIT, ville: 'paris-16', distance: dCryo }] : [])]
          if (!proches.length) return null
          return (
            <VideosEnHaut videos={proches} titre={`Punaises de lit : nos interventions en vidéo près ${deVille(v.nom)}`}
              intro={`Nous n’avons pas encore filmé d’intervention ${v.a}. Voici nos interventions en vidéo les plus proches : la méthode est la même chez vous.`}
              mentions={Object.fromEntries(proches.map((p) => [p.src, mentionDistance(p, v.nom)]))} />
          )
        })()}

        {(v.slug.startsWith('paris-') || VOISINES_PARIS_16.includes(v.slug)) && <CryoParis16Lien a={v.a} ici={v.slug === 'paris-16'} />}
        <BandeauDevis slug={v.slug} mot="punaises de lit" a={v.a} prix="290 €" />

        {r ? (
          <>
            {!r.blocs && <PunEssentiel slug={v.slug} a={v.a} nom={v.nom} cp={codePostal(v.slug)} />}
            <PunLiensCles slug={v.slug} a={v.a} nom={v.nom} dep={depDeCode(v.code)} />
            <PunSociete r={r} />
            <PunQuartiers r={r} />
            {plus && <PlusChiffres p={plus} />}
            {plus ? <PlusSignes p={plus} /> : <PunSignes slug={v.slug} a={v.a} nom={v.nom} />}
            <PunLocal r={r} />
            {plus && <PlusGuide p={plus} />}
          </>
        ) : (
          <>
        {/* ── CONTEXTE LOCAL ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-6 text-center">Punaises de lit {v.a} : <span style={{ color: '#F0562A' }}>ce que nous voyons sur le terrain</span></h2>
            {v.contexte.map((p) => (
              <p key={p.slice(0, 24)} className="text-white/70 leading-relaxed mb-4 text-center">{p}</p>
            ))}
            <h3 className="text-lg md:text-xl font-black text-white mt-10 mb-4 text-center">Leurs 6 cachettes préférées</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {CACHETTES.map((l) => (
                <li key={l} className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-white/80 text-sm cs-carte" >
                  <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: '#F0562A' }} />{l}
                </li>
              ))}
            </ul>
            <p className="text-white/60 text-sm mt-4 text-center">
              Signes fréquents : piqûres groupées au réveil, petites taches noires ou de sang sur les draps, insectes bruns dans les coutures.
            </p>
          </div>
        </section>

        <ContexteLocal slug={v.slug} service="punaises" a={v.a} />
        <PhotoNuisibleVille basePath="/punaises-de-lit" a={v.a} />
        <LocalVille slug={v.slug} base="/punaises-de-lit" nom={v.nom} titre={`Punaises de lit ${v.a} : ce que nous voyons à ${v.nom}`} paras={[...(LOCAL_PUNAISES_94[v.slug] ?? LOCAL_PUNAISES_75[v.slug] ?? LOCAL_PUNAISES_GC[v.slug] ?? LOCAL_PUNAISES_9293[v.slug] ?? []), ...(LOCAL_POLE_PUNAISES[v.slug] ?? []), ...fichePunaises(v, autres)]} />
        {DOSSIERS_PUNAISES[v.slug] && <DossierLocal blocs={DOSSIERS_PUNAISES[v.slug]} surtitre={`Le dossier complet : punaises de lit ${v.a}`} />}
          </>
        )}
        {!r && <CryoPunaisesLien a={v.a} />}

        {!r && <SituationsVille famille="punaises" slug={v.slug} a={v.a} />}

        <CyclePunaises a={v.a} titre={[
          `Punaises de lit ${v.a} : les 7 stades en images`,
          `De l’œuf à l’adulte : traquez la punaise de lit ${v.a}`,
          `Punaises de lit ${v.a} : reconnaissez-les à chaque âge`,
          `Œuf, larve, adulte : démasquez la punaise de lit ${v.a}`,
          `Punaises de lit ${v.a} : les 7 stades à repérer`,
          `Punaises de lit ${v.a} : de l’œuf invisible à l’adulte`,
        ][Math.max(0, VILLES_PUNAISES.findIndex((x) => x.slug === v.slug)) % 6]} texte={[
          `Les œufs éclosent en 7 à 15 jours : d’où nos 2 passages ${v.a}.`,
          `Une larve de 1,5 mm devient adulte après 5 mues, chacune précédée d’un repas de sang.`,
          `Repérer les larves pâles tôt ${v.a} évite qu’une infestation ne s’installe.`,
          `Entre 21 et 27 °C, il faut environ un mois de l’œuf à l’adulte.`,
          `Une femelle pond 200 à 500 œufs dans sa vie : chaque stade compte.`,
          `Des mues vides près du lit ? Des larves grandissent ${v.a}.`,
          `Les adultes mesurent 5 à 7 mm, les plus jeunes larves à peine 1,5 mm.`,
        ][Math.max(0, VILLES_PUNAISES.findIndex((x) => x.slug === v.slug)) % 7]} />
        {r ? (
          <>
            {r.blocs ? <PunBloc b={r.blocs.methodes} sur="Le bon traitement" /> : <PunMethodes slug={v.slug} a={v.a} nom={v.nom} />}
            {plus && <PlusLogements p={plus} />}
            <PunIntervention r={r} />
            {plus && <PlusCalendrier p={plus} />}
            <PunCas r={r} />
            {r.blocs ? <PunBloc b={r.blocs.pourquoi} sur="Nos engagements" bg="#0d0d0d" /> : <PunPourquoi slug={v.slug} a={v.a} nom={v.nom} cp={codePostal(v.slug)} />}
            {r.blocs ? <PunAttenteVille r={r} /> : <PunEnAttendant slug={v.slug} a={v.a} nom={v.nom} />}
          </>
        ) : <ProtocoleCondense p={PROTOCOLE_PUNAISES} a={v.a} />}


        {plus && <PlusChoisir p={plus} />}
        <TarifsVille titre={`Quel prix pour un traitement des punaises de lit ${v.a}${codePostal(v.slug) ? ` (${codePostal(v.slug)})` : ''} ?`} prix="290 €" objet="un traitement des punaises de lit" lieu={v.a}
          intro={r?.blocs ? r.blocs.tarifsIntro : 'Deux passages toujours inclus, quelle que soit la méthode. Le devis est gratuit et le prix est fixé avant l’intervention.'}
          lignes={[
            { label: 'Studio ou T1', prix: 'dès 290 €', detail: '2 passages, inspection de toutes les pièces' },
            { label: 'T2 ou T3', prix: 'sur devis', detail: 'Insecticide, cryogénie ou vapeur sèche' },
            { label: 'T4, maison ou forte infestation', prix: 'sur devis', detail: 'Prix confirmé après inspection' },
          ]}
          atout={ATOUT_PUNAISES}
          note="Prix TTC. Garantie 1 an sur nos traitements." />

        {/* Avis Google d'un client de cette ville, s'il y en a un */}
        {avisLocaux.length > 0 && <AvisGoogle ordre={avisLocaux} />}
        <AvisDefilants depart={rang} />
        <GalerieChantiersVille famille="punaises" slug={v.slug} a={v.a} exclure={CHANTIERS_PUNAISES_VILLE[v.slug]?.photos ?? []} />

        {/* Vrai chantier dans cette ville, en vidéo */}
        {(CHANTIERS_PUNAISES_VILLE[v.slug]?.photos?.length ?? 0) > 0 && (
          <section id="chantier-en-images" className="py-14 md:py-20 px-4 scroll-mt-20" style={{ background: '#0d0d0d' }}>
            <div className="max-w-3xl mx-auto">
              <MediasChantier photos={CHANTIERS_PUNAISES_VILLE[v.slug].photos} titre={CHANTIERS_PUNAISES_VILLE[v.slug].titre}
                lien={CHANTIERS_PUNAISES_VILLE[v.slug].article ? { href: CHANTIERS_PUNAISES_VILLE[v.slug].article!, label: 'Lire le récit de l’intervention' } : undefined} />
            </div>
          </section>
        )}

        {r && (
          <>
            {r.blocs ? <PunBloc b={r.blocs.garantie} sur="Garantie" /> : <PunGarantie slug={v.slug} a={v.a} nom={v.nom} />}
            {r.blocs ? <PunBloc b={r.blocs.pros} sur="Professionnels" bg="#0d0d0d" /> : <PunPros slug={v.slug} a={v.a} nom={v.nom} />}
            {r.blocs ? <PunBloc b={r.blocs.prevention} sur="Prévention" /> : <PunPrevention slug={v.slug} a={v.a} nom={v.nom} />}
          </>
        )}
        {/* 28/11/2026 : urgence, traitement, société de désinsectisation, exterminateur (mots-clés demandés) */}
        {r?.blocs ? <PunBloc b={r.blocs.urgence} sur="Urgence punaises de lit" bg="#0d0d0d" /> : <UrgenceNuisible famille="punaises" slug={v.slug} a={v.a} cp={codePostal(v.slug)} />}

        {/* ── GUIDES DU BLOG (masqués sur les pages 100 % originales : les liens sont dans le texte) ── */}
        {!r?.blocs && <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6 text-center">Nos guides punaises de lit : traitement, piqûres et prévention</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {v.guides.map((g) => (
                <a key={g} href={`/blog/${g}`} className="group rounded-xl p-5 transition-colors hover:bg-white/[0.06] cs-carte" >
                  <BookOpen className="w-5 h-5 mb-3" style={{ color: '#F0562A' }} />
                  <p className="text-white font-bold text-sm leading-snug mb-2">{GUIDES_PUNAISES[g]}</p>
                  <span className="k-xb" style={{ color: '#F0562A' }}>
                    Lire le guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
            <p className="text-white/60 text-sm mt-6 text-center">
              Voir aussi notre <a href="/services/punaises-de-lit" className="underline" style={{ color: '#F0562A' }}>traitement des punaises de lit en Île-de-France</a>.
            </p>
          </div>
        </section>}

        {!r && <ContenuNuisible data={CONTENU_PUNAISES} slug={v.slug} a={v.a} nom={v.nom} partie={3} />}

        {r ? (
          <>
            <PunQuiPaie r={r} />
            <PunMairie slug={v.slug} a={v.a} nom={v.nom} note={r.blocs?.mairieNote} />
          </>
        ) : <ContactMairie slug={v.slug} service="punaises" a={v.a} />}

        {/* ── FAQ ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#111' }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-center">Vos questions sur les punaises de lit {v.a}</h2>
            <div className="space-y-3">
              {faq.map((f, i, liste) => (
                <details key={f.q} className="k-fd group" >
                  <summary className="k-fq">
                    {f.q}<span className="k-fx">+</span>
                  </summary>
                  <p className="k-fr">{enrichi(f.a)}</p>
                  <FaqLien wa={i === liste.length - 1} q={f.q} a={brut(f.a)} ctx={{ page: `/punaises-de-lit/${v.slug}`, base: '/punaises-de-lit', slug: v.slug, a: v.a, dep: depDeCode(v.code), existe: existePage }} />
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
                  Techniciens titulaires du Certibiocide, la certification obligatoire pour utiliser des insecticides professionnels.
                  <DatesTexte chemin={chemin} maj={majIso} />.
                </p>
              </div>
            </div>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-2">Sources</p>
            <ul className="space-y-1">
              {(r ? [...r.sources, ...(plus ? [plus.source ?? sourceInseeCommune(plus.code, v.nom)] : []), ...SOURCES_PUNAISES].filter((x, i, l) => l.findIndex((y) => y.url === x.url) === i) : SOURCES_PUNAISES).map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="k-lu">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PoleSaintMaurice slug={v.slug} famille="punaises-de-lit" />
        <MaillageVille basePath="/punaises-de-lit" mot="Punaises de lit" code={v.code} slug={v.slug} a={v.a} />
        <AutresServicesVille nom={v.nom} a={v.a} liens={autresServicesVille(v.slug, 'punaises')} />

        {/* ── APPEL FINAL + MAILLAGE ── */}
        <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-6">Des punaises de lit {v.a} ?</h2>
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
              <p className="text-white/60 text-xs uppercase tracking-widest mb-4">Punaises de lit près de {v.nom}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {parNom(autres).map((x) => (
                  <a key={x.slug} href={`/punaises-de-lit/${x.slug}`}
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
