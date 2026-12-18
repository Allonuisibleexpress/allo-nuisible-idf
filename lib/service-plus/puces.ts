// Page service /services/puces (refonte du 18/12/2026) : questions de FAQ ajoutées (20 au total avec les
// 5 de lib/faq-services.ts et les 3 questions de saison de lib/saisons-faq.ts), chiffres clés et sources.
// Chaque chiffre a été vérifié le 18/12/2026 sur la page citée. Aucune entreprise, aucun média, aucune personne.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'
import type { SectionGuide } from '@/components/MethodesService'

const UKY = 'https://entomology.mgcafe.uky.edu/ef602'
const UCIPM = 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7419.html'
const NPIC = 'http://npic.orst.edu/pest/flea.html'
const WIKI_FELIS = 'https://fr.wikipedia.org/wiki/Ctenocephalides_felis'
const WIKI_FLEA = 'https://en.wikipedia.org/wiki/Flea'
const WIKI_CATFLEA = 'https://en.wikipedia.org/wiki/Cat_flea'
const WIKI_PULEX = 'https://fr.wikipedia.org/wiki/Pulex_irritans'
const WIKI_CANIS = 'https://fr.wikipedia.org/wiki/Ctenocephalides_canis'
const WIKI_DIPY = 'https://fr.wikipedia.org/wiki/Dipylidium_caninum'
const WIKI_SIPHO = 'https://fr.wikipedia.org/wiki/Siphonaptera'
const SP_DECENT = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042'

export const FAQ_PLUS_PUCES: { q: string; a: string }[] = [
  {
    q: 'Pourquoi ai-je des puces alors que je n’ai pas d’animal ?',
    a: 'Le plus souvent, les puces viennent de l’ancien occupant et de son chat ou de son chien : leurs cocons attendaient dans le parquet. Autres causes fréquentes : rongeurs dans la cave ou les combles, chat errant qui dort près des fenêtres, tapis ou canapé d’occasion. Le NPIC (centre américain d’information sur les pesticides) rappelle que rongeurs et animaux sauvages peuvent apporter des puces dans un logement. Notre technicien cherche cette source pendant l’inspection, car si elle reste active, les puces reviendront après le traitement.',
  },
  {
    q: 'Comment différencier une piqûre de puce d’une piqûre de punaise de lit ou de moustique ?',
    a: 'Une piqûre de puce se trouve surtout aux chevilles et aux mollets, en petits groupes irréguliers, parce que la puce saute depuis le sol. Les punaises de lit piquent la nuit les zones découvertes du haut du corps (bras, cou, épaules), souvent en ligne. Le moustique laisse des piqûres plus isolées, n’importe où sur la peau exposée, surtout en été. Autre indice : la puce se voit sauter sur des chaussettes blanches, la punaise ne saute jamais. En cas de doute, envoyez-nous une photo.',
  },
  {
    q: 'À quoi ressemble une puce et comment la reconnaître ?',
    a: 'Une puce adulte mesure de 1 à 3 mm selon le NPIC : elle est brun foncé, aplatie sur les côtés, sans ailes, et se déplace par bonds. D’après Wikipédia, elle peut sauter jusqu’à 18 cm de haut et 33 cm de long, ce qui la distingue d’une punaise de lit (plate, ovale, qui marche) ou d’un acarien (invisible à l’œil nu). Dans nos régions tempérées, la plus courante est la puce du chat (Ctenocephalides felis), qui pique aussi le chien et l’homme.',
  },
  {
    q: 'Combien de temps après le traitement voit-on encore des puces ?',
    a: 'Quelques puces peuvent encore apparaître pendant deux à quatre semaines, et c’est normal. Le produit ne traverse pas le cocon : UC IPM (université de Californie) indique que des puces peuvent émerger pendant environ deux semaines après un traitement avec régulateur de croissance. L’université du Kentucky ajoute que si des adultes sont encore vus au-delà de 4 semaines, un nouveau passage peut être nécessaire. Pendant cette période, aspirez chaque jour : cela fait sortir les puces, qui passent alors sur les surfaces traitées.',
  },
  {
    q: 'Faut-il un second passage contre les puces ?',
    a: 'Pas toujours : un second passage n’est utile que si des puces sont encore vues après environ 4 semaines, seuil cité par l’université du Kentucky. Dans la plupart des logements bien préparés, l’aspiration quotidienne et le produit suffisent à épuiser les cocons. Quand l’infestation était forte, ou quand le logement était resté vide longtemps, notre technicien repasse sur les zones encore actives. Ce passage est couvert par notre garantie d’un an, à condition d’avoir suivi les consignes (aspiration, lavage, animaux traités).',
  },
  {
    q: 'Comment préparer son logement avant un traitement anti-puces ?',
    a: 'Aspirez tout le logement juste avant notre arrivée, en insistant sur les fentes du parquet, les plinthes, les tapis et le dessous des meubles, puis jetez le sac dehors dans un sac fermé. Lavez à 60 °C le couchage de l’animal, les plaids et les coussins qui le supportent. Dégagez les sols (jouets, chaussures, cartons), rangez la nourriture et la vaisselle, et prévoyez de sortir avec vos animaux le temps indiqué. Le NPIC conseille aussi de laver la literie des animaux à haute température.',
  },
  {
    q: 'Le traitement du vétérinaire suffit-il pour se débarrasser des puces ?',
    a: 'Non : le vétérinaire traite l’animal, mais la plupart des puces vivent ailleurs. Selon Wikipédia, environ 95 % des puces d’un foyer infesté se trouvent dans l’habitat (œufs, larves, cocons) et 5 % seulement sur l’animal. Le bon ordre est donc double : tous les animaux du foyer soignés chez le vétérinaire, et désinsectisation du logement par une entreprise spécialisée le même jour ou juste après. Nous ne traitons jamais l’animal lui-même : c’est le rôle exclusif du vétérinaire.',
  },
  {
    q: 'Les fumigènes anti-puces sont-ils efficaces ?',
    a: 'Non, ils sont déconseillés contre les puces. L’université du Kentucky précise que les diffuseurs automatiques d’insecticide (fumigènes, foggers) ne sont pas une méthode recommandée pour les puces. Le brouillard se dépose sur le dessus des meubles et n’atteint pas les fentes du parquet, la base des plinthes ni le dessous des canapés, là où se développent les larves et les cocons. Le résultat est souvent décevant, et l’infestation repart quelques jours plus tard. Une pulvérisation ciblée au ras du sol donne de bien meilleurs résultats.',
  },
  {
    q: 'Qui paie le traitement des puces dans une location ?',
    a: 'Cela dépend de l’origine des puces. Service-public.gouv.fr rappelle qu’un logement décent ne doit pas être infesté par des animaux nuisibles : si les piqûres commencent juste après votre emménagement, prévenez le bailleur par écrit, avec photos et date d’entrée. Si les puces sont arrivées avec votre propre animal, le traitement est en général à la charge du locataire. Si elles viennent de rongeurs dans les caves, le syndic doit agir sur la source. Nous remettons une attestation d’intervention dans tous les cas.',
  },
  {
    q: 'Les puces peuvent-elles vivre dans le lit ou le canapé ?',
    a: 'Oui, surtout si l’animal y dort. Les œufs tombent du pelage partout où il se couche, et les larves se développent dans les coutures, sous les coussins et dans les tissus épais, à l’abri de la lumière. Les puces adultes ne restent pas sur l’humain : elles piquent puis retournent au sol ou sur l’animal. Le canapé et le matelas sont donc traités, par insecticide ou à la vapeur sèche selon le tissu, et le linge de lit est lavé à 60 °C.',
  },
  {
    q: 'L’aspirateur suffit-il à tuer les puces ?',
    a: 'Non, mais c’est le meilleur allié de notre intervention. D’après Wikipédia, l’aspiration retire environ 90 % des œufs d’une moquette, mais seulement 15 à 27 % des larves, qui s’accrochent aux fibres. Surtout, ses vibrations font sortir les adultes de leur cocon, et ils passent alors sur le produit. UC IPM recommande d’aspirer tous les jours ou tous les deux jours pendant 10 jours à 2 semaines. Videz le sac ou le bac dehors, dans un sac fermé, après chaque passage.',
  },
  {
    q: 'Peut-on se débarrasser des puces soi-même ou faut-il un exterminateur ?',
    a: 'Une infestation débutante, avec un animal traité chez le vétérinaire et une aspiration quotidienne, peut parfois se régler seule. Dès que les piqûres touchent plusieurs pièces, qu’il n’y a pas d’animal, ou que les puces reviennent après une bombe ou un fumigène, l’intervention d’un exterminateur professionnel est plus efficace : produits réservés aux titulaires du Certibiocide, régulateur de croissance, recherche de l’origine. En cas d’urgence (bébé piqué, retour de vacances envahi), nous répondons en 5 minutes et intervenons souvent le jour même.',
  },
]

// Guide complémentaire (affiché après GUIDE_PUCES) : cas concrets demandés le 18/12/2026.
export const GUIDE_PLUS_PUCES: SectionGuide[] = [
  {
    titre: 'Puces de parquet dans un logement inoccupé : pourquoi l’appartement semble « exploser » à votre arrivée',
    texte: [
      'On parle souvent de **puces de parquet**, mais il ne s’agit pas d’une espèce à part : ce sont presque toujours des **puces du chat** dont les larves se sont développées dans les **fentes du plancher**, les joints des plinthes et les poussières sous les meubles. Un parquet ancien, aux lames disjointes, leur offre exactement ce qu’elles cherchent : l’obscurité, des débris organiques et une humidité suffisante. UC IPM précise que les larves ont besoin d’**au moins 75 % d’humidité relative** et se développent mieux entre 21 et 32 °C environ.',
      'Quand un logement reste **vide plusieurs semaines** (départ de l’ancien locataire, succession, travaux, résidence secondaire), les puces terminent leur développement puis **attendent dans leur cocon**. L’université du Kentucky cite précisément ce cas : dans un logement infesté devenu vacant, l’émergence des adultes peut être retardée. Le jour où quelqu’un entre, les vibrations des pas, la chaleur du corps et le gaz carbonique déclenchent une sortie groupée, et les nouveaux occupants sont piqués dès les premières heures.',
      'Dans ce cas, l’**intervention** se fait de préférence **avant d’emménager les meubles** : les sols sont accessibles, les plinthes dégagées, et la pulvérisation atteint toutes les fentes. Nous conseillons ensuite de passer l’aspirateur chaque jour dans les pièces vides pendant deux semaines, même sans y vivre encore, pour faire sortir les derniers adultes. Notre article [puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide) détaille ce scénario.',
    ],
  },
  {
    titre: 'Puces et rongeurs des caves : quand la source est sous vos pieds',
    texte: [
      'Sans chat ni chien, la piste des **rongeurs** est l’une des premières à vérifier. Le NPIC rappelle que **rongeurs et animaux sauvages peuvent introduire des puces** dans une maison, et que l’identification de l’espèce de puce peut révéler un « invité » inconnu dans les combles ou le vide sanitaire. Les rats ont d’ailleurs leurs propres puces : Wikipédia présente la puce du rat comme le principal vecteur historique de la peste, ce qui explique la vigilance des autorités sanitaires envers ce couple rongeur et puce.',
      'Le scénario typique en Île-de-France : des **rats dans les caves** d’un immeuble ancien, ou des souris dans un faux plafond. Quand les rongeurs meurent ou quittent les lieux (après une dératisation, par exemple), leurs puces perdent leur hôte et cherchent un autre repas de sang. Elles remontent alors par les gaines, les fissures et les passages de canalisations vers les logements du rez-de-chaussée et du premier étage.',
      'Notre protocole traite les deux en même temps : **élimination des rongeurs** à la source (voir notre service de [dératisation](/services/deratisation) et l’article [rats dans les caves d’immeuble](/blog/rats-cave-immeuble)), puis désinsectisation du logement touché. L’université du Kentucky recommande elle aussi de faire retirer les animaux sauvages ou errants par un professionnel quand ils sont à l’origine des puces : sans cela, chaque nouvelle génération de rongeurs ramène des puces.',
    ],
  },
  {
    titre: 'Puces en appartement dans un immeuble : parties communes, voisins et syndic',
    texte: [
      'Dans un immeuble, les puces ne respectent pas les limites des lots. Les sources les plus fréquentes se trouvent **hors du logement** : cave, local poubelles, local à vélos, cour où dort un chat errant, palier où un voisin promène un chien infesté. Contrairement à une idée reçue, l’université du Kentucky note que les puces **sautent rarement directement d’un animal à un autre** : elles passent surtout par les lieux de repos partagés, ce qui explique les infestations de paliers et de halls.',
      'Si plusieurs voisins sont piqués en même temps, ou si les piqûres commencent dans l’escalier, prévenez le **syndic** ou le gardien par écrit : l’intervention sur les parties communes relève de la copropriété. Chaque occupant fait ensuite traiter son propre logement s’il est touché. Une action coordonnée, le même jour, évite que les puces chassées d’un appartement ne trouvent refuge chez le voisin.',
    ],
    liste: [
      '**Indice parties communes** : piqûres au retour du local à vélos, de la cave ou en traversant la cour.',
      '**Indice voisin** : piqûres concentrées près de la porte d’entrée ou d’une cloison mitoyenne.',
      '**Indice logement** : piqûres dans toutes les pièces, surtout là où dort l’animal du foyer.',
      'Le détail des responsabilités : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)',
    ],
  },
  {
    titre: 'Les semaines après notre passage : le calendrier, jour par jour',
    texte: [
      'Savoir ce qui est normal évite de s’inquiéter pour rien, et de rappeler trop tard quand quelque chose ne va pas. Voici le déroulé habituel, construit à partir des repères de UC IPM et de l’université du Kentucky, et de ce que nous observons chez nos clients.',
    ],
    liste: [
      '**Jour 0** : intervention, logement libéré le temps que le produit sèche, retour au délai indiqué par le technicien, aération.',
      '**Jours 1 à 3** : quelques puces visibles, parfois plus qu’avant. C’est bon signe : les adultes sortent des cocons et passent sur les surfaces traitées. Aspiration quotidienne, pas de serpillière mouillée.',
      '**Jours 4 à 14** : les émergences continuent (UC IPM les estime à environ deux semaines). Aspiration tous les jours ou tous les deux jours, couchage de l’animal lavé chaque semaine.',
      '**Semaines 3 et 4** : les piqûres deviennent rares. L’université du Kentucky prévient qu’il est normal de voir encore quelques puces pendant quelques semaines.',
      '**Au-delà de 4 semaines** : si des puces adultes sont encore vues, appelez-nous. Le technicien revient vérifier les zones actives dans le cadre de la garantie d’un an.',
    ],
    encadre: {
      titre: 'Le réflexe qui fait la différence',
      texte: 'L’aspirateur, chaque jour, pendant au moins deux semaines. Ses vibrations font sortir les puces de leur cocon : c’est lui qui accélère l’**élimination** des dernières générations.',
    },
  },
  {
    titre: 'Puces de jardin et de terrasse : faut-il intervenir dehors ?',
    texte: [
      'Un chien qui passe ses journées au jardin peut se réinfester dehors, et ramener des puces dans la maison. Les zones à risque sont les **endroits ombragés et humides** où l’animal se couche : sous une terrasse en bois, au pied d’une haie, dans la niche, sous un abri de jardin. Le NPIC rappelle que **le soleil tue les jeunes puces en les desséchant** : une pelouse ensoleillée est rarement un foyer, l’ombre humide l’est beaucoup plus.',
      'Le NPIC conseille de **retirer les débris et de garder la végétation basse**, et de n’intervenir à l’extérieur que sur les **zones fortement infestées**. Nous suivons cette logique : pas de pulvérisation de tout le jardin, mais une action ciblée sur la niche, le dessous de la terrasse ou le coin où l’animal dort, quand l’inspection montre que c’est nécessaire. Selon l’université du Kentucky, un régulateur de croissance appliqué sur ces zones peut empêcher le développement des œufs et des larves pendant plusieurs mois.',
      'Pensez aussi aux **animaux de passage** : un chat errant qui dort sous votre terrasse, un hérisson ou des rongeurs sous l’abri de jardin entretiennent une population de puces que l’intervention dans la maison ne touchera pas. Fermer l’accès à ces refuges fait partie de la prévention, au même titre que le suivi de votre animal chez le vétérinaire.',
    ],
  },
]

export const CHIFFRES_PUCES: BlocChiffres = {
  titre: 'Puces : 9 chiffres clés vérifiés pour comprendre l’infestation',
  intro: 'Ces chiffres expliquent pourquoi traiter seulement l’animal ne suffit pas, et pourquoi le suivi après notre passage compte autant que notre passage. Chaque chiffre renvoie à sa source.',
  items: [
    { valeur: '95 %', texte: 'des puces d’un foyer infesté vivent dans l’habitat (sols, textiles, couchage), contre 5 % sur l’animal.', source: 'Wikipédia, Ctenocephalides felis', href: WIKI_FELIS },
    { valeur: '50 / 35 / 10 / 5 %', texte: 'Répartition d’une population de puces : œufs, larves, cocons, adultes. Les adultes visibles ne sont qu’une petite part.', source: 'Wikipédia, Flea', href: WIKI_FLEA },
    { valeur: '25 œufs', texte: 'pondus par jour par une femelle de puce du chat, et 1 000 à 2 000 au cours de sa vie.', source: 'Wikipédia, Ctenocephalides felis', href: WIKI_FELIS },
    { valeur: '12 à 174 jours', texte: 'Durée totale du cycle de la puce du chat (œuf, larve, cocon, adulte), selon la température et l’humidité.', source: 'Wikipédia, Ctenocephalides felis', href: WIKI_FELIS },
    { valeur: '12 mois', texte: 'Durée pendant laquelle une puce formée peut attendre dans son cocon quand il fait frais.', source: 'UC IPM, Pest Notes : Fleas', href: UCIPM },
    { valeur: '90 %', texte: 'des œufs retirés d’une moquette par l’aspiration, mais seulement 15 à 27 % des larves.', source: 'Wikipédia, Ctenocephalides felis', href: WIKI_FELIS },
    { valeur: '+ de 90 %', texte: 'des puces trouvées sur les chiens et les chats sont des puces du chat (Ctenocephalides felis felis).', source: 'Wikipédia, Cat flea', href: WIKI_CATFLEA },
    { valeur: '4 semaines', texte: 'Au-delà, si des puces adultes sont encore vues, un nouveau traitement du logement ou des animaux peut être nécessaire.', source: 'Université du Kentucky, ENTFACT-602', href: UKY },
    { valeur: '18 cm', texte: 'Hauteur de saut d’une puce (33 cm en longueur) : d’où les piqûres concentrées sur les chevilles.', source: 'Wikipédia, Flea', href: WIKI_FLEA },
  ],
}

export const SOURCES_PUCES: BlocSources = {
  items: [
    { org: 'Université du Kentucky, département d’entomologie', titre: 'ENTFACT-602 : Flea Control and Prevention', href: UKY, date: 'consulté le 18/12/2026' },
    { org: 'Université de Californie, UC IPM', titre: 'Pest Notes : Fleas', href: UCIPM, date: 'consulté le 18/12/2026' },
    { org: 'National Pesticide Information Center (NPIC, université d’État de l’Oregon)', titre: 'Fleas', href: NPIC, date: 'consulté le 18/12/2026' },
    { org: 'Service-public.gouv.fr', titre: 'Logement à louer décent', href: SP_DECENT, date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Ctenocephalides felis (puce du chat)', href: WIKI_FELIS },
    { org: 'Wikipédia', titre: 'Ctenocephalides canis (puce du chien)', href: WIKI_CANIS },
    { org: 'Wikipédia', titre: 'Pulex irritans (puce de l’homme)', href: WIKI_PULEX },
    { org: 'Wikipédia', titre: 'Dipylidium caninum (ténia du chien et du chat)', href: WIKI_DIPY },
    { org: 'Wikipédia', titre: 'Siphonaptera (les puces)', href: WIKI_SIPHO },
    { org: 'Wikipédia (en anglais)', titre: 'Flea', href: WIKI_FLEA },
    { org: 'Wikipédia (en anglais)', titre: 'Cat flea', href: WIKI_CATFLEA },
  ],
}
