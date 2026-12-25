// Mites à Chaville (25/12/2026). Angle : les marches. Dans une ville en cuvette, faite de pentes et d’escaliers, l’infestation monte par degrés, du papillon isolé à l’immeuble entier : à chaque marche son signe, son geste, son traitement.
// Pas de dossier dératisation : faits repris des pages déjà en ligne (lib/refonte-punaises.ts, refonte-guepes.ts, refonte-frelons.ts, refonte-diogene.ts ; Insee et Wikipédia) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92022', 'Chaville')
const INSEE = { label: 'Insee, dossier complet, Chaville (92022) : types et tailles de logements, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92022' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Première marche : un papillon isolé. Cinquième marche : plusieurs logements touchés. Entre les deux, une infestation de mites grimpe sans bruit, comme un escalier de Chaville. Dites-nous ce que vous voyez, nous vous dirons à quelle hauteur vous êtes et quel traitement permet de redescendre.',
  societe: {
    titre: 'Mites à Chaville (92370) : une société de désinsectisation pour redescendre l’escalier',
    paras: [
      'Chaville est une **cuvette** : de 63 à 173 mètres d’altitude, deux coteaux face à face, des rues en pente et des jardins en terrasses. Nous lui empruntons une image. Une infestation de mites ne surgit pas d’un coup, elle **monte marche après marche**. Un papillon, puis des larves, puis des cocons, puis une seconde pièce. Savoir où vous en êtes évite deux erreurs : vider toute la maison pour un insecte isolé, ou sourire d’un problème qui dure depuis des mois.',
      'Première distinction à faire, au pied de l’escalier : **quelle mite ?** Celle des denrées se développe dans la farine, les noix ou les croquettes. Celle des vêtements vit de laine, de soie, de fourrure et de plumes. Les marches se ressemblent, les pièces à fouiller non. Notre **société de désinsectisation** tranche sur photo, gratuitement, avant de vous parler de prix.',
      'La ville réunit **20 594 habitants** sur **3,57 km²** (Insee), dont près de la moitié en forêt. Nos techniciens **Certibiocide** y viennent de Saint-Maurice chaque jour, week-end compris, par la RD 910 ou la RN 118. Un insecte qui pique la nuit n’est pas une mite : rendez-vous alors sur la page [punaises de lit à Chaville](/punaises-de-lit/chaville).',
    ],
  },
  chiffres: [
    { valeur: '5,5 pièces', texte: 'en moyenne dans une maison chavilloise, contre 2,7 dans un appartement : une infestation n’a pas le même escalier à gravir.', source: INSEE },
    { valeur: '5 761', texte: 'habitants par km² à Chaville (20 594 personnes pour 3,57 km²), massés entre deux forêts : les logements se touchent dans le fond de la vallée.', source: GEO },
    { valeur: '50 jours', texte: 'environ pour un cycle typique de mite alimentaire, avec des extrêmes de 30 à 300 jours : la marche suivante se franchit en quelques semaines.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'au plus pour la larve blanc crème de la mite des vêtements : petite, et pourtant seule responsable des trous.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Du fond de vallée aux coteaux : les mites à Chaville selon la pente',
    intro: 'Le relief a dessiné la ville : immeubles et commerces en bas, le long de l’ancienne grande route, villas et pavillons sur les versants. À chaque niveau, une première marche différente.',
    zones: [
      {
        nom: 'La place du Marché et le Cœur de ville',
        texte: 'La rénovation achevée en **2015** a doté le centre d’une halle de **350 m²** et de résidences récentes (Wikipédia). Dans un appartement de cette génération, la première marche se situe au placard : un sachet d’amandes ou de lentilles déjà contaminé à l’achat. Le papillon apparaît plus tard, sans lien évident avec le marché du matin. Ouvrez les denrées sèches achetées au cours des dernières semaines, les plus anciennes en premier.',
        photo: photoVille('chaville', 'halle-du-marche.jpg', 'La tour à horloge et au toit d’ardoise de la halle du marché de Chaville', 'La **halle du marché** : une denrée sèche achetée au poids gagne un bocal étanche avant de rejoindre le placard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halle_March%C3%A9_-_Chaville_(FR92)_-_2023-02-18_-_2.jpg'),
      },
      {
        nom: 'La grande avenue, du Bas Chaville au Petit Viroflay',
        texte: 'La **RD 910** traverse la commune d’est en ouest, bordée d’immeubles et de commerces de rez-de-chaussée. Le nombre de studios a presque doublé à Chaville entre 2012 et 2023, de **661** à **1 290** (Insee). Dans une seule pièce, l’escalier est court : le garde-manger touche le portant à manteaux, et l’on peut rencontrer les deux mites à deux mètres d’écart. Nous identifions chaque insecte avant de décider d’un traitement commun ou séparé.',
        photo: photoVille('chaville', 'parc-hotel-de-ville.jpg', 'Une allée et des pelouses du parc de l’hôtel de ville de Chaville', 'Le **parc de l’hôtel de ville**, sur la grande avenue : dans un studio, provisions et lainages partagent la même pièce.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_H%C3%B4tel_Ville_-_Chaville_(FR92)_-_2023-02-18_-_1.jpg'),
      },
      {
        nom: 'Les coteaux et leurs maisons à niveaux',
        texte: 'Côté **Fausses-Reposes**, le versant regarde le sud ; côté **Meudon**, il regarde le nord (Wikipédia). Les maisons y suivent la pente : garage en bas, cuisine au milieu, chambres plus haut, combles au sommet. Les larves ne lisent pas les plans, mais nous, si. Nous partons du niveau où vous avez vu l’insecte, puis nous contrôlons celui du dessus et celui du dessous, là où dorment le sac de croquettes et le tapis roulé.',
        photo: photoVille('chaville', 'square-marcel-houlier.jpg', 'Un escalier à rampe entre des murets de pierre et des haies, dans un square en terrasses de Chaville', 'Un **square en terrasses** : à Chaville, on change de niveau à chaque rue, et une recherche de mites aussi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Marcel_Houlier_-_Chaville_(FR92)_-_2023-08-20_-_1.jpg'),
      },
      {
        nom: 'Les pavillons des lotissements',
        texte: 'La vente des grands domaines a fait naître au XXe siècle des **villas, des meulières et des pavillons des années 1930** ; **808 maisons** datent de l’entre-deux-guerres (Insee, 2023). Sous leurs tuiles, un nid d’oiseau abandonné peut constituer la première marche d’une infestation de mites des vêtements, bien avant que la penderie ne soit touchée. Quand les trous réapparaissent malgré un rangement irréprochable, nous demandons à voir les combles.',
        photo: photoVille('chaville', 'maison-pres-aubry.jpg', 'Un pavillon de Chaville au crépi en relief, volets clos, marquise et portail rouge', 'Un **pavillon chavillois** aux volets clos : une pièce peu ouverte laisse aux larves le temps de monter d’une marche.', 'FR', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maison,_12_rue_des_Pr%C3%A9s_Aubry.jpg'),
      },
      {
        nom: 'Le Doisu, la Mare-Adam et le linge d’autrefois',
        texte: 'En **1900**, un tiers des Chavillois lavaient, séchaient et repassaient le linge de Paris ; le ru de Marivel, aujourd’hui enterré, servait aux blanchisseurs du **Doisu** (Wikipédia). Leur métier rappelle une règle utile contre les larves : une étoffe rangée propre se conserve, une étoffe rangée avec sa sueur attire les ennuis. Dans les maisons du vallon ou près du bois, nous regardons surtout l’ancienne buanderie devenue débarras.',
        photo: photoVille('chaville', 'mare-adam-carte.jpg', 'Carte postale ancienne de lavandières près de l’entrée du bois, à la Mare-Adam, Chaville', 'Des **lavandières à la Mare-Adam**, sur une carte ancienne : laver avant de ranger reste le premier barrage contre les mites.', 'Département des Hauts-de-Seine, données ouvertes', 'Licence Ouverte', 'https://commons.wikimedia.org/wiki/File:Carte_postale_-_Chaville_-_Rue_de_la_Mare-Adam_(Entr%C3%A9e_du_Bois).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Chaville : quatre images, du premier signe aux dégâts',
    intro: 'Nous les avons placées dans l’ordre où l’on monte : l’adulte de cuisine, son cadavre révélateur, l’adulte de penderie, puis le tissu atteint. Arrêtez-vous à celle qui ressemble à ce que vous avez sous les yeux.',
    items: [
      {
        nom: 'Un papillon bicolore près du plan de travail',
        texte: 'Ailes **gris clair** à l’attache, **cuivrées** à l’extrémité : c’est la mite alimentaire, ou pyrale des fruits secs. Un seul individu correspond à la première marche. Il peut être entré avec les courses de la veille, ou venir d’un œuf pondu ici des semaines plus tôt. Un tour des paquets ouverts répond à la question.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : seule, elle signale la première marche ; à plusieurs, une source déjà ancienne.' },
      },
      {
        nom: 'Un insecte sec au fond du tiroir',
        texte: 'Mort depuis longtemps, il témoigne d’un passage. Regardez si le reste suit : grumeaux dans la farine, toile fine contre le carton, chenille **blanc sale ou rosée** de 12 à 14 mm. Si la chenille grimpe au mur, vous êtes à la troisième marche : elle a fini de manger et cherche l’angle du plafond pour son cocon.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : retournez le tiroir et cherchez de la soie avant de conclure.' },
      },
      {
        nom: 'Un éclat doré qui file dans l’ombre',
        texte: 'De **7 à 10 mm**, sans tache, la mite des vêtements ne tourne pas autour des lampes, elle s’en écarte. L’adulte ne se nourrit pas. Ses **40 à 50 œufs** deviennent des larves qui, elles, mangent pendant des semaines ou des mois. Croiser l’adulte, c’est donc entrer dans l’escalier par le milieu.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et pressée : elle préfère un pli de manteau à la lumière.' },
      },
      {
        nom: 'Une étoffe râpée, puis percée',
        texte: 'Les larves rasent la fibre avant de la traverser. Elles laissent des **grains de la couleur du tissu**, des plaques ou des tubes de soie, et choisissent revers, cols et coutures. Plusieurs pièces atteintes sur un même cintre indiquent une marche haute. Des mues velues et aucune soie désignent un autre insecte, l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine grignoté** : comptez les vêtements touchés pour situer l’infestation.' },
      },
    ],
  },
  local: {
    titre: 'Les cinq marches d’une infestation de mites à Chaville',
    paras: [
      '**Première et deuxième marches : un papillon, puis un paquet.** L’adulte que vous apercevez ne mangera rien chez vous, mais une femelle peut pondre **100 à 300 œufs**, éclos en 2 à 14 jours. À ce niveau, tout tient dans un placard. Jeter la denrée tissée, aspirer l’étagère, transvaser le reste : ces gestes vous appartiennent, et ils peuvent suffire lorsque la source est unique et vraiment trouvée.',
      '**Troisième marche : le plafond.** Les larves de cuisine, une fois nourries, quittent l’aliment et montent tisser leur cocon à l’angle du mur. Le tri ne les atteint plus. L’université du Kentucky ajoute un repère précieux : plus on voit d’insectes, plus l’infestation est **ancienne**. Des papillons chaque soir dans une cuisine de la grande avenue ne datent donc pas de la semaine dernière, et un traitement des fentes devient utile.',
      '**Quatrième marche : la pièce d’à côté.** Côté textile, on passe du pull au tapis, de la penderie au fauteuil. **43,1 %** des ménages chavillois habitent la même adresse depuis au moins dix ans (Insee, 2023) : si vous êtes du nombre, une armoire que l’on n’ouvre plus peut servir d’étape. Le cycle de la mite des vêtements dure d’**un mois à deux ans**, de sorte qu’une marche peut être franchie sans que personne ne l’entende grincer.',
      '**Cinquième marche : l’immeuble.** Les appartements forment environ **76 %** du parc. Quand plusieurs foyers voient des papillons de cuisine, chercher chacun de son côté fait perdre du temps. Le syndic ou le bailleur peut demander un contrôle groupé. La forêt, elle, ne figure sur aucune marche : elle abrite d’autres papillons, qui entrent par une fenêtre éclairée et ne vivent ni de riz ni de laine tricotée.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Chaville (92370) : quatre étapes pour redescendre',
    etapes: [
      { t: 'Situer la marche', x: 'Vos photos et vos réponses nous disent l’espèce et l’étendue. Le prix en découle : **dès 120 € TTC** pour une cuisine ou une penderie, devis gratuit pour une maison sur plusieurs niveaux ou un commerce ([le détail des tarifs mites](/tarifs/mites)).' },
      { t: 'Retrouver la première', x: 'Il faut revenir au point de départ, même si l’infestation est montée plus haut. Sachets, gamelles, fleurs séchées, sous-face du tapis, combles : le technicien descend l’escalier à l’envers, de l’insecte visible jusqu’à ce qui l’a nourri.' },
      { t: 'Traiter toutes celles qui sont touchées', x: 'La cuisine reçoit l’**aspiration** et la **vapeur sèche**, jusqu’à l’angle du plafond. Les textiles fragiles prennent le chemin du **froid**. Un **insecticide** peut compléter dans les fentes et derrière les plinthes, sans contact avec une denrée, un habit ou un matelas.' },
      { t: 'Vérifier que rien ne remonte', x: 'Nous posons des **pièges à phéromones**, qui prennent des mâles et rendent la baisse mesurable. Vous disposez d’une **garantie d’un an**, d’un nouveau passage si besoin et d’une attestation pour votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Chaville (92370) : une situation type par marche',
    cas: [
      { t: 'Marche 1 : un papillon dans le studio', x: 'Imaginons un étudiant près de la gare Rive-Droite. Un seul insecte, posé près de l’évier. Une photo suffit à le nommer, et un tour du placard montre des paquets sains. Nous conseillons des boîtes fermées et de l’attention pendant quelques semaines, pas une intervention.' },
      { t: 'Marche 2 : le muesli qui s’agglomère', x: 'Des fils relient les flocons, une larve se tortille au fond. Le paquet part dans un sac noué, ses voisins sont ouverts un à un. Si d’autres sont tissés, le technicien passe l’étagère à l’aspirateur puis à la vapeur, et contrôle les perforations.' },
      { t: 'Marche 3 : des larves au-dessus du réfrigérateur', x: 'La chaleur de l’appareil, un angle sombre, des cocons serrés. Dans ce cas type, le placard est déjà rangé en bocaux et rien ne s’arrête. Le traitement vise les hauteurs, l’arrière de l’électroménager et les joints du meuble, pas le contenu des bocaux.' },
      { t: 'Marche 4 : du dressing au tapis du salon', x: 'Situation imaginée d’une maison du coteau : un manteau percé à l’étage, des tubes de soie sous le tapis en bas. Les deux foyers se traitent au même rendez-vous, sinon l’un repeuple l’autre. Lavage, nettoyage à sec ou froid pour les habits, vapeur sèche pour le tapis s’il la supporte.' },
      { t: 'Marche 5 : trois cuisines dans la même cage', x: 'Chacun a trié, chacun soupçonne l’étage du dessus. Le syndic demande un contrôle. Nous visitons les logements volontaires, situons la source la plus ancienne et proposons un ordre de traitement, avec un compte rendu pour chacun.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire ou propriétaire à Chaville : qui paie le traitement des mites ?',
    paras: [
      'La ville se partage presque à parts égales : **51,0 %** de propriétaires occupants, **47,0 %** de locataires (Insee, 2023). Les premiers décident et règlent seuls. Pour les seconds, la question se pose, et la réponse dépend de la marche où l’infestation a commencé.',
      'Elle a commencé **chez vous**, avec vos courses ou vos lainages ? L’usage laisse la dépense à l’occupant. Elle existait **à la remise des clés** ? Le bailleur est tenu, par la loi du 6 juillet 1989 (article 6), de fournir un logement sans infestation d’espèces nuisibles et parasites ; service-public.fr rappelle aussi qu’un logement décent n’est pas envahi par les nuisibles. Écrivez-lui vite, photos à l’appui.',
      'Elle vient des **parties communes**, d’une cave ou d’une toiture ? Le syndic ou le bailleur de l’immeuble prend la main, et la désinsectisation de ces espaces peut entrer dans les charges récupérables. Pour vous y retrouver, voyez notre article sur [la répartition des frais de nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Un seul papillon dans ma cuisine à Chaville : est-ce déjà une infestation ?', a: 'Pas forcément. Photographiez-le, puis ouvrez les paquets entamés. Sans soie ni larve, surveillez l’angle du plafond pendant quelques semaines. Si d’autres papillons arrivent, la source existe et il faut la chercher.' },
    { q: 'Combien demandez-vous pour traiter les mites à Chaville ?', a: 'Le premier prix est de **120 € TTC** pour une pièce. Une maison de plusieurs niveaux, un appartement complet ou un commerce reçoit un devis gratuit après photos. Consultez les [tarifs de traitement des mites](/tarifs/mites).' },
    { q: 'J’habite au bord de la forêt : les mites viennent-elles des bois ?', a: 'Celles qui vident vos placards, non. Elles se reproduisent dans vos denrées sèches ou vos textiles. Un papillon des bois peut entrer par la fenêtre un soir d’été ; il ne pond ni dans la semoule ni dans un tiroir de pulls. La photo de l’aile règle la question.' },
    { q: 'Ma maison du coteau compte quatre niveaux : faut-il tout traiter ?', a: 'Non, tout regarder. Nous contrôlons chaque niveau où se trouvent des denrées, des tapis ou des lainages, puis nous limitons le traitement aux pièces atteintes et à leurs abords. Le devis précise lesquelles.' },
    { q: 'Je loue un studio près de la gare Rive-Gauche, avec cuisine et penderie dans la même pièce : que faire ?', a: 'Séparez les indices. Autour des denrées, cherchez des fils et des grumeaux. Autour des vêtements, cherchez des trous et des fourreaux. Gardez les lainages en housse close pendant que nous traitons le coin cuisine, ou l’inverse.' },
    { q: 'Les amandes et graines achetées au marché peuvent-elles contenir des œufs ?', a: 'Elles le peuvent, comme un paquet de grande surface, sans que le commerçant y soit pour quelque chose. Regardez-les en les versant dans un bocal à joint. Un petit sachet douteux peut passer quatre jours à **−18 °C**.' },
    { q: 'Des trous à l’étage et des larves au rez-de-chaussée : même insecte ?', a: 'Peut-être pas. Des trous dans la laine évoquent la mite des vêtements ou l’anthrène ; des larves dans la cuisine évoquent la mite alimentaire. Il arrive que deux infestations se croisent dans une même maison. Envoyez-nous une photo de chaque niveau.' },
    { q: 'Comment savoir si l’infestation est ancienne ?', a: 'Au nombre d’insectes et de cachettes. L’université du Kentucky note que plus on en observe, plus le problème date. Des cocons au plafond, des fils dans plusieurs denrées ou plusieurs vêtements percés indiquent que la source a eu le temps de donner une nouvelle génération.' },
    { q: 'Ma villa est chauffée au fioul et la cave est tiède : est-ce un risque pour mes tapis ?', a: 'La chaleur favorise les larves, qui se développent le mieux autour de **28 °C**, et l’obscurité leur convient. Un tapis de laine n’a pas intérêt à dormir près d’une chaudière. Nettoyez-le, emballez-le hermétiquement et vérifiez-le à chaque saison.' },
    { q: 'Faut-il monter sur un escabeau pour nettoyer les cocons du plafond ?', a: 'Si l’accès est stable, l’aspirateur suffit pour ceux que vous voyez. Il en reste en général dans les trous d’étagère, derrière un caisson ou une corniche. C’est cette partie invisible que notre traitement vise.' },
    { q: 'Que valent les plaques de cèdre et les parfums contre les mites ?', a: 'Peu de chose face à des larves installées. Pour le cèdre, l’université du Kentucky parle d’une efficacité rare. Une odeur ne retire ni les œufs ni la sueur qui les attire. Mieux vaut un lainage lavé dans une housse fermée.' },
    { q: 'Mes boules antimites datent de mes grands-parents : que dois-je en faire ?', a: 'Ne les réutilisez pas. Le paradichlorobenzène, employé autrefois, est interdit comme biocide dans l’Union européenne depuis **2008**. Sortez-les de l’armoire, aérez les vêtements et demandez-nous conseil pour les pièces restées à leur contact.' },
    { q: 'La mite alimentaire est-elle active en hiver à Chaville ?', a: 'Dans un logement chauffé, oui. Il lui faut environ **20 °C** pour donner des papillons. Le gel au-dehors n’y change rien. L’hiver est même un bon moment pour la remarquer, puisque les insectes du jardin ont disparu.' },
    { q: 'Quels vêtements dois-je mettre à l’abri en premier ?', a: 'La laine, la soie, la fourrure, le feutre, le cuir et tout ce qui contient des plumes. Donnez la priorité aux pièces déjà portées et à celles que vous ne mettrez pas cet hiver. Un pull enfilé chaque semaine court peu de risques.' },
    { q: 'Puis-je mettre un manteau au sèche-linge pour tuer les larves ?', a: 'Si l’étiquette le permet, la chaleur du sèche-linge fait partie des moyens reconnus, avec le lavage à chaud et le nettoyage à sec. Pour une matière qui rétrécit, choisissez le froid : deux semaines au moins entre −18 et −20 °C, en sac étanche.' },
    { q: 'Est-ce grave d’avoir cuisiné avec une farine infestée ?', a: 'Aucune maladie n’est attribuée à la mite alimentaire, qui ne pique pas non plus. Jetez cependant ce qui reste : une farine mêlée de soie et de crottes n’est plus un aliment. Pour tout symptôme, appelez un professionnel de santé.' },
    { q: 'Les pièges à phéromones servent-ils à quelque chose ?', a: 'Oui, à surveiller. Ils retiennent des mâles d’une espèce donnée et montrent si l’activité baisse après le traitement. Ils n’atteignent ni femelles, ni œufs, ni larves : ce n’est pas avec eux que l’on termine le travail.' },
    { q: 'Venez-vous le dimanche ou en soirée à Chaville ?', a: 'Oui, tous les jours, sans majoration. Précisez le stationnement et le niveau de l’entrée si votre rue est en forte pente : le technicien prépare son matériel en conséquence.' },
    { q: 'Dans quelles villes autour de Chaville traitez-vous les mites ?', a: 'À [Sèvres](/mites/sevres), [Meudon](/mites/meudon), [Ville-d’Avray](/mites/ville-d-avray), [Viroflay](/mites/viroflay) et [Vélizy-Villacoublay](/mites/velizy-villacoublay), qui touchent toutes votre commune. La liste régionale est sur notre page [mites en Île-de-France](/services/mites).' },
    { q: 'Quelles informations donner pour connaître ma « marche » ?', a: 'Le nombre d’insectes vus en une semaine, les pièces concernées, la date du premier et vos photos. Un message WhatsApp ou un appel au **07 68 07 72 19** suffit. Le devis est gratuit et ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Chaville', 'relief, quartiers, Cœur de ville, blanchisseurs, habitat, forêts'),
    UKY_612,
    UKY_609,
    WIKI_EN_PLODIA,
    WIKI_PLODIA,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites à Chaville (92370) : l’escalier en un coup d’œil',
      points: [
        '**Marche 1** : un papillon isolé. On identifie, on ouvre les paquets, on surveille.',
        '**Marche 2** : de la soie dans une denrée ou un pull troué. On isole, on nettoie, on contrôle autour.',
        '**Marche 3** : larves au plafond, cocons, plusieurs trous. Un traitement devient utile.',
        '**Marche 4** : deux pièces touchées. Les foyers se traitent ensemble.',
        '**Marche 5** : plusieurs logements. On prévient le syndic ou le bailleur.',
        '**Budget** : dès 120 € TTC la pièce, devis gratuit au-delà ([tarifs](/tarifs/mites)).',
        '**Joignables 7j/7**, urgence comprise, sans supplément d’horaire ; garantie d’un an.',
      ],
    },
    barometre: 'Les durées, températures et tailles citées ici sont reprises de sources publiques, listées plus bas. Vous préférez une lecture par insecte ? Ouvrez [le guide des mites de cuisine](/blog/mites-alimentaires-cuisine) ou [celui des mites de penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Si vous n’êtes pas sûr d’avoir affaire à une mite, comparez votre insecte à la galerie de notre page [identifier un nuisible](/identifier-nuisible) avant de vider la moindre étagère.',
    methodes: {
      titre: 'Éliminer les mites à Chaville : un outil pour chaque hauteur',
      intro: 'Plus on monte dans l’escalier, plus on combine de moyens. L’élimination d’un paquet isolé demande un sac poubelle ; celle d’un foyer installé, une méthode complète.',
      items: [
        { t: 'Le tri', x: 'Indispensable à toutes les marches. Rien ne le remplace, ni la vapeur ni l’insecticide, car la denrée ou le lainage atteint continue sinon d’alimenter la pièce.' },
        { t: 'L’aspiration minutieuse', x: 'Trous de taquets, joints, plinthes, dessous de meuble, bord de tapis. Le technicien change d’embout selon la cachette et ferme le sac avant de quitter la pièce.' },
        { t: 'La vapeur sèche', x: 'Utile dès que des cocons se logent dans le mobilier ou dans un tapis. Elle travaille par contact, sans laisser de produit, sur les supports qui tolèrent la chaleur.' },
        { t: 'Le froid', x: 'Réservé aux textiles que l’eau chaude ou la vapeur abîmeraient. La fourrure d’une aïeule et le cachemire passent par là, emballés, pendant deux semaines au moins.' },
        { t: 'L’insecticide professionnel', x: 'Pour les marches hautes, quand des larves se dispersent dans des fentes profondes. Application ciblée, technicien Certibiocide, consignes de retour données avant de commencer.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation à Chaville',
      items: [
        { t: 'Un avis proportionné', x: 'Si votre cas relève d’un simple tri, nous vous le disons. Un traitement se justifie, il ne se vend pas par principe.' },
        { t: 'Une lecture de la maison', x: 'Du garage aux combles, nous raisonnons par niveau, ce qui convient aux maisons bâties dans la pente.' },
        { t: 'Un chiffrage lisible', x: 'Pièces concernées, méthode, montant : tout figure sur le devis avant que nous prenions la route.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage professionnel des biocides. Nous n’y recourons que lorsque les moyens physiques laissent des larves hors de portée.' },
        { t: 'Une arrivée sans enseigne', x: 'Demandez un véhicule banalisé si vous préférez que l’intervention passe inaperçue.' },
        { t: 'Une année derrière vous', x: 'La garantie couvre un an, avec un retour du technicien si besoin.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Chaville : ne pas gravir une marche de plus',
      faire: [
        'Compter les **papillons vus** en une soirée et noter la pièce.',
        'Sortir la **denrée tissée** du logement, dans un sac fermé.',
        'Regrouper les **lainages suspects** dans un sac, sans les mêler au linge propre.',
        'Soulever les **bords de tapis** et regarder l’envers à la lampe.',
        'Prévenir le **gardien ou le syndic** si un voisin voit les mêmes insectes.',
      ],
      eviter: [
        'Laver les étagères à grande eau en laissant les **trous de fixation** pleins de cocons.',
        'Gazer le placard avec une **bombe** achetée en rayon.',
        'Monter un **carton de lainages** suspect dans une chambre saine.',
        'Attendre le **printemps** en pensant que le froid fera le travail.',
        'Racheter de la **farine** avant d’avoir nettoyé le meuble.',
      ],
      note: 'Pour vérifier l’espèce avant de situer la marche, comparez [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference), ailes, larves et lieux de vie.',
    },
    tarifsIntro: 'Votre marche dicte le budget à Chaville : une pièce prise tôt coûte moins qu’une maison de quatre niveaux. Le montant est annoncé sur photos, et le devis reste gratuit même si vous ne donnez pas suite.',
    garantie: {
      titre: 'Traitement terminé à Chaville : et si les mites remontent ?',
      paras: [
        'Après notre passage, l’escalier se descend dans l’autre sens : quelques papillons, puis un seul, puis aucun. Un adulte sorti d’un ancien cocon fait partie de cette descente. Notez-le, sans rouvrir tous les placards.',
        'Le signal d’alerte est différent : une larve fraîche, un nouveau trou, un piège qui se regarnit. Dans l’année, un message suffit et le technicien revient si besoin reprendre la recherche du premier foyer. Denrées en récipients fermés et textiles lavés avant rangement restent la condition de cette garantie.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Chaville : agir dès la première marche',
      intro: 'Pour un commerce, chaque marche coûte plus cher que la précédente : un paquet, un rayon, une fermeture. Nous adaptons nos horaires aux vôtres.',
      items: [
        { t: 'Restaurateurs et boulangers', x: 'Une réserve de farine se contrôle lot par lot. Les règles européennes d’hygiène, règlement (CE) n° 852/2004, imposent une maîtrise des nuisibles ; notre attestation documente la visite.' },
        { t: 'Épiciers et marchands forains', x: 'Bacs de fruits secs, sacs d’épices, thé au détail : nous repérons les contenants à écarter, puis nous traitons le local, pas la marchandise.' },
        { t: 'Syndics et gestionnaires', x: 'Contrôle de plusieurs cuisines, cave à tapis, combles : un devis unique et un relevé par lot, pour informer les copropriétaires sans pointer qui que ce soit.' },
        { t: 'Salles et structures à costumes', x: 'Costumes, rideaux de laine, chapeaux de feutre : ce qui attend la prochaine représentation intéresse les larves. Inspection des portants et passage au froid des pièces délicates.' },
      ],
    },
    prevention: {
      titre: 'Rester au pied de l’escalier : cinq habitudes contre les mites à Chaville',
      items: [
        { t: 'Un placard que l’on voit entier', x: 'Moins de paquets, des récipients transparents et fermés. Ce qui se voit se consomme avant d’abriter un cycle.' },
        { t: 'Une inspection par niveau', x: 'Garage, cuisine, chambres, combles : un étage à la fois, une lampe à la main, deux ou trois fois dans l’année.' },
        { t: 'Le lavage avant l’armoire', x: 'La leçon des blanchisseurs du Doisu. Une étoffe propre et sèche perd ce qui attire les larves.' },
        { t: 'Des tapis qui bougent', x: 'Déplacer le canapé, aspirer les deux faces, laisser entrer la lumière : les larves préfèrent ce que l’on ne dérange pas.' },
        { t: 'Des toitures suivies', x: 'Un nid vide se retire après le départ des oiseaux. Ses plumes ne nourriront alors plus personne.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Chaville (92370) : quand la marche est trop haute',
      paras: [
        'Des larves tombent du plafond au-dessus de la table, un commerce doit ouvrir demain, une tenue de famille est attaquée à la veille d’une fête : appelez sans attendre d’avoir tout trié. Une **urgence** se règle d’abord par les bons gestes au téléphone.',
        'Au **07 68 07 72 19** ou sur WhatsApp, tous les jours, un **exterminateur de mites** évalue la situation, vous dit quoi mettre en sac et fixe avec vous le créneau de traitement à Chaville.',
      ],
    },
    mairieNote: 'Pour des mites dans un appartement ou une maison de Chaville, la **mairie** n’intervient pas. Le **syndic**, le **bailleur** ou vous-même commandez le traitement. Un logement insalubre ou un local abandonné peut en revanche être signalé au service d’hygiène.',
  },
}

export default fiche
