// Mites à Mantes-la-Ville (25/12/2026). Angle : la vanne du moulin. Douze moulins tournaient sur la Vaucouleurs : une roue s’arrête quand on ferme l’eau, une infestation quand on coupe ce qui la nourrit.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/mantes-la-ville.txt, infos.py et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78362', 'Mantes-la-Ville')
const INSEE = { label: 'Insee, dossier complet, Mantes-la-Ville (78362) : logements par type et ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78362' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un moulin s’arrête quand on ferme la vanne, pas quand on retient la roue à la main. À Mantes-la-Ville, où douze moulins se succédaient sur la Vaucouleurs, nous abordons les mites de la même façon : écraser des papillons ne change rien, il faut couper ce qui les alimente. Une photo, un devis gratuit, et nous cherchons la vanne avec vous.',
  societe: {
    titre: 'Société de désinsectisation à Mantes-la-Ville (78711) : fermer la vanne des mites',
    paras: [
      'D’après Wikipédia, **douze moulins** étaient établis sur la **Vaucouleurs**, et vignerons, agriculteurs et meuniers de la commune alimentaient leurs voisins, mais aussi Paris. Retenez-en une image : la roue, c’est le ballet de papillons que vous voyez ; l’eau, c’est la réserve qui fait naître les suivants. Pour la **mite alimentaire**, l’eau s’appelle semoule, farine, noix ou croquettes. Pour la **mite des vêtements**, elle s’appelle laine, plume, feutre ou fourrure.',
      'Notre **société de désinsectisation** commence donc par la question que posait tout meunier devant une roue qui tourne sans raison : par où l’eau arrive-t-elle ? Tapette et bombe s’attaquent au mouvement. Le tri, la recherche du foyer puis le traitement des fentes s’attaquent à l’arrivée. C’est moins spectaculaire, et c’est ce qui met fin à l’affaire.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, dans le Val-de-Marne, et rejoignent la ville par l’A13, tous les jours de la semaine, soirée et week-end au même tarif. Si vos trous ou vos piqûres ont une autre cause, une page locale existe déjà pour les [punaises de lit à Mantes-la-Ville](/punaises-de-lit/mantes-la-ville), et un sac de grains éventré avec des crottes autour relève plutôt de la [dératisation à Mantes-la-Ville](/deratisation/mantes-la-ville).',
    ],
  },
  chiffres: [
    { valeur: '3 873', texte: 'maisons à Mantes-la-Ville en 2023, soit 41,7 % des logements : garage, cellier et combles sont des vannes possibles, à contrôler une par une.', source: INSEE },
    { valeur: '46,2 %', texte: 'des ménages mantevillois occupent leur logement depuis dix ans ou plus : le temps, pour un tapis ou un carton de laine, de se faire oublier.', source: INSEE },
    { valeur: '50 jours', texte: 'environ, pour un tour de roue ordinaire de la mite alimentaire, de l’œuf au papillon ; le cycle peut aller de 30 à 300 jours.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'pour chaque femelle de mite des vêtements, déposés là où ses larves trouveront à manger.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Mantes-la-Ville : l’arrivée d’eau change selon le quartier',
    intro: 'Cités des années 1950, immeubles des années 1960, pavillons du **Domaine de la Vallée**, maisons du **Village** : la ville s’est construite par vagues, et chaque vague a laissé ses propres rangements. Voici où nous irions chercher la vanne, secteur par secteur.',
    zones: [
      {
        nom: 'La Vaucouleurs et ses maisons riveraines',
        texte: 'La rivière descend vers la **Seine** entre un parc et des jardins. Dans une maison proche de l’eau, le garage et l’abri abritent parfois un sac de **graines pour oiseaux** ou les **croquettes** du chien, deux denrées que l’université du Kentucky range parmi les aliments de la mite de cuisine. On trie alors l’étagère de l’entrée, on s’étonne de revoir des papillons, et la réserve du garage continue d’alimenter la roue. Nous commençons la visite par cette porte-là.',
        photo: photoVille('mantes-la-ville', 'vaucouleurs.jpg', 'Un pont de pierre à une arche se reflète dans la Vaucouleurs à Mantes-la-Ville', 'La **Vaucouleurs**, qui faisait tourner douze moulins : contre les mites aussi, on arrête la roue en coupant l’arrivée.', 'Jblndl', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Vaucouleurs_(rivi%C3%A8re),_Mantes,_Yvelines,_France.jpg'),
      },
      {
        nom: 'Mantes-Station et les petits logements',
        texte: 'Autour de la gare, studios, petites résidences et commerces se partagent les rues. Quand cuisine et chambre tiennent dans la même pièce, les deux mites peuvent vivre à trois pas l’une de l’autre, et l’on accuse vite la mauvaise. Le tri est court, mais il doit être complet : le tiroir à thé, le dessus du placard, la valise sous le lit. À la remise des clés, regardez aussi les trous d’étagère : une larve laissée par l’occupant précédent peut s’y être tissé un cocon.',
        photo: photoVille('mantes-la-ville', 'gare.jpg', 'Le bâtiment clair de la gare de Mantes-Station, avec son nom en façade', 'La **gare de Mantes-Station** : dans un studio, si provisions et lainages se touchent, les deux mites se confondent vite.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Mantes-Station_01.jpg'),
      },
      {
        nom: 'La route de Quarante Sous et les lotissements',
        texte: 'La carte ancienne montre une charrette au tournant d’une route bordée de quelques maisons. Des pavillons ont depuis remplacé les champs, avec des **combles**, une penderie par chambre et parfois une malle qui a suivi plusieurs déménagements. Un manteau de laine confié au grenier sans avoir été nettoyé, un **nid d’oiseau** abandonné sous les tuiles : voilà deux réserves de plumes et de fibres qui peuvent nourrir la mite des vêtements pendant que l’on inspecte, en bas, une armoire irréprochable.',
        photo: photoVille('mantes-la-ville', 'quarante-sous.jpg', 'Carte postale ancienne : une automobile et une charrette au tournant de la route de Quarante Sous', 'La **route de Quarante Sous** sur une carte ancienne : dans les pavillons d’aujourd’hui, la malle du grenier mérite un contrôle.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Ville_-_Tournant_de_la_route_de_Quarante_Sous.jpg'),
      },
      {
        nom: 'Merisiers, Brouets et Plaisances, vus d’en haut',
        texte: 'Ces quartiers sont sortis de terre dans les **années 1960**. En immeuble, l’arrivée peut se trouver chez vous ou de l’autre côté du palier : la mite alimentaire vole et profite d’une porte ouverte ou d’une gaine. Nous procédons dans l’ordre, votre cuisine d’abord, le voisinage ensuite. Si vos bocaux sont fermés, vos fentes propres et que des papillons entrent encore, le gardien ou le bailleur a besoin d’un constat écrit pour organiser un traitement plus large.',
        photo: photoVille('mantes-la-ville', 'vue-aerienne.jpg', 'Vue aérienne du Mantois : la ville, la Seine et les champs autour', 'Le **Mantois vu du ciel** : d’un immeuble à l’autre, une mite alimentaire ne connaît ni palier ni limite de commune.', 'Pymouss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_-_vue_a%C3%A9rienne_20180504.jpg'),
      },
      {
        nom: 'Le Village et la place du marché',
        texte: 'Commerces, mairie et place du marché composent le centre. Des noix en vrac, une farine à gros grain, un sachet de lentilles : rien n’interdit de les acheter, mais un paquet peut être **contaminé avant l’achat**, et l’œuf ne se voit pas à l’étal. La bonne vanne se ferme à la maison, avec un bocal dont le joint tient. Du côté des maisons anciennes, une cave où l’on aurait descendu un vieux tapis mérite la même attention que la cuisine.',
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Mantes-la-Ville avant de toucher à quoi que ce soit',
    intro: 'Deux roues tournent rarement avec la même eau. Avant de vider un meuble, comparez ce que vous avez vu avec ces quatre images : l’espèce indique directement quelle réserve chercher.',
    items: [
      {
        nom: 'Ailes de deux teintes : la mite du garde-manger',
        texte: 'La **pyrale des fruits secs** se pose ailes repliées : gris clair du côté de la tête, **cuivre** du côté de la pointe. Ce papillon ne grignote pas votre farine, il y laisse sa descendance, **100 à 300 œufs** par femelle. Le voir plusieurs soirs au-dessus de l’évier laisse penser qu’un aliment sec, tout près, a déjà nourri une génération.',
        photo: { ...PH_PYRALE, legende: 'La **mite du garde-manger** posée : base claire, bout cuivré. Elle annonce une réserve infestée, pas une cuisine sale.' },
      },
      {
        nom: 'Un papillon mort au fond du tiroir',
        texte: 'Sec, terni, coincé dans une rainure, il a encore des choses à dire. Si l’aile garde ses **deux zones de couleur**, vous savez déjà que la source est du côté des provisions, et qu’elle est sans doute proche. Cherchez alors autour : grains collés entre eux, voile de **soie** sous un couvercle, petite chenille **blanc sale ou rosée** de 12 à 14 mm qui quitte le paquet pour grimper.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : son aile bicolore reste lisible et permet encore d’orienter le tri.' },
      },
      {
        nom: 'Un reflet d’or qui file dans les plis',
        texte: 'La **mite des vêtements** mesure **7 à 10 mm**, sa teinte est unie et dorée, et la lumière la fait fuir. Vous ne la trouverez pas autour du plafonnier : elle court dans l’ombre d’un ourlet. L’adulte ne mange rien. Ce sont ses larves, **blanc crème**, qui vivent aux dépens de la laine, de la soie, du feutre, du cuir et des plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée d’un bout à l’autre : quand elle s’échappe d’un manteau, la larve n’est pas loin.' },
      },
      {
        nom: 'La trame rongée d’un lainage',
        texte: 'Le tissu s’amincit avant de céder. Autour des trous, regardez les **grains minuscules** qui ont pris la couleur du vêtement, puis les **tubes** et les plaques de soie. Les larves préfèrent le col, le revers, la couture, là où la peau a laissé un peu de sueur. Des enveloppes velues et aucune soie orientent en revanche vers l’anthrène, un petit coléoptère.',
        photo: { ...PH_DEGATS, legende: 'De la **laine attaquée** : trame dénudée et crottes minuscules, la signature d’une larve et non d’un papillon.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi la roue des mites continue de tourner dans un logement mantevillois',
    paras: [
      'Première raison : **on retient la roue au lieu de fermer l’eau**. Chaque soir, un papillon écrasé donne l’impression d’avancer. Or l’université du Kentucky le dit sans détour, tuer les adultes ne règle rien, il faut trouver et détruire l’aliment infesté. Dans une cuisine tiède, le cycle peut ne prendre que **25 jours**. Un paquet manqué relance donc la série en moins d’un mois.',
      'Deuxième raison : **il existe un second bief**. Imaginez un moulin alimenté par deux canaux : en fermer un ne suffit pas. Le placard est assaini, mais il reste un bouquet d’épis séchés sur le buffet, un reste de croquettes au garage, un sachet de graines dans l’abri. Côté textiles, la penderie est lavée, mais un chapeau de feutre dort dans une boîte et le dessous du tapis n’a pas vu l’aspirateur. Une ville où 41,7 % des logements sont des maisons offre quantité de ces dérivations.',
      'Troisième raison, plus locale : **la musique**. Mantes-la-Ville est connue pour la fabrication d’instruments à vent, et son harmonie est née en 1885. Si vous gardez une clarinette ou un saxophone à la maison, pensez à l’étui : une garniture de **feutre** ou de laine, un couvercle fermé, l’obscurité, voilà ce que recherchent les larves de la mite des vêtements. Un étui ouvert et aspiré de temps à autre ne les intéresse guère, un étui oublié sous un lit, si.',
      'Dernière raison : **la chaleur ne laisse pas de saison morte**. Le papillon de la mite alimentaire n’apparaît que si l’air atteint environ **20 °C** (Wikipédia), ce qu’un appartement chauffé offre en plein mois de janvier. Et les larves de la mite des vêtements se portent au mieux vers **28 °C**, température que l’on approche derrière un radiateur. Attendre l’hiver pour voir la roue s’arrêter seule est donc un mauvais calcul.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Mantes-la-Ville (78711) : quatre manœuvres dans l’ordre',
    etapes: [
      { t: 'Regarder la roue', x: 'Une photo du papillon, du ver ou du trou nous suffit pour nommer l’insecte et fixer le tarif avec vous : **dès 120 € TTC** pour une cuisine ou une penderie. Un pavillon entier, une réserve ou un atelier donnent lieu à un devis, gratuit lui aussi ([détail des tarifs mites](/tarifs/mites)).' },
      { t: 'Remonter jusqu’à la vanne', x: 'Le technicien ouvre avec vous les paquets, démonte ce qui peut l’être, éclaire les rainures, l’angle du plafond, le dos des meubles. S’il s’agit de textiles, il soulève les tapis, retourne les coussins, demande à voir la cave ou les combles. Tant que l’arrivée n’est pas située, aucun produit ne sort de la mallette.' },
      { t: 'Couper, puis vider le bief', x: 'L’aliment perdu part dans un sac fermé, le lainage atteint est isolé. Vient ensuite le traitement anti-mites des lieux : **aspiration** des fentes et des cocons, **vapeur sèche** sur ce qui la supporte, **froid** pour les étoffes fragiles, **insecticide ciblé** dans les rainures quand les larves se sont dispersées. Denrées, habits et literie n’en reçoivent jamais.' },
      { t: 'Vérifier que rien ne repart', x: 'Un **piège à phéromones** laissé sur place attire les mâles qui voleraient encore : il renseigne, il ne soigne pas. Vous gardez une attestation pour un bailleur ou un syndic, les consignes de rangement, et une **garantie d’un an** avec retour du technicien si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Mantes-la-Ville (78711) : cinq situations imaginées, cinq vannes',
    cas: [
      { t: 'Le placard propre et le sac du garage', x: 'Imaginons un pavillon : les étagères sont lavées, les bocaux alignés, et des papillons reviennent chaque soir. La réserve à croquettes, pincée d’un simple élastique, se trouve derrière la porte du garage. On la supprime, on aspire les fentes des deux pièces, et la cuisine cesse d’être alimentée.' },
      { t: 'La clarinette de l’harmonie', x: 'Situation type d’un musicien : l’instrument est intact, mais la garniture de l’étui se dégarnit et montre des fils de soie. L’étui est isolé, aspiré, puis traité selon sa matière. Le technicien contrôle aussi le placard où il était rangé, car la larve a pu s’attaquer à un pull voisin.' },
      { t: 'La cuisine reprise près de la gare', x: 'Le nouvel occupant n’a encore rien rangé et trois papillons tournent. Les cocons datent sans doute du locataire précédent. Une photo adressée au propriétaire le jour de la découverte, un traitement des meubles vides, et les provisions s’installent ensuite dans un endroit assaini.' },
      { t: 'La malle descendue des combles', x: 'On l’ouvre pour chercher une couverture, il en sort un petit papillon doré. Ici, le contenu se trie sur un drap clair : ce qui se lave part à chaud, ce qui est délicat passe au froid, ce qui tombe en poussière est jeté. Les combles sont inspectés pour écarter la piste d’un nid.' },
      { t: 'Les noix rapportées en quantité', x: 'Un cageot de noix partagé entre voisins, stocké dans un cellier tempéré. Des larves rosées montent au mur quelques semaines plus tard. Le cageot est éliminé, l’angle du plafond aspiré, les fentes traitées. Les noix suivantes attendent dans une boîte hermétique, en petite quantité.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Mantes-la-Ville : qui règle, et comment l’écrire',
    paras: [
      'Le partage suit l’origine de l’arrivée. Un paquet rapporté des courses ou un pull rangé sans lavage relèvent de l’usage du logement : l’**occupant** prend alors le traitement en charge. Le propriétaire n’a pas à répondre de ce qui se trouve dans vos placards.',
      'Tout change quand l’infestation précède votre arrivée. L’**article 6 de la loi du 6 juillet 1989** impose au bailleur un logement décent, exempt d’espèces nuisibles et parasites. Écrivez-lui dès la première semaine, avec des photos des cocons ou des papillons dans les meubles vides : la date de l’envoi compte autant que l’image.',
      'Dans les résidences, un local commun ou une toiture où nichent des oiseaux concernent le **syndic** ou le bailleur social. Quand les parties communes sont désinsectisées, la dépense fait partie des charges récupérables auprès des locataires. Le détail de chaque configuration est expliqué dans notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Mantes-la-Ville ?', a: 'Comptez **à partir de 120 € TTC** pour une pièce, cuisine ou penderie. Au-delà, le devis dépend du nombre de pièces et de ce qu’il faut protéger ; il ne coûte rien et ne vous engage pas ([grille des prix](/tarifs/mites)).' },
    { q: 'Je vois un seul papillon dans ma cuisine : faut-il déjà s’inquiéter ?', a: 'Il faut chercher, pas s’affoler. Un papillon isolé peut être entré par la fenêtre ou annoncer une réserve infestée. Ouvrez farines, semoules, fruits secs et croquettes le soir où vous le voyez : plus vous croiserez d’insectes, plus l’infestation sera ancienne.' },
    { q: 'Ma maison borde la Vaucouleurs : l’humidité favorise-t-elle les mites ?', a: 'Rien ne permet de l’affirmer pour votre rue. Ce qui compte, c’est la nourriture disponible : des graines dans l’abri de jardin, un tapis de laine au sous-sol. Concentrez votre recherche sur ces réserves plutôt que sur la rivière.' },
    { q: 'L’étui de mon instrument peut-il vraiment nourrir des larves ?', a: 'Oui, s’il est garni de **feutre** ou de laine, car la mite des vêtements consomme ces matières. Ouvrez-le, passez l’embout fin de l’aspirateur dans les angles et regardez s’il y a de la soie. Si la garniture s’effrite, envoyez-nous une photo avant de vous en servir.' },
    { q: 'J’habite aux Merisiers et mes voisins ont aussi des papillons : qui prévenir ?', a: 'Votre bailleur ou votre gardien, par écrit, en citant les logements concernés avec l’accord des voisins. Deux cuisines assainies en même temps évitent que l’une réalimente l’autre. Nous pouvons intervenir dans plusieurs appartements d’une même cage.' },
    { q: 'Au Domaine de la Vallée, mon garage communique avec la cuisine : est-ce un problème ?', a: 'Ce n’est un problème que si une réserve y est ouverte. Un sac de graines ou de croquettes se transvase dans un seau à couvercle étanche. Pensez aussi à l’étagère du garage : les larves la quittent pour se loger dans les trous de fixation.' },
    { q: 'Comment stocker les achats en vrac de la place du marché ?', a: 'En petites quantités, dans du verre ou une boîte rigide à joint, avec la date d’achat. Un petit sac de graines dont vous doutez peut passer **quatre jours à −18 °C**, durée indiquée par l’université du Kentucky.' },
    { q: 'Que faire d’une composition en épis et fleurs séchées ?', a: 'La secouer au-dessus d’une feuille blanche. Poudre, fils ou petits vers : elle part dans un sac fermé, hors du logement. Ces décorations nourrissent la mite alimentaire aussi bien qu’un paquet de céréales, et l’on y pense en dernier.' },
    { q: 'Les larves qui montent au mur vont-elles pondre ?', a: 'Non, une larve ne pond pas. Repue, elle abandonne la nourriture et cherche un angle, en général près du plafond, pour filer son cocon. Aspirez-la, puis baissez les yeux : le paquet d’où elle sort est resté en bas.' },
    { q: 'Mon pull en acrylique est troué : est-ce une mite ?', a: 'Peu probable, sauf fil mélangé. Les larves ont besoin de matières d’origine animale : laine, soie, fourrure, plumes, cuir. Un frottement, une ceinture ou le tambour du lave-linge expliquent mieux un trou dans du synthétique.' },
    { q: 'Combien de temps laisser un lainage au congélateur ?', a: 'Au minimum **deux semaines entre −18 et −20 °C**, dans un sac bien fermé, d’après English Heritage. Retirez l’air du sac, notez le jour d’entrée et attendez qu’il soit revenu à la température de la pièce pour l’ouvrir.' },
    { q: 'Puis-je me débarrasser des mites en vidant seulement l’armoire ?', a: 'C’est un bon début, rarement la fin. Les larves se cachent aussi sous les tapis, derrière les plinthes, dans un fauteuil. Lavez ce qui peut l’être, isolez le reste, puis faites contrôler les fentes si un papillon doré se montre encore.' },
    { q: 'Une planche de cèdre protège-t-elle une penderie ?', a: 'Rarement, selon l’université du Kentucky. Le propre et le fermé protègent mieux qu’un parfum : un vêtement lavé, sec, rangé dans une housse étanche n’intéresse pas une femelle qui cherche où pondre.' },
    { q: 'J’ai retrouvé des boules blanches dans la malle de mes parents : que valent-elles ?', a: 'Laissez-les de côté. Le **paradichlorobenzène** des anciennes boules n’est plus admis comme biocide dans l’Union européenne depuis 2008. Sortez-les de la malle, ne les remettez pas en service et faites contrôler les lainages : la présence de boules ne prouve pas l’absence de larves.' },
    { q: 'Les mites piquent-elles ou transmettent-elles des maladies ?', a: 'Elles ne piquent pas, et on ne leur connaît pas de maladie transmise à l’homme. Des réactions allergiques sont possibles avec la mite des vêtements. En cas de symptôme, un médecin ou un pharmacien vous répondra mieux que nous.' },
    { q: 'Faut-il quitter la maison pendant le traitement ?', a: 'Pas pour une aspiration ou une vapeur sèche. Si un insecticide est appliqué dans les fentes, le technicien vous indique la pièce à laisser libre et le délai avant d’y revenir. Signalez-lui un bébé, un aquarium ou une allergie dès l’appel.' },
    { q: 'Trois semaines après le traitement anti-mites, un papillon est sorti : que faire ?', a: 'Notez la date et regardez le piège. Un insecte isolé peut sortir d’un cocon ancien. Si plusieurs suivent, ou si vous voyez une larve, appelez : une vanne nous a échappé, et la garantie d’un an sert exactement à cela.' },
    { q: 'Intervenez-vous dans un commerce ou un atelier de Mantes-la-Ville ?', a: 'Oui, sur devis, tôt le matin, le soir ou le week-end. Nous distinguons la réserve de denrées, l’atelier et le stock textile, puis nous vous remettons une attestation. Notre page [professionnels](/professionnels) présente ces interventions.' },
    { q: 'Vous déplacez-vous aussi dans les communes voisines ?', a: 'Oui : nous traitons les [mites à Mantes-la-Jolie](/mites/mantes-la-jolie), de l’autre côté de la voie ferrée, et les [mites à Limay](/mites/limay). Pour le reste de l’Île-de-France, tout est sur la page [traitement contre les mites](/services/mites).' },
    { q: 'Que préparer avant d’appeler un technicien ?', a: 'Une photo nette de l’insecte ou du dégât, la pièce concernée, et la liste de ce que vous avez déjà jeté. Avec cela, le **07 68 07 72 19** ou WhatsApp suffisent pour un premier avis et un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Mantes-la-Ville', 'Vaucouleurs, moulins, quartiers, construction, instruments à vent'),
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
      titre: 'Se débarrasser des mites à Mantes-la-Ville (78711) : sept repères de meunier',
      points: [
        '**La roue** : le papillon, visible, que l’on écrase pour rien.',
        '**L’eau** : un aliment sec ou une fibre animale, que l’on trouve et que l’on retire.',
        '**Deux moulins distincts** : la cuisine pour l’un, la laine pour l’autre.',
        '**Le tarif** : dès 120 € TTC une pièce, devis gratuit au-delà ([voir les prix](/tarifs/mites)).',
        '**Les outils** : aspiration, vapeur sèche, froid, insecticide dans les fentes.',
        '**Le contrôle** : un piège à phéromones pour savoir si des mâles volent encore.',
        '**En urgence** : sept jours sur sept, sans supplément le soir ni le dimanche, et un an de garantie.',
      ],
    },
    barometre: 'Chaque durée et chaque nombre d’œufs cités ici renvoient à un organisme ou à une encyclopédie listés en fin de page. Pour comprendre d’où vient l’eau de votre moulin, lisez [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) ou [l’origine des mites de vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Pas d’image sous la main ? L’outil [identifier un nuisible](/identifier-nuisible) vous montre les insectes de la maison côte à côte, et nos [sept différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) lèvent le dernier doute.',
    methodes: {
      titre: 'Élimination des mites à Mantes-la-Ville : à chaque réserve sa manœuvre',
      intro: 'Fermer une vanne de bois et une vanne de fer ne demande pas le même geste. Une étagère vissée, un étui garni ou un tapis noué main non plus. Voici ce que chaque outil sait faire, et où il s’arrête.',
      items: [
        { t: 'Aspirer', x: 'Le premier outil sorti et le dernier rangé. Il enlève œufs, larves et cocons des rainures, des angles et des franges, à condition de fermer le sac et de l’évacuer dès la fin.' },
        { t: 'Passer la vapeur sèche', x: 'Une chaleur forte et peu d’eau, sur une étagère, un joint ou une moquette qui l’acceptent. Son effet s’arrête avec la buse : elle nettoie le lieu, elle ne le garde pas.' },
        { t: 'Mettre au froid', x: 'La voie douce pour une soie, un feutre ou une fourrure. Le sac doit être étanche et la patience réelle : deux semaines au moins pour un textile.' },
        { t: 'Traiter les fentes', x: 'Un insecticide professionnel déposé par un technicien Certibiocide derrière une plinthe ou dans une rainure, là où aucun embout ne passe. Le placard est vidé avant, et rouvert après le délai annoncé.' },
        { t: 'Poser des pièges', x: 'Ils n’attrapent que les mâles d’une espèce donnée. C’est notre jauge : elle monte si une arrivée est restée ouverte, elle baisse quand la réserve est tarie.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation à Mantes-la-Ville',
      items: [
        { t: 'Nous cherchons avant de traiter', x: 'La visite vise d’abord la réserve. Un traitement posé sans elle ne ferait que ralentir la roue.' },
        { t: 'Vous connaissez le tarif avant la route', x: 'Il est annoncé sur photo, dès 120 € TTC, et reste identique un samedi soir.' },
        { t: 'Nous regardons la maison entière', x: 'Garage, abri, combles, cave : dans une ville où quatre logements sur dix sont des maisons, la cuisine n’est qu’un point de départ.' },
        { t: 'Nous respectons les matières', x: 'Le feutre d’un étui, la laine d’un tapis et le bois d’une étagère reçoivent chacun la méthode qui leur convient.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans marquage est possible sur demande, pour un appartement comme pour une boutique.' },
        { t: 'Nous laissons une trace écrite', x: 'Attestation pour le bailleur, le syndic ou un contrôle d’hygiène, et garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Mantes-la-Ville : couper ce qui peut l’être',
      faire: [
        'Photographier l’insecte, la soie ou le trou **avant** le ménage.',
        'Ouvrir chaque **aliment sec** au-dessus d’une assiette blanche.',
        'Sortir les paquets atteints dans un **sac noué**, jusqu’au conteneur extérieur.',
        'Glisser les lainages suspects dans des **sacs étanches** séparés.',
        'Faire la liste des **réserves annexes** : garage, abri, grenier, étui, cave.',
      ],
      eviter: [
        'Pulvériser un **aérosol** au-dessus de la vaisselle ou des provisions.',
        'Donner des croquettes ou des vêtements **douteux** à un proche.',
        'Monter au grenier le tapis que l’on ne veut plus voir en bas.',
        'Lessiver le mur et laisser la **réserve ouverte** à ses pieds.',
        'Regarnir l’étagère avant que ses **trous** aient été aspirés.',
      ],
      note: 'De petites larves velues qui ne filent pas de soie ? Ce ne sont pas des mites. Notre article sur les [anthrènes](/blog/anthrenes-origine-traitement) vous aidera à trancher.',
    },
    tarifsIntro: 'À Mantes-la-Ville, un traitement contre les mites se chiffre d’après trois éléments : quelle espèce, combien de pièces, combien de réserves à contrôler. Une photo et deux ou trois questions suffisent pour vous répondre.',
    garantie: {
      titre: 'Un an de garantie sur votre traitement à Mantes-la-Ville',
      paras: [
        'Quand le meunier ferme la vanne, la roue fait encore quelques tours. De la même façon, des papillons déjà formés dans leurs cocons peuvent apparaître après notre passage, puis se raréfier. Ce sont les derniers, pas les premiers d’une nouvelle série.',
        'Si leur nombre remonte ou si des larves se montrent, un simple appel suffit. Pendant **douze mois**, le technicien revient chercher l’arrivée restée ouverte et reprend le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Commerces et ateliers de Mantes-la-Ville : protéger le stock des mites',
      intro: 'Commerces du Village, activités desservies par l’A13, ateliers : un stock de grain ou de feutre est une grande réserve d’eau. Nous intervenons sur devis, avec un constat écrit pour vos dossiers.',
      items: [
        { t: 'Boulangeries et restaurants', x: 'Sacs de farine, chapelure, fruits secs : inspection de la réserve, tri avec l’équipe, fentes traitées loin des denrées. L’hygiène alimentaire est encadrée par le règlement (CE) n° 852/2004.' },
        { t: 'Épiceries et primeurs', x: 'Un lot touché s’isole avant de contaminer le rayon. Nous vérifions bacs, dessous de gondole et arrière-boutique, puis nous posons des pièges de suivi.' },
        { t: 'Musique, spectacle, costumes', x: 'Feutres, étuis, tentures et costumes de scène : contrôle pièce par pièce, froid pour les matières délicates, traitement des placards vides.' },
        { t: 'Bailleurs et syndics', x: 'Un logement remis en location, une cage d’escalier entière : nous coordonnons les passages et rédigeons une attestation par appartement.' },
      ],
    },
    prevention: {
      titre: 'Garder la vanne fermée : cinq réflexes contre les mites à Mantes-la-Ville',
      items: [
        { t: 'Acheter pour quelques semaines', x: 'Une petite provision que l’on finit ne laisse pas à une génération le temps d’aboutir.' },
        { t: 'Transvaser sans attendre', x: 'Du sachet au bocal, le soir des courses, croquettes et graines comprises.' },
        { t: 'Laver, sécher, puis enfermer', x: 'Un lainage propre dans une housse close ne nourrit personne pendant l’été.' },
        { t: 'Ouvrir ce qui reste clos', x: 'Malle, étui, carton de chapeaux : un peu de lumière et un coup d’aspirateur à chaque changement de saison.' },
        { t: 'Regarder sous le toit', x: 'Un nid abandonné se retire une fois les oiseaux partis, avant que ses plumes n’attirent des larves.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Mantes-la-Ville (78711) : appelez sept jours sur sept',
      paras: [
        'Des vers dans le lait en poudre, un stock de farine compromis, un costume de scène attaqué avant un concert : certaines situations sont une **urgence** et méritent mieux qu’un rendez-vous lointain. Nous prenons les appels en soirée, le week-end et les jours fériés, au même tarif.',
        'Composez le **07 68 07 72 19** ou envoyez une image sur WhatsApp. Un **exterminateur** formé vous dit quoi isoler dans l’immédiat, donne un prix et organise le trajet depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie** de Mantes-la-Ville n’a pas à traiter les mites d’un logement privé. Voyez d’abord votre **bailleur**, votre **syndic** ou, si vous êtes propriétaire, un professionnel. Le service d’hygiène reste utile face à un logement insalubre ou à un local abandonné qui touche tout un immeuble.',
  },
}

export default fiche
