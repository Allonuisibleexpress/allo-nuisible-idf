// Puces à Charenton-le-Pont : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/charenton-le-pont.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94018', 'Charenton-le-Pont')
const WIKI_C = wiki('Charenton-le-Pont', 'superficie, densité, logement en 2021, logements sociaux, cinq quartiers, confluent, voie ferrée et A4, carrières, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'À Charenton-le-Pont, 97,8 % des logements sont des appartements : les puces y vivent dans les parquets, les tapis et les canapés bien plus que sur le chien ou le chat. Entre le bois de Vincennes, les caves creusées sur d’anciennes carrières et les quais de la Marne, nous cherchons d’abord d’où elles viennent, puis nous traitons le logement entier.',
  societe: {
    titre: 'Société de désinsectisation à Charenton-le-Pont (94220) : contre les puces, c’est l’appartement qu’il faut traiter',
    paras: [
      'Sur **1,85 km²**, Charenton-le-Pont loge **28 830 habitants** (Insee), soit plus de 15 500 personnes au kilomètre carré. D’après Wikipédia, cinq communes seulement sont moins étendues dans le Val-de-Marne, et elle figure parmi les communes les plus denses du département ; en 2021, **97,8 %** des logements étaient des appartements et **1,7 %** des maisons. Chats et chiens y vivent sur des sols chauffés, propices aux œufs et aux larves.',
      'Dans un logement infesté, l’animal ne porte qu’environ **5 %** des puces ; les **95 %** restants occupent la maison sous forme d’œufs, de larves et de cocons (Wikipédia, puce du chat). Soigner le chat sans traiter le parquet laisse ce stock intact. Notre **société de désinsectisation** prend donc en charge les sols et les textiles, pendant que votre vétérinaire soigne l’animal.',
      'Notre base se trouve à **Saint-Maurice**, la commune qui touche Charenton à l’est : nos techniciens **Certibiocide** franchissent la limite communale 7 jours sur 7, le soir et le week-end compris. Sur place, nous traitons aussi les rongeurs des sous-sols, qui apportent parfois des puces ([souris à Charenton-le-Pont](/souris/charenton-le-pont), [dératisation à Charenton-le-Pont](/deratisation/charenton-le-pont)), ainsi que les [punaises de lit à Charenton-le-Pont](/punaises-de-lit/charenton-le-pont), dont les piqûres sont parfois confondues avec celles des puces.',
    ],
  },
  chiffres: [
    { valeur: '15 585 hab/km²', texte: 'à Charenton-le-Pont (28 830 habitants sur 1,85 km²) : une ville d’immeubles mitoyens, où caves, cours et parties communes relient les logements entre eux.', source: GEO },
    { valeur: '97,8 %', texte: 'des logements charentonnais étaient des appartements en 2021, d’après Wikipédia : chat d’intérieur et vieux parquet forment ici le décor habituel d’une infestation.', source: WIKI_C },
    { valeur: '50 %', texte: 'd’une population de puces se compose d’œufs, contre 35 % de larves, 10 % de cocons et 5 % seulement d’adultes : ce qui saute sous vos yeux n’est qu’une fraction de l’ensemble.', source: WIKI_FLEA },
    { valeur: '2 semaines', texte: 'environ : c’est la durée pendant laquelle des puces continuent d’émerger après un traitement avec régulateur de croissance (université de Californie). Les apercevoir encore ne signifie pas un échec.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Charenton-le-Pont : du Pont à Bercy, cinq secteurs passés au crible',
    intro: 'Officiellement, Charenton compte **cinq quartiers**, que la mairie nomme **Pont**, **Centre**, **Bercy**, **Valmy** et **Pasteur**. Coupée en deux par la tranchée du chemin de fer de la gare de Lyon depuis 1848, séparée de ses rivières par l’autoroute A4 depuis le début des années 1970, Charenton réunit des situations très contrastées sur une petite surface. Pour les puces, chacun de ces décors oriente l’enquête dans une direction différente.',
    zones: [
      {
        nom: 'Le quartier du Pont, entre quais et autoroute',
        texte: 'Le quartier du **Pont** tient son nom du **pont de Charenton**, qui franchit la Marne et porte la route nationale 6. L’ancien **Bourg du Pont**, lieu d’auberges, a laissé place à des immeubles serrés entre quais et autoroute. Côté rivière, berges et talus arborés offrent des recoins ombragés et humides, ceux que les jeunes puces apprécient (NPIC), et les rongeurs qui suivent les quais peuvent en déposer près des caves. Un logement bas piqué sans animal nous fait commencer par là.',
        photo: photoVille('charenton-le-pont', 'ile-martinet.jpg', 'Péniche à quai le long de l’île Martinet, sous un talus planté d’arbres', 'Le **quai de l’île Martinet** et son talus arboré : à l’ombre des berges, les jeunes puces trouvent l’humidité que le plein soleil leur refuse.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Martinet_en_2021_vue_vers_l%27amont.jpg'),
      },
      {
        nom: 'Le Centre, sa mairie de brique et ses caves de carrière',
        texte: 'Autour de la **mairie** et de l’église, le centre a gardé son unité architecturale. Le nom de la ville viendrait d’un très vieux radical signifiant « pierre », en souvenir de la pierre de liais extraite au **bourg des Carrières** ; le sous-sol en garde la trace, et des cavités ont encore été comblées en 2021 sous le square Jules-Noël. Caves profondes, vieux murs, réseaux anciens : de quoi abriter souris et rats, qui transportent des puces. Dans les étages, le parquet ancien et le coin du chat passent en premier.',
        photo: photoVille('charenton-le-pont', 'hotel-de-ville.jpg', 'Façade de brique et de pierre de la mairie charentonnaise', 'L’**hôtel de ville**, au cœur du centre ancien : sous ce quartier bâti sur d’anciennes carrières, des caves profondes peuvent héberger des rongeurs porteurs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Charenton-le-Pont_(FR94)_-_2020-10-14_-_1.jpg'),
      },
      {
        nom: 'Bercy : tours, parkings et voies de garage',
        texte: 'À l’ouest, le quartier **Bercy** réunit immeubles de grande hauteur, parkings souterrains, le centre commercial **Bercy 2** et, sur une ancienne gare de marchandises, le centre d’entretien des TGV. Dans une tour, en étage élevé, nous interrogeons d’abord l’histoire du logement : un animal de la maison, un ancien occupant qui en avait un, un meuble ou un tapis rapporté. La cave ne compte que si des traces de rongeurs apparaissent.',
        photo: photoVille('charenton-le-pont', 'quai-de-bercy.jpg', 'Les tours du quartier Bercy vues depuis le quai, au bord de la Seine', 'Le **quai de Bercy** et les tours du quartier : en étage élevé, l’origine des puces se lit dans l’histoire du logement plus qu’au sous-sol.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_de_Bercy_%C3%A0_Charenton.jpg'),
      },
      {
        nom: 'Conflans-l’Archevêque, ses escaliers et ses massifs',
        texte: 'C’est au lieu-dit **Conflans-l’Archevêque** que la Marne rejoint la Seine. Domaine des évêques de Paris, puis petit séminaire, Conflans ne comptait que **87 habitants** en 1830 ; il en reste le **parc de Conflans**, ses escaliers et ses massifs. Le soleil des pelouses dessèche les jeunes puces ; les massifs ombragés, où un chat errant ou un petit animal sauvage a pu se coucher, leur conviennent mieux. Au retour, c’est le panier qui recueille les œufs.',
        photo: photoVille('charenton-le-pont', 'parc-de-conflans.jpg', 'Marches et arbustes en massifs dans le parc de Conflans', 'Les **escaliers et massifs du parc de Conflans** : à l’ombre des arbustes, un chien peut ramasser des puces laissées par d’autres animaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Conflans_-_Charenton-le-Pont_(FR94)_-_2021-01-03_-_1.jpg'),
      },
      {
        nom: 'De la tranchée ferroviaire à l’avenue de Gravelle',
        texte: 'Depuis 1848, la tranchée de la voie ferrée venue de la gare de Lyon coupe la ville en deux moitiés reliées par des ponts et des passerelles. La ligne 8 du métro s’arrête aux stations **Liberté** et **Charenton-Écoles**, et la passerelle Valmy mène au **bois de Vincennes**, le long duquel l’**avenue de Gravelle** aligne hôtels particuliers et immeubles de tous les styles, de l’art déco au postmodernisme (Wikipédia). Talus ferroviaires et lisière du bois sont deux réservoirs possibles pour rongeurs et animaux sauvages : sans animal à la maison, nous vérifions ces pistes.',
        photo: photoVille('charenton-le-pont', 'metro-charenton-ecoles.jpg', 'Hall des guichets de la station de métro Charenton-Écoles', 'La **station Charenton-Écoles**, sur la ligne 8 : de part et d’autre de la tranchée ferroviaire, les immeubles charentonnais partagent les mêmes pistes, animal, ancien occupant ou rongeurs.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Station_m%C3%A9tro_Charenton-Ecoles_-_20130606_180223.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Charenton-le-Pont : l’insecte et ses traces en quatre images',
    intro: 'En appartement, ce sont d’abord les démangeaisons ou le chat qui se gratte qui alertent, rarement l’insecte lui-même. Ces quatre photos montrent ce qu’il faut chercher, du pelage jusqu’aux plinthes. Un doute ? Envoyez-nous votre cliché sur WhatsApp : nous identifions l’insecte gratuitement.',
    items: [
      {
        nom: 'Un adulte de 1 à 3 mm, taillé pour le pelage',
        texte: 'Brun foncé, dépourvue d’ailes, la puce adulte est **aplatie latéralement**. Elle bondit jusqu’à **18 cm** en hauteur et **33 cm** en longueur. Plus de **90 %** des puces relevées sur les chiens et les chats appartiennent à une seule espèce, la **puce du chat**. Les adultes ne représentent que **5 %** de la population : deux ou trois aperçues sur un tapis trahissent un stock bien plus grand au sol.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte, l’espèce que l’on retrouve sur les chats d’intérieur charentonnais comme sur les chiens promenés au bois.' },
      },
      {
        nom: 'La larve, cachée dans les joints',
        texte: 'Blanchâtre, allongée et **dépourvue de pattes**, la larve vit au sol : entre les lames du parquet, dans les franges d’un tapis, sous le canapé, au fond du panier. Elle forme **35 %** d’une population. L’aspirateur la retire mal, **15 à 27 %** seulement des larves d’une moquette, alors qu’il emporte environ **90 %** des œufs. D’où le produit avec régulateur de croissance déposé sur les sols.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement de Charenton, elle passe sa vie dans les joints du parquet ou la moquette, jamais sur l’animal.' },
      },
      {
        nom: 'Le cocon, ou la puce en attente',
        texte: 'Au bout de son développement, la larve s’enferme dans un **cocon** où se forme l’adulte. Il passe inaperçu contre les plinthes, dans les coins, sous les meubles. Quand il fait frais, la puce formée peut y rester **jusqu’à 12 mois** (université de Californie). Il explique les piqûres dans un appartement longtemps fermé, et les puces encore visibles une quinzaine de jours après notre passage.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** alignés le long d’une plinthe : dans un pied-à-terre charentonnais resté fermé, ils attendent le retour des occupants.' },
      },
      {
        nom: 'Les piqûres, sur le bas des jambes',
        texte: 'Petits boutons rouges, regroupés, qui grattent : la puce pique là où son saut la porte, aux chevilles et aux mollets. Pour les distinguer d’autres piqûres, lisez [puce, punaise ou moustique : reconnaître les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference). Réaction forte, bouton infecté : demandez l’avis d’un médecin ou d’un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe : à Charenton comme ailleurs, elles se concentrent sur le bas des jambes.' },
      },
    ],
  },
  local: {
    titre: 'Charenton-le-Pont au quotidien : pieds-à-terre, caves de carrière, bois et immeubles mitoyens',
    paras: [
      'Particularité relevée par Wikipédia : en 2021, **4,7 %** des logements charentonnais étaient des résidences secondaires ou occasionnelles, davantage que dans le reste du département, et **7,8 %** étaient vacants. Un appartement occupé quelques jours par mois, ou resté vide entre deux locataires, garde ses puces au cocon : l’université du Kentucky note que, dans un logement inoccupé, la sortie des adultes peut être retardée jusqu’à l’arrivée d’occupants. Voir aussi [puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide).',
      'Deuxième source : le **bois de Vincennes**, qui borde la ville au nord. Pour les chiens de Valmy, de Pasteur ou du Centre, c’est une promenade à deux pas. Le NPIC rappelle que rongeurs et animaux sauvages peuvent porter des puces, et que les coins ombragés et humides leur conviennent mieux que les pelouses au soleil. Si l’antiparasitaire prescrit par le vétérinaire a été oublié quelques semaines, l’entrée, le panier et le canapé se chargent d’œufs, et il faut alors traiter le logement pour se débarrasser des puces.',
      'Troisième source : les sous-sols. Ici, l’habitat est collectif à près de 98 % : caves, parkings et locaux techniques se touchent d’un bâtiment à l’autre, et le centre repose sur d’anciennes carrières. Une colonie de souris dans une cave peut amener des puces jusqu’aux logements du bas. Si un rez-de-chaussée est piqué sans chien ni chat, nous traitons l’appartement, relevons les traces de rongeurs et vous orientons vers une [dératisation à Charenton-le-Pont](/deratisation/charenton-le-pont) des parties communes ; notre article [des puces sans animal à la maison](/blog/puces-maison-sans-animal) détaille les autres pistes.',
      'Dernier point, le calendrier. Selon la température et l’humidité, le cycle complet de la puce dure de **12 à 174 jours**. Dans un immeuble chauffé, les sols restent tièdes tout l’hiver et le cycle ne s’interrompt pas : une infestation découverte en décembre se traite comme une infestation de juillet. Détail des étapes : [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Charenton-le-Pont (94220) : les quatre temps de notre venue',
    etapes: [
      { t: 'L’appel et la photo', x: 'Quelques questions d’abord : un animal vit-il chez vous, depuis quand occupez-vous le logement, rentrez-vous de voyage, avez-vous récupéré un meuble ou un tapis d’occasion ? Avec une photo de l’insecte ou des piqûres, nous confirmons qu’il s’agit bien de puces et nous annonçons le prix : **dès 120 € TTC** pour un appartement, sur devis pour une maison ou un local ([tarif du traitement anti-puces](/tarifs/puces)).' },
      { t: 'La visite des cachettes', x: 'Point de départ : le couchage de l’animal, puis ses habitudes : canapé, fauteuils, tapis, chambres, joints du parquet, seuils et plinthes. Dans un vieil immeuble du Centre, la cave fait partie de la visite si vous en avez la clé ; dans une tour de Bercy, le technicien s’attarde sur l’historique du logement. Sans animal, cette visite désigne la source.' },
      { t: 'Sols et textiles traités', x: 'Le produit pulvérisé combine un **insecticide professionnel et un régulateur de croissance**, sur les sols, au pied des plinthes et sur les tissus d’ameublement : il tue les adultes et bloque le développement des œufs et des larves. La **vapeur sèche** complète le traitement sur le canapé, les coussins et le couchage. Nous ne traitons pas l’animal : le vétérinaire s’en charge, et nous calons notre passage sur son rendez-vous.' },
      { t: 'Le suivi et la garantie', x: 'Pendant environ **deux semaines**, des puces sortent encore des cocons. Passez l’aspirateur chaque jour ou tous les deux jours, jetez le sac dans une poubelle extérieure et évitez la serpillière à grande eau. Encore des puces **après 4 semaines** ? Un nouveau traitement est parfois utile, et nous revenons **si besoin** grâce à la **garantie 1 an**. Un document écrit est fourni pour votre propriétaire ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Charenton-le-Pont (94220) : cinq situations charentonnaises',
    cas: [
      { t: 'Le pied-à-terre rouvert après des mois', x: 'Un appartement occupé de temps à autre, un chat qui y venait avec ses maîtres, puis une longue absence. Au retour, les piqûres commencent dès la première nuit : les puces formées attendaient au cocon le passage des occupants. Nous traitons toutes les pièces où le chat avait ses habitudes.' },
      { t: 'Le chien qui revient du bois de Vincennes', x: 'Promenade quotidienne depuis l’avenue de Gravelle, antiparasitaire oublié depuis l’été, et un chien qui se gratte. Le vétérinaire traite le chien ; nous traitons l’entrée, son panier, le canapé et chaque pièce où il se couche.' },
      { t: 'Le rez-de-chaussée du centre ancien, sans animal', x: 'Pas de chien, pas de chat, et malgré cela des boutons aux chevilles chaque matin. Dans un immeuble du Centre aux caves profondes, nous cherchons les traces de rongeurs au sous-sol. Le logement est traité, et le syndic reçoit nos constats pour faire intervenir sur les parties communes, avec une lutte contre les [souris à Charenton-le-Pont](/souris/charenton-le-pont) si besoin.' },
      { t: 'Le deux-pièces repris à Bercy', x: 'Le locataire précédent avait un chat ; l’état des lieux de sortie était impeccable. Peu après l’emménagement, les nouveaux occupants sont piqués dans le salon : des cocons attendaient dans la moquette. Sols et textiles sont traités, une attestation est remise. Le bailleur devait fournir un logement exempt de parasites, et c’est à lui qu’il revient en principe de payer.' },
      { t: 'Le tapis rapporté d’une brocante', x: 'Un tapis ancien posé dans le séjour, puis des puces dans un appartement sans animal : textiles et meubles d’occasion font partie des origines possibles. Nous traitons le tapis à la vapeur sèche, puis les sols qui l’entourent, et nous écartons les autres sources possibles.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Charenton-le-Pont : locataire, propriétaire ou syndic, à qui revient la facture ?',
    paras: [
      'Selon la loi du 6 juillet 1989 (article 6), un propriétaire ne peut louer qu’un logement libre de **toute infestation d’espèces nuisibles et de parasites** ; les critères du logement décent excluent eux aussi les animaux nuisibles (service-public.fr). Des piqûres qui commencent dès l’entrée dans les lieux, dans un appartement repris après un occupant qui avait un animal ou resté vacant, relèvent donc en principe du **propriétaire**. Écrivez-lui rapidement, en joignant photos et date d’arrivée.',
      'Si les puces arrivent avec votre propre animal en cours de bail, c’est en principe vous qui réglez la facture. Quand la source est commune à l’immeuble, rongeurs dans les caves ou chat installé dans une cour, c’est au **syndic** de faire traiter les parties communes ; la désinsectisation de ces espaces figure parmi les **charges récupérables** sur les locataires.',
      'À Charenton, ville d’immeubles où les logements sociaux représentaient **24,34 %** des résidences principales en 2019 (Wikipédia), le bon réflexe consiste à prévenir à la fois le gestionnaire, bailleur ou syndic, et les voisins du même palier. Notre attestation précise les pièces traitées et l’origine probable des puces ([qui paie en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour se débarrasser des puces dans un appartement charentonnais ?', a: 'Le traitement d’un appartement démarre à **120 € TTC**, devis gratuit avant notre venue. Pour une maison (elles ne forment que 1,7 % des logements de la ville), un appartement très infesté ou un local professionnel, le chiffrage se fait sur devis ([tarifs puces](/tarifs/puces)).' },
    { q: 'Vous êtes à Saint-Maurice : pouvez-vous venir en urgence à Charenton ?', a: 'Oui. Saint-Maurice touche Charenton à l’est, et nos techniciens roulent du lundi au dimanche, tard le soir compris. Bébé couvert de piqûres, emménagement imminent : signalez-le dès l’appel pour le choix du créneau.' },
    { q: 'Notre appartement de Charenton ne sert que quelques semaines par an : pourquoi des puces à chaque retour ?', a: 'Parce qu’une puce formée peut rester dans son cocon jusqu’à 12 mois quand il fait frais (université de Californie), et que dans un logement inoccupé l’émergence peut attendre l’arrivée des occupants (université du Kentucky). Si un animal a séjourné dans l’appartement, faites traiter les sols avant le prochain séjour.' },
    { q: 'Je promène mon chien au bois de Vincennes depuis Valmy : comment limiter le risque ?', a: 'Gardez son antiparasitaire à jour avec le vétérinaire, et méfiez-vous surtout des sous-bois, des fourrés et des zones ombragées et humides, plus favorables aux puces que les pelouses au soleil. À la maison, lavez sa couverture à 60 °C et aspirez l’entrée.' },
    { q: 'Notre immeuble du centre est bâti sur d’anciennes carrières : y a-t-il un lien avec nos puces ?', a: 'Pas directement. Mais des caves profondes et de vieux réseaux peuvent abriter des souris ou des rats, et ces rongeurs portent des puces. Si vous êtes piqué au rez-de-chaussée sans avoir d’animal, signalez-le au syndic et demandez une inspection des caves.' },
    { q: 'J’habite une tour du quartier Bercy : d’où peuvent venir des puces si haut ?', a: 'En étage élevé, les pistes à examiner sont un animal de la maison, un ancien occupant qui en avait un, un meuble ou un tapis d’occasion, ou le chien d’un proche gardé quelques jours. Nous reconstituons l’historique du logement avant de traiter.' },
    { q: 'Le parc de Conflans est-il risqué pour mon chien ?', a: 'Les pelouses ensoleillées le sont peu, car le soleil dessèche les jeunes puces (NPIC). Les massifs, les talus et les recoins ombragés où d’autres animaux ont pu se coucher demandent plus de vigilance. Le traitement préventif choisi avec votre vétérinaire fait le reste.' },
    { q: 'Près du pont de Charenton, les rongeurs des quais peuvent-ils nous apporter des puces ?', a: 'C’est possible : rats et souris portent des puces, et berges, quais et réseaux leur servent de chemins. Si des traces de rongeurs accompagnent les piqûres, une [dératisation à Charenton-le-Pont](/deratisation/charenton-le-pont) complète le traitement du logement.' },
    { q: 'Mon immeuble longe la tranchée de la voie ferrée : les talus expliquent-ils nos puces ?', a: 'Ils peuvent abriter des rongeurs, qui transportent des puces. Si vous n’avez pas d’animal et que les piqûres touchent surtout le rez-de-chaussée ou le premier étage, nous examinons caves, soupiraux et abords.' },
    { q: 'Nouvel arrivant près de la station Liberté, je suis piqué dès les premières nuits : que faire ?', a: 'Photographiez les piqûres et, si possible, une puce ; notez la date d’entrée dans les lieux et prévenez le propriétaire par écrit. Si l’ancien occupant avait un animal, des cocons laissés dans le parquet sont la cause probable, et le traitement revient en principe au bailleur.' },
    { q: 'Propriétaire à Charenton, dois-je faire traiter mon appartement entre deux locataires ?', a: 'Si le locataire sortant avait un chat ou un chien et que des puces ont été signalées, oui : dans un logement vide, les cocons peuvent attendre les nouveaux occupants. Un traitement avant l’entrée dans les lieux vous évite un litige : le logement doit être livré exempt de parasites.' },
    { q: 'Faut-il sortir le chat pendant le traitement, et pour combien de temps ?', a: 'Oui : l’animal quitte le logement pendant la pulvérisation et ne revient qu’une fois les sols secs, à l’heure indiquée par le technicien selon le produit employé. L’aquarium se couvre, sa pompe s’arrête.' },
    { q: 'La puce du chat pique-t-elle aussi les humains ?', a: 'Oui, quand l’occasion se présente, et surtout aux chevilles, puisqu’elle saute depuis le sol jusqu’à 18 cm de haut. Les adultes ne forment que 5 % d’une population : le reste attend au sol.' },
    { q: 'Combien d’œufs une seule puce peut-elle pondre dans un appartement ?', a: 'Une femelle de puce du chat pond environ **25 œufs par jour**, et 1 000 à 2 000 au cours de sa vie (Wikipédia). Ces œufs tombent du pelage sur le sol, le panier et le canapé.' },
    { q: 'Peut-on passer la serpillière après votre passage ?', a: 'Mieux vaut s’en abstenir pendant environ deux semaines, pour laisser agir le produit. Préférez l’aspirateur, en insistant sur les plinthes et les joints du parquet.' },
    { q: 'Mon enfant a été piqué : que faire, côté santé et côté logement ?', a: 'Pour les piqûres elles-mêmes, consultez un médecin ou un pharmacien. Côté logement, lavez ses draps et son tapis de jeu à 60 °C, aspirez sa chambre chaque jour et faites traiter sans tarder.' },
    { q: 'Mon chat avale ses puces en se léchant : est-ce un problème ?', a: 'Oui, c’est ainsi qu’il peut s’infester du ténia **Dipylidium caninum**, transmis par l’ingestion d’une puce ; l’enfant est plus rarement concerné. Parlez-en à votre vétérinaire, ou à un médecin pour l’enfant. Sans puces, plus de transmission.' },
    { q: 'Que faire des textiles qu’on ne peut pas laver à 60 °C ?', a: 'Canapé, fauteuils, gros coussins, matelas de l’animal : ils reçoivent la vapeur sèche lors de notre passage. Ne les enfermez pas à la cave en attendant : les puces y poursuivraient leur cycle.' },
    { q: 'Intervenez-vous contre les puces dans les communes voisines de Charenton ?', a: 'Oui, dans toutes les communes limitrophes : [Saint-Maurice](/puces/saint-maurice), [Maisons-Alfort](/puces/maisons-alfort), [Alfortville](/puces/alfortville), [Ivry-sur-Seine](/puces/ivry-sur-seine) et, côté Paris, le [12e arrondissement](/puces/paris-12). Pour le reste du département, voyez la page [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Comment obtenir un devis sans attendre la visite d’un technicien ?', a: 'Envoyez sur WhatsApp une photo de la puce si vous en avez attrapé une, de quelques piqûres et du coin où dort l’animal, avec la surface et le type de sol. Notre **exterminateur** vous répond avec le prix pour un appartement (ou un devis pour une maison) ; on peut aussi nous joindre de vive voix au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_C,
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
      titre: 'Puces à Charenton-le-Pont (94220) : sept points à retenir avant d’appeler',
      points: [
        '**Tarif** : dès 120 € TTC pour un appartement, sur devis pour une maison ou un local professionnel ([prix](/tarifs/puces)).',
        '**Le sol avant le pelage** : l’essentiel des puces (95 %) vit au sol sous forme d’œufs, de larves et de cocons.',
        '**Une origine à trouver** : chien promené au bois, ancien occupant, logement resté fermé, rongeurs des caves, textile d’occasion.',
        '**Traitement complet** : insecticide professionnel avec régulateur de croissance sur sols et textiles, vapeur sèche sur le couchage et le canapé.',
        '**Le vétérinaire en parallèle** pour l’animal, que nous ne traitons pas nous-mêmes.',
        '**Après notre passage** : aspiration quotidienne pendant deux semaines, nouveau passage si besoin, garantie 1 an.',
        '**Urgence** : intervention tous les jours, soirées comprises, au départ de Saint-Maurice ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Saut, ponte, durée du cycle, répartition des stades : les chiffres cités ici sont tous tirés des sources publiques recensées en fin de page. Notre méthode, en détail : [puces, notre service en Île-de-France](/services/puces).',
    interventionNote: 'Un doute sur l’insecte en cause ? Notre outil [identifier un nuisible](/identifier-nuisible) vous oriente en quelques questions, et l’article [les puces, tout savoir](/blog/puces-tout-savoir) détaille leur mode de vie, de l’œuf à l’adulte.',
    methodes: {
      titre: 'Élimination des puces à Charenton-le-Pont : le rôle de chaque outil',
      intro: 'Chaque stade de la puce occupe sa propre cachette et réclame son propre moyen d’action. Voici comment nous les combinons.',
      items: [
        { t: 'Le produit à régulateur de croissance', x: 'Appliqué par un technicien Certibiocide sur les sols, les plinthes et les textiles, l’insecticide professionnel tue les adultes, et le régulateur de croissance empêche œufs et larves de devenir des puces piqueuses. Il agit là où la brosse de l’aspirateur ne va pas.' },
        { t: 'La vapeur sèche sur les tissus', x: 'Très chaude et peu mouillante, elle traite canapé, fauteuils, coussins et matelas de l’animal, en complément du produit.' },
        { t: 'L’aspirateur, chaque jour', x: 'Il emporte environ 90 % des œufs d’une moquette mais seulement 15 à 27 % des larves : un allié précieux pour les deux semaines qui suivent notre passage, jamais un traitement à lui seul.' },
        { t: 'La machine à 60 °C', x: 'Panier, plaids, draps, housses : tout ce qui passe en machine se lave à 60 °C avant notre venue. Ce qui ne passe pas en machine reçoit la vapeur sèche.' },
        { t: 'Les fumigènes, à laisser au magasin', x: 'Ils ne sont pas recommandés contre les puces (université du Kentucky). Nous leur préférons une application ciblée sur les sols, les plinthes et les textiles, là où se trouvent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos puces à notre société de désinsectisation à Charenton-le-Pont',
      items: [
        { t: 'Des voisins directs', x: 'Notre base de Saint-Maurice touche Charenton : nous connaissons ses immeubles, ses caves et ses quais.' },
        { t: 'Un prix annoncé d’avance', x: '120 € TTC minimum pour un appartement, et un devis gratuit établi sur photo pour les autres logements.' },
        { t: 'La cause recherchée', x: 'Animal, ancien occupant, logement fermé, rongeurs, textile d’occasion : nous identifions l’origine pour éviter la rechute.' },
        { t: 'Le logement entier', x: 'Toutes les pièces où l’animal circule, les textiles et le couchage, pas seulement la chambre où l’on est piqué.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du Certibiocide, nos techniciens manient des produits professionnels autorisés et donnent des consignes précises pour les enfants et les animaux.' },
        { t: 'Garantie, attestation, discrétion', x: 'Garantie 1 an, second passage si besoin, attestation pour le bailleur ou le syndic, véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Préparer votre appartement charentonnais avant notre passage contre les puces',
      faire: [
        'Aspirer tous les sols, les plinthes, le canapé et le dessous des lits, puis jeter le **sac fermé** dans une poubelle extérieure.',
        'Passer à **60 °C** le couchage de l’animal, les plaids, les housses et les draps.',
        'Fixer un rendez-vous chez le **vétérinaire** pour traiter l’animal en même temps que le logement.',
        'Libérer le **sol** : chaussures, jouets, sacs, cartons et linge posés par terre.',
        'Prévoir de **sortir l’animal** et de couvrir l’aquarium pendant l’application et le séchage.',
      ],
      eviter: [
        'Les **fumigènes** et aérosols achetés en magasin.',
        'La **serpillière** à grande eau la veille ou le jour du traitement.',
        'Changer le panier de **pièce** juste avant notre venue : la zone à traiter s’agrandit d’autant.',
        'Compter sur le seul traitement du logement en laissant **l’animal** sans soin.',
        'Ranger plaids et coussins infestés dans la **cave** : les puces y patienteront.',
      ],
      note: 'Piqué sans avoir d’animal ? Commencez par lire [des puces à la maison sans animal](/blog/puces-maison-sans-animal), puis envoyez-nous une photo pour un avis gratuit.',
    },
    tarifsIntro: 'À Charenton-le-Pont, le prix d’un traitement anti-puces dépend de la surface de l’appartement, du nombre de pièces où circule l’animal et de la nature des sols (parquet, moquette, carrelage). Nous l’annonçons sur photo ou par téléphone, avant de nous déplacer.',
    garantie: {
      titre: 'Des puces encore visibles après le traitement à Charenton-le-Pont : ce que prévoit la garantie',
      paras: [
        'Apercevoir des puces juste après notre venue ne doit pas inquiéter : les derniers cocons s’ouvrent sur une quinzaine de jours, et quelques individus peuvent traîner plusieurs semaines d’après l’université du Kentucky.',
        'Des piqûres qui durent **plus de 4 semaines** peuvent appeler un nouveau traitement : la **garantie d’un an** nous fait revenir, vérifier, retraiter si besoin, après enquête sur la cause : animal non soigné, pièce oubliée, rongeurs dans l’immeuble, textile rapporté.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels de Charenton-le-Pont : les puces à l’échelle de l’immeuble',
      intro: 'Dans une ville d’immeubles, une source commune touche vite plusieurs logements : nous traitons parties communes et lots privés, compte rendu à l’appui.',
      items: [
        { t: 'Syndics de copropriété', x: 'Visite des caves, des locaux et des cours pour trouver la source, rongeurs ou chat logé sur place, puis traitement des espaces communs et des appartements concernés, en lien avec la dératisation.' },
        { t: 'Bailleurs sociaux et privés', x: 'Traitement d’un logement entre deux locataires quand le précédent avait un animal, avec attestation pour le dossier.' },
        { t: 'Résidences secondaires et meublés', x: 'Contrôle et traitement avant l’arrivée des occupants dans un logement resté fermé, lorsqu’un animal y a séjourné.' },
        { t: 'Toiletteurs, cabinets vétérinaires, pensions', x: 'Suivi régulier des sols et des textiles des locaux qui reçoivent des animaux, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder un appartement sans puces à Charenton-le-Pont',
      items: [
        { t: 'Un antiparasitaire suivi', x: 'Choisi et renouvelé avec le vétérinaire, il protège l’animal et, à travers lui, le logement.' },
        { t: 'L’aspirateur régulier', x: 'Sols, plinthes, canapé : une aspiration régulière retire les œufs avant qu’ils ne deviennent des larves.' },
        { t: 'Le couchage lavé', x: 'Panier et plaids passent à 60 °C à intervalles réguliers.' },
        { t: 'Le retour du bois', x: 'Après les sous-bois, un coup d’œil au pelage et un plaid lavable dans l’entrée.' },
        { t: 'Les caves surveillées', x: 'Toute trace de souris ou de rat en cave se signale au syndic : un rongeur au sous-sol peut ramener des puces vers les logements du bas.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Charenton-le-Pont (94220) : une société de désinsectisation joignable 7j/7',
      paras: [
        'Nourrisson piqué, emménagement bloqué, personne âgée qui ne dort plus, chien qui ne cesse de se gratter : ces cas comptent pour nous comme des **urgences**, servies avant le reste, en soirée ou un dimanche s’il le faut.',
        'Montrez-nous la situation en photo sur WhatsApp ou décrivez-la au **07 68 07 72 19** : tarif et horaire vous sont donnés dans la foulée. Notre **exterminateur de puces** arrive de Saint-Maurice avec pulvérisateur et générateur de vapeur sèche, pour traiter tout l’appartement lors de sa venue.',
      ],
    },
    mairieNote: 'À Charenton-le-Pont, des puces venues de rongeurs ou de chats installés dans les caves et les cours doivent être portées à la connaissance du **syndic** ou du **bailleur**, courrier à l’appui. S’il ne se passe rien et que l’état sanitaire du bâtiment empire, la commune, compétente en matière de salubrité, peut prendre le relais.',
  },
}

export default fiche
