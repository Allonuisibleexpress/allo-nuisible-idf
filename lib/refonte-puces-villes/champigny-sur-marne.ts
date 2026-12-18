// Puces à Champigny-sur-Marne : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/champigny-sur-marne.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94017', 'Champigny-sur-Marne')
const WIKI_C = wiki('Champigny-sur-Marne', 'Marne, huit conseils de quartier, logement en 2018, tour Rodin, histoire des quartiers, centre-ville, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Chien promené sur les bords de Marne, appartement d’une tour du Bois-l’Abbé, pavillon avec jardin à Coeuilly, maison du Maroc rouverte après l’été : à Champigny-sur-Marne, chaque foyer infesté a son histoire. Nous la reconstituons avant de traiter, puis nous nous occupons de tout le logement, des sols aux textiles.',
  societe: {
    titre: 'Puces à Champigny-sur-Marne (94500) : notre société de désinsectisation entre les deux bras de la Marne',
    paras: [
      'Particularité relevée par Wikipédia, la **Marne** borde Champigny sur ses deux flancs : la rivière la sépare de Nogent et du Perreux d’un côté, de Saint-Maur de l’autre. Ses **78 072 Campinois** vivent sur **11,30 km²** (Insee), dans des tours, des barres, des immeubles de centre-ville et des pavillons (30,9 % des logements en 2018). Des berges au plateau, les puces disposent donc de terrains variés : jardins, caves, cages d’escalier, parquets anciens.',
      'Sur un chien ou un chat qui se gratte, vous ne voyez qu’une infime partie du problème : à peine **5 %** des puces du foyer vivent sur lui. Œufs, larves et cocons, soit **95 %** de la population, restent dans l’habitat, au fond du panier, dans les fibres du tapis, entre les lattes (Wikipédia, puce du chat). C’est ce stock que vise notre **société de désinsectisation**, le vétérinaire prenant en charge l’animal.',
      'Basés à **Saint-Maurice**, nos techniciens **Certibiocide** viennent à Champigny sept jours sur sept, en soirée comme le dimanche. Nous y intervenons également contre les rongeurs, qui laissent leurs puces dans les caves et les jardins ([souris à Champigny-sur-Marne](/souris/champigny-sur-marne), [dératisation à Champigny-sur-Marne](/deratisation/champigny-sur-marne)), et contre les [punaises de lit à Champigny-sur-Marne](/punaises-de-lit/champigny-sur-marne), dont les morsures nocturnes trompent parfois les familles.',
    ],
  },
  chiffres: [
    { valeur: '6 907 hab/km²', texte: 'à Champigny-sur-Marne (78 072 habitants sur 11,30 km²) : une ville où tours et pavillons se côtoient, et où chiens et chats vivent parfois à deux pas d’un jardin.', source: GEO },
    { valeur: '30,9 %', texte: 'des résidences campinoises étaient des maisons en 2018 (Wikipédia) : terrasses, cabanes et haies y offrent aux chats du quartier, et à leurs puces, des refuges à deux pas des portes.', source: WIKI_C },
    { valeur: '12 mois', texte: 'durée maximale pendant laquelle une puce adulte peut rester enfermée dans son cocon au frais, selon l’université de Californie : une maison fermée tout un été ne se vide pas de ses puces.', source: UC_IPM_PUCES },
    { valeur: '15 à 27 %', texte: 'des larves seulement disparaissent dans le sac de l’aspirateur, contre environ neuf œufs sur dix : sans produit au sol, la génération suivante est déjà en route.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Champigny-sur-Marne : des berges au Plateau, cinq visages de la ville',
    intro: 'La ville compte **huit conseils de quartier**, des bords de Marne (Tremblay, Polangis, le Plant) au Bois-l’Abbé, en passant par le Maroc, le centre et les Coteaux, les Quatre-Cités et les Simonettes, le Plateau, Coeuilly avec le Village Parisien, et les Mordacs. En 1945 encore, la ville mêlait maraîchers au bord de l’eau, vignerons sur les coteaux et cultures sur le Plateau. Ce passé explique un bâti très mélangé, et donc des sources de puces différentes d’une rue à l’autre.',
    zones: [
      {
        nom: 'Les rives : Tremblay, Polangis, le Plant',
        texte: 'Au bord de l’eau, le **parc du Tremblay** est relié aux guinguettes de Joinville par une piste cyclable séparée de la circulation, et l’été, le festival **Champigny Plage** occupe une bonne partie de juillet. Pour un chien, ces bords de Marne alternent pelouses dégagées et rideaux d’arbres : au soleil, les jeunes puces se dessèchent, mais l’ombre humide des berges et des fourrés leur convient (NPIC). Les rongeurs, qui suivent l’eau, peuvent aussi en semer près des maisons riveraines. Le panier et le canapé recueillent ensuite ce que l’animal rapporte.',
        photo: photoVille('champigny-sur-marne', 'parc-du-tremblay.jpg', 'Vastes étendues d’herbe et alignements d’arbres dans un grand parc campinois au bord de la Marne', 'Le **parc du Tremblay** : sur la pelouse en plein soleil, peu de puces ; sous les arbres, à l’ombre, davantage de chances d’en rapporter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Tremblay_-_Champigny-sur-Marne_-_2012-07-17_-_1.jpg'),
      },
      {
        nom: 'Grands ensembles : le Bois-l’Abbé, les Mordacs',
        texte: 'Quartier prioritaire, le **Bois-l’Abbé** a pour repère la **tour Rodin**, élevée en 1968. Le quartier porte le nom d’un bois presque entièrement abattu pendant l’Occupation pour le chauffage ; les **Mordacs**, eux, étaient encore jugés « marécageux » en 1945. Aujourd’hui, tours et barres y partagent caves, parkings et locaux à déchets, des espaces où peuvent vivre des rongeurs porteurs de puces. En hauteur, le chien ou le chat de la maison suffit à en introduire ; au rez-de-chaussée, ce sont d’abord les sous-sols qu’il faut inspecter.',
        photo: photoVille('champigny-sur-marne', 'tour-rodin-bois-l-abbe.jpg', 'Une tour de grande hauteur dominant les immeubles d’un grand ensemble campinois', 'La **tour Rodin** : dans un grand ensemble, une infestation de puces se lit étage par étage, de la cave aux appartements.', 'Siciliathisma', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Rodin.png'),
      },
      {
        nom: 'Vieux Champigny et Coteaux : immeubles anciens, parquets, caves',
        texte: 'Le vieux Champigny s’organise autour de l’**église Saint-Saturnin**, monument historique depuis 1913, et de la **place du Marché**, que le projet municipal « Centre vit » réaménage depuis 2022 (logements, commerces, halle gourmande). Début novembre, la **foire aux cochons**, dont la tradition remonte à 1563, y attire du monde. Dans les immeubles anciens du centre, parquets fatigués et caves communes offrent aux larves des abris tranquilles ; sur les Coteaux, autrefois cultivés par des vignerons, les maisons ajoutent leurs jardins.',
        photo: photoVille('champigny-sur-marne', 'eglise-saint-saturnin.jpg', 'Façade gothique et clocher d’une église classée, au cœur historique de la ville', 'L’**église Saint-Saturnin** : autour, des immeubles anciens dont les parquets disjoints peuvent abriter larves et cocons.', 'Gabriel y Galan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Champigny-sur-Marne_(94)_%C3%89glise_Saint-Saturnin.jpg'),
      },
      {
        nom: 'Sur le Plateau : allées boisées, pavillons, ateliers',
        texte: 'Champs de céréales en 1945, le **Plateau** réunit désormais un parc départemental, des rues de pavillons et une zone industrielle (ZAC des Nations, Grands Godets). Les allées boisées du parc attirent les promeneurs et leurs chiens ; les ateliers et entrepôts, eux, peuvent héberger des rongeurs ou des chats errants. Si vous êtes piqué au bureau ou à l’atelier sans animal autour, la piste du rongeur est la première à vérifier.',
        photo: photoVille('champigny-sur-marne', 'parc-du-plateau.jpg', 'Chemins ombragés par de grands arbres dans un parc départemental de Champigny', 'Le **parc du Plateau** : sous les frondaisons, à l’ombre, le chien peut ramasser des puces au contact d’autres animaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Plateau_-_Champigny-sur-Marne_(FR94)_-_2021-05-07_-_1.jpg'),
      },
      {
        nom: 'Coeuilly, le Village Parisien : la vie en pavillon',
        texte: 'Le hameau de **Cœuilly**, attesté dès le Moyen Âge, a gardé son **château** aux toits d’ardoise ; autour, Coeuilly et le **Village Parisien** forment des secteurs de pavillons, avec jardin, garage et parfois sous-sol. C’est le terrain des scénarios domestiques : chat qui sort la nuit, chien qui creuse sous la haie, abri de jardin où dort le chat d’à côté. Les puces s’accumulent là où l’animal se couche, dehors comme dedans ; nous traitons la maison et vous aidons à repérer les points chauds du jardin.',
        photo: photoVille('champigny-sur-marne', 'chateau-de-coeuilly.jpg', 'Toits d’ardoise et hautes cheminées de brique d’un petit château derrière sa grille, à Champigny', 'Le **château de Cœuilly** : tout autour, des pavillons dont les jardins, terrasses et abris servent de dortoir aux chats du quartier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_C%C5%93uilly_-_Champigny-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Champigny-sur-Marne : savoir les reconnaître, du cocon à la piqûre',
    intro: 'Avant de traiter, il faut être sûr de l’insecte. Ces quatre photos montrent ce que l’on peut trouver chez soi. Si vous hésitez, photographiez ce que vous voyez et envoyez-le-nous par WhatsApp : la réponse est gratuite.',
    items: [
      {
        nom: 'La puce adulte, minuscule et sauteuse',
        texte: 'Elle mesure **1 à 3 mm**, porte une carapace brun foncé **aplatie sur les flancs** et n’a pas d’ailes. Ses pattes postérieures l’envoient à **18 cm** du sol et à **33 cm** devant elle, assez pour passer du tapis à votre cheville. Chiens et chats confondus, plus de **90 %** des puces qu’ils hébergent sont des **puces du chat**. Rappelez-vous qu’elle ne représente que **5 %** de la colonie : une puce vue, ce sont dix-neuf autres cachées.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte, présente aussi bien sur un chien des bords de Marne que sur un chat du Bois-l’Abbé.' },
      },
      {
        nom: 'La larve, qui fuit la lumière',
        texte: 'Fine, blanche et **dépourvue de pattes**, la larve ne quitte pas le ras du sol, dans les endroits sombres : fond du panier, dessous du lit, rainures du plancher, épaisseur de la moquette. Elle constitue **35 %** de la population. C’est elle que l’aspirateur rate le plus, d’où l’intérêt d’un produit appliqué directement sur les sols.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce**, telle qu’on la trouverait dans une maison campinoise : elle se cache dans le panier ou sous le canapé, jamais sur le chien.' },
      },
      {
        nom: 'Le cocon, le stade qui patiente',
        texte: 'Une fois prête, la larve s’entoure d’un **cocon** collé contre une plinthe, sous un meuble ou dans un recoin. Ce stade, **10 %** de la colonie, est le plus endurant : l’adulte formé peut y attendre un an au frais. Dans un logement inoccupé, l’université du Kentucky note que la sortie peut attendre l’arrivée d’occupants. Après notre passage, des adultes émergent encore pendant environ **deux semaines** : ce sont eux, pas une nouvelle infestation.',
        photo: { ...PH_COCONS, legende: 'Cocons de puces collés à une plinthe : dans une maison de Champigny fermée pour l’été, ils attendent le retour de la famille.' },
      },
      {
        nom: 'Les piqûres, au ras des chevilles',
        texte: 'Petits boutons rouges et prurigineux, en groupe, sur les chevilles, les mollets, parfois l’arrière des genoux : la puce pique à la hauteur de son bond. Punaises de lit et moustiques laissent des marques d’un autre aspect, comme l’explique [puce, punaise ou moustique : reconnaître les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference). Une piqûre qui s’infecte ou des réactions qui vous inquiètent : consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Boutons de puces groupés : à Champigny comme partout, chevilles et mollets sont touchés en premier.' },
      },
    ],
  },
  local: {
    titre: 'Champigny au quotidien : pavillons, grands ensembles, Marne et calendrier',
    paras: [
      'Ville de pavillons autant que de grands ensembles, Champigny cumule deux familles de scénarios. Côté maisons (**30,9 %** des logements en 2018, selon Wikipédia), le chat sort, le chien gratte au fond du jardin, et un voisin à quatre pattes s’installe sous la terrasse. Le soleil dessèche les jeunes puces, mais un pied de haie humide ou un dessous de cabane leur offre l’ombre qu’elles recherchent (NPIC). Côté immeubles, où les logements sociaux pèsent **37 %** des résidences principales, ce sont les caves, les locaux à déchets et les changements de locataires qui comptent.',
      'Autre scénario, celui du logement repris. Un locataire quitte un appartement du Bois-l’Abbé ou du centre avec son chien ; quelques semaines plus tard, le nouveau venu se fait piquer, sans animal. L’université du Kentucky l’explique : dans un logement vide, les puces peuvent attendre au cocon que quelqu’un arrive. En 2018, **5,5 %** des logements de la ville étaient vacants, d’après Wikipédia. Gardez des photos datées, l’état des lieux, et alertez le bailleur : nous détaillons la démarche dans [nuisibles en location : qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
      'La Marne ajoute un facteur. Les rongeurs suivent l’eau et les berges, et le NPIC rappelle que rats, souris et animaux sauvages peuvent apporter des puces jusqu’aux habitations. Dans une maison riveraine où personne n’a d’animal, des piqûres répétées en bas de la maison nous font chercher un rongeur avant tout. Si nous en trouvons, une [dératisation à Champigny-sur-Marne](/deratisation/champigny-sur-marne) règle la source, et le traitement anti-puces de la maison tient ensuite.',
      'Enfin, les saisons. Suivant la chaleur et l’humidité ambiantes, une génération de puces se renouvelle en **12 à 174 jours**. Juillet et Champigny Plage, août et les départs : c’est la saison où l’on revient d’une maison fermée pour trouver des puces au salon ([puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide)). Et dans un appartement chauffé, l’hiver ne coupe rien : une infestation née à la rentrée continue jusqu’au printemps si personne n’intervient.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Champigny-sur-Marne (94500) : comment nous procédons',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Tout commence par vos réponses : y a-t-il un animal ? Depuis quand êtes-vous dans ce logement ? Revenez-vous de vacances ? Avez-vous rapporté un meuble chiné ou un tapis d’occasion ? Envoyez-nous la photo d’une puce ou de vos piqûres : nous confirmons et chiffrons, à partir de **120 € TTC** pour un appartement ; un pavillon, une maison ou un local font l’objet d’un devis ([nos prix anti-puces](/tarifs/puces)).' },
      { t: 'La visite des recoins', x: 'Une fois chez vous, le technicien examine en premier le coin où se couche l’animal, puis ses lieux de vie : canapé, tapis, lit, lames du parquet, plinthes. En pavillon, il descend au sous-sol, regarde le garage et, s’il le peut, les combles ; en immeuble, il cherche autour des caves la présence de rongeurs. Sans animal au foyer, c’est ce tour qui révèle l’origine.' },
      { t: 'Le traitement lui-même', x: 'Nous traitons sols, plinthes et textiles avec un **insecticide professionnel contenant un régulateur de croissance** : les adultes meurent, et les stades jeunes ne parviennent plus à se transformer. Canapé, coussins et couchage reçoivent en plus la **vapeur sèche**. L’animal reste l’affaire du vétérinaire : nous ne le traitons pas, mais nous organisons notre passage autour de son rendez-vous.' },
      { t: 'Le suivi', x: 'Comptez environ **deux semaines** pendant lesquelles des puces sortent encore de leurs cocons. Aspirez quotidiennement, ou un jour sur deux, et videz le sac à l’extérieur ; évitez de détremper les sols. Des puces encore là **un mois plus tard** ? Il faudra peut-être retraiter, et nous revenons **si besoin**, la **garantie 1 an** couvrant ce retour. Vous recevez aussi une attestation à présenter au propriétaire ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Champigny-sur-Marne (94500) : cinq histoires campinoises',
    cas: [
      { t: 'Le chien des bords de Marne', x: 'Promené chaque soir le long de la rivière, il revient avec des puces malgré une pipette posée en retard. Une semaine après, les enfants ont les mollets couverts de boutons. Le vétérinaire reprend le traitement du chien ; nous traitons la maison, en commençant par l’entrée, son panier et le canapé où il s’allonge.' },
      { t: 'L’appartement repris au Bois-l’Abbé', x: 'Le nouveau locataire n’a pas d’animal et se fait piquer dès la première semaine. Son prédécesseur avait un chat : les cocons attendaient dans le sol. Après traitement, l’attestation que nous remettons accompagne son courrier au bailleur, qui devait lui livrer un logement sans parasites.' },
      { t: 'Le pavillon de Coeuilly et le chat du voisin', x: 'Un chat du quartier a pris ses habitudes sous la terrasse, et votre propre chat rentre avec des puces. Nous traitons l’intérieur, vous montrons comment fermer l’accès au dessous de terrasse et vous conseillons d’en parler au voisin : un seul animal non traité suffit à relancer le cycle.' },
      { t: 'Le local du Plateau sans aucun animal', x: 'Des salariés se plaignent de piqûres aux chevilles dans un atelier de la zone d’activités. Pas d’animal sur place, mais des traces de rongeurs près du stockage. Nous traitons les sols et coordonnons une intervention contre les rongeurs ; sans cela, les puces reviendraient.' },
      { t: 'La maison du centre rouverte après l’été', x: 'Partie en juillet avec le chien, la famille rentre fin août et se fait piquer dès le premier soir. Enfermées dans leurs cocons tout l’été, les puces n’attendaient que leur retour. Le traitement couvre chaque pièce que le chien occupait avant les vacances, au-delà de la seule pièce où l’on se fait piquer.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Champigny-sur-Marne : propriétaire, locataire ou syndic, qui prend en charge ?',
    paras: [
      'Tout part de la loi du 6 juillet 1989 : son article 6 impose de louer un logement **sans infestation d’espèces nuisibles ni parasites**, et service-public.fr compte l’absence d’animaux nuisibles parmi les conditions d’un logement décent. Si vous êtes piqué dès votre arrivée, dans un logement vacant ou laissé par un occupant qui avait un animal, la dépense incombe en principe au **bailleur**. Un courrier rapide, avec photos et date d’entrée, lance la démarche.',
      'Si c’est votre animal qui les a amenées en cours de location, vous payez en général le traitement. Mais si la source se trouve dans l’immeuble (rongeurs en cave, chat installé dans un local ou une cour), le **bailleur** ou le **syndic** doit faire intervenir sur les espaces communs, une désinsectisation qui peut ensuite être refacturée aux locataires au titre des **charges récupérables**.',
      'Propriétaire d’un pavillon, vous réglez votre traitement ; en copropriété, vous pouvez demander au syndic d’agir si la source est commune. Dans un grand ensemble comme le Bois-l’Abbé, alerter ensemble le gestionnaire et les voisins de palier empêche que l’infestation se poursuive à côté d’un logement fraîchement traité. Notre attestation mentionne les pièces concernées et la source supposée.',
    ],
  },
  faq: [
    { q: 'À Champigny-sur-Marne, quel budget pour en finir avec les puces ?', a: 'Pour un appartement, le traitement débute à **120 € TTC**, avec un devis gratuit donné avant tout déplacement. Pavillon avec jardin, maison sur plusieurs niveaux, local professionnel : prix sur devis ([détail des tarifs](/tarifs/puces)).' },
    { q: 'Êtes-vous disponibles en urgence à Champigny le week-end ?', a: 'Oui, tous les jours, samedi et dimanche inclus, et en soirée ; nous partons de Saint-Maurice. Nourrisson piqué, personne âgée, entrée dans un logement prévue le lendemain : précisez-le au téléphone pour que nous adaptions le créneau.' },
    { q: 'Mon chien longe la Marne chaque soir : est-ce là qu’il attrape ses puces ?', a: 'C’est possible. Les pelouses ensoleillées leur sont peu favorables, mais l’ombre humide des berges et des fourrés leur convient, et les rongeurs ou animaux sauvages qui y vivent peuvent en déposer (NPIC). D’où l’intérêt d’un antiparasitaire prescrit et renouvelé sans retard.' },
    { q: 'Je viens d’emménager dans une tour du Bois-l’Abbé et je me fais piquer : est-ce l’ancien locataire ?', a: 'Sans animal chez vous, c’est l’hypothèse à vérifier en premier : un logement vide peut garder des puces au cocon jusqu’à l’entrée de nouveaux habitants (université du Kentucky). Gardez des clichés datés et l’état des lieux, puis écrivez au bailleur.' },
    { q: 'Aux Mordacs, notre immeuble a des caves : peuvent-elles être à l’origine des puces ?', a: 'Oui, par l’intermédiaire des rongeurs ou des chats qui s’y abritent. Les logements bas sont touchés d’abord. Un courrier au gestionnaire s’impose ; en cas de souris avérées, le traitement des espaces communs suit ([souris à Champigny-sur-Marne](/souris/champigny-sur-marne)).' },
    { q: 'Mon jardin, dans le quartier du Maroc, reste humide : favorise-t-il les puces ?', a: 'Le nom du quartier rappellerait d’anciens marécages travaillés par des maraîchers. Les coins ombragés et humides conviennent aux jeunes puces, alors que le soleil les dessèche (NPIC). Dégagez les pieds de haie, éclaircissez les recoins et rentrez les vieux coussins : le jardin devient moins accueillant.' },
    { q: 'Dans mon pavillon de Coeuilly, le chat du voisin dort sous ma terrasse : que faire ?', a: 'Fermez l’accès au dessous de terrasse, et parlez-en au voisin : son chat y laisse des œufs que votre animal rapporte à l’intérieur. Si des puces sont déjà dans la maison, nous traitons l’intérieur ; le vétérinaire s’occupe de votre animal.' },
    { q: 'Mon appartement du centre a un vieux parquet : faut-il craindre les puces dans les joints ?', a: 'Les fentes entre les lattes sont des abris parfaits pour les larves et les cocons, hors de portée de la brosse. Le produit est appliqué en insistant sur ces rainures ; à vous ensuite d’y glisser le suceur plat de l’aspirateur pendant quinze jours.' },
    { q: 'Je travaille dans la zone d’activités du Plateau et je suis piqué : d’où viennent ces puces ?', a: 'Sans animal sur place, cherchez du côté des rongeurs ou des chats errants autour des stocks et des quais. Nous traitons le local, en dehors des heures de travail si besoin, et coordonnons une [dératisation à Champigny-sur-Marne](/deratisation/champigny-sur-marne) si des traces sont relevées.' },
    { q: 'Le sous-sol de ma maison près de la rivière est-il concerné ?', a: 'Il l’est dès que l’animal y dort ou y circule, ou que des indices de rongeurs y apparaissent. Un sous-sol où le chien a sa couverture fait partie du traitement ; un garage fermé où personne ne va reste en général hors du périmètre.' },
    { q: 'Notre famille revient d’un mois de vacances : pourquoi sommes-nous piqués dès le premier soir ?', a: 'Parce qu’au frais, une puce adulte peut rester **un an** enfermée dans son cocon (université de Californie) et sortir quand la maison revit. Aspirez toutes les pièces dès l’arrivée, jetez le sac dehors, puis appelez-nous si cela continue ([tout savoir sur les puces](/blog/puces-tout-savoir)).' },
    { q: 'Faut-il traiter l’animal et la maison au même moment ?', a: 'C’est l’idéal, avec au plus un ou deux jours d’écart. L’animal soigné seul reprend des puces au sol ; la maison traitée seule voit revenir des puces portées par l’animal. Le vétérinaire choisit le produit qui convient à votre compagnon.' },
    { q: 'Combien de temps rester hors du logement après le traitement ?', a: 'Le temps du séchage des sols, que le technicien vous précise selon le produit. Faites sortir l’animal, couvrez l’aquarium en coupant sa pompe, et attendez que tout soit sec avant de laisser un enfant marcher pieds nus.' },
    { q: 'Je vois encore des puces dix jours après : le traitement a-t-il échoué ?', a: 'Pas forcément. Pendant une quinzaine de jours, les derniers cocons libèrent des adultes, et selon l’université du Kentucky, croiser quelques puces pendant plusieurs semaines reste normal. Passé un mois, signalez-le : la garantie prévoit un retour si besoin.' },
    { q: 'Les puces peuvent-elles transmettre des vers ?', a: 'Le ténia **Dipylidium caninum** passe à l’animal qui avale une puce pendant sa toilette, et exceptionnellement à un enfant. Vétérinaire pour l’animal, médecin ou pharmacien pour l’enfant. Éliminer les puces met fin à la transmission.' },
    { q: 'Mes piqûres sont groupées sur les chevilles : puces ou punaises de lit ?', a: 'La puce saute depuis le sol, d’où les chevilles ; la punaise de lit pique plutôt pendant le sommeil, sur les zones découvertes. Pour trancher, une photo de l’insecte vaut mieux que celle des boutons : nous l’identifions gratuitement ([punaises de lit à Champigny-sur-Marne](/punaises-de-lit/champigny-sur-marne)).' },
    { q: 'Puis-je me débarrasser des puces avec une bombe achetée en supermarché ?', a: 'L’université du Kentucky déconseille les fumigènes contre les puces. Les larves et les cocons restent dans les fentes et les textiles ; c’est un traitement ciblé, associé à l’aspiration et aux soins de l’animal, qui les atteint.' },
    { q: 'Votre exterminateur peut-il venir discrètement dans mon immeuble ?', a: 'Oui : sur demande, notre **exterminateur** arrive dans un véhicule banalisé. L’attestation vous est remise personnellement ; vous décidez ensuite de la communiquer ou non au bailleur ou au syndic.' },
    { q: 'Intervenez-vous autour de Champigny-sur-Marne ?', a: 'Oui : sur l’autre rive, à [Saint-Maur-des-Fossés](/puces/saint-maur-des-fosses), à [Nogent-sur-Marne](/puces/nogent-sur-marne) et au [Perreux-sur-Marne](/puces/le-perreux-sur-marne), et dans les autres villes voisines, [Bry-sur-Marne](/puces/bry-sur-marne), [Villiers-sur-Marne](/puces/villiers-sur-marne), [Chennevières-sur-Marne](/puces/chennevieres-sur-marne) et [Joinville-le-Pont](/puces/joinville-le-pont), et plus largement partout dans le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles photos envoyer pour obtenir un devis ?', a: 'Une puce si vous en avez attrapé une, quelques piqûres, le couchage de l’animal et le sol (parquet, moquette, carrelage). Précisez la surface, pavillon ou appartement, et le quartier. Tout part sur WhatsApp, ou bien appelez le **07 68 07 72 19**.' },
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
      titre: 'Se débarrasser des puces à Champigny-sur-Marne (94500) : sept repères',
      points: [
        '**Budget** : 120 € TTC au minimum pour un appartement, devis offert pour un pavillon, une maison ou un local ([voir les tarifs](/tarifs/puces)).',
        '**Le logement d’abord** : 95 % des puces vivent dans les sols, les textiles et le panier, 5 % sur l’animal.',
        '**Les pistes campinoises** : bords de Marne, jardins des pavillons, caves des grands ensembles, logement repris ou fermé l’été.',
        '**Le traitement** : produit professionnel à régulateur de croissance au sol et sur les tissus, vapeur sèche pour le canapé et le panier.',
        '**Le vétérinaire** soigne l’animal en parallèle.',
        '**La suite** : aspirateur chaque jour durant quinze jours ; nouveau passage si besoin, sous garantie d’un an.',
        '**Urgence** : tous les jours, en soirée et le week-end, au départ de Saint-Maurice ; voiture sans logo si vous le demandez.',
      ],
    },
    barometre: 'Nombre d’œufs, hauteur de saut, durée du cycle, efficacité de l’aspirateur : les sources publiques de chaque chiffre figurent au pied de la page. Notre méthode générale est décrite sur [la page puces en Île-de-France](/services/puces) et l’article [les puces de A à Z](/blog/puces-tout-savoir).',
    interventionNote: 'Piqué sans avoir d’animal ? L’article [des puces chez soi sans chien ni chat](/blog/puces-maison-sans-animal) fait le tour des origines possibles. Pour vérifier qu’il s’agit bien de puces, répondez aux questions de l’outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Champigny-sur-Marne : ce que nous utilisons, et ce que nous évitons',
      intro: 'Une seule méthode ne peut pas atteindre à la fois l’œuf sur le tapis, la larve dans le parquet et le cocon sous le meuble. Nous associons donc plusieurs moyens.',
      items: [
        { t: 'Un insecticide avec régulateur de croissance', x: 'Notre technicien Certibiocide en traite le sol, le bas des murs et les tissus ; les adultes y succombent, les stades jeunes s’arrêtent en route. C’est le pilier du traitement.' },
        { t: 'La vapeur sèche sur les textiles', x: 'Très chaude et presque sans eau, elle s’occupe sans produit du canapé, des coussins et du lit de l’animal.' },
        { t: 'L’aspiration, en amont et en aval', x: 'Neuf œufs sur dix partent dans le sac, mais à peine un quart des larves : un geste indispensable avant notre venue et pendant deux semaines, qui ne suffit jamais seul.' },
        { t: 'Le lavage en machine à 60 °C', x: 'Couchage, plaids, draps et housses avant notre arrivée ; ce qui ne se lave pas passe à la vapeur.' },
        { t: 'Pas de fumigène', x: 'Jugés inadaptés aux puces par l’université du Kentucky, ils sont remplacés chez nous par un traitement dirigé vers les refuges des larves et des cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Champigny-sur-Marne : six atouts de notre société de désinsectisation face aux puces',
      items: [
        { t: 'Un tarif clair', x: 'Un appartement à partir de 120 € TTC ; pour le reste, un devis sur photo, offert.' },
        { t: 'La source cherchée', x: 'Marne, jardin, caves, ancien occupant, meuble d’occasion : identifier l’origine évite la rechute.' },
        { t: 'Un traitement complet', x: 'Chaque pièce occupée par l’animal, ses tissus et son panier sont traités.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du Certibiocide, ils emploient des produits autorisés et vous laissent des consignes simples pour la famille.' },
        { t: 'La discrétion', x: 'Véhicule banalisé sur demande, dans un pavillon comme dans une tour.' },
        { t: 'Garantie et attestation', x: 'Douze mois de garantie, un retour si nécessaire, un document écrit pour votre propriétaire ou votre syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Champigny-sur-Marne : préparer la maison',
      faire: [
        'Un grand coup d’**aspirateur** partout où passe l’animal, meubles et plinthes compris, sac évacué **à l’extérieur**.',
        'Passer en machine à **60 °C** le couchage, les plaids, les draps et les housses.',
        'Prévenir le **vétérinaire** pour soigner l’animal dans les mêmes jours.',
        'Dégager le **plancher** : jouets, chaussures, sacs.',
        'Envoyer une **photo** des piqûres ou d’une puce pour le devis.',
      ],
      eviter: [
        'Utiliser un **fumigène** ou une bombe du commerce.',
        'Passer une **serpillière détrempée** la veille.',
        'Déplacer le panier dans une **autre pièce** : la zone à traiter s’agrandit.',
        'Faire l’impasse sur les **soins de l’animal**, même casanier.',
        'Remiser les textiles infestés dans le **garage** ou l’**abri de jardin**.',
      ],
      note: 'Retour de congés et piqûres dès le premier soir ? Commencez par [notre article sur les puces après les vacances](/blog/puces-retour-de-vacances-logement-vide).',
    },
    tarifsIntro: 'À Champigny-sur-Marne, le coût d’une désinsectisation contre les puces dépend de la surface, du nombre de pièces occupées par l’animal et du type de logement (pavillon avec sous-sol, appartement, local). Vous le connaissez d’avance, après envoi d’une photo ou un simple appel.',
    garantie: {
      titre: 'Des puces encore présentes après notre traitement à Champigny-sur-Marne ? La garantie',
      paras: [
        'Quelques puces aperçues après coup font partie du processus : les derniers cocons s’ouvrent durant une quinzaine de jours, et l’université du Kentucky ne s’alarme pas d’en voir encore un peu pendant plusieurs semaines. Gardez l’aspirateur en route.',
        'Si elles résistent **plus d’un mois**, un second traitement peut s’imposer. Durant **un an**, nous revenons sur place, cherchons ce qui entretient l’infestation (animal non traité, rongeurs, chat du voisinage, pièce oubliée) et traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et entreprises de Champigny-sur-Marne : les puces à l’échelle collective',
      intro: 'Dans les grands ensembles comme dans les zones d’activités, une source commune peut toucher plusieurs logements ou locaux. Un rapport écrit suit chaque visite.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Caves, parkings, locaux à déchets : recherche des rongeurs ou chats installés, traitement des espaces collectifs et des appartements piqués, en lien avec la dératisation.' },
        { t: 'Propriétaires bailleurs', x: 'Entre deux baux, désinsectisation d’un logement quitté avec un animal, attestation comprise.' },
        { t: 'Entreprises du Plateau', x: 'Ateliers, entrepôts, bureaux de la zone d’activités : inspection et traitement sur devis, hors des horaires d’ouverture.' },
        { t: 'Métiers animaliers', x: 'Toilettage, pension, garde : visites régulières, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder les puces loin de chez vous, à Champigny',
      items: [
        { t: 'Un antiparasitaire à jour', x: 'Sur ordonnance du vétérinaire, sans oublier les rappels, surtout pour un chien des bords de Marne.' },
        { t: 'L’aspirateur chaque semaine', x: 'Un passage hebdomadaire sur sols, plinthes et canapé ôte les œufs avant l’éclosion.' },
        { t: 'Le couchage au propre', x: 'Panier et plaids régulièrement lavés à 60 °C.' },
        { t: 'Un jardin moins accueillant', x: 'Dégagez dessous de terrasse, abris et pieds de haie, où les chats du voisinage se couchent : au soleil, les jeunes puces ne tiennent pas.' },
        { t: 'Les caves sous surveillance', x: 'Une crotte de souris ou de rat dans la cave ? Prévenez le gestionnaire avant que les puces ne montent.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Champigny-sur-Marne (94500) : société de désinsectisation disponible 7j/7',
      paras: [
        'Bébé couvert de piqûres, personne âgée qui ne dort plus, emménagement impossible : nous classons ces cas en **urgences** et les faisons passer devant, dimanche et soirée compris.',
        'Une image sur WhatsApp ou un appel au **07 68 07 72 19**, et le tarif comme l’heure vous sont donnés. Équipé d’un pulvérisateur et d’un appareil à vapeur sèche, notre **exterminateur de puces** traite le logement de fond en comble lors d’une même visite.',
      ],
    },
    mairieNote: 'À Champigny-sur-Marne, quand rongeurs ou chats des espaces communs sont en cause, le **bailleur** ou le **syndic** est votre premier contact. Des rats dans la rue, un parc ou un équipement municipal relèvent quant à eux de la **mairie**.',
  },
}

export default fiche
