// Puces à Arcueil : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/arcueil.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94003', 'Arcueil')
const WIKI = wiki('Arcueil', 'Bièvre canalisée puis couverte, six quartiers, logement social, cité-jardin de 1921, monuments, desserte')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillon de la cité-jardin de l’Aqueduc, logement de la Vache-Noire, maison de maître du vieux bourg, studio près de la gare Laplace : à Arcueil, les puces descendent rarement du ciel. Elles suivent un chat, un locataire parti, une souris de cave. Nous retrouvons ce fil, puis le traitement s’attaque au sol et aux tissus de chaque pièce concernée.',
  societe: {
    titre: 'Société de désinsectisation à Arcueil (94110) : sous les arches, des puces qui vivent au ras du plancher',
    paras: [
      'On croit chasser les puces en baignant le chien. C’est oublier l’arithmétique de l’infestation : une puce sur vingt seulement (**5 %**) vit sur la bête, et les dix-neuf autres (**95 %**) se développent dans l’habitat, en œufs, en larves ou en cocons, au creux d’un tapis, d’une latte disjointe, d’un coussin. Notre **société de désinsectisation** s’intéresse d’abord à ce peuple invisible lorsqu’elle intervient à Arcueil.',
      'Accrochée aux versants de la **Bièvre**, entre le plateau de Longboyau et celui de Montrouge, avec l’A6 pour limite à l’est et l’ancienne nationale 20 à l’ouest, la commune compte **22 200 habitants** pour **2,33 km²** (Insee). Son bâti mêle, dit Wikipédia, brique, maisons de maître et immeubles de béton, neuf et ancien côte à côte, avec environ **38 %** du parc locatif en HLM. Un appartement de cité, une maison du centre historique et un pavillon de la cité-jardin n’offrent pas aux puces les mêmes refuges, et ne réclament pas le même traitement.',
      'Nos techniciens titulaires du **Certibiocide** arrivent de **Saint-Maurice**, sept jours sur sept, en journée comme le soir. Quand l’enquête désigne un rongeur, nous coordonnons la lutte avec une [dératisation à Arcueil](/deratisation/arcueil) ou une intervention contre les [souris à Arcueil](/souris/arcueil). Des boutons alignés au réveil plutôt qu’aux chevilles ? Jetez un œil à notre page [punaises de lit à Arcueil](/punaises-de-lit/arcueil).',
    ],
  },
  chiffres: [
    { valeur: '9 509 hab/km²', texte: 'à Arcueil, où 22 200 personnes se partagent 2,33 km² : une densité qui rapproche les foyers, les animaux de compagnie et, par ricochet, leurs passagers clandestins.', source: GEO },
    { valeur: '38 %', texte: 'du parc locatif arcueillais relève du logement social, d’après Wikipédia, dans des cités de sept étages au plus. Caves et locaux partagés y font de la source d’une infestation une affaire collective.', source: WIKI },
    { valeur: '+ de 90 %', texte: 'des spécimens prélevés sur chiens et chats sont des puces du chat. Labrador ou siamois, l’ennemi porte le même nom.', source: WIKI_CATFLEA },
    { valeur: '12 mois', texte: 'de patience possible pour une nymphe achevée dans sa coque, à condition qu’il fasse frais, selon les entomologistes californiens : les volets clos de juillet à septembre ne vident pas une maison.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Arcueil : du vieux bourg aux jardins clos, cinq décors et leurs pièges',
    intro: 'Officiellement, six quartiers à conseil se partagent la ville, du plateau Kergomard à Laplace en passant par Jean-Macé et la Cité-jardins, mais, à en croire Wikipédia, c’est aux cités HLM que les Arcueillais se fient pour indiquer une adresse. Pour la puce, seuls comptent l’animal qui la nourrit et l’abri où elle grandit. Voici cinq décors arcueillais vus sous cet angle.',
    zones: [
      {
        nom: 'Patrimoine ancien : Saint-Denys, maison des Gardes, maison à colonnes',
        texte: '**Église Saint-Denys**, classée en 1908, **maison des Gardes**, qui abrite le conservatoire, vieux murs de la maison dite « à colonnes » : ce patrimoine voisine avec des maisons anciennes et, dans le centre historique, des commerces de proximité. Murs de pierre, caves anciennes, escaliers et planchers de bois : les larves y trouvent des fentes à foison ; surtout, les sous-sols peuvent accueillir rongeurs et chats errants. Avant de traiter un rez-de-chaussée piqué sans animal, nous jetons un œil à la cave.',
        photo: photoVille('arcueil', 'maison-a-la-colonne.jpg', 'Hauts murs de pierre anciens envahis de végétation au pied d’un escalier, vestiges de la maison à la colonne à Arcueil', 'Les vieux murs de la **maison à colonnes** : dans le centre ancien, caves et recoins de pierre peuvent abriter les animaux qui apportent des puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Colonne_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg'),
      },
      {
        nom: 'Pavillons de meulière autour de la rue Maxime-Bacquet',
        texte: 'Sortie de terre au début des années 1920 (**1921-1923**) pour l’office public d’habitations à bon marché du département, la **cité-jardin de l’Aqueduc** alignait **228 logements**, regroupés par petits blocs de deux à six maisons, autour d’une coopérative, d’une école et d’un stade ; il en reste **43 pavillons d’origine**. Toits de tuiles, murs de meulière, petits jardins : ici, le chat sort, rentre, se couche sur le canapé. Ce va-et-vient suffit à importer des puces depuis un coin de haie ou un abri à outils, d’autant que les jardinets mitoyens partagent les mêmes visiteurs à quatre pattes.',
        photo: photoVille('arcueil', 'maisons-rue-maxime-bacquet.jpg', 'Pavillons à toits de tuiles et murs de meulière rue Maxime-Bacquet, dans la cité-jardin d’Arcueil', 'Des pavillons de la **cité-jardin**, rue Maxime-Bacquet : un chat qui passe de jardin en jardin rapporte les puces jusqu’au salon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Maxime_Bacquet_-_Arcueil_(FR94)_-_2026-10-18_-_1.jpg'),
      },
      {
        nom: 'Grands arbres et grotte ancienne : le parc Paul-Vaillant-Couturier',
        texte: 'Là où s’étendait jadis la propriété des Guise, ce jardin public, le **parc Paul-Vaillant-Couturier**, cache un **nymphée** ancien, grotte fermée par une grille entre deux escaliers. Pelouses et grands arbres en font une respiration pour les promeneurs. Les étendues gazonnées en plein soleil gênent les jeunes puces, qui s’y dessèchent ; les sous-bois humides et les massifs touffus leur réussissent mieux. Un chien qui fouine dans les feuilles mortes revient plus chargé qu’un chien resté sur l’allée.',
        photo: photoVille('arcueil', 'parc-pvc-2.jpg', 'Arbres d’automne au parc Paul-Vaillant-Couturier à Arcueil', 'Feuillage d’automne au **parc Paul-Vaillant-Couturier** : sous les arbres, l’ombre humide convient mieux aux jeunes puces que la pelouse ensoleillée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Paul_Vaillant_Couturier_-_Arcueil_(FR94)_-_2026-10-18_-_3.jpg'),
      },
      {
        nom: 'Le sentier des Vaudenaires, entre lierre et grillages',
        texte: 'Des passages étroits subsistent, comme le **sentier des Vaudenaires**, où l’on chemine entre de hautes haies de lierre, des grillages et des arbres. Ce genre de ruelle végétale, ombragée et fraîche, forme un couloir rêvé pour les chats du voisinage et la petite faune. Or, d’après le NPIC (Oregon), un rongeur ou un petit animal sauvage de passage peut tout à fait semer des puces chez l’habitant. Pour les maisons qui bordent ces chemins, le portillon du jardin peut devenir la porte d’entrée des puces.',
        photo: photoVille('arcueil', 'sentier-des-vaudenaires.jpg', 'Chemin entre de hautes haies de lierre, grillages et arbres au sentier des Vaudenaires à Arcueil', 'Le **sentier des Vaudenaires** : entre lierre et grillages, un passage ombragé où chats et petite faune croisent les jardins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Vaudenaires_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg'),
      },
      {
        nom: 'Le cimetière communal et ses allées arborées',
        texte: 'Allée montante, arbres taillés en boule, marquise à l’entrée : le **cimetière communal** est un lieu de recueillement où l’on vient en principe sans animal. Faut-il y redouter les puces ? Non, pour un visiteur : la puce vit sur un hôte, et ses œufs tombent là où il dort, pas sur un banc ou une sépulture. Les massifs ombragés peuvent accueillir des chats ou une petite faune de passage, mais cela n’expose guère le promeneur. Des piqûres apparues après une visite trouvent en général leur explication à la maison.',
        photo: photoVille('arcueil', 'cimetiere-allees.jpg', 'Allée montante bordée d’arbres taillés en boule et de tombes, avec marquise à l’entrée du cimetière communal d’Arcueil', 'L’allée du **cimetière communal** : un lieu sans hôte permanent, donc peu propice aux puces, qui restent là où un animal se couche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_-_Arcueil_(FR94)_-_2026-10-18_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Arcueil : quatre photos pour ne pas confondre',
    intro: 'Rapide, minuscule, la puce se laisse rarement observer avant d’avoir piqué. Mettez votre trouvaille en regard de ces quatre images. Encore incertain ? Une photo par WhatsApp, et notre technicien vous dit gratuitement ce qu’il en pense.',
    items: [
      {
        nom: 'L’adulte, un sauteur brun de 1 à 3 mm',
        texte: 'Brun sombre, sans ailes, le corps compressé comme une lame pour glisser entre les poils, il tient sur une tête d’épingle. Ses pattes postérieures le propulsent à près de deux décimètres de hauteur (**18 cm**) et à un tiers de mètre en longueur (**33 cm**). Les adultes ne constituent que **5 %** d’une population : en voir trois ou quatre signifie que des dizaines d’autres se préparent au sol.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat**, insecte que l’on prélève aussi bien sur les chiens que sur les chats d’Arcueil.' },
      },
      {
        nom: 'La larve, ver laiteux des recoins',
        texte: 'Longue de quelques millimètres, crème, sans pattes, elle fuit le pelage et vit dans la trame d’une moquette, sous une commode ou dans la rainure d’un parquet. Un tiers environ de la colonie (**35 %**) se trouve à ce stade. Votre appareil avale l’essentiel des œufs (environ **90 %** sur une moquette), mais les larves s’accrochent : **15 à 27 %** seulement partent dans le sac. Voilà pourquoi un produit au sol s’impose.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une maison arcueillaise, elle colonise les fibres et les jointures, jamais le dos de l’animal.' },
      },
      {
        nom: 'Le cocon, refuge des nymphes',
        texte: 'Une fois sa croissance achevée, la larve se file une enveloppe qui se confond avec les moutons de poussière, au pied d’une plinthe ou sous un sommier. Ce stade est le plus coriace : la puce formée peut y patienter des mois au frais. Résultat, pendant une quinzaine de jours après notre passage, de nouveaux adultes sortent encore de ces coques constituées avant le traitement.',
        photo: { ...PH_COCONS, legende: 'Nymphes en cocon au bas d’un mur : un appartement arcueillais vide peut les garder en sommeil jusqu’au prochain bail.' },
      },
      {
        nom: 'La piqûre, trace basse et groupée',
        texte: 'Trois, quatre, cinq boutons serrés, qui démangent, sur la cheville, le pied ou le mollet : la puce attaque depuis le sol, à portée de saut. Le moustique et la punaise de lit ont d’autres habitudes ([trois piqûres, trois coupables](/blog/piqures-punaise-puce-ou-moustique-difference)). Une lésion qui gonfle, chauffe ou s’infecte se montre au pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** serrées sur le bas de la jambe : le signe le plus parlant pour un Arcueillais qui se gratte.' },
      },
    ],
  },
  local: {
    titre: 'Arcueil, terre de puces discrètes : cités HLM, Bièvre enterrée, maisons et congés',
    paras: [
      'Les cités HLM, dont Wikipédia dit qu’elles servent davantage de repères que les quartiers eux-mêmes (Chaperon-Vert, Vache-Noire, résidence de l’Église, Irlandais, Cherchefeuille et bien d’autres), partagent caves, locaux et cages d’escalier. Quand des piqûres touchent plusieurs logements bas sans animal, la piste du sous-sol s’impose : un rongeur, un chat sans maître abrité près d’un vide-ordures. Le traitement d’un seul appartement ne tient alors que si le bailleur traite la source.',
      'Mise en canal dès 1913, la **Bièvre** a disparu sous la dalle quarante ans plus tard sur son cours aval, et circule toujours sous une large part du territoire ; la rue de la Convention a même été percée sur son lit. Réseaux et vides souterrains offrent des abris aux rongeurs. Un chat d’intérieur qui se gratte, dans un rez-de-chaussée du fond de vallée, peut donc devoir ses puces à une souris passée par une gaine. Ces origines surprenantes sont recensées dans [puces sans chat ni chien : les vraies causes](/blog/puces-maison-sans-animal).',
      'Le logement repris est l’autre grand classique. Un appartement repeint, aspiré, rendu propre, mais où vivait un chat : les cocons n’ont pas bougé. Les entomologistes du Kentucky l’ont constaté : faute d’occupant, les adultes peuvent rester cloîtrés, puis jaillir dès que quelqu’un s’installe, et le nouveau locataire paie l’addition de ses chevilles. Photos datées, état des lieux, courrier au bailleur : ce sont vos meilleures armes ([logement vide, retour de vacances : puces en embuscade](/blog/puces-retour-de-vacances-logement-vide)).',
      'Côté calendrier, il faut à la puce de **12 à 174 jours** pour passer de l’œuf à l’adulte, au gré de la température et de l’hygrométrie. Dehors, les puces profitent des beaux jours, quand chiens et chats vivent au jardin, dans la cité-jardin comme sur le plateau Kergomard. Dedans, les radiateurs entretiennent un climat favorable toute l’année : une infestation installée en octobre progresse pendant l’hiver, sans attendre le printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Arcueil (94110) : comment nous procédons',
    etapes: [
      { t: 'Un échange pour cerner l’origine', x: 'Animal au foyer ? Emménagement récent ? Séjour prolongé hors de chez vous ? Achat d’un canapé d’occasion ? Ces réponses décident de la suite. Une photo de la puce ou de vos piqûres nous permet de confirmer le diagnostic et d’annoncer un prix : à partir de **120 € TTC** en appartement, montant étudié au cas par cas pour une maison ou un local d’activité ([prix des traitements anti-puces](/tarifs/puces)).' },
      { t: 'Une inspection qui part du couchage', x: 'Le panier, le coussin ou le coin de lit où dort l’animal donne le point de départ. Le technicien suit ensuite ses habitudes : canapé, tapis, fentes de parquet, bas des plinthes, dessous des sommiers. Dans un pavillon de la cité-jardin, il descend au sous-sol et regarde les combles ; en cité, il note toute crotte de souris repérée vers les sous-sols.' },
      { t: 'Un traitement complet des sols et des tissus', x: 'Un **insecticide professionnel** renforcé par un **régulateur de croissance**, substance qui interdit aux œufs et aux larves de devenir adultes, couvre tous les revêtements et les fauteuils ; la **vapeur sèche** s’occupe ensuite des assises, des coussins et de la corbeille. Le soin de l’animal reste l’affaire du vétérinaire : nous fixons notre venue en fonction de son rendez-vous.' },
      { t: 'Un suivi dans la durée', x: 'Pendant deux semaines, les coques se vident peu à peu. Passez l’aspirateur chaque matin, ou un matin sur deux à défaut, sans inonder les sols, et videz le sac à l’extérieur. Une présence qui dure au-delà de **4 semaines** peut appeler un nouveau traitement : notre **garantie 1 an** prévoit alors un retour, **si besoin**. Un document signé vous est laissé, à remettre au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Arcueil (94110) : cinq situations que la ville réserve',
    cas: [
      { t: 'Piqué dans le studio loué près de Laplace', x: 'Les cartons à peine posés, les chevilles s’enflamment. Aucun animal dans vos affaires, mais le locataire précédent avait un chat. Nous traitons l’appartement, rédigeons une attestation, et vous la transmettez au propriétaire, qui devait vous remettre un logement exempt de parasites.' },
      { t: 'Le chien du pavillon de la cité-jardin', x: 'Protégé par son antiparasitaire, il rentre malgré tout du jardin avec des puces : sous l’abri ou au pied de la haie mitoyenne, les chats des pavillons voisins ont semé des œufs. Traitement de la maison, conseils pour ouvrir ces recoins à la lumière, et coordination avec le vétérinaire pour renforcer la protection.' },
      { t: 'Le rez-de-chaussée sans animal dans une cité', x: 'Puces au premier niveau, voisins du dessus épargnés : la cave est suspecte. Nous traitons votre logement, consignons les indices pour le bailleur et proposons, si les traces le confirment, un passage contre les [souris à Arcueil](/souris/arcueil) dans les parties communes.' },
      { t: 'La maison ancienne du centre rouverte après l’été', x: 'Volets fermés six semaines, retour un dimanche soir, piqûres au salon le lundi matin. Les nymphes formées attendaient du mouvement. Nous traitons chaque pièce où vivait le chat avant le départ, parquets et escalier compris.' },
      { t: 'Le chat d’appartement qui ne sort jamais', x: 'Il se gratte quand même. Un meuble chiné, un rongeur dans les gaines ou un ancien occupant peuvent l’expliquer. Le chat passe chez le vétérinaire, l’appartement reçoit notre traitement la même semaine, griffoir et dessous de lit inclus, sinon la recontamination recommence.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Arcueil : quand est-ce au bailleur, au locataire ou à la copropriété de payer ?',
    paras: [
      'La loi de 1989 sur les baux d’habitation (article 6) oblige le propriétaire à louer un logement que n’infeste aucun nuisible ni parasite ; pour service-public.fr, un logement décent ne doit pas abriter d’animaux nuisibles. Des puces qui vous accueillent dès la première semaine relèvent donc en principe du **bailleur**. Dites-le-lui vite, par écrit, photos datées à la clé.',
      'Si c’est votre chat ou votre chien qui a importé les puces après votre arrivée, le traitement vous revient en général. Le raisonnement s’inverse quand la cause dépasse votre porte : rongeurs installés dans les caves, chats réfugiés dans un local commun. Le **syndic** ou le **bailleur** fait alors désinsectiser les parties communes, une dépense que la réglementation classe dans les **charges récupérables**.',
      'Dans une ville où les cités HLM pèsent lourd, le signalement au bailleur social se double utilement d’un mot aux voisins de palier : chacun traite son logement, et la source commune est réglée en une fois. Notre attestation détaille les pièces concernées et l’origine soupçonnée ([charges, bail, copropriété : qui finance la lutte contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Appartement à Arcueil : combien pour en finir avec les puces ?', a: 'La base est de **120 € TTC** pour un appartement, chiffrée gratuitement avant notre venue. Une maison, une infestation installée depuis longtemps ou un local professionnel donnent lieu à un devis précis ([tarifs puces](/tarifs/puces)).' },
    { q: 'Une urgence puces à Arcueil un samedi soir : pouvez-vous venir ?', a: 'C’est possible : nous travaillons 7j/7, y compris en soirée et le samedi ou le dimanche, depuis Saint-Maurice. Mentionnez dès l’appel un nourrisson piqué ou une entrée dans les lieux prévue sous peu, nous organisons le créneau en conséquence.' },
    { q: 'J’habite la cité-jardin de l’Aqueduc : les chats des pavillons voisins peuvent-ils m’apporter des puces ?', a: 'Sans aucun doute. Le voisin à moustaches qui somnole sous votre abri y laisse tomber des œufs ; quelques semaines plus tard, votre animal rentre avec des adultes. Dégagez les coins d’ombre humides et faites soigner votre compagnon au moment de notre passage.' },
    { q: 'Locataire en cité HLM à Arcueil, piqué sans posséder d’animal : quelle démarche ?', a: 'Un courrier au bailleur, illustré de clichés, en précisant si les voisins du rez-de-chaussée sont touchés. Rongeurs et chats errants des caves peuvent apporter des puces (NPIC) : c’est à lui de faire rechercher la source et traiter les parties communes. Votre logement se traite à part.' },
    { q: 'Ma maison ancienne du centre historique a des caves : faut-il les inspecter ?', a: 'Oui, surtout si vous êtes piqué sans animal. Une cave ancienne peut abriter des rongeurs, porteurs possibles de puces. Notre technicien y descend pendant l’inspection et, si des souris sont confirmées, nous vous orientons vers une [dératisation à Arcueil](/deratisation/arcueil).' },
    { q: 'Je viens d’emménager près de la gare Laplace et je suis piqué aux chevilles : pourquoi ?', a: 'Votre prédécesseur avait-il un chat ? Si vous n’en avez pas, c’est la piste majeure : un appartement vide peut garder ses puces au cocon jusqu’au premier occupant, observe l’université du Kentucky. Datez vos photos, puis signalez la situation au bailleur.' },
    { q: 'Mon chien se promène au parc Paul-Vaillant-Couturier : risque-t-il des puces ?', a: 'Sur le gazon en plein soleil, peu de danger : la lumière tue les jeunes puces par dessèchement. Les sous-bois humides et les rencontres canines sont plus problématiques. Un antiparasitaire renouvelé selon la prescription du vétérinaire reste la protection de base.' },
    { q: 'La Bièvre couverte sous Arcueil a-t-elle un lien avec les puces ?', a: 'La rivière, non : sans hôte vivant, aucune puce ne prospère. Mais les ouvrages souterrains et les caves du fond de vallée peuvent héberger des rongeurs, qui transportent parfois des puces. Le lien, s’il existe, passe par eux.' },
    { q: 'J’ai une maison au bord d’un sentier, comme celui des Vaudenaires : comment limiter les puces ?', a: 'Taillez les haies côté jardin, dégagez le dessous des abris et ne laissez pas traîner de coussins dehors : la lumière et la sécheresse gênent les jeunes puces. Gardez votre animal protégé par le vétérinaire, puisque chats du voisinage et petite faune empruntent ces passages.' },
    { q: 'Notre logement d’Arcueil est resté fermé pendant les vacances : pourquoi des puces au retour ?', a: 'Une nymphe achevée tient jusqu’à **12 mois** dans sa coque par temps frais, selon l’université de Californie, et attend votre retour pour en sortir. Aspirez toutes les pièces le premier soir, sortez le sac, et appelez-nous si les piqûres persistent ([tout savoir sur les puces](/blog/puces-tout-savoir)).' },
    { q: 'Dans une résidence de la Vache-Noire, les puces peuvent-elles passer d’un logement à l’autre ?', a: 'Elles voyagent avec leurs hôtes : un chat errant dans l’escalier, des souris dans une cave commune suffisent à relier plusieurs appartements. Prévenez le gestionnaire et les voisins concernés, afin que caves et appartements soient assainis dans le même mouvement.' },
    { q: 'Faut-il traiter l’animal et la maison en même temps ?', a: 'Oui, à un ou deux jours d’écart au maximum. L’animal soigné seul se recontamine au sol ; la maison traitée seule récupère des puces vivantes sur le pelage. Le vétérinaire choisit le produit adapté à votre compagnon.' },
    { q: 'Combien de temps sortir après votre passage, avec un enfant ou un chat ?', a: 'Le temps que les surfaces sèchent, selon le produit employé : le technicien vous indique l’heure de retour. Sortez l’animal, couvrez l’aquarium en arrêtant sa pompe et ne laissez pas un tout-petit ramper au sol avant séchage complet.' },
    { q: 'Pourquoi des puces réapparaissent-elles quelques jours après le traitement ?', a: 'Parce que des adultes sortent encore de leurs cocons pendant environ deux semaines quand un régulateur de croissance a été appliqué (université de Californie). C’est normal : continuez d’aspirer et contactez-nous si elles sont toujours là après quatre semaines.' },
    { q: 'Les puces transmettent-elles des maladies ou des vers ?', a: 'Elles peuvent transmettre le ténia **Dipylidium caninum** à l’animal qui en avale une, et plus rarement à un enfant. Le vétérinaire ou le médecin confirme et traite ; supprimer les puces du logement interrompt le cycle.' },
    { q: 'Puis-je utiliser un fumigène acheté en grande surface ?', a: 'Les spécialistes du Kentucky le déconseillent face à cet insecte. Larves et nymphes se terrent dans les fibres et les fentes : un produit posé à la main au bas des murs et sur les tissus les atteint mieux qu’un nuage.' },
    { q: 'Des piqûres sur les chevilles signent-elles toujours des puces ?', a: 'Indice sérieux (le bond d’une puce plafonne vers 18 cm), mais pas certitude. Capturez l’insecte avec un ruban adhésif et envoyez-nous une photo : l’identification est gratuite, et votre **exterminateur** adapte le traitement ([identifier un nuisible](/identifier-nuisible)).' },
    { q: 'Le lavage à 60 °C suffit-il pour le couchage de l’animal ?', a: 'Pour tout ce qui passe en machine, oui : panier déhoussable, plaids, draps. Les éléments non lavables (gros coussin, fauteuil) reçoivent la vapeur sèche pendant notre visite. Lavez de nouveau le couchage quelques jours après le traitement.' },
    { q: 'Et autour d’Arcueil, couvrez-vous aussi les villes limitrophes ?', a: 'Bien sûr : [Gentilly](/puces/gentilly), [Cachan](/puces/cachan), [Villejuif](/puces/villejuif) et [Montrouge](/puces/montrouge) touchent Arcueil, et nous rayonnons sur tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que dois-je photographier pour recevoir un devis ?', a: 'L’insecte capturé, les boutons, le panier, un plan large du sol. Glissez la superficie et le nom de votre cité ou de votre rue dans un message WhatsApp, ou téléphonez au **07 68 07 72 19** : estimation offerte.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Arcueil (94110) : l’essentiel en sept lignes',
      points: [
        '**Prix plancher** : 120 € TTC l’appartement ; maison, bureaux ou commerce sur étude ([nos prix](/tarifs/puces)).',
        '**Le gros de l’effectif au sol** : œufs, larves et cocons cumulent 95 % des puces d’un foyer.',
        '**Pistes explorées** : animal, ancien locataire, logement resté fermé, souris de cave, chats des jardins.',
        '**Pulvérisation** avec régulateur de croissance, suivie de vapeur sèche sur assises et corbeille.',
        '**Vétérinaire** en parallèle : nous traitons l’habitat, il soigne l’animal.',
        '**Quinze jours** d’aspiration soutenue, puis retour sous garantie annuelle si nécessaire.',
        '**Urgence** : du lundi au dimanche, soirée comprise, depuis Saint-Maurice ; voiture sans inscription à la demande.',
      ],
    },
    barometre: 'Dimensions, bond, ponte, mois de patience au cocon : chaque chiffre avancé sur cette page renvoie à une publication accessible à tous, listée en fin de page. Pour aller plus loin : [les puces, tout savoir](/blog/puces-tout-savoir), ou notre [désinsectisation anti-puces en région parisienne](/services/puces).',
    interventionNote: 'Comprendre pourquoi le régulateur de croissance vise les stades jeunes : c’est l’objet de [le cycle de vie de la puce](/blog/cycle-de-vie-puce). Et pour savoir si c’est bien une puce, le petit test [identifier un nuisible](/identifier-nuisible) vous aiguille.',
    methodes: {
      titre: 'Les outils de l’élimination des puces à Arcueil : produit, vapeur, aspirateur',
      intro: 'Chaque stade se terre dans un recoin différent et résiste à sa façon. Nous croisons donc les techniques, et vous dites à quoi sert chacune.',
      items: [
        { t: 'Adulticide et régulateur de croissance', x: 'Le technicien Certibiocide l’étend sur sols, plinthes et tissus d’ameublement : il tue les adultes et condamne la relève à ne jamais mûrir. Sans lui, impossible d’atteindre la colonie cachée.' },
        { t: 'Vapeur à basse humidité', x: 'Très chaude, presque sèche, elle passe sur les coussins, le canapé et le panier, là où l’on préfère éviter le produit.' },
        { t: 'Aspiration répétée', x: 'Neuf œufs sur dix partent dans le sac, contre 15 à 27 % seulement des larves. Elle épaule le traitement sans jamais s’y substituer.' },
        { t: 'Machine à 60 °C', x: 'Panier déhoussable, plaids, housses et draps y passent la veille ; le reste attend la vapeur.' },
        { t: 'Fumigène : non merci', x: 'Ce brouillard d’insecticide figure parmi les solutions que les entomologistes du Kentucky écartent contre les puces ; un dépôt ciblé fait le travail.' },
      ],
    },
    pourquoi: {
      titre: 'Puces à Arcueil : pourquoi notre société de désinsectisation, en six arguments',
      items: [
        { t: 'Le prix sur la table', x: 'Base de 120 € TTC en appartement, chiffrage offert sur photo dans les autres cas, toujours avant le rendez-vous.' },
        { t: 'L’origine ensuite', x: 'Chat, ancien bail, absence prolongée, rongeurs, meuble de brocante : nous refusons de traiter à l’aveugle.' },
        { t: 'Toutes les pièces', x: 'Chaque sol parcouru par l’animal, chaque tissu, chaque corbeille, au-delà de la chambre où l’on se fait piquer.' },
        { t: 'La certification', x: 'Des techniciens Certibiocide, des produits professionnels autorisés et des consignes de sécurité expliquées à toute la famille.' },
        { t: 'La réserve', x: 'Une voiture sans inscription si vous le souhaitez : personne dans la rue n’a besoin de savoir.' },
        { t: 'Le suivi', x: 'Garantie d’un an, nouvelle visite si nécessaire, attestation pour bailleur ou syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer sa maison ou son appartement d’Arcueil avant notre visite contre les puces',
      faire: [
        'Aspirer sols, plinthes, canapé et dessous de lits, puis déposer le **sac noué** dans le conteneur extérieur.',
        'Mettre à **60 °C** le couchage, les plaids, les housses et les draps.',
        'Caler la visite chez le **vétérinaire** sur la date de notre passage.',
        'Dégager les **sols** de tout ce qui y traîne : jouets, cartons, chaussures.',
        'Garder sous la main un **cliché** de l’insecte ou des boutons pour le chiffrage.',
      ],
      eviter: [
        'Les **bombes** et diffuseurs du rayon droguerie.',
        'Une **serpillière** bien mouillée juste avant notre venue.',
        'Le **transfert** de la corbeille dans une autre pièce.',
        'Un animal **non soigné** en comptant sur le logement traité.',
        'Des textiles infestés **relégués au sous-sol** ou au garage.',
      ],
      note: 'Piqué sans animal ? Lisez d’abord [d’où viennent les puces quand on n’a pas d’animal](/blog/puces-maison-sans-animal), puis envoyez-nous une photo.',
    },
    tarifsIntro: 'Combien pour un traitement anti-puces à Arcueil ? Tout dépend des mètres carrés, des pièces que l’animal occupe et des revêtements. Nous l’estimons sur photo ou au bout du fil, sans vous faire déplacer quiconque.',
    garantie: {
      titre: 'Des puces malgré notre passage à Arcueil ? Ce que prévoit la garantie',
      paras: [
        'Quelques puces dans les jours qui suivent ne signifient pas un échec : des nymphes formées avant notre visite achèvent leur sortie pendant deux semaines environ, et le guide du Kentucky prévient que des retardataires traînent parfois plusieurs semaines. Poursuivez l’aspiration.',
        'Passé un mois (**4 semaines**), une activité persistante justifie une nouvelle application. Pendant **un an**, nous revenons, recherchons ce qui entretient l’infestation (animal non protégé, rongeur, chat errant, pièce oubliée) et repassons si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs sociaux, syndics et propriétaires d’Arcueil : les puces à l’échelle d’une cité',
      intro: 'Avec un parc locatif social conséquent, une même cave infestée peut toucher plusieurs cages d’escalier. Compte rendu et attestation à chaque visite.',
      items: [
        { t: 'Organismes HLM et syndics', x: 'Visite des sous-sols et des cours d’immeuble, débusquage des rongeurs ou des chats sédentarisés, traitement des communs comme des appartements piqués, en tandem avec la dératisation.' },
        { t: 'Foyers de jeunes et résidences étudiantes', x: 'Une chambre assainie au départ d’un résident, fiche individuelle à l’appui.' },
        { t: 'Particuliers qui louent et agences', x: 'Appartement libre remis en état avant la signature du bail suivant, attestation pour le dossier.' },
        { t: 'Activités liées aux animaux', x: 'Toilettage, pension, refuge : passages réguliers sur les sols et les textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Une fois le traitement fait à Arcueil : tenir les puces à distance',
      items: [
        { t: 'Antiparasitaire en continu', x: 'Prescrit par le vétérinaire, sans interruption : c’est la première barrière pour l’animal et pour la maison.' },
        { t: 'Aspirateur régulier', x: 'Sols, plinthes et canapé débarrassés de leurs œufs avant qu’ils n’éclosent.' },
        { t: 'Couchage en machine', x: 'Panier et plaids repassent à 60 °C à intervalles réguliers.' },
        { t: 'Jardin éclairci', x: 'Dans la cité-jardin ou ailleurs, ouvrez à la lumière le dessous des abris et le pied des haies : les jeunes puces y meurent desséchées.' },
        { t: 'Caves sous surveillance', x: 'Une trace de rongeur au sous-sol mérite un signalement au gestionnaire, avant que des puces ne montent.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Arcueil (94110) : notre société de désinsectisation joignable 7j/7',
      paras: [
        'Nourrisson aux jambes constellées, emménagement repoussé, aïeul qui ne trouve plus le sommeil : nous traitons ces demandes comme une **urgence**, sans exclure soirées ni week-ends.',
        'Un cliché sur WhatsApp ou un coup de fil (**07 68 07 72 19**) suffit pour connaître tarif et date. L’**exterminateur de puces** se met en route depuis Saint-Maurice, matériel de pulvérisation et vapeur à bord, et traite la totalité du logement d’une traite.',
      ],
    },
    mairieNote: 'À Arcueil, des puces dues à des rongeurs ou à des chats errants dans une cave, une cour ou un local commun relèvent d’abord du bailleur ou du syndic. S’ils tardent et que la salubrité de l’immeuble se dégrade, les services municipaux chargés de l’hygiène peuvent être saisis.',
  },
}

export default fiche
