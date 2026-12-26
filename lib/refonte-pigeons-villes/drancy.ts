// Dépigeonnage à Drancy (26/12/2026). Angle : la mitoyenneté et la matière ; maisons accolées, meulière, brique, tuile, un rebord qui passe d’une adresse à l’autre.
// Vocabulaire : on écrit toujours « technicien » pour parler du métier.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/drancy.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('93029', 'Drancy')
const INSEE: Source = { label: 'Insee, dossier complet, Drancy (93029) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93029' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Votre toit s’arrête au mur mitoyen. Le pigeon, non. À Drancy, où des maisons partagent leur faîtage et leurs gouttières, un rebord commence chez vous et finit chez le voisin. Nos techniciens regardent la ligne entière, choisissent une fixation adaptée à la pierre ou à la brique, et protègent la bonne longueur.',
  societe: {
    titre: 'Société de dépigeonnage à Drancy (93700) : une gouttière, deux adresses',
    paras: [
      'Prenez deux maisons jumelles. Même pente, même tuile, même gouttière qui file d’un bout à l’autre. À droite, on a posé des pics ; à gauche, rien. L’oiseau marche simplement jusqu’à la partie libre et la salissure change de propriétaire. Une **société de dépigeonnage** peut équiper une seule façade, bien sûr. Elle doit surtout vous prévenir quand la ligne continue au-delà de votre clôture.',
      'Le patrimoine de la commune se prête à cette lecture. Wikipédia y signale des **pavillons en meulière**, des maisons Art nouveau et Art déco, deux cités-jardins des années 1920 et des habitations contemporaines. Chaque époque a son matériau et ses reliefs. Un appui en pierre taillée, un bandeau de brique et une couvertine en métal n’acceptent ni la même colle, ni la même vis. Le choix du matériel commence donc par une question de maçon : à quoi va-t-on s’accrocher ?',
      'Nous partons de **Saint-Maurice** et rejoignons Drancy par l’A86, week-end compris, sans supplément. Si votre jardin abrite aussi des galeries ou des crottes suspectes, le sujet est traité à part, sur la page [dératisation à Drancy](/deratisation/drancy).',
    ],
  },
  chiffres: [
    { valeur: '35,3 %', texte: 'des logements drancéens sont des maisons. Quand elles s’accolent, leurs rebords se suivent et la protection aussi doit se suivre.', source: INSEE },
    { valeur: '72 390', texte: 'habitants sur 7,76 km². Entre deux jardins, la distance se compte en pas ; pour un oiseau, en un battement d’ailes.', source: GEO },
    { valeur: '12 kg', texte: 'de déjections produites en un an par un pigeon, au plus fort, d’après la Ville de Paris, qui met en garde contre leur effet acide sur la pierre.', source: PARIS_PIGEONS },
    { valeur: '35 à 37 jours', texte: 'c’est l’âge auquel un jeune biset commence à voler. Deux voisins qui posent ensemble doivent attendre le nid le plus tardif.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Pigeons à Drancy : pierre, brique, tuile, à chaque façade son point faible',
    intro: 'Plutôt qu’un plan de la ville, voici un nuancier. Cinq décors, cinq surfaces, et ce que nous y regardons avant de sortir la moindre attache.',
    zones: [
      {
        nom: 'L’ancienne cité-jardin et ses toits qui se suivent',
        texte: 'Des **maisons accolées**, des tuiles orangées, un rond-point fleuri : ici, le faîtage est une avenue pour les oiseaux. Rien ne marque la limite entre deux propriétés, sinon une cheminée ou un léger décrochement. Le relevé se fait donc depuis la rue, sur plusieurs maisons à la fois. Quand une seule famille souhaite agir, nous plaçons l’arrêt de la protection sur un relief, et non au milieu d’une ligne droite.',
        photo: photoVille('drancy', 'cite-jardin-maisons-2.jpg', 'Maisons accolées de l’ancienne cité-jardin de Drancy, toits de tuiles orangées, rond-point fleuri et colonne de pots suspendus', 'L’**ancienne cité-jardin** : d’une maison à l’autre, le faîtage ne s’interrompt presque pas.', 'Ykmyks', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons_de_l%27ancienne_cit%C3%A9-jardin_2.jpg'),
      },
      {
        nom: 'L’avenue Marceau et les maisons en meulière',
        texte: 'La **meulière** est une pierre creusée d’alvéoles, montée avec de larges joints. Elle est solide, mais une colle y accroche mal, puisque la surface de contact est réduite. Nous cherchons plutôt l’appui lisse : tablette de fenêtre, linteau, bandeau. Les balconnets fleuris de ces maisons méritent un coup d’œil à part, car un bac entre deux barreaux constitue une plateforme toute faite.',
        photo: photoVille('drancy', 'meulieres-avenue-marceau.jpg', 'Deux maisons en pierre meulière avenue Marceau à Drancy, toits de tuiles rouges, fenêtres cintrées et balconnets fleuris', 'Deux **meulières de l’avenue Marceau** : la pierre est rugueuse, l’appui de fenêtre l’est moins, c’est lui que l’on équipe.', 'Ykmyks', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons_meuli%C3%A8re_avenue_marceau.jpg'),
      },
      {
        nom: 'Le chemin de Groslay et les pavillons crépis',
        texte: 'Des façades enduites, des **volets de bois**, des arbres d’alignement devant. Sur un crépi, l’attache traverse une couche mince avant d’atteindre le mur : il faut savoir si l’enduit sonne creux. Le volet, lui, forme une étagère étroite quand il reste replié. S’il ne se ferme plus jamais, il se couvre de taches. L’ouvrir et le fermer de temps à autre est un début de solution, le dessus se protège ensuite.',
        photo: photoVille('drancy', 'chemin-groslay.jpg', 'Le chemin de Groslay à Drancy, pavillons crépis aux volets de bois et arbres d’alignement sous un ciel bleu', 'Le **chemin de Groslay** : façades crépies, volets et arbres proches composent trois appuis différents.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Groslay_-_Drancy_(FR93)_-_2022-08-06_-_1.jpg'),
      },
      {
        nom: 'L’hôtel de ville et le centre',
        texte: 'Façade claire, horloge, petit campanile : l’**hôtel de ville** rappelle qu’un bâtiment réussi multiplie les horizontales. Les immeubles du centre en ont quelques-unes, au-dessus des commerces ou au dernier étage. Sur une surface peinte de couleur claire, la moindre coulure se voit de loin. Le nettoyage redonne l’aspect ; seule la barrière empêche de recommencer. L’accord du syndic précède toute fixation visible depuis la rue.',
        photo: photoVille('drancy', 'hotel-de-ville-2.jpg', 'L’hôtel de ville de Drancy, sa façade claire, son horloge et son petit campanile sous un ciel bleu', 'L’**hôtel de ville** : sur un mur clair, une trace de fiente se remarque depuis l’autre trottoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Drancy_3.jpg'),
      },
      {
        nom: 'Autour du parc de Ladoucette',
        texte: 'Une allée pavée, des pelouses, de **grands arbres**, le château au bout. Le ramier trouve là de quoi se loger sans l’aide de personne. Pour les habitations qui bordent un espace planté, le risque se situe plutôt sur la terrasse et dans les bacs. D’après Wikipédia, les espaces verts ne couvrent que 4,4 % de la commune : un jardin privé bien fourni y prend de la valeur, aux yeux des oiseaux aussi.',
        photo: photoVille('drancy', 'chateau-ladoucette.jpg', 'Le château de Ladoucette à Drancy au bout d’une allée pavée, entre des pelouses et de grands arbres', 'Le **château de Ladoucette** au bout de son allée : les arbres accueillent le ramier, qui n’a rien à faire sur une terrasse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Ladoucette_-_Drancy_(FR93)_-_2022-08-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mon pigeon ou celui du voisin ? Reconnaître l’oiseau, son nid et ses traces à Drancy',
    intro: 'Quand deux jardins se touchent, chacun croit que l’oiseau vient de chez l’autre. Ces repères permettent d’en parler sur des faits.',
    items: [
      {
        nom: 'Le biset arpente la gouttière',
        texte: 'On le voit marcher d’un bout à l’autre de la rangée de maisons. Plumage gris, **reflets métalliques** à la gorge, pas de blanc au cou. Il descend d’oiseaux habitués aux rochers, il apprécie donc la pierre, la brique et tout ce qui surplombe. Observez l’endroit où il s’arrête, pas celui où il passe.',
        photo: { ...PH_BISET, legende: 'Deux **bisets** ensemble : suivez-les des yeux, ils vous montrent leur point d’arrêt.' },
      },
      {
        nom: 'Le ramier traverse les jardins',
        texte: 'Plus imposant, la poitrine teintée de rose, il porte à l’âge adulte un **trait blanc** visible de chaque côté du cou. Il va d’un arbre à l’autre sans se soucier des clôtures. Vous ne ferez pas partir un ramier d’un tilleul, et ce serait inutile. En revanche, une terrasse couverte ou un balconnet garni peut être fermé.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** élève ses petits dans le feuillage, au-dessus des clôtures et des querelles.' },
      },
      {
        nom: 'Le nid, une affaire de patience partagée',
        texte: 'Une poignée de tiges derrière un volet ou dans l’angle d’un chéneau. Si vous distinguez des **œufs**, personne ne doit y toucher, même avec l’accord des deux voisins : le code de l’environnement protège les nids contre toute destruction intentionnelle. Notez la date et convenez ensemble de la suite.',
        photo: { ...PH_NID, legende: 'Un **nid garni** : le calendrier devient commun à ceux qui partagent le mur.' },
      },
      {
        nom: 'La trace, qui désigne le vrai perchoir',
        texte: 'Une fiente tombe à la verticale quand il n’y a pas de vent. La ligne de taches se trouve donc **sous l’appui**, pas forcément du côté du nid. Fraîche, elle s’essuie avec un chiffon mouillé. Ancienne, épaisse et sèche, elle dégage une poussière à ne pas respirer, à cause de l’ornithose.',
        photo: { ...PH_FIENTES, legende: 'Des **fientes en tas** : on humidifie, on ramasse, et l’on cherche l’appui juste au-dessus.' },
      },
    ],
  },
  local: {
    titre: 'À Drancy, le pigeon habite une rangée de maisons, pas un numéro de rue',
    paras: [
      'Tracez au crayon la coupe de votre maison et de celle d’à côté. Notez où passent la **gouttière**, le faîtage, le muret, la dalle du garage. Vous verrez apparaître des lignes continues que les actes de propriété coupent en deux, mais que la maçonnerie laisse entières. Ces lignes sont des chemins. Un oiseau qui trouve la fin d’une rangée de pics considère qu’il est arrivé.',
      'La bonne nouvelle, c’est que la **mitoyenneté** fonctionne dans les deux sens. Une descente d’eau commune que l’un nettoie profite à l’autre. Une ouverture de combles bouchée chez vous peut protéger la maison voisine, si les greniers communiquent. Avant de chiffrer, nous demandons donc toujours s’il existe un volume partagé sous la charpente. La réponse surprend parfois les occupants eux-mêmes, qui découvrent une trappe ou une cloison incomplète.',
      'Vient la question de la **matière**. Sur une brique dure, on se fixe dans le joint plutôt que dans la brique. Sur une pierre tendre ou un ciment peint, on cherche une autre prise. Un zinc ne se perce pas à la légère, sous peine de créer la fuite que l’on voulait éviter. Voilà pourquoi une photo de très près nous intéresse autant qu’une vue d’ensemble. Elle montre l’appui, sa largeur et son usure, trois informations que la vue d’ensemble ne donne pas.',
      'Reste le facteur humain. Un perron taché peut fâcher deux familles qui s’entendaient bien. Une phrase aide à repartir du bon pied : « Regardons ensemble d’où ça tombe. » Avec un constat commun, on obtient un devis de dépigeonnage pour **la ligne entière**, chacun connaît la part qui le concerne, et la protection ne s’arrête pas au mauvais endroit.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Drancy (93700) : quatre étapes, avec ou sans le voisin',
    etapes: [
      { t: 'Situer la limite', x: 'Vous nous dites où s’arrête votre propriété et ce qui la prolonge. Un appui isolé ou un balcon se protège **dès 150 € TTC**, fourniture et pose incluses. Une façade, un toit, un grenier ou une cour demandent un devis, sans frais ([consulter les prix](/tarifs/pigeons)).' },
      { t: 'Tester le support', x: 'Le technicien regarde le joint, sonde l’enduit, contrôle le métal. Il vérifie aussi qu’aucun **nid occupé** ne se cache derrière un volet ou dans la gouttière. En cas de couvée, la pose est reportée ; le reste se prépare avec vous dans l’intervalle.' },
      { t: 'Décaper sans agresser', x: 'Les dépôts sont ramollis à l’eau puis retirés à la spatule. Pas de haute pression sur un joint ancien, pas de grattage à sec. Le lieu est ensuite **désinfecté**. Chacun porte des gants, une combinaison et un masque filtrant.' },
      { t: 'Protéger toute la ligne', x: 'Pics, fil tendu, filet ou grillage : la pièce choisie va jusqu’à un arrêt logique, angle, souche ou descente. Vous bénéficiez d’une **garantie de pose d’un an**. Si l’oiseau contourne l’extrémité, nous revenons la modifier, sans rouvrir la discussion avec votre voisin.' },
    ],
  },
  cas: {
    titre: 'Un technicien pour des pigeons à Drancy ? Cinq situations types entre voisins',
    cas: [
      { t: 'Deux jumelles, une seule équipée', x: 'Imaginons que le n° 1 ait posé des pics l’an passé. Depuis, le n° 2 récolte tout. Personne n’est fautif. La réponse raisonnable consiste à prolonger la rangée jusqu’au pignon, avec le même modèle, pour que l’ensemble reste cohérent.' },
      { t: 'Le volet qui ne sert plus', x: 'Situation type : la chambre du fond est devenue un bureau, le volet demeure replié depuis des années. Des tiges dépassent derrière. On observe d’abord. Si rien n’y vit, on nettoie, on équipe la tranche supérieure et l’on remet le volet en service.' },
      { t: 'Les combles qui communiquent', x: 'Hypothèse d’école : trois maisons anciennes sans cloison sous le toit. L’entrée est à une extrémité, les bruits à l’autre. Fermer chez soi ne servirait à rien tant que la véritable ouverture demeure. Le repérage se fait donc avec les trois familles.' },
      { t: 'Le garage en fond de parcelle', x: 'Supposons un toit plat de garage, adossé à celui du jardin voisin. L’eau stagne, les oiseaux boivent, le crépi verdit. Avant toute pose, il faudrait rétablir l’écoulement. Un fil tendu sur le bord compléterait le travail.' },
      { t: 'L’immeuble au bout de la rue de pavillons', x: 'Dernier exemple : les fientes tombent dans un jardin, depuis un balcon du troisième. Le jardinier n’y peut rien depuis sa pelouse. Il écrit au syndic avec une photo prise de chez lui, et la protection se pose là-haut, à la source, avec l’accord de l’occupant. Au jardin, il ne reste alors qu’un nettoyage à prévoir.' },
    ],
  },
  quiPaie: {
    titre: 'Mur mitoyen, gouttière commune, balcon loué : répartir les frais à Drancy',
    paras: [
      '**Ce qui n’est qu’à vous** se paie seul : votre appui de fenêtre, votre balconnet, votre versant de toit. Si la gouttière dessert deux maisons, relisez les titres de propriété avant de partager la somme. Dites-nous dès le départ que **deux propriétés** sont concernées, pour que le devis en tienne compte.',
      '**Si vous louez**, le nettoyage ordinaire de la terrasse et le dégorgement des gouttières vous reviennent, selon la liste officielle des réparations locatives. Les travaux de fixation se demandent au propriétaire. Un courrier bref avec deux images obtient plus facilement une réponse qu’un appel agacé.',
      '**En copropriété**, le toit et la façade sont l’affaire du syndic. Votre voisin de palier n’a pas à payer votre filet, et vous n’avez pas à financer seul une corniche commune. Les règles sont résumées dans [locataire ou propriétaire, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon voisin a posé des pics et les pigeons viennent chez moi : que puis-je faire ?', a: 'Prolonger la protection jusqu’à une coupure nette, angle ou cheminée. Il n’a commis aucune faute en s’équipant. Proposez-lui de nous montrer le modèle posé : une continuité évite le jour où l’oiseau se faufilerait.' },
    { q: 'Quel est le prix d’un dépigeonnage à Drancy ?', a: 'Pour un rebord ou un balcon, il démarre à **150 € TTC**, pose comprise. Si le chantier concerne une toiture, une façade ou deux maisons, un devis gratuit précise la part de chacun. Voir aussi [nos tarifs](/tarifs/pigeons).' },
    { q: 'Peut-on fixer des pics sur de la meulière ?', a: 'Rarement sur la pierre elle-même, trop irrégulière. On utilise l’appui de fenêtre, le linteau ou le joint quand il est sain. Une photo en gros plan nous évite de proposer une attache qui se décollerait à la première gelée.' },
    { q: 'Ma maison est dans l’ancienne cité-jardin : dois-je demander une autorisation ?', a: 'Si la pose modifie l’aspect extérieur, renseignez-vous au service de l’urbanisme avant de commander. Des pics bas ou un fil fin se remarquent peu, un filet un peu plus. Notre devis peut accompagner votre demande.' },
    { q: 'Les pigeons du parc de Ladoucette vont-ils s’installer dans mon jardin ?', a: 'Rien ne le laisse prévoir. Un ramier a déjà ses arbres. Ce qui peut l’attirer chez vous, c’est un bac abandonné ou des graines au sol. Enlevez ces deux motifs, puis profitez du spectacle.' },
    { q: 'Le bruit vient du grenier d’à côté : pouvez-vous l’inspecter ?', a: 'Seulement avec l’autorisation de son occupant ou de son propriétaire. Commencez par en parler ensemble. S’il accepte, nous examinons les deux volumes dans la même visite et nous cherchons l’entrée commune.' },
    { q: 'Que devient l’oiseau après la pose ?', a: 'Il repart, sans blessure, chercher un autre appui. Nos protections ferment un endroit, rien de plus. Nous ne posons ni piège, ni colle, ni graines traitées, et nous n’utilisons pas de rapace.' },
    { q: 'Quelle différence entre un nid abandonné et un nid en attente ?', a: 'Un couple peut s’absenter entre deux pontes. On considère qu’il est abandonné quand il est vide et que personne n’y revient lors de contrôles répartis sur plusieurs jours. Lisez [enlever un nid de pigeon au balcon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Faut-il attendre que les deux nids de la rangée soient vides ?', a: 'Pour fermer la ligne d’un seul tenant, oui. Si le second se trouve loin, nous pouvons traiter une première portion jusqu’à un arrêt franc. L’essentiel est de ne gêner aucun va-et-vient de parents nourriciers.' },
    { q: 'La brique garde-t-elle des taches après le nettoyage ?', a: 'Cela arrive quand le dépôt est resté longtemps. Le nettoyage retire la matière et assainit, il ne promet pas une teinte neuve. Sur la pierre, l’acidité des fientes peut avoir marqué la surface de façon durable.' },
    { q: 'Puis-je arroser la façade au tuyau en attendant ?', a: 'Humidifier doucement, d’accord. Projeter fort, non : vous enverriez des particules dans l’air et de l’eau dans les joints. L’INRS recommande d’éviter la haute pression sur ce type de souillure.' },
    { q: 'Une personne âgée vit sous le toit : quelles précautions ?', a: 'Gardez sa fenêtre close près du dépôt et faites nettoyer par une équipe protégée. Si ses défenses immunitaires sont affaiblies, elle ne doit pas se trouver dans la pièce ni participer. Demandez conseil à son médecin.' },
    { q: 'Le ruban brillant accroché au cerisier éloigne-t-il les pigeons de la maison ?', a: 'Il bouge, il brille, il lasse. L’effet s’estompe dès que l’oiseau s’y habitue. Pour un appui ou un faîtage, une protection fixe répond à la vraie question : peut-il encore se poser ?' },
    { q: 'Mes tuiles sont anciennes, votre intervention peut-elle les fragiliser ?', a: 'Nous examinons leur état avant de décider de l’accès. Si le toit réclame un couvreur, nous le disons, et la protection attend. Les toitures sont dans nos compétences, toujours sur devis, avec nacelle si besoin.' },
    { q: 'Que faire si un voisin jette du pain dans son jardin ?', a: 'Parlez-lui des salissures, sans procès d’intention. L’article 120 du règlement sanitaire départemental interdit de donner aux pigeons une nourriture qui les attire. Expliquez aussi que [les rats en profitent](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    { q: 'Le marché des Quatre-Routes explique-t-il les fientes sur mon balcon ?', a: 'Un marché laisse des miettes, donc un repas possible. Il n’explique pas le choix de votre balcon plutôt qu’un autre. Regardez l’abri, le calme et l’encombrement : ce sont eux que l’on peut changer.' },
    { q: 'Des acariens peuvent-ils passer du nid à la maison ?', a: 'C’est possible après le départ des oiseaux. Fermez la fenêtre proche et faites retirer le nid vide à l’humide. Des piqûres alignées sur les bras orientent vers une autre recherche : [punaises de lit à Drancy](/punaises-de-lit/drancy).' },
    { q: 'Le dépigeonnage est-il possible quand on est locataire en appartement ?', a: 'Oui. Vous pouvez demander un devis pour votre balcon, l’envoyer à votre bailleur et nous confier la pose après son accord. Pour l’appui du dessus, seul le gestionnaire peut décider.' },
    { q: 'Assurez-vous le dépigeonnage à Bobigny, au Bourget ou au Blanc-Mesnil ?', a: 'Oui, de même qu’à La Courneuve et à Bondy. L’équipe circule dans toute la région. Pour comprendre nos méthodes sans entrer dans le détail d’une ville, ouvrez [la page dépigeonnage](/services/pigeons).' },
    { q: 'Peut-on demander un seul devis de dépigeonnage pour deux maisons ?', a: 'Oui, avec les deux noms et la répartition souhaitée. Envoyez une vue de la rangée complète au **07 68 07 72 19**, sur WhatsApp, puis un détail de chaque côté. Nous vous répondons à tous les deux.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Drancy', 'quartiers, habitat, espaces verts'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Drancy (93700) : sept idées à partager avec le voisin',
      points: [
        '**Une ligne continue** se protège jusqu’à une vraie coupure.',
        '**Le matériau** décide de l’attache : pierre, joint, enduit ou métal.',
        '**Les greniers** peuvent communiquer, vérifiez avant de fermer.',
        '**Des œufs** d’un côté du mur suspendent la pose sur cette partie.',
        '**Un dépôt ancien** se retire mouillé, avec masque et gants.',
        '**Façades et toitures** : nos techniciens assurent aussi ce dépigeonnage, après devis.',
        '**À partir de 150 € TTC** l’appui ou le balcon posé, avec un an de garantie ([les prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'La part de maisons vient du recensement, la population des données publiques de découpage, le reste de la Ville de Paris et de Wikipédia. Pour juger sur pièce, parcourez [le récit d’un balcon protégé](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Les façades anciennes plaisent aussi aux moineaux et aux martinets, qui utilisent de petites cavités. Ces espèces sont protégées avec leur nid : nous laissons l’accès ouvert. Pour lever le doute, essayez [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Quel traitement anti-pigeons à Drancy sur la pierre, la brique ou le métal ?',
      intro: 'La même protection peut bien tenir sur un support et se décoller sur un autre. Pour choisir un traitement, nous raisonnons donc par matière, puis par forme.',
      items: [
        { t: 'Sur l’appui de pierre', x: 'Pics en inox posés sur une surface lavée, séchée et saine. La rangée couvre la profondeur, faute de quoi l’oiseau se tient devant.' },
        { t: 'Sur le bandeau de brique', x: 'Un fil tendu entre deux points, fixés dans le joint. Il suit la ligne de la façade et se remarque à peine depuis le trottoir.' },
        { t: 'Sur le métal des gouttières', x: 'Le mode d’attache se choisit après examen du zinc, qu’il ne faut pas percer à la légère. L’eau continue de couler, et le bord n’offre plus de place stable.' },
        { t: 'Devant le balconnet ou la terrasse', x: 'Le filet se dessine sur mesure. Son cadre s’appuie sur les parties solides, et la garde ouvragée reste visible derrière les mailles.' },
        { t: 'Devant l’ouverture du grenier', x: 'Un grillage fermement maintenu, posé après contrôle des deux côtés du mur quand les combles se touchent. L’aération est conservée.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier le dépigeonnage de votre maison de Drancy à nos techniciens',
      items: [
        { t: 'Un regard sans parti pris', x: 'Nous constatons où l’oiseau se pose et d’où vient la salissure. Ce fait établi calme bien des discussions de palier ou de clôture.' },
        { t: 'Une pose qui s’arrête au bon endroit', x: 'Un mètre de plus ou de moins change le résultat. Nous vous montrons pourquoi, sur votre propre photo, en repérant l’angle ou la souche qui servira d’arrêt.' },
        { t: 'Une attache pensée pour l’ancien', x: 'La colle n’est pas une réponse à tout. Le support dicte la technique, et il nous arrive de déconseiller une fixation.' },
        { t: 'Une somme lisible', x: 'Fourniture, nettoyage et accès sont écrits noir sur blanc. Un rendez-vous le samedi n’alourdit pas la note.' },
        { t: 'Une attitude correcte envers l’animal', x: 'Il perd un point d’appui, c’est tout. Les couvées en cours sont laissées en paix jusqu’à l’envol.' },
        { t: 'Un travail du sol au toit', x: 'Balconnet, façade, faîtage ou combles : l’accès est étudié au devis, avec une nacelle si le lieu le demande.' },
      ],
    },
    attente: {
      titre: 'En attendant nos techniciens à Drancy : rester propre et rester bons voisins',
      faire: [
        'Prendre une image de la **rangée complète**, depuis le trottoir d’en face.',
        'Demander au voisin s’il voit **un nid** de son côté.',
        'Faire bouger les **volets** et déplacer les bacs vides.',
        'Poser un **carton** sous l’appui touché et le changer.',
        'Relire le titre de propriété pour savoir de qui dépend la **gouttière**.',
      ],
      eviter: [
        'Repousser les oiseaux **chez l’autre** avec un jet d’eau.',
        'Visser dans un **mur mitoyen** sans en avoir parlé.',
        'Boucher un trou de **grenier** au jugé.',
        'Gratter la **pierre** avec une brosse métallique.',
        'Laisser un **seau de graines** ouvert dans l’abri de jardin.',
      ],
      note: 'Un son qui traverse les murs trompe l’oreille. Avant de conclure à un pigeon, faites le test proposé dans [reconnaître un animal au bruit](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'À Drancy, le coût d’un dépigeonnage suit la longueur de la ligne, la nature du support et la hauteur. Un appui seul reste au prix de départ ; une rangée partagée entre deux familles se chiffre au devis.',
    garantie: {
      titre: 'Une pose suivie un an : regarder surtout les extrémités',
      paras: [
        'C’est au bout de la ligne que tout se joue. Un pigeon teste le dernier pic, l’angle du filet, la jonction avec la maison d’à côté. Vérifiez ces points après quelques semaines, puis à chaque changement de saison. Des brins coincés à une extrémité signalent un essai, parfois plusieurs.',
        'La **garantie couvre notre pose douze mois**. Nous corrigeons si un contournement apparaît sur la partie équipée. Prévenez-nous également lorsque votre voisin refait sa toiture ou sa façade : la disparition d’un relief peut ouvrir un nouvel accès, et mieux vaut l’anticiper.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences, écoles, artisans de Drancy : protéger une façade partagée',
      intro: 'Une boutique occupe le rez-de-chaussée, des familles vivent au-dessus. La fiente, elle, tombe du deuxième étage sur la vitrine : le propriétaire de la gêne et celui de la solution ne sont pas les mêmes.',
      items: [
        { t: 'Commerces de rue', x: 'Nous situons l’appui qui salit l’entrée, puis nous vous disons s’il relève de l’enseigne, donc de vous, ou de la façade, donc de l’immeuble.' },
        { t: 'Syndics', x: 'Un traitement par façade, chiffré sur devis, que les copropriétaires peuvent examiner ensemble. Voir [l’espace copropriétés](/professionnels/coproprietes).' },
        { t: 'Écoles et salles', x: 'Préaux, débords de toit, locaux de rangement : le nettoyage se programme en l’absence du public, avec le responsable du lieu, qui indique aussi les zones à éviter.' },
        { t: 'Artisans et dépôts', x: 'Auvent, dessus de portail, charpente légère. Un filet ou des pics protègent le matériel. D’autres activités sont présentées dans [nos solutions professionnelles](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Prévenir ensemble à Drancy : cinq habitudes pour une rangée de maisons',
      items: [
        { t: 'Se parler avant le printemps', x: 'Deux minutes au-dessus de la haie : avez-vous vu des brindilles ? Une réponse en février épargne un nid en avril.' },
        { t: 'Curer la gouttière d’un même élan', x: 'Une descente commune se bouche des deux côtés. Le faire le même jour évite de renvoyer les feuilles à l’autre.' },
        { t: 'Garder les balconnets garnis', x: 'Une jardinière dense n’offre pas de fond plat. Si vous la videz pour l’hiver, rentrez-la ou retournez-la.' },
        { t: 'Ranger la nourriture des animaux', x: 'Croquettes sur la terrasse, graines pour perruches, pain des poules : tout cela se voit depuis un toit.' },
        { t: 'Penser aux pavillons inoccupés', x: 'Quand personne n’y vit, un nid passe inaperçu et les salissures débordent chez le voisin. Prévenez le propriétaire ou l’agence qui s’occupe du bien.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Drancy (93700) : agir quand deux foyers sont touchés',
      paras: [
        'Un chéneau commun déborde dans deux chambres. Un oiseau est coincé derrière un volet. Les marches d’un perron partagé glissent. Ce sont des motifs d’**urgence**, à la différence d’un appui taché. Protégez vos affaires, interdisez l’accès aux enfants et alertez l’autre foyer concerné.',
        'Le **07 68 07 72 19** fonctionne tous les jours, avec le même tarif le soir et le dimanche. En cas d’urgence, commencez votre message par ce mot et par l’adresse. Un pigeon blessé se confie à un centre de soins spécialisé, dans un carton aéré, au calme.',
      ],
    },
    mairieNote: 'La **mairie de Drancy** a la charge des rues et des squares. Entre deux maisons, la solution se trouve avec votre **voisin** ; dans un immeuble, avec votre **syndic** ; dans un logement loué, avec votre **propriétaire**.',
  },
}

export default fiche
