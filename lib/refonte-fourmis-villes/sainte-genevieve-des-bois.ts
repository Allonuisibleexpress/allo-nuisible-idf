// Fourmis à Sainte-Geneviève-des-Bois (91700), refonte du 23/12/2026. Fil de la page : ce que l’on peut faire soi-même et ce qu’il vaut
// mieux nous confier (lampe, sécateur, tournevis, mastic, gel). La page souris de la ville suit la maison transformée au fil des travaux.
// Faits sur la ville : geo.api (91549 : 35 438 habitants, 9,38 km²), Insee RP 2023 (15 707 logements, 7 560 maisons soit 48,1 %,
// 8 097 appartements soit 51,6 %, 59,2 % de propriétaires, 39,4 % de locataires, 31,5 % de résidences principales de 5 pièces ou plus,
// 35,2 % de 1946 à 1970, aucun hôtel) et article Wikipédia du dossier derat-blocs.
// Aucune commune limitrophe n’a de page fourmis et la page /fourmis/essonne est absente : renvoi vers /fourmis et /services/fourmis.
// Écartés : 9,27 km² (autre source), HLM de 2009, population des Aunettes (absente de l’extrait), légendes sur la sainte, cimetière,
// essences d’arbres de la Châtaigneraie, usage de la serre, lieu exact du massif fleuri.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91549', 'Sainte-Geneviève-des-Bois')
const INSEE_SGB = { label: 'Insee, dossier complet, Sainte-Geneviève-des-Bois (91549) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91549' }
const WIKI_VILLE = wiki('Sainte-Geneviève-des-Bois', 'bourg, Perray et Liers, quartiers, bois communaux, Orge, lacs et bassins, sable et meulière, Croix Blanche, climat, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une lampe, un sécateur, un tournevis, un tube de mastic : contre les fourmis, une bonne moitié du travail tient dans un tiroir de garage. L’autre moitié, l’appât qui atteint la reine et le nid caché dans une boiserie, demande un métier. À Sainte-Geneviève-des-Bois, nous vous disons franchement où passe la limite.',
  societe: {
    titre: 'Société de désinsectisation à Sainte-Geneviève-des-Bois (91700) : ce que vous pouvez faire, ce que nous faisons',
    paras: [
      'Tous les problèmes de fourmis ne réclament pas un professionnel. Une file modeste, un pot de miel mal fermé, un joint usé : un samedi matin peut suffire. D’autres situations se compliquent dès que l’on improvise, par exemple une fourmi jaune dans une résidence chauffée ou un nid installé dans une poutre. Cette page fait le tri, outil par outil, pour que vous n’achetiez ni un produit inutile ni un **traitement** dont vous n’avez pas besoin.',
      'La ville s’y prête : **59,2 % des ménages** y sont propriétaires de leur résidence principale, et le parc se partage presque à égalité entre **7 560 maisons** et **8 097 appartements**. Celui qui possède son seuil peut le réparer demain. Celui qui loue au quatrième étage doit d’abord écrire à quelqu’un. La même fourmi, dans ces deux foyers, n’appelle donc pas les mêmes gestes.',
      'Quand la limite est franchie, notre **société de désinsectisation** prend la suite depuis Saint-Maurice, tous les jours, soirs et week-ends compris, avec un devis gratuit. Nous intervenons aussi dans la commune pour les [souris](/souris/sainte-genevieve-des-bois), les [cafards](/cafards/sainte-genevieve-des-bois), les [puces](/puces/sainte-genevieve-des-bois), les [nids de frelons](/destruction-nid-frelon/sainte-genevieve-des-bois) et les [chenilles processionnaires](/chenilles-processionnaires/sainte-genevieve-des-bois).',
    ],
  },
  chiffres: [
    { valeur: '59,2 %', texte: 'des ménages génovéfains sont propriétaires du logement qu’ils occupent. Changer un joint, tailler une haie ou remplacer un bois abîmé dépend alors d’eux seuls.', source: INSEE_SGB },
    { valeur: '31,5 %', texte: 'des résidences principales ont cinq pièces ou plus. Dans un grand logement, inspecter soi-même avant d’appeler fait gagner du temps : on sait déjà quelles pièces écarter.', source: INSEE_SGB },
    { valeur: '5 à 10 jours', texte: 'pour constater une nette diminution avec un appât, d’après l’université de Californie. Changer de produit au bout de deux soirs revient à ne jamais savoir ce qui marche.', source: UC_IPM_FOURMIS },
    { valeur: '19 mm', texte: 'environ pour une reine de fourmi charpentière, 7 à 15 mm pour une ouvrière. Devant une telle taille, posez le tube d’insecticide et prenez une photo.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Sainte-Geneviève-des-Bois : un outil utile pour chacun de ces cinq décors',
    intro: 'Un bourg autour du château, deux anciens hameaux (le Perray et Liers), des lotissements, des résidences, une zone d’activités : la commune dessine un croissant de plus de cinq kilomètres. Chaque décor rappelle un geste à connaître. Les lieux illustrent un conseil, pas une infestation.',
    zones: [
      {
        nom: 'Le centre et le parc du château : la lampe de poche',
        texte: 'Devant la grande serre vitrée, une pelouse, une allée claire, quelques arbres : à ciel ouvert, une file se voit de loin. Dans une cuisine, c’est différent. Éteignez le plafonnier, posez la lampe au ras du sol et regardez l’ombre des ouvrières. Suivez-les sans souffler dessus. Vous devez trouver un point où elles disparaissent : c’est l’information la plus utile que vous puissiez nous donner, et vous n’avez besoin de personne pour l’obtenir. Notez-le au crayon sur un morceau de papier collant.',
        photo: photoVille('sainte-genevieve-des-bois', 'serre-parc.jpg', 'La grande serre de verre et de métal du parc du château de Sainte-Geneviève-des-Bois, au bout d’une pelouse', 'La **serre du parc du château** : au jardin, une fourmi se voit en pleine lumière ; dans la cuisine, il faut une lampe rasante.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Serre_Orangerie_Ch%C3%A2teau_-_Sainte-Genevi%C3%A8ve-des-Bois_%28FR91%29_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'L’avenue Georges-Pitard : le sécateur',
        texte: 'Platanes en rang, mur de pierre coiffé de lierre : l’avenue a du charme, et le lierre a de la vigueur. Sur votre propre façade, il en faut moins. Une tige qui touche un volet offre un accès direct à l’étage. Coupez large autour des fenêtres et des descentes d’eau, écartez le paillis du mur, et regardez ce qui se cachait dessous. L’université de Californie recommande cette bande dégagée. C’est un travail pour vous : aucun produit, aucune certification, seulement une paire de gants.',
        photo: photoVille('sainte-genevieve-des-bois', 'avenue-pitard.jpg', 'L’avenue Georges-Pitard à Sainte-Geneviève-des-Bois, platanes alignés et mur de pierre recouvert de lierre', 'L’**avenue Georges-Pitard** et son mur sous le lierre : chez soi, on garde une marge entre le feuillage et les fenêtres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Georges_Pitard_-_Sainte-Geneviève-des-Bois_(FR91)_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'La rue Émile-Kahn et ses pavillons : le tube de mastic',
        texte: 'Clôtures pleines, portails, toits de tuiles : la rue montre une série de pavillons, chacun avec ses seuils et ses fils qui entrent dans la maison. Un tube de mastic souple règle une bonne partie de ces passages. Mais il arrive en dernier. Si vous bouchez pendant que la colonie est active, elle cherchera une autre fente, moins commode à surveiller. Nettoyez le support, attendez la fin du traitement, puis fermez les seuils, les fenêtres et les arrivées de câbles ou de tuyaux, comme le conseille l’université du Kentucky.',
        photo: photoVille('sainte-genevieve-des-bois', 'rue-emile-kahn.jpg', 'La rue Émile-Kahn à Sainte-Geneviève-des-Bois, longue ligne droite, arbres taillés à gauche et pavillons derrière leurs clôtures à droite', 'La **rue Émile-Kahn** et ses pavillons : le mastic est un bon outil, à condition de le sortir en dernier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Émile_Kahn_-_Sainte-Geneviève-des-Bois_(FR91)_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'Le parc de la Châtaigneraie : les mains dans les poches',
        texte: 'Une allée de gravier, des sous-bois, une prairie jaunie par l’été : ici, le meilleur outil est l’abstention. La commune conserve soixante-quinze hectares de bois à l’est, vers Fleury-Mérogis. Au pied des arbres, les fourmis aèrent la terre et recyclent les débris, explique l’université du Kentucky. Au fond de votre jardin, la même règle s’applique. Une fourmilière sous un pommier, loin de la terrasse, se laisse en paix. Gardez votre énergie et votre budget pour la file qui franchit la baie vitrée.',
        photo: photoVille('sainte-genevieve-des-bois', 'chataigneraie.jpg', 'Allée de gravier du parc de la Châtaigneraie à Sainte-Geneviève-des-Bois, entre sous-bois et herbe sèche', 'Le **parc de la Châtaigneraie** : sous les arbres, on ne traite rien ; dans une cuisine, on cherche l’entrée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2taigneraie_-_Sainte-Genevi%C3%A8ve-des-Bois_%28FR91%29_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'Le Perray, côté gare : le tournevis',
        texte: 'Le Perray a failli devenir une commune à part dans les années 1930 ; il garde sa gare du RER C et sa passerelle de métal. Chez vous, les marches, les poteaux et les seuils sont peut-être en bois. Appuyez doucement la pointe d’un tournevis dans la pièce suspecte. Si elle résiste, tant mieux. Si elle s’enfonce, le bois est abîmé, avec ou sans fourmis. Une sciure fraîche au pied change le diagnostic : arrêtez-vous là, ne grattez pas la galerie, et appelez-nous.',
        photo: photoVille('sainte-genevieve-des-bois', 'gare.jpg', 'La passerelle et l’escalier métalliques de la gare de Sainte-Geneviève-des-Bois, avec le panneau du RER', 'La **gare du Perray** et son escalier de métal : à la maison, ce sont les marches et les poteaux de bois qu’il faut tester.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sainte_Genevi%C3%A8ve_Bois_-_Sainte-Genevi%C3%A8ve-des-Bois_(FR91)_-_2026-08-07_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Sainte-Geneviève-des-Bois : jusqu’où aller soi-même avec chaque espèce',
    intro: 'La frontière entre le bricolage et le métier dépend d’abord de l’insecte. Avec certaines fourmis, une erreur coûte une semaine ; avec d’autres, elle complique la suite. Prenez une photo avant d’acheter quoi que ce soit.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Vous pouvez commencer seul.** Rangez les aliments, suivez la file, dégagez la façade. Pour une petite file, un appât du commerce, employé selon sa notice et laissé en place, peut être tenté. Ces ouvrières de **3 à 5 mm** forment une colonie de **5 000 à 15 000** fourmis selon la saison, avec une reine qui vit environ vingt ans. Si rien n’a bougé après une dizaine de jours, ou si la file change de pièce, faites-nous signe.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pavillon génovéfain, les premiers gestes sont à la portée de chacun.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**N’essayez pas seul.** Elle mesure **1,5 à 2,5 mm**, elle est jaune pâle, et elle vit toute l’année dans les bâtiments chauffés : résidences, immeubles, hôpitaux. La source peut se trouver chez quelqu’un d’autre, là où votre bombe ne va pas. Un signalement au gestionnaire et une identification sérieuse valent plus que tous les rayons du magasin de bricolage.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence chauffée de la commune, on range l’aérosol et on prévient le gestionnaire.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Faites le constat, laissez-nous le nid.** Avec **7 à 15 mm**, l’ouvrière se reconnaît sans loupe. Vous pouvez chercher la sciure, tâter le bois, repérer la fuite et vider la gouttière. Le nid, lui, se trouve dans l’épaisseur d’une pièce humide ou abîmée. Ouvrir la boiserie à la scie sans savoir où passe la galerie peut condamner un bois récupérable ; le traitement vient avant la menuiserie. Les ailés sortent surtout entre mai et juin, jusqu’en août certaines années.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous une pergola génovéfaine, vous trouvez la sciure et la fuite, nous traitons la galerie.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Un balai suffit le plus clair du temps.** Cette petite fourmi brun foncé loge sous les pelouses, les dalles et les pavés. Ses tas de terre fine se balaient, et l’on n’y pense plus. Refaire le sable d’un joint de terrasse est une bonne occupation de vacances, pas une urgence. Un traitement n’a de sens que si elle passe le seuil en nombre.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : entre deux dalles de terrasse, le balai d’abord, le professionnel seulement si elle entre.' },
      },
    ],
  },
  local: {
    titre: 'Faire soi-même contre les fourmis à Sainte-Geneviève-des-Bois : maison, appartement, jardin, budget',
    paras: [
      'Près de neuf dixièmes du territoire sont urbanisés, et la ville a surtout grandi après la guerre : **35,2 %** des résidences principales construites avant 2021 datent de 1946 à 1970, 27,9 % de 1971 à 1990. Sur une maison de cet âge, vous connaissez sans doute déjà le seuil qui bouge et le carreau descellé. Faites-en une liste. Un propriétaire qui nous tend trois adresses précises (la baie, la buanderie, le conduit du lave-linge) raccourcit la recherche plus sûrement que n’importe quel appareil.',
      'En appartement, votre marge de manœuvre s’arrête à la porte. Vous pouvez ranger, observer, écrire, et demander au voisin du dessous s’il voit la même chose. Vous ne pouvez pas ouvrir une gaine commune ni traiter le palier de votre propre initiative. Aux Aunettes, à Saint-Hubert ou aux Bois Clairs comme dans n’importe quelle résidence, c’est le bailleur ou le syndic qui décide pour les parties partagées.',
      'Le jardin obéit à une troisième logique. Le sol mêle ici sable et meulière, l’Orge borde la commune sur trois kilomètres et le climat océanique altéré donne des printemps peu arrosés. Arrosage du soir, bacs posés contre le mur, tas de bûches sur la terre nue : ce sont vos habitudes, plus que la géologie, qui rapprochent ou éloignent les fourmis de la maison. Déplacer le tas de bois demande une brouette, pas un biocide.',
      'Parlons enfin d’argent. Trois aérosols, deux boîtes, une poudre et un répulsif finissent par coûter cher sans que l’on ait jamais identifié l’insecte. Fixez-vous une règle : une seule méthode à la fois, dix jours d’observation, puis une décision. Si une nuée d’ailés vous met le doute, notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) vous aide à savoir s’il faut attendre ou appeler.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Sainte-Geneviève-des-Bois (91700) : là où notre métier commence',
    etapes: [
      { t: 'Reprendre votre enquête', x: 'Vous nous envoyez sur WhatsApp ce que la lampe a montré : la fourmi près d’une pièce de monnaie, la file, le point d’entrée. Dites aussi ce que vous avez déjà essayé, sans gêne. Par téléphone, c’est au **07 68 07 72 19**. Le devis est gratuit : à partir de **120 € TTC pour un appartement**, sur devis pour une maison, un jardin ou un local (voir les [tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Trancher sur l’espèce', x: 'Une loupe, un peu d’habitude, et les hypothèses se réduisent. Le technicien Certibiocide confirme la fourmi, suit la piste au-delà de l’endroit où vous l’avez perdue, puis cherche le nid : sous une dalle, dans un massif, derrière un doublage, dans une boiserie mouillée.' },
      { t: 'Doser et placer l’appât', x: 'Le gel professionnel est choisi pour l’espèce et posé en gouttes discrètes sur le passage. Les ouvrières l’emportent, le partagent, et la reine finit par en recevoir. Un nid accessible reçoit en plus un **traitement** ciblé. L’effet est en général visible sous 48 h, même si une colonie entière réclame parfois plusieurs semaines.' },
      { t: 'Vous rendre la main', x: 'Nous fermons les entrées repérées ou vous montrons celles que vous préférez reprendre vous-même. Un second passage est prévu si besoin. L’intervention s’accompagne d’une attestation et d’une garantie d’**un an** sur les zones traitées. La taille des haies et la gouttière restent à votre programme.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Sainte-Geneviève-des-Bois (91700) : cinq situations types, avec ou sans nous',
    cas: [
      { t: 'Situation type 1 : réglée en famille', x: 'Une dizaine de fourmis noires sous un pot de confiture. L’étagère est lavée après la photo, le pot fermé, le joint de la fenêtre remplacé. Dix jours plus tard, plus rien. Aucun devis à signer, et c’est très bien ainsi.' },
      { t: 'Situation type 2 : bien commencée, à terminer ensemble', x: 'Le propriétaire a trouvé la file, dégagé la terrasse et posé une boîte du commerce. Les ouvrières passent à côté. Le nid se trouve en réalité sous l’escalier du perron. Nous changeons d’appât et traitons cette fourmilière ; lui rejointoie la marche une fois la file disparue.' },
      { t: 'Situation type 3 : compliquée par trop de produits', x: 'Poudre sur le seuil, aérosol sous l’évier, vinaigre partout. La colonne s’est divisée et ne touche plus à aucun appât. Nous demandons d’arrêter, de rincer ce qui doit l’être et d’attendre qu’une piste nette se reforme avant d’agir.' },
      { t: 'Situation type 4 : à ne pas ouvrir soi-même', x: 'Un poteau de carport laisse tomber de la sciure et de grosses fourmis en sortent le soir. Le bricoleur a déjà la scie en main. L’**exterminateur** traite d’abord les galeries ; la pièce de bois se change ensuite, et son pied est isolé de la terre humide.' },
      { t: 'Situation type 5 : hors de portée d’un seul locataire', x: 'Des points jaunes autour d’un robinet, au troisième étage d’une résidence chauffée. L’occupant nettoie depuis des semaines. La bonne décision consiste à photographier, à écrire au bailleur et à faire vérifier les logements voisins, car le nid n’est peut-être pas chez lui.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Sainte-Geneviève-des-Bois : qui répare, qui traite, qui paie ?',
    paras: [
      '**Vous êtes propriétaire occupant.** C’est le cas de près de six ménages sur dix dans la commune. Vous décidez de tout, et vous réglez tout. L’avantage est réel : rien ne vous empêche de faire vous-même la taille, les joints et le remplacement d’un bois abîmé, et de nous confier seulement l’identification et l’appât. Dites-nous ce que vous gardez pour vous : le devis de traitement en tiendra compte.',
      '**Vous êtes locataire.** Ils représentent **39,4 % des ménages** génovéfains. Le bailleur doit fournir un logement décent, exempt d’infestation d’espèces nuisibles et parasites, selon la loi du 6 juillet 1989. Un seuil disjoint ou un bois pourri se signale par écrit, avec une photo et une date. N’engagez pas de travaux dans le bâti sans accord. En cas de désaccord, l’ADIL informe et un conciliateur de justice peut intervenir.',
      '**Vous êtes en copropriété.** Le syndic organise le traitement des parties communes, dont la désinsectisation entre dans les charges récupérables ; votre lot reste à votre charge. Acheter une bombe pour la cage d’escalier n’est ni votre rôle ni une solution. Notre guide [qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie) reprend ces trois statuts avec d’autres insectes.',
    ],
  },
  faq: [
    { q: 'Puis-je me débarrasser des fourmis moi-même à Sainte-Geneviève-des-Bois ?', a: 'Oui, si la file est petite, si les fourmis sont noires et si vous trouvez l’entrée. Rangez, photographiez, tentez un seul appât selon sa notice, puis refermez l’accès. Si ce premier traitement ne donne rien en dix jours, ou si l’espèce vous paraît inhabituelle, un avis professionnel évite de s’obstiner.' },
    { q: 'Quand faut-il arrêter de bricoler et appeler un professionnel ?', a: 'Quatre signes suffisent : des fourmis jaunes minuscules en immeuble, de la sciure sous une boiserie, des ailés qui sortent d’un mur, ou une file qui réapparaît ailleurs après chaque essai. Dans ces cas, le nid est probablement hors de votre portée.' },
    { q: 'Quel est le prix d’un traitement contre les fourmis à Sainte-Geneviève-des-Bois ?', a: 'Pour un appartement, à partir de **120 € TTC**. Pour une maison, un jardin ou un local professionnel, nous établissons un devis gratuit. Ce que vous avez déjà fait compte : une entrée repérée et une façade dégagée réduisent le temps de recherche.' },
    { q: 'J’ai déjà posé des boîtes anti-fourmis : dois-je les retirer avant votre visite ?', a: 'Laissez-les en place et montrez-les au technicien, avec l’emballage si vous l’avez gardé. Savoir si les ouvrières y sont entrées renseigne sur l’espèce et ses goûts. Il décidera ensuite de les enlever pour qu’elles ne concurrencent pas le gel.' },
    { q: 'Quel outil prendre en premier quand une file traverse la cuisine ?', a: 'La lampe, puis le téléphone. L’éponge vient en troisième. Suivez la file en lumière rasante jusqu’au point où elle disparaît, prenez deux photos, et seulement après, nettoyez les surfaces où l’on mange en laissant l’entrée intacte.' },
    { q: 'Notre pavillon du Perray a une terrasse sur dalle : pouvons-nous traiter dessous nous-mêmes ?', a: 'Verser un liquide au hasard entre les dalles atteint rarement la reine. Commencez par repérer quel joint est utilisé et balayez les autres. Si les fourmis restent dehors, contentez-vous de refaire le sable. Si elles entrent, l’appât posé sur leur trajet est plus logique.' },
    { q: 'Les bois autour de la ville envoient-ils des fourmis charpentières dans les maisons ?', a: 'Un bois communal n’est pas une menace pour une charpente saine. Cette fourmi recherche un bois humide ou abîmé. Contrôlez plutôt la gouttière, le pied des poteaux et le tas de bûches appuyé au mur : trois points que vous pouvez corriger en une journée.' },
    { q: 'J’habite aux Aunettes : ai-je le droit de traiter le palier ?', a: 'Les parties communes se gèrent avec le bailleur ou le syndic, dans cette résidence comme dans les autres. Signalez la file par écrit, étage et photo compris. Chez vous, rangez les aliments et évitez l’aérosol en attendant la décision, surtout si les fourmis sont jaunes et très petites.' },
    { q: 'Faut-il démonter une plinthe pour chercher le nid ?', a: 'Pas avant d’avoir un indice solide. Une file qui passe derrière une plinthe peut continuer deux mètres plus loin. L’appât, lui, traverse sans démontage. Si une ouverture devient utile, le technicien vous explique pourquoi et à quel endroit.' },
    { q: 'L’eau bouillante sur une fourmilière du jardin, est-ce une bonne idée ?', a: 'Elle brûle surtout le gazon et celui qui porte la casserole. Une partie du nid est plus profonde, et une colonie dehors n’a pas besoin d’être détruite si elle ne gêne rien. Près d’un seuil, mieux vaut traiter le passage que retourner la pelouse.' },
    { q: 'Le marc de café ou la craie arrêtent-ils les fourmis ?', a: 'Ne comptez pas dessus : rien ne prouve qu’ils atteignent une reine. Au mieux, la file contourne l’obstacle pendant quelque temps. Si vous tenez à essayer, faites-le loin de l’endroit où un appât doit être posé, pour ne pas dévier les ouvrières.' },
    { q: 'Puis-je utiliser un fumigène dans mon garage ?', a: 'Vous seriez déçu. L’université du Kentucky note que les diffuseurs automatiques n’atteignent pas les insectes cachés. Dans un garage, cherchez plutôt un bas de porte usé, un bois au contact du sol ou un sac de graines ouvert.' },
    { q: 'J’ai un chien et un potager : quels produits du commerce éviter ?', a: 'Lisez l’étiquette avant l’achat : usage autorisé, distance avec les plantes cultivées, précautions pour les animaux. N’épandez pas de poudre au sol là où il se couche, ni d’insecticide sur des légumes. En cas de doute, abstenez-vous et demandez-nous un avis sur photo.' },
    { q: 'Le mastic posé l’an dernier s’est décollé : comment refaire un joint qui dure ?', a: 'Retirez l’ancien, dégraissez, laissez sécher, puis posez un mastic souple adapté au support. Attendez toutefois que la file ait disparu. Un joint appliqué sur une piste active cède ou déplace le passage vers la fente voisine.' },
    { q: 'En quoi votre gel diffère-t-il de ce que je trouve en magasin ?', a: 'La différence tient surtout au choix et à la pose. Le technicien Certibiocide identifie l’espèce, sélectionne un appât professionnel qu’elle accepte et place les gouttes au plus près du trajet réel. Il cherche aussi le nid, ce qu’une boîte posée sous l’évier ne fera jamais. Un traitement se juge là, sur la colonie.' },
    { q: 'Combien de temps faut-il pour juger d’un résultat ?', a: 'Après notre passage, la baisse est en général visible sous 48 h. Avec un appât, l’université de Californie parle d’un net recul en 5 à 10 jours, et de plusieurs semaines parfois pour la colonie entière. Ne pulvérisez rien entre-temps.' },
    { q: 'La garantie tient-elle si je refais moi-même les joints ?', a: 'Oui, la garantie d’un an porte sur les zones traitées et n’interdit pas l’entretien courant. Demandez simplement au technicien quand intervenir : il vous dira à partir de quel moment l’entrée peut être fermée sans gêner l’appât.' },
    { q: 'Travaillez-vous à la Croix Blanche et dans les commerces du centre ?', a: 'Oui, pour les magasins, réserves, restaurants et bureaux, sur devis et en dehors des heures d’ouverture. Votre personnel peut se charger du rangement et des photos ; le choix et la pose du gel nous reviennent. Une attestation vous est remise.' },
    { q: 'Vous déplacez-vous dans les communes qui entourent Sainte-Geneviève-des-Bois ?', a: 'Oui : Saint-Michel-sur-Orge, Longpont-sur-Orge, Villiers-sur-Orge, Villemoisson-sur-Orge, Morsang-sur-Orge, Fleury-Mérogis, Le Plessis-Pâté et Brétigny-sur-Orge. Un appel ou une photo suffit pour un devis. Le déroulé est le même partout : voir la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Pouvez-vous seulement me conseiller, sans intervenir ?', a: 'Envoyez toujours une photo. Si votre cas relève du simple rangement ou d’un joint à changer, aucun traitement n’est utile et nous vous le disons. Le devis est gratuit et ne vous engage à rien. Vous saurez au moins quelle fourmi vous avez en face et quel geste tenter en premier.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_SGB,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Sainte-Geneviève-des-Bois (91700) : seul ou avec un pro, 7 règles pour choisir',
      points: [
        '**Seul** : ranger, éclairer la file, la photographier, dégager la façade.',
        '**Seul aussi** : changer un joint, une fois la file disparue.',
        '**Avec nous** : fourmis jaunes en immeuble, sciure, ailés sortis d’un mur.',
        '**Jamais** : ni trois produits le même jour, ni fumigène pour « nettoyer » un garage.',
        '**Dehors, sans dégât** : on laisse la fourmilière tranquille.',
        '**Notre prix** : dès 120 € TTC en appartement ; maison, jardin et locaux sur devis gratuit.',
        '**Notre engagement** : Certibiocide, 7j/7, garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Le recensement de 2023 fournit les données de logement, l’encyclopédie les tailles et durées de vie, deux universités américaines les conseils d’appât et de calfeutrage. Rien ne permet d’en déduire combien de foyers génovéfains ont des fourmis, et nous ne le prétendons pas. Les espèces se comparent en images sur la page [fourmis](/fourmis).',
    interventionNote: 'Avant d’acheter un produit, mettez un nom sur l’insecte : l’outil [identifier un nuisible](/identifier-nuisible) prend moins de temps qu’un aller-retour au magasin.',
    methodes: {
      titre: 'Traitement anti-fourmis à Sainte-Geneviève-des-Bois : cinq techniques, du tiroir à la mallette',
      intro: 'De la plus simple à la plus technique. Les deux premières sont à vous, la troisième se partage, les deux dernières nous reviennent.',
      items: [
        { t: 'Affamer la file', x: 'Bocaux fermés, table essuyée, sac-poubelle descendu. Seul, ce geste ne supprime pas le nid ; il rend n’importe quel appât bien plus intéressant. À faire en premier, même si vous nous appelez le lendemain.' },
        { t: 'Couper les passerelles', x: 'Branche contre un volet, bac contre la porte, tas de bois contre le mur. Quinze minutes d’outils à main retirent les chemins faciles, sans une goutte d’insecticide.' },
        { t: 'Refermer les accès', x: 'Vous pouvez reprendre un seuil ou un tour de tuyau. Nous repérons les passages moins visibles, au dos d’un meuble ou sous une baie. Dans les deux cas, on attend que les ouvrières aient fini de transporter l’appât.' },
        { t: 'Appâter pour la reine', x: 'C’est le cœur du métier. Un produit accepté par l’espèce, placé sans barrer la piste, en quantité mesurée : l’élimination de la colonie se joue sur ces détails, pas sur la puissance d’un jet.' },
        { t: 'Traiter un nid dans le sol ou le bois', x: 'Repérer la chambre, choisir le mode d’application, protéger ce qu’il y a autour : ce traitement ciblé demande un matériel et une certification. Il ne se décide qu’après avoir vu le nid ou des traces nettes.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation à Sainte-Geneviève-des-Bois quand on sait bricoler',
      items: [
        { t: 'Pour un nom', x: 'Une identification juste évite d’acheter un appât que votre fourmi n’acceptera pas.' },
        { t: 'Pour un avis honnête', x: 'Si le problème se règle avec un joint à changer, nous n’avons aucune raison de vous vendre davantage.' },
        { t: 'Pour les endroits difficiles', x: 'Doublage, dessous de perron, poutre humide : la recherche demande de l’habitude et du matériel.' },
        { t: 'Pour des biocides bien employés', x: 'Nos techniciens possèdent le Certibiocide, exigé pour les produits professionnels, et vous expliquent les précautions.' },
        { t: 'Pour un document', x: 'L’attestation d’intervention sert face à un bailleur, un syndic ou un contrôle d’hygiène.' },
        { t: 'Pour la tranquillité', x: 'Douze mois de garantie sur les zones traitées, et un véhicule banalisé si vous le souhaitez.' },
      ],
    },
    attente: {
      titre: 'La boîte à outils anti-fourmis à Sainte-Geneviève-des-Bois : à sortir, à laisser fermée',
      faire: [
        'La **lampe** : trouver où la file disparaît.',
        'Le **téléphone** : une photo nette, une vue d’ensemble.',
        'Les **bocaux** : sucre, farine, biscuits, croquettes.',
        'Le **sécateur** : une marge libre autour des fenêtres.',
        'Le **carnet** : produits déjà essayés et dates.',
      ],
      eviter: [
        'L’**aérosol** sur la piste.',
        'La **scie** dans une boiserie qui perd de la sciure.',
        'Le **mastic** tant que des ouvrières passent.',
        'La **bouilloire** au milieu de la pelouse.',
        'Le **mélange** de produits ménagers.',
      ],
      note: 'Pour la cuisine, l’article [fourmis dans la cuisine : s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser) complète cette liste.',
    },
    tarifsIntro: 'Plus vous avez avancé dans l’observation, plus le devis est rapide à établir. Il dépend de l’espèce, de la surface à inspecter, de l’accès au nid et de ce que vous souhaitez garder pour vous (joints, taille, petites réparations). Dites-le dès le premier échange.',
    garantie: {
      titre: 'Un an de garantie à Sainte-Geneviève-des-Bois : ce qui reste entre vos mains',
      paras: [
        'Si des fourmis reviennent dans une zone traitée au cours des douze mois, prévenez-nous avant de ressortir vos propres produits. Nous vérifions l’espèce, l’ancienne entrée et les joints, puis nous complétons le traitement. Un appel précoce, avec une photo, suffit pour lancer cette reprise.',
        'La garantie s’étend aux zones traitées, pas au jardin entier ni aux pièces que nous n’avons pas vues. De votre côté, l’entretien fait la différence : une gouttière qui déborde, un bois resté humide ou un lierre revenu sur la fenêtre recréent des conditions que l’appât ne corrige pas.',
      ],
    },
    pros: {
      titre: 'Croix Blanche, restaurants, Ehpad, résidences : répartir le travail contre les fourmis à Sainte-Geneviève-des-Bois',
      intro: 'Dans un établissement, le personnel peut prendre en charge une part utile du travail. L’autre part engage votre responsabilité : elle mérite un prestataire certifié et une trace écrite.',
      items: [
        { t: 'Magasins et réserves', x: 'À vos équipes, les cartons surélevés et les paquets percés écartés. À nous, l’identification, le gel hors de la vue des clients et la recherche derrière les rayonnages.' },
        { t: 'Restaurants et métiers de bouche', x: 'Le règlement (CE) 852/2004 demande de maîtriser les nuisibles. Un aérosol manié en cuisine n’en fait pas la preuve : préférez une intervention après le service, avec attestation.' },
        { t: 'Ehpad et foyers', x: 'Dans un bâtiment chauffé toute l’année, la moindre petite fourmi jaune doit être signalée. Le personnel note la chambre et laisse la file visible ; nous choisissons des points de pose inaccessibles aux résidents.' },
        { t: 'Syndics et bailleurs', x: 'Vous avez les plans, les clés et la liste des signalements. Nous avons les appâts et la méthode. Réunis, ces éléments évitent de traiter un étage après l’autre.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Sainte-Geneviève-des-Bois : cinq petits chantiers à votre portée',
      items: [
        { t: 'Une heure : les seuils', x: 'Passez une feuille de papier sous chaque porte extérieure. Là où elle glisse librement, notez la largeur et achetez le joint correspondant.' },
        { t: 'Une demi-journée : la terrasse', x: 'Brossez les joints creusés, remettez du sable, remplacez le mastic fendu au pied de la baie vitrée.' },
        { t: 'Un après-midi : la façade', x: 'Taillez, reculez les bacs, retirez le paillis collé au mur. Le pied de la maison doit rester visible.' },
        { t: 'Un samedi : l’eau et le bois', x: 'Videz les gouttières, repeignez les appuis, posez les bûches sur des cales. La charpentière se détourne d’un bois sain et sec.' },
        { t: 'Cinq minutes chaque soir : la cuisine', x: 'Miettes, évier, gamelle, poubelle. C’est le chantier le plus court et celui dont l’oubli se remarque le plus vite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Sainte-Geneviève-des-Bois (91700) : quand il faut poser les outils',
      paras: [
        'De grosses fourmis qui sortent d’une poutre, des ailés qui remplissent une chambre, une file sur le lit d’un enfant ou dans une cuisine professionnelle : ces **urgences** ne se règlent pas avec ce qui traîne au garage. Fermez la porte de la pièce, mettez les aliments et les petits à l’écart, et laissez l’aérosol dans son placard.',
        'Composez le **07 68 07 72 19**, sept jours sur sept, le soir et le week-end aussi, ou envoyez une vidéo par WhatsApp. En **urgence**, l’**exterminateur** a surtout besoin de trois informations : la taille des fourmis, l’endroit d’où elles sortent et les produits déjà utilisés.',
      ],
    },
    mairieNote: 'Une fourmilière dans un parc, un bois communal ou sur un trottoir ne se traite pas de sa propre initiative : signalez-la à la mairie de Sainte-Geneviève-des-Bois si elle pose problème. Chez soi, on agit ; chez les autres, on prévient.',
  },
}

export default fiche
