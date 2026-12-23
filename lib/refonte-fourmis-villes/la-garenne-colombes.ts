// Fourmis à La Garenne-Colombes (92250) : refonte de la page fourmis par ville (23/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Angle : décrire ses fourmis au téléphone, dans la commune qui a donné son nom à l’indicatif CHArlebourg (cinq questions du premier appel).
// Faits sur la ville : geo.api.gouv.fr (92035 : 30 197 habitants, 1,78 km², 16 953 hab/km²) ; Insee RP 2023 (16 129 logements dont 14 443
// appartements et 1 522 maisons, 2 200 ménages installés depuis moins de deux ans, 4 030 résidences principales d’avant 1946,
// 7 286 locataires, 1 hôtel de 17 chambres) ; extrait Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/la-garenne-colombes.txt
// (bois giboyeux, La Tournelle, indicatif de 1930 et 01 42 42, onze îlots Insee, gares et tramway, huit espaces verts, climat, limites).
// Voisines limitrophes : Colombes, Courbevoie, Nanterre (pages existantes) et Bois-Colombes (sans lien).
// Photos ouvertes et vérifiées : place de la Fontaine, immeuble de 1903 rue Médéric, villa Joany, villa du Château, place des Groues.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92035', 'La Garenne-Colombes')
const WIKI_LGC = wiki('La Garenne-Colombes', 'ancien bois giboyeux, indicatif téléphonique CHArlebourg, onze îlots, espaces verts, gares et tramway, climat, limites communales')
const INSEE_LGC = { label: 'Insee, dossier complet, La Garenne-Colombes (92035) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92035' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'En 1930, le quartier de Charlebourg a prêté ses trois premières lettres à l’indicatif téléphonique du secteur. À La Garenne-Colombes, un problème de fourmis peut encore commencer par un appel, à condition de savoir quoi raconter. Où sont-elles, depuis quand, de quelle taille, qu’avez-vous déjà essayé, dans quel type de bâtiment ? Cinq réponses suffisent pour orienter la recherche du nid et de la reine.',
  societe: {
    titre: 'Société de désinsectisation à La Garenne-Colombes (92250) : cinq questions au téléphone avant de traiter vos fourmis',
    paras: [
      'Les Garennois d’un certain âge s’en souviennent peut-être : on demandait un numéro en commençant par **CHA**, pour Charlebourg. L’indicatif, choisi en 1930, desservait aussi Bois-Colombes et Colombes ; il est devenu 242, et des commerces de la ville gardent un numéro qui débute par 01 42 42, raconte Wikipédia. L’anecdote nous plaît, car le téléphone reste notre premier outil. Un bon récit de trois minutes nous apprend davantage qu’une photo floue envoyée sans un mot.',
      'Encore faut-il poser les bonnes questions. La commune réunit **30 197 habitants** sur **1,78 km²**, soit **16 953 habitants par km²** (geo.api.gouv.fr). Dans un tissu aussi serré, « j’ai des fourmis dans la cuisine » peut désigner une file venue d’un jardinet, un nid logé derrière une cloison ou une colonie répartie entre deux paliers. Le rôle d’une **société de désinsectisation** est de vous aider à préciser, sans jargon, jusqu’à ce que l’une de ces pistes l’emporte.',
      'Nous sommes basés à **Saint-Maurice** et joignables tous les jours, soirées et week-ends compris. Si votre récit nous conduit vers un autre insecte ou un rongeur, nos pages garennoises prennent le relais : [punaises de lit](/punaises-de-lit/la-garenne-colombes), [rats et souris](/deratisation/la-garenne-colombes), [nids de guêpes](/destruction-nid-guepes/la-garenne-colombes), [nids de frelons](/destruction-nid-frelon/la-garenne-colombes).',
    ],
  },
  chiffres: [
    { valeur: '14 443 appartements', texte: 'recensés à La Garenne-Colombes en 2023, pour 1 522 maisons. Voilà pourquoi « à quel étage êtes-vous ? » arrive si tôt dans la conversation : neuf logements sur dix, ou presque, sont dans un immeuble.', source: INSEE_LGC },
    { valeur: '2 200 ménages', texte: 'garennois avaient emménagé depuis moins de deux ans en 2023. Quand on connaît mal son logement, dire « je ne sais pas d’où sort ce tuyau » est une réponse utile, pas un aveu.', source: INSEE_LGC },
    { valeur: '3 à 5 mm', texte: 'pour une ouvrière de fourmi noire des jardins. Au téléphone, personne ne donne une mesure exacte : « plus courte qu’un grain de riz » nous renseigne déjà assez pour départager deux espèces.', source: WIKI_LASIUS },
    { valeur: '19 mm environ', texte: 'c’est la taille d’une reine de fourmi charpentière. Si vous en croisez une dans le salon, commencez votre appel par là : cette seule phrase déplace la recherche vers le bois du logement.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à La Garenne-Colombes : cinq adresses types et la phrase qui nous aide',
    intro: 'L’Insee découpe la commune en onze îlots, de la ZAC de **Charlebourg** à **Moulin-Bailly**. Plutôt que de les réciter, nous avons pris cinq vues et imaginé l’appel de quelqu’un qui habiterait un endroit comparable. Rien n’indique que des fourmis y posent problème : l’exercice consiste à apprendre à décrire.',
    zones: [
      {
        nom: '« J’habite au-dessus d’un commerce » : la place de la Fontaine',
        texte: 'Une fontaine à vasque, des palmiers en bac, des devantures et des étages d’habitation : la place du Général-Leclerc, dite place de la Fontaine, superpose deux vies. La phrase utile est celle qui les relie. Dites-nous **ce qui se trouve sous vos pieds** (réserve, cuisine, boutique, local vide) et si la file longe un tuyau qui descend. Ne concluez pas trop vite que le commerce est en cause : une colonie peut aussi bien passer du logement vers la boutique que l’inverse.',
        photo: photoVille('la-garenne-colombes', 'place-de-la-fontaine.jpg', 'La place de la Fontaine à La Garenne-Colombes, sa fontaine à vasque, ses bacs plantés et ses immeubles avec commerces', 'La **place de la Fontaine** : un logement au-dessus d’un commerce se décrit avec ce qu’il y a dessous.', 'Magicboost', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:La_Garenne-Colombes,_place_de_la_fontaine.jpg'),
      },
      {
        nom: '« C’est un immeuble ancien » : la rue Médéric',
        texte: 'Façade blanche, longs balcons de fer forgé, étage sous les toits : cet immeuble de 1903 appartient à une génération que l’on reconnaît au téléphone dès que l’on parle de parquet, de moulures ou de volets intérieurs. L’adjectif « ancien » ne nous suffit pourtant pas. Ajoutez **ce qui est en bois** près de la file, et si ce bois a pris l’eau un jour. Une fuite oubliée sous une fenêtre intéresse la fourmi charpentière ; un simple jour entre deux lames de parquet sert de passage à n’importe quelle autre.',
        photo: photoVille('la-garenne-colombes', 'immeuble-1903-rue-mederic.jpg', 'Un immeuble de 1903 à façade blanche et balcons de fer forgé, rue Médéric à La Garenne-Colombes', 'La **rue Médéric** et son immeuble de 1903 : citez les bois proches de la file, pas seulement l’âge du bâtiment.', 'Magicboost', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:La_Garenne-Colombes,_immeuble_1903.jpg'),
      },
      {
        nom: '« Ma maison est au fond d’un passage » : la villa Joany',
        texte: 'Un chemin de terre réparé par morceaux, un pavillon à soupirail, une haie, une résidence à balcons en face : la villa Joany mélange tout sur quelques mètres. Pour une adresse de ce genre, parlez-nous **du dehors avant du dedans**. Le sol est-il en terre, en dalles, en enrobé ? Un soupirail donne-t-il sur la cave ? La haie touche-t-elle le mur ? L’hypothèse d’une fourmi des jardins se renforce ou s’affaiblit avec ces trois réponses.',
        photo: photoVille('la-garenne-colombes', 'villa-joany.jpg', 'La villa Joany à La Garenne-Colombes, chemin de terre rapiécé entre un pavillon à soupirail et une résidence à balcons', 'La **villa Joany** : sol, soupirail, haie, trois détails extérieurs à glisser dans votre appel.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Joany_-_La_Garenne-Colombes_(FR92)_-_2024-04-01_-_1.jpg'),
      },
      {
        nom: '« Il y a une allée dallée jusqu’au hall » : la villa du Château',
        texte: 'Des dalles régulières, des massifs de part et d’autre, une porte cintrée au bout : la villa du Château mène à une résidence claire, entourée d’arbustes. Si votre rez-de-chaussée ressemble à cela, indiquez **la distance entre la première dalle et votre baie**. De petites fourmis brunes entre des dalles ne demandent rien. Les mêmes, sur votre rail de porte-fenêtre, justifient que l’on examine le joint. Précisez aussi si vos voisins de palier en voient, car la réponse change l’étendue de la visite.',
        photo: photoVille('la-garenne-colombes', 'villa-du-chateau.jpg', 'La villa du Château à La Garenne-Colombes, allée dallée entre des massifs d’arbustes menant à une résidence claire à balcons', 'La **villa du Château** : entre une allée dallée et une baie vitrée, la distance est une information.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Ch%C3%A2teau_-_La_Garenne-Colombes_(FR92)_-_2024-03-30_-_1.jpg'),
      },
      {
        nom: '« Je suis au quatrième » : la place des Groues',
        texte: 'Des arbres dans leurs couronnes de brique, des immeubles à balcons de chaque côté : sur la place des Groues, la verdure tient dans des bordures bien nettes. Vu d’un étage élevé, la terre est loin. Donnez-nous alors **l’heure et la température de la pièce** plutôt que la météo. Des fourmis minuscules, visibles en hiver près d’une salle de bains chauffée, ne racontent pas la même histoire que des ouvrières noires aperçues un après-midi de mai sur un garde-corps.',
        photo: photoVille('la-garenne-colombes', 'place-groues.jpg', 'La place des Groues à La Garenne-Colombes, arbres cerclés de brique et immeubles à balcons', 'La **place des Groues** : depuis un étage, la saison et la pièce concernée en disent plus que le jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Groues_-_La_Garenne-Colombes_(FR92)_-_2024-04-01_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Décrire une fourmi à La Garenne-Colombes : quatre portraits à lire à voix haute',
    intro: 'Pas besoin de nom latin pour nous parler d’une fourmi. Une couleur, une comparaison de taille, un lieu : voici des mots possibles pour chacune des quatre espèces, et ce que nous en déduisons, à l’autre bout du fil, pour le traitement.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '« Elles sont noires, normales, en file. » Cette description, la plus simple de toutes, fait penser à Lasius niger, dont l’ouvrière atteint **3 à 5 mm**. Sa colonie rassemble de **5 000 à 15 000 individus** au gré des saisons, autour d’une reine qui vit une vingtaine d’années (record en laboratoire : 28 ans et 8 mois). Notre question suivante sera donc : « La file va-t-elle vers une fenêtre, une porte, un mur extérieur ? » Tant qu’elle pond, la reine renouvelle ses troupes ; c’est elle que nous voulons atteindre.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : « noire, en file, vers la fenêtre », et la piste extérieure se dessine déjà.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '« On dirait des poussières jaunes qui bougent. » Avec ses **1,5 à 2,5 mm** et sa teinte jaune pâle, la pharaon se laisse deviner plus qu’elle ne se voit. Elle habite toute l’année les **bâtiments chauffés**, immeubles, résidences ou hôpitaux. Quand ce portrait se précise, nous vous demandons de ne plus rien pulvériser et de sonner chez le voisin : la réponse compte pour la suite. Le traitement repose sur un gel qui lui convient, réparti dans les pièces où elle circule.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : si vous hésitez entre une miette et un insecte, dites-le, ce doute est déjà un indice.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '« Elle est énorme. » L’adjectif nous fait dresser l’oreille : une ouvrière mesure de **7 à 15 mm**. Deux questions suivent aussitôt. Voyez-vous de la **sciure** au pied d’une boiserie ? Ce bois est-il humide, ou l’a-t-il été ? L’espèce creuse en effet le bois mouillé ou abîmé. Si la scène se passe entre mai et juin, parfois jusqu’en août, et que l’insecte porte des ailes, mentionnez-le : c’est la période où les sexués quittent le nid.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : « énorme », « près de la fenêtre », « de la poudre par terre », trois expressions qui comptent.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: '« Il y en a entre les dalles de la terrasse. » Petites, brun foncé, elles tiennent les pelouses, les dallages et les pavés. Notre réponse surprend parfois : si elles n’entrent pas, il n’y a rien à traiter. Nous demandons alors si vous en avez trouvé derrière la porte, ne serait-ce qu’une fois. Un oui déplace l’attention sur le seuil et sur son joint ; un non vous économise une intervention.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : la seule question utile est de savoir si elle a franchi votre seuil garennois.' },
      },
    ],
  },
  local: {
    titre: 'Nos cinq questions au téléphone, et ce que La Garenne-Colombes change aux réponses',
    paras: [
      '**Où les voyez-vous, exactement ?** « Dans la cuisine » est un début ; « au ras de la plinthe, à gauche du lave-vaisselle » est une piste. L’université du Kentucky conseille de suivre les ouvrières jusqu’à l’endroit où elles entrent. Si vous avez déjà ce point, vous avez fait une bonne part du chemin. À La Garenne-Colombes, précisez toujours l’étage, et le type de rue si vous vivez en rez-de-chaussée : boulevard planté, passage privé, cour.',
      '**Depuis quand, et à quel moment ?** Le climat local, océanique altéré, se caractérise selon Météo-France par des printemps peu arrosés et des hivers froids. Une apparition en avril, dès les premiers après-midi tièdes, ne surprend personne. Une présence continue de novembre à février nous alerte davantage, parce qu’elle évoque une colonie installée au chaud. Donnez une date, même approximative : « après les vacances », « le jour où l’on a rallumé le chauffage ».',
      '**À quoi ressemblent-elles, et qu’avez-vous déjà fait ?** Nous acceptons les comparaisons les plus fantaisistes. Pour la seconde partie, soyez franc : une bombe, du vinaigre, une boîte du supermarché, un grand ménage à la javel. Personne ne vous le reprochera. Un spray tue les ouvrières visibles et laisse le nid en place, rappelle l’université de Californie ; il peut aussi effacer la file que nous comptions suivre. Le savoir avant de venir évite de chercher une piste qui n’existe plus.',
      '**Dans quel bâtiment sommes-nous ?** Avant de devenir une ville, La Garenne était un bois taillis plein de gibier, note Wikipédia ; les maisons et les immeubles ont pris sa place. En 2023, **4 030 résidences principales** dataient d’avant 1946, soit près de trois sur dix (Insee). Dites-nous s’il y a une cave, un gardien, un syndic, un enfant en bas âge, un animal. Ces détails ne changent pas l’espèce, mais ils règlent la façon de conduire le traitement et de poser l’appât.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à La Garenne-Colombes (92250) : ce qui se passe après l’appel',
    etapes: [
      { t: 'On raccroche avec une hypothèse et un prix', x: 'Votre description, complétée si possible par une photo sur WhatsApp, désigne une espèce probable. Pour un appartement, le tarif commence à **120 € TTC**. Une maison, un jardin, un commerce ou une copropriété reçoivent un **devis gratuit** ([le détail des tarifs](/tarifs/fourmis)). Vous décidez ensuite, au calme.' },
      { t: 'On vérifie sur place ce qui a été dit', x: 'Un récit peut se tromper, un nid ne ment pas. Le technicien reprend vos réponses une par une : la plinthe, l’heure, le tuyau, la fenêtre. Il confirme l’espèce, suit la file jusqu’à l’entrée et cherche le nid, dans le logement ou au-dehors. Si une réponse ne colle pas avec le terrain, c’est le terrain qui l’emporte.' },
      { t: 'On pose l’appât, et on vous explique où', x: 'Un **gel appât professionnel**, choisi pour l’espèce confirmée, est placé sur le passage des ouvrières. Elles le ramènent au nid et la reine finit par en recevoir : c’est le principe de l’**élimination de la colonie**. Un nid accessible, dans une boiserie ou sous une dalle, peut être traité directement. Le technicien, titulaire du **Certibiocide**, vous montre chaque emplacement.' },
      { t: 'On se reparle', x: 'Les effets se voient en général sous **48 h** ; la colonie complète demande parfois plusieurs semaines. Les entrées repérées sont colmatées, un contrôle est fait, et un second passage a lieu si besoin. La garantie couvre les zones traitées pendant **un an**. Une attestation est disponible pour votre propriétaire, votre syndic ou un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à La Garenne-Colombes (92250) : cinq appels types et leur vraie signification',
    cas: [
      { t: '« Elles sortent de la prise électrique »', x: 'Appel type d’un appartement. La prise n’est qu’une fenêtre sur la cloison : les ouvrières suivent une gaine et débouchent là où le passage s’ouvre. Nous demandons ce qu’il y a derrière ce mur, une salle de bains, un placard technique, le voisin. Rien ne doit être pulvérisé dans une prise. L’appât se pose à côté, sur le trajet, et le passage est refermé une fois la file éteinte.' },
      { t: '« Il n’y en a que trois ou quatre »', x: 'Trois fourmis qui se promènent sans ordre peuvent être de simples éclaireuses. Nous demandons de les laisser faire une demi-heure, près d’un peu de sucre, et de rappeler. Si elles reviennent en file, vous connaissez maintenant leur chemin. Si personne ne revient, retirez le sucre, essuyez, et gardez notre numéro pour une autre fois.' },
      { t: '« Mon voisin a tout traité et depuis, elles sont chez moi »', x: 'Le calendrier est troublant, la conclusion reste à établir. Nous cherchons à savoir quel produit a été employé, quand, et si vos deux cuisines sont dos à dos. Une copropriété garennoise gagne à réunir les témoignages avant de multiplier les produits : une visite des deux logements montre s’il s’agit d’une seule colonie ou de deux histoires sans lien.' },
      { t: '« J’entends quelque chose dans la fenêtre »', x: 'Un bruit seul ne prouve rien. Nous demandons donc de regarder sous l’appui : une sciure fine, un bois qui s’enfonce sous le doigt, de grandes fourmis sombres. Si ces signes concordent, la charpentière devient l’hypothèse principale. Le nid est recherché dans la pièce de bois, puis l’origine de l’humidité est corrigée par l’artisan compétent.' },
      { t: '« Je suis commerçant, un client en a vu une »', x: 'Une fourmi en vitrine fait plus de bruit que dix en réserve. Nous posons trois questions : quels aliments sont exposés, où passe la file, à quelle heure le local est vide. Le traitement se fait loin des denrées et des regards, hors présence du public si vous le souhaitez, et l’attestation rejoint votre dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à La Garenne-Colombes : l’appel d’abord, l’écrit ensuite, et la question de qui paie',
    paras: [
      'Le téléphone est parfait pour nous joindre, moins pour convaincre un bailleur. En 2023, **7 286 ménages** garennois étaient locataires (Insee). Si vous en faites partie, doublez votre coup de fil au propriétaire d’un message **écrit et daté**, avec photos. La loi du 6 juillet 1989 l’engage, à son article 6, à fournir un logement décent, et service-public.fr mentionne l’absence d’animaux nuisibles parmi les critères.',
      'Dans un immeuble, demandez au syndic si d’autres occupants se sont manifestés. Quand la colonie passe par une gaine, une cave ou un hall, l’affaire concerne les **parties communes**, et leur désinsectisation figure parmi les charges que le bailleur peut récupérer auprès de ses locataires. Une question posée à l’assemblée ou au conseil syndical vaut mieux que quatre appels séparés.',
      'Reste le cas où chacun renvoie la balle. Gardez une trace des échanges, évitez d’engager une dépense sans accord écrit, puis adressez-vous à l’ADIL, qui informe gratuitement, ou au conciliateur de justice. Pour préparer la discussion, notre article [nuisibles : qui paie, du locataire ou du propriétaire ?](/blog/nuisibles-location-copropriete-qui-paie) rassemble les règles utiles.',
    ],
  },
  faq: [
    { q: 'Que dois-je dire au téléphone pour des fourmis à La Garenne-Colombes ?', a: 'Cinq choses : le lieu précis, la date d’apparition, la taille et la couleur, ce que vous avez déjà essayé, le type de bâtiment. Avec cela, nous pouvons proposer une espèce probable et un prix. Le numéro est le **07 68 07 72 19**.' },
    { q: 'Quel est le prix d’un traitement anti-fourmis à La Garenne-Colombes ?', a: 'Un appartement est traité **dès 120 € TTC**. Pour un pavillon, un commerce, un hôtel ou un immeuble, nous établissons un devis gratuit après l’appel, à l’aide de quelques photos. Voyez aussi la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Je suis incapable de décrire ces fourmis, elles se ressemblent toutes : est-ce gênant ?', a: 'Non, une comparaison suffit : plus petite qu’un grain de sésame, longue comme un grain de riz, grosse comme un ongle d’enfant. Dites aussi si elle paraît jaune, brune ou noire sur une feuille blanche. La photo et la visite feront le reste.' },
    { q: 'J’habite près de la place de Belgique, au sixième étage : des fourmis du jardin peuvent-elles monter ?', a: 'C’est possible si un trajet continu existe, mais ce n’est pas la première hypothèse à cette hauteur. Nous vous demanderons plutôt si elles sortent d’un mur, d’une gaine ou d’un tuyau, et si elles étaient là en hiver. Un étage élevé et chauffé fait penser à une colonie intérieure.' },
    { q: 'Mon logement est au-dessus d’un restaurant garennois : dois-je le prévenir ?', a: 'Oui, simplement et sans l’accuser. Demandez s’il a remarqué des fourmis et à quel endroit. Le sens de la file, observé des deux côtés du plancher, montre où se trouve le nid. Une visite commune fait gagner du temps à tout le monde.' },
    { q: 'Notre pavillon a une petite cour et un soupirail : par où regarder ?', a: 'Commencez par le tour du soupirail, puis le seuil, puis la jonction entre la cour et le mur. L’université du Kentucky recommande de fermer les passages autour des seuils, des fenêtres, des tuyaux et des câbles. Attendez toutefois notre visite avant de reboucher, pour garder la piste visible.' },
    { q: 'Les trains et le tramway font-ils sortir les fourmis à La Garenne-Colombes ?', a: 'Nous n’avons aucune raison de le penser. Si vous vivez près d’une gare ou de la ligne T2, ce sont les fentes, les gaines et les plantes proches du mur qu’il faut décrire, comme partout ailleurs dans la commune.' },
    { q: 'Je viens de prendre un studio à Charlebourg et je découvre des fourmis : qui appeler d’abord ?', a: 'Écrivez au propriétaire le même jour, avec une photo et la date. Appelez-nous ensuite pour identifier l’insecte et connaître le prix. Vérifiez aussi votre état des lieux : si le problème y figure, joignez-en une copie à votre message.' },
    { q: 'Un enfant a peur, il y en a dans son lit : prenez-vous cela pour une urgence ?', a: 'Oui, et dites-le tout de suite en appelant. En attendant, changez les draps, écartez le lit du mur, retirez biberons et biscuits de la chambre, et n’y utilisez aucun spray. Nous répondons sept jours sur sept, y compris le soir.' },
    { q: 'Peut-on tout régler par téléphone, sans visite ?', a: 'Parfois, oui. Si vos fourmis restent sous une dalle de terrasse ou si trois éclaireuses ne sont jamais revenues, nous vous dirons qu’un traitement n’est pas utile. Dès qu’une file s’installe à l’intérieur, il faut en revanche voir les lieux pour trouver l’entrée.' },
    { q: 'J’ai lavé la file à la javel avant d’appeler : ai-je tout gâché ?', a: 'Non, mais signalez-le. Notez l’endroit où la file passait avant le lavage et surveillez-le le lendemain : les ouvrières reprennent parfois un chemin voisin. Cessez les nettoyages à cet endroit jusqu’au rendez-vous, afin que le technicien retrouve un trajet à suivre.' },
    { q: 'Mes beaux-parents âgés ont des fourmis à La Garenne : puis-je appeler à leur place ?', a: 'Bien sûr. Préparez l’adresse, l’étage, le code d’entrée et le nom de la personne présente. Demandez-leur où elles passent et s’ils ont utilisé un produit. Au moment de la visite, le technicien leur montrera où l’appât est posé.' },
    { q: 'Le gel appât est-il posé à la portée de mon chien ?', a: 'Non, les emplacements sont choisis hors d’atteinte, dans des fentes, derrière un meuble fixe ou dans un support fermé. Annoncez l’animal dès l’appel et retirez sa gamelle entre les repas : les croquettes détournent les ouvrières de l’appât.' },
    { q: 'Que signifie « sous 48 h » quand vous parlez du résultat d’un traitement ?', a: 'Que l’on constate en général moins de fourmis dans ce délai, pas que la colonie a disparu. L’université de Californie parle d’une nette diminution entre 5 et 10 jours avec un appât, puis de plusieurs semaines quand il faut atteindre l’ensemble du nid.' },
    { q: 'Les bombes automatiques à poser au milieu de la pièce fonctionnent-elles ?', a: 'Pas contre un nid caché. L’université du Kentucky explique que ces diffuseurs n’atteignent pas les insectes abrités dans les murs et les recoins. Si vous en avez utilisé une, donnez-nous la date et la pièce, puis aérez et n’en ajoutez pas une seconde.' },
    { q: 'Est-il utile d’envoyer une vidéo plutôt que de téléphoner ?', a: 'Les deux se complètent. Une vidéo de vingt secondes montre le sens de la marche, l’appel raconte ce qui s’est passé avant. Filmez lentement, de l’aliment vers le mur, et posez une pièce de monnaie à côté de la file pour l’échelle.' },
    { q: 'Je tiens un petit hôtel ou une chambre meublée à La Garenne-Colombes : comment organiser la visite ?', a: 'Indiquez-nous les chambres concernées, les horaires de ménage et les départs prévus. L’Insee recensait un hôtel de dix-sept chambres dans la commune : à cette échelle, on peut contrôler les pièces mitoyennes au cours du même passage. Le véhicule peut arriver sans marquage.' },
    { q: 'Et si les insectes que je décris ne sont pas des fourmis ?', a: 'Cela arrive, surtout avec des individus ailés. Nous vous poserons des questions sur la taille des ailes et le lieu de sortie, puis nous vous orienterons. Vous pouvez comparer vous-même avec notre [outil d’identification](/identifier-nuisible) ou lire [l’article sur les fourmis volantes](/blog/fourmis-volantes-maison).' },
    { q: 'Dans quelles communes voisines de La Garenne-Colombes vous déplacez-vous ?', a: 'Dans toutes. Au nord, [Colombes](/fourmis/colombes) ; au sud, [Courbevoie](/fourmis/courbevoie) ; à l’ouest, [Nanterre](/fourmis/nanterre) ; à l’est, Bois-Colombes, où nous intervenons de la même façon. La page [traitement des fourmis](/services/fourmis) présente la méthode générale.' },
    { q: 'Puis-je rappeler après le traitement si une fourmi réapparaît ?', a: 'Oui, et mieux vaut le faire tôt. Dites-nous si elle se trouve dans une zone traitée, à quoi elle ressemble et si l’appât est encore en place. Pendant un an, ces zones sont sous garantie : nous contrôlons et nous reprenons le traitement si besoin.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_LGC,
    WIKI_LGC,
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
      titre: 'Se débarrasser des fourmis à La Garenne-Colombes (92250) : 7 choses à noter avant de décrocher',
      points: [
        '**Le lieu** : une pièce, un mur, un point précis où la file disparaît.',
        '**La date** : premiers jours doux ou plein hiver, l’hypothèse n’est pas la même.',
        '**L’allure** : jaune et minuscule, noire et moyenne, très grande, brune entre les dalles.',
        '**Les essais** : bombe, javel, boîtes du commerce, dites tout, même si cela n’a pas marché.',
        '**Le bâtiment** : étage, cave, commerce dessous, enfant ou animal présent.',
        '**Le prix** : dès 120 € TTC l’appartement, devis gratuit pour le reste ([tarifs](/tarifs/fourmis)).',
        '**La suite** : appât posé par un technicien Certibiocide, zones traitées garanties un an.',
      ],
    },
    barometre: 'Au téléphone, nous donnons des ordres de grandeur ; ici, chaque valeur a sa référence. Mesures des insectes, délai d’action d’un appât et données de logement garennoises renvoient à la liste de sources placée en bas de page. Les photos des espèces se comparent sur notre page [fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Vous préférez lire avant d’appeler ? La page [traitement des fourmis](/services/fourmis) détaille notre protocole, et [l’outil d’identification](/identifier-nuisible) vous aide à mettre un nom sur l’insecte.',
    methodes: {
      titre: 'Traitement anti-fourmis à La Garenne-Colombes : à chaque réponse son outil',
      intro: 'Ce que vous nous racontez prépare la trousse du technicien. Voici comment une phrase entendue au téléphone se traduit en geste sur place.',
      items: [
        { t: '« Je les vois passer » : le gel', x: 'Une file active est la meilleure des situations. Le gel se dépose au bord du trajet, en quantité réduite, et les ouvrières se chargent du transport. Son attrait dépend de l’espèce, d’où l’intérêt de l’identifier avant d’ouvrir la cartouche.' },
        { t: '« Je sais où est le nid » : l’action ciblée', x: 'Sous une dalle de cour, dans un appui de fenêtre abîmé, au pied d’un mur : un nid que l’on peut atteindre se traite sur place. Nous vérifions d’abord qu’il s’agit du bon, car un nid voisin et sans rapport peut rester tranquille.' },
        { t: '« Elles entrent par là » : le colmatage', x: 'Un trou montré du doigt vaut un long discours. Une fois la file tarie, l’entrée est fermée : passage de tuyau, bas de porte, tour de fenêtre, arrivée de câble. Le faire trop tôt obligerait la colonie à chercher un autre chemin, peut-être moins visible.' },
        { t: '« Il y a une fuite » : l’artisan', x: 'Contre la charpentière, l’appât ne remplace pas un plombier ou un menuisier. Nous traitons l’insecte et nous nommons le bois à surveiller. La réparation, elle, relève du corps de métier concerné et du propriétaire des lieux.' },
        { t: '« J’ai déjà tout aspergé » : la pause', x: 'Après un spray, la première chose à poser est la bombe elle-même. Nous repérons les traces restantes, cherchons les passages encore actifs et plaçons l’appât à l’écart des surfaces aspergées, là où les ouvrières circulent encore.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à La Garenne-Colombes : ce que vous pouvez attendre de nous au bout du fil et chez vous',
      items: [
        { t: 'Des questions simples', x: 'Aucun vocabulaire d’entomologiste : vos mots nous conviennent.' },
        { t: 'Un prix avant le déplacement', x: 'Dès 120 € TTC en appartement, sur devis gratuit pour les autres lieux.' },
        { t: 'Un avis honnête', x: 'Si vos fourmis n’appellent aucun traitement, nous vous le disons dès le premier échange.' },
        { t: 'Un appât qui vise la reine', x: 'Faire disparaître une file ne suffit pas : c’est la colonie que nous cherchons à éteindre.' },
        { t: 'Des horaires de gens qui travaillent', x: 'Soirs et week-ends sont ouverts, sept jours sur sept.' },
        { t: 'De la discrétion', x: 'Demandez un véhicule sans marquage : personne dans la rue n’aura à commenter votre rendez-vous.' },
      ],
    },
    attente: {
      titre: 'Entre l’appel et la visite à La Garenne-Colombes : garder la ligne ouverte',
      faire: [
        'Coller un **ruban** au mur, près du point où la file disparaît.',
        'Noter l’**heure** à laquelle elles sont les plus actives.',
        'Demander à un **voisin** s’il en voit aussi.',
        'Ranger **sucre, sirop, gâteaux et croquettes** dans des boîtes fermées.',
        'Préparer **code, étage et accès à la cave** pour le technicien.',
      ],
      eviter: [
        'Commander une **bombe** « en attendant ».',
        'Mélanger **javel et autres produits** ménagers.',
        'Déplacer le **réfrigérateur** ou l’évier sans aide.',
        'Démonter une **prise** pour regarder derrière.',
        'Tapisser la cuisine de **boîtes-appâts** du commerce.',
      ],
      note: 'La file s’est installée autour de l’évier ? L’article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) complète utilement cette liste.',
    },
    tarifsIntro: 'Pour chiffrer un traitement à La Garenne-Colombes, trois réponses comptent plus que les autres : l’espèce probable, le nombre de pièces où vous voyez des fourmis, et l’existence d’un second logement ou d’un extérieur à contrôler. Le reste se précise sur photo.',
    garantie: {
      titre: 'Garantie d’un an à La Garenne-Colombes : le second appel que l’on espère inutile',
      paras: [
        'Vous nous rappelez huit mois plus tard, une fourmi sur le rebord. Nous reprenons la conversation où elle s’était arrêtée : même taille, même mur, même pièce ? Si elle circule dans une **zone traitée**, la garantie d’un an s’applique, et nous revenons contrôler puis compléter le traitement si besoin.',
        'Une autre espèce, dans une autre partie du logement, raconte une autre histoire, et nous l’étudierons comme telle. Pour que tout reste clair, conservez l’attestation, retenez les emplacements montrés par le technicien et ne pulvérisez rien dessus. Un message envoyé à la première file simplifie toujours la recherche.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux, hôtels et immeubles de La Garenne-Colombes : désigner la personne qui nous appelle',
      intro: 'Dans une entreprise, le récit des fourmis passe par plusieurs bouches et se déforme. Choisissez un interlocuteur, même provisoire : il rassemble les observations et nous les transmet en une fois.',
      items: [
        { t: 'Boulangeries, restaurants, épiceries', x: 'Le règlement (CE) 852/2004 attend de vous une maîtrise des nuisibles. Le gérant note le poste touché et l’heure, nous plaçons l’appât loin des denrées et nous laissons une attestation pour vos contrôles.' },
        { t: 'Bureaux du côté de La Défense', x: 'Le long du boulevard National, des bâtiments de bureaux ont suivi l’élargissement de la chaussée, indique Wikipédia. Les services généraux centralisent les signalements, étage par étage, et choisissent un créneau du soir ou du week-end.' },
        { t: 'Hôtels et locations meublées', x: 'La réception nous communique les numéros de chambre et les pièces mitoyennes. Nous venons à l’heure où les clients sont sortis, sans marquage sur le véhicule si vous le préférez.' },
        { t: 'Syndics et conseils syndicaux', x: 'Une question identique posée à tous les occupants, « en avez-vous vu, et où ? », dessine l’étendue du problème. Nous partons de ces réponses pour proposer un traitement à la bonne échelle.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à La Garenne-Colombes : cinq questions à se poser au début du printemps',
      items: [
        { t: 'Qu’est-ce qui reste ouvert ?', x: 'Paquet de sucre, corbeille de fruits, poubelle sans couvercle : ce qui se referme n’intéresse plus personne.' },
        { t: 'Où voit-on le jour ?', x: 'Sous une porte, autour d’un tuyau, le long d’un cadre de fenêtre : une lumière qui passe annonce une fourmi qui passera.' },
        { t: 'Qu’est-ce qui touche le mur ?', x: 'Une haie de cour, un bac, un tas de feuilles : écartez-les de la façade, comme le conseille l’université de Californie.' },
        { t: 'Quel bois a pris l’eau ?', x: 'Un appui de fenêtre gonflé ou une plinthe tachée se répare avant que la charpentière ne s’y intéresse.' },
        { t: 'Qui prévenir ?', x: 'Gardez au même endroit les coordonnées du syndic, du propriétaire et les nôtres : une file se signale mieux le premier soir.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à La Garenne-Colombes (92250) : les trois phrases qui changent le ton de l’appel',
      paras: [
        '« Elles sont dans le lit du bébé. » « J’ouvre ma boutique demain matin. » « De grandes fourmis sortent d’une poutre. » Ces trois phrases signalent une **urgence**, et il faut les dire en premier, avant l’adresse et l’étage. Des fourmis dehors, entre deux dalles, n’en sont pas une : elles aèrent la terre et peuvent y rester.',
        'Un seul numéro, le **07 68 07 72 19**, et WhatsApp pour les images, sept jours sur sept. Notre **exterminateur** arrive de Saint-Maurice avec les appâts adaptés aux quatre espèces décrites sur cette page. Si vous ne savez pas par quoi commencer, dites simplement « j’ai des fourmis » : la question suivante viendra de nous.',
      ],
    },
    mairieNote: 'Dans un immeuble privé de La Garenne-Colombes, écrivez d’abord au propriétaire ou au syndic. La mairie peut être alertée pour un espace public, ou si un problème d’hygiène grave persiste malgré vos courriers.',
  },
}

export default fiche
