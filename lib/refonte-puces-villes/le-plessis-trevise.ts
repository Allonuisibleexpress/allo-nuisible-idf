// Puces au Plessis-Trévise : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-plessis-trevise.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94059', 'Le Plessis-Trévise')
const WIKI = wiki('Le Plessis-Trévise', 'lotissements depuis 1857, domaines, Bois Saint-Martin, logement, château de La Lande, marché et médiathèque')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Villa bâtie sur un ancien lotissement, appartement d’une résidence du centre, pavillon dont le jardin longe une haie touffue, maison proche du Bois Saint-Martin : au Plessis-Trévise, une infestation de puces commence par un chat, un chien, un rongeur ou un logement repris. Nous en cherchons la cause, puis nous traitons sols et textiles dans toutes les pièces touchées.',
  societe: {
    titre: 'Société de désinsectisation au Plessis-Trévise (94420) : la puce vit dans la maison, l’animal n’en porte qu’un vingtième',
    paras: [
      'Le réflexe est de regarder le chien ; il faudrait regarder le tapis. Des puces d’un foyer, l’animal n’en transporte qu’une sur vingt, soit **5 %**. Tout le reste, **95 %**, grandit dans l’habitation : œufs, larves et nymphes à l’abri d’un cocon. Corbeille, moquette, joints de parquet, assise du canapé : c’est là que notre **société de désinsectisation** concentre ses efforts au Plessis-Trévise.',
      'Devenue commune en 1899 et urbanisée surtout à partir des années 1950 (Wikipédia), la ville compte **21 112 habitants** pour **4,32 km²** (Insee). Son territoire est né du morcellement, à partir de 1857, de grands domaines boisés découpés en lotissements, et le **Bois Saint-Martin** déborde encore en partie sur la commune. Wikipédia y dénombre **67,7 %** d’appartements et **32 %** de maisons individuelles en 2018 : entre résidence à balcons et villa entourée de haies, l’animal ne vit pas au même endroit, et ses puces non plus.',
      'Depuis **Saint-Maurice**, nos techniciens **Certibiocide** rejoignent la commune du lundi au dimanche, soirées comprises. Quand un rongeur se trouve derrière les puces, nous programmons aussi une [dératisation au Plessis-Trévise](/deratisation/le-plessis-trevise) ou une intervention contre les [souris au Plessis-Trévise](/souris/le-plessis-trevise). Un doute entre puce et punaise ? La page [punaises de lit au Plessis-Trévise](/punaises-de-lit/le-plessis-trevise) présente l’autre suspect.',
    ],
  },
  chiffres: [
    { valeur: '4 888 hab/km²', texte: 'au Plessis-Trévise (21 112 habitants sur 4,32 km²) : une ville résidentielle, entre résidences du centre et pavillons des anciens lotissements, où chiens et chats partagent la vie des familles.', source: GEO },
    { valeur: '67,7 %', texte: 'des logements plesséens étaient des appartements en 2018, selon Wikipédia : des intérieurs chauffés toute l’année, où le cycle des puces ne connaît pas de trêve.', source: WIKI },
    { valeur: '1 000 à 2 000', texte: 'œufs : c’est la ponte d’une femelle de puce du chat sur toute son existence, soit à peu près 25 chaque jour. Trois ou quatre adultes ramenés du jardin suffisent à coloniser un salon.', source: WIKI_FELIS },
    { valeur: '2 semaines', texte: 'durant lesquelles des adultes continuent d’éclore après un traitement avec régulateur de croissance, d’après l’université de Californie : une étape normale, que l’aspiration quotidienne accompagne.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces au Plessis-Trévise : cinq secteurs, des haies de la Lande aux résidences du centre',
    intro: 'Le Plessis-Trévise s’est construit par couches : deux anciens domaines (Plessis-Saint-Antoine d’un côté, Plessis La Lande de l’autre) réunis en 1776, découpés en lotissements après 1857, puis densifiés à partir des années 1950. Chaque époque a laissé son type de logement, et chacun offre aux puces ses propres cachettes.',
    zones: [
      {
        nom: 'Autour de l’avenue Ardouin et de la place du marché',
        texte: 'Sur l’avenue Ardouin, la **place du marché** a pour vis-à-vis la **médiathèque**, inaugurée en 1999 (Wikipédia). Partout où circulent des denrées, rongeurs et chats errants peuvent venir chercher leur nourriture, et tous deux transportent des puces (NPIC). Pour un riverain sans animal, des piqûres au rez-de-chaussée orientent donc vers une cour, une réserve ou une cave visitée par ces animaux. Pour un commerce de bouche, la question des rongeurs se règle en premier : la [dératisation au Plessis-Trévise](/deratisation/le-plessis-trevise) coupe la source avant notre traitement anti-puces.',
        photo: photoVille('le-plessis-trevise', 'place-du-marche-avenue-ardouin.jpg', 'La place du marché, avenue Ardouin, au Plessis-Trévise', 'La **place du marché, avenue Ardouin** : là où circulent des denrées, rongeurs et chats errants peuvent apporter des puces jusqu’aux logements voisins.', 'Eunostos', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_du_march%C3%A9,_avenue_Ardouin,_Le_Plessis-Tr%C3%A9vise.jpg'),
      },
      {
        nom: 'Le Plessis La Lande et la grille du château',
        texte: 'Du **château de La Lande**, ravagé pendant la guerre de 1870 et abattu en 1943, il ne subsiste que la **grille d’entrée en fer forgé**, toujours visible avenue Jean-Claude-Delubac (Wikipédia). Le lotissement de ses terres a attiré au XIXe siècle une population parisienne en quête de verdure, qui a fait construire des villas spacieuses. Dans ces maisons anciennes, parquets, escaliers de bois et sous-sols offrent aux larves des recoins sombres ; au jardin, un chat du voisinage qui dort sous un perron laisse ses œufs à l’ombre, et le chien de la maison fait le reste.',
        photo: photoVille('le-plessis-trevise', 'grille-chateau-lande.jpg', 'La grille en fer forgé du château de la Lande entre deux maisons au Plessis-Trévise', 'La **grille du château de La Lande**, entre deux maisons : dans une demeure ancienne, larves et cocons de puces logent sous les lames du parquet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grille_Ch%C3%A2teau_Lande_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Les résidences du jardin Émile-Loubet',
        texte: 'Le **jardin Émile-Loubet** déroule ses allées pavées au pied d’une résidence à balcons. Avec **67,7 %** d’appartements (Wikipédia, 2018), Le Plessis-Trévise vit aussi en immeuble : caves, locaux communs, logements qui changent d’occupant. Dans un appartement, les cocons laissés par le chat d’un ancien locataire peuvent rester sous une moquette ; dans un logement vacant (**1,1 %** du parc en 2018), ils attendent les arrivants. Au rez-de-chaussée, une souris installée en cave suffit à expliquer des piqûres chez une famille sans animal.',
        photo: photoVille('le-plessis-trevise', 'jardin-emile-loubet.jpg', 'Allée pavée en courbe, massifs et résidence à balcons au jardin Émile-Loubet du Plessis-Trévise', 'Le **jardin Émile-Loubet** et sa résidence à balcons : en appartement, le chat d’un précédent occupant a pu semer des cocons qui guettent le nouveau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_%C3%89mile_Loubet_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Le Plessis-Saint-Antoine et sa ferme',
        texte: 'Avant de former une commune, le territoire réunissait deux domaines, dont le **Plessis-Saint-Antoine**. La **ferme Saint-Antoine**, avec ses bâtiments à toits de tuiles et son champ, en porte le nom. Une grange, une remise ou un hangar ouvert peut servir d’abri à des chats ou à des rongeurs, qui sèment des puces là où ils se couchent. Pour une maison proche d’espaces ouverts, la vigilance porte sur l’abri de jardin, le bûcher et le garage : nous les contrôlons au même titre que les chambres.',
        photo: photoVille('le-plessis-trevise', 'ferme-saint-antoine.jpg', 'Un champ vert et les bâtiments à toits de tuiles de la ferme Saint-Antoine au Plessis-Trévise', 'La **ferme Saint-Antoine**, son champ et ses toits de tuiles : dans un bâtiment ouvert où dorment chats ou rongeurs, des œufs de puces tombent au sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Saint_Antoine_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Haies, allées ombragées et Bois Saint-Martin',
        texte: 'Le mot « plessis » désignait autrefois une clôture de branchages entrecroisés autour d’un domaine (Wikipédia), et les haies restent très présentes dans le paysage, comme le long de la **promenade Maurice-Clément**, qui file tout droit entre deux rangées d’arbres. Une partie du **Bois Saint-Martin** s’étend par ailleurs sur la commune. Le soleil dessèche les jeunes puces, mais la base humide d’une haie ou un sous-bois leur convient (NPIC). Le chien qui fouine au pied des haies, ou croise un animal sauvage, peut ramener quelques adultes, qui pondront dans sa corbeille.',
        photo: photoVille('le-plessis-trevise', 'promenade-maurice-clement.jpg', 'Le chemin rectiligne de la promenade Maurice-Clément entre deux rangées d’arbres et de hautes haies au Plessis-Trévise', 'La **promenade Maurice-Clément**, entre arbres et hautes haies : à l’ombre et au frais, les jeunes puces tiennent mieux que sur une pelouse ensoleillée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Maurice_Cl%C3%A9ment_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces au Plessis-Trévise : adulte, larve, cocon, piqûre, comment les distinguer',
    intro: 'On remarque rarement la puce avant ses effets. Ces quatre images vous aident à mettre un nom sur ce que vous voyez ; pour un avis, photographiez votre trouvaille et envoyez-la sur WhatsApp, l’identification ne coûte rien.',
    items: [
      {
        nom: 'L’adulte, brun et minuscule (1 à 3 mm)',
        texte: 'Corps brun foncé, **comprimé sur les flancs** pour se faufiler dans les poils, aucune aile, mais une détente qui l’élève à **18 cm** et la porte à **33 cm** de distance. Sur les chiens et les chats, la **puce du chat** l’emporte nettement : plus de **90 %** des spécimens. Gardez en tête que les adultes forment à peine **5 %** de la colonie : ceux qui sautent sont l’exception visible.',
        photo: { ...PH_PUCE, legende: '**Puce du chat** au stade adulte : villa de la Lande ou appartement du centre, elle pique de la même façon.' },
      },
      {
        nom: 'La larve : sous les meubles et dans les fibres',
        texte: 'Petit ver blanc **sans pattes**, la larve ne touche jamais l’animal : elle se tient dans les fibres de la moquette, les fentes du parquet ou le fond du panier. Une colonie en compte environ **35 %**. Le hic : l’aspirateur, qui aspire environ **90 %** des œufs présents dans les fibres, ne retire que **15 à 27 %** des larves. Voilà pourquoi nous traitons le sol, en plus de vous demander d’aspirer.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une maison plesséenne, elle se cache dans la moquette d’une chambre ou sous le panier du chien.' },
      },
      {
        nom: 'Le cocon : un abri pour des mois',
        texte: 'Arrivée au bout de sa croissance, la larve se tisse un **cocon** difficile à repérer, qu’elle loge dans un angle, au ras d’une plinthe ou sous une commode. Si la pièce reste fraîche, l’adulte déjà constitué peut y attendre une année entière (**12 mois**). Pendant à peu près **deux semaines** après notre passage, des adultes continuent d’en émerger : ce ne sont pas de nouvelles puces, mais des cocons d’avant notre passage qui s’ouvrent.',
        photo: { ...PH_COCONS, legende: 'Au ras d’une plinthe, des **cocons de puces** : dans un pavillon resté fermé pendant les congés, ils guettent le retour des habitants.' },
      },
      {
        nom: 'La piqûre : des boutons aux chevilles',
        texte: 'Rouges, groupés, très irritants, les boutons se concentrent sur les pieds, les chevilles et le bas des mollets, à portée de saut depuis le sol. Avant de conclure, mettez-les en parallèle avec celles des punaises de lit et des moustiques grâce à notre article [reconnaître une piqûre de puce, de punaise ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference). Une lésion qui s’infecte mérite d’être montrée à un pharmacien, voire à un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe : au Plessis-Trévise comme ailleurs, elles visent d’abord les jambes.' },
      },
    ],
  },
  local: {
    titre: 'Le Plessis-Trévise côté quotidien : villas, résidences, jardins et congés',
    paras: [
      'Dans une maison avec jardin, la puce arrive de dehors. Le chien ou le chat circule entre la pelouse, la haie et le salon, et croise en chemin les chats du voisinage ou un animal sauvage. Les surfaces en plein soleil comptent peu, la lumière directe desséchant les jeunes puces ; la population s’entretient dans les coins humides et sombres (dessous de perron, abri de jardin, haie épaisse). Dégager ces recoins et maintenir l’antiparasitaire de l’animal sans interruption limite les retours.',
      'En résidence, le scénario change. Sur l’ensemble du parc, Wikipédia relève **1,1 %** de logements vacants en 2018 : peu, mais un appartement rendu par un occupant propriétaire d’un chat conserve parfois des cocons dans ses sols. Tant que personne n’y vit, les adultes peuvent différer leur sortie, puis apparaître à l’arrivée des nouveaux occupants (université du Kentucky). Piqué dans les jours qui suivent l’emménagement ? Prévenez le bailleur sans tarder, photos à l’appui.',
      'Les vacances jouent le même tour aux propriétaires. La maison reste close trois semaines, le chat part en pension, et les puces formées restent au cocon, au frais, jusqu’à **12 mois** s’il le faut : les premières piqûres tombent dès le retour. Aspirez toute la maison dès l’arrivée, sac jeté dehors, et lisez [le réveil des puces après des vacances](/blog/puces-retour-de-vacances-logement-vide) avant de nous appeler si les boutons continuent.',
      'Dernière source, celle qu’on oublie : les rongeurs. Une souris installée dans un vide sanitaire, un garage ou une cave porte ses propres puces, qui peuvent passer dans les pièces habitées (NPIC). Chez une famille sans chien ni chat, nous la vérifions avant toute autre, et l’intervention contre les [souris au Plessis-Trévise](/souris/le-plessis-trevise) précède alors le nôtre. Côté calendrier, il faut entre **12 et 174 jours** pour qu’un œuf devienne adulte, la chaleur et l’humidité réglant ce rythme : sous un toit chauffé, pas de répit hivernal.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces au Plessis-Trévise (94420) : notre méthode en quatre étapes',
    etapes: [
      { t: 'L’enquête au téléphone', x: 'Quel animal, depuis quand, quelles pièces ? Logement acheté ou loué récemment, retour de vacances, meuble d’occasion ? Vos réponses dessinent la zone à traiter. Une photo (l’insecte, vos boutons) nous suffit pour valider qu’il s’agit de puces et chiffrer : un appartement commence à **120 € TTC**, une maison ou un local passe par un devis ([tarifs anti-puces](/tarifs/puces)).' },
      { t: 'La visite des cachettes', x: 'Sur place, le technicien commence par la corbeille ou le coussin de l’animal, puis suit ses passages : canapé, tapis, rainures du parquet, plinthes, sommiers. Dans une villa, il descend au sous-sol et ouvre le garage ; en résidence, il note les indices de rongeurs près des caves. Sans animal au foyer, c’est cette visite qui désigne la source.' },
      { t: 'Sols, textiles et vapeur', x: 'Le pulvérisateur dépose au sol et sur les tissus un **insecticide professionnel** doublé d’un **régulateur de croissance** : les adultes meurent, œufs et larves cessent de se développer. La **vapeur sèche** s’occupe ensuite des coussins, de l’assise et de la couverture de l’animal. Celui-ci reste l’affaire du vétérinaire (nous ne le traitons pas), si possible à la même date ou le lendemain.' },
      { t: 'Le suivi après passage', x: 'Pendant **deux semaines** environ, des puces sortent encore des cocons. Passez l’aspirateur tous les jours (ou au pire un jour sur deux), en évitant la serpillière, et jetez le sac hors de la maison. Des puces encore actives passé **4 semaines** ? Un second traitement peut se justifier, et nous revenons **si besoin** dans le cadre de la **garantie 1 an**. Vous gardez une attestation pour votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces au Plessis-Trévise (94420) : cinq cas plesséens',
    cas: [
      { t: 'La villa achetée dont l’ancien chat a laissé des souvenirs', x: 'Signature chez le notaire, travaux de peinture, emménagement : quinze jours plus tard, les enfants se grattent les chevilles. Les vendeurs avaient un chat, et des cocons dormaient sous la moquette de l’étage. Toutes les pièces habitées par l’ancien chat reçoivent le traitement, et les acheteurs gardent notre attestation.' },
      { t: 'L’appartement de résidence piqué sans animal', x: 'Rez-de-chaussée d’une résidence du centre, ni chien ni chat, mais des boutons aux chevilles chaque matin. Les traces relevées près des caves désignent des souris. Nous traitons le logement, prévenons le syndic, et la lutte contre les rongeurs suit dans les parties communes.' },
      { t: 'Le chien du pavillon qui se gratte malgré son collier', x: 'Le jardin, bordé d’une haie dense, sert de passage à deux chats du quartier qui dorment sous le perron. Œufs et larves s’y développent à l’ombre, et le chien les ramène au salon. Le vétérinaire réévalue sa protection ; nous traitons l’intérieur et indiquons comment fermer l’accès sous le perron.' },
      { t: 'Des puces au retour de trois semaines de congés', x: 'Maison fermée, chat en pension : au retour, des piqûres dès le premier soir. Les adultes patientaient au cocon. Notre traitement couvre chaque pièce que le chat occupait avant le départ, puis l’aspirateur prend le relais quotidiennement pendant deux semaines.' },
      { t: 'Une boutique du centre et son personnel piqué', x: 'Dans une boutique proche de la place du marché, des piqûres apparaissent chez le personnel. Pas d’animal sur place : la recherche mène à une réserve où passent des souris. Dératisation d’abord, traitement anti-puces ensuite, compte rendu pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Puces au Plessis-Trévise : bailleur, locataire, syndic, qui prend le traitement en charge ?',
    paras: [
      'Commençons par le droit. Depuis la loi du 6 juillet 1989 (article 6), un logement mis en location ne doit présenter aucune infestation, qu’il s’agisse de nuisibles ou de parasites ; service-public.fr cite de son côté l’absence d’animaux nuisibles parmi les conditions de la décence. Piqué dès l’entrée dans un appartement ou une maison louée ? La dépense revient en principe au propriétaire : avertissez-le par écrit, photos et date d’état des lieux à l’appui.',
      'Une fois installé, c’est différent : si vos puces viennent de votre chien ou de votre chat, la dépense reste en général pour vous. Si la source se situe au contraire dans les parties communes (caves de résidence, local à vélos, chat installé dans une cour), elle relève du **syndic** ou du **bailleur**, et ce coût de désinsectisation peut ensuite être réclamé aux locataires parmi les **charges récupérables**.',
      'Propriétaire d’une villa ou d’un pavillon, vous réglez vous-même. En résidence, informez à la fois le gestionnaire et les voisins du même étage : désinsectiser un seul appartement pendant que la cave reste infestée oblige à tout recommencer quelques semaines après. Notre attestation indique ce qui a été traité et la cause retenue ([location, copropriété : qui règle la note des nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des puces au Plessis-Trévise ?', a: 'Pour un appartement, nous intervenons dès **120 € TTC**. Villa avec sous-sol, infestation ancienne ou local commercial : le devis, gratuit, est établi sur photo avant tout déplacement ([nos tarifs puces](/tarifs/puces)).' },
    { q: 'Une urgence puces au Plessis-Trévise un dimanche : pouvez-vous venir ?', a: 'Oui, nous intervenons 7j/7, soir et week-end compris. Un nourrisson piqué, une personne fragile, un emménagement bloqué : dites-le dès l’appel pour que nous en tenions compte dans le planning.' },
    { q: 'Notre villa sur l’ancien domaine de La Lande possède un sous-sol : doit-il être traité ?', a: 'Oui lorsque l’animal y dort, que vous y rangez du linge ou que des souris s’y montrent. Au frais, des cocons peuvent y attendre des mois. Le technicien le visite systématiquement dans une maison et l’ajoute au traitement quand c’est utile.' },
    { q: 'J’habite une résidence près du jardin Émile-Loubet et un voisin a des puces : sommes-nous concernés ?', a: 'Peut-être. Si aucun des deux logements n’a d’animal, une source commune est probable (souris en cave, chat dans un local). Prévenez ensemble le syndic par écrit pour que les parties communes soient vérifiées.' },
    { q: 'Le Bois Saint-Martin peut-il amener des puces dans mon jardin ?', a: 'Indirectement : selon le NPIC, la faune sauvage peut héberger des puces, et un chien qui fouine en lisière de bois peut en rapporter. Gardez son antiparasitaire à jour et passez-lui un peigne fin après la balade.' },
    { q: 'Nos haies sont épaisses et humides à leur pied : est-ce un risque ?', a: 'Oui, c’est le type d’endroit où les jeunes puces survivent, à l’ombre et au frais, en particulier si un chat du voisinage s’y couche. Dégagez la base, ramassez les feuilles et laissez entrer la lumière : le soleil les dessèche.' },
    { q: 'Nous venons d’acheter une maison au Plessis-Trévise et sommes piqués depuis l’emménagement : que faire ?', a: 'Pensez à l’animal des anciens occupants : ses cocons ont pu rester dans les sols. Aspirez toutes les pièces, jetez le sac dehors et faites traiter la maison entière avant de dérouler les tapis.' },
    { q: 'Je tiens un commerce près de l’avenue Ardouin : comment éviter les puces ?', a: 'Dans un commerce, les puces arrivent en général avec des rongeurs ou des chats errants. Contrôlez réserves et arrière-boutiques, faites traiter les rongeurs, et appelez-nous dès les premières piqûres chez le personnel.' },
    { q: 'Un chat errant dort dans notre abri de jardin, côté ferme Saint-Antoine : risque-t-on des puces ?', a: 'Oui. À l’endroit où il dort, ses œufs tombent et deviennent des larves à l’abri de la lumière. Condamnez l’accès, sortez coussins et cartons, et surveillez votre animal.' },
    { q: 'En appartement au centre-ville, faut-il traiter les caves en même temps ?', a: 'Seulement si la source s’y trouve : rongeurs, chat installé, textiles stockés. Les caves sont des parties communes, leur traitement se décide avec le syndic ; votre logement, lui, peut être traité dès que vous le souhaitez.' },
    { q: 'J’ai encore vu des puces huit jours après votre venue : faut-il s’inquiéter ?', a: 'Non. Les adultes déjà formés continuent de quitter leurs cocons pendant une quinzaine, d’après l’université de Californie, lorsque le produit contient un régulateur de croissance. Aspirez quotidiennement ; si l’activité dure plus de quatre semaines, contactez-nous.' },
    { q: 'Le chien et la maison : faut-il les traiter le même jour ?', a: 'C’est préférable, à un ou deux jours d’écart au maximum. Soigné seul, l’animal reprend des puces au sol ; désinsectisée seule, la maison en récupère par l’animal. Le vétérinaire choisit le produit adapté.' },
    { q: 'Avec de jeunes enfants, combien de temps faut-il rester dehors ?', a: 'Jusqu’au séchage du produit : l’heure du retour vous est indiquée par le technicien. Sortez l’animal, protégez l’aquarium (pompe coupée) et gardez le bébé hors du sol tant que celui-ci n’est pas sec.' },
    { q: 'Peut-on avoir des puces sans aucun animal ?', a: 'Oui : rongeurs dans le bâti, chat errant dans une cour, ancien occupant qui avait un animal, meuble ou tapis d’occasion. Notre article [les puces, tout savoir](/blog/puces-tout-savoir) détaille chaque piste ; la visite permet de trancher.' },
    { q: 'Les puces transmettent-elles des vers ?', a: 'Indirectement, oui. Un chien ou un chat qui avale une puce peut contracter le ténia **Dipylidium caninum** ; l’enfant est rarement concerné. Si vous suspectez des vers, voyez le vétérinaire ou le médecin.' },
    { q: 'Les bombes insecticides vendues en magasin sont-elles efficaces ?', a: 'Les fumigènes ne sont pas conseillés contre les puces, selon l’université du Kentucky. Mieux vaut traiter précisément les sols et les tissus, refuge des larves et des cocons.' },
    { q: 'Combien d’œufs une puce peut-elle pondre ?', a: 'Chez la puce du chat, une femelle dépose environ 25 œufs quotidiennement, soit 1 000 à 2 000 sur sa vie. Avec la répartition des stades, cela explique que 95 % de la population se trouve dans le logement et non sur l’animal.' },
    { q: 'Pourquoi aspirer tous les jours après votre passage ?', a: 'Parce qu’un aspirateur ôte près de 90 % des œufs logés dans une moquette et capture une partie des adultes qui sortent encore des cocons. L’université de Californie conseille de le faire chaque jour ou tous les deux jours ; le sac part ensuite dans une poubelle extérieure.' },
    { q: 'Intervenez-vous dans les villes autour du Plessis-Trévise ?', a: 'Oui, dans les communes limitrophes : [Pontault-Combault](/puces/pontault-combault), en Seine-et-Marne, [La Queue-en-Brie](/puces/la-queue-en-brie), [Chennevières-sur-Marne](/puces/chennevieres-sur-marne), [Champigny-sur-Marne](/puces/champigny-sur-marne) et [Villiers-sur-Marne](/puces/villiers-sur-marne), ainsi qu’à Noisy-le-Grand, côté [Seine-Saint-Denis](/puces/seine-saint-denis). Le reste du [Val-de-Marne](/puces/val-de-marne) fait aussi partie de notre secteur.' },
    { q: 'Quelles informations donner pour obtenir un devis ?', a: 'Une photo de puce (collée sur un ruban adhésif si besoin), de vos piqûres, de la corbeille et du revêtement de sol ; la surface, le nombre de pièces, le type de logement. Le tout par WhatsApp, ou de vive voix au **07 68 07 72 19** : un **exterminateur** de l’équipe vous rappelle avec un prix.' },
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
      titre: 'Se débarrasser des puces au Plessis-Trévise (94420) : 7 points à retenir',
      points: [
        '**Prix** : 120 € TTC minimum pour un appartement ; villa ou commerce sur devis ([tarifs](/tarifs/puces)).',
        '**Où sont les puces** : 95 % au sol et dans les tissus, à peine 5 % sur l’animal.',
        '**Cause identifiée** : animal, ancien occupant, congés, chat du voisinage, rongeurs du sous-sol.',
        '**Un produit professionnel doublé d’un régulateur de croissance**, et la vapeur sèche pour le canapé et le couchage.',
        '**Le vétérinaire pour l’animal**, nous pour la maison, aux mêmes dates.',
        '**Aspiration quotidienne** pendant quinze jours après le traitement, retour si besoin, garantie 1 an.',
        '**Urgence** : 7j/7, y compris le soir et le dimanche, depuis Saint-Maurice ; véhicule banalisé possible.',
      ],
    },
    barometre: 'Taille, détente, ponte, durée du cycle : nos données chiffrées sur la puce renvoient aux sources listées en bas de page, universités et encyclopédie. Le guide [les puces, tout savoir](/blog/puces-tout-savoir) offre une vue d’ensemble, et notre page [désinsectisation des puces en Île-de-France](/services/puces) résume la méthode.',
    interventionNote: 'Pas sûr d’avoir affaire à des puces ? Essayez notre outil [identifier un nuisible](/identifier-nuisible). Chaque étape ci-dessus vise un stade précis, détaillé dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    methodes: {
      titre: 'Élimination des puces au Plessis-Trévise : nos outils et leur rôle',
      intro: 'Chaque stade de la puce se cache ailleurs, et chaque outil en vise un : c’est leur combinaison qui fait tomber l’infestation.',
      items: [
        { t: 'Le traitement insecticide', x: 'Notre technicien Certibiocide pulvérise sur sols, plinthes et tissus un produit professionnel complété d’un régulateur de croissance : il élimine les adultes et bloque le développement des stades cachés.' },
        { t: 'La vapeur sèche', x: 'Elle traite canapé, coussins et corbeille de l’animal par la chaleur, presque sans eau et sans produit ajouté.' },
        { t: 'L’aspiration', x: 'Indispensable avant et après notre passage, elle débarrasse une moquette de 90 % des œufs, mais y laisse 73 à 85 % des larves : un appoint, rien de plus.' },
        { t: 'Le lavage chaud', x: 'Plaids, draps, housses, panier : 60 °C en machine. Les textiles non lavables passent à la vapeur.' },
        { t: 'Les fumigènes, déconseillés', x: 'Ils figurent parmi les solutions que l’université du Kentucky ne conseille pas contre les puces ; leur brouillard ne remplace pas une application ciblée.' },
      ],
    },
    pourquoi: {
      titre: 'Puces au Plessis-Trévise : pourquoi notre société de désinsectisation, en six arguments',
      items: [
        { t: 'Un tarif annoncé', x: 'Un appartement à partir de 120 € TTC ; maisons et commerces chiffrés gratuitement sur photo, avant de nous déplacer.' },
        { t: 'Une enquête sur l’origine', x: 'Animal, logement repris, congés, rongeurs, chat du voisinage : sans cause traitée, l’infestation repart.' },
        { t: 'Toutes les pièces concernées', x: 'Partout où l’animal circule, garage et sous-sol compris, et pas seulement la chambre des piqûres.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels autorisés, consignes adaptées aux enfants et aux animaux.' },
        { t: 'De la discrétion', x: 'Véhicule banalisé sur demande, pour que la visite reste entre vous et nous.' },
        { t: 'Une garantie écrite', x: 'Garantie d’un an, nouvelle visite au besoin, attestation remise au propriétaire ou au gestionnaire.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage au Plessis-Trévise : la préparation du logement',
      faire: [
        '**Aspirer** pièce par pièce, plinthes et sommiers compris, et descendre le **sac** jusqu’au conteneur.',
        'Mettre en machine à **60 °C** draps, plaids, housses et panier.',
        'Caler le rendez-vous du **vétérinaire** sur le nôtre.',
        'Dégager le **sol** de tout ce qui y traîne (jouets, linge, cartons).',
        'Prendre en **photo** une puce, les boutons ou le couchage de l’animal.',
      ],
      eviter: [
        'Les **fumigènes** et aérosols vendus en magasin.',
        'Un lavage des sols à **l’eau** juste avant notre venue.',
        'Le transfert du **panier** dans une pièce jusque-là épargnée.',
        'L’oubli du traitement de l’**animal**.',
        'Le stockage des tissus infestés au **garage** ou à la cave.',
      ],
      note: 'Pas certain qu’il s’agisse de puces ? Notre comparatif [puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à trancher ; votre photo fera le reste.',
    },
    tarifsIntro: 'Au Plessis-Trévise, le coût d’un traitement anti-puces dépend de trois choses : combien de mètres carrés, combien de pièces occupées par l’animal, et quel logement (appartement ou villa avec sous-sol). Nous l’annonçons à distance, sur photo ou par téléphone.',
    garantie: {
      titre: 'Encore des puces après le traitement au Plessis-Trévise ? Ce que prévoit notre garantie',
      paras: [
        'Revoir des puces la semaine suivante fait partie du processus : des cocons antérieurs à notre passage s’ouvrent durant une quinzaine, et l’université du Kentucky note que quelques individus peuvent tenir plusieurs semaines. L’aspiration continue.',
        'Si l’activité tient bon après **4 semaines**, il faut parfois retraiter. Notre garantie d’**un an** prévoit alors une nouvelle visite : nous cherchons ce qui alimente les puces (animal sans protection, rongeurs, chat du voisinage, pièce oubliée) et repassons si besoin.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et commerces du Plessis-Trévise : des puces à traiter au-delà d’un logement',
      intro: 'Résidences, commerces, établissements accueillant des animaux : nous traitons les parties communes et les locaux, avec rapport et attestation.',
      items: [
        { t: 'Syndics et bailleurs', x: 'Caves et locaux passés au crible pour trouver l’origine (rongeurs, chats), puis traitement des espaces communs et des logements atteints, en lien avec la dératisation.' },
        { t: 'Commerces et restauration', x: 'Réserves, arrière-boutiques : traitement des rongeurs puis des puces, compte rendu pour vos contrôles d’hygiène.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement d’un logement vacant avant une nouvelle location, attestation fournie.' },
        { t: 'Toiletteurs, pensions, refuges', x: 'Visites régulières sur sols et textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les puces à distance au Plessis-Trévise',
      items: [
        { t: 'Un antiparasitaire continu', x: 'Choisi avec le vétérinaire et donné sans interruption, il protège l’animal et la maison.' },
        { t: 'Un aspirateur régulier', x: 'Sols, plinthes, canapé : il retire les œufs avant l’éclosion.' },
        { t: 'Un couchage propre', x: 'Corbeille et plaids de l’animal au lavage à 60 °C, régulièrement.' },
        { t: 'Des haies et des perrons dégagés', x: 'Base des haies, dessous des perrons, abris de jardin : de la lumière et moins de recoins humides.' },
        { t: 'Des rongeurs surveillés', x: 'Au moindre signe de souris dans le sous-sol ou le garage, faites traiter : elles amènent des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces au Plessis-Trévise (94420) : 7j/7, une société de désinsectisation à votre écoute',
      paras: [
        'Bébé piqué de partout, emménagement impossible, personne âgée qui ne dort plus : ces cas sont des **urgences**, traités en priorité, soirs et week-ends compris.',
        'Une photo par WhatsApp ou un coup de fil au **07 68 07 72 19**, et vous savez combien et quand. Notre **exterminateur de puces** se met en route depuis Saint-Maurice, pulvérisateur et vapeur sèche dans le véhicule, pour traiter tout le logement en une fois.',
      ],
    },
    mairieNote: 'Au Plessis-Trévise, quand les puces viennent de souris en cave ou de chats réfugiés dans une cour, c’est vers le **syndic** ou le **bailleur** qu’il faut se tourner, par écrit. Faute de suite, et si l’hygiène de la résidence en pâtit, la mairie, garante de la salubrité publique locale, peut être interpellée.',
  },
}

export default fiche
