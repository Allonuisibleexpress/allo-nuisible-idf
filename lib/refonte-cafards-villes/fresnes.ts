import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94034', 'Fresnes')
const WIKI_FRESNES = wiki('Fresnes (Val-de-Marne)', 'Bièvre, A6 et A86, grands ensembles, logement, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'La Peupleraie, le Val de Bièvre, les Thibaudes, Charcot-Zola, l’écoquartier de la Cerisaie : Fresnes est une ville d’immeubles serrés, coupée par l’A6 et l’A86 et traversée par la Bièvre. La blatte germanique y passe d’une cuisine à l’autre par les colonnes. Nous trouvons son nid, puis nous traitons, logement par logement.',
  societe: {
    titre: 'Société de désinsectisation à Fresnes (94260) : une petite commune très dense, donc très reliée',
    paras: [
      'Fresnes accueille **29 528 habitants** sur seulement **3,55 km²** (Insee), soit plus de **8 300 habitants au km²**. Et comme les autoroutes **A6** et **A86** occupent une bonne part du territoire, les logements se concentrent sur la moitié ouest, coupée en quartiers nord et sud. D’après Wikipédia, **85,4 %** des logements fresnois sont des appartements. Pour un cafard, une telle densité veut dire des cuisines collées les unes aux autres, partageant cloisons, descentes d’eau et gaines techniques.',
      'Le village rural du début du XXe siècle (125 maisons, d’après Wikipédia) a vu arriver les lotissements dans les années 1930, puis s’est transformé à partir des années 1950 avec les grands ensembles. Le **Clos La Garenne**, le **Val de Bièvre**, la **Peupleraie**, les **Thibaudes**, les **Tourvoies** ou la **Fosse aux Loups** comptent parmi les résidences de la ville, avec leurs cuisines superposées. La **blatte germanique** y trouve chaleur, eau et nourriture toute l’année. Dans les maisons anciennes du centre et les pavillons, nous cherchons aussi la **blatte orientale**, qui affectionne les caves et les canalisations. Notre **société de désinsectisation** commence par distinguer l’une de l’autre.',
      'Notre équipe est installée à **Saint-Maurice**, à l’autre bout de l’A86 : Fresnes fait partie de nos trajets réguliers, en semaine comme le samedi et le dimanche, tôt le matin ou en soirée, et le tarif ne bouge pas. Pour les autres nuisibles de la commune, voyez nos pages [dératisation à Fresnes](/deratisation/fresnes), [punaises de lit à Fresnes](/punaises-de-lit/fresnes), [acariens à Fresnes](/acariens/fresnes) et [souris à Fresnes](/souris/fresnes).',
    ],
  },
  chiffres: [
    { valeur: '85,4 %', texte: 'des logements de Fresnes sont des appartements (Wikipédia, 2019), contre 13,2 % de maisons. La blatte germanique, qui circule par les colonnes d’eau, est donc la première espèce que nous cherchons en entrant dans un logement de la commune.', source: WIKI_FRESNES },
    { valeur: '8 300 hab/km²', texte: 'environ : 29 528 habitants sur 3,55 km², alors que les autoroutes et les zones d’activités occupent une grande partie de la commune. Les immeubles habités sont très rapprochés.', source: GEO },
    { valeur: '30 000', texte: 'jeunes, c’est ce qu’une femelle de blatte germanique peut engendrer en douze mois si rien ne l’arrête, d’après l’université de Californie. Trois cafards remarqués à la rentrée peuvent annoncer des centaines d’insectes au printemps.', source: UC_IPM },
    { valeur: '6 mm', texte: 'c’est la longueur approximative de l’oothèque de la blatte germanique, qui contient une trentaine d’œufs. La femelle la porte jusqu’à l’éclosion ou presque : une raison de viser les cachettes et pas seulement les adultes.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Fresnes : nos points de contrôle selon le quartier',
    intro: 'Fresnes est découpée par ses autoroutes : à l’est de l’A6, la plaine de **Montjean** et le parc d’activités **Médicis** ; juste à l’ouest, l’écoquartier et les parcs d’activités de la **Cerisaie** ; puis le grand secteur résidentiel, séparé en quartiers nord et sud par l’A86, une partie du nord étant enclavée par le domaine pénitentiaire. Voici ce que nous regardons en premier dans chaque secteur.',
    zones: [
      {
        nom: 'La Peupleraie et les quartiers ouest',
        texte: 'Les immeubles de la **Peupleraie**, comme ceux du Domaine du Moulin de Berny, ont été bâtis dans les années 1960 et 1970 sur les anciennes prairies où serpentait un bras de la **Bièvre**. Dans ces résidences, les cuisines superposées partagent les mêmes colonnes : une colonie installée derrière un évier peut gagner les étages voisins. Nous traitons votre logement, colmatons les passages de tuyaux et vous remettons un constat pour le **bailleur** ou le syndic.',
        photo: photoVille('fresnes', 'domaine-de-la-peupleraie.jpg', 'Pelouses et immeuble du domaine de la Peupleraie à Fresnes', 'Le **domaine de la Peupleraie** : dans ces immeubles, la blatte germanique suit les **descentes d’eau** d’un logement à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_Peupleraie_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'Les Prés de la Bièvre et le ru de Rungis',
        texte: 'Depuis 2003, la **Bièvre** coule de nouveau à l’air libre sur 200 mètres dans le parc des **Prés de la Bièvre**, et le **ru de Rungis** traverse lui aussi la commune. Les cafards ne vivent pas dans la rivière, mais les rez-de-chaussée et les sous-sols des bâtiments proches, ainsi que les réseaux d’évacuation, conviennent à la blatte orientale. Nous vérifions siphons, regards et joints de canalisations avant de traiter caves et pièces d’eau.',
        photo: photoVille('fresnes', 'bievre-pres-de-la-bievre.jpg', 'La Bièvre dans le parc des Prés de la Bièvre à Fresnes', 'La **Bièvre** à l’air libre dans le parc des Prés de la Bièvre : près de l’eau, les sous-sols humides intéressent la **blatte orientale**.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fresnes_Bi%C3%A8vre_dans_le_parc_des_pr%C3%A9s_de_la_Bi%C3%A8vre.jpg'),
      },
      {
        nom: 'Le centre ancien, autour de l’église Saint-Éloi',
        texte: 'Autour de l’**église Saint-Éloi**, de la **ferme de Cottinville** et du parc André-Villette, Fresnes garde des maisons de village en moellons, avec caves et évacuations anciennes. Quand un gros cafard noir traverse la cuisine la nuit, c’est au sous-sol que nous cherchons d’abord son abri. Le technicien suit le trajet de l’eau, de la cave aux pièces humides, et traite les zones de passage, puis indique les ouvertures à fermer.',
        photo: photoVille('fresnes', 'ferme-rue-julien-chailloux.jpg', 'Maison ancienne en moellons, toit de tuiles brunes et persiennes rouges rue Julien-Chailloux à Fresnes', 'Une ancienne ferme de la **rue Julien-Chailloux** : dans le bâti ancien du centre, les **caves** sont la première cachette à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_1-3_Rue_Julien_Chailloux_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'La Cerisaie, l’A6 et les parcs d’activités',
        texte: 'L’**écoquartier de la Cerisaie**, habité depuis fin 2014, longe l’**A6** ; un de ses immeubles, l’Îlot K, sert même de mur anti-bruit. Autour, les parcs d’activités de la Cerisaie et **Médicis** et le centre commercial réunissent commerces et entreprises. Dans un quartier récent, les cartons de déménagement et les livraisons sont les premières pistes à vérifier. Pour un professionnel, nous établissons un plan de lutte, un registre et une attestation.',
        photo: photoVille('fresnes', 'autoroute-a6.jpg', 'L’autoroute A6 vue depuis un pont de Fresnes', 'L’**A6** vue depuis un pont de Fresnes : le long de l’autoroute, écoquartier, commerces et parcs d’activités reçoivent chaque jour des **marchandises**.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Highway_A6_France_2011_03.jpg'),
      },
      {
        nom: 'Les quartiers pavillonnaires',
        texte: 'Les lotissements pavillonnaires ont gagné les anciennes terres du village au XXe siècle (le petit ru de Fresnes y a disparu vers 1925), puis se sont multipliés dans les années 1930 avec la loi Loucheur. Dans ces maisons, garage, buanderie et chaufferie offrent aux blattes de la chaleur et de l’humidité. L’orientale y monte par un siphon sec ; la germanique s’installe plutôt dans la cuisine, arrivée avec un appareil ou un meuble d’occasion.',
        photo: photoVille('fresnes', 'allee-des-cepages.jpg', 'Pavillon à lucarnes et haie taillée le long de l’allée des Cépages à Fresnes', 'Un pavillon de l’**allée des Cépages** : en maison, nous commençons la visite par le **sous-sol** et la buanderie avant de remonter vers la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_C%C3%A9pages_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les cafards à Fresnes : 4 photos pour savoir ce que vous avez',
    intro: 'Dans une ville où presque tout le monde vit en appartement, la petite blatte claire des cuisines domine. Mais une maison du centre ou un rez-de-chaussée près de la Bièvre peut abriter une tout autre espèce. Comparez avec ces photos, ou envoyez la vôtre sur WhatsApp pour une identification gratuite.',
    items: [
      {
        nom: 'La blatte germanique, reine des appartements',
        texte: 'Couleur caramel, **13 à 16 mm** de long, elle porte sur le corselet **deux rayures foncées** bien nettes. Elle ne sort jamais des bâtiments : chaleur du moteur de frigo, humidité de l’évier, miettes sous le four lui suffisent. Dans les immeubles fresnois, c’est elle que nous cherchons derrière chaque appareil chaud, et c’est le **gel appât** qui en vient le mieux à bout.',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** adulte : l’espèce à chercher en premier dans une cuisine d’immeuble à Fresnes.' },
      },
      {
        nom: 'La blatte orientale, des caves et des égouts',
        texte: 'Bien plus grande (**18 à 29 mm**), noire ou brun très sombre, l’aspect verni, elle avance sans se presser et reste **incapable de voler**. Son domaine : le sous-sol, l’égout, la canalisation. Elle se glisse à l’intérieur quand un siphon s’assèche ou qu’un tuyau traverse un mur sans joint. À Fresnes, on la voit surtout dans les maisons du vieux centre, les pavillons et certains rez-de-chaussée.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : l’espèce des sous-sols, plus rare en étage.' },
      },
      {
        nom: 'L’oothèque, la réserve d’œufs',
        texte: 'Un petit étui brun, allongé, qu’on prend parfois pour une graine. Chez la germanique, il atteint **6 mm environ** et renferme entre 18 et 50 œufs, une trentaine en général, qui éclosent au bout d’**un mois environ**. L’orientale abandonne le sien (**12 à 18 œufs**) à côté de ce qu’elle mange. Tomber sur l’un d’eux dans un tiroir signifie que la reproduction a lieu chez vous.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** avec son **oothèque** : une génération entière en préparation.' },
      },
      {
        nom: 'Les nymphes, ou bébés cafards',
        texte: 'À la naissance, elles mesurent **à peu près 3 mm**, sont **noirâtres** et **dépourvues d’ailes**. À cette taille, on les prend facilement pour des fourmis ou des petits coléoptères. Voir à la fois des petites, des moyennes et des adultes signifie que plusieurs générations cohabitent : un traitement professionnel s’impose ([à quoi ressemble un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : noirâtres, sans ailes, quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Fresnes au quotidien : immeubles collés, autoroutes, chantiers et cafards',
    paras: [
      'Avec plus de 8 300 habitants au km², Fresnes est une commune très dense. Dans un grand ensemble comme le **Clos La Garenne**, les **Gémeaux** ou les **Groux**, un logement infesté peut suffire à alimenter tout un escalier si personne ne réagit. Les blattes passent par les gaines, les colonnes et les vides techniques. Le bon réflexe : parler aux voisins, puis prévenir le gestionnaire par écrit, pour qu’un traitement coordonné soit organisé ; si un logement est déjà envahi, signalez l’urgence dans ce courrier et joignez des photos datées.',
      'D’après Wikipédia, **6,3 %** des logements de la commune étaient vacants en 2019. Un appartement qui reste fermé plusieurs mois, puis qui est vidé ou rénové, peut révéler une infestation passée inaperçue, ou chasser les blattes vers les logements voisins. Si des cafards apparaissent chez vous juste après un départ ou des travaux sur votre palier, notez la date : c’est une information précieuse pour le bailleur.',
      'La ville continue de changer : la **place Charcot**, entourée de commerces, a été inaugurée en 2018 dans le quartier Charcot-Zola ; l’écoquartier de la Cerisaie se peuple depuis 2014. Qui dit emménagements dit cartons, meubles et électroménager déplacés. Les blattes ne volent pas d’un immeuble à l’autre : elles voyagent cachées dans ces objets. Videz les cartons dès l’arrivée et inspectez à la lampe un appareil récupéré.',
      'Dernier point : aucune gare ne se trouve sur le sol fresnois. Pour le RER B ou le RER C, on va à Antony ; sinon, on prend le **TVM** ou l’un des bus RATP. Boulangeries, épiceries et snacks du centre, de Charcot-Zola et de la Cerisaie sont donc approvisionnés par camion, en cartons et en cagettes, qui sont justement les meilleurs taxis des blattes. Un commerçant qui ouvre chaque colis avant de le ranger en réserve ferme déjà l’une des portes d’entrée des blattes.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Fresnes (94260) : notre méthode, de la photo au contrôle',
    etapes: [
      { t: 'L’identification sur photo', x: 'Prenez en photo l’insecte, ses petites crottes noires ou une capsule d’œufs, et envoyez-la nous : nous vous disons tout de suite à quelle espèce vous avez affaire, **germanique** ou **orientale**. Le prix suit, avant tout déplacement : **dès 120 € TTC** pour un T1 ou un T2, et un devis gratuit pour plus grand ou pour un local professionnel ([prix des traitements](/tarifs/cafards)).' },
      { t: 'La recherche des foyers', x: 'Le technicien inspecte, lampe et miroir à la main, les charnières de placards, le dessous de l’évier, les plinthes, l’arrière du four, du réfrigérateur et du lave-linge, les passages de tuyaux et les coffrages. En maison, il descend aussi à la **cave** et au garage.' },
      { t: 'Le traitement', x: 'Contre la germanique : **gel appât** professionnel déposé en points sur ses chemins de passage, renforcé si besoin par une pulvérisation localisée d’insecticide professionnel appliquée par un technicien **Certibiocide**. Contre l’orientale : traitement des caves, regards et pièces d’eau. La **vapeur sèche** traite les joints sans produit.' },
      { t: 'Le contrôle, l’attestation et la garantie', x: 'Les œufs pondus avant notre passage peuvent éclore ensuite : un contrôle est organisé selon ce que prévoit le devis, avec un complément de traitement si nécessaire. Vous recevez une **attestation** et une **garantie d’un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Fresnes (94260) : cinq situations types',
    cas: [
      { t: 'La cuisine d’un appartement en grand ensemble', x: 'Aux Thibaudes, aux Tourvoies ou à la Lutèce, les petits cafards bruns sortent le soir autour de l’évier et du micro-ondes. Nous cherchons le foyer dans les appareils et derrière les meubles bas. Gel ciblé, colmatage des passages de tuyaux, conseils de rangement : et si les voisins en ont aussi, un constat pour le bailleur.' },
      { t: 'Le logement neuf de la Cerisaie', x: 'Un immeuble récent n’empêche pas les blattes d’arriver : elles viennent avec les cartons, un meuble d’occasion ou l’électroménager d’un ancien logement. Plus on agit tôt, plus le traitement est simple. Une photo dès les premiers cafards nous permet de vous conseiller tout de suite.' },
      { t: 'La maison ancienne du centre', x: 'Près de l’église Saint-Éloi ou de la ferme de Cottinville, un gros cafard noir dans la cuisine ou la salle de bains fait penser à une **blatte orientale** montée de la cave ; la photo le confirme. Nous traitons le sous-sol et les pièces d’eau et vous montrons quels siphons et quels passages surveiller ([le cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Le restaurant ou le snack', x: 'Fours, plonge, chambres froides, réserves : une cuisine professionnelle offre aux blattes chaleur et humidité en permanence. Nous passons en dehors du service, avec un plan de lutte, un registre et une attestation pour les contrôles ([le plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le cafard aperçu dans la chambre', x: 'Une blatte loin de la cuisine peut signaler une colonie déjà importante, ou un passage par une gaine. Cherchez une source de chaleur et d’eau proche, et ne laissez pas de nourriture dans la pièce. Nous inspectons la chambre et les pièces voisines avant de traiter ([cafard dans la chambre : que faire](/blog/cafard-dans-la-chambre)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Fresnes : à qui revient le coût du traitement ?',
    paras: [
      'À Fresnes, **48,8 %** des habitants possèdent leur logement (Wikipédia) : un peu plus d’un sur deux n’est donc pas propriétaire. Pour les locataires, le texte de référence est la loi du 6 juillet 1989, dont l’article 6 oblige le bailleur à louer un logement qui ne soit infesté par aucune **espèce nuisible ni aucun parasite**. Si les blattes étaient déjà là à la remise des clés, ou se montrent quelques semaines après, la facture revient normalement au bailleur. Photographiez-les, datez, et prévenez-le par lettre.',
      'Plus tard dans la location, la règle s’inverse quand le problème ne concerne que votre appartement et découle de son usage : c’est alors à vous de payer. Si au contraire l’escalier entier, les caves, les gaines techniques ou le local à ordures sont touchés, l’initiative revient au **bailleur** ou au **syndic**. Le coût de cette désinsectisation collective figure, selon service-public.fr, dans la liste des **charges récupérables**, refacturées ensuite aux occupants.',
      'Dans une commune aussi dense, un courrier commun de plusieurs voisins d’un même escalier montre au gestionnaire que le problème dépasse un seul appartement. Notre attestation (espèce, pièces traitées, points d’entrée observés) vient appuyer cette demande ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des cafards à Fresnes ?', a: 'Le tarif commence à **120 € TTC** pour un T1 ou un T2. Pour un appartement plus grand, une maison ou un commerce, un devis gratuit vous est remis sur photo ou par téléphone, avant toute intervention ([nos tarifs cafards](/tarifs/cafards)).' },
    { q: 'J’habite à la Peupleraie : pourquoi mes voisins et moi avons-nous tous des cafards ?', a: 'Parce que, dans un immeuble collectif, les blattes germaniques se déplacent par les descentes d’eau et les gaines qui relient les cuisines. Une colonie dans un logement peut en coloniser plusieurs. Faites traiter votre appartement, colmatez les passages autour des tuyaux, et demandez ensemble au gestionnaire un traitement de l’immeuble.' },
    { q: 'Au Val de Bièvre ou au Clos La Garenne, le gel du commerce n’a rien donné : pourquoi ?', a: 'Trois erreurs peuvent l’expliquer : une pose au mauvais endroit, des gouttes trop grosses, ou un insecticide en spray utilisé juste à côté, qui rend le gel moins attirant. Il faut aussi viser les cachettes réelles, dans les appareils et les coffrages. Un professionnel combine gel, colmatage et contrôle ([pourquoi le gel ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Je vis dans le centre ancien, près de l’église Saint-Éloi : d’où viennent les gros cafards noirs ?', a: 'Des caves et des canalisations. La blatte orientale remonte par un siphon peu utilisé, un regard mal fermé ou un passage autour d’un tuyau. Faites couler l’eau régulièrement dans les points d’eau secondaires, bouchez les interstices et faites traiter le sous-sol et les pièces humides.' },
    { q: 'Mon immeuble est près de la Bièvre : la rivière attire-t-elle les cafards ?', a: 'Pas directement : les blattes des logements ne vivent pas dans les cours d’eau. En revanche, l’humidité des sous-sols et les réseaux d’évacuation proches favorisent la blatte orientale. Gardez les siphons pleins, aérez la cave et signalez au gestionnaire tout regard abîmé.' },
    { q: 'Je viens d’emménager dans l’écoquartier de la Cerisaie : comment des cafards peuvent-ils être là dans un bâtiment récent ?', a: 'Les blattes n’ont pas besoin d’un vieil immeuble : il leur suffit d’un carton, d’un meuble ou d’un appareil venus d’un logement infesté, et d’une cuisine chauffée. Signalez-les vite à votre propriétaire si vous venez d’arriver, et ne laissez pas la colonie grandir.' },
    { q: 'Traitez-vous les commerces de la place Charcot et du centre commercial de la Cerisaie ?', a: 'Oui, qu’il s’agisse d’un snack, d’une épicerie, d’un fournil ou d’une salle de restaurant. Nous passons quand le rideau est baissé, laissons un registre de suivi et un plan des points traités, et fournissons l’attestation qu’un inspecteur sanitaire peut vous demander. Le droit européen de l’hygiène alimentaire impose ces mesures à tout exploitant.' },
    { q: 'J’ai un pavillon dans les quartiers sud : faut-il traiter toute la maison ?', a: 'Pas forcément. Si c’est une blatte orientale, on traite surtout le sous-sol, le garage, la buanderie et les pièces d’eau. Si c’est une germanique, on se concentre sur la cuisine et la salle de bains. La photo envoyée avant la visite permet de cibler et d’ajuster le prix.' },
    { q: 'Les travaux d’un appartement voisin peuvent-ils amener des cafards chez moi ?', a: 'Oui, cela arrive dans les immeubles serrés. Quand un logement infesté est vidé ou rénové, les blattes cherchent un autre abri, et le vôtre est parfois le plus proche. Notez la date d’apparition, prévenez le gestionnaire et faites traiter rapidement, avant que la colonie s’installe chez vous.' },
    { q: 'Pouvez-vous venir le soir ou le dimanche à Fresnes ?', a: 'Bien sûr : notre planning couvre la semaine entière, dimanches et soirées inclus, et le prix reste celui annoncé. En cas d’**urgence**, une photo par WhatsApp nous permet d’identifier l’insecte et de bloquer le prochain horaire disponible. Pour un commerce, nous venons quand la boutique est fermée.' },
    { q: 'Comment distinguer une blatte germanique d’une blatte orientale ?', a: 'La germanique est petite (13 à 16 mm), claire, avec deux lignes sombres derrière la tête, et court vite. L’orientale est grosse (18 à 29 mm), presque noire, lente, et ne vole pas. La première vit dans les cuisines, la seconde dans les caves ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Faut-il sortir du logement le jour du traitement ?', a: 'Avec le gel seul, vous pouvez rester chez vous : il est déposé en gouttes minuscules, dans des recoins inaccessibles. Si le technicien pulvérise, il vous demandera de vous absenter le temps que le produit sèche, puis d’ouvrir les fenêtres en rentrant. Cette précaution compte davantage avec un tout-petit, une grossesse ou un animal.' },
    { q: 'Combien de temps avant de ne plus voir de cafards ?', a: 'Selon l’université de Californie, il faut **7 jours ou davantage** pour qu’un gel fasse nettement baisser la population. Le résultat complet demande plus de temps, selon la taille de la colonie et l’état des logements voisins. Voir des blattes les premiers jours est normal : elles viennent consommer l’appât.' },
    { q: 'J’ai déjà pulvérisé un insecticide en bombe : que faire ?', a: 'Arrêtez d’en utiliser et signalez-le au technicien. Les bombes et les fumigènes chassent les blattes au fond des cloisons et chez les voisins, et peuvent dégoûter les insectes du gel. Le traitement reste possible, mais il faut adapter les zones de pose ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Qu’est-ce que cette petite capsule brune trouvée derrière le micro-ondes ?', a: 'Probablement une oothèque, l’enveloppe qui protège les œufs de la blatte : environ 6 mm et une trentaine d’œufs chez la germanique. Jetez-la dans un sac fermé et envoyez-nous une photo ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).' },
    { q: 'Les cafards sont-ils mauvais pour la santé ?', a: 'Ils salissent les aliments et les surfaces en circulant entre poubelles, canalisations et plans de travail. Leurs crottes et leurs mues contiennent des **allergènes** qui peuvent aggraver l’asthme, surtout chez les enfants. Il vaut mieux traiter dès les premiers signes.' },
    { q: 'Quelle est la durée de votre garantie ?', a: 'Un an sur les pièces traitées. Si des blattes réapparaissent, nous revenons, cherchons la cause et traitons à nouveau. Il faut pour cela avoir suivi nos conseils et nous avoir prévenus rapidement.' },
    { q: 'Que préparer avant le passage du technicien ?', a: 'Libérez le meuble sous l’évier, sortez la vaisselle des placards bas, enfermez denrées et paquets entamés dans des boîtes, et laissez un passage vers le frigo et la cuisinière. Un coup d’aspirateur suffit : pas de lavage des plinthes ni de produit insecticide dans les jours d’avant.' },
    { q: 'Intervenez-vous aussi autour de Fresnes ?', a: 'Oui, notamment dans les communes limitrophes du Val-de-Marne : [L’Haÿ-les-Roses](/cafards/l-hay-les-roses), [Chevilly-Larue](/cafards/chevilly-larue) et [Rungis](/cafards/rungis), ainsi que dans tout le [Val-de-Marne](/cafards/val-de-marne). Fresnes touche aussi Antony et Wissous, de l’autre côté des limites du département.' },
    { q: 'Comment obtenir un devis pour des cafards à Fresnes ?', a: 'Deux possibilités : un appel au **07 68 07 72 19**, ou une photo envoyée par WhatsApp (l’insecte, ses crottes ou une capsule). À partir de là, nous nommons l’espèce, jugeons l’ampleur du problème et vous faisons parvenir un prix écrit, gratuit, sans aucun engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_FRESNES,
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
      titre: 'Traitement des cafards à Fresnes (94260) : le résumé en 7 points',
      points: [
        '**Tarif de départ** : 120 € TTC pour un T1 ou un T2, devis gratuit pour un grand logement, une maison ou un commerce ([nos tarifs](/tarifs/cafards)).',
        '**Une ville d’appartements** : la blatte germanique domine, l’orientale se rencontre dans le centre ancien, les pavillons et les rez-de-chaussée.',
        '**On cherche le nid** : appareils, évier, coffrages, colonnes d’eau, cave.',
        '**Gel appât** d’abord, **pulvérisation localisée** sur une forte infestation, **vapeur sèche** sans produit dans les recoins.',
        '**Immeuble touché** : prévenez les voisins et le gestionnaire, un traitement coordonné marche mieux.',
        '**Garantie d’un an** et attestation pour le propriétaire, le bailleur ou un contrôle d’hygiène.',
        '**Disponibles chaque jour**, soirs et week-ends compris, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Tailles, nombre d’œufs, délai d’action du gel, descendance possible d’une femelle : nos chiffres sont tirés de sources publiques (universités, Wikipédia, textes officiels). Pour aller plus loin, consultez notre article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) et la page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Des photos de cuisines après traitement sont visibles plus bas. Pour vérifier qu’il s’agit bien d’un cafard, consultez notre guide des [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Quelle méthode de traitement des cafards à Fresnes ?',
      intro: 'La cuisine d’un appartement aux Gémeaux, la cave d’une maison du centre et la réserve d’un snack de la Cerisaie ne demandent pas la même réponse. Le technicien vous explique ses choix sur place.',
      items: [
        { t: 'Le gel appât professionnel', x: 'Quelques gouttes, posées pile sur les chemins des blattes : elles s’en nourrissent, rentrent dans leur abri et y transmettent le produit au reste du groupe. D’après l’université de Californie, cette méthode l’emporte sur la pulvérisation contre la blatte germanique.' },
        { t: 'La pulvérisation localisée', x: 'Réservée aux fortes infestations : un technicien **Certibiocide** traite les fissures, les plinthes et le pourtour des gaines avec un insecticide professionnel qui reste actif plusieurs semaines, sans jamais toucher les plans de travail. Le gel complète ensuite.' },
        { t: 'La vapeur sèche', x: 'Elle élimine blattes et capsules dans les joints de carrelage, derrière la cuisinière ou au pied du lave-linge, sans aucun produit. Pratique près des aliments et pour les foyers qui veulent limiter les insecticides.' },
        { t: 'Le colmatage', x: 'Dans un immeuble dense, fermer les passages autour des tuyaux et les coffrages descellés évite que les blattes du voisin reviennent. Nous les repérons et vous disons comment les boucher.' },
        { t: 'Ce qu’il vaut mieux éviter', x: 'Les bombes et fumigènes vendus en magasin dispersent la colonie dans les murs et vers les logements voisins, et rendent le gel moins appétent ([remèdes maison : ce qu’ils valent](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Fresnes : six engagements',
      items: [
        { t: 'Un prix fixé avant de venir', x: 'Dès 120 € TTC pour un T1 ou un T2, devis gratuit au-delà, sur photo ou par téléphone. Le montant ne change pas sur place.' },
        { t: 'La bonne espèce', x: 'Nous identifions la blatte avant d’agir : la germanique se traite dans la cuisine, l’orientale au sous-sol.' },
        { t: 'Une inspection minutieuse', x: 'Lampe, miroir, démontage des caches : nous trouvons les foyers dans les appareils et les coffrages, là où les sprays ne vont pas.' },
        { t: 'Des techniciens Certibiocide', x: 'Des produits professionnels autorisés en France, appliqués par des techniciens certifiés et placés hors de portée des enfants et des animaux.' },
        { t: 'Une attestation détaillée', x: 'Pour le propriétaire, le bailleur, le syndic ou un contrôle d’hygiène : espèce, pièces traitées, points d’entrée.' },
        { t: 'Une équipe toute proche', x: 'Basés à Saint-Maurice, nous connaissons les quartiers de Fresnes et revenons facilement pour le contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Fresnes : à faire et à éviter',
      faire: [
        'Ranger **pâtes, riz, sucre et croquettes** dans des contenants hermétiques.',
        'Faire la **vaisselle** le soir et sécher l’évier.',
        'Jeter les **déchets** chaque jour dans un sac fermé.',
        'Prévenir les **voisins** de palier s’ils voient aussi des cafards.',
        'Envoyer une **photo** d’un cafard ou d’une capsule pour le devis.',
      ],
      eviter: [
        'Utiliser des **bombes** ou des **fumigènes**.',
        'Nettoyer les plinthes à grande eau **la veille** de l’intervention.',
        'Garder des **cartons** de déménagement pleins dans un coin.',
        'Déplacer un **micro-ondes** ou un grille-pain infesté dans une autre pièce.',
        'Espérer que **le froid** les élimine : les immeubles sont chauffés.',
      ],
      note: 'Pour comprendre d’où viennent les cafards d’un appartement : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Fresnes, le prix d’un traitement des cafards dépend du nombre de pièces touchées, de l’espèce, du type de logement et du niveau d’infestation. Il vous est indiqué sur photo ou par téléphone avant notre venue.',
    garantie: {
      titre: 'Cafards de retour à Fresnes : comment joue notre garantie',
      paras: [
        'Si des blattes reviennent, nous cherchons d’abord la cause. Dans une commune aussi dense que Fresnes, nous vérifions en premier si un logement voisin n’a pas été traité ou si une gaine commune sert de passage ; viennent ensuite les œufs éclos après notre visite, la nourriture laissée accessible ou une bombe utilisée sur le gel.',
        'Pour toute réapparition dans les pièces traitées au cours des **douze mois** suivants, nous reprenons la route de Fresnes, faisons le constat et traitons à nouveau. Lorsque l’origine est dans un logement voisin ou dans les parties communes, ce constat écrit sert à réclamer un traitement global au **bailleur** ou au **syndic**.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et bailleurs de Fresnes : la lutte contre les cafards',
      intro: 'Un restaurant, une boulangerie ou un traiteur fresnois doit pouvoir montrer qu’il maîtrise les nuisibles : c’est une exigence du droit européen de l’hygiène alimentaire. Nous construisons ce dispositif avec vous.',
      items: [
        { t: 'Restauration', x: 'Cuisines, plonges, chambres froides : traitement hors service, plan de lutte, registre et attestation pour les contrôles.' },
        { t: 'Commerces alimentaires', x: 'Place Charcot, centre-ville, Cerisaie : inspection des réserves et des livraisons, gel dans les zones chaudes, suivi adapté.' },
        { t: 'Parcs d’activités', x: 'Médicis et la Cerisaie : contrôle des zones de réception, des locaux sociaux et des espaces repas, avec visites régulières.' },
        { t: 'Bailleurs et syndics', x: 'Traitement par escalier ou par immeuble, caves et locaux à ordures compris, avec un compte rendu par logement.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter que les cafards reviennent à Fresnes',
      items: [
        { t: 'Supprimer l’eau', x: 'Réparez les fuites sous l’évier, séchez le bac de douche le soir et faites couler l’eau dans les siphons peu utilisés.' },
        { t: 'Protéger la nourriture', x: 'Contenants fermés, gamelles rangées la nuit, miettes ramassées autour des plaques et sous les appareils.' },
        { t: 'Fermer les accès', x: 'Mastic autour des tuyaux, coffrages refermés : dans un immeuble, c’est la principale route des blattes entre voisins.' },
        { t: 'Éviter les cartons', x: 'Ils gardent chaleur et humidité, et les capsules d’œufs s’y fixent. Débarrassez-vous-en sans attendre.' },
        { t: 'Surveiller', x: 'Une plaque engluée derrière le réfrigérateur et une sous l’évier signalent tout de suite un éventuel retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Fresnes (94260) : notre société de désinsectisation intervient rapidement',
      paras: [
        'Cafards visibles en pleine journée, restaurant avant un contrôle sanitaire, logement avec un nourrisson : ces **urgences** passent en tête de notre planning, tous les jours.',
        'Un message WhatsApp avec une photo, ou un appel au **07 68 07 72 19**, et vous avez un prix et un horaire. Notre **exterminateur de cafards** part de Saint-Maurice avec son matériel complet (gel, pulvérisateur, vapeur) pour traiter dès sa première venue.',
      ],
    },
    mairieNote: 'À Fresnes, quand les blattes occupent les caves, les gaines ou le local à ordures d’un immeuble, le premier interlocuteur est le **bailleur** ou le **syndic**, à prévenir par écrit. S’il ne fait rien et que l’hygiène de l’immeuble se dégrade, la mairie, qui veille au respect des règles sanitaires sur son territoire, peut être sollicitée.',
  },
}
export default fiche
