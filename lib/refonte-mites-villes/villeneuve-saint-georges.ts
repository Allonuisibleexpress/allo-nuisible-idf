// Mites à Villeneuve-Saint-Georges (25/12/2026). Angle : la ligne de la mite (départ, correspondances, terminus), dans une ville née du chemin de fer.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villeneuve-saint-georges.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94078', 'Villeneuve-Saint-Georges')
const WIKI_VILLE = wiki('Villeneuve-Saint-Georges', 'chemin de fer, sept quartiers, marché, HBM, logement en 2021, RER D et Câble 1')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Départ dans un sac de farine, correspondance sur l’étagère, terminus dans un angle du plafond : la mite alimentaire suit toujours la même ligne. Celle des vêtements a la sienne, de la couture au dessous du tapis. À Villeneuve-Saint-Georges, nous remontons chaque trajet jusqu’à sa gare de départ, et c’est là que nous traitons.',
  societe: {
    titre: 'Mites à Villeneuve-Saint-Georges (94190) : une société de désinsectisation qui part du point de départ',
    paras: [
      'Ce que vous voyez d’une infestation, ce sont des insectes en déplacement. La larve qui grimpe au mur a fini de manger, le papillon qui tourne sous la lampe cherche où pondre. Ni l’une ni l’autre ne se trouve à l’endroit du problème. Écraser des voyageurs ne ferme pas la gare : il faut retrouver l’aliment ou la laine d’où partent les générations successives.',
      'L’image du rail convient à Villeneuve-Saint-Georges, village agricole devenu ville cheminote après l’arrivée du train en **1847**, et dont le triage fut l’un des plus grands d’Europe. **36 221 habitants** y vivent sur **8,07 km²** (Insee), entre les quais de Seine, la vallée de l’Yerres et un plateau qui monte à 97 mètres. En 2021, on y comptait **68,5 % d’appartements** et **27,8 % de maisons** : deux réseaux, deux façons de circuler pour une mite.',
      'Notre **société de désinsectisation** est basée à **Saint-Maurice**. Ses techniciens **Certibiocide** se déplacent 7j/7, au même tarif le soir et le week-end. S’ils découvrent en route un autre passager, larve velue dans un lainage par exemple, ils vous le disent : c’est alors l’anthrène, traité sur notre page [anthrènes à Villeneuve-Saint-Georges](/anthrenes/villeneuve-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '36 221', texte: 'habitants à Villeneuve-Saint-Georges, soit 4 487 par km², du centre ancien aux pavillons du plateau.', source: GEO },
    { valeur: '27,8 %', texte: 'de maisons et 68,5 % d’appartements en 2021 : la ligne suivie par les mites traverse tantôt un étage, tantôt toute une maison.', source: WIKI_VILLE },
    { valeur: '50 jours', texte: 'environ : la durée typique du parcours complet d’une mite alimentaire, qui peut varier de 30 à 300 jours.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'la température à laquelle les larves de la mite des vêtements avancent le plus vite dans leur développement.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Villeneuve-Saint-Georges : cinq arrêts pour comprendre d’où partent les mites',
    intro: 'La commune compte **sept quartiers**, séparés par les voies, l’Yerres et le relief. Voici cinq arrêts et, à chacun, le point de départ que nous vérifions avant tous les autres.',
    zones: [
      {
        nom: 'Le Centre : du marché au placard',
        texte: 'Le marché principal se tient ici le **mercredi et le samedi**, et le centre rassemble petits commerces et immeubles anciens. Un sachet de lentilles, une poignée d’amandes, un paquet d’épices : le premier point de départ possible est le panier. Rien n’indique à l’achat qu’une denrée porte des œufs. Au retour, versez le vrac dans un bocal transparent et regardez-le une ou deux fois dans le mois. Le parcours s’arrêtera là, derrière le verre.',
        photo: photoVille('villeneuve-saint-georges', 'quais-de-seine.jpg', 'Quais de Seine et immeubles anciens du centre-ville', 'Les **quais de Seine**, au centre : dans une cuisine d’immeuble ancien, le bocal est le premier arrêt des denrées rapportées du marché.', 'Stéphane Abélard', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quais_de_Seine_%C3%A0_Villeneuve-Saint-Georges.jpg'),
      },
      {
        nom: 'Villeneuve-Triage : ce qui reste à quai',
        texte: 'Entre la Seine et les voies, relié au reste de la ville par une passerelle de près de **400 mètres**, le quartier vit un peu à part. Il possède des immeubles d’habitations à bon marché construits avec des **boxes**. Un box, un appentis ou une cave, c’est un quai où l’on laisse parfois un bagage : tapis de laine, couverture, fauteuil. Pour la **mite des vêtements**, ce qui ne repart jamais est idéal. Nous demandons à voir l’endroit avant la penderie.',
        photo: photoVille('villeneuve-saint-georges', 'eglise-sainte-genevieve-triage.jpg', 'Église Sainte-Geneviève en pierre et brique, avec son clocher, à Villeneuve-Triage', 'L’**église Sainte-Geneviève**, à Triage : dans ce quartier comme ailleurs, un box fermé où dort un tapis peut être une gare de départ.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sainte_Genevi%C3%A8ve_Villeneuve_Triage_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Le quartier Nord : l’arrêt « palier »',
        texte: 'Graviers, Sellier, Thimmonier, Guynemer, La Passerelle : au nord, les grands ensembles se touchent. Quand une cuisine infestée voisine avec une cuisine saine, un papillon n’a qu’une porte à franchir. Nous distinguons donc les logements de **départ**, où l’on trouve des larves, des logements d’**arrivée**, où l’on ne trouve que des adultes. Les premiers reçoivent un traitement, les seconds se protègent avec des bocaux et un contrôle.',
        photo: photoVille('villeneuve-saint-georges', 'quartier-nord.jpg', 'Immeubles de la rue Jean-Guyonnet dans le quartier Nord', 'La **rue Jean-Guyonnet**, au quartier Nord : seule la présence de larves permet de dire quel appartement est le point de départ.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Jean_Guyonnet_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'Le Plateau et le Bois Matar : du radiateur au tapis',
        texte: 'Sur les hauteurs, le **Bois Matar**, relié depuis 2025 à la ligne 8 du métro par le **Câble 1**, côtoie des pavillons et des demeures anciennes. Dans un appartement réhabilité et bien chauffé, la chaleur est un accélérateur : la mite alimentaire vole dès 20 °C environ, et les larves de lainages progressent mieux vers 28 °C. Le tapis poussé contre le radiateur est un trajet express. Écartez-le, retournez-le, regardez.',
        photo: photoVille('villeneuve-saint-georges', 'chateau-d-eau-bois-matar.jpg', 'Château d’eau cylindrique, pelouse et immeubles du Bois Matar', 'Le **château d’eau du Bois Matar** : dans un logement bien chauffé, le textile le plus proche du radiateur se contrôle en priorité.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Eau_Bois_Matar_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'Belleplace-Blandin et le val Saint-Georges : la grande boucle',
        texte: 'Ces deux secteurs sont surtout **pavillonnaires**. Les bords de l’Yerres ont été inondés en juin 2016 et en janvier 2018 ; si, depuis, vous rangez vos affaires sous le toit plutôt qu’au sous-sol, couvertures et tapis se trouvent désormais au plus chaud de la maison. Un nid d’oiseau abandonné sous les tuiles, une malle de laine, une penderie juste en dessous : la boucle est complète. Nous montons donc la vérifier de haut en bas.',
        photo: photoVille('villeneuve-saint-georges', 'rue-de-bellevue.jpg', 'Maison en meulière et brique à pignon, rue de Bellevue', 'Une maison en meulière, **rue de Bellevue** : entre le comble et la penderie, les larves n’ont parfois qu’un plancher à passer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_29_Rue_Bellevue_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Deux lignes, deux voyageuses : reconnaître les mites de Villeneuve-Saint-Georges',
    intro: 'La ligne « cuisine » et la ligne « penderie » ne se croisent pas. Savoir sur laquelle vous êtes évite de fouiller le mauvais quai. Quatre photos pour vous repérer.',
    items: [
      {
        nom: 'Ligne cuisine : la voyageuse aux ailes bicolores',
        texte: 'La **pyrale des fruits secs** part d’une denrée : farine grossière, semoule, noix, légumineuses, cacao, épices. Au repos, on remarque sa moitié d’aile **gris clair** et sa moitié **cuivrée**. Elle pond de **100 à 300 œufs** et ne vit que pour cela. Les papillons que vous voyez sont donc la fin d’un trajet et le début du suivant.',
        photo: { ...PH_PYRALE, legende: 'La **mite de la cuisine** : sa présence signifie qu’un trajet complet vient de se terminer chez vous.' },
      },
      {
        nom: 'Ligne cuisine : un arrêt définitif',
        texte: 'Un spécimen mort dans une boîte à thé ou derrière la cafetière est une borne kilométrique : la ligne passe par là. Vérifiez la denrée la plus proche, puis levez les yeux. Les larves, **blanchâtres ou rosées**, longues de 12 à 14 mm, quittent la nourriture une fois repues et rejoignent un angle en hauteur pour y filer leur cocon.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** retrouvée près d’une boîte : la denrée voisine est la première à ouvrir.' },
      },
      {
        nom: 'Ligne penderie : la voyageuse de nuit',
        texte: 'Petite, **dorée**, entre 7 et 10 mm, la mite des vêtements fait ses trajets à l’abri de la lumière. L’adulte ne prend aucun repas. Elle dépose 40 à 50 œufs sur une fibre animale, et ses larves s’y installent pour une durée qui va d’**un mois à deux ans**. C’est un omnibus : lent, discret, et qui s’arrête à toutes les coutures.',
        photo: { ...PH_TINEOLA, legende: 'La **mite de la penderie** : si elle s’échappe quand vous tirez un manteau, le départ est tout proche.' },
      },
      {
        nom: 'Ligne penderie : l’état de la voie',
        texte: 'Le tissu porte la trace du passage : poils coupés au ras, trous irréguliers, **galeries de soie** et crottes de même teinte que l’étoffe. Suivez-les comme un tracé. Elles mènent au col, au revers, à l’ourlet, là où la transpiration s’est déposée. Une laine percée sans aucune soie doit faire penser à un autre insecte.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : l’alignement des dégâts et des crottes montre où les larves ont circulé.' },
      },
    ],
  },
  local: {
    titre: 'Le trajet d’une mite, de l’œuf au papillon, dans un logement villeneuvois',
    paras: [
      '**Le départ.** Il est silencieux. Des œufs déposés dans un paquet de semoule éclosent en deux à quatorze jours ; ceux d’un lainage, au creux d’une couture. À ce stade, rien ne vole et rien n’est troué. C’est pourtant le moment où l’intervention serait la plus simple : un seul paquet, un seul vêtement. Les habitudes de rangement servent à cela, repérer un départ avant l’heure.',
      '**Le parcours.** La larve de la mite alimentaire mange et file sa soie sans quitter sa denrée. Celle de la mite des vêtements progresse dans la fibre en construisant des **tubes**. Le temps de parcours dépend de la chaleur : court dans une pièce tiède, très long dans un sous-sol frais. D’où ces infestations dont personne ne comprend la date, parce que le voyage a commencé plusieurs saisons plus tôt.',
      '**La correspondance.** C’est l’étape la plus trompeuse. Repue, la larve de cuisine abandonne le paquet et marche : bord d’étagère, mur, plafond. Si vous ne jetez que le sachet, vous laissez en route toutes celles qui sont déjà descendues. Nous inspectons donc le trajet entier, de la denrée au cocon, en passant par les charnières et les trous de fixation.',
      '**Le terminus, et le nouveau départ.** Le papillon sort du cocon, s’accouple, pond. Pour un voisin d’immeuble, l’histoire peut commencer ici. Un **traitement** utile doit atteindre plusieurs arrêts à la fois : la source, les larves en chemin, les cocons. Supprimer les adultes seulement, c’est contrôler les billets à la sortie d’une gare qui continue de fonctionner.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Villeneuve-Saint-Georges (94190) : quatre stations, dans l’ordre',
    etapes: [
      { t: 'Station 1 : l’information voyageurs', x: 'Vous nous dites où vous voyez les insectes, à quel moment et depuis quand, photo à l’appui. Nous plaçons l’espèce sur la bonne ligne et nous fixons le prix : une pièce coûte **à partir de 120 € TTC**, le reste se chiffre par devis gratuit ([prix d’une intervention mites](/tarifs/mites)).' },
      { t: 'Station 2 : la remontée de ligne', x: 'Le technicien part du dernier point observé et revient en arrière : plafond, mur, étagère, paquet ; ou bien tapis, plinthe, penderie, malle. Il ne s’arrête pas à la première trouvaille, car deux départs peuvent coexister dans un même logement.' },
      { t: 'Station 3 : la coupure', x: 'La source sort du logement en sac étanche. Les larves en route sont retirées à l’**aspirateur**, les cocons détruits à la **vapeur sèche**, les petits textiles fragiles orientés vers le **froid**. Un **insecticide** professionnel complète dans les fentes et les plinthes. Il reste à distance des aliments, du linge et des lits.' },
      { t: 'Station 4 : le contrôle', x: 'Pièges à phéromones aux points de passage, conseils de rangement, attestation pour qui la demande. Pendant **un an**, une reprise vous donne droit à un nouvel examen et à un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Cinq trajets types suivis par notre exterminateur à Villeneuve-Saint-Georges (94190)',
    cas: [
      { t: 'Du sac d’épices à la hotte', x: 'Imaginons des papillons chaque soir au-dessus des plaques. La denrée en cause est un sachet de piment ouvert depuis longtemps, rangé dans le tiroir du dessous. Les larves sont montées le long du caisson. Tiroir vidé, caisson aspiré, vapeur sur les parois, traitement des fentes derrière la hotte : quatre arrêts, une seule visite.' },
      { t: 'De la cave au couloir', x: 'Situation type d’un immeuble ancien : un tapis remonté de la cave « en attendant », déposé dans l’entrée. Les manteaux accrochés au-dessus se percent quelques mois après. Le tapis est examiné, soigné ou évacué ; les manteaux passent au nettoyage ; la plinthe et le bas du placard reçoivent le traitement.' },
      { t: 'De la chambre d’amis au bureau', x: 'Prenons un lit garni d’une couverture de laine et d’un édredon de plumes, dans une pièce où l’on n’entre guère. Le bureau voisin a une moquette de laine, rongée sous la porte. La ligne est claire. Froid pour l’édredon, lavage pour la couverture si l’étiquette le permet, vapeur sèche et aspiration pour la moquette.' },
      { t: 'D’un étal à une réserve', x: 'Supposons un commerçant qui rentre ses invendus de fruits secs et de céréales dans un petit local. Un bac infesté suffit à contaminer les autres. Nous isolons les bacs avec lui, nettoyons les supports, traitons les joints du local en dehors de ses heures de vente et programmons un relevé de pièges.' },
      { t: 'Du nid à la layette', x: 'Exemple d’un pavillon de plain-pied sous combles : sous les tuiles, un nid vide ; en dessous, un carton de vêtements de bébé en laine. Des larves passent par une trappe mal jointe. Nid retiré une fois l’abandon vérifié, combles aspirés, trappe et rainures traitées, layette triée et mise au froid.' },
    ],
  },
  quiPaie: {
    titre: 'Villeneuve-Saint-Georges : le point de départ des mites décide de qui paie',
    paras: [
      'Si la ligne commence dans **vos** provisions ou **votre** penderie, le traitement est à vos frais. C’est la situation d’un locataire dont le paquet de riz était contaminé, et aussi celle d’un propriétaire de pavillon. Dans une maison comme en appartement, vos denrées et vos lainages relèvent de vous.',
      'Si elle commence **avant votre arrivée**, dans un placard fourni ou un sol en place, le bailleur doit répondre. La loi du 6 juillet 1989, dans son article 6, lui impose un logement exempt d’espèces nuisibles et parasites ; service-public.fr retient aussi ce critère pour le logement décent. L’état des lieux est votre meilleur billet : ouvrez les placards ce jour-là et photographiez.',
      'Si elle commence dans un **local collectif**, cave, box, gaine, c’est au bailleur ou au syndic d’organiser la désinsectisation des parties communes, qui entre dans les charges récupérables. Notre attestation indique d’où l’infestation est partie, élément précieux en cas de désaccord ([qui paie quoi, en détail](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'D’où viennent les mites alimentaires quand on habite près du marché de Villeneuve ?', a: 'Du produit lui-même, quel que soit le point de vente : marché, épicerie ou grande surface. Une denrée peut être infestée avant d’arriver chez vous sans que le vendeur le sache. Le contrôle utile se fait à la maison, en transvasant le vrac dans un récipient transparent et étanche.' },
    { q: 'Pourquoi trouve-t-on les larves au plafond alors que la farine est en bas ?', a: 'Parce qu’elles changent de lieu pour se transformer. Une fois nourries, elles quittent la denrée et gagnent l’angle entre mur et plafond, où elles filent leur cocon. Nettoyer là-haut est nécessaire, mais insuffisant : il en montera d’autres tant que le paquet restera en place.' },
    { q: 'À combien revient un traitement anti-mites à Villeneuve-Saint-Georges ?', a: 'Le premier tarif est de **120 € TTC**, pour une pièce. Un pavillon, plusieurs logements ou une réserve de commerce demandent un devis, offert et sans engagement. Reportez-vous à la [page tarifs](/tarifs/mites) pour les différents cas.' },
    { q: 'Une mite peut-elle passer d’un appartement à l’autre dans le quartier Nord ?', a: 'Un papillon de mite alimentaire vole et peut entrer par une porte ou une fenêtre ouverte. Avant d’incriminer un étage, cherchez des larves dans vos propres denrées. Si vous n’en trouvez aucune, signalez la présence d’adultes au bailleur : le départ est peut-être ailleurs dans le bâtiment.' },
    { q: 'Mon sous-sol a été inondé, mes tapis sont montés au grenier : que vérifier ?', a: 'Qu’ils y sont propres, secs et emballés dans une housse étanche. Un grenier peut devenir chaud, ce qui convient aux larves. Déroulez-en un, regardez l’envers et les bords. S’il porte de la soie ou des crottes, gardez-le sous sac et envoyez-nous une photo.' },
    { q: 'Combien de générations de mites peuvent se succéder en un an ?', a: 'Tout dépend de la chaleur et de la nourriture. Un cycle de mite alimentaire peut se boucler en 25 jours dans les meilleures conditions, ou s’étirer sur 300 jours. Celui de la mite des vêtements va d’un mois à deux ans. Un calcul précis n’aurait donc pas de sens.' },
    { q: 'Je loue un box à Triage avec des couvertures dedans : quel est le danger ?', a: 'L’oubli. Des lainages immobiles dans le noir sont ce que recherche la mite des vêtements. Lavez-les, enfermez-les dans des sacs hermétiques et passez les voir à chaque saison. Avant d’en rapporter un chez vous, inspectez-le sur place, sous une bonne lampe.' },
    { q: 'Les larves peuvent-elles traverser un plancher ?', a: 'Elles se glissent dans une fente, un joint de lame ou le bord d’une trappe, pas à travers une dalle. Dans une maison ancienne, un comble et une chambre peuvent ainsi communiquer. C’est pour cette raison que le traitement comprend les rainures et l’inspection du niveau situé au-dessus.' },
    { q: 'Comment savoir si j’ai trouvé le bon paquet ?', a: 'Il contient de la soie, des grains collés, des larves ou leurs mues, et l’infestation y est nettement plus dense qu’ailleurs. Contrôlez malgré tout les autres denrées : un second foyer peut se cacher derrière le premier, et le traitement doit couvrir les deux. Gardez une photo, elle nous sera utile.' },
    { q: 'Que faire du paquet infesté : poubelle, compost ou congélateur ?', a: 'Poubelle extérieure, dans un sac noué. Le compost offrirait un nouveau garde-manger. Le congélateur, quatre jours à −18 °C, convient à un petit sac de graines que vous voulez récupérer, par exemple pour les oiseaux ; pour une farine pleine de soie, la question ne se pose pas.' },
    { q: 'Un manteau pendu dans l’entrée est-il plus exposé qu’un autre ?', a: 'Moins, s’il sort tous les jours. Plus, s’il attend l’hiver au milieu d’autres lainages, avec un col marqué par la sueur. L’exposition vient de l’immobilité, pas de l’endroit. Faites tourner les vêtements, et nettoyez ceux qui quittent la circulation pour plusieurs mois.' },
    { q: 'Les mites sont-elles dangereuses pour un jeune enfant ?', a: 'Elles ne piquent pas et aucune maladie connue ne leur est attribuée. La mite des vêtements peut provoquer des réactions allergiques. Retirez les aliments souillés, aspirez la chambre et demandez l’avis d’un médecin en cas de gêne respiratoire ou de plaques sur la peau.' },
    { q: 'Et si mes trous venaient d’une machine à laver ou d’une ceinture ?', a: 'Un accroc mécanique est isolé, toujours au même niveau, sans dépôt. Une attaque de larves touche les zones cachées, laisse des crottes teintées et de la soie, et n’épargne pas les vêtements voisins. Le coton et le synthétique sont hors de cause : les larves cherchent des fibres animales.' },
    { q: 'Vos pièges suffisent-ils à arrêter les mites ?', a: 'Non, et nous ne vous le promettrons pas. Une phéromone attire les mâles d’une espèce ; femelles, œufs et larves continuent leur chemin. Nous utilisons ces pièges pour savoir si un trajet est encore actif et pour décider d’un éventuel nouveau passage.' },
    { q: 'Peut-on traiter une cuisine de restaurant du centre sans fermer ?', a: 'Nous venons hors service, tôt le matin ou tard le soir, y compris le week-end. Denrées et vaisselle sont protégées ou sorties, les fentes traitées, la vapeur passée sur les étagères. Une réouverture se prévoit selon le délai donné par le technicien quand un insecticide a été utilisé.' },
    { q: 'La vapeur abîme-t-elle un parquet ou un tapis ancien ?', a: 'Elle peut marquer un bois ciré, décoller un placage ou faire dégorger une teinture. Le technicien teste donc une zone discrète. Si le résultat n’est pas satisfaisant, il choisit une autre voie : aspiration poussée, froid pour ce qui s’emballe, insecticide limité à la fente.' },
    { q: 'Le cèdre protège-t-il une armoire de famille ?', a: 'Rarement, d’après l’université du Kentucky, même quand le meuble entier est dans ce bois. Et gare aux vieilles boules oubliées au fond d’un tiroir : le paradichlorobenzène est interdit comme biocide depuis 2008 dans l’Union européenne. La propreté des lainages et une housse étanche valent mieux.' },
    { q: 'Desservez-vous les villes situées sur la même ligne que Villeneuve-Saint-Georges ?', a: 'Oui, et celles d’à côté : [Choisy-le-Roi](/mites/choisy-le-roi), [Orly](/mites/orly), [Valenton](/mites/valenton), [Villeneuve-le-Roi](/mites/villeneuve-le-roi) et [Vigneux-sur-Seine](/mites/vigneux-sur-seine). Notre zone couvre toute l’Île-de-France ; voyez la présentation du [service mites](/services/mites).' },
    { q: 'Je vois des insectes marcher en file vers le sucre : est-ce lié ?', a: 'Non, ce sont des fourmis, qui suivent une piste jusqu’à la nourriture. Les larves de mites se déplacent seules, lentement, et vers le haut. Nos conseils pour l’autre cas se trouvent sur la page [fourmis à Villeneuve-Saint-Georges](/fourmis/villeneuve-saint-georges).' },
    { q: 'Après le traitement, quand puis-je considérer que la ligne est fermée ?', a: 'Lorsque plusieurs semaines passent sans larve ni soie nouvelle et que les pièges restent vides ou presque. Un adulte isolé peut encore sortir d’un cocon ancien. Si le doute persiste, appelez le **07 68 07 72 19** : la garantie d’un an est là pour y répondre.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Villeneuve-Saint-Georges (94190) : le plan de ligne en 7 arrêts',
      points: [
        '**Départ** : une denrée sèche ou une matière animale, jamais les deux pour une même mite.',
        '**Trajet** : étagère, mur et plafond d’un côté ; couture, plinthe et tapis de l’autre.',
        '**Terminus trompeur** : l’endroit où l’on voit voler n’est pas celui où il faut traiter.',
        '**Coupure** : source évacuée, aspiration, vapeur, froid, insecticide dans les seules fentes.',
        '**Tarif** : une pièce à partir de 120 € TTC, tout le reste sur devis gratuit ([grille](/tarifs/mites)).',
        '**Contrôle** : pièges témoins, attestation, un an de garantie.',
        '**Urgence** : ligne ouverte tous les jours, sans majoration en soirée ni le week-end.',
      ],
    },
    barometre: 'Durée des trajets, nombre d’œufs, températures : tout est vérifiable dans les sources données en fin de page. Pour suivre chaque ligne séparément : [le parcours de la mite alimentaire](/blog/mites-alimentaires-cuisine) et [celui de la mite des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Impossible de dire sur quelle ligne vous êtes ? Le comparatif des [deux mites et de leurs différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et la page [identifier un nuisible](/identifier-nuisible) vous donneront une première réponse.',
    methodes: {
      titre: 'Élimination des mites : à chaque étape du trajet, son traitement',
      intro: 'Œufs, larves, cocons, papillons : aucun procédé n’est idéal pour les quatre. Nous les associons, en fonction de l’arrêt où se trouvent les insectes au moment de la visite.',
      items: [
        { t: 'Au départ : l’évacuation de la source', x: 'Paquet, bouquet d’épis, tapis perdu, nid abandonné : tant qu’il est là, le trafic continue. Nous vous aidons à décider de ce qui part et de ce qui peut être assaini.' },
        { t: 'En chemin : l’aspirateur', x: 'Les larves qui marchent et celles qui se cachent sous un bord de tapis se retirent mécaniquement. Un passage lent, un embout étroit, un sac jeté juste après.' },
        { t: 'Au cocon : la vapeur sèche', x: 'La soie protège bien l’insecte en transformation. La chaleur la traverse. Angles de mur, dessous d’étagère, plis d’un siège : partout où le support l’autorise.' },
        { t: 'Sur la fibre précieuse : le froid prolongé', x: 'Au moins deux semaines, entre −18 et −20 °C, en emballage hermétique. Une méthode utilisée pour des collections textiles, et que vous pouvez appliquer chez vous en suivant nos consignes.' },
        { t: 'Dans l’interstice : l’insecticide, puis le piège', x: 'Le technicien Certibiocide traite les fentes où des larves peuvent s’attarder. Ensuite, un piège à phéromones contrôle la circulation des mâles, sans prétendre éliminer quoi que ce soit.' },
      ],
    },
    pourquoi: {
      titre: 'Prendre notre société de désinsectisation à Villeneuve-Saint-Georges : six correspondances gagnantes',
      items: [
        { t: 'Votre photo contre un nom', x: 'L’identification précède tout. Elle évite de vider la penderie pour une mite de cuisine.' },
        { t: 'Un traitement contre un trajet complet', x: 'Nous ne traitons pas un point isolé : du paquet au plafond, chaque arrêt est vérifié.' },
        { t: 'Un appel contre un prix', x: 'Le montant est annoncé avant le déplacement, identique un mardi matin ou un dimanche soir.' },
        { t: 'Un doute contre une explication', x: 'Produit ou pas, tapis à garder ou à jeter : nous disons pourquoi, avec des mots simples.' },
        { t: 'Une demande contre de la discrétion', x: 'Véhicule banalisé, sonnette sans commentaire : vous choisissez qui est au courant.' },
        { t: 'Un an contre une rechute', x: 'La garantie couvre l’infestation traitée, avec un nouveau passage si besoin et un suivi écrit.' },
      ],
    },
    attente: {
      titre: 'En salle d’attente à Villeneuve-Saint-Georges : les gestes utiles avant le traitement',
      faire: [
        'Dessiner ou photographier le **trajet** : où sont les larves, où sont les papillons.',
        'Ouvrir chaque denrée sèche et mettre à part celle qui contient de la **soie**.',
        'Aspirer lentement les **angles** du plafond de la cuisine.',
        'Regrouper les lainages sains dans des **housses étanches**.',
        'Prévoir l’accès au **box**, à la cave et au grenier.',
      ],
      eviter: [
        'Jeter le paquet infesté dans la **poubelle de la cuisine**.',
        'Écraser les larves sur un mur et **s’arrêter là**.',
        'Remonter un textile de la cave **sans l’avoir examiné**.',
        'Appliquer un insecticide dans un **tiroir à couverts**.',
        'Attendre que l’hiver règle la question : le **chauffage** l’en empêche.',
      ],
      note: 'Vos larves sont brunes, poilues, et se promènent sur le rebord de la fenêtre ? Lisez notre article sur [l’anthrène](/blog/anthrenes-origine-traitement) : ce voyageur-là ne prend pas la même ligne.',
    },
    tarifsIntro: 'À Villeneuve-Saint-Georges, le tarif suit la longueur du trajet : court dans une cuisine, plus long quand il relie un grenier, une chambre et une cave. Le prix du traitement vous est communiqué avant que vous ne preniez rendez-vous.',
    garantie: {
      titre: 'Garantie anti-mites à Villeneuve-Saint-Georges : un an pour s’assurer que rien ne redémarre',
      paras: [
        'Les premières semaines, quelques papillons peuvent encore finir leur voyage : ils étaient déjà en cocon le jour du traitement. Le bon indicateur est ailleurs, dans l’absence de larves et de soie fraîche. Conservez les pièges à leur place et datez chaque capture.',
        'En cas de nouveau départ, contactez-nous. La garantie d’**un an** permet de refaire le parcours avec vous, de chercher la source oubliée et de traiter une seconde fois si besoin. Elle repose sur une règle partagée : pas de denrée ouverte, pas de lainage sale rangé, et rien qui sorte de la cave sans contrôle.',
      ],
    },
    pros: {
      titre: 'Commerces du centre, cantines, dépôts : les mites chez les professionnels de Villeneuve-Saint-Georges',
      intro: 'Pour une entreprise, le trajet des mites suit celui de la marchandise : réception, stockage, préparation, vente. Nous intervenons à ces quatre endroits et nous remettons un compte rendu.',
      items: [
        { t: 'Commerçants sédentaires et de marché', x: 'Bacs de vrac, caisses, petit local : nettoyage des supports, isolement des lots, traitement après la vente.' },
        { t: 'Restaurants et cantines', x: 'Le règlement (CE) n° 852/2004 demande aux exploitants de lutter contre les nuisibles. Réserve sèche, monte-charge, étagères : nous contrôlons tout le circuit.' },
        { t: 'Établissements d’accueil et foyers', x: 'Linge de laine, couvertures, garde-manger partagé : les deux espèces peuvent se présenter, nous les recherchons en une seule visite.' },
        { t: 'Dépôts, ateliers et ressourceries', x: 'Textiles et meubles rembourrés arrivent de partout. Un point de contrôle à l’entrée limite les mauvaises surprises ; en savoir plus sur [nos prestations professionnelles](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Après le passage à Villeneuve-Saint-Georges : cinq signaux pour garder la voie libre',
      items: [
        { t: 'Le bocal transparent', x: 'On voit ce qui s’y passe, et rien n’en sort. Lavez-le entre deux remplissages plutôt que d’ajouter du neuf sur l’ancien.' },
        { t: 'La date au marqueur', x: 'Un jour d’ouverture noté sur chaque paquet dit lequel terminer en premier. Les restes sans date sont les plus suspects.' },
        { t: 'Le lavage d’avant rangement', x: 'Pull, écharpe, couverture : propre, sec, puis enfermé. Une trace de sueur suffit à attirer des larves.' },
        { t: 'Le tapis décollé du mur', x: 'Quelques centimètres d’écart, un envers aspiré aux changements de saison, et la bordure ne sert plus de couloir.' },
        { t: 'Le grenier et le box revus', x: 'Deux visites par an, une lampe, un sac pour ce que l’on ne garde pas. Un nid vide s’enlève à cette occasion.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villeneuve-Saint-Georges (94190) : arrêter le trafic sans attendre',
      paras: [
        'Un contrôle d’hygiène annoncé, un nouveau-né et des larves dans la réserve de lait en poudre, un trousseau de laine attaqué : ces situations sont une **urgence**, et l’appel sert déjà à quelque chose. Nous vous indiquons quoi retirer, quoi fermer et quoi laisser en l’état.',
        'Au **07 68 07 72 19** ou sur WhatsApp, l’**exterminateur de mites** étudie le trajet avec vous, vous donne un prix et organise le traitement à Villeneuve-Saint-Georges, que l’on soit mercredi ou dimanche.',
      ],
    },
    mairieNote: 'Une infestation de mites dans un logement villeneuvois se règle avec le **propriétaire**, le **bailleur** ou le **syndic**, selon le point de départ, et non avec la **mairie**. Celle-ci devient compétente quand l’état d’un logement ou d’un immeuble dégradé pose un problème de salubrité.',
  },
}

export default fiche
