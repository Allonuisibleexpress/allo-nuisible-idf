// Puces à Santeny : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/santeny.txt (extrait Wikipédia : plateau briard, forêt de Notre-Dame,
// Réveillon, logement 2020, transports, histoire, patrimoine) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
// Limitrophes confirmés par les articles Wikipédia des communes voisines (maquettes/outils/derat-blocs/wiki/) :
// Marolles-en-Brie, Villecresnes, La Queue-en-Brie, Mandres-les-Roses.
// Écarté : les personnes citées par Wikipédia (seigneurs, ministre, grand-duc, architecte, écrivain), le château de Choigny
// (cité uniquement à propos d’une personne), le nom du collège, les montants anciens de l’histoire de la commanderie.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94070', 'Santeny')
const WIKI = wiki('Santeny', 'plateau briard, forêt de Notre-Dame, Réveillon, logements en 2020, transports, commanderie, fief de Montanglos, lavoir, église')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Maison ancienne du vieux village, pavillon avec jardin sur l’allée de Villemenon, terrain qui longe le Réveillon ou bute sur la forêt de Notre-Dame : à Santeny, plus de trois logements sur quatre sont des maisons avec leur bout de terrain, et les puces savent en profiter. Nous trouvons par où elles sont entrées, puis notre traitement les poursuit jusque dans les lattes du plancher.',
  societe: {
    titre: 'Société de désinsectisation à Santeny (94440) : la maison d’abord, l’animal chez le vétérinaire',
    paras: [
      'Vous avez peut-être déjà essayé le collier, la pipette, le shampoing. Le répit ne dure pas, car le problème principal n’est pas sur le chat : chez un animal infesté, une minorité de puces vit dans la fourrure, l’essentiel grandit dans la maison, à l’état d’œufs, de larves et de cocons. Voilà la cible prioritaire du traitement mené par notre **société de désinsectisation**, en accord avec le soin prescrit par votre vétérinaire.',
      'Santeny s’étend sur **10,03 km²** pour **3 913 habitants** (Insee), soit une densité de **390 habitants au km²**. Wikipédia la rattache au plateau briard, en Brie française ; la forêt de Notre-Dame la borde au nord et le Réveillon la traverse. En 2020, **76,9 %** des logements étaient des maisons individuelles. Jardins, niches, abris, haies, lisières : chats et petite faune y circulent librement, et les puces avec eux.',
      'Depuis **Saint-Maurice**, nos techniciens **Certibiocide** rejoignent Santeny par la RN 19, tous les jours, samedi et dimanche compris, jusqu’en soirée. Quand un rongeur a apporté les puces, la suite se joue avec la [dératisation à Santeny](/deratisation/santeny) ou la lutte contre les [souris à Santeny](/souris/santeny). Des boutons en rang sur le haut du corps au réveil ? Il pourrait s’agir d’un autre insecte : voyez notre page [punaises de lit à Santeny](/punaises-de-lit/santeny).',
    ],
  },
  chiffres: [
    { valeur: '390 hab/km²', texte: 'à Santeny (3 913 habitants sur 10,03 km²) : un territoire aéré, fait de maisons, de jardins et d’espaces boisés, où un chat errant a de la place pour rôder.', source: GEO },
    { valeur: '76,9 %', texte: 'des logements de Santeny étaient des maisons individuelles en 2020, selon Wikipédia : niches, abris et dessous de terrasse font partie du terrain à inspecter.', source: WIKI },
    { valeur: '+ de 90 %', texte: 'des puces prélevées sur nos chiens comme sur nos chats sont des puces du chat : votre chien peut donc très bien hériter des parasites d’un matou du voisinage.', source: WIKI_CATFLEA },
    { valeur: '12 à 174 jours', texte: 'séparent la ponte de l’émergence de l’adulte, la température et l’hygrométrie décidant du tempo : au jardin, le rythme suit les saisons ; sous un toit chauffé, il ne faiblit pas en hiver.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Santeny : vieux village, Montanglos, forêt, Réveillon et Villemenon, cinq visages',
    intro: 'Sur plus de dix kilomètres carrés, Santeny passe du bourg ancien aux lisières de la forêt de Notre-Dame, des berges du Réveillon aux chemins herbeux bordés de haies. À chaque décor correspond une manière différente, pour les puces, d’arriver jusqu’à votre salon.',
    zones: [
      {
        nom: 'Le vieux village et la cour du Lavoir',
        texte: 'Ruelles bordées de maisons anciennes, rosiers grimpants, lavoir communal de 1881, église Saint-Germain entièrement reconstruite en 1880 à la place d’un édifice bien plus ancien : le cœur de Santeny a gardé son caractère villageois. Wikipédia rappelle aussi qu’à partir de 1875 la population diminua avec la disparition des vignes, malgré la reconversion dans la culture de la rose. Dans une maison de cette époque, les planchers, les escaliers et les caves offrent aux larves de puces des interstices que l’aspirateur ne vide jamais complètement : notre traitement les atteint un par un.',
        photo: photoVille('santeny', 'cour-du-lavoir.jpg', 'Ruelle bordée de maisons anciennes et de rosiers rouges dans le vieux village de Santeny', 'La **cour du Lavoir**, dans le vieux village : une maison de cet âge réserve aux larves bien des recoins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Lavoir_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Montanglos et les anciennes propriétés',
        texte: 'Le village possédait plusieurs fiefs, dont celui de **Montanglos**, dont le portail reste visible, note Wikipédia. Autre trace de ce passé, la maison dite **la Commanderie** perpétue le souvenir des Templiers, puis des Hospitaliers, qui tinrent ici une commanderie fortifiée ; la propriété actuelle, donnant sur rue, date du XVIIIe siècle. Ces grandes parcelles cachent remises, granges et murs épais, appréciés des chats et des rongeurs. Une vieille dépendance où dort un animal, un grenier visité par des souris : deux points de départ classiques pour des puces qui gagnent ensuite la maison.',
        photo: photoVille('santeny', 'portail-montenglos.jpg', 'Le vieux portail en bois du manoir de Montanglos à Santeny, entre deux piliers de pierre', 'Le **portail de Montanglos** : remises et greniers des vieux domaines accueillent parfois chats et souris, avec leurs puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_Manoir_Montenglos_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Forêt de Notre-Dame et mare aux Renards',
        texte: 'Au nord, la **forêt de Notre-Dame** borde la commune, et la **mare aux Renards** s’y cache sous les arbres. La forêt n’est pas dangereuse en elle-même ; les berges humides des mares, les fourrés et les terriers abritent cependant des animaux sauvages, qui figurent pour le NPIC au nombre des porteurs potentiels de puces. Un chien sans protection à jour qui s’attarde dans ces recoins revient parfois avec des passagers. Contrôlez le pelage après la balade, surtout en été.',
        photo: photoVille('santeny', 'mare-aux-renards.jpg', 'La mare aux Renards en forêt de Notre-Dame à Santeny, entourée d’arbres aux couleurs d’automne', 'La **mare aux Renards**, en forêt de Notre-Dame : autour des points d’eau, la faune sauvage peut transporter des puces.', 'Romain.D.C', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Mare_aux_renards_-_panoramio.jpg'),
      },
      {
        nom: 'Le Réveillon et son pont de pierre',
        texte: 'Le **Réveillon** traverse Santeny ; on le voit passer sous un pont de pierre près de l’**avenue du Général-Leclerc**. Les jardins qui descendent vers la rivière peuvent garder des zones ombragées et humides, celles que les jeunes puces préfèrent au plein soleil (NPIC). Les berges peuvent aussi héberger des rongeurs, susceptibles de remonter jusqu’à un abri de jardin ou un sous-sol. Pour une maison proche de l’eau, le traitement s’étend donc, si besoin, à la cave, au garage et aux dépendances, en plus des pièces de vie.',
        photo: photoVille('santeny', 'riviere-reveillon.jpg', 'La rivière du Réveillon sous un pont de pierre à Santeny', 'Le **Réveillon** sous son pont de pierre : sur les berges ombragées, les jeunes stades de la puce échappent au dessèchement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_R%C3%A9veillon_pr%C3%A8s_Avenue_G%C3%A9n%C3%A9ral_Leclerc_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Allée de Villemenon, entre haies et clôtures',
        texte: 'L’**allée de Villemenon**, chemin herbeux bordé de haies et de clôtures, porte le nom d’une ancienne seigneurie mentionnée par Wikipédia. Ce genre de passage relie les jardins entre eux : les chats l’empruntent, et l’herbe haute au pied des haies reste fraîche longtemps. Un animal qui s’y couche peut y perdre des œufs. Si votre chien aime explorer ce type de sentier, vérifiez sa protection et tondez ras le bas de votre propre haie.',
        photo: photoVille('santeny', 'villemenon.jpg', 'L’allée de Villemenon, chemin herbeux bordé de haies et de clôtures à Santeny', 'L’**allée de Villemenon** : au pied des haies, l’herbe fraîche peut garder des œufs de puces laissés par un chat de passage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Villemenon_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Santeny : les identifier en un coup d’œil',
    intro: 'Les puces se laissent rarement observer à loisir. Ce qu’on remarque : un animal qui se gratte la nuque, un minuscule point noir qui saute du tapis, une série de boutons aux mollets. Voici de quoi les reconnaître ; pour une confirmation gratuite, envoyez-nous une photo par WhatsApp.',
    items: [
      {
        nom: 'L’adulte : petit, brun, plat',
        texte: 'De 1 à 3 mm de long, brun foncé, sans ailes, elle est aplatie de droite à gauche pour mieux se glisser dans le pelage (NPIC). Sa détente la hisse à **18 cm** et l’envoie **33 cm** plus loin. Côté ponte, une femelle de l’espèce du chat dépose quelque **25 œufs** quotidiens, soit de 1 000 à 2 000 sur l’ensemble de son existence. Les adultes ne pèsent que **5 %** du total : apercevoir quelques puces, c’est deviner une colonie bien installée dans les sols.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : dans une maison de Santeny, elle bondit du panier aux chevilles des habitants.' },
      },
      {
        nom: 'La larve : un ver blanc qui fuit le jour',
        texte: 'Blanchâtre, sans pattes, allongée, elle reste dans la pénombre : dessous de commode, fond de corbeille, fibres d’un tapis, fentes d’un parquet. Plus d’un tiers des effectifs (**35 %**) se trouve à ce stade. Si l’aspirateur emporte l’essentiel des œufs d’une moquette, il laisse sur place de 73 à 85 % des larves (il n’en capte que **15 à 27 %**) : pour elles, rien ne remplace l’application d’un produit au sol.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : chez un Santenois, elle se développe à l’abri de la lumière, au ras du sol.' },
      },
      {
        nom: 'Le cocon : invisible et patient',
        texte: 'Avant de devenir adulte, la larve s’emballe dans un **cocon** que poussière et débris rendent indiscernable au pied d’une plinthe. Dans une pièce fraîche, l’insecte peut s’y tenir tranquille une année entière, **12 mois** au plus (université de Californie). Les entomologistes du Kentucky ajoutent qu’un logement sans occupant peut retenir ses adultes jusqu’au retour d’une présence humaine : un bien remis en location pique alors dès le premier soir.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** au bas d’un mur : à Santeny, un logement resté vacant peut en abriter jusqu’à l’arrivée du locataire suivant.' },
      },
      {
        nom: 'Les piqûres : groupées, aux chevilles',
        texte: 'Plusieurs boutons rouges rapprochés, qui grattent, en bas des jambes : la puce saute au plus près du sol. Sur un enfant qui joue par terre, on en trouve parfois plus haut. Un doute avec une piqûre de moustique ou de punaise de lit ? Nos repères pour [différencier puce, punaise de lit et moustique](/blog/piqures-punaise-puce-ou-moustique-difference) vous aideront ; une rougeur qui s’étend mérite d’être montrée à un professionnel de santé.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : à Santeny, ce sont les mollets et les chevilles qui paient le prix fort.' },
      },
    ],
  },
  local: {
    titre: 'Puces à Santeny : maisons, forêt, rivière et logements vides, ce qui se joue au quotidien',
    paras: [
      'Une commune de maisons, d’abord. Avec plus de trois logements sur quatre en maison individuelle en 2020, selon Wikipédia, Santeny vit au rythme des jardins. Chats du quartier qui passent d’une clôture à l’autre, niche au fond du terrain, abri à outils entrouvert, dessous de terrasse en bois : les puces d’un animal de passage tombent au sol là où il se repose, et les larves y grandissent si l’endroit est ombragé et frais. Selon le NPIC, une exposition au soleil assèche les jeunes stades ; un coin sombre et humide, à l’inverse, leur sert de nurserie.',
      'La forêt et la rivière, ensuite. Au nord, la forêt de Notre-Dame et ses mares ; au cœur de la commune, le Réveillon. Ces milieux humides et boisés abritent une faune sauvage et des rongeurs, deux sources possibles de puces (NPIC). Un jardin en lisière ou au bord de l’eau n’est pas condamné pour autant, mais il demande quelques précautions : animal protégé, abris fermés, bas des haies dégagé, tas de bois surélevé.',
      'Les rongeurs, aussi. Terres briardes, jardins et bois offrent aux souris de quoi vivre, et certaines finissent par s’abriter dans un garage, un sous-sol ou un grenier. Qu’une d’elles y amène des puces, et la famille se fait piquer sans posséder le moindre animal. Notre article [puces chez soi sans animal : les explications](/blog/puces-maison-sans-animal) détaille ces cas ; si des crottes confirment la présence de rongeurs, la [dératisation à Santeny](/deratisation/santeny) complète le traitement.',
      'Les logements vides, enfin. En 2020, **4,6 %** des logements de Santeny étaient vacants, d’après Wikipédia. Quand le dernier occupant vivait avec un chat, l’appartement fermé conserve ses cocons intacts, et les adultes attendent l’arrivée de nouveaux occupants pour sortir (université du Kentucky). Avant d’emménager, ou au retour d’une longue absence, ouvrez l’œil : de petits boutons sur les jambes au bout d’une nuit ou deux doivent alerter.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Santeny (94440) : ce qui se passe, étape par étape',
    etapes: [
      { t: 'L’échange préalable', x: 'Animal ou non, date d’arrivée, absence récente, chat errant dans le jardin, meuble acheté d’occasion, bruits au grenier : quelques questions suffisent à cerner l’origine probable. Envoyez un cliché de l’insecte, de vos boutons ou de la corbeille : nous validons l’identification et indiquons le coût du traitement, **dès 120 € TTC** en appartement, établi sur devis pour une maison ([tarifs du traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection de la maison et des annexes', x: 'Une fois chez vous, notre technicien observe d’abord la couche de l’animal, puis la maison telle qu’il la parcourt : canapé, chambres, escalier. À Santeny, il inspecte aussi la cave, le garage, l’abri de jardin, la niche et, si possible, le grenier, à la recherche de rongeurs. Rainures de parquet, plinthes et dessous de meubles sont examinés à la lampe.' },
      { t: 'L’application du produit et de la vapeur', x: 'Un **insecticide professionnel avec régulateur de croissance** est pulvérisé sur les sols, les plinthes, les tapis et les tissus : les adultes sont éliminés, les œufs et les larves ne terminent pas leur développement. La **vapeur sèche** traite en complément les canapés, coussins et couchages. Le vétérinaire s’occupe de votre animal, pas nous : nous calons simplement nos dates.' },
      { t: 'Les deux semaines qui suivent', x: 'Des puces vont encore éclore des cocons déjà formés : c’est normal et attendu (université de Californie). Aspirez quotidiennement, ou à défaut un jour sur deux, et videz le sac hors de la maison. Si des puces sautent encore après **4 semaines**, la **garantie 1 an** prévoit notre retour **si besoin**. Vous gardez un certificat d’intervention, à produire devant un propriétaire ou une copropriété.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Santeny (94440) : cinq cas de figure et nos solutions',
    cas: [
      { t: 'Le locataire piqué dès son arrivée', x: 'L’appartement était vide depuis plusieurs mois ; l’ancien occupant avait un chat. Au bout de deux nuits, le nouveau locataire a les chevilles couvertes de boutons. Nous traitons l’ensemble des sols, remettons une attestation, et le locataire peut solliciter son propriétaire, tenu de fournir un logement sans parasites.' },
      { t: 'Le chien de retour de forêt', x: 'Promenade quotidienne en forêt de Notre-Dame, protection oubliée depuis deux mois : le chien rapporte des puces qui envahissent sa corbeille, puis le sofa. Côté animal, le vétérinaire relance la protection ; côté maison, nous traitons chaque pièce, et un rappel de calendrier évite la récidive.' },
      { t: 'Les souris du grenier d’une maison ancienne', x: 'Pas d’animal, mais des piqûres répétées dans une chambre sous les toits d’une maison du vieux village. Des traces de souris au grenier expliquent tout. Chambre et grenier sont désinsectisés, après quoi la lutte contre les [souris à Santeny](/souris/santeny) supprime la source.' },
      { t: 'La niche au fond du jardin', x: 'Le chien dort dans une niche en bois, au fond d’un terrain ombragé qui descend vers le Réveillon. Les puces s’y multiplient, puis gagnent la maison. Notre traitement couvre la niche, ses abords et l’intérieur ; nous conseillons ensuite de déplacer la niche vers un endroit plus ensoleillé.' },
      { t: 'Le fauteuil chiné', x: 'Un fauteuil acheté dans un vide-grenier, installé dans le salon : quelques semaines plus tard, piqûres et petites bêtes noires qui sautent. Le traitement porte d’abord sur le salon et le fauteuil, passé à la vapeur sèche, puis s’étend à toutes les pièces par précaution.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Santeny : propriétaire occupant, bailleur ou syndic, qui finance ?',
    paras: [
      'Wikipédia relève à Santeny **75,6 %** d’habitants propriétaires du logement qu’ils occupent, quand la moyenne du Val-de-Marne s’établit à 44,8 % : pour trois foyers sur quatre, la question est vite tranchée, l’occupant règle lui-même son traitement. Pour les autres, le droit du logement s’applique.',
      'Côté location, le texte de référence reste l’article 6 de la loi de 1989 sur les rapports locatifs (loi du 6 juillet) : le logement loué ne doit héberger ni nuisibles ni parasites. Service-public.fr, dans sa fiche sur la décence, va dans le même sens. Un locataire qui découvre des puces à l’emménagement peut donc demander au **propriétaire** de prendre en charge la désinsectisation ; écrivez-lui vite, photos et date d’arrivée en pièces jointes. Une infestation apparue après des mois, à cause de votre propre chien ou chat, reste en principe à votre charge.',
      'Dans un immeuble en copropriété, une source située dans une cave ou un local commun relève du **syndic**, qui fait traiter les parties communes ; cette dépense fait partie des **charges récupérables**. Nous consignons sur l’attestation les lieux désinsectisés et la cause relevée ; l’article [locataire, bailleur, syndic : qui paie face aux nuisibles](/blog/nuisibles-location-copropriete-qui-paie) approfondit la question.',
    ],
  },
  faq: [
    { q: 'Quel prix pour se débarrasser des puces à Santeny ?', a: 'Le tarif d’un appartement débute **à 120 € TTC**. Pour une maison, avec cave, garage, niche ou abri de jardin, le devis est gratuit, établi sur photos ou par téléphone ([nos tarifs](/tarifs/puces)).' },
    { q: 'Intervenez-vous en urgence à Santeny le dimanche ou en soirée ?', a: 'Oui, sept jours sur sept, soirées comprises. Nous partons de Saint-Maurice par la RN 19. Signalez-nous un nourrisson, une personne âgée ou un emménagement imminent : nous en tenons compte pour l’horaire.' },
    { q: 'Ma maison du vieux village a des planchers anciens et une cave : le traitement est-il plus long ?', a: 'Plus minutieux surtout : les larves et les cocons se logent entre les lames, dans les marches et au bas des murs. Le technicien insiste sur chaque fente, cave comprise si l’animal y descend. Ensuite, un embout fin d’aspirateur passé régulièrement termine le travail.' },
    { q: 'Je promène mon chien en forêt de Notre-Dame, près de la mare aux Renards : risque-t-il des puces ?', a: 'Le risque vient de la faune sauvage qui vit sur les berges et dans les fourrés, pas du chemin. Avec un antiparasitaire renouvelé à temps, votre chien est bien protégé ; examinez quand même son pelage au retour, surtout l’été.' },
    { q: 'Notre jardin descend vers le Réveillon : sommes-nous plus exposés ?', a: 'Les jeunes puces se dessèchent au soleil et survivent mieux à l’ombre humide (NPIC). Un fond de jardin frais, une niche ou un abri peu aérés leur conviennent. Dégagez ces coins, et surveillez les traces de rongeurs près des berges.' },
    { q: 'J’habite l’un des appartements de Santeny : le traitement se passe-t-il différemment ?', a: 'La méthode est la même, sur une surface plus réduite : sols, plinthes, tapis, textiles, couchage de l’animal. Si plusieurs voisins sont piqués, prévenez le syndic : une source dans une cave ou un local commun est possible.' },
    { q: 'Nous vivons dans une ancienne propriété avec remises et grenier : faut-il tout traiter ?', a: 'Pas forcément : nous traitons les pièces de vie et les annexes où un animal dort ou où des rongeurs ont été repérés. L’inspection permet de cibler et d’épargner les bâtiments où rien ne justifie une intervention.' },
    { q: 'Les chemins herbeux comme l’allée de Villemenon peuvent-ils transmettre des puces à mon chien ?', a: 'Indirectement : un chat ou un animal sauvage qui se couche au pied d’une haie peut y laisser des œufs, et l’herbe fraîche protège les jeunes puces. Un antiparasitaire à jour couvre l’essentiel du risque.' },
    { q: 'Comment vos techniciens rejoignent-ils Santeny ?', a: 'Par la route : la commune est sur la RN 19, à deux kilomètres de la Francilienne, d’après Wikipédia ; nos techniciens s’y rendent avec tout le matériel, en véhicule banalisé sur demande.' },
    { q: 'Je viens de louer un logement resté vacant : pourquoi suis-je piqué ?', a: 'Les cocons laissés par l’animal de l’ancien occupant peuvent attendre l’arrivée de nouveaux habitants pour libérer les adultes (université du Kentucky). Photographiez les piqûres, prévenez le propriétaire par écrit et contactez-nous.' },
    { q: 'Mon chat chasse les mulots autour de la maison : peut-il ramener des puces ?', a: 'Oui, les rongeurs peuvent porter des puces (NPIC), et un chat chasseur est exposé. Maintenez sa protection toute l’année et lavez régulièrement son couchage à 60 °C.' },
    { q: 'Le chien dort dans une niche dehors : faut-il la traiter ?', a: 'Oui, sinon elle réinfestera la maison. Nous traitons la niche et ses abords ; lavez la couverture à 60 °C, et installez si possible la niche dans un endroit plus lumineux.' },
    { q: 'Combien de temps faut-il rester hors de la maison après le traitement ?', a: 'Le temps que les sols sèchent entièrement ; selon le produit utilisé, le technicien fixe avec vous l’heure du retour. Chien et chat patientent au jardin ou chez des proches ; pensez à couvrir l’aquarium et à couper son bulleur.' },
    { q: 'Pourquoi faut-il aspirer chaque jour après votre passage ?', a: 'Parce que des adultes continuent d’éclore pendant ces deux semaines et que des œufs restent dans les fibres : l’aspirateur les retire au fur et à mesure, pendant que le produit déposé au sol agit sur les nouvelles venues. L’université de Californie conseille un rythme quotidien, ou au pire d’un jour sur deux, durant ces deux semaines.' },
    { q: 'Un collier antipuces sur l’animal peut-il suffire ?', a: 'Non. Sur cent puces d’un foyer, quatre-vingt-quinze environ (**95 %**) peuplent les sols et les tissus ; un collier n’a aucune prise sur elles. Le collier ou la pipette, choisis avec le vétérinaire, complètent le traitement de la maison, sans le remplacer.' },
    { q: 'Les puces transmettent-elles des maladies ?', a: 'Elles peuvent transmettre le ténia **Dipylidium caninum** : l’animal se contamine en avalant une puce pendant sa toilette, un enfant de façon exceptionnelle. Au moindre doute, demandez conseil à votre vétérinaire ou à votre médecin.' },
    { q: 'Dix jours ont passé et des puces sautent encore : faut-il s’inquiéter ?', a: 'Non. Les cocons tissés avant notre arrivée continuent de libérer des adultes pendant une quinzaine, et pour l’université du Kentucky quelques retardataires sur plusieurs semaines n’ont rien d’anormal. Si l’activité dure plus de **4 semaines**, prévenez votre **exterminateur** : notre **garantie 1 an** prévoit un retour si besoin.' },
    { q: 'L’hiver, les puces disparaissent-elles d’elles-mêmes ?', a: 'Pas dans une maison chauffée. Dehors, le froid allonge le cycle, qui varie de 12 à 174 jours ; chez vous, le chauffage garde les sols tièdes et la colonie poursuit sa croissance si l’on ne fait rien.' },
    { q: 'Quelles communes autour de Santeny couvrez-vous ?', a: 'Les voisines immédiates : [Marolles-en-Brie](/puces/marolles-en-brie), [Villecresnes](/puces/villecresnes), [Mandres-les-Roses](/puces/mandres-les-roses) et [La Queue-en-Brie](/puces/la-queue-en-brie). Le reste du département est listé sur notre page [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que faut-il pour obtenir un devis à Santeny ?', a: 'Trois photos suffisent en général : une puce capturée avec un morceau d’adhésif, les boutons, la corbeille de l’animal. Indiquez la surface et le nombre de niveaux par WhatsApp, ou téléphonez au **07 68 07 72 19** : réponse gratuite, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_CATFLEA,
    WIKI_FELIS,
    WIKI_FLEA,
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
      titre: 'Se débarrasser des puces à Santeny (94440) : l’essentiel',
      points: [
        '**Budget** : appartement à partir de 120 € TTC ; maison, niche et dépendances chiffrées gratuitement ([tarifs](/tarifs/puces)).',
        '**Le réservoir** : l’habitat, qui concentre environ 95 % des puces d’un foyer.',
        '**Sources à Santeny** : chats des jardins, faune de la forêt et des berges, souris des greniers, logement vacant.',
        '**Méthode** : pulvérisation professionnelle qui stoppe la croissance des jeunes stades, puis vapeur sèche.',
        '**L’animal** : traité par le vétérinaire, au même moment que la maison.',
        '**Après** : quinze jours d’aspirateur ; nouvelle visite si besoin, la garantie 1 an couvrant douze mois.',
        '**Urgence** : chaque jour de la semaine, jusqu’en soirée ; voiture banalisée possible.',
      ],
    },
    barometre: 'Taille de l’insecte, hauteur du saut, ponte, durée de développement, part de chaque stade : tous ces chiffres renvoient aux références publiques citées plus bas. Pour notre méthode complète, consultez la page [désinsectisation contre les puces](/services/puces).',
    interventionNote: 'Pourquoi les sols comptent-ils plus que l’animal ? Réponse dans [de l’œuf à l’adulte, la vie d’une puce](/blog/cycle-de-vie-puce). Et si vous n’êtes pas sûr de l’insecte, notre questionnaire [identifier un nuisible](/identifier-nuisible) tranche en quelques clics.',
    methodes: {
      titre: 'Élimination des puces à Santeny : une réponse pour chaque stade',
      intro: 'L’adulte saute, la larve se cache, le cocon résiste, l’œuf tombe partout : notre traitement combine plusieurs outils, chacun pour une cible.',
      items: [
        { t: 'Produit à régulateur de croissance', x: 'Nos techniciens Certibiocide en couvrent sols et textiles : mort des adultes, arrêt du développement pour tout le reste.' },
        { t: 'Vapeur sèche', x: 'Elle traite canapés, coussins et couchages sans les mouiller, en appui du produit.' },
        { t: 'Aspiration rapprochée', x: 'Efficace sur les œufs, limitée sur les larves (15 à 27 %) : elle prépare et prolonge notre passage.' },
        { t: 'Lavage à 60 °C', x: 'Draps, plaids, housses, couverture de la niche et coussin de l’animal, avant notre arrivée.' },
        { t: 'Pas de fumigène', x: 'Inadapté aux puces d’après l’université du Kentucky : une pulvérisation dirigée vers les cachettes fait mieux le travail.' },
      ],
    },
    pourquoi: {
      titre: 'Santeny : ce qui distingue notre société de désinsectisation contre les puces',
      items: [
        { t: 'Le prix avant la visite', x: 'Un appartement à partir de 120 € TTC, une maison estimée gratuitement d’après vos photos.' },
        { t: 'La cause recherchée', x: 'Chat errant, faune de la forêt, rongeur du grenier, logement vacant : nous traitons l’origine, pas seulement les symptômes.' },
        { t: 'Maison et annexes', x: 'Pièces de vie, cave, garage, niche, abri : le traitement ne laisse rien de côté quand l’animal y vit.' },
        { t: 'Certibiocide', x: 'Techniciens certifiés, produits professionnels, consignes écrites pour la famille.' },
        { t: 'Discrétion', x: 'Véhicule sans inscription à la demande.' },
        { t: 'Garantie 1 an', x: 'Douze mois pendant lesquels nous revenons si besoin, avec un justificatif pour votre bailleur ou votre syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Santeny : préparer le traitement',
      faire: [
        'Aspirer partout, dessous des meubles et plinthes compris, puis mettre le **sac** à la poubelle dehors.',
        'Mettre en machine, programme **60 °C**, draps, plaids, couverture de la niche et coussin du chat.',
        'Organiser le soin de l’animal chez le **vétérinaire** à la même date.',
        'Libérer les **sols** des objets qui y traînent.',
        'Donner accès à la **cave**, au garage, à l’abri et à la niche.',
      ],
      eviter: [
        'Les **fumigènes** du commerce.',
        'Le lavage des sols à l’eau abondante la **veille**.',
        'Le déplacement du **panier** ou de la niche avant notre venue.',
        'Un animal laissé sans **soin vétérinaire** pendant l’opération.',
        'Le rangement du linge à traiter dans la **cave** ou le garage.',
      ],
      note: 'Pour une vue d’ensemble sur cet insecte, notre guide [les puces, tout savoir](/blog/puces-tout-savoir) est un bon point de départ ; une photo de vos boutons nous permettra ensuite de confirmer.',
    },
    tarifsIntro: 'À Santeny, le coût d’un traitement anti-puces varie avec la taille du logement, ses niveaux, les pièces où l’animal a ses habitudes et les annexes à couvrir (cave, garage, niche, abri). Le montant vous parvient avant toute visite, par message ou au téléphone.',
    garantie: {
      titre: 'Puces toujours présentes après notre intervention à Santeny ? La garantie s’applique',
      paras: [
        'Les puces repérées dans la quinzaine qui suit proviennent de cocons antérieurs à notre venue ; selon l’université du Kentucky, en observer quelques-unes sur plusieurs semaines reste banal. Gardez le cap sur l’aspiration.',
        'Une activité qui se prolonge au-delà de **4 semaines** peut appeler un autre passage. Douze mois durant, nous revenons : nous cherchons ce qui alimente l’infestation (animal non traité, rongeur, chat errant, annexe oubliée), puis nous renouvelons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et professionnels de Santeny : les puces traitées dans les règles',
      intro: 'Logements loués, petites copropriétés, activités liées aux animaux : chaque intervention donne lieu à un rapport écrit, sur devis.',
      items: [
        { t: 'Bailleurs', x: 'Un passage avant l’arrivée du nouveau locataire si le précédent vivait avec un animal, preuve écrite à l’appui.' },
        { t: 'Syndics', x: 'Visite des caves et des locaux pour localiser l’origine, puis désinsectisation simultanée des espaces communs et des appartements atteints.' },
        { t: 'Professionnels des animaux', x: 'Toiletteurs, pensions, élevages : créneaux choisis en dehors de l’ouverture au public.' },
        { t: 'Écoles et équipements', x: 'Écoles des 40-Arpents, collège, salles communales : intervention calée sur les vacances scolaires.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des puces à Santeny',
      items: [
        { t: 'Protéger l’animal toute l’année', x: 'Une protection prescrite et appliquée sans interruption, décembre compris.' },
        { t: 'Fermer les dessous de terrasse et d’abri', x: 'Les chats errants et la faune ne peuvent plus s’y installer.' },
        { t: 'Ensoleiller les coins de repos', x: 'Niche et coussins d’extérieur au soleil, bas des haies dégagé.' },
        { t: 'Calfeutrer cave, garage et grenier', x: 'Sans rongeurs à l’intérieur, pas de puces apportées par eux.' },
        { t: 'Vérifier avant d’emménager', x: 'Un logement vacant après un occupant qui avait un animal mérite un contrôle, voire un traitement avant l’emménagement.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Santeny (94440) : notre société de désinsectisation intervient 7j/7',
      paras: [
        'Bébé couvert de piqûres, impossible de dormir, déménagement en cours : nous donnons la priorité à ces **urgences**, le soir et le week-end inclus.',
        'Un message WhatsApp avec photo ou un appel au **07 68 07 72 19** suffit pour caler l’intervention. Votre **exterminateur de puces** se présente équipé du pulvérisateur, du produit et du générateur de vapeur : la maison entière est traitée lors du même rendez-vous.',
      ],
    },
    mairieNote: 'À Santeny, si un terrain abandonné ou une maison inoccupée du voisinage attire chats errants et rongeurs, la **mairie** peut être prévenue : elle est chargée de la salubrité sur la commune. En copropriété, adressez-vous d’abord au **syndic**.',
  },
}

export default fiche
