import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94069', 'Saint-Maurice')
const WIKI_SMA = wiki('Saint-Maurice (Val-de-Marne)', 'géographie, Marne, A4, quartiers, hôpitaux, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Saint-Maurice, c’est chez nous : notre base est dans la commune. Entre la Marne, le bras de Gravelle, l’A4 et le plateau qui touche le bois de Vincennes, nous savons où se cachent les blattes, des immeubles des quais aux maisons du Val d’Osne. Photo, prix, passage : nous sommes déjà sur place.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Maurice (94410) : l’équipe de la commune contre les cafards',
    paras: [
      'Notre base est à **Saint-Maurice** : nous ne venons pas d’ailleurs, nous traversons simplement la ville. La commune compte **14 506 habitants** pour **1,45 km²** (Insee), soit autour de **10 000 habitants au km²**. Elle s’allonge sur la rive droite de la **Marne**, juste avant que la rivière rejoigne la Seine, et monte jusqu’au **plateau de Gravelle**, en bordure du bois de Vincennes. Le long de la rivière court l’autoroute A4, bâtie sur le tracé de l’ancien canal.',
      'Ce relief en gradins explique les appels que nous recevons. Au pied de la pente, le long de la rivière, l’humidité des réseaux d’assainissement profite à la **blatte orientale**, noire et massive. Plus haut, et dans toutes les cuisines chauffées de la ville, règne la **blatte germanique**, menue et couleur caramel. Avant de sortir le moindre produit, notre **société de désinsectisation** se pose donc deux questions : de quelle espèce parle-t-on, et à quel niveau du bâtiment ?',
      'Nos voisins saint-mauriciens nous appellent aussi contre les rongeurs, les punaises de lit, les souris et les fourmis, ou pour vider un logement encombré : [dératisation à Saint-Maurice](/deratisation/saint-maurice), [punaises de lit à Saint-Maurice](/punaises-de-lit/saint-maurice), [souris à Saint-Maurice](/souris/saint-maurice), [fourmis à Saint-Maurice](/fourmis/saint-maurice) et [nettoyage Diogène à Saint-Maurice](/nettoyage-diogene/saint-maurice).',
    ],
  },
  chiffres: [
    { valeur: '10 000 hab/km²', texte: 'environ à Saint-Maurice (14 506 habitants sur 1,45 km²). Une ville étroite, coincée entre rivière et bois, où les logements se serrent le long de quelques grands axes.', source: GEO },
    { valeur: '3 km', texte: 'et plus de berges : d’après Wikipédia, Saint-Maurice longe la Marne sur plus de trois kilomètres, du pont de la D148 jusqu’à Charenton. Au bord de l’eau, la blatte orientale trouve l’humidité qu’elle recherche.', source: WIKI_SMA },
    { valeur: '12 à 18', texte: 'œufs par capsule chez la blatte orientale ; contrairement à la germanique, la mère abandonne cet étui à côté de ce qui se mange. C’est l’espèce des sous-sols humides et des réseaux.', source: WIKI_ORIENTALE },
    { valeur: '30 jours', texte: 'environ : la durée d’incubation des œufs de blatte germanique dans leur oothèque. Voilà pourquoi un traitement se vérifie plusieurs semaines après la première visite.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Saint-Maurice : de l’Écluse au plateau de Gravelle, ce que nous voyons',
    intro: 'Wikipédia découpe la commune en sept quartiers : **Plateau**, **Centre**, **Val d’Osne**, **Ancienne gendarmerie**, **Gravelle**, **Écluse** et **Panoramis**. C’est aussi la commune où se trouve notre base. Voici, secteur par secteur, ce qui change pour un traitement contre les blattes.',
    zones: [
      {
        nom: 'L’Écluse et la rive de la Marne',
        texte: 'Le quartier de l’**Écluse** regarde la Marne et le confluent du bras de Gravelle. Le chemin de halage du Moulin des Corbeaux longe l’eau sous l’A4. Pour nous, la rivière signifie une chose : des **réseaux d’eaux usées** et des sous-sols plus humides qu’ailleurs. Quand une personne du bas de la ville décrit un insecte noir, gros, peu pressé, aperçu près de la porte de cave, nous pensons d’abord à la **blatte orientale**, et l’inspection commence par les tampons d’égout, les évacuations au sol et la base des descentes d’eaux usées.',
        photo: photoVille('saint-maurice', 'ecluse-de-saint-maurice.jpg', 'L’écluse de Saint-Maurice vue depuis la confluence avec le bras de Gravelle', 'L’**écluse de Saint-Maurice** : près de l’eau, la blatte orientale remonte des réseaux vers les sous-sols.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cluse_de_Saint-Maurice_vue_du_confluent_avec_le_bras_de_Gravelle_vers_l%27amont.jpg'),
      },
      {
        nom: 'Le Centre et le quai de la République',
        texte: 'Côté rivière, l’autoroute occupe depuis 1974-1975 l’emplacement de l’ancien **canal de Saint-Maurice**, remblayé au début des années 1950 (Wikipédia). Dans le **Centre** et le long du **quai de la République**, une bonne part des habitants vit en immeuble. Dans ces bâtiments empilés, la germanique voyage verticalement le long des descentes d’eau et des coffrages techniques : nous traitons votre logement et repérons les traversées par lesquelles elle arrive du voisin.',
        photo: photoVille('saint-maurice', 'quai-de-la-republique.jpg', 'Le quai de la République à Saint-Maurice', 'Le **quai de la République** : dans les immeubles du Centre, les blattes germaniques circulent par les colonnes d’eau communes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_R%C3%A9publique_-_Saint-Maurice_(FR94)_-_2021-01-30_-_1.jpg'),
      },
      {
        nom: 'Les hôpitaux et leur grand domaine',
        texte: 'Saint-Maurice abrite un ensemble hospitalier public important, issu de l’**hôpital Esquirol**, l’ancienne Maison royale de Charenton, et de l’hôpital national construit en 1855 ; Wikipédia mentionne une maternité, des soins de suite et de réadaptation et de la psychiatrie. Autour, les résidences et les maisons du voisinage ont leurs propres cuisines à surveiller, comme partout ailleurs dans la ville.',
        photo: photoVille('saint-maurice', 'chapelle-hopital-esquirol.jpg', 'La chapelle de l’hôpital Esquirol à Saint-Maurice', 'La **chapelle de l’hôpital Esquirol**, repère de la commune : autour, logements et maisons où nous traitons les cuisines.', '74laprune', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chapelle_hopital_St-Maurice.jpg'),
      },
      {
        nom: 'Le Val d’Osne et l’Ancienne gendarmerie',
        texte: 'Le **Val d’Osne** tient son nom des religieuses bénédictines du Val d’Osne, installées à l’emplacement de l’ancien temple des protestants, détruit en 1685 (Wikipédia). On y voit par exemple, rue du Val-d’Osne, une maison d’angle à bow-window en bois et lucarnes. Dans une maison, le cafard ne vient pas d’un voisin de palier : il entre par une **canalisation**, un siphon sec ou un carton, et il se cache près de la chaudière, du cellier ou du sous-sol quand il y en a un.',
        photo: photoVille('saint-maurice', 'rue-du-val-d-osne.jpg', 'Maison d’angle avec bow-window en bois, lucarnes et avant-toits rue du Val-d’Osne à Saint-Maurice', 'Une maison de la **rue du Val-d’Osne** : dans l’habitat individuel, la blatte arrive par les canalisations ou les cartons, pas par le voisin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_53_Rue_Val_Osne_-_Saint-Maurice_(FR94)_-_2021-01-30_-_1.jpg'),
      },
      {
        nom: 'Gravelle, le Plateau et le Panoramis',
        texte: 'Au-dessus de la vallée, le **plateau calcaire de Gravelle** porte des maisons jumelées en brique, comme avenue de Gravelle, et touche le bois de Vincennes. Au nord-est, le **Panoramis**, proche de la gare RER de Joinville-le-Pont, a vu en 2017 des pavillons et des bureaux remplacés par des immeubles (Wikipédia). Dans ces logements récents, nous regardons d’abord ce qui est entré avec l’emménagement : cartons, électroménager, meubles. Repérée tôt, une infestation peut rester limitée à un appartement.',
        photo: photoVille('saint-maurice', 'avenue-de-gravelle.jpg', 'Maisons jumelées en brique à toit d’ardoise et lucarnes avenue de Gravelle à Saint-Maurice', 'Des maisons jumelées **avenue de Gravelle**, sur le plateau : ici, cuisines et sous-sols sont les premiers endroits à inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Jumel%C3%A9es_118-119_Avenue_Gravelle_-_Saint-Maurice_(FR94)_-_2021-02-16_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier votre cafard à Saint-Maurice : petit clair des étages ou gros noir du bord de l’eau ?',
    intro: 'À Saint-Maurice plus qu’ailleurs, la question de l’espèce se pose vraiment : une ville au bord de la Marne a ses deux blattes. Trois indices départagent : la longueur de l’insecte, sa teinte, et l’étage où il se montre. Si les photos ci-dessous ne tranchent pas, envoyez la vôtre par WhatsApp.',
    items: [
      {
        nom: 'La blatte germanique, petite et rapide',
        texte: 'Entre **13 et 16 mm**, couleur noisette, marquée de deux traits foncés sur le pronotum. Elle détale à la première lumière et se faufile dans des fentes de l’épaisseur d’une carte bancaire. Cuisines et salles d’eau, à tous les étages, avec une préférence pour la chaleur d’un compresseur. Notre arme principale contre elle : le **gel appât** ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : celle des cuisines de Saint-Maurice, du Centre au Panoramis.' },
      },
      {
        nom: 'La blatte orientale, grosse, sombre et lente',
        texte: 'Nettement plus massive (**18 à 29 mm**), elle a la couleur d’un grain de café torréfié et une carapace luisante. Pas d’envol, une démarche pesante. Son territoire : réseaux souterrains, sous-sols, canalisations. Sa capsule de **12 à 18 œufs** est abandonnée à proximité de restes alimentaires. Près des quais et de l’Écluse, c’est elle que l’on surprend au rez-de-chaussée ou dans un local technique.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, noire et luisante : l’espèce des sous-sols proches de la Marne.' },
      },
      {
        nom: 'L’oothèque de la germanique',
        texte: 'Une capsule brun clair d’**environ 6 mm**, où se rangent une trentaine d’œufs. La germanique transporte cet étui accroché à l’arrière de son corps jusqu’aux derniers jours, si bien qu’aucun insecticide n’atteint les embryons ; l’incubation prend **environ 30 jours**. Si vous en ramassez une, gardez-la dans un sachet pour nous la montrer ([reconnaître les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** portée par la femelle : tant qu’elle reste attachée, les œufs sont à l’abri.' },
      },
      {
        nom: 'Les nymphes, ou bébés cafards',
        texte: 'Trois millimètres environ au sortir de l’étui, une couleur foncée, aucune aile : la nymphe passe facilement pour une fourmi. Croiser en même temps des minuscules et des moyennes indique une colonie présente depuis plusieurs semaines déjà ([bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: '**Nymphes** de germanique de tailles variées : la preuve qu’une colonie se reproduit sur place.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Maurice en pratique : rivière, autoroute, plateau et chantiers récents',
    paras: [
      'La géographie de Saint-Maurice est inhabituelle : une bande de ville coincée entre la Marne au sud et le bois de Vincennes au nord, le plateau dominant la vallée. Le **bras de Gravelle** longe la rue du Maréchal-Leclerc, l’A4 suit le tracé de l’ancien canal, et les passerelles de Saint-Maurice et du Charentonneau enjambent l’autoroute et la rivière vers Maisons-Alfort. Rien de cela n’attire la blatte germanique, qui vit dans les cuisines. Mais près de l’eau, la blatte orientale a plus d’occasions de remonter vers les sous-sols.',
      'Être installés dans la ville change notre façon de travailler. Nous pouvons repasser contrôler un traitement sans organiser un long déplacement, vérifier un local à poubelles à la demande d’un syndic, ou faire un point avec un commerçant après sa fermeture. Pour les blattes, ce suivi compte : les oothèques éclosent après la première visite, et c’est au **contrôle**, prévu selon le devis, que l’on termine vraiment le travail.',
      'Le **Panoramis** s’est transformé depuis 2017, avec des immeubles à la place de pavillons et de bureaux (Wikipédia). Les emménagements dans du neuf apportent leur lot de cartons, de meubles en kit et d’électroménager, et une colonie peut entrer avec eux : ce sont les premiers objets à examiner. Si vous réagissez dès les premiers insectes, le problème a toutes les chances de rester cantonné à votre logement.',
      'Les transports en commun sont à la lisière de la commune : la ligne 8 à **Charenton-Écoles**, juste à l’ouest, et le RER A à **Joinville-le-Pont**, près du Panoramis, plus plusieurs lignes de bus. Les blattes ne voyagent pas sur les passagers, mais dans les sacs de courses, les colis et les meubles. À Saint-Maurice comme ailleurs, la règle d’or reste de déballer vite et de sortir les cartons de la cuisine ([cafards dans l’appartement : d’où viennent-ils ?](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Saint-Maurice (94410) : le déroulé de notre visite',
    etapes: [
      { t: 'Vous nous montrez, nous chiffrons', x: 'Une image envoyée par WhatsApp, même floue, d’un insecte, de ses déjections en grains de poivre ou d’un étui suffit à reconnaître l’espèce. Vous recevez ensuite un montant : le traitement d’un studio ou d’un deux-pièces part de **120 € TTC**, et tout logement plus vaste fait l’objet d’un devis offert ([grille de prix](/tarifs/cafards)).' },
      { t: 'Nous cherchons la colonie', x: 'Torche en main, notre technicien examine les appareils par derrière et par dessous, ouvre le meuble sous l’évier, scrute les gonds des placards, le pied des plinthes et chaque fourreau de tuyau. Dans le bas de la ville, il descend aussi voir la cave ou le local technique, et contrôle les siphons de sol.' },
      { t: 'Nous traitons selon l’espèce', x: 'Face à la germanique, des points de **gel appât** sur ses trajets, complétés, si elle pullule, par une **pulvérisation ciblée** que seul un technicien titulaire du **Certibiocide** peut réaliser. Face à l’orientale, on s’occupe du sous-sol : tampons, évacuations au sol, traversées de canalisations. La **vapeur sèche** nettoie joints et recoins sans produit.' },
      { t: 'Nous revenons vérifier', x: 'Les jeunes sortis des capsules après la visite sont la principale cause des retours. Le contrôle se fait selon ce que prévoit le devis, et, basés dans la commune, nous le calons facilement. Vous gardez une **garantie d’un an** et un document signé à présenter au bailleur, à la copropriété ou à un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Saint-Maurice (94410) : cinq exemples types',
    cas: [
      { t: 'Le gros cafard noir dans le hall d’un immeuble des quais', x: 'Un insecte sombre et lent, vu le soir près de l’ascenseur ou de la porte de cave. C’est en général une **blatte orientale** venue des réseaux. Nous traitons le niveau souterrain et la base des descentes, puis remettons en eau les évacuations des locaux délaissés ([le cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'La cuisine d’un appartement du Centre', x: 'D’abord une ou deux blattes claires derrière la cuisinière, ensuite des dizaines dans les placards. La source se niche en général dans un appareil électrique ou le meuble d’évier, et la descente d’eau commune fait le lien avec les autres étages. Gel ciblé, colmatage des traversées et, si les voisins sont touchés, constat écrit pour le syndic.' },
      { t: 'La maison du Val d’Osne ou de Gravelle', x: 'Quelques blattes dans la buanderie ou près de la chaudière. Dans une maison, nous vérifions les siphons de sol, les regards du jardin, le sous-sol s’il y en a un et les cartons stockés. L’espèce oriente le traitement : orientale par les canalisations, germanique par un carton ou un appareil.' },
      { t: 'L’emménagement dans un immeuble neuf du Panoramis', x: 'Les premiers insectes apparaissent quelques semaines après l’arrivée, par exemple autour du lave-vaisselle ou du micro-ondes déménagés. Un foyer jeune se règle bien : gel dans et autour de l’appareil, nettoyage des graisses, contrôle selon le devis.' },
      { t: 'Le commerce alimentaire qui prépare un contrôle', x: 'Une épicerie ou un restaurant de la commune doit pouvoir montrer qu’il lutte contre les nuisibles. Nous venons rideau baissé et laissons un plan écrit, un cahier de visites et une attestation, conformément au règlement européen de 2004 sur l’hygiène alimentaire ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Saint-Maurice : à qui revient la facture du traitement ?',
    paras: [
      'Un bailleur a l’obligation légale (article 6 de la loi de 1989 sur les baux d’habitation) de remettre les clés d’un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si vous emménagez à Saint-Maurice et que les blattes sont là dès les premiers jours, la charge du traitement lui revient en principe. Conservez des photos datées et envoyez-lui un courrier ou un courriel.',
      'Si l’infestation démarre en cours de bail et reste cantonnée à votre logement, la dépense est en général pour vous. Les choses changent dès que la colonie occupe le hall, la cave, le local à poubelles ou plusieurs logements : l’organisation revient alors au **syndic** ou au **bailleur**, et la dépense peut être refacturée aux occupants, la désinsectisation des parties communes figurant parmi les **charges récupérables** listées par service-public.fr.',
      'Dans les immeubles proches de la Marne, quand la blatte orientale monte du sous-sol, un traitement isolé dans un appartement ne sert pas à grand-chose si la cave n’est pas traitée. Notre attestation indique les passages et les foyers repérés : elle permet de demander une intervention dans les parties communes ([nuisibles : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les cafards à Saint-Maurice ?', a: 'Le premier prix, **120 € TTC**, concerne un T1 ou un T2. Une maison du plateau avec sous-sol, un grand appartement des quais ou une boutique se chiffrent sur devis, sans frais. Le montant vous est annoncé à distance, sur images ou au téléphone ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Vous êtes basés à Saint-Maurice : cela change quoi en cas d’urgence ?', a: 'Nous sommes dans la commune, donc le trajet est court, y compris le soir et le week-end, au même tarif. En cas d’urgence, un message suffit, et le planning est réorganisé pour vous caser au plus tôt. La proximité compte aussi après le traitement, pour revenir contrôler sans difficulté.' },
    { q: 'J’habite près du quai, au bord de la Marne : pourquoi des cafards noirs au rez-de-chaussée ?', a: 'Parce que la **blatte orientale**, grosse et sombre, vit dans les réseaux d’eaux usées et les sous-sols humides. Un tampon qui ferme mal, une évacuation de sol desséchée ou un tuyau mal jointoyé lui ouvrent le chemin. Le traitement porte sur la cave, les regards et les siphons, pas seulement sur l’appartement.' },
    { q: 'L’ancien canal sous l’A4 a-t-il un rapport avec les cafards ?', a: 'Non. Le canal de Saint-Maurice a été remblayé au début des années 1950, puis l’autoroute construite en 1974-1975 sur son tracé (Wikipédia). Les blattes ne viennent pas de là : la germanique vit dans les cuisines, l’orientale dans les réseaux d’assainissement des bâtiments. Ce qui compte, ce sont vos siphons et les passages de tuyaux.' },
    { q: 'Le bras de Gravelle et le chemin de halage attirent-ils les blattes ?', a: 'Les berges n’intéressent pas l’espèce des cuisines, incapable de vivre en plein air. La blatte orientale aime l’humidité, mais elle vit dans les canalisations et les caves, pas en bord de rivière. Si vous habitez le bas de la ville, surveillez surtout les siphons peu utilisés et les entrées de cave.' },
    { q: 'Logement tout neuf au Panoramis et déjà des cafards : comment est-ce possible ?', a: 'Ils ont pu arriver avec vos affaires ou avec celles d’un voisin : cartons, électroménager d’occasion, meubles de cuisine. Si l’immeuble vient d’être livré, la colonie a eu peu de temps pour s’étendre ; c’est le meilleur moment pour la traiter, avant qu’elle se répande dans les gaines.' },
    { q: 'J’ai une maison au Val d’Osne ou à Gravelle : par où entrent les cafards ?', a: 'Deux routes principales : le réseau d’évacuation (bonde de douche ou de buanderie asséchée, tampon au jardin) et vos propres apports, cartons, bois, appareils. Une fois par semaine, un seau d’eau dans chaque évacuation délaissée, et du mastic autour des tuyaux qui traversent les murs ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
    { q: 'J’habite sur le plateau, près du bois de Vincennes : les cafards viennent-ils du bois ?', a: 'Non pour la blatte germanique, qui ne survit pas à l’extérieur en hiver. Le bois ne fournit pas de cafards de cuisine. Si vous en avez, ils sont venus par un carton, un appareil ou un logement voisin. En revanche, le bois peut amener d’autres insectes que l’on confond parfois avec des blattes ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Traitez-vous les commerces et les cuisines collectives de Saint-Maurice ?', a: 'Oui : restaurants, épiceries, boulangeries, structures collectives. Nous intervenons quand l’activité s’arrête et fournissons trois documents : plan d’action, carnet des visites, attestation pour l’inspecteur. Pour tout acteur de l’alimentation, le texte européen 852/2004 rend obligatoire une stratégie écrite contre les nuisibles.' },
    { q: 'La cave de notre copropriété est infestée : qui doit agir ?', a: 'Le **syndic**. La cave est une partie commune : il organise le traitement et son coût se répartit entre copropriétaires, et les bailleurs peuvent ensuite le répercuter dans les charges de leurs locataires. Écrivez-lui avec des photos. Traiter seulement votre appartement ne réglera pas une colonie installée au sous-sol.' },
    { q: 'J’ai un chat et un chien : le traitement est-il compatible ?', a: 'Oui, avec quelques précautions. Le gel est posé dans des fentes et des recoins inaccessibles aux animaux. En cas de pulvérisation, les animaux sortent avec vous pendant quelques heures, gamelles et paniers mis à l’abri, et vous aérez au retour. Dites-nous si vous avez un aquarium : il faudra le couvrir et couper la pompe.' },
    { q: 'Quand serai-je enfin tranquille ?', a: 'Comptez une semaine minimum avant une chute visible des effectifs, d’après les spécialistes de l’université de Californie. Les nymphes qui naîtront ensuite doivent elles aussi rencontrer l’appât : le vrai verdict tombe vers la troisième semaine, en général au moment du contrôle.' },
    { q: 'Je vois des petits cafards de tailles différentes : qu’est-ce que cela veut dire ?', a: 'Que plusieurs générations vivent chez vous. Les nymphes mesurent environ 3 mm à l’éclosion et grandissent par mues successives. Une colonie qui se reproduit sur place se traite sans attendre, en commençant par chercher le foyer (appareil, évier, placard).' },
    { q: 'Proposez-vous une solution sans produit chimique ?', a: 'La **vapeur sèche** détruit blattes et oothèques sans produit dans tout ce qu’elle atteint : joints, rails, arrière des appareils. Elle ne remplace pas le gel lorsque les insectes se sont retranchés derrière un habillage ou dans un conduit. Nous vous indiquons franchement ce qui est possible chez vous.' },
    { q: 'La garantie d’un an, comment ça marche ?', a: 'Un appel suffit si les insectes réapparaissent dans une pièce couverte au cours des douze mois : on revient, on regarde, on traite de nouveau. Il faut avoir respecté nos conseils (pas de bombe, nourriture rangée, poubelle fermée). Et si l’origine est la cave ou un voisin, notre constat vous aide auprès du syndic.' },
    { q: 'Un mélange maison au bicarbonate ou à l’acide borique, ça marche ?', a: 'Ces poudres tuent quelques individus, lentement. Elles n’atteignent pas les œufs protégés dans les capsules et restent sans effet sur une colonie installée dans les murs ou les réseaux ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Un cafard dans la chambre, c’est mauvais signe ?', a: 'Cela peut l’être : soit la colonie a assez grossi pour s’éloigner de la cuisine, soit elle longe un conduit technique qui court derrière la cloison. Ne laissez pas de nourriture ni de verre d’eau près du lit, et signalez-le au technicien ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    { q: 'Que faire avant votre venue ?', a: 'Videz le meuble d’évier, écartez ce qui bloque l’accès au frigo et au four, mettez les aliments en boîte, sortez les déchets et rangez toute bombe. Ne frottez pas les recoins la veille : crottes et traces brunes sont précisément ce qui conduit le technicien au nid.' },
    { q: 'Et les villes qui bordent Saint-Maurice ?', a: 'Nous les couvrons toutes, en particulier : [Charenton-le-Pont](/cafards/charenton-le-pont), [Joinville-le-Pont](/cafards/joinville-le-pont), [Maisons-Alfort](/cafards/maisons-alfort) de l’autre côté de la Marne, et le [12e arrondissement de Paris](/cafards/paris-12) au-delà du bois ; plus largement, tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment vous contacter pour un devis à Saint-Maurice ?', a: 'Téléphonez au **07 68 07 72 19** ou écrivez-nous sur WhatsApp, image à l’appui. Précisez le quartier (Écluse, Centre, Plateau…) et le nombre de pièces : la réponse arrive sous forme de prix écrit, offert et sans obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SMA,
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
      titre: 'Traitement des cafards à Saint-Maurice (94410) : l’essentiel avant d’appeler',
      points: [
        '**Une équipe de la commune** : notre base est à Saint-Maurice, nous intervenons et revenons contrôler facilement.',
        '**Deux blattes, deux réponses** : la germanique dans les cuisines, l’orientale dans les sous-sols proches de la Marne.',
        '**Tarif annoncé d’avance** : 120 € TTC pour démarrer sur un T1 ou un T2, chiffrage offert au-delà ([nos prix](/tarifs/cafards)).',
        '**Recherche du foyer** avant tout produit : appareils, évier, colonnes, caves, siphons.',
        '**Quatre outils** : appât en gel, pulvérisation localisée si la colonie est forte, vapeur sans produit, rebouchage des passages.',
        '**Garantie d’un an** et attestation pour bailleur, syndic ou contrôle d’hygiène.',
        '**Sept jours sur sept**, en soirée et le week-end, prix inchangé.',
      ],
    },
    barometre: 'Longueurs, nombre d’œufs, incubation, efficacité du gel : nous reprenons ce que publient des universités, Wikipédia et les textes de loi, sans rien arrondir à notre avantage. Pour en savoir plus : [cafards et blattes](/services/cafards-blattes) et [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Faites défiler pour voir nos chantiers en images. Vous hésitez à tenter d’abord un produit de supermarché ? Lisez [pourquoi le gel du commerce ne marche pas toujours](/blog/gel-anti-cafard-ne-marche-pas).',
    methodes: {
      titre: 'Quelle méthode pour le traitement des cafards à Saint-Maurice ?',
      intro: 'Un appartement du quai de la République, une maison du Val d’Osne avec sous-sol et une cuisine de restaurant ne se traitent pas pareil. Trois critères orientent la décision : quelle blatte, logée où, et en quel nombre.',
      items: [
        { t: 'Le gel appât, la base contre la germanique', x: 'De petits points de gel professionnel sur les passages des blattes, qui s’en nourrissent puis vont mourir dans leurs fissures en empoisonnant celles qui les côtoient. D’après l’université de Californie, l’appât l’emporte sur le spray face à cette espèce.' },
        { t: 'La pulvérisation ciblée, pour les fortes colonies', x: 'Réservée aux infestations lourdes et à un technicien **Certibiocide** : un produit professionnel rémanent déposé au fond des fentes, des conduits et des plinthes, ou, pour l’orientale, au sous-sol et autour des tampons. Les plans de travail ne reçoivent rien.' },
        { t: 'La vapeur sèche, sans produit', x: 'Une vapeur à très haute température et presque sèche, qui tue insectes et capsules dans les joints, les rails et derrière les appareils. Elle est précieuse près des aliments et des animaux.' },
        { t: 'Le colmatage, contre les retours', x: 'Passages de tuyaux, gaines électriques, siphons défectueux : sans fermer ces portes, la colonie du voisin ou de la cave revient. Nous les signalons, ou les traitons sur place.' },
        { t: 'Les produits à éviter', x: 'Les bombes et fumigènes de grande surface chassent les blattes vers les murs et les voisins, et les rendent méfiantes envers le gel ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Saint-Maurice : six atouts de notre société de désinsectisation installée dans la commune',
      items: [
        { t: 'Nous sommes d’ici', x: 'Notre base est à Saint-Maurice : la ville, ses quais, son plateau et ses quartiers, nous les traversons chaque jour.' },
        { t: 'Le prix avant le passage', x: 'Une photo, et vous connaissez la somme : 120 € TTC au minimum pour un petit logement, devis offert pour les autres.' },
        { t: 'Un diagnostic avant tout', x: 'Petite blatte des étages ou grosse noire des caves : on n’emploie pas les mêmes armes, et nous le vérifions sur place.' },
        { t: 'Des techniciens certifiés', x: 'Tous détiennent le **Certibiocide** et n’emploient que des produits homologués, placés dans des recoins inaccessibles aux plus jeunes et aux bêtes.' },
        { t: 'Un suivi facile', x: 'Le contrôle prévu au devis se cale sans difficulté, puisque nous sommes dans la commune.' },
        { t: 'Des documents utiles', x: 'Un compte rendu précis, que vous pourrez transmettre au propriétaire, au conseil syndical ou aux services d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Saint-Maurice',
      faire: [
        'Mettre à l’abri **semoule, biscottes, café et croquettes** dans des pots à couvercle.',
        'Ne laisser aucune **assiette sale** passer la nuit dans l’évier.',
        'Sortir la **poubelle** tous les soirs, bien fermée.',
        'Remplir les **évacuations** des pièces délaissées, au rez-de-chaussée en priorité.',
        'Capturer un insecte dans un bocal ou le **photographier** pour l’identification.',
      ],
      eviter: [
        'Tout **aérosol** ou **diffuseur fumigène** : la colonie s’éparpille dans les murs.',
        'Lessiver le **dessous de l’évier** juste avant le passage : les traces guident le technicien.',
        'Stocker des **cartons** vides dans la cuisine ou le cellier.',
        'Porter un **micro-ondes** ou un grille-pain habité dans le salon ou à la cave.',
        'Écraser une blatte qui porte sa **capsule** sans jeter celle-ci dans un sac fermé.',
      ],
      note: 'À lire aussi : [cafards et canalisations, salle de bains comprise](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'À Saint-Maurice, le prix tient compte de la surface, des pièces concernées, de l’espèce (et donc d’un éventuel traitement de sous-sol) et de l’ampleur de la colonie. Nous l’annonçons à distance, avant de prendre rendez-vous.',
    garantie: {
      titre: 'Des cafards à nouveau à Saint-Maurice ? Ce que couvre notre garantie',
      paras: [
        'Quand les blattes réapparaissent, nous cherchons la cause avant de retraiter. Dans le bas de la ville, nous commençons par la **cave** et le **réseau**, d’où peut remonter la blatte orientale. Dans les immeubles, ce peut être un voisin non traité ou une colonne commune. Restent les causes domestiques : étuis éclos après la visite, denrées oubliées sur le plan de travail, aérosol vaporisé sur l’appât.',
        'Durant **douze mois**, chaque retour dans une pièce couverte nous ramène chez vous pour un constat et un nouveau traitement. Si l’origine est commune ou voisine, notre rapport écrit appuie votre demande d’intervention globale auprès du **syndic** ou du **bailleur**.',
      ],
    },
    pros: {
      titre: 'Commerces, copropriétés et cuisines collectives de Saint-Maurice : un suivi contre les cafards',
      intro: 'Une entreprise de la commune pour les professionnels de la commune : nous adaptons les passages à vos horaires. Dans les métiers de bouche, la réglementation européenne exige une lutte organisée et documentée contre les nuisibles.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Laverie, pianos de cuisson, groupes frigorifiques : visites entre deux services, avec dossier complet pour l’inspecteur (plan, carnet, attestation).' },
        { t: 'Épiceries et boulangeries', x: 'Réserves, fournils et livraisons contrôlés, gel dans les zones chaudes, fréquence ajustée à l’activité.' },
        { t: 'Syndics et bailleurs', x: 'Caves, locaux à poubelles, colonnes et logements traités ensemble, avec un compte rendu par lot, en priorité dans les immeubles du bord de Marne.' },
        { t: 'Cuisines collectives et établissements', x: 'Offices, réfectoires, locaux techniques : un suivi régulier, programmé en dehors des heures d’activité.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder Saint-Maurice sans cafards chez vous',
      items: [
        { t: 'Les siphons', x: 'Faites couler l’eau chaque semaine dans les siphons peu utilisés, surtout au rez-de-chaussée près de la Marne : un siphon sec est une porte ouverte à la blatte orientale.' },
        { t: 'Les fuites', x: 'Réparez tout goutte-à-goutte sous l’évier ou derrière le lave-linge : la blatte ne tient pas longtemps sans eau.' },
        { t: 'Les passages', x: 'Joint silicone autour des canalisations, cache sur les conduits, tampon bien ajusté : le voisin et la cave n’ont plus de porte d’entrée.' },
        { t: 'Les aliments', x: 'Boîtes fermées, croquettes rangées le soir, miettes du grille-pain et du four nettoyées.' },
        { t: 'La surveillance', x: 'Glissez une plaque engluée au fond du meuble d’évier et une autre contre la plinthe derrière le frigo : la moindre blatte de retour s’y fait prendre.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Saint-Maurice (94410) : notre société de désinsectisation est déjà dans la commune',
      paras: [
        'Des cafards qui se promènent à midi, un restaurant qui attend l’inspecteur, des insectes près du berceau : ce sont des **urgences**, et nous les faisons passer avant le reste du planning, y compris le soir et le dimanche, sans supplément. Et à Saint-Maurice, le trajet est le plus court de tout notre secteur.',
        'Un message WhatsApp avec image, ou un appel au **07 68 07 72 19**, et nous fixons ensemble le montant et l’heure. Notre **exterminateur de cafards** vient avec tout son matériel (appât, pulvérisateur, générateur de vapeur) pour régler le problème dès ce premier rendez-vous.',
      ],
    },
    mairieNote: 'Saint-Maurice : face à des blattes dans le hall, la cave ou le local à poubelles, le premier interlocuteur reste le **syndic** ou le bailleur, à prévenir par écrit. Faute de réaction, et si la salubrité de l’immeuble se dégrade, l’hôtel de ville peut être alerté, puisque le maire veille au respect des règles d’hygiène sur la commune.',
  },
}
export default fiche
