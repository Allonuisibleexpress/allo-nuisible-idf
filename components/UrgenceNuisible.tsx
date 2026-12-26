// Section mots-clés métier pour toutes les familles de pages ville et département (28/11/2026, demande de l'utilisateur :
// « urgence, traitement, société de…, exterminateur… sur toutes mes pages, en bonne quantité, sans spam ; attention aux
// doublons ; ne pas toucher aux titres, améliorer les sous-titres »). Même principe que components/UrgenceDeratisation.tsx :
// chaque paragraphe en 3 versions choisies selon la ville, contenu propre à chaque nuisible. Prix et garanties = ceux des
// pages prix (lib/prix-nuisibles). Pages centrées. Pas de tiret long.
import { Siren, ShieldCheck, Clock, SprayCan } from '@/components/icones'
import { enrichi } from '@/components/ArticleService'

export type FamilleUrgence = 'punaises' | 'cafards' | 'souris' | 'frelons' | 'fourmis' | 'puces' | 'mites' | 'pigeons' | 'acariens' | 'anthrenes' | 'chenilles'

type F = {
  nuisible: string // « les punaises de lit »
  court: string // « punaises de lit » (titres)
  urgenceMot: string // « urgence punaises de lit »
  societe: string // « société de désinsectisation »
  exterminateur: string // « exterminateur de punaises de lit »
  extTitre: string // version courte pour les sous-titres (évite de répéter le nom du nuisible)
  socTitre: string // idem pour la société
  traitement: string // « traitement des punaises de lit »
  elimination: string // « élimination des punaises et de leurs œufs »
  methode: string // méthode résumée
  delai: string // « en général le jour même »
  prix: string; garantie: string; tarifs: string; service: string
  situations: string // exemples concrets d'urgence
  plus: string // spécificité (2 passages, reine, perche…)
}

const FAMILLES: Record<FamilleUrgence, F> = {
  punaises: {
    nuisible: 'les punaises de lit', court: 'punaises de lit', urgenceMot: 'urgence punaises de lit', societe: 'société de désinsectisation',
    extTitre: 'exterminateur certifié', socTitre: 'société de désinsectisation',
    exterminateur: 'exterminateur de punaises de lit', traitement: 'traitement des punaises de lit', elimination: 'élimination des punaises et de leurs œufs',
    methode: 'cryogénie à environ −78 °C, vapeur sèche ou insecticide professionnel appliqué par un technicien Certibiocide', delai: 'rapidement, 7j/7',
    prix: '290 €', garantie: '1 an', tarifs: '/tarifs/punaises-de-lit', service: '/services/punaises-de-lit',
    situations: 'Des piqûres chaque matin, un enfant qui ne dort plus, des taches noires sur le matelas, une location qui doit être relouée',
    plus: 'Le traitement comprend toujours **2 passages**, car les œufs éclosent en 7 à 15 jours.',
  },
  cafards: {
    nuisible: 'les cafards', court: 'cafards', urgenceMot: 'urgence cafards', societe: 'société de désinsectisation',
    extTitre: 'exterminateur de blattes', socTitre: 'société de désinsectisation',
    exterminateur: 'exterminateur de cafards', traitement: 'traitement anti-cafards', elimination: 'élimination des blattes et de leurs oothèques',
    methode: 'gel appât professionnel, traitement ciblé des fentes et vapeur sèche', delai: 'en général le jour même',
    prix: '120 €', garantie: '1 an', tarifs: '/tarifs/cafards', service: '/services/cafards-blattes',
    situations: 'Des cafards dans la cuisine d’un restaurant avant un contrôle, des blattes qui sortent des gaines, des bébés cafards sous l’évier',
    plus: 'Un **second passage** élimine les jeunes sortis des oothèques après le premier traitement.',
  },
  souris: {
    nuisible: 'les souris', court: 'souris', urgenceMot: 'urgence souris', societe: 'société de dératisation',
    extTitre: 'exterminateur de rongeurs', socTitre: 'société de dératisation',
    exterminateur: 'exterminateur de souris', traitement: 'traitement contre les souris', elimination: 'élimination des souris',
    methode: 'postes d’appâtage sécurisés, pièges mécaniques ou connectés, et rebouchage des passages', delai: 'en général le jour même',
    prix: '120 €', garantie: '1 an', tarifs: '/tarifs/deratisation', service: '/services/souris',
    situations: 'Des crottes dans les placards, des emballages grignotés, des grattements la nuit dans les cloisons',
    plus: 'Une souris passe par un trou d’environ **6 mm** : nous bouchons chaque accès après la capture.',
  },
  frelons: {
    nuisible: 'les guêpes et les frelons', court: 'guêpes et frelons', urgenceMot: 'urgence nid de guêpes ou de frelons', societe: 'société de destruction de nids de guêpes et frelons',
    extTitre: 'exterminateur de nids', socTitre: 'société spécialisée en destruction de nids',
    exterminateur: 'exterminateur de frelons', traitement: 'traitement du nid', elimination: 'destruction du nid de guêpes ou de frelons',
    methode: 'traitement dans l’entrée du nid en tenue complète, à la perche jusqu’à 23 m, nacelle pour les cas extrêmes', delai: 'en général dans l’heure',
    prix: '89 €', garantie: '3 mois', tarifs: '/tarifs/guepes-frelons', service: '/services/guepes-frelons',
    situations: 'Un nid au-dessus d’une porte, des frelons asiatiques dans un arbre près d’une école, des guêpes dans un coffre de volet',
    plus: 'Nous intervenons de préférence **en fin de journée**, quand la colonie est rentrée au nid.',
  },
  fourmis: {
    nuisible: 'les fourmis', court: 'fourmis', urgenceMot: 'urgence fourmis', societe: 'société de désinsectisation',
    extTitre: 'exterminateur certifié', socTitre: 'société de désinsectisation',
    exterminateur: 'exterminateur de fourmis', traitement: 'traitement anti-fourmis', elimination: 'élimination de la colonie et de sa reine',
    methode: 'appâts professionnels que les ouvrières rapportent au nid, adaptés à l’espèce', delai: 'rapidement, 7j/7',
    prix: '120 €', garantie: '1 an', tarifs: '/tarifs/fourmis', service: '/services/fourmis',
    situations: 'Une file de fourmis jusqu’au sucrier, des fourmis volantes qui sortent d’une plinthe, une colonie de Tapinoma dans le jardin',
    plus: 'Le **résultat** est en général visible **sous 48 h** : en atteignant la reine, on élimine la colonie entière.',
  },
  puces: {
    nuisible: 'les puces', court: 'puces', urgenceMot: 'urgence puces', societe: 'société de désinsectisation',
    extTitre: 'exterminateur certifié', socTitre: 'société de désinsectisation',
    exterminateur: 'exterminateur de puces', traitement: 'traitement anti-puces', elimination: 'élimination des puces, de leurs larves et de leurs cocons',
    methode: 'traitement des sols, des plinthes et des textiles, avec un second passage si besoin', delai: 'rapidement, 7j/7',
    prix: '120 €', garantie: '1 an', tarifs: '/tarifs/puces', service: '/services/puces',
    situations: 'Des piqûres aux chevilles après un emménagement, des puces au retour de vacances, un chien ou un chat infesté',
    plus: 'Environ **95 %** des puces vivent dans le logement (œufs, larves, cocons) : traiter l’animal seul ne suffit pas.',
  },
  pigeons: {
    nuisible: 'les pigeons', court: 'pigeons', urgenceMot: 'urgence pigeons', societe: 'société de dépigeonnage',
    extTitre: 'technicien équipé', socTitre: 'société de dépigeonnage',
    exterminateur: 'technicien en dépigeonnage', traitement: 'traitement anti-pigeons', elimination: 'nettoyage des fientes et fermeture des accès',
    methode: 'nettoyage humide des fientes, puis pics, filet ou fil tendu selon l’endroit', delai: 'rapidement, 7j/7',
    prix: '150 €', garantie: '1 an', tarifs: '/tarifs/pigeons', service: '/services/pigeons',
    situations: 'Un couple qui apporte des brindilles, une entrée d’immeuble glissante, une gouttière bouchée par un nid',
    plus: 'Nos protections **empêchent de se poser** : elles ne tuent pas et ne blessent pas les oiseaux.',
  },
  mites: {
    nuisible: 'les mites', court: 'mites', urgenceMot: 'urgence mites', societe: 'société de désinsectisation',
    extTitre: 'exterminateur certifié', socTitre: 'société de désinsectisation',
    exterminateur: 'exterminateur de mites', traitement: 'traitement anti-mites', elimination: 'élimination des larves, des œufs et des cocons',
    methode: 'recherche du foyer, aspiration, puis vapeur sèche, froid ou insecticide ciblé dans les fentes selon l’espèce', delai: 'rapidement, 7j/7',
    prix: '120 €', garantie: '1 an', tarifs: '/tarifs/mites', service: '/services/mites',
    situations: 'Des larves dans les paquets de céréales, des papillons qui reviennent après un grand tri, des manteaux et des tapis troués',
    plus: 'Les papillons ne font aucun dégât : ce sont les **larves** qui mangent. Tant que leur **foyer** reste en place, de nouveaux papillons sortent.',
  },
  acariens: {
    nuisible: 'les acariens', court: 'acariens', urgenceMot: 'intervention rapide contre les acariens', societe: 'société de désinsectisation',
    extTitre: 'spécialiste certifié', socTitre: 'société de désinsectisation',
    exterminateur: 'spécialiste anti-acariens', traitement: 'traitement anti-acariens', elimination: 'élimination des acariens de la literie et des textiles',
    methode: 'vapeur sèche, cryogénie ou pulvérisation acaricide sur matelas, sommiers, oreillers, canapés, tapis et rideaux', delai: 'rapidement, 7j/7',
    prix: '120 €', garantie: '1 an', tarifs: '/tarifs/acariens', service: '/services/acariens',
    situations: 'Une allergie qui s’aggrave la nuit, un enfant asthmatique, un logement humide, une literie ancienne',
    plus: 'Nous laissons un **plan de prévention** simple (humidité, aération, literie, housses) pour garder le résultat.',
  },
  anthrenes: {
    nuisible: 'les anthrènes', court: 'anthrènes', urgenceMot: 'intervention rapide contre les anthrènes', societe: 'société de désinsectisation',
    extTitre: 'exterminateur certifié', socTitre: 'société de désinsectisation',
    exterminateur: 'exterminateur d’anthrènes', traitement: 'traitement anti-anthrènes', elimination: 'élimination des larves et des œufs',
    methode: 'recherche du foyer, aspiration, puis vapeur sèche, cryogénie ou pulvérisation ciblée selon les textiles', delai: 'rapidement, 7j/7',
    prix: '120 €', garantie: '1 an', tarifs: '/tarifs/anthrenes', service: '/services/anthrenes',
    situations: 'Des pulls troués, des petites larves velues dans les tapis, des petits insectes ronds sur les fenêtres au printemps',
    plus: 'La **suppression du foyer** (laine, plumes, poussières de fibres) compte autant que le traitement lui-même.',
  },
  chenilles: {
    nuisible: 'les chenilles processionnaires', court: 'chenilles processionnaires', urgenceMot: 'urgence chenilles processionnaires', societe: 'société de lutte contre les chenilles processionnaires',
    extTitre: 'exterminateur certifié', socTitre: 'société d’échenillage',
    exterminateur: 'exterminateur de chenilles processionnaires', traitement: 'traitement des chenilles processionnaires', elimination: 'élimination des nids et des processions',
    methode: 'écopiège sur le tronc, échenillage et retrait des nids selon la saison', delai: 'rapidement, 7j/7',
    prix: '89 €', garantie: '1 an', tarifs: '/tarifs/chenilles-processionnaires', service: '/services/chenilles-processionnaires',
    situations: 'Une procession au pied d’un pin où jouent des enfants, un chien qui a mâchonné une chenille, des nids blancs dans un chêne',
    plus: 'Les chenilles processionnaires du pin et du chêne sont **réglementées par le code de la santé publique** (ARS Île-de-France).',
  },
}

const h = (s: string) => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }

export const familleDepuisBase = (base: string): FamilleUrgence | null => ({
  '/punaises-de-lit': 'punaises', '/cafards': 'cafards', '/souris': 'souris', '/destruction-nid-frelon': 'frelons', '/destruction-nid-guepes': 'frelons', '/fourmis': 'fourmis',
  '/puces': 'puces', '/mites': 'mites', '/depigeonnage': 'pigeons', '/acariens': 'acariens', '/anthrenes': 'anthrenes', '/chenilles-processionnaires': 'chenilles',
} as Record<string, FamilleUrgence>)[base] ?? null

export default function UrgenceNuisible({ famille, slug, a, cp, variante }: { famille: FamilleUrgence; slug: string; a: string; cp?: string; variante?: number }) {
  const f = FAMILLES[famille]
  const k = h(famille + slug)
  const v = <T,>(x: T[], n: number) => x[Math.floor(k / n) % x.length]
  const ou = cp ? `${a} (${cp})` : a

  const titres = [
    `${maj(f.urgenceMot)} ${ou} : votre ${f.extTitre}, 7j/7`,
    `${maj(f.court)} ${ou} : intervention en urgence de notre ${f.socTitre}`,
    `${maj(f.socTitre)} ${ou} : ${f.elimination}, intervention rapide`,
  ]
  const titre = variante !== undefined ? titres[variante % 3] : v(titres, 1)

  const p1 = v([
    `${f.situations} : ce sont des situations où l’on ne veut pas attendre. Pour une **${f.urgenceMot}** ${a}, notre **${f.societe}** intervient **${f.delai}**, sans majoration le soir, le week-end ni les jours fériés, avec un technicien certifié **Certibiocide**.`,
    `${a.charAt(0).toUpperCase() + a.slice(1)}, nous traitons les demandes d’**urgence** en priorité : ${f.situations.charAt(0).toLowerCase() + f.situations.slice(1)}. Notre **${f.societe}** vous donne un créneau **${f.delai}**, au même tarif le soir et le week-end, et le prix est annoncé avant de venir.`,
    `Quand ${f.nuisible} s’installent, chaque jour compte. Notre équipe assure l’**intervention en urgence** ${a}, **${f.delai}**, 7 jours sur 7 : appelez ou envoyez une photo, nous identifions le nuisible et fixons le prix avant de nous déplacer.`,
  ], 3)

  const p2 = v([
    `On nous appelle en général **${f.exterminateur}** : notre métier consiste surtout à trouver l’origine du problème. **${maj(f.elimination)}**, recherche du foyer, conseils pour éviter le retour : c’est ce qui distingue une **${f.societe}** sérieuse d’un simple passage de produit.`,
    `**${maj(f.exterminateur)}**, **${f.societe}**, entreprise spécialisée : quel que soit le nom, ce qui compte est la méthode. Nous assurons l’**${f.elimination}** avec ${f.methode}.`,
    `Choisir un **${f.exterminateur}** ${a}, c’est choisir une entreprise certifiée, qui annonce son prix avant de venir, assure l’**${f.elimination}** avec des produits autorisés ou sans produit, et remet une **attestation d’intervention**.`,
  ], 9)

  const p3 = v([
    `Notre **${f.traitement}** : ${f.methode}. ${f.plus} Voir [notre service](${f.service}) et [nos prix](${f.tarifs}).`,
    `Le **${f.traitement}** commence toujours par un diagnostic, puis ${f.methode}. ${f.plus} Le détail est sur [la page service](${f.service}).`,
    `${f.plus} Pour le **${f.traitement}**, nous utilisons ${f.methode}, et nous adaptons la méthode aux enfants, aux animaux et aux personnes fragiles. Prix détaillés sur [la page tarifs](${f.tarifs}).`,
  ], 27)

  const points = [
    { icon: Siren, t: v(['Intervention en urgence', 'Urgence 7j/7', 'Disponible 7j/7'], 81), x: `${maj(f.delai)}, sans majoration le soir, le week-end ni les jours fériés.` },
    { icon: SprayCan, t: v([`Traitement dès ${f.prix}`, `${maj(f.traitement)} dès ${f.prix}`, `Prix dès ${f.prix} TTC`], 243), x: `Prix annoncé avant de venir, garantie ${f.garantie}.` },
    { icon: ShieldCheck, t: v(['Technicien Certibiocide', 'Société certifiée', 'Produits autorisés'], 729), x: 'Certification obligatoire pour les produits biocides professionnels ; méthodes sans produit possibles.' },
    { icon: Clock, t: v(['Attestation fournie', 'Rapport d’intervention', 'Suivi et garantie'], 2187), x: 'Utile pour le bailleur, le syndic, l’assurance ou un contrôle d’hygiène. Véhicule discret (banalisé) sur demande.' },
  ]

  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-4xl mx-auto text-center">
        <p className="k-sur" style={{ color: '#F0562A' }}>Urgence · Traitement · Élimination</p>
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{titre}</h2>
        <div className="space-y-4 text-white/75 leading-relaxed text-base md:text-lg">
          <p>{enrichi(p1)}</p>
          <p>{enrichi(p2)}</p>
          <p>{enrichi(p3)}</p>
        </div>
        <ul className="grid sm:grid-cols-2 gap-4 mt-10 text-left list-none p-0 m-0">
          {points.map((p) => (
            <li key={p.t} className="rounded-2xl p-5 flex gap-3 cs-carte" >
              <p.icon className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: '#F0562A' }} aria-hidden="true" />
              <div>
                <h3 className="text-white font-black mb-1">{p.t}</h3>
                <p className="k-p7">{enrichi(p.x)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
