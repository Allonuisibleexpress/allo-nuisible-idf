// FAQ élargie des pages ville et département (18/12/2026, demande de l'utilisateur : passer de 8 à 18 questions, les
// concurrents en ont 13 à 16). Complète la FAQ existante sans reposer un thème déjà traité.
// Réserve d'au moins 14 thèmes par famille, 2 ou 3 tournures de question et de réponse choisies selon la ville, ordre
// variable selon la ville. Questions locales ancrées dans lib/donnees-locales.ts (Insee, Île-de-France Mobilités,
// OpenStreetMap, IGN, inventaire SRU 2025), source citée dans la réponse.
// Faits scientifiques vérifiés le 18/12/2026 :
//  - service-public.gouv.fr (fiche F2042, logement décent) : pas d'animaux nuisibles ni de parasites ;
//  - Wikipédia « Souris grise » : gestation 18 à 21 jours, jusqu'à 8 portées par an, 5 à 12 petits, 7 à 10 cm sans la queue ;
//  - Wikipédia « Blattella germanica » : 13 à 16 mm, oothèque jusqu'à 50 œufs, 3 à 6 oothèques, vie de 3 à 7 mois ;
//  - UC IPM (université de Californie, Pest Notes Fleas) : cocon jusqu'à 12 mois au frais, sortie par la chaleur et la
//    pression des pas ou de l'aspirateur, 20 à 50 œufs par jour ;
//  - Wikipédia « Processionnaire du pin » : poils urticants dès le 3e stade (environ six semaines après l'éclosion),
//    nécrose de la langue chez le chien, espèce nuisible à la santé humaine (décret du 25 avril 2022) ;
//  - Wikipédia « Anthrenus verbasci » : larve de 4 à 5 mm, vêtements, couvertures, fourrures, tapis, collections,
//    1 à 3 ans de larve à adulte, adultes nourris de pollen ;
//  - Wikipédia « Fourmi pharaon » : ouvrières de 1,5 à 2,5 mm, plusieurs reines, seulement en bâtiments chauffés ;
//  - Wikipédia « Blatta orientalis » : 18 à 29 mm, égouts, canalisations, caves humides ;
//  - Wikipédia « Punaise de lit » : 200 à 500 œufs dans sa vie, éclosion en 7 à 15 jours, jeûne jusqu'à un an et demi ;
//  - Wikipédia « Dermatophagoides pteronyssinus » : 0,4 mm, femelle jusqu'à 70 jours, 60 à 100 œufs, allergènes = enzymes
//    digestives présentes dans les déjections.
// Aucun prix autre que ceux des profils, pas de tiret long, aucun mot interdit (biocides).
import { DONNEES_LOCALES, type DonneesLocales } from './donnees-locales'
import { deVille } from './elision'

export type VilleFaq = { slug: string; nom: string; a: string; code: string } // a = « à Créteil », « dans le Val-de-Marne »
type Famille = 'fourmis' | 'souris' | 'puces' | 'chenilles' | 'acariens' | 'anthrenes' | 'cafards' | 'punaises'
type QR = { q: string; a: string }

const nf = (n: number) => n.toLocaleString('fr-FR')
function liste(l: string[]) { return l.length <= 1 ? l.join('') : `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` }
function h(s: string) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x }

// Lignes Île-de-France Mobilités : « METRO 8 » → « métro 8 », « TRAM 7 » → « tram T7 », « TRAIN L » → « ligne L »
function ligne(l: string) {
  const m = l.match(/^(METRO|TRAM|TRAIN|CABLE|RER)\s+(.+)$/)
  if (!m) return l
  if (m[1] === 'METRO') return `métro ${m[2]}`
  if (m[1] === 'TRAM') return `tram T${m[2]}`
  if (m[1] === 'TRAIN') return `ligne ${m[2]}`
  if (m[1] === 'CABLE') return `Câble C${m[2]}`
  return l
}

// Article d'un espace vert ou d'un cours d'eau OpenStreetMap : « le parc Dupeyroux », « l’île de loisirs », « la Marne »
function leLieu(s: string) {
  const m = s.match(/^(Parc|Square|Jardin|Bois|Domaine|Forêt|Île|Ile|Coulée|Promenade|Canal|Bras|Ru|Étang|Lac)\b\s*(.*)$/)
  if (m) {
    const mot = m[1].toLowerCase().replace(/^ile$/, 'île')
    const art = /^(forêt|coulée|promenade)$/.test(mot) ? 'la ' : /^(île|étang)$/.test(mot) ? 'l’' : 'le '
    return `${art}${mot}${m[2] ? ' ' + m[2] : ''}`
  }
  if (/^(La|Le|Les) /.test(s)) return s.replace(/^La /, 'la ').replace(/^Le /, 'le ').replace(/^Les /, 'les ')
  if (/^L[’']/.test(s)) return s.replace(/^L/, 'l')
  return `l’espace ${s}`
}
function deLe(s: string) { return s.replace(/^le /, 'du ').replace(/^les /, 'des ').replace(/^la /, 'de la ').replace(/^l’/, 'de l’') }

type Nom = { les: string; des: string; contre: string; il: 'ils' | 'elles'; prix: string; societe: string; ent: string }
const N: Record<Famille, Nom> = {
  fourmis: { les: 'les fourmis', des: 'des fourmis', contre: 'contre les fourmis', il: 'elles', prix: 'dès 120 € pour un appartement', societe: 'société de désinsectisation', ent: 'entreprise de désinsectisation' },
  souris: { les: 'les souris', des: 'des souris', contre: 'contre les souris', il: 'elles', prix: 'dès 120 € pour un appartement', societe: 'société de dératisation', ent: 'entreprise de dératisation' },
  puces: { les: 'les puces', des: 'des puces', contre: 'contre les puces', il: 'elles', prix: 'dès 120 € pour un appartement', societe: 'société de désinsectisation', ent: 'entreprise de désinsectisation' },
  cafards: { les: 'les cafards', des: 'des cafards', contre: 'contre les cafards', il: 'ils', prix: 'dès 120 € pour un T1 ou un T2', societe: 'société de désinsectisation', ent: 'entreprise de désinsectisation' },
  chenilles: { les: 'les chenilles processionnaires', des: 'des chenilles processionnaires', contre: 'contre les chenilles processionnaires', il: 'elles', prix: 'dès 89 € pour un nid accessible et dès 149 € pour un nid en hauteur', societe: 'société de désinsectisation', ent: 'entreprise de désinsectisation' },
  acariens: { les: 'les acariens', des: 'des acariens', contre: 'contre les acariens', il: 'ils', prix: 'dès 120 € pour une chambre', societe: 'entreprise de traitement anti-acariens', ent: 'entreprise spécialisée' },
  anthrenes: { les: 'les anthrènes', des: 'des anthrènes', contre: 'contre les anthrènes', il: 'ils', prix: 'dès 120 € pour une pièce', societe: 'société de désinsectisation', ent: 'entreprise de désinsectisation' },
  punaises: { les: 'les punaises de lit', des: 'des punaises de lit', contre: 'contre les punaises de lit', il: 'elles', prix: 'dès 290 € pour un studio, deux passages inclus', societe: 'société de désinsectisation', ent: 'entreprise de désinsectisation' },
}

type Ctx = {
  f: Famille; v: VilleFaq; d?: DonneesLocales; n: Nom
  c: <T>(sel: string, l: T[]) => T
  k: (sel: string, n: number) => number
  du: string // « de Créteil », « du Val-de-Marne »
  ville: boolean
}
type Item = { id: string; motif: RegExp; local?: boolean; prio?: boolean; fams?: Famille[]; gen: (x: Ctx) => QR | null }

// « de » + lieu : ville (élision) ou département déduit de « dans le Val-de-Marne », « en Essonne », « à Paris »
function deLieu(v: VilleFaq) {
  const a = v.a.trim()
  if (/^à /.test(a)) return deVille(v.nom)
  if (/^dans le /.test(a)) return `du ${a.slice(8)}`
  if (/^dans les /.test(a)) return `des ${a.slice(9)}`
  if (/^dans la /.test(a)) return `de la ${a.slice(8)}`
  if (/^dans l’|^dans l'/.test(a)) return `de l’${a.slice(7)}`
  if (/^en [AEIOUÉ]/.test(a)) return `de l’${a.slice(3)}`
  if (/^en /.test(a)) return `de la ${a.slice(3)}`
  return deVille(v.nom)
}

// ── Textes par famille ────────────────────────────────────────────────────────────────────────────────────────
const QUITTER: Record<Famille, string> = {
  fourmis: 'Non, en général. Le gel appât est déposé en petites gouttes sur les pistes et dans les fissures, hors de portée, et vous restez chez vous. Évitez seulement de laver les pistes traitées pendant quelques jours : les ouvrières doivent rapporter le gel jusqu’au nid.',
  souris: 'Non. Les pièges et les postes sécurisés sont posés dans les zones de passage (sous l’évier, derrière l’électroménager, au fond des placards), fermés et hors de portée des enfants. Vous restez chez vous et suivez les consignes laissées par le technicien.',
  puces: 'Oui, pendant l’application et le temps indiqué par le technicien. L’insecticide est pulvérisé sur les sols, les plinthes et les textiles où vivent les larves : vous sortez avec vos animaux, puis vous aérez à votre retour.',
  cafards: 'Le plus souvent non. Le gel appât est déposé en petits points dans les charnières, les gaines et derrière l’électroménager, hors de portée. Si une pulvérisation ciblée s’ajoute, le technicien vous dit combien de temps sortir et quand aérer.',
  chenilles: 'Non, l’intervention se fait dehors, sur l’arbre. Fermez les fenêtres proches, rentrez le linge qui sèche et gardez enfants et animaux à l’intérieur pendant le retrait des nids : les poils urticants peuvent être emportés par le vent.',
  acariens: 'Non, pas avec la vapeur sèche : matelas, sommiers, canapés et tapis sont traités par la chaleur, sans acaricide déposé. Laissez simplement la literie sécher quelques heures avant de refaire le lit. Si un acaricide est appliqué, le technicien indique le délai avant de revenir dans la pièce.',
  anthrenes: 'Oui, pendant l’application de l’insecticide sur les tapis, les plinthes et le fond des placards, et pendant le délai indiqué par le technicien. L’aspiration du foyer se fait en votre présence. Videz les placards concernés avant notre passage pour que tout soit accessible.',
  punaises: 'Cela dépend de la méthode. Avec la cryogénie ou la vapeur sèche (sans insecticide déposé), vous pouvez rester. Avec un insecticide, vous sortez pendant l’application et le délai indiqué par le technicien, puis vous aérez. Ne dormez pas ailleurs entre deux passages : les punaises vous suivraient.',
}

const RESULTAT: Record<Famille, string> = {
  fourmis: 'En général sous 48 h. Les ouvrières rapportent le gel au nid et la colonie s’effondre, reine comprise ; c’est pourquoi on voit parfois plus de fourmis le premier jour, attirées par l’appât. Si des pistes restent actives après ce délai, le technicien revient.',
  souris: 'Les premières captures arrivent souvent dans les jours qui suivent la pose. Le technicien revient contrôler les pièges et les postes, et le traitement continue tant qu’il reste des crottes fraîches ou des appâts consommés. Le colmatage des passages évite qu’un nouveau groupe prenne la place.',
  puces: 'Les adultes touchés meurent vite, mais d’autres sortent encore des cocons après le passage. Selon l’université de Californie (UC IPM), la chaleur et la pression des pas ou de l’aspirateur déclenchent leur sortie : aspirez chaque jour, elles rencontrent alors le produit déposé sur les sols.',
  cafards: 'Le gel agit en quelques jours : les cafards qui l’ont consommé meurent dans leurs cachettes. Le second passage vise les jeunes sortis des oothèques entre-temps ; selon Wikipédia, une oothèque de blatte germanique contient jusqu’à 50 œufs, d’où l’intérêt de ne pas s’arrêter au premier passage.',
  chenilles: 'Immédiat pour les nids retirés : ils sont détruits avec les chenilles qu’ils contiennent. Pour limiter les nids de l’hiver suivant, on peut poser en été un piège à phéromones qui capture les papillons. Les poils tombés au pied de l’arbre restent urticants : ne ramassez rien à mains nues.',
  acariens: 'La vapeur sèche réduit tout de suite la population de la literie traitée, mais une partie des allergènes reste. D’après Wikipédia, ils viennent surtout des enzymes digestives présentes dans les déjections : aspirez et lavez le linge à 60 °C les jours suivants, et posez une housse intégrale sur le matelas.',
  anthrenes: 'Les larves touchées meurent dans les jours qui suivent, mais d’autres peuvent rester dans un recoin non traité. Selon Wikipédia, il faut un à trois ans pour passer de la larve à l’adulte : sans trouver le foyer (tapis, laine stockée, nid d’oiseaux), elles continuent à grignoter en silence.',
  punaises: 'Le premier passage tue les punaises présentes ; les œufs, qui éclosent en 7 à 15 jours selon Wikipédia, sont visés par le second passage. Des piqûres peuvent encore apparaître juste après le premier passage, c’est normal : continuez à dormir dans votre lit, les punaises viendront au contact du traitement.',
}

const RECIDIVE: Record<Famille, string> = {
  fourmis: 'C’est possible si une autre colonie, dehors ou dans un mur voisin, trouve le même chemin. Le traitement est garanti 1 an : si les fourmis reviennent, le technicien revient. Bouchez les fissures du seuil et des plinthes, et ne laissez pas de sucre accessible.',
  souris: 'Oui, si les passages restent ouverts : d’autres souris suivent les mêmes chemins et les mêmes odeurs. C’est pour cela que le colmatage fait partie du traitement, garanti 1 an. Si des souris reviennent pendant cette période, le technicien revient.',
  puces: 'Oui, si l’animal n’est pas traité par le vétérinaire en même temps, ou si un animal du voisinage en ramène. Le traitement du logement est garanti 1 an : si les puces reviennent malgré un animal traité, le technicien revient.',
  cafards: 'Oui, surtout en immeuble si les logements voisins ne sont pas traités : les cafards repassent par les gaines et les colonnes. Le traitement est garanti 1 an, et prévenir le syndic pour un traitement des parties communes évite la plupart des retours.',
  chenilles: 'Les nids retirés ne reviennent pas, mais de nouveaux papillons pondent chaque été sur les pins du secteur. Un contrôle chaque automne, et un piège à phéromones posé en été, limitent les nids de l’hiver suivant.',
  acariens: 'Les acariens ne disparaissent jamais complètement d’un logement habité : d’après Wikipédia, ils survivent et se reproduisent dans la literie même en climat sec. Le traitement fait baisser fortement leur nombre ; housses intégrales, linge à 60 °C et aération quotidienne le maintiennent bas.',
  anthrenes: 'Oui, si le foyer n’a pas été trouvé ou si des adultes entrent par les fenêtres au printemps. Le traitement est garanti 1 an : si des larves réapparaissent, le technicien revient. Rangez les lainages propres dans des housses fermées.',
  punaises: 'Pas si les deux passages sont faits et les consignes suivies, sauf nouvelle arrivée par un voyage ou un meuble d’occasion. Le traitement est garanti 1 an : si les punaises reviennent, le technicien revient. Inspectez les bagages au retour de voyage.',
}

const PAIE: Record<Famille, string> = {
  fourmis: 'Selon service-public.gouv.fr, un logement décent ne doit pas être infesté par des animaux nuisibles ou des parasites : si les fourmis sont là dès l’entrée dans les lieux, c’est au propriétaire d’agir. En cours de bail, tout dépend de l’origine (jardin commun, murs, logement voisin) : prévenez votre bailleur par écrit.',
  souris: 'Selon service-public.gouv.fr, un logement décent ne doit pas être infesté par des animaux nuisibles : à l’entrée dans les lieux, c’est au propriétaire d’agir. En cours de bail, tout dépend de l’origine (cave, parties communes, mur mitoyen) : prévenez le bailleur par écrit, avec photos des crottes ou des dégâts.',
  puces: 'Souvent l’occupant, car les puces arrivent en général avec son animal. Mais selon service-public.gouv.fr, un logement décent ne doit pas être infesté par des parasites : si les puces étaient là avant votre arrivée (ancien occupant avec un animal), c’est au propriétaire d’agir.',
  cafards: 'Selon service-public.gouv.fr, un logement décent ne doit pas être infesté par des parasites, et la fiche cite justement les cafards : à l’entrée dans les lieux, c’est au propriétaire d’agir. En cours de bail, si les cafards viennent des gaines ou des parties communes, le syndic ou le bailleur doit traiter.',
  chenilles: 'Celui qui a la charge de l’arbre : le propriétaire du terrain pour un jardin privé, le syndic pour les pins d’une résidence, la commune pour les arbres de la voie publique. En location, voyez avec votre bailleur avant de faire intervenir.',
  acariens: 'En général l’occupant : les acariens sont présents dans tout logement habité, et le traitement porte sur sa literie et ses textiles. Pour un meublé loué, le propriétaire le commande souvent entre deux locataires, pour remettre un logement sain.',
  anthrenes: 'Selon service-public.gouv.fr, un logement décent ne doit pas être infesté par des parasites : si les larves étaient là avant votre arrivée, c’est au propriétaire d’agir. Si elles viennent de vos tapis ou de vos lainages, le traitement revient le plus souvent à l’occupant.',
  punaises: 'Selon service-public.gouv.fr, un logement décent ne doit pas être infesté par des parasites : à l’entrée dans les lieux, c’est au propriétaire d’agir. En cours de bail, tout dépend de l’origine (voyage, logement voisin) : prévenez le bailleur par écrit, avec photos des piqûres et des traces.',
}

const COPRO: Partial<Record<Famille, string>> = {
  fourmis: 'Oui si la colonie est dans les espaces verts, les murs ou les parties communes : traiter un seul logement ne suffit pas quand le nid est ailleurs. Le syndic peut faire traiter les abords ; le technicien repère d’où viennent les pistes.',
  souris: 'Oui si les souris circulent dans les caves, les gaines ou les locaux poubelles : sans traitement des parties communes, les logements se réinfestent. Le syndic commande en général un passage dans les communs et le colmatage des accès.',
  puces: 'Rarement, car les puces viennent le plus souvent d’un animal du logement. Mais si des chats errants ou des rongeurs fréquentent la cave ou le local vélos, le syndic doit faire traiter ces zones, sinon les puces remontent.',
  cafards: 'Oui dès que plusieurs logements sont touchés : les cafards passent par les gaines techniques, les colonnes et les vide-ordures. Le syndic doit faire traiter les parties communes, idéalement en même temps que les appartements, sinon le traitement d’un seul logement ne tient pas.',
  chenilles: 'Oui pour les pins de la résidence : ce sont des parties communes, et c’est au syndic de faire retirer les nids. Signalez-les tôt, en hiver, avant que les chenilles ne descendent en procession vers les pelouses et les aires de jeux.',
  anthrenes: 'Oui si le foyer est un nid d’oiseaux sous la toiture commune ou dans une gaine : le syndic doit le faire retirer, sinon les larves reviennent dans les logements du dernier étage.',
  punaises: 'Oui si plusieurs logements sont touchés : les punaises passent par les gaines, les prises et sous les plinthes. Le syndic peut organiser l’inspection des logements voisins ; traiter un seul appartement au milieu d’un foyer ne suffit pas.',
}

const ANIMAUX: Record<Famille, string> = {
  fourmis: 'Le gel appât est déposé en très petites quantités, dans les fissures et derrière les plinthes, hors de portée. Gardez simplement l’animal loin des points traités les premiers jours, et montrez les gamelles au technicien : il pose le gel ailleurs.',
  souris: 'Les postes d’appâtage sont fermés et sécurisés, et nous pouvons aussi travailler avec des pièges mécaniques en boîte, sans raticide. Signalez votre chat ou votre chien au moment du devis : le technicien adapte les emplacements.',
  puces: 'L’animal sort pendant l’application et revient après le délai indiqué par le technicien, quand les sols ont séché. Il doit être traité par le vétérinaire le même jour : sans cela, il ramène des puces dans un logement traité.',
  cafards: 'Le gel est déposé en petits points dans les charnières, les gaines et derrière l’électroménager, hors de portée. Rangez les gamelles pendant le passage ; si une pulvérisation est faite, l’animal sort pendant le délai indiqué par le technicien.',
  chenilles: 'Oui, c’est même l’un des risques principaux. D’après Wikipédia, un chien touché à la langue peut en subir la nécrose, au point de ne plus pouvoir manger. S’il a léché ou mordillé une chenille, rincez-lui la gueule à l’eau sans frotter et allez tout de suite chez le vétérinaire.',
  acariens: 'La vapeur sèche ne dépose aucun acaricide : votre chat ou votre chien reste dans le logement, simplement hors de la pièce traitée pendant le passage. Lavez son couchage à 60 °C le même jour, il accumule lui aussi poussière et squames.',
  anthrenes: 'L’animal sort de la pièce pendant l’application et revient après le délai indiqué par le technicien. Aquariums et cages sont couverts ou déplacés. Les poils d’animaux accumulés sous les meubles nourrissent les larves : un aspirateur régulier aide beaucoup.',
  punaises: 'Avec la cryogénie ou la vapeur sèche, il n’y a pas d’insecticide déposé. Avec un insecticide, l’animal sort pendant l’application et revient après le délai indiqué par le technicien ; aquariums et cages d’oiseaux sont couverts ou sortis.',
}

const ENFANTS: Record<Famille, string> = {
  fourmis: 'Le gel est posé en petites quantités, dans des fissures et des recoins hors de portée des enfants, selon l’étiquette du produit. Montrez au technicien les endroits où joue votre enfant : il en tient compte.',
  souris: 'Les postes sont fermés à clé ou sécurisés, et posés derrière les meubles ou dans les placards. Avec un tout-petit qui explore, nous privilégions les pièges mécaniques en boîte, sans raticide.',
  puces: 'Les enfants sortent avec vous pendant l’application et pendant le délai indiqué par le technicien. Au retour, aérez et laissez sécher les sols avant que le bébé ne joue par terre.',
  cafards: 'Le gel est appliqué en petits points dans des recoins hors de portée (charnières, arrière des appareils, gaines). Avec un bébé qui marche à quatre pattes, le technicien évite les plinthes basses accessibles.',
  chenilles: 'Gardez les enfants à l’intérieur pendant le retrait des nids et expliquez-leur de ne jamais toucher une chenille ni une procession, même morte. Les poils restent urticants au pied de l’arbre.',
  acariens: 'La vapeur sèche traite par la chaleur, sans acaricide déposé : c’est la méthode que nous proposons avec un bébé ou une femme enceinte. La chambre est utilisable une fois la literie sèche.',
  anthrenes: 'Les enfants sortent pendant l’application et le délai indiqué par le technicien. Les doudous et peluches se lavent à 60 °C ou passent au congélateur dans un sac plutôt que d’être traités.',
  punaises: 'La cryogénie et la vapeur sèche, sans insecticide déposé, conviennent avec un bébé ou une femme enceinte. Si un insecticide est nécessaire, toute la famille sort pendant l’application et le délai indiqué.',
}

const PROPRE: Partial<Record<Famille, string>> = {
  fourmis: 'Parce que les fourmis cherchent de l’eau et une miette de sucre, pas un logement sale. Une colonie installée dans un mur, une jardinière ou sous la dalle envoie ses éclaireuses partout ; une seule trouvaille suffit à créer une piste.',
  souris: 'Parce que la souris cherche d’abord un abri chaud, surtout quand il fait froid, et entre par des passages de tuyaux ou des bas de porte. La propreté limite la nourriture disponible, mais ne ferme pas les accès.',
  puces: 'Parce que les puces viennent d’un animal, pas de la saleté : votre chat, votre chien, un ancien occupant avec un animal, ou des rongeurs dans la cave. Les œufs tombent dans les tapis et les fentes du parquet, même bien entretenus.',
  cafards: 'Parce que les cafards arrivent souvent de l’extérieur : cartons, électroménager d’occasion, valises, ou logements voisins par les gaines. Ils cherchent chaleur et humidité ; la propreté ralentit l’infestation mais ne l’empêche pas.',
  acariens: 'Parce que tout logement habité en a : d’après Wikipédia, ils se nourrissent de débris organiques comme les peaux mortes, présents dans tous les lits. La propreté n’y change pas grand-chose ; la chaleur, l’humidité et l’aération comptent bien plus.',
  anthrenes: 'Parce que les adultes entrent par les fenêtres au printemps et pondent sur les textiles : tapis, couvertures, lainages, fourrures. Un nid d’oiseaux sous le toit ou un vieux tapis stocké suffit à nourrir les larves.',
  punaises: 'Parce que les punaises de lit ne dépendent pas de la propreté, comme le rappelle l’ARS Île-de-France : elles arrivent dans une valise, un meuble d’occasion ou depuis un logement voisin, et se nourrissent de sang, pas de saleté.',
}

const DIY: Record<Famille, string> = {
  fourmis: 'Les produits du commerce ne règlent pas le problème, même pour une petite piste : tant que la reine est vivante, la colonie continue. Dès les premières fourmis dans la maison, faites appel à une {ent} : les bombes tuent quelques ouvrières, pas la reine, et la colonie se déplace. Un exterminateur professionnel suit les pistes jusqu’au nid.',
  souris: 'Un piège du commerce attrape une souris de passage, rarement tout un groupe. Une {ent} cherche les accès, les rebouche et pose des postes sécurisés au bon endroit ; les répulsifs à ultrasons ne règlent pas une infestation installée. Faire venir un exterminateur évite des mois d’essais avec des pièges.',
  puces: 'Les sprays du commerce traitent la surface, rarement les larves cachées dans les fentes du parquet et sous les meubles. Une {ent} traite tout le logement avec un produit qui agit aussi sur les larves. Un exterminateur ne remplace pas le vétérinaire : l’animal doit être traité le même jour.',
  cafards: 'Les bombes et fumigènes du commerce dispersent les cafards dans les gaines et chez les voisins, sans atteindre les oothèques. Une {ent} dépose un gel professionnel au bon endroit et revient pour le second passage. Si vous en voyez le jour, n’attendez pas : faites venir un exterminateur.',
  chenilles: 'Ne retirez jamais un nid vous-même : les poils urticants se dispersent au moindre geste, et couper la branche ou brûler le nid aggrave le risque. Une {ent} intervient avec combinaison, masque et perche télescopique. Un exterminateur ne grimpe pas sans matériel : au-delà, nacelle sur devis.',
  acariens: 'Les sprays du commerce traitent la surface du matelas, pas son cœur. Une {ent} passe la vapeur sèche à haute température en profondeur sur la literie, les canapés et les tapis, sans acaricide déposé. Pas besoin d’un exterminateur pour un acarien : il faut surtout le bon matériel.',
  anthrenes: 'Les sprays du commerce ne trouvent pas le foyer, et c’est lui qui compte : un tapis, un carton de laine, un nid d’oiseaux. Une {ent} cherche ce foyer, aspire les larves et traite les textiles. Un exterminateur qui pulvérise sans chercher le foyer ne règle rien.',
  punaises: 'Les bombes et fumigènes du commerce dispersent les punaises vers d’autres pièces et chez les voisins. Une {ent} inspecte, traite en deux passages et vous laisse des consignes précises. Faites venir un exterminateur certifié dès les premières piqûres : plus l’infestation est récente, plus elle est simple à traiter.',
}

const POURQUOI_URGENCE: Record<Famille, string> = {
  fourmis: 'En attendant, laissez les pistes en place, elles nous mènent au nid.',
  souris: 'En attendant, fermez les aliments et ne bouchez pas un trou si une souris peut encore être à l’intérieur.',
  puces: 'En attendant, aspirez les sols, lavez le couchage de l’animal à 60 °C et appelez le vétérinaire.',
  cafards: 'En attendant, ne laissez ni vaisselle ni miettes la nuit et n’utilisez pas de bombe insecticide.',
  chenilles: 'En attendant, éloignez enfants et animaux de l’arbre et de toute procession au sol.',
  acariens: 'En attendant, aérez la chambre et lavez draps et taies à 60 °C.',
  anthrenes: 'En attendant, aspirez les bords de tapis et rangez les lainages dans des sacs fermés.',
  punaises: 'En attendant, lavez le linge de lit à 60 °C, fermez-le dans des sacs et ne changez pas de pièce pour dormir.',
}

const PRO: Record<Famille, string> = {
  fourmis: 'Nous traitons cuisines, boutiques, bureaux et résidences. Le gel est posé hors des zones de préparation et de stockage, à des horaires qui ne gênent pas l’activité, et une attestation d’intervention est remise pour vos contrôles. Un contrat avec passages réguliers est possible pour les locaux exposés.',
  souris: 'Nous mettons en place un plan de lutte avec postes numérotés, passages programmés et attestation d’intervention pour vos contrôles d’hygiène, à des horaires qui ne gênent pas le service. Les accès (gaines, bas de porte, réserves) sont rebouchés au fil des passages.',
  puces: 'Nous traitons hôtels, locations meublées, pensions pour animaux et bureaux. Le traitement est planifié entre deux occupants ou hors des heures d’ouverture, chambre par chambre si besoin, avec attestation d’intervention pour votre registre ou votre assureur.',
  cafards: 'Nous mettons en place un plan de lutte avec passages programmés, gel hors des zones de préparation et attestation d’intervention pour le registre d’hygiène, à des horaires qui ne gênent pas le service. Les réserves, les moteurs de chambres froides et les gaines sont contrôlés à chaque passage.',
  chenilles: 'Nous intervenons pour les résidences, écoles, campings, entreprises et collectivités. Les nids sont retirés avant la descente des processions, à la perche télescopique ou à la nacelle selon la hauteur, avec attestation d’intervention et périmètre de sécurité autour de l’arbre.',
  acariens: 'Nous traitons hôtels, crèches et locations meublées. Matelas, canapés et rideaux passent à la vapeur sèche entre deux occupants, sans acaricide déposé, avec attestation d’intervention. C’est utile pour accueillir un client allergique dans une chambre traitée.',
  anthrenes: 'Nous intervenons dans les boutiques de vêtements, les hôtels et les lieux qui conservent des collections. D’après Wikipédia, les larves s’attaquent aussi aux collections de spécimens, surtout d’insectes. Intervention planifiée hors des heures d’ouverture et attestation remise.',
  punaises: 'Nous traitons hôtels, meublés de tourisme, foyers et bureaux, chambre par chambre et entre deux séjours, avec attestation d’intervention et véhicule discret sur demande. Une inspection des chambres voisines évite qu’un foyer passe inaperçu et que les clients suivants soient piqués.',
}

const DUREE: Record<Famille, string> = {
  fourmis: 'Un passage suffit le plus souvent : le technicien suit les pistes jusqu’aux points d’entrée et dépose le gel. Le résultat vient en général sous 48 h ; si des pistes restent actives, il revient.',
  souris: 'Au moins deux passages : le premier pour l’inspection, le colmatage et la pose des pièges ou postes, le suivant pour contrôler les captures et ajuster. On continue jusqu’à ce qu’il n’y ait plus de signes frais.',
  puces: 'Un passage le plus souvent, avec un second si l’infestation est forte. La durée dépend de la surface et du nombre de pièces où circule l’animal.',
  cafards: 'En général deux passages, à quelques semaines d’intervalle : le premier élimine les cafards présents, le second ceux qui sortent des oothèques entre-temps.',
  chenilles: 'Cela dépend du nombre de nids et de leur hauteur : un nid accessible se retire vite, un pin haut demande la perche télescopique, et un très grand arbre la nacelle, sur devis.',
  acariens: 'Selon le nombre de matelas, canapés et tapis, comptez en général une à deux heures. Un seul passage suffit le plus souvent, suivi des bons gestes au quotidien.',
  anthrenes: 'Un passage pour trouver le foyer, aspirer et traiter, puis un contrôle si des larves réapparaissent. La durée dépend du nombre de pièces, de tapis et de placards.',
  punaises: 'Deux passages, inclus dans le prix : le premier traite les punaises présentes, le second, environ deux semaines plus tard, les jeunes sortis des œufs entre-temps.',
}

const PREPA: Record<Famille, string> = {
  fourmis: 'Rangez le sucre et les miettes, mais ne lavez pas les pistes : elles nous guident. Dégagez l’accès sous l’évier et le long des plinthes de la cuisine.',
  souris: 'Fermez les aliments et les croquettes dans des boîtes, notez où vous voyez des crottes et dégagez le dessous de l’évier et l’arrière des meubles bas.',
  puces: 'Aspirez tout le logement juste avant notre passage, jetez le sac dehors, rangez les jouets et les objets au sol, et prenez rendez-vous chez le vétérinaire le même jour.',
  cafards: 'Videz les placards de la cuisine et le dessous de l’évier, rangez la nourriture dans des boîtes fermées et ne passez aucun insecticide dans les jours qui précèdent.',
  chenilles: 'Dégagez l’accès au pied de l’arbre, rentrez le mobilier de jardin et le linge, et gardez les animaux à l’intérieur.',
  acariens: 'Retirez draps, housses et taies et lavez-les à 60 °C, dégagez le dessous du lit et les canapés pour que la vapeur atteigne tout.',
  anthrenes: 'Videz les placards et les penderies concernés, sortez les tapis roulés et les cartons de laine, et laissez les plinthes accessibles.',
  punaises: 'Lavez le linge de lit à 60 °C, fermez-le dans des sacs, dégagez le tour du lit et ne déplacez rien vers une autre pièce.',
}

const DISCRET_TXT: Partial<Record<Famille, string>> = {
  fourmis: 'personne ne sache d’où vient le technicien',
  souris: 'le voisinage ne sache pas qu’une dératisation a lieu',
  puces: 'vos voisins ne sachent pas pourquoi nous venons',
  cafards: 'l’intervention passe inaperçue dans l’immeuble',
  acariens: 'personne ne remarque notre passage',
  anthrenes: 'personne ne remarque notre passage',
  punaises: 'vos voisins ne sachent pas que vous faites traiter des punaises',
}

// Reconnaître l'espèce (faits vérifiés, organisme nommé)
const ESPECE: Record<Famille, (x: Ctx) => QR> = {
  fourmis: (x) => ({ q: x.c('esq', [`Comment reconnaître l’espèce de fourmis ${x.v.a} ?`, `Quelle fourmi ai-je chez moi ${x.v.a} ?`]), a: `Une photo nette, de près, suffit souvent. Les plus petites, presque translucides dans les cuisines et salles de bain, peuvent être des fourmis pharaon : selon Wikipédia, leurs ouvrières mesurent 1,5 à 2,5 mm. Les fourmis noires qui arrivent du jardin sont plus grandes. L’espèce change le traitement : ${x.c('esa', ['envoyez-nous la photo avant notre passage', 'le technicien la confirme à l’inspection'])}.` }),
  souris: (x) => ({ q: x.c('esq', [`Souris ou jeune rat : comment savoir ${x.v.a} ?`, `Comment être sûr que ce sont des souris ${x.v.a} ?`]), a: `Regardez la taille : selon Wikipédia, la souris grise mesure 7 à 10 cm sans la queue et pèse 21 à 60 g, bien moins qu’un rat adulte. Ses crottes sont petites et pointues, ses bruits légers, surtout la nuit dans les cloisons. ${x.c('esa', ['Une photo des crottes nous suffit en général pour trancher.', 'Le technicien confirme à l’inspection, ce qui change le choix des pièges.'])}` }),
  puces: (x) => ({ q: x.c('esq', [`Comment savoir si ce sont bien des puces ${x.v.a} ?`, `Puces ou autre insecte : comment trancher ${x.v.a} ?`]), a: `Les puces piquent surtout le bas des jambes, en petits groupes, et sautent : faites le test de la chaussette blanche en marchant sur le tapis. ${x.c('esa', ['Un animal qui se gratte beaucoup confirme souvent le doute.', 'De petits points noirs dans le pelage de l’animal, qui rougissent sur un papier humide, sont des déjections de puces.'])} En cas de doute, envoyez-nous une photo avant l’intervention.` }),
  cafards: (x) => ({ q: x.c('esq', [`Comment reconnaître une blatte germanique ${x.v.a} ?`, `Quel cafard ai-je dans ma cuisine ${x.v.a} ?`]), a: `En appartement, c’est le plus souvent la blatte germanique : selon Wikipédia, elle mesure 13 à 16 mm et vit trois à sept mois, pendant lesquels une femelle produit trois à six oothèques. ${x.c('esa', ['On la voit surtout la nuit, près de l’évier, du lave-vaisselle et du four.', 'Elle se cache dans les charnières, les moteurs d’appareils et les gaines chaudes.'])} Une photo suffit en général à l’identifier.` }),
  chenilles: (x) => ({ q: x.c('esq', [`Processionnaire du pin ou du chêne : comment savoir ${x.v.a} ?`, `Comment reconnaître les chenilles processionnaires ${x.v.a} ?`]), a: `Regardez l’arbre et la saison. La processionnaire du pin tisse des nids blancs et soyeux en bout de branche, visibles en hiver, puis descend en file au sol à la fin de l’hiver. Celle du chêne vit plutôt sur le tronc, au printemps et au début de l’été. ${x.c('esa', ['Une photo nous permet de vous conseiller avant de venir.', 'Dans les deux cas, ne touchez à rien.'])}` }),
  acariens: (x) => ({ q: x.c('esq', [`Comment savoir si mes symptômes viennent des acariens ${x.v.a} ?`, `Comment être sûr qu’il s’agit d’une allergie aux acariens ${x.v.a} ?`]), a: `Seul un médecin ou un allergologue peut le confirmer, par des tests. Les signes typiques sont un nez bouché ou qui coule au réveil, des éternuements et une gêne qui dure toute l’année, plus forte dans la chambre. ${x.c('esa', ['Une fois l’allergie confirmée, le traitement de la literie réduit l’exposition.', 'Nous intervenons ensuite sur la literie et les textiles, là où ils vivent.'])}` }),
  anthrenes: (x) => ({ q: x.c('esq', [`Comment reconnaître une larve d’anthrène ${x.v.a} ?`, `Ces petites larves velues sont-elles des anthrènes ${x.v.a} ?`]), a: `Selon Wikipédia, la larve d’anthrène mesure en général 4 à 5 mm, brune et couverte de poils, et l’adulte seulement 1,7 à 3,5 mm. ${x.c('esa', ['On trouve surtout les mues vides sous les tapis, au fond des placards et le long des plinthes.', 'Les petits trous réguliers dans un pull en laine sont souvent le premier indice.'])} Envoyez-nous une photo pour confirmer.` }),
  punaises: (x) => ({ q: x.c('esq', [`Comment reconnaître une punaise de lit ${x.v.a} ?`, `Est-ce bien une punaise de lit que j’ai trouvée ${x.v.a} ?`]), a: `Une punaise de lit adulte est brune, plate et ovale, de la taille d’un pépin de pomme ; selon Wikipédia, elle mesure environ 4 à 7 mm. Cherchez aussi des taches noires sur les coutures du matelas, des traces de sang sur les draps et des œufs blanchâtres. ${x.c('esa', ['Une photo nous suffit souvent pour confirmer.', 'En cas de doute, le technicien confirme à l’inspection.'])}` }),
}

// ── Questions propres à chaque famille (faits vérifiés) ──────────────────────────────────────────────────────────
const SPEC: Item[] = [
  { id: 'f-pharaon', fams: ['fourmis'], motif: /pharaon|hiver|toute l’année|toute l'année/i, gen: (x) => ({ q: x.c('q', [`Pourquoi des fourmis en plein hiver dans mon immeuble ${x.v.a} ?`, `Des fourmis minuscules toute l’année ${x.v.a} : est-ce normal ?`]), a: `C’est souvent le signe de la fourmi pharaon. Selon Wikipédia, sous nos climats, elle ne survit qu’à l’intérieur des bâtiments chauffés, et un nid compte plusieurs reines fécondes. ${x.c('a', ['Elle suit les gaines et les tuyaux chauds d’un logement à l’autre : un gel appât adapté, posé partout où elle passe, est plus efficace qu’un spray.', 'Un spray la fait se disperser ; le traitement repose sur un gel appât adapté, posé dans tous les logements touchés.'])}` }) },
  { id: 'f-cuisine', fams: ['fourmis'], motif: /prise|électrique|salle de bain|cuisine/i, gen: (x) => { const i = x.k('q', 2); return { q: [`Des fourmis sortent d’une prise électrique ${x.v.a} : que faire ?`, `Pourquoi les fourmis passent-elles par les prises et les plinthes ${x.v.a} ?`][i], a: `${['Ne pulvérisez rien dans la prise et appelez-nous : les fourmis utilisent les gaines électriques comme couloirs entre le nid et la nourriture.', 'Parce que les gaines électriques et les vides derrière les plinthes leur servent de couloirs, à l’abri, entre le nid et la nourriture.'][i]} ${x.c('a', ['Le technicien pose le gel appât à la sortie des gaines, sans démonter l’installation.', 'Le gel est déposé près des sorties de gaines, là où passent les ouvrières, pour qu’elles le rapportent au nid.'])} Si une prise semble abîmée, faites-la contrôler par un électricien.` } } },
  { id: 's-repro', fams: ['souris'], motif: /combien de souris|reprodu|portée|se multipl/i, gen: (x) => { const i = x.k('q', 2); return { q: [`À quelle vitesse les souris se reproduisent-elles ${x.v.a} ?`, `Combien de souris peut-il y avoir chez moi ${x.v.a} ?`][i], a: `${['Très vite', 'Souvent bien plus qu’on ne le pense'][i]} : selon Wikipédia, la gestation de la souris grise dure 18 à 21 jours, et une femelle peut avoir jusqu’à 8 portées par an, de 5 à 12 petits en général. ${x.c('a', ['Les jeunes sont eux-mêmes adultes vers cinq ou six semaines.', 'Les jeunes peuvent se reproduire vers 40 à 45 jours.', 'Selon la même source, les jeunes atteignent la maturité en cinq à six semaines.'])} C’est pourquoi une souris aperçue justifie un traitement rapide, avant que le groupe ne grossisse.` } } },
  { id: 's-cables', fams: ['souris'], motif: /câble|cable|fil|électri/i, gen: (x) => { const i = x.k('q', 2); return { q: [`Les souris rongent-elles les câbles électriques ${x.v.a} ?`, `Une souris a rongé des fils ${x.v.a} : est-ce grave ?`][i], a: `${['Oui, elles rongent gaines, câbles et isolants pour se frayer un passage ou garnir leur nid.', 'Cela peut l’être : les souris rongent gaines, câbles et isolants pour passer ou garnir leur nid.'][i]} ${x.c('a', ['Un fil dénudé peut provoquer une panne ou un court-circuit : faites-le vérifier par un électricien.', 'Coupez l’appareil concerné et faites contrôler l’installation par un électricien.'])} De notre côté, le traitement vise les souris et les passages qu’elles utilisent, derrière l’électroménager et dans les gaines techniques.` } } },
  { id: 'p-cocon', fams: ['puces'], motif: /cocon|encore des puces|logement vide|vacances|emménag/i, gen: (x) => ({ q: x.c('q', [`Pourquoi des puces dans un logement resté vide ${x.v.a} ?`, `Des puces dès notre emménagement ${x.v.a} : comment est-ce possible ?`]), a: `Parce que des puces attendaient dans leurs cocons. Selon l’université de Californie (UC IPM), au frais, une puce formée peut rester jusqu’à 12 mois dans son cocon, et la chaleur ou la pression des pas déclenche sa sortie. ${x.c('a', ['Un logement vide où vivait un animal peut donc piquer dès le premier soir.', 'C’est pourquoi l’arrivée dans un logement inoccupé déclenche souvent une sortie en masse.'])}` }) },
  { id: 'p-oeufs', fams: ['puces'], motif: /œufs|oeufs|pond/i, gen: (x) => { const i = x.k('q', 2); return { q: [`Combien d’œufs pond une puce ${x.v.a} ?`, `Pourquoi les puces se multiplient-elles si vite ${x.v.a} ?`][i], a: `${['Beaucoup', 'Parce qu’elles pondent énormément'][i]} : selon l’université de Californie (UC IPM), une femelle pond environ 20 à 50 œufs par jour. Ils tombent du pelage dans les tapis, les canapés et les fentes du parquet, où naissent les larves. ${x.c('a', ['C’est pour cela qu’il faut traiter le logement et l’animal en même temps.', 'Traiter seulement l’animal laisse les œufs et les larves se développer dans la maison.'])}` } } },
  { id: 'c-ootheque', fams: ['cafards'], motif: /œufs|oeufs|oothèque|pond/i, gen: (x) => { const i = x.k('q', 2); return { q: [`Combien d’œufs pond un cafard ${x.v.a} ?`, `Pourquoi les cafards se multiplient-ils si vite ${x.v.a} ?`][i], a: `${['Beaucoup', 'Parce que chaque ponte compte de nombreux œufs'][i]} : selon Wikipédia, une oothèque de blatte germanique peut contenir jusqu’à 50 œufs, et une femelle en produit trois à six. ${x.c('a', ['La femelle la garde souvent accrochée sur elle jusqu’à l’éclosion, à l’abri des insecticides.', 'Les oothèques résistent bien aux produits : c’est la raison du second passage.'])} Une petite infestation devient donc vite importante si on attend.` } } },
  { id: 'c-unseul', fams: ['cafards'], motif: /un seul|un cafard (vu|aperçu)|de jour|en journée/i, gen: (x) => ({ q: x.c('q', [`J’ai vu un seul cafard ${x.v.a} : faut-il traiter ?`, `Un cafard aperçu en journée ${x.v.a}, est-ce grave ?`]), a: `Mieux vaut vérifier tout de suite : les cafards vivent cachés et sortent surtout la nuit. ${x.c('a', ['Un cafard visible en plein jour signale souvent que d’autres se cachent derrière l’électroménager ou dans les gaines.', 'Regardez la nuit, lampe allumée d’un coup, sous l’évier et derrière le frigo.'])} Une photo nous permet de vous dire s’il faut traiter, et le devis est gratuit.` }) },
  { id: 'ch-regl', fams: ['chenilles'], motif: /class|réglement|obligatoire|loi|décret|santé publique/i, gen: (x) => { const i = x.k('q', 2); return { q: [`Les chenilles processionnaires sont-elles classées nuisibles ${x.v.a} ?`, `Est-on obligé de faire retirer les chenilles processionnaires ${x.v.a} ?`][i], a: `${['Oui, depuis 2022', 'Pas partout, mais le cadre s’est durci depuis 2022'][i]} : selon Wikipédia, un décret du 25 avril 2022 a ajouté la processionnaire du pin à la liste des espèces dont la prolifération est nuisible à la santé humaine, dans le code de la santé publique. ${x.c('a', ['La commune ou la préfecture peut donc prendre des mesures de lutte ; renseignez-vous en mairie.', 'Des arrêtés locaux peuvent imposer le retrait des nids : la mairie vous renseigne.'])}` } } },
  { id: 'ch-stade', fams: ['chenilles'], motif: /urticant|poils|dangereu/i, gen: (x) => { const i = x.k('q', 2); return { q: [`À partir de quand les chenilles deviennent-elles urticantes ${x.v.a} ?`, `Les jeunes chenilles processionnaires sont-elles urticantes ${x.v.a} ?`][i], a: `${['Dès le troisième stade larvaire', 'Pas tout de suite, mais assez vite'][i]} : selon Wikipédia, la processionnaire du pin porte un appareil urticant à partir du troisième stade, environ un mois et demi après l’éclosion, avec un très grand nombre de minuscules dards. ${x.c('a', ['Les nids d’hiver sont donc déjà dangereux, même vus de loin par grand vent.', 'Retirer les nids tôt, avant la procession, limite l’exposition de tout le voisinage.'])}` } } },
  { id: 'a-voir', fams: ['acariens'], motif: /œil nu|voir|taille|minuscule/i, gen: (x) => ({ q: x.c('q', [`Peut-on voir les acariens à l’œil nu ${x.v.a} ?`, `Quelle taille fait un acarien de la poussière ${x.v.a} ?`]), a: `Non, presque pas : selon Wikipédia, un acarien adulte de la poussière mesure environ 0,4 mm de long. On ne les voit donc pas, on constate surtout leurs effets : nez bouché au réveil, éternuements, yeux qui piquent. ${x.c('a', ['C’est la literie, les canapés et les tapis qui en concentrent le plus.', 'Ils vivent surtout dans les oreillers, les matelas et les textiles épais.'])}` }) },
  { id: 'a-vie', fams: ['acariens'], motif: /combien de temps vivent|durée de vie|vivent|œufs|oeufs/i, gen: (x) => { const i = x.k('q', 2); return { q: [`Combien de temps vit un acarien ${x.v.a} ?`, `Pourquoi les acariens reviennent-ils si vite dans la literie ${x.v.a} ?`][i], a: `${['Quelques semaines, mais il se reproduit beaucoup', 'Parce qu’ils se reproduisent beaucoup en peu de temps'][i]} : selon Wikipédia, une femelle fécondée peut vivre jusqu’à 70 jours et pondre 60 à 100 œufs dans ses dernières semaines, et un mâle vit en moyenne 10 à 19 jours. ${x.c('a', ['D’où l’intérêt d’un traitement en profondeur, suivi de housses intégrales.', 'C’est pourquoi le lavage à 60 °C et l’aération doivent devenir une habitude.'])}` } } },
  { id: 'an-fenetre', fams: ['anthrenes'], motif: /fenêtre|rebord|fleur|printemps|vitre|jardin|pollen/i, gen: (x) => ({ q: x.c('q', [`Pourquoi des petits insectes ronds sur mes fenêtres ${x.v.a} ?`, `D’où viennent les anthrènes adultes au printemps ${x.v.a} ?`]), a: `Ce sont souvent des anthrènes adultes : selon Wikipédia, ils sortent pour se nourrir du pollen des plantes en fleurs, d’où leur présence près des fenêtres. ${x.c('a', ['Ce sont les larves, restées à l’intérieur, qui abîment les textiles.', 'Les adultes ne mangent pas les tissus, mais une femelle peut pondre dans vos tapis.'])} Cherchez les larves sous les tapis et au fond des placards.` }) },
  { id: 'an-textiles', fams: ['anthrenes'], motif: /textile|laine|vêtement|tapis|pull|fourrure/i, gen: (x) => { const i = x.k('q', 2); return { q: [`Quels textiles les larves d’anthrènes abîment-elles ${x.v.a} ?`, `Mes vêtements troués viennent-ils des anthrènes ${x.v.a} ?`][i], a: `${['Surtout les matières d’origine animale.', 'C’est possible, surtout pour la laine et les fourrures.'][i]} Selon Wikipédia, les larves détruisent meubles rembourrés, vêtements, couvertures, fourrures et tapis. ${x.c('a', ['Les trous sont petits et irréguliers, souvent près d’une couture ou d’un pli.', 'On trouve souvent leurs mues velues à côté des dégâts.'])} Lavez à 60 °C ce qui le supporte, et gardez les lainages dans des housses fermées.` } } },
  { id: 'pu-jeune', fams: ['punaises'], motif: /jeûn|faim|sans manger|logement vide|inoccupé/i, gen: (x) => ({ q: x.c('q', [`Les punaises de lit meurent-elles si le logement reste vide ${x.v.a} ?`, `Partir quelques semaines suffit-il à affamer les punaises de lit ${x.v.a} ?`]), a: `Non : selon Wikipédia, une punaise de lit adulte peut survivre sans se nourrir jusqu’à un an et demi dans de bonnes conditions. ${x.c('a', ['Quitter le logement quelques semaines ne règle donc rien, et risque d’emporter des punaises ailleurs dans vos affaires.', 'Laisser l’appartement vide ne fait que retarder le traitement, et l’infestation vous attend au retour.'])} Mieux vaut traiter tout de suite, en deux passages, et continuer à dormir dans votre lit pour que les punaises rencontrent le traitement.` }) },
  { id: 'pu-oeufs', fams: ['punaises'], motif: /œufs|oeufs|pond|se multipl/i, gen: (x) => ({ q: x.c('q', [`Combien d’œufs pond une punaise de lit ${x.v.a} ?`, `À quelle vitesse les punaises de lit se multiplient-elles ${x.v.a} ?`]), a: `Selon Wikipédia, une femelle pond 200 à 500 œufs au cours de sa vie, par grappes de cinq à quinze, qui éclosent en 7 à 15 jours. Ces œufs blanchâtres, collés dans les coutures du matelas et les fentes du sommier, sont difficiles à voir. ${x.c('a', ['C’est pourquoi le traitement se fait en deux passages, pour toucher les jeunes nés entre-temps.', 'Une infestation qui démarre devient donc vite importante si on attend.'])}` }) },
]

// ── Questions générales (toutes familles, texte propre à chaque famille) ──────────────────────────────────────────
const GEN: Item[] = [
  { id: 'quitter', motif: /quitter|rester (dans|chez)|sortir (du|de chez)|pendant le traitement/i, gen: (x) => ({ q: x.c('q', [`Faut-il quitter le logement pendant le traitement ${x.n.contre} ${x.v.a} ?`, `Doit-on sortir de chez soi pendant l’intervention ${x.n.contre} ${x.v.a} ?`]), a: `${QUITTER[x.f]} ${x.c('a', [`Les consignes vous sont données par écrit, avec l’heure à laquelle vous pouvez reprendre une vie normale ${x.v.a}.`, 'Le technicien vous les répète en partant et reste joignable si vous avez un doute.', `Chaque intervention ${x.v.a} se termine par ces consignes, adaptées à votre logement.`])}` }) },
  { id: 'resultat', motif: /résultat|efficace|disparai|combien de temps (pour|avant)|en combien de temps .*(disparai|mort)/i, gen: (x) => ({ q: x.c('q', [`Combien de temps avant de voir le résultat du traitement ${x.v.a} ?`, `Quand ${x.n.les} disparaissent-${x.n.il} après le traitement ${x.v.a} ?`]), a: `${RESULTAT[x.f]} ${x.c('a', ['Notez ce que vous observez les jours suivants : cela aide le technicien au contrôle.', `Si un doute persiste, un simple appel suffit : nous revenons ${x.v.a}.`, ''])}`.trim() }) },
  { id: 'recidive', motif: /reviennent|revenir|récidive|garanti/i, gen: (x) => ({ q: x.c('q', [`${x.n.les.replace(/^l/, 'L')} peuvent-${x.n.il} revenir après le traitement ${x.v.a} ?`, `${x.n.les.replace(/^l/, 'L')} risquent-${x.n.il} de revenir après une intervention ${x.v.a} ?`]), a: `${RECIDIVE[x.f]} ${x.c('a', [`Ce suivi vaut pour tous nos clients ${x.v.a}.`, 'Le technicien vous explique, avant de partir, les gestes qui évitent un retour.', ''])}`.trim() }) },
  { id: 'paie', motif: /locataire|bailleur|propriétaire|qui (doit )?pa|paie|charge/i, gen: (x) => ({ q: x.c('q', [`Locataire ${x.v.a} : qui paie le traitement ${x.n.contre} ?`, `Le traitement ${x.n.contre} est-il à la charge du propriétaire ${x.v.a} ?`]), a: `${PAIE[x.f]} ${x.c('a', ['Notre attestation d’intervention sert de justificatif.', 'Gardez l’attestation d’intervention que nous remettons.', 'L’attestation remise après le passage permet de justifier la dépense.'])}` }) },
  { id: 'copro', fams: ['fourmis', 'souris', 'puces', 'cafards', 'chenilles', 'anthrenes', 'punaises'], motif: /copropri|syndic|parties communes|immeuble|voisin|résidence/i, gen: (x) => ({ q: x.c('q', [`Ma copropriété doit-elle agir contre ${x.n.les} ${x.v.a} ?`, `Le syndic doit-il intervenir pour ${x.n.les} ${x.v.a} ?`]), a: `${COPRO[x.f]} ${x.c('a', ['Nous pouvons établir un devis pour les parties communes.', `Nous intervenons aussi pour les syndics ${x.v.a}, sur devis.`, 'Un devis pour les communs peut être présenté en assemblée générale.'])}` }) },
  { id: 'animaux', motif: /chat|chien|animal|animaux/i, gen: (x) => {
    if (x.f === 'chenilles') return { q: x.c('q', [`Les chenilles processionnaires sont-elles dangereuses pour mon chien ${x.v.a} ?`, `Mon chien a touché une chenille processionnaire ${x.v.a} : que faire ?`]), a: `${ANIMAUX.chenilles} ${x.c('a', ['Au jardin, tenez-le éloigné des pins touchés en fin d’hiver et au printemps.', 'Évitez de le promener sous les pins porteurs de nids.', ''])}`.trim() }
    const i = x.k('q', 2)
    return { q: [`Le traitement ${x.n.contre} est-il dangereux pour mon chat ou mon chien ${x.v.a} ?`, `J’ai un animal de compagnie ${x.v.a} : comment se passe le traitement ${x.n.contre} ?`][i], a: `${['Pas si les consignes sont suivies.', 'Avec quelques précautions simples.'][i]} ${ANIMAUX[x.f]}` }
  } },
  { id: 'enfants', motif: /enfant|bébé|enceinte|crèche/i, gen: (x) => {
    const i = x.k('q', 2)
    return { q: [`Le traitement ${x.n.contre} est-il possible avec un bébé ${x.v.a} ?`, `J’ai des enfants en bas âge ${x.v.a} : quelles précautions pour le traitement ?`][i], a: `${['Oui, avec des précautions adaptées.', 'Quelques règles simples suffisent.'][i]} ${ENFANTS[x.f]} ${x.c('a', ['Signalez-le dès l’appel : le technicien prévoit la méthode en conséquence.', 'Dites-le au moment du devis, nous adaptons l’intervention.', `Précisez-le en prenant rendez-vous ${x.v.a}.`])}` }
  } },
  { id: 'espece', motif: /reconna|ressembl|identifier|différence|comment savoir|quelle (fourmi|espèce)|ou (rat|punaise|jeune rat)/i, gen: (x) => ESPECE[x.f](x) },
  { id: 'propre', fams: ['fourmis', 'souris', 'puces', 'cafards', 'acariens', 'anthrenes', 'punaises'], motif: /propre|saleté|sale|hygiène|ménage/i, gen: (x) => ({ q: x.c('q', [`Pourquoi ${x.n.des} chez moi alors que mon logement est propre ${x.v.a} ?`, `Pourquoi ai-je ${x.n.des} ${x.v.a} alors que je fais le ménage ?`]), a: `${PROPRE[x.f]} ${x.c('a', ['Il n’y a donc aucune gêne à nous appeler.', 'Ce n’est pas un reproche à vous faire.', `Cela arrive ${x.v.a} dans des logements très bien tenus.`])}` }) },
  { id: 'diy', prio: true, motif: /produit du commerce|soi-même|moi-même|bombe|vinaigre|astuce|répulsif|grande surface|ultrason/i, gen: (x) => ({ q: x.c('q', [`Entreprise spécialisée ou produit du commerce : que choisir contre ${x.n.les} ${x.v.a} ?`, `Peut-on se débarrasser ${x.n.des} soi-même ${x.v.a} ?`]), a: `${DIY[x.f].replace('{ent}', x.n.ent)} ${x.c('a', ['Le devis est gratuit.', `Le devis est gratuit ${x.v.a}.`, ''])}`.trim() }) },
  { id: 'urgence', prio: true, motif: /week-end|dimanche|le soir|la nuit|urgence/i, gen: (x) => ({ q: x.c('q', [`Que faire en cas d’urgence le soir ou le week-end ${x.v.a} ?`, `Intervenez-vous le week-end ${x.n.contre} ${x.v.a} ?`, `Urgence ${x.n.contre} un dimanche ${x.v.a} : qui appeler ?`]), a: `${x.c('a', [`Appelez-nous ou envoyez une photo : nous intervenons 7j/7, week-end compris, et souvent le jour même ${x.v.a}.`, `Nous travaillons 7j/7, samedi et dimanche compris, et un passage le jour même est souvent possible ${x.v.a}.`, `Le week-end ne change rien : notre équipe de Saint-Maurice intervient 7j/7 ${x.v.a}, le plus souvent dans la journée.`])} ${x.c('b', ['Si vous appelez tard le soir, l’intervention est programmée au plus tôt le lendemain.', 'Un appel tardif est rappelé et le passage fixé au plus tôt.', 'Une photo envoyée le soir permet de préparer le passage du lendemain matin.'])} ${POURQUOI_URGENCE[x.f]} ${x.c('c', ['Le devis reste gratuit, même en urgence.', 'Même en urgence, le devis est gratuit et le prix annoncé avant de commencer.', 'En urgence aussi, vous connaissez le prix avant l’intervention.'])}` }) },
  { id: 'attestation', motif: /attestation|assurance|justificatif|facture/i, gen: (x) => ({ q: x.c('q', [`Fournissez-vous une attestation de traitement ${x.n.contre} ${x.v.a} ?`, `Ai-je un justificatif pour mon bailleur ou mon assurance après l’intervention ${x.v.a} ?`]), a: `Oui, une attestation d’intervention est remise après chaque traitement. ${x.c('a', ['Elle indique la date, le nuisible traité, la méthode et les produits utilisés.', 'Elle précise la date, la méthode, les produits employés et les zones traitées.', `Elle mentionne l’adresse ${x.v.a}, la date, la méthode et les produits utilisés.`])} Elle sert de justificatif pour votre bailleur, votre syndic, votre assurance ou un contrôle d’hygiène, et pour faire jouer la garantie d’un an${x.f === 'chenilles' || x.f === 'acariens' ? ' quand elle s’applique' : ''}.` }) },
  { id: 'pro', motif: /restaurant|commerçant|boutique|professionnel|hôtel|bureau|un commerce|local commercial/i, gen: (x) => {
    const p = x.d?.poi
    const local = p && (x.f === 'cafards' || x.f === 'souris') && (p.resto > 0 || p.commercesAlim > 0)
    const marches = (p?.marches ?? []).slice(0, 2).map((m) => m.replace(/^Marché/, 'marché'))
    const i = x.k('q', 2)
    const q = (x.f === 'cafards' || x.f === 'souris'
      ? [`Traitez-vous les restaurants et commerces ${x.n.contre} ${x.v.a} ?`, `Je tiens un restaurant ${x.v.a} : que proposez-vous ${x.n.contre} ?`]
      : [`Intervenez-vous chez les professionnels ${x.n.contre} ${x.v.a} ?`, `Que proposez-vous aux professionnels ${x.n.contre} ${x.v.a} ?`])[i]
    const loc = local ? ` ${x.v.nom} compte ${liste([p!.resto > 0 ? `${nf(p!.resto)} restaurants et cafés` : '', p!.commercesAlim > 0 ? `${nf(p!.commercesAlim)} commerces alimentaires` : ''].filter(Boolean))} d’après OpenStreetMap${marches.length ? `, sans oublier ${marches.length > 1 ? `des marchés comme le ${liste(marches)}` : `le ${marches[0]}`}` : ''}.` : ''
    return { q, a: `${i === 0 ? 'Oui. ' : ''}${PRO[x.f]}${loc} ${x.c('a', ['Le prix est sur devis.', `Pour un local ${x.v.a}, le prix est sur devis.`, 'Le devis, gratuit, tient compte de la surface et du rythme de passages.'])}` }
  } },
  { id: 'duree', motif: /durée|dure|combien de passages|passages|visites/i, gen: (x) => ({ q: x.f === 'acariens' || x.f === 'chenilles' ? x.c('q', [`Combien de temps dure une intervention ${x.n.contre} ${x.v.a} ?`, `Le traitement ${x.n.contre} prend-il longtemps ${x.v.a} ?`]) : x.c('q', [`Combien de passages faut-il ${x.n.contre} ${x.v.a} ?`, `Combien de visites du technicien faut-il ${x.n.contre} ${x.v.a} ?`]), a: `${DUREE[x.f]} ${x.c('a', [`Le prix de départ est ${x.n.prix}, devis gratuit.`, `Tout est annoncé au devis, gratuit : ${x.n.prix}.`, `${x.v.a.replace(/^à/, 'À').replace(/^dans/, 'Dans').replace(/^en /, 'En ')}, le tarif démarre ${x.n.prix}.`])}` }) },
  { id: 'prepa', motif: /attendant|avant (le|notre|votre) passage|préparer|préparation/i, gen: (x) => ({ q: x.c('q', [`Comment préparer le logement avant le traitement ${x.n.contre} ${x.v.a} ?`, `Que faire avant l’arrivée du technicien ${x.v.a} ?`]), a: `${x.c('a', ['Quelques gestes simples rendent le traitement plus efficace.', 'Peu de choses, mais elles comptent.'])} ${PREPA[x.f]} Le technicien vous confirme ces consignes au moment de fixer le rendez-vous ${x.v.a}.` }) },
  { id: 'discret', fams: ['fourmis', 'souris', 'puces', 'cafards', 'acariens', 'anthrenes', 'punaises'], motif: /discr|banalis|voisins (le )?sach|voisins vont/i, gen: (x) => {
    const i = x.k('q', 2)
    return { q: [`Pouvez-vous venir discrètement ${x.v.a} ?`, `Mes voisins vont-ils savoir que je fais traiter ${x.n.les} ${x.v.a} ?`][i], a: `${['Oui : sur demande', 'Pas forcément : sur demande,'][i]} nous venons en véhicule discret, banalisé, pour que ${DISCRET_TXT[x.f]}. ${x.c('a', ['Le technicien se présente simplement comme un artisan et le matériel reste dans des sacs fermés.', 'Précisez-le au moment de prendre rendez-vous, cela ne change rien au prix.', `Il suffit de le demander en prenant rendez-vous ${x.v.a}.`])} ${x.c('b', ['L’intervention se déroule ensuite normalement, et l’attestation d’intervention n’est remise qu’à vous, ou à votre bailleur si vous le souhaitez.', 'Le traitement reste le même, et l’attestation d’intervention n’est remise qu’à vous.', 'Rien ne signale notre passage, et l’attestation d’intervention vous est remise en main propre.'])}` }
  } },
  { id: 'certif', motif: /certifi|certibiocide|qualifi|agré/i, gen: (x) => {
    const i = x.k('q', 2)
    return { q: [`Vos techniciens sont-ils certifiés pour traiter ${x.n.les} ${x.v.a} ?`, `Comment choisir une ${x.n.societe} ${x.v.a} ?`][i], a: `${['Oui : nos techniciens sont titulaires du Certibiocide, le certificat exigé pour utiliser des produits biocides professionnels.', 'Vérifiez d’abord le Certibiocide, le certificat obligatoire pour utiliser des biocides professionnels : tous nos techniciens l’ont.'][i]} Allo Nuisible IDF est une ${x.n.societe} basée à Saint-Maurice (94) : devis gratuit avant l’intervention, prix annoncé à l’avance, garantie 1 an${x.f === 'chenilles' || x.f === 'acariens' ? ' selon la prestation' : ''} et attestation remise. ${x.c('a', [`Nous intervenons 7j/7 ${x.v.a}.`, 'Méfiez-vous des prix annoncés sans visite ni photo.', 'Demandez toujours un devis écrit avant le passage.'])}` }
  } },
  { id: 'prix', motif: /co[uû]te|prix|tarif/i, gen: (x) => ({ q: x.c('q', [`Quel est le prix d’un traitement ${x.n.contre} ${x.v.a} ?`, `Combien coûte une intervention ${x.n.contre} ${x.v.a} ?`]), a: `${x.n.prix.replace(/^d/, 'D')}, TTC. ${x.c('a', ['Au-delà, le prix est sur devis, selon la surface et l’ampleur de l’infestation.', 'Pour un logement plus grand ou un local professionnel, c’est sur devis.'])} Le devis est gratuit et le prix fixé avant l’intervention ${x.v.a}, sans surprise à l’arrivée du technicien. La garantie et l’attestation d’intervention sont comprises.` }) },
  { id: 'frequent', local: true, motif: /fréquent|courant|répandu|beaucoup de/i, gen: (x) => {
    const d = x.d
    const q = x.c('q', [`${x.n.les.replace(/^l/, 'L')} sont-${x.n.il} fréquent${x.n.il === 'elles' ? 'e' : ''}s ${x.v.a} ?`, `Y a-t-il beaucoup ${x.n.des.replace(/^des /, 'de ')} ${x.v.a} ?`]).replace('beaucoup de a', 'beaucoup d’a')
    const raison: Record<Famille, string> = {
      fourmis: 'les fourmis passent des jardins et des pieds d’immeubles aux cuisines, surtout au printemps',
      souris: 'les souris circulent par les caves, les gaines et les murs mitoyens d’un logement à l’autre',
      puces: 'les puces arrivent avec les chiens et les chats, ou restent dans un logement après le départ d’un animal',
      cafards: 'les cafards passent d’un appartement à l’autre par les gaines et les colonnes des immeubles',
      chenilles: 'les nids apparaissent là où il y a des pins et des chênes, dans les parcs comme dans les jardins privés',
      acariens: 'les acariens sont présents dans tout logement habité, en appartement comme en maison',
      anthrenes: 'les anthrènes profitent des tapis, des lainages et des nids d’oiseaux sous les toits',
      punaises: 'les punaises de lit passent par les gaines et les bagages, et l’habitat collectif facilite leur circulation',
    }
    const ouv: Record<Famille, string[]> = {
      fourmis: ['On en rencontre régulièrement, en maison comme en immeuble.', 'Oui, comme dans toute l’Île-de-France.'],
      souris: ['On en rencontre régulièrement, surtout à l’automne et en hiver.', 'Oui, comme dans toute l’Île-de-France.'],
      puces: ['On en rencontre régulièrement, surtout à la fin de l’été.', 'Oui, partout où vivent des animaux de compagnie.'],
      cafards: ['On en rencontre régulièrement, surtout en habitat collectif.', 'Oui, comme dans toute ville d’Île-de-France.'],
      chenilles: ['Cela dépend surtout des arbres présents.', 'Tout dépend des pins et des chênes du secteur.'],
      acariens: ['Oui, comme partout : ils vivent dans toutes les literies.', 'Comme partout, chaque logement habité en abrite.'],
      anthrenes: ['On en rencontre régulièrement, surtout au printemps.', 'On en trouve aussi chez des personnes qui n’en soupçonnaient pas, car leurs larves passent inaperçues.'],
      punaises: ['On en rencontre régulièrement, surtout après les vacances.', 'Oui, comme dans toute l’Île-de-France.'],
    }
    const dense = x.f === 'cafards' || x.f === 'punaises' || x.f === 'souris'
    if (!d || !d.population) return { q, a: `${x.c('a', ouv[x.f])} ${dense ? 'Plus l’habitat est dense, plus le risque de propagation est grand : ' : 'En pratique, '}${raison[x.f]}. ${x.c('b', ['Nous intervenons 7j/7 depuis Saint-Maurice, souvent le jour même.', 'Notre base de Saint-Maurice nous permet de venir vite, souvent le jour même.'])} Le devis est gratuit.` }
    const lien = dense ? (d.densite > 8000 ? 'Avec une telle densité, ' : 'Même hors des secteurs les plus denses, ') : 'En pratique, '
    return { q, a: `${x.c('a', ouv[x.f])} Selon l’Insee, ${x.v.nom} compte ${nf(d.population)} habitants${d.densite ? `, soit environ ${nf(d.densite)} habitants au km²` : ''}. ${lien}${raison[x.f]}. ${x.c('b', ['Nous intervenons 7j/7, souvent le jour même.', x.f === 'chenilles' || x.f === 'acariens' ? 'Le devis est gratuit et le passage souvent le jour même.' : 'Le devis est gratuit et le traitement garanti 1 an.'])}` }
  } },
]

// ── Questions locales (données réelles, source citée) ────────────────────────────────────────────────────────────
const LOC: Item[] = [
  { id: 'l-gare', local: true, motif: /gare|station/i, gen: (x) => {
    const d = x.d
    const gares = (d?.gares ?? []).filter((g, i, t) => t.indexOf(g) === i)
    if (!d || !gares.length) return null
    const g = x.c('g', gares.slice(0, 3))
    const lignes = (d.lignes ?? []).slice(0, 3).map(ligne)
    const qs = (d.quartiers ?? []).filter((q) => q.length < 40).slice(0, 3)
    const metro = lignes.length > 0 && lignes.every((l) => /^métro/.test(l))
    const laGare = g === x.v.nom ? `la gare ${deVille(g)}` : `${metro ? 'la station' : 'la gare'} ${g}`
    const zone = d.paris ? 'l’arrondissement' : 'la commune'
    return {
      q: x.c('q', [`Intervenez-vous près de ${laGare}${g === x.v.nom ? '' : ` ${x.v.a}`} ?`, `J’habite vers ${laGare} : pouvez-vous venir ${x.n.contre} ?`]),
      a: `Oui, autour de ${laGare}${lignes.length ? ` (${liste(lignes)}, d’après Île-de-France Mobilités)` : ''} comme dans le reste de ${zone}${qs.length ? `, des quartiers ${liste(qs)} (découpage Insee)` : ''}. ${x.c('a', ['Le technicien vient en véhicule avec tout le matériel, discret sur demande.', 'Nous venons en véhicule, banalisé sur demande, avec le matériel de traitement.'])} ${x.c('b', ['L’intervention est possible 7j/7, souvent le jour même.', 'Le devis est gratuit et le passage souvent le jour même.'])}${qs.length ? '' : ` Les communes voisines${d.voisines?.length ? `, comme ${liste(d.voisines.slice(0, 2))},` : ''} sont couvertes aux mêmes conditions.`}`,
    }
  } },
  { id: 'l-eau', local: true, fams: ['souris'], motif: /seine|marne|canal|rivi|berge|oise|bièvre|étang|lac|bord de l’eau|près de l’eau/i, gen: (x) => {
    const eaux = (x.d?.eaux ?? []).slice(0, 2).map(leLieu)
    if (!eaux.length) return null
    return {
      q: x.c('q', [`Habiter près ${deLe(eaux[0])} attire-t-il les souris ${x.v.a} ?`, `Les souris viennent-elles des bords de l’eau ${x.v.a} ?`]),
      a: `Moins qu’on ne le croit : la proximité de l’eau concerne surtout le surmulot, le rat d’égout, qui vit le long des berges et dans les réseaux. ${x.c('a', [`À ${x.v.nom}, ${liste(eaux)} (d’après OpenStreetMap) ${eaux.length > 1 ? 'peuvent' : 'peut'} donc attirer des rats plutôt que des souris.`, `Les abords ${deLe(eaux[0])}, relevés sur OpenStreetMap, sont donc plus exposés aux rats qu’aux souris.`])} La souris, elle, cherche surtout un abri chaud et entre par les caves et les passages de tuyaux. Le technicien identifie le rongeur avant de traiter.`,
    }
  } },
  { id: 'l-eau-cafards', local: true, fams: ['cafards'], motif: /égout|canalisation|siphon|seine|marne|canal|rivi|berge|bord de l’eau|cave/i, gen: (x) => {
    const eaux = (x.d?.eaux ?? []).slice(0, 2).map(leLieu)
    if (!eaux.length) return null
    return {
      q: x.c('q', [`Habiter près ${deLe(eaux[0])} favorise-t-il les cafards ${x.v.a} ?`, `Les cafards remontent-ils des canalisations ${x.v.a} ?`]),
      a: `L’humidité compte plus que la rivière elle-même : selon Wikipédia, la blatte orientale, qui mesure 18 à 29 mm, vit souvent dans les égouts, les canalisations et les caves humides. ${x.c('a', [`À ${x.v.nom}, près ${deLe(eaux[0])} (relevé sur OpenStreetMap), surveillez surtout les caves, les siphons de sol et les locaux poubelles.`, `Les rez-de-chaussée et les caves proches ${deLe(eaux[0])}, relevé sur OpenStreetMap, méritent une attention particulière.`])} Une grille sur les siphons, des joints refaits et un traitement au gel des points d’entrée limitent les remontées.`,
    }
  } },
  { id: 'l-transport', local: true, fams: ['punaises'], motif: /transport|métro|RER|train|tram|bus/i, gen: (x) => {
    const lignes = (x.d?.lignes ?? []).slice(0, 3).map(ligne)
    if (!lignes.length) return null
    return {
      q: x.c('q', [`Peut-on ramener des punaises de lit des transports ${x.v.a} ?`, `Les transports ${deLieu(x.v)} exposent-ils aux punaises de lit ?`]),
      a: `Le risque vient surtout des bagages : les punaises de lit ne sautent pas et ne volent pas, elles voyagent accrochées aux sacs, aux valises et aux vêtements. ${x.c('a', [`${x.v.nom} est desservie par ${liste(lignes)}, d’après Île-de-France Mobilités : sur ces lignes comme ailleurs, gardez votre sac fermé.`, `Sur ${liste(lignes)}, lignes qui desservent ${x.v.nom} selon Île-de-France Mobilités, la précaution est la même que dans tout transport.`])} Après un voyage, videz les bagages loin du lit, lavez le linge à 60 °C et inspectez les coutures de la valise.`,
    }
  } },
  { id: 'l-verts', local: true, fams: ['fourmis', 'chenilles', 'anthrenes', 'acariens', 'puces'], motif: /parc|square|espaces? verts?|bois|forêt|promen|pollen/i, gen: (x) => {
    const verts = (x.d?.verts ?? []).slice(0, 2).map(leLieu)
    if (!verts.length) return null
    const ref = `${liste(verts)} (d’après OpenStreetMap)`
    const t: Record<string, QR> = {
      fourmis: { q: x.c('q', [`Habiter près d’un parc attire-t-il les fourmis ${x.v.a} ?`, `Les fourmis viennent-elles des espaces verts ${x.v.a} ?`]), a: `Souvent, oui pour les rez-de-chaussée et les pavillons : les colonies vivent dans les pelouses, les massifs et les pieds d’arbres, et les éclaireuses entrent par les seuils et les fissures. À ${x.v.nom}, autour d’espaces verts comme ${ref}, surveillez les plinthes côté jardin au printemps. Le gel appât agit jusqu’au nid, en général sous 48 h.` },
      chenilles: { q: x.c('q', [`Y a-t-il des chenilles processionnaires dans les parcs ${x.v.a} ?`, `Les espaces verts ${deLieu(x.v)} sont-ils touchés par les processionnaires ?`]), a: `Les parcs plantés de pins ou de chênes peuvent l’être, comme les jardins privés voisins. À ${x.v.nom}, des espaces verts comme ${ref} sont très fréquentés : signalez un nid à la mairie s’il est sur un arbre public. ${x.c('a', ['Pour un arbre privé, nous retirons les nids dès 89 € pour un nid accessible.', 'Chez vous, le retrait d’un nid accessible est dès 89 €, en hauteur dès 149 €.'])}` },
      anthrenes: { q: x.c('q', [`Vivre près d’un parc fleuri amène-t-il des anthrènes ${x.v.a} ?`, `Les anthrènes viennent-ils des jardins ${x.v.a} ?`]), a: `En partie : selon Wikipédia, les adultes se nourrissent du pollen des plantes en fleurs, puis entrent par les fenêtres pour pondre sur les textiles. À ${x.v.nom}, près d’espaces verts comme ${ref}, c’est au printemps qu’il faut surveiller les rebords de fenêtre. Une moustiquaire limite les entrées ; les larves, elles, se traitent à l’intérieur.` },
      acariens: { q: x.c('q', [`Près d’un parc, mes allergies viennent-elles des pollens ou des acariens ${x.v.a} ?`, `Pollens ou acariens : d’où vient mon allergie ${x.v.a} ?`]), a: `Seul un allergologue peut trancher, par des tests. Les pollens des espaces verts ${deVille(x.v.nom)}, comme ${ref}, provoquent surtout une gêne saisonnière ; les acariens, une gêne toute l’année, plus forte au réveil. Si les acariens sont en cause, traiter la literie et les textiles réduit nettement l’exposition.` },
      puces: { q: x.c('q', [`Mon chien peut-il ramener des puces du parc ${x.v.a} ?`, `Promener son animal dans les espaces verts ${deLieu(x.v)} expose-t-il aux puces ?`]), a: `C’est possible là où passent d’autres animaux porteurs de puces, par exemple dans des espaces verts comme ${ref}, à ${x.v.nom}. Le meilleur rempart reste un traitement antiparasitaire régulier prescrit par le vétérinaire. Si les puces sont déjà dans le logement, il faut traiter la maison et l’animal le même jour.` },
    }
    return t[x.f] ?? null
  } },
  { id: 'l-pins', local: true, fams: ['chenilles'], motif: /pin|forêt|hectare/i, gen: (x) => {
    const ha = x.d?.pinsHa ?? 0
    if (!(ha > 0)) return null
    return {
      q: x.c('q', [`Y a-t-il des forêts de pins ${x.v.a} ?`, `Les forêts de pins ${deLieu(x.v)} favorisent-elles les processionnaires ?`]),
      a: `Oui : selon l’IGN (BD Forêt), environ ${nf(Math.round(ha))} hectares de forêts de pins sont recensés à ${x.v.nom}. La processionnaire du pin y trouve son arbre hôte, et les jardins proches reçoivent les papillons chaque été. ${x.c('a', ['Contrôlez vos pins chaque hiver.', 'Un contrôle des pins du jardin chaque hiver permet d’agir tôt.'])}`,
    }
  } },
  { id: 'l-jardins', local: true, fams: ['souris', 'fourmis'], motif: /jardin|compost|potager/i, gen: (x) => {
    const j = x.d?.jardins ?? 0
    if (!(j > 0)) return null
    const src = `OpenStreetMap recense ${j > 1 ? `${j} jardins partagés` : 'un jardin partagé'} à ${x.v.nom}`
    return x.f === 'souris'
      ? { q: x.c('q', [`Un compost ou un potager attire-t-il les souris ${x.v.a} ?`, `Les jardins partagés ${deLieu(x.v)} attirent-ils les souris ?`]), a: `Oui s’il reste ouvert : graines, restes et fruits tombés nourrissent les rongeurs. ${src} ; un composteur fermé, posé sur un grillage fin, et des graines rangées en boîte métallique limitent le risque. Si des souris passent du jardin à la maison, nous rebouchons les accès et posons des pièges sécurisés.` }
      : { q: x.c('q', [`Les fourmis du potager peuvent-elles entrer chez moi ${x.v.a} ?`, `Un jardin partagé près de chez moi peut-il amener des fourmis ${x.v.a} ?`]), a: `Oui, surtout au printemps : les colonies des massifs et des potagers envoient leurs éclaireuses vers les cuisines. ${src}. Des pucerons sur vos plantes attirent aussi les fourmis, qui se nourrissent de leur miellat. Le gel appât posé sur les pistes intérieures agit jusqu’au nid, en général sous 48 h.` }
  } },
  { id: 'l-sru', local: true, fams: ['cafards', 'punaises', 'souris'], motif: /HLM|logement social|bailleur social|social/i, gen: (x) => {
    const s = x.d?.sru
    if (!s || !s.lls) return null
    return {
      q: x.c('q', [`Je vis en HLM ${x.v.a} : qui doit traiter ${x.n.les} ?`, `Logement social ${x.v.a} : le bailleur doit-il traiter ${x.n.les} ?`]),
      a: `Signalez-le d’abord au bailleur social, par écrit : c’est à lui d’organiser le traitement, surtout pour les parties communes. D’après l’inventaire SRU 2025 du ministère du Logement, ${x.v.nom} compte ${nf(s.lls)} logements sociaux (${s.taux.replace('%', ' %')} des résidences principales). ${x.c('a', ['Quand plusieurs logements sont touchés, un traitement de toute la cage d’escalier évite les retours.', 'Nous intervenons aussi pour les bailleurs, sur devis.'])}`,
    }
  } },
]

const TOUS: Item[] = [...LOC, ...SPEC, ...GEN]

// ── Fonction principale ───────────────────────────────────────────────────────────────────────────────────────
export function faqElargie(famille: Famille, v: VilleFaq, existantes: { q: string; a: string }[], total = 18): { q: string; a: string }[] {
  const besoin = total - existantes.length
  if (besoin <= 0) return []
  const n = N[famille]
  if (!n) return []
  const d = DONNEES_LOCALES[v.slug]
  const x: Ctx = { f: famille, v, d, n, c: <T,>(sel: string, l: T[]) => l[h(v.slug + famille + sel) % l.length], k: (sel: string, m: number) => h(v.slug + famille + sel) % m, du: deLieu(v), ville: /^à /.test(v.a.trim()) }
  const rang = (it: Item) => h(`${v.slug}|${famille}|${it.id}`)
  const candidats = TOUS.filter((it) => !it.fams || it.fams.includes(famille))
  const locaux = candidats.filter((it) => it.local).sort((a, b) => rang(a) - rang(b))
  const prio = candidats.filter((it) => !it.local && it.prio)
  const reste = candidats.filter((it) => !it.local && !it.prio).sort((a, b) => rang(a) - rang(b))
  const out: QR[] = []
  const vus = new Set(existantes.map((f) => f.q.trim().toLowerCase()))
  for (const it of [...locaux.slice(0, 4), ...prio, ...locaux.slice(4), ...reste]) {
    if (out.length >= besoin) break
    if (existantes.some((f) => it.motif.test(f.q)) || out.some((f) => it.motif.test(f.q))) continue
    const qr = it.gen(x)
    if (!qr) continue
    const qr2 = { q: qr.q.replace(/\s+/g, ' ').replace(/ \?/g, ' ?').trim(), a: qr.a.replace(/\s+/g, ' ').trim() }
    if (vus.has(qr2.q.toLowerCase())) continue
    vus.add(qr2.q.toLowerCase())
    out.push(qr2)
  }
  // Ordre d'affichage propre à chaque ville
  return out.map((f, i) => ({ f, k: h(`${v.slug}${famille}${i}`) })).sort((a, b) => a.k - b.k).map((o) => o.f)
}
