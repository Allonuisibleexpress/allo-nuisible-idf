// Puces à Limeil-Brévannes : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : infos.py (Insee : 27 406 habitants, 6,95 km², 3 945 hab/km²) ; l’extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/limeil-brevannes.txt étant incomplet, article Wikipédia complet de la commune
// (maquettes/outils/villes/limeil-brevannes/wiki.txt) : 16 km de Notre-Dame, altitude 35 à 94 m, toponymie (orme, castor),
// plaine anciennement marécageuse, parc Léon-Bernard 2,5 ha ouvert en 2008, parc Saint-Martin (1 777 arbustes, 182 arbres,
// belvédère), coulée verte de 2 km (2000), Tégéval (20 km, 8 communes), forêt de la Grange (18 %, 110 ha, ONF, châtaigniers 65 %),
// église Saint-Martin (XIIIe, tour restaurée en 1965), Saint-Martin quartier prioritaire, Temps Durables, Câble 1, RN 19 et 406,
// moins de 40 ans : 59,5 % contre 53,5 %. Pavillon Barthez, rue du Docteur-Calmette : titres et descriptions des photos.
// Limitrophes (article de la commune) : Bonneuil-sur-Marne, Boissy-Saint-Léger, Villecresnes, Valenton, Créteil (Yerres sans page).
// Écartés : camp de 1942, personnalités et propriétaires successifs du château, entreprises citées, centre de tri (société
// nommée) ; « 110 ha » et « quartier prioritaire » pris dans l’article Wikipédia, pas dans nos anciennes pages.
// Photos : les 19 photos de la ville servent déjà aux pages cafards, souris, fourmis ou chenilles ; 5 réutilisées, une par secteur,
// chacune prise une seule fois ailleurs (église Saint-Martin 2026, forêt de la Grange, rue du Docteur-Calmette, pavillon Barthez,
// vue des Temps Durables).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94044', 'Limeil-Brévannes')
const WIKI = wiki('Limeil-Brévannes', 'situation, relief, toponymie, parcs, coulée verte, Tégéval, forêt de la Grange, quartier Saint-Martin, pyramide des âges, église Saint-Martin')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Appartement du quartier Saint-Martin, logement neuf des Temps Durables, pavillon du plateau avec ses combles, maison posée contre la forêt de la Grange : à Limeil-Brévannes, les puces ne choisissent pas leur adresse, elles suivent un chat, un chien ou une souris. Notre travail : retrouver la porte par laquelle elles sont arrivées, puis appliquer un traitement sur le sol où elles se multiplient.',
  societe: {
    titre: 'Société de désinsectisation à Limeil-Brévannes (94450) : des puces chassées du plateau jusqu’au bas de Brévannes',
    paras: [
      'La puce qui saute sur votre cheville n’est que la partie émergée du problème. Derrière elle patiente toute une génération d’œufs, de larves et de nymphes en cocon, logée dans les rainures du parquet, sous le canapé ou au fond du panier du chat. Pour la puce du chat, environ **95 %** des individus d’un foyer infesté vivent dans la maison, contre **5 %** à peine dans le pelage. Voilà pourquoi notre **société de désinsectisation** commence par le sol, en coordination avec le vétérinaire qui soigne votre compagnon.',
      'La commune compte **27 406 habitants** et **6,95 km²** de superficie (Insee), à 16 km de Notre-Dame de Paris d’après Wikipédia. Elle est née de deux anciens villages : **Limeil**, sur le plateau, dont le nom gaulois signifierait « village de l’orme », et **Brévannes**, en contrebas, ancien hameau d’une plaine jadis marécageuse dont le nom évoquerait le « ruisseau du castor ». Le terrain s’élève de 35 à 94 mètres. Entre les deux niveaux : des immeubles, un écoquartier en construction, des rues de pavillons, des parcs et une forêt domaniale.',
      'Au départ de **Saint-Maurice**, nos techniciens **Certibiocide** viennent à Limeil-Brévannes chaque jour de la semaine, samedi et dimanche compris, y compris en soirée. Si des rongeurs ont amené les puces, la [dératisation à Limeil-Brévannes](/deratisation/limeil-brevannes) ou notre page [souris à Limeil-Brévannes](/souris/limeil-brevannes) prend le relais. Des démangeaisons sans puce visible, avec des boutons alignés sur les bras ou le dos ? La page [punaises de lit à Limeil-Brévannes](/punaises-de-lit/limeil-brevannes) vous concerne peut-être.',
    ],
  },
  chiffres: [
    { valeur: '3 945 hab/km²', texte: 'en moyenne sur la commune, d’après l’Insee : une ville dense, où une cave ou un palier colonisés peuvent toucher plusieurs logements à la fois.', source: GEO },
    { valeur: '18 %', texte: 'du territoire communal est couvert par la forêt de la Grange, soit 110 hectares selon Wikipédia : une lisière boisée habitée par des animaux sauvages, porteurs possibles de puces.', source: WIKI },
    { valeur: '59,5 %', texte: 'des Brévannais avaient moins de 40 ans en 2023, contre 53,5 % dans le Val-de-Marne (Wikipédia) : des foyers jeunes, des enfants qui jouent par terre, là où les puces sautent.', source: WIKI },
    { valeur: '1 000 à 2 000', texte: 'œufs au cours d’une vie pour une seule femelle de puce du chat, à raison d’environ 25 par jour : une poignée d’adultes suffit à garnir un tapis.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Limeil-Brévannes : plateau, forêt de la Grange, Saint-Martin, parc Léon-Bernard et Temps Durables',
    intro: 'Du clocher de Saint-Martin aux allées de la forêt de la Grange, des immeubles du quartier Saint-Martin aux résidences neuves des Temps Durables, Limeil-Brévannes offre des paysages très contrastés. Les puces s’adaptent à chacun de ces décors : voici comment elles s’y prennent, secteur par secteur.',
    zones: [
      {
        nom: 'Le vieux Limeil, sur le plateau',
        texte: 'Sur la hauteur, l’**église Saint-Martin** témoigne de l’ancienneté du bourg : Wikipédia date sa construction du XIIIe siècle, et sa tour-clocher a retrouvé sa silhouette d’origine lors de travaux menés en 1965. Autour, maisons anciennes et pavillons se partagent des parcelles avec jardin. Dans ces maisons, les vieux planchers, les escaliers de bois et les combles composent une série de cachettes pour les larves, qui fuient la lumière et se nourrissent des débris tombés entre les lames. Un chat qui dort au grenier ou une souris installée sous la toiture suffit à lancer une infestation que personne ne remarque avant les premières piqûres.',
        photo: photoVille('limeil-brevannes', 'eglise-saint-martin-2026.jpg', 'Chevet et clocher de l’église Saint-Martin de Limeil-Brévannes, dans le vieux bourg du plateau', 'Autour de **Saint-Martin**, sur la hauteur : les vieux planchers des maisons voisines offrent aux larves de puces des interstices à l’abri du jour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Martin_-_Limeil-Br%C3%A9vannes_(FR94)_-_2026-05-08_-_1.jpg'),
      },
      {
        nom: 'Les lisières de la forêt domaniale',
        texte: 'La **forêt domaniale de la Grange** occupe 110 hectares, soit 18 % de la commune, d’après Wikipédia ; classée forêt de protection et entretenue par l’Office national des forêts, elle appartient au massif de l’Arc boisé. Les châtaigniers y représentent 65 % des arbres, devant les chênes et les bouleaux. Pour les puces, l’enjeu n’est pas l’arbre mais la faune : le NPIC range les animaux sauvages et les rongeurs parmi leurs transporteurs possibles. Un chien qui fouille les fourrés, un chat qui chasse en lisière, un mulot qui s’abrite dans le garage d’à côté, et les puces changent d’hôte. Les maisons qui bordent le bois méritent donc un regard attentif sur le couchage des animaux et sur les annexes.',
        photo: photoVille('limeil-brevannes', 'foret-de-la-grange.jpg', 'Chemin forestier sous les arbres, forêt domaniale de la Grange (Limeil-Brévannes)', 'En **forêt domaniale de la Grange** : la faune du sous-bois peut confier ses puces à un chien en promenade.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Grand_Wirtemberg_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Saint-Martin : immeubles et parc urbain',
        texte: 'Selon Wikipédia, Saint-Martin est classé quartier prioritaire (politique de la ville). On y trouve des immeubles collectifs, comme rue du Docteur-Calmette, et un parc urbain où la commune a planté 182 arbres et 1 777 arbustes, plus un belvédère ouvert sur Paris, le bois de Vincennes et la plaine de Créteil. En immeuble, les puces circulent autrement qu’en pavillon : elles s’installent d’ordinaire dans un appartement avec l’animal du foyer, mais une cave où dort un chat errant, ou un local visité par des rongeurs, peut en alimenter plusieurs. Quand des voisins de palier se font piquer la même semaine, la recherche doit dépasser le seuil de la porte.',
        photo: photoVille('limeil-brevannes', 'quartier-saint-martin.jpg', 'Immeubles de la rue du Docteur-Calmette dans le quartier Saint-Martin à Limeil-Brévannes', 'Rue du Docteur-Calmette, à **Saint-Martin** : en habitat collectif, une cave infestée peut toucher plusieurs appartements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Docteur_Calmette_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Parc Léon-Bernard et pavillon Barthez',
        texte: 'En plein centre, le **parc Léon-Bernard** couvre 2,5 hectares et relie, selon Wikipédia, le haut et le bas de la commune ; il est ouvert au public depuis le printemps 2008. Il entoure d’anciens bâtiments hospitaliers, dont le **pavillon Barthez**, autrefois dédié aux enfants convalescents. Si vous y promenez votre chien, sachez que les grandes pelouses exposées au soleil ne conviennent guère aux jeunes stades de la puce, qui s’y dessèchent (NPIC) ; les massifs ombragés, les pieds de haies et les recoins humides leur offrent en revanche un abri. Rien qui interdise la balade, pourvu que la protection antiparasitaire de l’animal soit à jour.',
        photo: photoVille('limeil-brevannes', 'pavillon-barthez.jpg', 'Façade du pavillon Barthez, ancien bâtiment pour enfants convalescents, dans le parc Léon-Bernard à Limeil-Brévannes', 'Devant le **pavillon Barthez** : sur les pelouses ensoleillées, les jeunes puces se dessèchent ; sous les massifs, elles tiennent mieux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_Barthez_H%C3%B4pital_Enfants_Convalescents_Parc_L%C3%A9on_Bernard_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Les Temps Durables, l’écoquartier en chantier',
        texte: 'L’écoquartier des **Temps Durables**, présenté par Wikipédia comme en cours de construction, aligne des résidences récentes avec balcons et loggias. Un appartement neuf n’a jamais hébergé de puces, mais il n’est pas protégé pour autant : elles arrivent avec un animal adopté, un tapis acheté d’occasion, un chat qui se faufile dans le parking ou des cartons remontés de la cave. Une moquette de chambre ou un tapis épais retient alors les œufs et les larves dans ses fibres ; l’aspirateur aide, sans dispenser du produit appliqué au sol.',
        photo: photoVille('limeil-brevannes', 'temps-durables-vue.jpg', 'Résidences récentes à balcons et loggias, écoquartier des Temps Durables, Limeil-Brévannes', 'Balcons et loggias des **Temps Durables** : même dans un immeuble neuf, un animal adopté ou un tapis d’occasion peut introduire ces parasites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Temps_Durables_-_Limeil-Br%C3%A9vannes_(FR94)_-_2025-12-18_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces à Limeil-Brévannes : adulte, larve, cocon, piqûre',
    intro: 'Une puce se laisse rarement observer : minuscule, vive, elle passe sa vie hors de vue. Quatre indices permettent de la reconnaître ; pour une confirmation gratuite, photographiez ce que vous voyez et envoyez-le-nous par WhatsApp.',
    items: [
      {
        nom: 'Adulte : un point brun qui bondit',
        texte: 'Brun foncé, privée d’ailes, longue de 1 à 3 mm, aplatie de profil pour circuler entre les poils (NPIC) : on croit voir une miette jusqu’à ce qu’elle décolle. Elle s’élève alors jusqu’à **18 cm** et franchit **33 cm** en longueur. Sur cent puces d’une maison infestée, cinq seulement sont adultes (**5 %**) ; cinquante sont des œufs, trente-cinq des larves, dix des cocons.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : à Limeil-Brévannes comme ailleurs, elle passe d’un bond du tapis à la cheville.' },
      },
      {
        nom: 'Larve : un petit ver clair, à l’abri du jour',
        texte: 'Blanchâtre, sans pattes, elle fuit la lumière : on la trouve dans la poussière sous un lit, au creux d’une corbeille, entre les fibres d’un tapis, dans les joints du parquet. Elle pèse pour **35 %** des effectifs. L’aspirateur la rate dans trois cas sur quatre au moins : il en capture de **15 à 27 %** sur une moquette, contre près de 90 % des œufs. C’est donc elle que vise en priorité notre traitement au sol.',
        photo: { ...PH_LARVE, legende: '**Larve de puce** : à Limeil-Brévannes, elle se développe sous les meubles, dans l’ombre.' },
      },
      {
        nom: 'Cocon : la cachette qui résiste',
        texte: 'Avant sa dernière mue, la larve tisse un **cocon** où s’accrochent poussières et fibres ; contre une plinthe, il passe inaperçu. Par temps frais, l’insecte formé y patiente jusqu’à **12 mois** (université de Californie). Quand personne n’habite les lieux, l’éclosion peut même être différée jusqu’au retour d’occupants, notent les entomologistes de l’université du Kentucky : de quoi expliquer des piqûres au retour de vacances ou dans un appartement tout juste loué.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** le long d’une plinthe : à Limeil-Brévannes, un appartement resté fermé peut en conserver jusqu’à l’arrivée des occupants.' },
      },
      {
        nom: 'Piqûres : une grappe de boutons aux chevilles',
        texte: 'Des papules rouges qui grattent, rapprochées par deux, trois ou plus, sur le bas des jambes : la hauteur du saut explique cet emplacement. Un jeune enfant assis par terre peut être piqué plus haut, aux genoux ou aux cuisses. Si la réaction cutanée prend de l’ampleur, montrez-la à un médecin ; en cas de doute sur l’insecte, notre questionnaire [identifier un nuisible](/identifier-nuisible) aide à trancher.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : chez les familles brévannaises, ce sont d’abord les chevilles qui trinquent.' },
      },
    ],
  },
  local: {
    titre: 'Puces à Limeil-Brévannes : ce que la ville change à la situation',
    paras: [
      'Une population jeune, d’abord. Près de six habitants sur dix avaient moins de 40 ans en 2023, selon Wikipédia : Limeil-Brévannes compte des familles avec enfants, et des animaux de compagnie dans leur sillage. Les petits qui jouent sur le tapis, rampent sur le parquet ou s’assoient devant la télévision se trouvent pile à la hauteur où sautent les puces. Une densité voisine de 4 000 habitants au km² (Insee) signifie aussi des immeubles, des paliers partagés et des caves communes : un foyer installé dans un logement ou un sous-sol peut gagner les appartements d’à côté.',
      'Des corridors verts, ensuite. La coulée verte, ouverte en 2000 sur le tracé désaffecté de la ligne de Paris-Bastille à Marles-en-Brie, file sur 2 km jusqu’à Boissy-Saint-Léger ; la Tégéval, longue de 20 km à travers huit communes, traverse le parc Saint-Martin puis rejoint la forêt de la Grange jusqu’à la limite de Villecresnes. Ces liaisons profitent aux promeneurs comme à la petite faune, qui passe d’un jardin à l’autre. Un chien qui explore les talus herbeux, un chat qui rôde le long de l’ancienne voie : l’un ou l’autre peut ramener des puces à la maison.',
      'Les rongeurs, aussi. Forêt, parcs et jardins abritent souris et mulots, qui peuvent se réfugier dans un garage, un vide sanitaire ou des combles ; or le NPIC rappelle que les rongeurs transportent des puces. C’est la piste à suivre quand une famille sans chien ni chat se fait piquer. Notre article [des puces sans chat ni chien : d’où viennent-elles ?](/blog/puces-maison-sans-animal) passe en revue ces situations ; si des crottes trahissent la présence de rongeurs, la [dératisation à Limeil-Brévannes](/deratisation/limeil-brevannes) complète la désinsectisation.',
      'Les emménagements, enfin. Entre les arrivées dans les logements neufs et les changements de locataires dans les immeubles plus anciens, des appartements restent vides quelques semaines ou quelques mois. Si l’ancien occupant vivait avec un chat, les cocons demeurent en place et, d’après le service d’entomologie de l’université du Kentucky, les adultes restent alors enfermés jusqu’à ce que quelqu’un revienne habiter les lieux. Résultat : des piqûres dès la première nuit dans un logement propre en apparence. Que faire dans ce cas ? Réponse dans [notre article sur les puces dans un logement vide ou au retour de congés](/blog/puces-retour-de-vacances-logement-vide).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Limeil-Brévannes (94450) : notre déroulé en quatre temps',
    etapes: [
      { t: 'Avant de venir : comprendre d’où elles arrivent', x: 'Un animal vit-il chez vous ? Les piqûres ont-elles commencé après un séjour, un déménagement, l’achat d’un fauteuil d’occasion ? Des grattements la nuit sous le toit ? Chaque réponse resserre la piste. Avec un cliché de l’insecte ou des piqûres, nous validons le diagnostic et annonçons le coût du traitement : **dès 120 € TTC** en appartement ; la maison fait l’objet d’un devis ([prix d’un traitement anti-puces](/tarifs/puces)).' },
      { t: 'Chez vous : le repérage', x: 'Premier arrêt : le panier ou le coussin de l’animal. Ensuite, le technicien reconstitue ses déplacements dans la maison : canapé, lits, tapis, marches. Il promène sa lampe le long des plinthes, dans les fentes du parquet et sous les meubles bas. En pavillon, cave, garage, remise et, si l’on peut y monter, combles passent sous sa lampe : il y cherche des traces de rongeurs. En immeuble, il vous demande si des voisins se plaignent, afin de savoir s’il faut alerter le syndic ou le bailleur.' },
      { t: 'Le traitement : insecticide et vapeur', x: 'Le **produit insecticide professionnel**, couplé à un **régulateur de croissance**, est pulvérisé au ras des plinthes, sur les sols, les tapis et les textiles : il tue les puces adultes et empêche les jeunes stades de terminer leur métamorphose. La **vapeur sèche** prolonge l’action sur les canapés, coussins et couchages. Le soin de votre chien ou chat reste l’affaire du vétérinaire ; nous synchronisons simplement nos dates avec les siennes.' },
      { t: 'Après : aspirer et patienter', x: 'D’après l’université de Californie, des adultes continuent d’émerger durant une quinzaine : ce sont des cocons déjà tissés avant notre arrivée. Passez l’aspirateur chaque jour, ou au minimum tous les deux jours, en vidant le sac hors du logement. Si des puces sautent toujours passé **4 semaines**, un appel suffit : notre **garantie 1 an** couvre un retour **si besoin**. Vous recevez aussi un certificat d’intervention, utile face à un bailleur ou un syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Limeil-Brévannes (94450) : cinq cas types et la parade',
    cas: [
      { t: 'L’appartement loué après un propriétaire de chat', x: 'Un couple s’installe dans un logement resté vide plusieurs semaines. Dès le deuxième soir, les chevilles se couvrent de boutons, alors qu’aucun animal ne vit chez eux. Les cocons de l’ancien occupant venaient d’éclore. Nous traitons l’ensemble des sols ; l’attestation leur permet de solliciter le propriétaire, à qui la loi impose un logement exempt de parasites.' },
      { t: 'Le chien des sorties en forêt', x: 'Promenade quotidienne en forêt de la Grange, pipette oubliée depuis l’été : le chien rapporte des puces qui colonisent son panier, puis le canapé. Le vétérinaire reprend la protection de l’animal, nous traitons toutes les pièces où il circule, et un rappel noté au calendrier évite que l’histoire se répète.' },
      { t: 'Le pavillon du plateau et ses combles', x: 'Aucun animal à la maison, mais des piqûres à répétition dans la chambre sous le toit. Le technicien trouve des crottes de souris dans les combles : les rongeurs avaient apporté leurs puces. Traitement de la chambre et des combles, puis l’intervention contre les [souris à Limeil-Brévannes](/souris/limeil-brevannes) supprime la source.' },
      { t: 'Les voisins de palier piqués la même semaine', x: 'Dans un immeuble, trois foyers signalent des piqûres en quelques jours. L’inspection remonte jusqu’à une cave où dormait un chat errant. Avec l’accord du syndic, nous traitons la cave et les parties communes concernées, puis les appartements touchés, et l’accès du chat est condamné.' },
      { t: 'Le chaton tout juste adopté', x: 'Une famille des Temps Durables accueille un chaton ; un mois plus tard, les enfants se grattent les mollets. Pendant que le vétérinaire s’occupe du chaton, notre traitement couvre le séjour, les chambres et le coin où il dort, et la famille reçoit un planning d’aspiration pour les deux semaines suivantes.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Limeil-Brévannes : qui paie, du locataire, du bailleur ou de la copropriété ?',
    paras: [
      'Tout dépend de l’origine des puces et de votre statut. Si vous possédez votre maison ou votre appartement, l’intervention vous incombe, à moins que l’infestation ne provienne des parties communes de l’immeuble. Si vous êtes locataire, deux situations très différentes peuvent se présenter.',
      'Lorsque les puces étaient déjà là à votre arrivée, par exemple laissées par l’animal de l’occupant précédent, l’article 6 de la loi n° 89-462 du 6 juillet 1989 vous protège : le logement remis au locataire ne doit héberger aucune espèce nuisible ni aucun parasite, ce que rappelle aussi service-public.fr dans sa fiche sur le logement décent. Adressez rapidement un courrier ou un courriel au bailleur, en joignant des photos et votre date d’emménagement. À l’inverse, si les puces sont apparues des mois plus tard avec votre propre chien ou chat, la dépense vous revient.',
      'En copropriété comme dans une résidence gérée par un bailleur, une cave, un local à vélos ou un parking infestés relèvent du syndic ou du gestionnaire, qui organise la désinsectisation des parties communes ; le coût entre ensuite dans les charges que le bailleur peut récupérer. Sur notre attestation figurent les pièces traitées et la cause identifiée ; le sujet est développé dans l’article [location, copropriété : à qui revient la facture des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un traitement anti-puces à Limeil-Brévannes ?', a: 'Comptez **120 € TTC** au minimum pour un appartement. Une maison avec cave, garage ou abri fait l’objet d’un devis gratuit, établi d’après vos photos ou au téléphone ([tous nos tarifs](/tarifs/puces)).' },
    { q: 'Une urgence un samedi ou en fin de journée à Limeil-Brévannes : pouvez-vous venir ?', a: 'Oui, tous les jours de la semaine, week-end compris, et jusqu’en soirée. La RN 19 et la RN 406 traversent la commune, ce qui facilite la route depuis Saint-Maurice. Précisez-nous si un bébé ou une personne âgée vit au foyer, ou si vous déménagez sous peu.' },
    { q: 'Mon pavillon se trouve sur le plateau, près de l’église Saint-Martin : faut-il traiter les combles ?', a: 'Seulement si un animal y dort ou si l’on y relève des traces de rongeurs. Le technicien les inspecte quand l’accès le permet ; si des souris y vivent, la désinsectisation est suivie d’une intervention contre les [souris à Limeil-Brévannes](/souris/limeil-brevannes).' },
    { q: 'Mon chien se promène en forêt de la Grange : comment éviter qu’il rapporte des puces ?', a: 'Gardez sa protection antiparasitaire à jour toute l’année, selon les conseils du vétérinaire, et inspectez son ventre et l’intérieur de ses cuisses après les sorties en sous-bois. Le risque vient de la faune sauvage, pas des allées elles-mêmes.' },
    { q: 'J’habite un immeuble du quartier Saint-Martin et mes voisins sont piqués aussi : que faire ?', a: 'Prévenez le bailleur ou le syndic : quand plusieurs logements sont touchés, une cave ou un local commun peut être en cause. Nous pouvons traiter les parties communes et les appartements concernés lors d’une même intervention, sur devis.' },
    { q: 'Des puces dans notre appartement neuf aux Temps Durables : d’où viennent-elles ?', a: 'Du dehors : un animal, un tapis ou un meuble d’occasion, des cartons sortis d’une cave, un chat qui rôde dans le parking. La méthode de désinsectisation reste identique à celle d’un immeuble ancien.' },
    { q: 'Les balades sur la coulée verte ou la Tégéval exposent-elles mon chien ?', a: 'Un peu, comme tout espace où passe la petite faune. Les talus herbeux et ombragés conviennent aux jeunes puces, contrairement aux pelouses en plein soleil (NPIC). Une protection appliquée sans interruption couvre l’essentiel du risque.' },
    { q: 'Le parc Léon-Bernard ou le parc Saint-Martin peuvent-ils m’apporter des puces ?', a: 'C’est peu probable sur les pelouses dégagées, que le soleil assèche. Les coins ombragés au pied des haies peuvent garder des œufs perdus par un animal, mais une infestation domestique naît d’abord chez un animal du foyer, d’un rongeur ou d’un logement déjà contaminé.' },
    { q: 'Dans le bas de Brévannes, ma maison a un sous-sol humide : les puces s’y plaisent-elles ?', a: 'Les jeunes puces apprécient l’ombre et l’humidité et craignent le dessèchement (NPIC). Un sous-sol où dort un animal, ou que traversent des rongeurs, mérite donc d’être inspecté et, si besoin, traité en même temps que les pièces de vie.' },
    { q: 'Nous venons d’emménager à Limeil-Brévannes et nous sommes piqués dès la première nuit : pourquoi ?', a: 'Probablement des cocons hérités du chat ou du chien de l’occupant précédent : selon l’université du Kentucky, leurs adultes attendent qu’un nouvel habitant arrive pour sortir. Prenez des photos, écrivez au propriétaire et contactez-nous : un traitement complet des sols règle la situation.' },
    { q: 'Mon chat sort dans les jardins du quartier : peut-il attraper des puces d’un autre chat ?', a: 'Oui. Sur les chiens comme sur les chats, la puce du chat représente plus de 90 % des spécimens trouvés, et un matou du voisinage suffit à la transmettre. S’il chasse les mulots, le risque augmente encore, les rongeurs portant eux aussi des puces.' },
    { q: 'Comment préparer mon logement avant votre passage ?', a: 'Aspirez soigneusement tous les sols, dessous des meubles et bas des plinthes compris, puis jetez le sac dans une poubelle extérieure. Passez en machine à 60 °C plaids, housses et coussin de l’animal. Dégagez les sols et prévoyez le rendez-vous chez le vétérinaire.' },
    { q: 'Après le traitement, quand peut-on rentrer chez soi ?', a: 'Dès que les surfaces sont sèches ; l’heure exacte dépend du produit, et le technicien vous la donne sur place. Les animaux patientent dehors ou chez un proche, et l’aquarium se couvre, pompe à air arrêtée.' },
    { q: 'Je vois encore des puces une semaine après votre venue : est-ce un échec ?', a: 'Non. Des cocons antérieurs à notre passage s’ouvrent encore une quinzaine de jours ; pour l’université du Kentucky, voir quelques puces plusieurs semaines durant n’a rien d’anormal. Si l’activité persiste au-delà de **4 semaines**, rappelez votre **exterminateur** : nous revenons si besoin dans le cadre de la garantie 1 an.' },
    { q: 'Traiter seulement le chien ou le chat peut-il suffire ?', a: 'Non : environ 95 % de la population vit au sol, à l’état d’œuf, de larve ou de nymphe. Le soin vétérinaire protège l’animal, le traitement du logement vide le réservoir ; il faut les deux en même temps.' },
    { q: 'Les puces peuvent-elles transmettre une maladie ?', a: 'Oui, le ver plat **Dipylidium caninum** : chien ou chat s’infeste en avalant une puce en se léchant, et un enfant peut, à titre exceptionnel, être touché. Votre vétérinaire ou votre médecin vous conseillera.' },
    { q: 'Une bombe fumigène du commerce peut-elle faire l’affaire ?', a: 'Elle n’est pas conseillée contre les puces par l’université du Kentucky : le brouillard retombe sur le dessus des surfaces et atteint mal les larves blotties sous les meubles. Mieux vaut une pulvérisation dirigée vers chaque cachette.' },
    { q: 'Les puces meurent-elles en hiver ?', a: 'Non, pas sous un toit chauffé. Entre l’œuf et l’adulte, il faut de 12 à 174 jours, l’écart dépendant de la chaleur et de l’hygrométrie ; à l’intérieur, le chauffage entretient le cycle toute l’année.' },
    { q: 'Couvrez-vous aussi les communes qui touchent Limeil-Brévannes ?', a: 'Bien sûr, toutes les limitrophes : [Créteil](/puces/creteil), [Bonneuil-sur-Marne](/puces/bonneuil-sur-marne), [Boissy-Saint-Léger](/puces/boissy-saint-leger), [Villecresnes](/puces/villecresnes) et [Valenton](/puces/valenton). Les autres villes sont réunies sur la page [toutes nos villes du Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que faut-il envoyer pour recevoir un devis à Limeil-Brévannes ?', a: 'Par WhatsApp, une photo de l’insecte (collé sur un morceau de ruban adhésif), une des piqûres et une troisième du panier, en indiquant la superficie. Par téléphone, composez le **07 68 07 72 19** : la réponse est gratuite et sans engagement.' },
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
      titre: 'Se débarrasser des puces à Limeil-Brévannes (94450) : les points clés',
      points: [
        '**Tarif** : 120 € TTC minimum en appartement ; maison et annexes chiffrées gratuitement ([tarifs](/tarifs/puces)).',
        '**Réservoir** : le sol et les textiles, qui abritent près de 95 % des puces d’une maison.',
        '**Origines à Limeil-Brévannes** : chat ou chien du foyer, faune de la forêt de la Grange, souris des combles, logement resté vide.',
        '**Méthode** : pulvérisation professionnelle qui bloque la croissance des larves, complétée par la vapeur sèche.',
        '**Chien ou chat** : confié au vétérinaire en parallèle.',
        '**Suivi** : quinze jours d’aspirateur, puis retour si besoin pendant l’année de garantie.',
        '**Urgence** : 7j/7, en soirée et le week-end, voiture sans logo sur demande.',
      ],
    },
    barometre: 'Taille de l’adulte, longueur du saut, ponte quotidienne, durée du cycle, répartition entre œufs, larves, cocons et adultes : tous ces repères chiffrés s’appuient sur les références publiques listées en bas de page. Le détail de notre protocole est expliqué sur la page [désinsectisation anti-puces](/services/puces).',
    interventionNote: 'Pour saisir pourquoi nous visons le sol avant l’animal, lisez [comment une puce passe de l’œuf à l’adulte](/blog/cycle-de-vie-puce) : l’essentiel du travail se joue dans les fibres et les fentes.',
    methodes: {
      titre: 'Élimination des puces à Limeil-Brévannes : quatre stades, cinq leviers',
      intro: 'Aucun outil ne vient à bout de tous les stades à lui seul : les œufs roulent au sol, les larves fuient la lumière, les cocons font écran, les adultes bondissent. Nous combinons donc plusieurs leviers.',
      items: [
        { t: 'Insecticide à régulateur de croissance', x: 'Appliqué par nos techniciens Certibiocide sur sols et textiles, il élimine les adultes et interrompt la croissance des stades immatures.' },
        { t: 'Vapeur sèche', x: 'Pour les canapés, matelas, coussins et couchages, sans les détremper.' },
        { t: 'Aspiration quotidienne', x: 'Très utile contre les œufs, moins contre les larves (15 à 27 % retirées) : elle accompagne le produit, sans le remplacer.' },
        { t: 'Lavage à 60 °C', x: 'Couverture du chien, coussin du chat, plaids et housses passent en machine avant notre venue.' },
        { t: 'Pas de fumigène', x: 'L’université du Kentucky ne le juge pas adapté aux puces ; une pulvérisation ciblée atteint mieux les cachettes.' },
      ],
    },
    pourquoi: {
      titre: 'Limeil-Brévannes : les atouts de notre société de désinsectisation face aux puces',
      items: [
        { t: 'Un tarif annoncé', x: 'Le prix d’un appartement démarre à 120 € TTC ; une maison est chiffrée sans frais à partir de vos photos.' },
        { t: 'L’origine recherchée', x: 'Animal, faune de la forêt, rongeur des combles, cave d’immeuble ou logement vacant : nous traitons la cause, pas seulement les piqûres.' },
        { t: 'Appartement ou pavillon', x: 'Du deux-pièces de Saint-Martin à la maison du plateau avec garage et abri, la méthode s’adapte au logement.' },
        { t: 'Techniciens Certibiocide', x: 'Produits professionnels, gestes maîtrisés, consignes écrites pour la famille.' },
        { t: 'Discrétion', x: 'Véhicule banalisé sur simple demande.' },
        { t: 'Garantie 1 an', x: 'Un an de suivi, avec retour si besoin et un document écrit à présenter au bailleur ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Limeil-Brévannes : préparer votre logement avant le traitement',
      faire: [
        'Aspirer chaque pièce à fond, recoins et dessous de lit compris, et sortir le **sac** de la maison aussitôt.',
        'Faire tourner à **60 °C** draps, housses, plaids et coussin de l’animal.',
        'Caler le rendez-vous du **vétérinaire** sur la date de notre passage.',
        'Ramasser jouets, chaussures et objets qui encombrent les **sols**.',
        'Laisser libre l’accès à la **cave**, au garage, aux combles ou à la remise.',
      ],
      eviter: [
        'Allumer un **fumigène** du commerce.',
        'Lessiver les sols à l’eau la **veille** du rendez-vous.',
        'Déplacer le **panier** de l’animal avant l’inspection.',
        'Laisser l’animal sans **soin vétérinaire** pendant l’opération.',
        'Stocker le linge sale au **sous-sol** ou au garage avant lavage.',
      ],
      note: 'Pour un panorama complet de cet insecte, notre dossier [tout savoir sur les puces](/blog/puces-tout-savoir) répond aux questions que l’on se pose d’ordinaire ; une photo de vos piqûres suffit ensuite pour lever le doute.',
    },
    tarifsIntro: 'Plusieurs critères fixent le coût d’un traitement anti-puces à Limeil-Brévannes : superficie, nombre d’étages, pièces où vit l’animal, annexes à couvrir (cave, garage, combles, abri). Le chiffre vous est communiqué avant tout déplacement, par écrit ou au téléphone.',
    garantie: {
      titre: 'Limeil-Brévannes : que couvre notre garantie si des puces reviennent ?',
      paras: [
        'Les puces aperçues dans les quinze jours qui suivent sortent de cocons formés avant notre venue ; selon l’université du Kentucky, il reste normal d’en croiser quelques-unes sur plusieurs semaines. Continuez à aspirer chaque jour.',
        'Si l’activité dépasse **4 semaines**, un nouveau passage peut s’imposer. Pendant un an, nous revenons pour identifier la source qui relance les éclosions (chien sans protection, souris, matou du voisinage, sous-sol oublié) et refaisons un traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Puces à Limeil-Brévannes : notre offre pour bailleurs, syndics et professionnels',
      intro: 'Résidences, copropriétés, logements remis en location, métiers liés aux animaux : nous chiffrons sur devis et rédigeons un compte rendu après chaque passage.',
      items: [
        { t: 'Bailleurs', x: 'Remise en état avant l’arrivée du locataire suivant si l’ancien vivait avec un chien ou un chat, justificatif fourni.' },
        { t: 'Syndics et gestionnaires', x: 'Inspection des caves, parkings et locaux communs, puis traitement coordonné des parties communes et des appartements touchés.' },
        { t: 'Métiers des animaux', x: 'Toiletteurs, pensions, éducateurs canins : interventions programmées hors des heures d’accueil.' },
        { t: 'Locations meublées', x: 'Traitement rapide entre deux séjours, pour éviter qu’un voyageur ne découvre des piqûres.' },
      ],
    },
    prevention: {
      titre: 'Empêcher le retour des puces à Limeil-Brévannes',
      items: [
        { t: 'Une protection continue pour l’animal', x: 'Antiparasitaire prescrit par le vétérinaire, renouvelé sans trou, hiver compris.' },
        { t: 'Le couchage lavé régulièrement', x: 'Couverture et coussin passés à 60 °C, panier aspiré chaque semaine.' },
        { t: 'Des combles et une cave fermés aux rongeurs', x: 'Sans souris dans la maison, plus de puces apportées par elles.' },
        { t: 'Un jardin dégagé', x: 'Bas des haies tondu, niche au soleil, dessous de terrasse fermés aux chats errants.' },
        { t: 'Un contrôle avant d’emménager', x: 'Un logement vacant dont l’ancien occupant avait un animal mérite une vérification, voire un traitement préventif.' },
      ],
    },
    urgence: {
      titre: 'Puces à Limeil-Brévannes (94450) en urgence : une société de désinsectisation disponible 7j/7',
      paras: [
        'Nourrisson piqué, nuits blanches, emménagement prévu dans quelques jours : ces **urgences** passent devant, y compris le soir et le week-end.',
        'Pour réserver, une photo sur WhatsApp ou un coup de fil au **07 68 07 72 19**. Votre **exterminateur de puces** arrive avec le pulvérisateur, le produit et le générateur de vapeur : tout le logement est pris en charge au cours de la même visite.',
      ],
    },
    mairieNote: 'À Limeil-Brévannes, un terrain à l’abandon ou un bâtiment inoccupé qui attire chats errants et rongeurs peut être signalé à la **mairie**, chargée de la salubrité publique. Dans une copropriété ou une résidence, adressez-vous en priorité au **syndic** ou au bailleur.',
  },
}

export default fiche
