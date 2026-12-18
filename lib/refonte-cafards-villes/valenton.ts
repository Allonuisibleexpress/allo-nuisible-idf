// Cafards à Valenton (94460), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94074) et dossier maquettes/outils/derat-blocs/dossiers/valenton.txt (extraits Wikipédia).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94074', 'Valenton')
const WIKI_VAL = wiki('Valenton', 'quartiers, Plage bleue, usine Seine-Amont, zones d’activités, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Logements sociaux de la Lutèce et des Polognes, pavillons du Coteau et des Tourelles, immeubles neufs du Val Pompadour, restaurants du Champ-Saint-Julien : Valenton réunit sur à peine plus de 5 km² des logements très différents, donc des problèmes de blattes très différents. Nous commençons par reconnaître la blatte et son chemin, puis nous traitons à la source.',
  societe: {
    titre: 'Société de désinsectisation à Valenton (94460) : une petite ville, huit quartiers très différents',
    paras: [
      'Valenton compte **14 406 habitants** sur **5,31 km²** (Insee). Wikipédia y distingue huit quartiers : le **Fonx**, le **Centre-ville**, la **Lutèce**, le **Coteau**, les **Polognes**, les **Tourelles**, le **Champ-Saint-Julien** et le **Val Pompadour**. Entre eux, tout change : logements sociaux d’un côté, maisons individuelles de l’autre, zone commerciale et triage ferroviaire plus loin. Pour qui traque les blattes, cela fait autant de terrains distincts.',
      'La **blatte germanique** profite des cuisines d’immeuble, des réserves de restaurant et des appartements récents reliés par leurs gaines. La **blatte orientale**, plus grosse et plus sombre, se rencontre dans les sous-sols et le long des canalisations. La commune accueille en outre l’**usine d’assainissement Seine-Amont**, en service depuis 1987 selon Wikipédia : les réseaux d’eaux usées occupent une place à part dans ce secteur. Avant de sortir le moindre flacon, notre **société de désinsectisation** croise ces données : quartier, bâtiment, espèce.',
      'Nous venons de **Saint-Maurice**, du lundi au dimanche, y compris en fin de journée. À Valenton, nous intervenons aussi contre d’autres nuisibles : [punaises de lit à Valenton](/punaises-de-lit/valenton), [souris à Valenton](/souris/valenton), [dératisation à Valenton](/deratisation/valenton), [fourmis à Valenton](/fourmis/valenton) et [acariens à Valenton](/acariens/valenton).',
    ],
  },
  chiffres: [
    { valeur: '2 710 hab/km²', texte: 'environ à Valenton (14 406 habitants sur 5,31 km²) : une commune compacte où résidences, pavillons et zones d’activités se touchent.', source: GEO },
    { valeur: '11', texte: 'zones d’activités sur le territoire communal, d’après Wikipédia, avec un site de transport combiné rail-route au nord : beaucoup d’entrepôts, de livraisons et de cartons, donc de passagers clandestins possibles.', source: WIKI_VAL },
    { valeur: '18 à 50', texte: 'œufs : c’est la fourchette que contient l’étui pondu par une blatte germanique, avec une trentaine en moyenne. Accroché à la mère durant l’incubation, il échappe à bien des produits.', source: WIKI_GERMANIQUE },
    { valeur: '15 °C', texte: 'sous ce seuil, les jeunes blattes germaniques n’atteignent plus l’âge adulte (université Rutgers). Dans un logement chauffé, la reproduction ne s’arrête donc jamais.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Valenton : quartier par quartier, ce que nous vérifions',
    intro: 'Du **Val Pompadour** au nord jusqu’aux **Tourelles** au sud, en passant par la **Lutèce** au bord de la Plage bleue, le **centre** et son marché, et le **triage** : voici, pour chaque secteur, où nous cherchons les blattes en premier.',
    zones: [
      {
        nom: 'Le Val Pompadour, quartier en construction',
        texte: 'Wikipédia décrit le **Val Pompadour** comme un quartier d’habitations **en pleine expansion**, desservi par la gare RER D de Créteil-Pompadour et par plusieurs lignes de bus. Des immeubles récents, des emménagements nombreux : les blattes germaniques arrivent souvent dans les **cartons** et l’**électroménager** des nouveaux occupants, puis se répandent par les **gaines techniques**. Plus on agit tôt, plus le traitement reste limité à un ou deux logements.',
        photo: photoVille('valenton', 'vue-aerienne-val-pompadour.jpg', 'Vue aérienne du nord de Valenton et du Val Pompadour', 'Le **nord de Valenton** et le Val Pompadour vus du ciel : immeubles récents et arrivées nombreuses, un terrain propice aux blattes transportées dans les cartons.', 'Suaudeau', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue-aerienne-de-Valenton-nord.jpg'),
      },
      {
        nom: 'La Lutèce, au bord de la Plage bleue',
        texte: 'La **Lutèce**, quartier composé majoritairement de logements sociaux selon Wikipédia, borde le **parc départemental de la Plage bleue** et son plan d’eau. Dans ces immeubles, le problème est d’abord collectif : une colonie installée derrière l’évier d’un logement gagne les voisins par les **colonnes**. Après le traitement de votre logement, le technicien note les points de passage dans un compte rendu : c’est la pièce à transmettre au bailleur, qui décide d’une intervention sur l’immeuble.',
        photo: photoVille('valenton', 'lac-plage-bleue.jpg', 'Le lac du parc de la Plage bleue à Valenton', 'Le **lac de la Plage bleue** : la Lutèce voisine est faite d’immeubles où les blattes se déplacent par les colonnes.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_de_la_Plage-Bleue_01.jpg'),
      },
      {
        nom: 'Le Centre-ville, le Fonx et le marché',
        texte: 'Le **Centre-ville** réunit commerces, nombreux logements et le **marché principal** ; le **Fonx**, juste à côté, compte lui aussi plusieurs commerces. L’**église Notre-Dame-de-l’Assomption** rappelle le village d’autrefois, longtemps tourné vers la vigne selon Wikipédia. Commerces de bouche, réserves et caves : nous intervenons boutique fermée et regardons aussi les sous-sols, domaine de la blatte orientale.',
        photo: photoVille('valenton', 'eglise-assomption.jpg', 'L’église Notre-Dame-de-l’Assomption de Valenton', 'L’**église Notre-Dame-de-l’Assomption**, au centre : commerces et caves voisines demandent une inspection soigneuse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Assomption_Valenton_1.jpg'),
      },
      {
        nom: 'Le Coteau, les Tourelles et les Polognes',
        texte: 'Sur le plateau, le **Coteau** est fait de pavillons et de quelques immeubles ; les **Tourelles**, sur son flanc, sont pavillonnaires et touchent Villeneuve-Saint-Georges ; les **Polognes**, à l’est du Coteau, regroupent des logements sociaux (Wikipédia). Deux logiques cohabitent donc : en maison, on cherche du côté de la cave, du garage et des siphons ; en immeuble, du côté des gaines partagées avec les voisins.',
        photo: photoVille('valenton', 'allee-tourelles.jpg', 'L’allée des Tourelles bordée de haies à Valenton', 'L’**allée des Tourelles** : dans les pavillons, les cafards remontent plutôt par une évacuation ou arrivent avec un carton.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Tourelles_-_Valenton_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Le Champ-Saint-Julien et le triage',
        texte: 'Le **Champ-Saint-Julien** est une zone commerciale avec de nombreuses moyennes surfaces, des entreprises et des **restaurants**, en limite du Quartier Nord de Villeneuve-Saint-Georges. Non loin, le **triage ferroviaire** subsiste sur le territoire communal. Pour les cuisines et les réserves de ce secteur, nous proposons un suivi régulier, avec un registre et une attestation à présenter aux services d’hygiène.',
        photo: photoVille('valenton', 'friches-gare-de-triage.jpg', 'Talus de friches et arbustes surplombant les voies du triage ferroviaire à Valenton', 'Le **triage** vu depuis la Plage bleue : autour, entrepôts et zones commerciales reçoivent chaque jour des marchandises dans lesquelles des blattes peuvent voyager.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_triage_de_Valenton_@_Parc_d%C3%A9partemental_de_la_Plage-Bleue_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards à Valenton : reconnaître l’espèce en 4 photos',
    intro: 'Logement de la Lutèce, pavillon des Tourelles ou réserve d’un restaurant du Champ-Saint-Julien : l’insecte n’est pas toujours le même, et le traitement non plus. Ces quatre images couvrent ce que nous voyons à Valenton ; une photo envoyée par WhatsApp lève les derniers doutes.',
    items: [
      {
        nom: 'La blatte germanique, la blonde des cuisines',
        texte: 'Couleur caramel, longue de **13 à 16 mm**, elle porte **deux lignes sombres** sur le corselet. Strictement domestique, elle se cale dans la tiédeur humide : arrière de la plaque de cuisson, meuble d’évier, moteur de lave-vaisselle ou de cafetière. C’est elle que l’on trouve dans les cuisines d’immeuble et les restaurants de Valenton.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique**, couleur caramel, deux lignes sombres : l’espèce des cuisines.' },
      },
      {
        nom: 'La blatte orientale, grande et noire',
        texte: 'Plus imposante (**18 à 29 mm**), presque noire, brillante, elle avance posément et **ne s’envole jamais**. Son monde : **sous-sols**, **collecteurs**, **tuyauteries**. Elle s’introduit dans les logements par un siphon à sec ou un passage de tuyau. À Valenton, nous la croisons surtout dans les sous-sols de maisons et dans les caves.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** adultes et jeunes : grandes, sombres, attachées aux lieux humides.' },
      },
      {
        nom: 'L’oothèque, l’enveloppe des œufs',
        texte: 'Chez la germanique, c’est un étui brun et dur de **6 mm à peu près**. La femelle le transporte au bout de l’abdomen pendant presque toute l’incubation, soit à peu près **30 jours**, ce qui met les œufs hors d’atteinte de beaucoup d’insecticides. La blatte orientale abandonne le sien près d’une source de nourriture. Pour le reconnaître, voyez [notre article sur les oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **blatte germanique** femelle et son **oothèque**, gardée jusqu’à l’éclosion.' },
      },
      {
        nom: 'Les jeunes, signe d’une colonie active',
        texte: 'À la naissance, **3 mm** environ, une teinte **foncée**, **aucune aile** : on les confond facilement avec une petite fourmi ou une punaise. Voir à la fois des petits et des adultes indique que la colonie se reproduit depuis un moment ; c’est le signal qu’il faut traiter sans tarder ([comment reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : leur présence prouve que la colonie pond chez vous.' },
      },
    ],
  },
  local: {
    titre: 'Valenton au quotidien : réseaux, livraisons, chantiers et chauffage',
    paras: [
      'Valenton est traversée de **réseaux** : l’usine d’assainissement Seine-Amont au nord, les voies du triage, les grandes routes (A86, RN6). La blatte orientale emprunte volontiers les canalisations et remonte là où un **siphon s’est vidé** : douche d’une chambre d’amis, lavabo de garage, bonde de cave. Remplir ces évacuations d’eau chaque semaine coupe ce chemin à peu de frais ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
      'Avec ses **onze zones d’activités** et son site de transport combiné, la commune voit passer chaque jour palettes, cartons et marchandises. La blatte germanique ne se fixe pas sur les personnes, mais elle voyage très bien dans les **emballages** et les **appareils**. Pour un commerce ou un entrepôt, déballer loin des zones de stockage alimentaire et jeter les cartons aussitôt est la première barrière.',
      'Au **Val Pompadour**, les emménagements se succèdent au fil des livraisons de logements neufs. Un réfrigérateur d’occasion, un micro-ondes donné par un proche, un meuble de cuisine démonté : autant de cachettes pour des oothèques. Avant de brancher un appareil récupéré, éclairez son dos et son compresseur, là où se glissent les capsules d’œufs.',
      'Enfin, dans les immeubles de la Lutèce, des Polognes ou du centre, le **chauffage** maintient les cuisines au-dessus de **15 °C** toute l’année. Or l’université Rutgers situe à ce niveau la limite sous laquelle les nymphes de blatte germanique ne terminent plus leur croissance. Autrement dit, l’hiver ne freine pas une colonie installée dans un appartement ; seul un traitement le fait.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Valenton (94460) : notre méthode en 4 temps',
    etapes: [
      { t: 'Le devis sur photo', x: 'Une photo de l’insecte, de ses déjections ou d’un étui d’œufs nous permet de nommer l’espèce et de chiffrer à distance : **dès 120 € TTC** pour un T1 ou un T2 ; grand appartement, maison ou commerce sur devis offert ([nos tarifs](/tarifs/cafards)).' },
      { t: 'La recherche des nids', x: 'Lampe frontale et miroir d’inspection en main, notre intervenant passe en revue appareils ménagers, meuble d’évier, charnières, plinthes et traversées de canalisations. En immeuble, il regarde la gaine technique ; en pavillon, la cave, le garage et les siphons ; en restaurant, la plonge et le dessous des équipements chauds.' },
      { t: 'Le traitement', x: 'D’abord des points de gel professionnel sur les trajets des insectes ; ensuite, face à une population nombreuse, un insecticide professionnel durable appliqué fissure par fissure par un technicien **Certibiocide**. La **vapeur sèche**, sans produit, complète le travail dans les joints et près des aliments.' },
      { t: 'Le suivi', x: 'Des œufs encore protégés éclosent parfois après notre départ ; le retour de contrôle inscrit au devis sert à frapper cette génération avant qu’elle ne se reproduise. Vous gardez une **garantie d’un an** et un justificatif écrit, à produire auprès d’un bailleur, d’un syndic ou des services sanitaires.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Valenton (94460) : les appels les plus fréquents',
    cas: [
      { t: 'L’appartement où les blattes reviennent de chez le voisin', x: 'À la Lutèce ou aux Polognes, un locataire traite seul sa cuisine, puis les cafards reviennent. La colonie vit dans la **colonne** et ressort chez plusieurs voisins. Nous traitons, relevons les entrées, et le constat écrit sert à obtenir du bailleur un traitement de la cage d’escalier ou du bâtiment.' },
      { t: 'Le logement neuf du Val Pompadour', x: 'Quelques semaines après l’emménagement, de petites blattes claires apparaissent près du réfrigérateur. Elles sont souvent arrivées avec un carton ou un appareil. Une colonie jeune se règle rapidement au gel ; si d’autres logements sont touchés, le syndic doit être prévenu.' },
      { t: 'Le restaurant du Champ-Saint-Julien', x: 'Fourneaux brûlants, plonge toujours mouillée, cartons livrés chaque matin : la blatte germanique y a table ouverte. Nos visites ont lieu entre deux services ; chacune est consignée, conformément au texte européen de 2004 sur l’hygiène des aliments ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le gros cafard noir dans le pavillon du Coteau', x: 'Une blatte sombre de plus de 2 cm qui sort la nuit près de la buanderie : c’est la **blatte orientale**, montée du sous-sol ou d’une évacuation. Le sous-sol et les pièces humides sont traités, puis le technicien vous désigne les siphons à remettre en eau et les jours à boucher ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Les cafards découverts dans la chambre', x: 'Quand les blattes se montrent loin de la cuisine, la colonie est déjà grande ou suit une gaine qui traverse la pièce. Le technicien remonte jusqu’au point chaud et humide qui les nourrit, puis traite tout l’appartement, pas seulement la pièce où on les voit ([un cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Valenton : locataire, bailleur ou syndic, qui prend en charge le traitement ?',
    paras: [
      'Dans les quartiers d’**habitat social** comme la Lutèce ou les Polognes, la question revient souvent. Un texte fait référence : la **loi de 1989**, dont l’article 6 oblige le bailleur à louer un logement débarrassé de toute infestation de nuisibles et de parasites. Des blattes déjà là à l’arrivée relèvent donc en principe de lui ; signalez-les par écrit, photos datées jointes.',
      'Quand les blattes touchent plusieurs logements ou les **parties communes** (colonnes montantes, local poubelles, sous-sols), il revient au bailleur ou au **syndic** de faire traiter tout le bâtiment : traiter un appartement isolé dans un immeuble infesté ne tient pas. Les dépenses de désinsectisation des parties communes font partie des **charges récupérables** (service-public.fr).',
      'Si l’infestation se déclare en cours de bail et reste circonscrite à votre logement, le coût revient généralement au locataire. Au Coteau ou aux Tourelles, le propriétaire d’un pavillon assume évidemment son propre traitement. Dans tous les cas, notre attestation (pièces traitées, espèce, points d’entrée) appuie vos démarches ([qui paie les nuisibles en location ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’une désinsectisation contre les cafards à Valenton ?', a: 'Un T1 ou un T2 coûte **120 € TTC** au minimum. Au-delà (grand appartement, maison, commerce ou infestation importante), le devis est gratuit, fait sur photo ou par téléphone, et vous le recevez avant notre déplacement ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'J’habite à la Lutèce : pourquoi les cafards reviennent-ils malgré mes efforts ?', a: 'Votre cuisine est raccordée, comme celles des voisins, à des **colonnes** et **gaines** que les blattes empruntent. Tant qu’un voisin reste infesté, vos placards seront recolonisés. La solution combine trois gestes : traiter chez vous, obturer les traversées de tuyaux, et obtenir du bailleur une intervention sur toute la cage d’escalier.' },
    { q: 'Je viens d’emménager au Val Pompadour et j’ai déjà des cafards : est-ce normal ?', a: 'Ce n’est pas rare dans un quartier où beaucoup de gens arrivent en même temps : les blattes voyagent dans les cartons et l’électroménager, puis passent par les gaines. Signalez-le au syndic ou au bailleur et faites traiter vite, tant que la colonie est jeune.' },
    { q: 'Les pavillons du Coteau et des Tourelles ont-ils aussi des cafards ?', a: 'Oui, mais différemment. En maison, pas de colonne partagée : les blattes germaniques arrivent avec des affaires, et les blattes orientales remontent par les évacuations et la cave. Le traitement se concentre sur la cuisine, la buanderie, le sous-sol et les siphons.' },
    { q: 'L’usine d’assainissement et les réseaux attirent-ils les cafards ?', a: 'Les égouts sont le milieu de la blatte orientale, et un réseau d’eaux usées existe partout en ville. Ce qui compte chez vous, c’est l’étanchéité des **siphons** et des passages de canalisations : un siphon plein d’eau suffit à bloquer la remontée.' },
    { q: 'Traitez-vous les restaurants et commerces du Champ-Saint-Julien ?', a: 'Oui : restaurants, restauration rapide, commerces alimentaires et réserves. Les interventions ont lieu rideau baissé ; plan de lutte et registre tenus à jour accompagnent l’attestation remise pour les inspections. Le rythme du suivi s’adapte à l’activité.' },
    { q: 'Les commerçants du marché du centre-ville sont-ils concernés ?', a: 'Un règlement européen de 2004 impose à quiconque manipule des aliments des procédures écrites contre les nuisibles. Pour un commerce du centre ou un local de stockage, nous mettons en place un suivi adapté, avec traçabilité écrite.' },
    { q: 'Le bailleur refuse d’agir alors que tout l’immeuble a des blattes : que faire ?', a: 'Envoyez un courrier recommandé avec photos datées et la liste des logements touchés, en rappelant l’obligation de traiter les parties communes. Notre attestation de passage peut y être jointe. Faute de réaction, et si la salubrité de l’immeuble est menacée, la mairie peut être alertée.' },
    { q: 'Le froid de l’hiver va-t-il régler le problème ?', a: 'Non. Le seuil de 15 °C, en deçà duquel les nymphes ne mûrissent plus (université Rutgers), n’est jamais atteint dans un appartement chauffé : les pontes s’enchaînent de décembre à mars comme en été.' },
    { q: 'Pouvez-vous intervenir en urgence à Valenton ?', a: 'Oui, tous les jours, y compris tard le soir, le samedi et le dimanche, sans majoration. Nous traitons en priorité les situations d’**urgence** : restaurant avant une inspection, cafards visibles en plein jour, logement avec un bébé. Une photo sur WhatsApp et nous vous proposons un créneau.' },
    { q: 'Faut-il quitter son appartement pendant le traitement ?', a: 'Pour un traitement au gel, non : les gouttes sont posées hors de portée. Si une pulvérisation est faite, sortez des pièces traitées le temps indiqué par le technicien, en général quelques heures, puis aérez. Prévenez-nous si vous avez des enfants en bas âge, êtes enceinte ou avez des animaux.' },
    { q: 'Quand ne verrai-je plus de cafards ?', a: 'Un gel appât met **une semaine ou davantage** à faire chuter franchement la population, selon les entomologistes de l’université de Californie. Le résultat définitif s’apprécie après quinze jours à trois semaines. Les premiers jours, en voir quelques-unes est normal : elles viennent consommer l’appât.' },
    { q: 'Pourquoi déconseillez-vous les bombes insecticides ?', a: 'Parce qu’elles repoussent les insectes au cœur des murs ou de l’autre côté de la cloison, sans toucher aux œufs, et que leurs résidus détournent les blattes du gel. Dans un immeuble, une bombe peut même déplacer le problème vers le logement d’à côté ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards transmettent-ils des maladies ?', a: 'Ils souillent ce qu’ils touchent en circulant entre poubelles, évacuations et plans de travail. Crottes et exuvies libèrent des **allergènes** qui peuvent aggraver un asthme, chez l’enfant surtout. Une raison de ne pas laisser une colonie s’installer.' },
    { q: 'Existe-t-il un traitement sans produit chimique ?', a: 'La **vapeur sèche** tue blattes et oothèques dans les joints, autour des plaques et dans les recoins atteignables, sans insecticide. Elle suffit parfois sur une petite infestation ; quand la colonie est logée dans une gaine, un gel est indispensable, et nous vous l’expliquons.' },
    { q: 'Comment préparer ma cuisine avant votre venue ?', a: 'Débarrassez le placard d’évier, enfermez vos denrées, laissez un passage derrière le frigo et la gazinière. Un coup d’aspirateur suffit : pas de serpillière détrempée sur les plinthes, et aucun spray la semaine d’avant.' },
    { q: 'Et si les blattes refont surface ?', a: 'Les pièces traitées restent sous **garantie un an** : un nouveau passage est organisé pour vérifier et traiter. Condition : avoir respecté les recommandations (nourriture fermée, poubelle fermée, pas de spray sur le gel). Quand l’origine se situe chez un voisin, le rapport écrit pèse dans vos échanges avec le gestionnaire.' },
    { q: 'L’acide borique ou le bicarbonate peuvent-ils suffire ?', a: 'Pas face à une colonie installée. Leur effet est lent, partiel sur les adultes, nul sur les œufs à l’abri dans leur étui. Ils peuvent servir de complément ou de surveillance, pas de solution ([ce que valent les astuces maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Couvrez-vous aussi les villes qui entourent Valenton ?', a: 'Oui, en particulier [Créteil](/cafards/creteil), [Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne), [Limeil-Brévannes](/cafards/limeil-brevannes) et [Villeneuve-Saint-Georges](/cafards/villeneuve-saint-georges), qui bordent la commune, et l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Par quel moyen obtenir un prix à Valenton ?', a: 'Une photo sur WhatsApp ou un appel au **07 68 07 72 19**, en indiquant votre quartier, le type de logement et les pièces touchées. Le chiffrage écrit qui suit est offert et ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VAL,
    RUTGERS_1322,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Valenton (94460) : l’essentiel en 7 points',
      points: [
        '**Budget** : un T1 ou un T2 à partir de 120 € TTC, chiffrage offert pour le reste ([nos tarifs](/tarifs/cafards)).',
        '**Immeubles** de la Lutèce, des Polognes ou du Val Pompadour : les blattes passent par les colonnes, le bailleur ou le syndic doit suivre.',
        '**Pavillons** du Coteau et des Tourelles : cave, siphons et appareils d’occasion d’abord.',
        '**Outils** : appâts en gel, insecticide ponctuel quand il le faut, **vapeur sèche** pour éviter les produits.',
        '**Commerces et restaurants** : visites hors service, registre et attestation.',
        '**Garantie 1 an** sur les pièces traitées.',
        '**Horaires** : sept jours sur sept, départ de Saint-Maurice.',
      ],
    },
    barometre: 'Les données chiffrées de cette page (œufs par capsule, seuil thermique, efficacité des appâts) sont tirées de travaux universitaires et de textes publics. Notre dossier sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) et la page [cafards et blattes](/services/cafards-blattes) les replacent dans leur contexte.',
    interventionNote: 'Les photos de nos interventions se trouvent plus bas. Un doute sur l’identité de votre visiteur ? Comparez avec [le petit cafard marron clair](/blog/petit-cafard-marron-clair) ou avec [ces insectes souvent pris pour des cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Gel, pulvérisation, vapeur : comment traiter les cafards à Valenton ?',
      intro: 'Une cuisine de la Lutèce, la cave d’une maison du Coteau et la plonge d’un restaurant du Champ-Saint-Julien n’appellent pas le même traitement. La décision se prend avec vous, arguments à l’appui.',
      items: [
        { t: 'Le gel appât', x: 'Le gel se dépose goutte à goutte sur les itinéraires des insectes. Avalé, il les tue dans leur repaire, puis contamine leurs congénères. Les chercheurs californiens le jugent plus performant que le spray ([pourquoi un gel peut échouer](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'La pulvérisation ciblée', x: 'Réservée aux colonies nombreuses et aux sous-sols envahis par la blatte orientale, elle consiste en un insecticide professionnel durable, que le technicien **Certibiocide** dépose dans les interstices et au pied des murs, loin de la table et du plan de travail.' },
        { t: 'La vapeur sèche', x: 'Projetée à haute température avec peu d’eau, elle tue insectes et étuis d’œufs dans les rainures et à l’arrière des appareils, sans substance ajoutée. Un bon choix dans un foyer avec de jeunes enfants.' },
        { t: 'Le colmatage', x: 'Fourreaux mal jointoyés, coffrages béants : en immeuble, ce sont les couloirs des blattes. Le technicien vous les signale et explique comment les obturer, à moins que le devis n’inclue ce travail.' },
        { t: 'Ce qu’il vaut mieux éviter', x: 'Aérosols et diffuseurs fumants du supermarché : ils exilent les blattes chez les voisins et dégoûtent les survivantes du gel.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos cafards à notre société de désinsectisation à Valenton',
      items: [
        { t: 'Un prix fixé d’avance', x: 'Le T1 ou T2 dès 120 € TTC ; plus grand, chiffré gratuitement d’après photo.' },
        { t: 'Un traitement adapté au quartier', x: 'Immeuble, pavillon ou commerce : l’inspection ne commence pas au même endroit.' },
        { t: 'Une identification sûre', x: 'Germanique ou orientale, nous savons où chercher chacune.' },
        { t: 'Des techniciens certifiés', x: 'Tous titulaires du Certibiocide, ils posent des produits homologués à l’écart des enfants et des animaux de compagnie.' },
        { t: 'Un document pour vos démarches', x: 'Attestation précisant pièces traitées, espèce et passages repérés, utile face au bailleur.' },
        { t: 'Un exterminateur du secteur', x: 'Saint-Maurice n’est pas loin : repasser à Valenton pour une vérification ne pose aucun problème.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Valenton : les bons gestes',
      faire: [
        'Transvaser **farine, riz, biscuits et nourriture animale** dans des contenants étanches.',
        'Laver la **vaisselle** le soir et essuyer l’évier.',
        'Descendre la **poubelle** fermée chaque jour.',
        'Remplir d’eau les **siphons** des pièces peu utilisées.',
        'Conserver une **image** de l’insecte pour le chiffrage.',
      ],
      eviter: [
        'Tout **aérosol** ou **diffuseur**, qui pousse les blattes ailleurs.',
        'Détremper les **bas de murs** la veille.',
        'Garder les **cartons** de déménagement dans la cuisine.',
        'Transporter un **appareil colonisé** d’une pièce à l’autre.',
        'Espérer que les **gelées** fassent le ménage.',
      ],
      note: 'D’où viennent-elles, et pourquoi chez vous ? Réponses dans [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Valenton, le montant varie selon le bien (appartement, pavillon avec sous-sol, local commercial), la blatte en cause et l’ancienneté de la colonie. Vous le recevez par écrit avant que nous nous déplacions.',
    garantie: {
      titre: 'Cafards revenus à Valenton : ce que prévoit notre garantie',
      paras: [
        'Un retour de blattes s’explique toujours : c’est la première chose que nous élucidons. Dans les immeubles de la Lutèce, des Polognes ou du Val Pompadour, l’explication tient fréquemment à un **appartement mitoyen** resté infesté ou à une **gaine** commune ; en pavillon, une cave oubliée ou un **siphon sec** ; ailleurs, des aliments laissés accessibles ou une bombe vaporisée sur le gel.',
        'Douze mois durant, si les insectes reparaissent dans les pièces garanties, une nouvelle visite et un nouveau traitement sont assurés. Lorsque le foyer se trouve dans les parties communes, le rapport du technicien sert d’argument pour exiger du bailleur ou du syndic une action collective.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, entrepôts et résidences de Valenton : un suivi contre les cafards',
      intro: 'Zone commerciale, zones d’activités, marché : à Valenton, beaucoup d’entreprises manipulent des denrées ou des marchandises. Le droit européen (règlement de 2004 sur l’hygiène des denrées) oblige les entreprises alimentaires à se doter de procédures écrites contre les nuisibles.',
      items: [
        { t: 'Restaurants et restauration rapide', x: 'Fourneaux, plonge, chambre froide : visites entre les services et traçabilité complète.' },
        { t: 'Commerces alimentaires', x: 'Réserves et livraisons contrôlées, gel dans les zones chaudes, passages réguliers.' },
        { t: 'Entrepôts et locaux d’activité', x: 'Contrôle des zones de réception et de stockage, où les blattes arrivent avec les palettes.' },
        { t: 'Bailleurs et syndics', x: 'Opérations par escalier ou par immeuble, sous-sols et locaux inclus, bilan détaillé appartement par appartement.' },
      ],
    },
    prevention: {
      titre: 'Cafards à Valenton : tenir bon une fois le traitement fait',
      items: [
        { t: 'L’eau', x: 'Un robinet qui goutte nourrit une colonie : réparez, séchez l’évier le soir, gardez les siphons remplis.' },
        { t: 'La nourriture', x: 'Contenants hermétiques, écuelle du chat retirée la nuit, plaques et four dégraissés.' },
        { t: 'Les passages', x: 'Un joint de silicone autour de chaque tuyau traversant coupe la route aux blattes des voisins.' },
        { t: 'Les cartons', x: 'Ne les gardez pas : les oothèques s’y collent et y restent au chaud.' },
        { t: 'La surveillance', x: 'Deux plaques engluées, sous l’évier et près du frigo, servent de sentinelles.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Valenton (94460) : notre société de désinsectisation répond présent',
      paras: [
        'Des blattes qui circulent à midi, une cuisine professionnelle qui attend les inspecteurs, un bébé dans le logement : nous traitons ces **urgences** avant le reste, tous les jours, sans surcoût en soirée ou le week-end.',
        'Photo par WhatsApp ou appel au **07 68 07 72 19** : le tarif et l’heure de passage sont convenus aussitôt. L’**exterminateur de cafards** arrive de Saint-Maurice avec l’ensemble de son matériel, de quoi traiter complètement à la première visite.',
      ],
    },
    mairieNote: 'À Valenton, c’est au **bailleur** ou au **syndic** qu’il faut écrire en premier pour des blattes dans les couloirs, caves ou locaux d’un immeuble. Si le courrier reste sans suite alors que l’hygiène du bâtiment se dégrade, les services municipaux, compétents en matière de salubrité, peuvent prendre le relais.',
  },
}

export default fiche
