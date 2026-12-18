// Fourmis au Perreux-sur-Marne : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/le-perreux-sur-marne.txt (extrait Wikipédia).
// Voisines : Nogent-sur-Marne (dossier du Perreux : gare « en limite avec Nogent-sur-Marne »), Bry-sur-Marne (dossier de Bry :
// « entre les villes du Perreux-sur-Marne à l’ouest… »), Champigny-sur-Marne (dossier de Champigny : la Marne marque la
// délimitation avec Le Perreux au nord), Fontenay-sous-Bois (dossier de Fontenay : Val de Fontenay limitrophe du Perreux),
// Neuilly-Plaisance (dossier de Fontenay : la rivière Madame servait de frontière ; pas de page fourmis, cité sans lien).
// Altitude et hauteur de la crue de 1910 absentes de l’extrait Wikipédia : non citées.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94058', 'Le Perreux-sur-Marne')
const WIKI_VILLE = wiki('Le Perreux-sur-Marne', 'bords de Marne, logement en 2023, Parc du Perreux, toponymie (Petrosa), lotissements du XIXe siècle, crue de 1910, gares, label Trois fleurs, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Au Perreux-sur-Marne, près de trois logements sur dix sont des maisons, et la Marne longe la ville sur deux côtés. Colonnes de fourmis noires parties d’un massif, nuée d’ailés au-dessus d’une terrasse en juin, grosses ouvrières sombres dans le bois d’une véranda, petites fourmis blondes dans une copropriété chauffée : chaque scène désigne une espèce, et chaque espèce son appât.',
  societe: {
    titre: 'Société de désinsectisation au Perreux-sur-Marne (94170) : des fourmis entre villas, jardins et bords de Marne',
    paras: [
      'On l’appelle la « Perle de l’Est parisien » : la commune réunit **35 260 habitants** sur **3,96 km²**, soit **8 904 habitants au km²** d’après le recensement de l’Insee. Wikipédia la présente comme une ville résidentielle dont la rivière dessine les limites est et sud. En 2023, on y comptait **29,1 %** de maisons individuelles pour **70 %** d’appartements. Pour une colonie de fourmis, ce partage compte : derrière chaque pavillon, un jardin, une terrasse, un abri, une véranda ; dans les immeubles, des logements chauffés reliés par leurs gaines.',
      'Une fourmi aperçue sur un rebord d’évier n’est qu’une messagère : elle fait la navette entre votre sucrier et un nid invisible, enfoui sous une dalle, logé dans le joint d’un muret, dans la terre d’un massif ou dans une boiserie détrempée. La reine, elle, ne sort jamais. Notre **société de désinsectisation** ne compte donc pas les fourmis tuées : elle cherche l’espèce, la brèche par laquelle elle entre et le moyen de faire parvenir un gel jusqu’au cœur de la colonie.',
      'Notre base de **Saint-Maurice** n’est pas loin : nous venons au Perreux chaque jour, en soirée comme le week-end. Sur place, nos équipes s’occupent aussi des [chenilles processionnaires](/chenilles-processionnaires/le-perreux-sur-marne), des [frelons](/destruction-nid-frelon/le-perreux-sur-marne), des [punaises de lit](/punaises-de-lit/le-perreux-sur-marne) et des [souris](/souris/le-perreux-sur-marne), et assurent la [dératisation au Perreux-sur-Marne](/deratisation/le-perreux-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '29,1 %', texte: 'de maisons parmi les logements du Perreux en 2023 d’après Wikipédia. Jardins, dallages, murets et vérandas offrent aux fourmis des jardins comme à la charpentière des terrains qu’un appartement n’a pas.', source: WIKI_VILLE },
    { valeur: '8 904 hab/km²', texte: 'dans la commune d’après l’Insee : des parcelles serrées, où une colonie passe d’un jardin à l’autre sous une clôture, le long d’un mur mitoyen ou par une haie.', source: GEO },
    { valeur: '7 à 15 mm', texte: 'mesure l’ouvrière charpentière, sa reine approchant 19 mm. Croiser une fourmi aussi grosse dans une maison ancienne invite à chercher un bois mouillé ou dégradé.', source: WIKI_CAMPONOTUS },
    { valeur: '28 ans et 8 mois', texte: 'en laboratoire : c’est l’âge de la doyenne connue des reines de Lasius niger, qui vivent d’ordinaire une vingtaine d’années. Tant qu’elle pond, les pertes d’ouvrières se comblent.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis au Perreux-sur-Marne : de l’île des Loups au Parc, cinq lieux, cinq diagnostics',
    intro: 'Le Perreux se lit à hauteur de sol : une île boisée, une rive marquée par les crues, un lotissement de pavillons, des passages pavés, des allées sablées. Les cinq photos ci-dessous ont toutes été prises dans la commune, et chacune soulève un cas distinct.',
    zones: [
      {
        nom: 'L’île des Loups, un sous-bois au milieu de la Marne',
        texte: 'Vue depuis le pont de Nogent, l’**île des Loups** présente un sous-bois dense, que la commune partage avec sa voisine Nogent-sur-Marne. Souches, branches tombées, litière de feuilles et humidité permanente de la rivière : c’est le décor où une fourmi charpentière trouve du bois mort et mouillé à creuser, et où la fourmi noire des jardins installe ses colonies dans la terre. Sur l’île, elles font leur travail de recyclage. Le même mélange, en petit, existe au fond des jardins riverains : tas de bûches posé au sol, vieille souche, piquets pourris. À surveiller dès qu’il touche un abri ou une maison.',
        photo: photoVille('le-perreux-sur-marne', 'ile-des-loups-sous-bois.jpg', 'Le sous-bois dense de l’île des Loups vu depuis le pont de Nogent', 'Le **sous-bois de l’île des Loups** : souches et bois mort détrempés, le genre de cadre où savoir reconnaître la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Loups_vue_depuis_Pont_Nogent_-_Nogent-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le pont de Bry et le repère de la crue de 1910',
        texte: 'Sur la pile du **pont de Bry**, une ligne rappelle jusqu’où la Marne est montée en **1910**. Wikipédia raconte qu’un quart de la commune s’est alors retrouvé sous l’eau pendant plusieurs semaines, et que l’eau n’a retrouvé son lit que vers la fin février. Plus d’un siècle après, ce qui intéresse le technicien, ce sont les bois que l’eau peut encore atteindre dans les maisons riveraines : seuils, planchers bas, pieds de véranda, solives de sous-sol. Un bois resté humide attire la charpentière ; une sciure fine sous une marche la trahit.',
        photo: photoVille('le-perreux-sur-marne', 'la-marne-pont-de-bry.jpg', 'Pile du pont de Bry au bord de la Marne, marquée du niveau de la crue de 1910, au Perreux-sur-Marne', 'Le **pont de Bry** et sa marque de la crue de 1910 : près de l’eau, les boiseries basses sont celles que la charpentière recherche.', 'Georges Le Gars', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:4_la_Marne_au_Pont_de_Bry.JPG'),
      },
      {
        nom: 'Le Parc du Perreux : l’impasse des Acacias',
        texte: 'Au cœur de la ville, le **Parc du Perreux** réunit une centaine de pavillons sur les terres de l’ancien château, réduit aujourd’hui à une aile (Wikipédia). L’**impasse des Acacias**, avec son pilier de pierre, sa grille et son allée arborée, en donne le ton. Grands jardins, haies, terrasses, vérandas : la fourmi noire des jardins s’y plaît, et entre dans la maison quand une jardinière touche la façade ou qu’un seuil de porte-fenêtre a perdu son joint. Une colonie au jardin ne se traite pas ; une colonne dans la cuisine, si.',
        photo: photoVille('le-perreux-sur-marne', 'impasse-des-acacias.jpg', 'Allée arborée, grille verte et pilier de pierre à l’entrée de l’impasse des Acacias, au Parc du Perreux', 'L’**impasse des Acacias**, dans le Parc du Perreux : jardins et terrasses, d’où part la colonne qui finit dans la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Acacias_-_Le_Perreux-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'La villa Amélie : un passage pavé entre deux murs',
        texte: 'La **villa Amélie** est un passage pavé où l’herbe pousse entre les pierres, bordé d’un côté par un enduit, de l’autre par des moellons. D’après Wikipédia, le nom du Perreux dérive de **Petrosa**, mot latin choisi par les moines de Saint-Maur pour évoquer un sol rempli de pierres. Pavés disjoints et pied de mur en moellons sont le domaine de la fourmi des gazons, qui creuse entre les joints et rejette un sable fin. Sur un passage, rien d’alarmant ; contre une maison, une fissure du soubassement peut lui servir d’entrée.',
        photo: photoVille('le-perreux-sur-marne', 'villa-amelie.jpg', 'Murs de moellons et d’enduit le long du passage pavé et herbu de la villa Amélie, au Perreux-sur-Marne', 'Les **pavés de la villa Amélie** : entre les pierres disjointes, la fourmi des gazons creuse et remonte son sable.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Am%C3%A9lie_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_1.jpg'),
      },
      {
        nom: 'Le mail Michel-Fabre : allée sablée, murets et palissades',
        texte: 'Au **mail Michel-Fabre**, une allée sablée court entre des murets de pierres sèches et des palissades en bois. Trois matériaux, trois cas. Le sable tassé accueille la fourmi des gazons ; les interstices des murets offrent à la fourmi noire des abris chauds ; les palissades, si elles restent humides au contact du sol, peuvent tenter la charpentière. Chez soi, le même trio se retrouve dans une bordure de jardin : un muret contre la façade ou une palissade qui pourrit par le bas mérite qu’on regarde de près.',
        photo: photoVille('le-perreux-sur-marne', 'mail-michel-fabre.jpg', 'Allée sablée, murets en pierres et palissades en bois au mail Michel-Fabre du Perreux-sur-Marne', 'Le **mail Michel-Fabre** : allée sablée, murets et palissades, trois abris possibles pour trois fourmis différentes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Michel_Fabre_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Au Perreux-sur-Marne, quelle fourmi traverse votre maison ? Quatre portraits',
    intro: 'Une fourmi de pelouse, une fourmi de copropriété chauffée, une fourmi du bois humide et une fourmi des pavés : quatre modes de vie, quatre traitements. Une photo prise près d’une pièce, qui montre la taille, la teinte et le lieu de passage, nous permet en général de trancher.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Noirâtre, entre **3 et 5 mm**. Sa société varie de **5 000 à 15 000** têtes d’une saison à l’autre, autour d’une reine qui peut atteindre **vingt ans**. Son nid se cache dans la terre des massifs, sous les dallages, au pied des murets et des haies. Au printemps et en été, ses colonnes partent du jardin vers la cuisine, attirées par le sucré. C’est l’espèce à reconnaître autour des pavillons et des maisons à jardin.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, hôte des plates-bandes, des haies et des terrasses perreuxiennes.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Couleur **paille** et minuscule (**1,5 à 2,5 mm**). Elle ne vit pas dehors : elle passe toutes les saisons à l’abri des **bâtiments chauffés** (immeubles, hôpitaux, résidences), dans le creux des cloisons, les gaines et près des points d’eau. Avec sept logements sur dix en appartement, la commune lui offre un terrain possible. Les sprays n’atteignent pas ses nids, dispersés dans le bâti : seul un gel adapté, déposé dans chaque appartement touché, en vient à bout.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : en copropriété chauffée, une file blonde qui dure tout l’hiver doit la faire soupçonner.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La géante du groupe : **7 à 15 mm** pour l’ouvrière, environ **19 mm** pour la reine. Elle ne digère pas le bois, elle y creuse un logis, pourvu qu’il soit **mouillé ou dégradé**, et repousse dehors une sciure claire. L’essaimage a lieu principalement en **mai-juin** et se prolonge à l’occasion jusqu’en août. Près de la Marne, nous la traquons dans les seuils, les vérandas, les poutres de sous-sol et les bois de terrasse.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une maison du bord de Marne, elle désigne un bois qui ne sèche plus.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé, de petite taille, elle s’installe sous les **pavés**, les **dalles** et le gazon. Ses galeries filent sous les allées et les terrasses, et de petits cônes de sable fin marquent ses sorties entre les joints. Elle reste en général dehors et ne pose problème qu’au moment où elle franchit un seuil de véranda ou de rez-de-jardin.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : allées sablées et passages pavés, comme on en voit au Perreux, lui conviennent.' },
      },
    ],
  },
  local: {
    titre: 'Le Perreux-sur-Marne et ses fourmis : un sol pierreux, des villas du XIXe siècle et une rivière qui monte',
    paras: [
      'L’histoire du bâti éclaire la situation. Selon Wikipédia, une partie des terres de l’ancien domaine a été lotie vers 1860, pour profiter de l’essor que la ligne Paris-Mulhouse et son viaduc apportaient à Nogent. Plus tard, des Parisiens aisés y ont fait bâtir pavillons et villas, en particulier dans la partie sud, près de la gare. Une maison de cet âge, remaniée au fil des générations, cumule les raccords entre maçonneries d’âges différents, les planchers refaits et les vérandas ajoutées : de quoi offrir des fentes où passer et des bois à surveiller.',
      'Ces terrains libres étaient aussi inondables. En **1910**, la Marne a recouvert un quart du territoire, et des quartiers comme la Maltournée sont restés inondés des semaines durant (Wikipédia). Aujourd’hui, l’enjeu pour les fourmis tient aux bois bas qui ont déjà été mouillés ou qui le sont encore par condensation : la charpentière ne creuse que du bois humide ou dégradé. Lors d’une visite, nous inspectons sous-sols, vides sanitaires accessibles, seuils et pieds de murs, et indiquons ce qui doit être asséché.',
      'La ville a reçu en 2026 le label « Trois fleurs » du concours national de fleurissement. Massifs paillés, jardinières, plates-bandes : la terre y reste fraîche, ce qui convient à la fourmi noire. Aucun souci au square ; chez vous, un massif collé à la façade ou une jardinière sous une fenêtre basse sert de passerelle. L’université de Californie recommande de garder paillage et végétation à distance des murs ; pour l’université du Kentucky, une colonie de jardin rend service au sol et ne justifie une action que si elle pénètre dans la maison ou cause des dégâts.',
      'Côté saisons, le climat, océanique altéré selon Météo-France, apporte des hivers froids et un printemps peu pluvieux. Les colonies des jardins se mettent en sommeil l’hiver et se réveillent au printemps ; en mai et juin, les ailés de la charpentière s’envolent. Une nuée au-dessus d’une terrasse peut venir du voisinage ; des ailés qui sortent d’une plinthe, à l’intérieur, désignent un nid dans la maison ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis au Perreux-sur-Marne (94170) : notre méthode, étape par étape',
    etapes: [
      { t: 'D’abord, la photo', x: 'Une fourmi photographiée près d’une pièce, plus une vue de son passage, suffisent en général à reconnaître l’espèce. Vous obtenez aussitôt le tarif : **120 € TTC** minimum en appartement, devis gratuit pour maison, jardin ou local ([nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Ensuite, la piste', x: 'Le technicien remonte la colonne jusqu’à sa porte : seuil de porte-fenêtre, plinthe, joint de carrelage, passage de tuyau, coffre de volet roulant. Dehors, il cherche le nid au pied des murets, sous les dalles de terrasse, dans les massifs et les bois de jardin. En copropriété, il observe aussi les gaines et les logements voisins.' },
      { t: 'Puis l’appât', x: 'Il dépose un **gel appât professionnel**, sélectionné pour l’espèce, en petites touches sur le chemin des fourmis, qui l’emportent et le distribuent dans la colonie jusqu’à la reine. Lorsque le nid se laisse atteindre (boiserie, dessous de dalle), il reçoit aussi un traitement ciblé. Nos techniciens sont certifiés **Certibiocide**.' },
      { t: 'Enfin, le suivi', x: 'Les entrées sont colmatées ou signalées. Comptez en général 48 h pour voir la différence ; il arrive que l’élimination de la colonie entière prenne plusieurs semaines. Contrôle, second passage si besoin, **garantie 1 an** et attestation pour bailleur, syndic ou hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis au Perreux-sur-Marne (94170) : cinq cas tirés du terrain local',
    cas: [
      { t: 'Une colonne du massif à la cuisine, dans un pavillon', x: 'Chaque fin de matinée, une file de fourmis noires part d’une plate-bande, longe la façade et entre sous la porte-fenêtre. Gel déposé le long du trajet et au seuil, étanchéité reprise, puis nous vous montrons quel massif ou quelle jardinière sert de pont.' },
      { t: 'Des ailés dans le séjour au mois de mai', x: 'Des fourmis ailées apparaissent plusieurs jours de suite au même endroit, près d’une plinthe ou d’un encadrement. Le nid se trouve à l’intérieur : plancher, doublage ou huisserie. Une fois l’espèce reconnue, la cavité est repérée puis traitée.' },
      { t: 'De la sciure sous une marche, près de la Marne', x: 'Une maison riveraine, une marche de bois ou un seuil de véranda, des copeaux accumulés dessous et de grosses fourmis sombres : la charpentière occupe un bois humide. Nous traitons la galerie, puis trouvons l’origine de l’humidité (descente d’eau, condensation, sol) pour qu’elle ne revienne pas.' },
      { t: 'Des fourmis blondes dans une copropriété près de la gare', x: 'Minuscules, jaune pâle, elles sortent près de l’évier et du lavabo, et reviennent malgré les sprays. Profil de pharaon. Traitement au gel, sans pulvérisation, et note pour le syndic si d’autres logements sont touchés : c’est l’immeuble qu’il faut traiter.' },
      { t: 'Une terrasse dallée qui se couvre de sable', x: 'De petits monticules entre les dalles, des fourmis sur la table de jardin : une colonie de fourmis des gazons vit dessous. Si elle reste dehors, rien ne presse. Si elle passe sous la porte, notre exterminateur pose l’appât au seuil plutôt que de répandre un produit sur la terrasse.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis au Perreux-sur-Marne : propriétaire, locataire, syndic, qui prend en charge le traitement ?',
    paras: [
      'Dans une maison dont vous êtes propriétaire, vous décidez et vous réglez : c’est le cas le plus simple. Gardez notre attestation : elle décrit l’espèce, les pièces traitées et les accès bouchés, ce qui sert si vous louez ou vendez plus tard.',
      'Locataire, vous avez droit à un logement **décent** (loi de 1989 sur les baux, article 6), notion qui, pour service-public.fr, exclut nuisibles et parasites. Si la colonie était là avant vous ou profite d’un défaut du bâtiment, comme une boiserie pourrie, la dépense revient en principe au **propriétaire**. Des fourmis apparues en cours de bail et limitées à votre cuisine relèvent en général de l’entretien courant. Écrivez dans tous les cas, photos datées à l’appui.',
      'En copropriété, une colonie présente chez plusieurs voisins ou issue des parties communes est l’affaire du **syndic**, qui commande un traitement global, refacturable en charges pour la part commune. Un commerce alimentaire, lui, doit démontrer sa maîtrise des nuisibles au titre du règlement (CE) 852/2004 ([qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Que coûte un traitement anti-fourmis au Perreux-sur-Marne ?', a: '**120 € TTC** pour un appartement, en point de départ. Pour une maison avec jardin, une véranda, une copropriété ou un commerce, le devis est gratuit et établi d’après vos photos, avant tout déplacement ([grille de tarifs](/tarifs/fourmis)).' },
    { q: 'J’habite un pavillon du Parc du Perreux : les fourmis du jardin vont-elles entrer ?', a: 'Pas forcément. Au jardin, elles aèrent la terre et ne demandent aucun traitement. Elles entrent quand un passage s’ouvre : jardinière contre la façade, seuil de porte-fenêtre usé, fente de soubassement. Dégagez le pied des murs ; si une file apparaît dans la maison, nous posons l’appât sur son trajet.' },
    { q: 'Les boiseries basses de ma maison riveraine de la Marne peuvent-elles attirer la charpentière ?', a: 'Oui, si elles sont humides ou dégradées : c’est ce qu’elle recherche pour s’installer. Inspectez seuils, marches, pieds de véranda et solives de sous-sol. Sciure fine et grosses fourmis sombres sont les deux indices à photographier.' },
    { q: 'Mon quartier a été inondé en 1910 : est-ce que cela compte encore pour les fourmis ?', a: 'Indirectement. Ce n’est pas l’histoire qui attire les fourmis mais l’état du bois : un plancher ancien, une solive de sous-sol ou un seuil autrefois mouillé, ou encore humide par condensation, reste fragile. Nous inspectons ces bois lors de la visite et vous disons s’il faut assécher ou remplacer.' },
    { q: 'Sur ce sol pierreux qui a donné son nom au Perreux, mes murets abritent des fourmis : faut-il les traiter ?', a: 'Non, tant qu’elles restent dehors. Les interstices d’un muret offrent un abri chaud à la fourmi noire. Le problème naît quand le muret touche la façade et qu’une colonne gagne une fenêtre basse. Dans ce cas, nous traitons à l’entrée avec un appât et vous conseillons de créer une petite bande dégagée.' },
    { q: 'Ma copropriété près de la gare Nogent-Le Perreux a des fourmis dans plusieurs appartements : qui agit ?', a: 'Le syndic, saisi par écrit. Si les fourmis circulent dans les gaines, traiter un logement isolé renvoie la colonie chez le voisin : mieux vaut un passage chez chaque occupant touché puis dans les parties communes, chacun recevant son attestation.' },
    { q: 'Une palissade en bois comme celles du mail Michel-Fabre, au fond de mon jardin, se couvre de fourmis : est-ce grave ?', a: 'Tout dépend de l’espèce. Des fourmis noires qui y passent en file vont simplement chercher de la nourriture. De grosses fourmis sombres qui entrent dans le bois, avec de la sciure au pied, indiquent une charpentière dans une palissade qui pourrit par le bas. Elle ne menace la maison que si d’autres bois humides sont proches.' },
    { q: 'Comme à la villa Amélie, les pavés de ma cour se remplissent de petits tas de sable : que faire ?', a: 'C’est une colonie qui évacue la terre de ses galeries, fourmi des gazons en général. Un coup de balai suffit tant qu’elle reste dehors. Si elle passe sous la porte, nous posons l’appât au seuil et vous indiquons comment refaire l’étanchéité.' },
    { q: 'Le fleurissement de la ville attire-t-il les fourmis dans les maisons ?', a: 'Les massifs paillés et les jardinières gardent une terre fraîche où la fourmi noire peut nicher, mais elle ne gêne que si elle trouve une entrée. Chez vous, éloignez paillage et bacs de la façade, comme le conseille l’université de Californie, et taillez ce qui touche les fenêtres.' },
    { q: 'Un nuage de fourmis ailées au-dessus de ma terrasse en juin : dois-je m’inquiéter ?', a: 'Pas forcément : reines et mâles s’envolent pour fonder de nouvelles colonies et peuvent venir du jardin d’à côté. L’alerte, ce sont des ailés qui émergent chaque jour du même placard ou de la même plinthe.' },
    { q: 'Pourquoi un spray ou un fumigène ne règle-t-il pas le problème ?', a: 'L’aérosol épargne le nid et ne tue que les ouvrières qu’il atteint (université de Californie) ; un diffuseur automatique ne pénètre pas dans les cachettes (université du Kentucky). Résultat : la reine pond toujours. Un insecticide sur la piste peut aussi faire bouder le gel posé ensuite.' },
    { q: 'Au bout de combien de temps la maison est-elle débarrassée des fourmis ?', a: 'En général, la différence se voit sous **48 h**. D’après l’université de Californie, un appât réduit nettement leur nombre en 5 à 10 jours, mais la colonie peut mettre plusieurs semaines à s’éteindre. Des fourmis agglutinées sur le gel au début, c’est voulu.' },
    { q: 'Que faire, et ne pas faire, après votre passage ?', a: 'Laissez la piste telle quelle : ni lavage, ni spray, ni déplacement du gel. Rangez par contre tout ce qui est sucré, les fruits mûrs et les croquettes, pour que l’appât reste la seule nourriture facile.' },
    { q: 'J’ai un chien qui va au jardin et un bébé : le traitement est-il adapté ?', a: 'Le gel est déposé par gouttes, dans des fentes ou des boîtiers inaccessibles, et rien n’est répandu sur la pelouse. Parlez-nous de l’enfant et de l’animal dès l’appel : le technicien en tient compte et vous montre chaque emplacement.' },
    { q: 'Charpentière ou fourmi noire : comment les distinguer d’un coup d’œil ?', a: 'La règle tranche : au-delà de 7 mm, pensez charpentière ; autour de 4 mm, fourmi noire. L’une évide le bois humide et laisse de la sciure, l’autre file vers le sucre. Comparez-les sur notre page [les espèces de fourmis](/fourmis).' },
    { q: 'La fourmi pharaon peut-elle vivre dans une maison individuelle ?', a: 'Elle vit dans les bâtiments chauffés : sa fiche encyclopédique cite les immeubles, les résidences et les hôpitaux, où elle circule par les gaines et les cloisons. Une maison chauffée n’est donc pas exclue : si une fourmi blonde de 2 mm reste active en plein hiver, montrez-la-nous en photo avant tout traitement.' },
    { q: 'Que se passe-t-il si les fourmis reviennent après le traitement ?', a: 'La garantie court **un an** : retour de la même espèce dans une pièce traitée, et nous repassons. À vous de laisser l’appât sans insecticide et de nous appeler dès les premières ouvrières.' },
    { q: 'Pour mieux comprendre les fourmis, avez-vous un article de fond ?', a: 'Oui : notre article [fourmis, mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) décrit la vie d’une colonie, de la reine aux ailés, et montre pourquoi le nid compte plus que les fourmis visibles.' },
    { q: 'Intervenez-vous dans les communes voisines du Perreux-sur-Marne ?', a: 'Bien sûr : à [Nogent-sur-Marne](/fourmis/nogent-sur-marne), à l’ouest, avec laquelle la commune partage la gare et l’île des Loups ; à [Bry-sur-Marne](/fourmis/bry-sur-marne) et à [Champigny-sur-Marne](/fourmis/champigny-sur-marne), sur l’autre rive ; à [Fontenay-sous-Bois](/fourmis/fontenay-sous-bois), vers Val de Fontenay ; et aussi à Neuilly-Plaisance, au nord-est.' },
    { q: 'Comment obtenir un devis rapide, même en urgence, au Perreux-sur-Marne ?', a: 'Par WhatsApp, avec la photo d’une fourmi et de son chemin, ou au **07 68 07 72 19**, soir et dimanche compris. Vous recevez un prix écrit, gratuit et sans engagement, une fois l’espèce reconnue.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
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
      titre: 'Se débarrasser des fourmis au Perreux-sur-Marne (94170) : ce qu’il faut savoir',
      points: [
        '**Prix** : dès 120 € TTC en appartement ; pavillon, jardin, véranda ou commerce sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Une ville de jardins** : près de trois logements sur dix sont des maisons, terrain de la fourmi noire et de la charpentière.',
        '**Identifier d’abord** : chaque espèce a son nid, son régime et donc son gel.',
        '**Remonter la colonne** jusqu’à son entrée, dedans comme dehors.',
        '**Viser la reine** avec un appât que les ouvrières rapportent au nid.',
        '**Ni spray ni fumigène** avant notre passage.',
        '**Un an de garantie** et une attestation, avec des techniciens qui partent de Saint-Maurice tous les jours.',
      ],
    },
    barometre: 'Les tailles, la longévité des reines et les délais d’action cités ici viennent de deux universités américaines et de fiches encyclopédiques, listées en bas de page ; ceux de la commune sortent de l’Insee et de Wikipédia. Pour aller plus loin : [fourmis, mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Fourmi, jeune cafard, petit coléoptère ? Notre [outil d’identification des nuisibles](/identifier-nuisible) aide à lever le doute, et la page [traitement des fourmis](/services/fourmis) déroule notre protocole.',
    methodes: {
      titre: 'Au Perreux-sur-Marne, quatre leviers contre les fourmis, et un piège à éviter',
      intro: 'Une colonie sous une terrasse du Parc, une pharaon dans une copropriété du centre, une charpentière dans un seuil près de la Marne : le traitement diffère pour chacun de ces trois problèmes.',
      items: [
        { t: 'Le gel adapté', x: 'Une colonie de printemps n’a pas les mêmes besoins qu’une colonie d’automne, et une pharaon pas les mêmes goûts qu’une fourmi noire. Le gel retenu voyage ensuite, porté par les ouvrières, jusqu’à la reine.' },
        { t: 'Le nid traité sur place', x: 'Si le nid est atteignable (dalle, muret, boiserie), le technicien **Certibiocide** le traite sur place ; chez la charpentière, on cible la galerie dans le bois.' },
        { t: 'Les passages fermés', x: 'Une fois la colonne remontée, l’université du Kentucky recommande de sceller ses points d’entrée. Nous les localisons et vous les désignons.' },
        { t: 'Les abords et l’humidité', x: 'Un bois sec n’attire pas la charpentière ; une façade dégagée offre moins de ponts. Nous signalons gouttières, fuites, paillage et plantations trop proches des murs.' },
        { t: 'Le piège à éviter', x: 'Vaporiser la file pendant que le gel travaille, ou déclencher un fumigène : quelques ouvrières tombent, la reine reste, et la colonie contourne l’obstacle.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis au Perreux : ce que notre société de désinsectisation vous apporte',
      items: [
        { t: 'Un prix clair', x: 'À partir de 120 € TTC pour un appartement ; maisons et jardins chiffrés sur photo, sans frais.' },
        { t: 'Le bon diagnostic', x: 'L’espèce est identifiée avant tout traitement : c’est elle qui dicte l’appât.' },
        { t: 'La colonie entière', x: 'Nous visons l’élimination de la colonie, reine comprise, pas un répit de quelques jours.' },
        { t: 'Des gestes maîtrisés', x: 'Techniciens Certibiocide, produits professionnels autorisés, en quantités minimes et hors de portée.' },
        { t: 'Une lecture des maisons anciennes', x: 'Seuils, vérandas, bois humides : nous expliquons pourquoi les fourmis entrent et ce qu’il faut reprendre.' },
        { t: 'Une équipe voisine', x: 'De Saint-Maurice, nous revenons contrôler au Perreux sans difficulté, du Parc aux bords de Marne.' },
      ],
    },
    attente: {
      titre: 'Avant la venue du technicien au Perreux-sur-Marne : à faire, à éviter',
      faire: [
        'Mettre à l’abri **sucre, sirop, biscuits** et fruits.',
        'Retirer la **gamelle** entre les repas.',
        'Repérer le point de départ de la **colonne**.',
        'Prendre une photo nette, **pièce** à côté.',
        'Noter la présence de **sciure** ou d’ailés.',
      ],
      eviter: [
        'Vider une **bombe** sur la colonne.',
        'Allumer un **diffuseur** insecticide.',
        'Effacer la piste au **vinaigre** juste avant notre visite.',
        'Disperser des **pièges** achetés en grande surface.',
        'Boucher l’entrée avant notre diagnostic.',
      ],
      note: 'Des fourmis surtout dans la cuisine ? Lisez [fourmis dans la cuisine : comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Au Perreux-sur-Marne, le prix d’une intervention contre les fourmis varie selon l’espèce, la taille du logement et l’existence d’un jardin, d’une terrasse ou d’une véranda. Il vous est communiqué sur photo, avant tout déplacement.',
    garantie: {
      titre: 'Des fourmis de nouveau au Perreux-sur-Marne ? Notre garantie d’un an',
      paras: [
        'Trois causes possibles : une colonie du jardin voisin qui a ouvert un nouvel accès, une véranda dont le bois ne sèche toujours pas, ou une bombe passée sur la file, qui a supprimé les porteuses avant la livraison du gel.',
        'Durant **douze mois**, la réapparition de la même espèce dans une zone traitée nous fait revenir, constat et nouveau traitement à la clé. Quand les fourmis arrivent d’un logement voisin ou des parties communes, notre constat écrit vous aide auprès du syndic ou du propriétaire.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles et copropriétés du Perreux-sur-Marne : un plan contre les fourmis',
      intro: 'Copropriétés, commerces de bouche et établissements recevant du public ont chacun leurs contraintes d’horaires et de traçabilité : l’intervention s’y adapte.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Passage avant ou après le service, gel à distance des aliments, document à présenter aux inspecteurs d’hygiène.' },
        { t: 'Syndics de copropriété', x: 'Visite de chaque logement signalé puis des communs, indispensable face à la pharaon, rapport détaillé par lot.' },
        { t: 'Écoles, crèches et équipements culturels', x: 'Traitement au gel hors des heures d’accueil, emplacements inaccessibles aux enfants, document remis à la direction.' },
        { t: 'Gestionnaires de maisons en location', x: 'Intervention entre deux locations, attestation pour le dossier du logement, conseils sur les abords.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les fourmis hors de votre maison au Perreux',
      items: [
        { t: 'Le pied des murs', x: 'Une bande de terre ou de gravier dégagée au pied de la façade : ni paillage, ni bac, ni branche contre le mur.' },
        { t: 'Les seuils et soubassements', x: 'Refaites les joints de porte-fenêtre et bouchez les fissures du soubassement.' },
        { t: 'Les bois extérieurs', x: 'Palissades, marches et poteaux au sec, sans contact direct avec la terre ; bois pourri remplacé.' },
        { t: 'Le sous-sol', x: 'Aérez, réparez les fuites, surveillez la condensation : un bois sec ne tente pas la charpentière.' },
        { t: 'La cuisine', x: 'Miettes, sirop, fruits mûrs et gamelles rangés le soir, poubelle fermée.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis au Perreux-sur-Marne (94170) : un technicien chez vous rapidement',
      paras: [
        'Cuisine de restaurant envahie avant un contrôle, chambre de bébé traversée par une colonne, essaim jaillissant d’une cloison : ces **urgences** passent devant, y compris tard le soir et le week-end.',
        'Photo sur WhatsApp ou appel au **07 68 07 72 19** : prix et horaire vous sont confirmés dans la foulée. L’**exterminateur** quitte Saint-Maurice équipé pour les quatre fourmis du secteur.',
      ],
    },
    mairieNote: 'Au Perreux-sur-Marne, des fourmis qui sortent des parties communes d’une copropriété relèvent du syndic : c’est lui qu’il faut alerter en premier. En l’absence de réponse, et si l’hygiène du bâtiment en pâtit, vous pouvez prévenir la mairie.',
  },
}

export default fiche
