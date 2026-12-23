// Fourmis à Clichy (92110) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : les travaux. Dans une ville qui se rénove et se construit, dans quel ordre ouvrir, traiter, réparer et refermer ?
// Faits sur la ville : geo.api.gouv.fr (92024 : 64 410 habitants, 3,08 km², 20 916 hab/km²) ; Insee RP 2023 (logements 2017 et 2023, types,
// pièces, construction, emménagement, statut, hôtels, hébergements) ; Wikipédia (six grands quartiers, parcs créés sur d’anciens terrains
// industriels, parc des Impressionnistes 2010 et remblais, parc Marcel-Bich 2013, quatre opérations d’amélioration de l’habitat de 1986 à
// 2007 et 571 immeubles, permis de louer, façades Art déco, voisines, climat).
// Écartés par prudence : part de logements indignes de 2003, sociétés industrielles citées, équipements judiciaires, surface incomplète du parc
// des Impressionnistes, histoire religieuse et mérovingienne, terres de la tour Eiffel.
// Page département fourmis absente : aucun lien. Saint-Ouen et Paris 17e : pas de page fourmis, citées sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92024', 'Clichy')
const WIKI_CLI = wiki('Clichy', 'situation, six grands quartiers, parcs aménagés sur d’anciens terrains industriels, opérations d’amélioration de l’habitat, permis de louer, façades Art déco, climat, communes voisines')
const INSEE_CLI = { label: 'Insee, dossier complet, Clichy (92024) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92024' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Clichy rénove, construit, transforme ses anciennes usines en parcs. Une cloison ouverte, une colonne d’eau remplacée, une façade reprise : chaque chantier est une occasion de découvrir des fourmis, ou de les enfermer pour longtemps derrière un enduit neuf. Tout est affaire d’ordre. Voici comment traiter la colonie au bon moment, avant que le peintre ne passe.',
  societe: {
    titre: 'Société de désinsectisation à Clichy (92110) : traiter les fourmis dans une ville en travaux',
    paras: [
      'Entre Seine et périphérique, Clichy réunit **64 410 habitants** sur **3,08 km²**, soit **20 916 habitants par km²** (geo.api.gouv.fr). La ville bouge : l’Insee y recensait 31 067 logements en 2017 et **33 557** en 2023. L’ancien, lui, se répare de longue date : Wikipédia rapporte que quatre opérations d’amélioration de l’habitat ont permis de rénover, en tout ou partie, **571 immeubles** entre 1986 et 2007.',
      'Pour les fourmis, un chantier rebat les cartes. On perce une dalle, on dépose une plinthe, on change un châssis : des passages invisibles depuis des années apparaissent. Une **société de désinsectisation** peut alors voir ce qui lui échappe d’ordinaire. Mais si l’on enduit avant d’avoir traité, la colonie peut rester derrière, et une nouvelle file ressortir près d’une prise ou d’un angle fraîchement peint.',
      'Nos techniciens rejoignent Clichy depuis **Saint-Maurice**, en semaine comme le week-end, en journée ou en soirée. Ils y interviennent également contre les [punaises de lit](/punaises-de-lit/clichy), les [puces](/puces/clichy) et les [nids de frelons](/destruction-nid-frelon/clichy). Si le chantier a plutôt révélé des crottes ou un câble rongé, direction la page [dératisation à Clichy](/deratisation/clichy).',
    ],
  },
  chiffres: [
    { valeur: '5 548 + 2 387', texte: 'résidences principales achevées de 1919 à 1945 pour les premières, avant 1919 pour les secondes : plus d’un quart de celles construites avant 2021. Dans ces bâtiments, une rénovation met au jour des couches successives de plinthes, de tuyaux et de rebouchages.', source: INSEE_CLI },
    { valeur: '69,3 %', texte: 'des ménages clichois sont locataires en 2023. Beau chantier ou petite réparation, la décision ne leur appartient pas toujours : d’où l’importance de signaler tôt, et par écrit, la présence de fourmis.', source: INSEE_CLI },
    { valeur: '1,5 à 2,5 mm', texte: 'c’est la longueur d’une ouvrière pharaon. Un jour d’épaisseur comparable, laissé autour d’un tuyau après le passage du plombier, lui fait un très convenable tunnel.', source: WIKI_PHARAON },
    { valeur: 'Plusieurs semaines', texte: 'peuvent être nécessaires pour venir à bout de toute une colonie avec un appât, selon l’université de Californie. Ce délai se réserve dans le planning, au même titre que le séchage d’une chape.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Clichy : cinq lieux, cinq types de réparations à ne pas faire à l’envers',
    intro: 'Centre-ville, Bac d’Asnières, Berges de Seine, Victor-Hugo, Entrée de ville, Moreuil-Gambetta : l’Insee distingue **six grands quartiers**, où l’immeuble de l’entre-deux-guerres côtoie la résidence récente. Pour chacun des endroits qui suivent, une même question : que faut-il regarder avant de sortir la truelle ?',
    zones: [
      {
        nom: 'La cité Jouffroy-Renault : garages, jardinets et caniveaux',
        texte: 'Deux rangées de petites maisons colorées, des arbustes devant les portes, des box à rideau métallique à l’entrée : ce passage tranche avec les grands immeubles qui l’entourent. L’Insee ne compte que 356 maisons dans toute la commune. Pour une maison en bande, la réparation type est le joint de seuil ou la bande de sol le long de la façade. Avant de la reprendre, observez une soirée entière : si des fourmis y circulent, l’appât passe d’abord, le mortier ensuite.',
        photo: photoVille('clichy', 'cite-jouffroy-renault.jpg', 'Les maisons alignées de la cité Jouffroy-Renault à Clichy, derrière deux rangées de garages à rideau métallique', 'La **cité Jouffroy-Renault** : maisons en bande, garages et arbustes. Un seuil se refait une fois la file éteinte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Jouffroy_Renault_-_Clichy_(FR92)_-_2023-07-08_-_1.jpg'),
      },
      {
        nom: 'Rue de Villeneuve : lucarnes, persiennes et descentes d’eau',
        texte: 'Brique bicolore, pierre sculptée, persiennes blanches, toit d’ardoise percé de lucarnes : cette façade réunit tout ce qu’un ravalement doit surveiller. Face à une façade comparable, notre attention va aux bois et à l’eau. Une descente qui fuit, un appui de lucarne qui pourrit, un volet qui ne sèche plus : la fourmi charpentière creuse précisément le bois humide ou abîmé. Sur un immeuble de ce type, demandez au couvreur de vous montrer les pièces déposées. Une galerie et de la sciure en disent long sur l’état du reste.',
        photo: photoVille('clichy', 'maison-rue-de-villeneuve.jpg', 'Façade de brique rouge et noire encadrée de pierre, balcons de fer forgé, persiennes blanches, lucarnes et descentes d’eau, rue de Villeneuve à Clichy', 'Une façade de la **rue de Villeneuve** : persiennes, lucarnes et descentes d’eau sont à contrôler avant un ravalement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_9_rue_Villeneuve_Clichy_Garenne_1.jpg'),
      },
      {
        nom: 'Rue Henri-Barbusse : la boutique que l’on réaménage',
        texte: 'Stores orange, immeubles de brique et bâtiment vitré : la rue Henri-Barbusse mêle commerces et logements d’époques différentes. Lorsqu’une boutique change de mains, on dépose le vieux comptoir, on tire de nouveaux câbles, on pose une chambre froide. C’est la meilleure fenêtre pour inspecter les murs. Repérez les fentes qui relient la réserve à la cour, traitez s’il le faut, puis calfeutrez avant de fixer les rayonnages. Une fois les étagères remplies, chaque contrôle, chaque traitement demandera de tout déplacer.',
        photo: photoVille('clichy', 'rue-henri-barbusse.jpg', 'La rue Henri-Barbusse à Clichy, bordée de commerces à stores orange, d’immeubles de brique et d’un bâtiment vitré', 'La **rue Henri-Barbusse** et ses boutiques : un local vide avant travaux se contrôle bien mieux qu’une réserve pleine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Henri_Barbusse_-_Clichy_(FR92)_-_2023-07-08_-_1.jpg'),
      },
      {
        nom: 'La traverse du parc Marcel-Bich : le neuf et ses plantations',
        texte: 'Inauguré en 2013 sur d’anciens terrains industriels, le parc Marcel-Bich se rejoint par une allée claire, bordée d’arbustes d’un côté, de rosiers de l’autre. Au pied des immeubles récents, les plantations arrivent en même temps que les habitants, avec leur terre et leur paillage. Lors de la réception d’un logement ou de la première visite de jardin, vérifiez qu’une bande dégagée sépare les massifs des façades : l’université de Californie conseille cet éloignement.',
        photo: photoVille('clichy', 'traverse-marcel-bich.jpg', 'Allée claire bordée de haies, de rosiers et de jeunes arbres, entre un immeuble récent et un mur, traverse du parc Marcel-Bich à Clichy', 'La **traverse du parc Marcel-Bich** : entre l’immeuble récent et l’allée, une épaisse bande plantée à tenir loin des ouvertures.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Traverse_Parc_Marcel_Bich_-_Clichy_(FR92)_-_2023-07-08_-_1.jpg'),
      },
      {
        nom: 'Le jardin du pavillon Vendôme : massifs en bas, colonnes d’eau en haut',
        texte: 'Euphorbes, graminées et petites allées de dalles s’étalent devant de longs immeubles blancs. Le contraste est parlant. En bas, la fourmi noire et celle des gazons sont dans leur élément et n’ont besoin d’aucun produit. Dans un grand immeuble chauffé, la question change : c’est la pharaon que l’on redoute, et le remplacement d’une colonne d’eau, qui ouvre un même mur à tous les étages, offre alors une rare occasion d’inspection.',
        photo: photoVille('clichy', 'jardin-pavillon-vendome.jpg', 'Massifs d’euphorbes et de graminées devant de hauts immeubles blancs, jardin du pavillon Vendôme à Clichy', 'Le **jardin du pavillon Vendôme** : au sol, des fourmis utiles ; dans un grand immeuble, une autre enquête, étage par étage.', 'Claude villetaneuse', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Clichy_-_Jardin_du_pavillon_Vend%C3%B4me_-_IMG_20190710_112029_08.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Clichy : quatre espèces et ce qu’elles disent de votre bâtiment',
    intro: 'Un artisan qui ouvre un mur ne voit que des fourmis. Un technicien y lit une information : terre toute proche, bois mouillé, cloison tiède ou dalle disjointe. Chaque espèce désigne un défaut différent, donc une réparation différente.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Elle signale **une ouverture vers l’extérieur**. L’ouvrière, brun-noir, mesure de 3 à 5 mm et sa colonie vit d’ordinaire dans la terre, autour d’une reine dont la longévité avoisine vingt ans. Quand sa file sort d’une cloison ouverte, nous cherchons le trajet vers la cour, le bac ou le massif. À réparer ensuite : un seuil, un appui de fenêtre, un pied de mur.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : si elle entre dans un logement clichois, un jour existe quelque part vers la cour ou la rue.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Elle signale **un bâtiment chauffé qui lui convient**. Jaune pâle et à peine visible, elle y passe l’année entière, dans les immeubles, les résidences ou les hôpitaux. Là, percer ou enduire ne résout rien. Il faut un appât adapté, posé dans chaque logement concerné, et des artisans prévenus pour qu’aucun insecticide ne soit appliqué entre-temps.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à Clichy, un chantier dans un immeuble chauffé est l’occasion de la chercher derrière les coffrages.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Elle signale **un bois qui souffre**. Ses ouvrières de 7 à 15 mm creusent une matière humide ou dégradée et laissent de la sciure derrière elles. Le traitement des galeries règle la question de l’insecte, pas celle de l’eau. Ne vous contentez donc pas de repeindre la fenêtre : la fuite, l’infiltration ou la gouttière percée doit être trouvée, sans quoi le bois neuf connaîtra le sort de l’ancien.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous une persienne ou une lucarne clichoise, elle oblige à chercher d’où vient l’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Elle signale **un sol disjoint**. Petite et brun foncé, elle niche sous les pelouses, les pavés et les dalles. Un carrelage de rez-de-chaussée qui sonne creux près de l’entrée, un dallage de cour affaissé : voilà ses issues possibles. Après l’appât, on refait le joint ; dans la cour elle-même, on peut la laisser vivre.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous le dallage d’une cour clichoise, elle n’inquiète que si le sol de l’entrée s’ouvre.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis et rénovation à Clichy : dans quel ordre traiter, réparer et repeindre ?',
    paras: [
      '**Avant les travaux, on regarde.** Tant que les meubles sont poussés et les plinthes encore en place, suivez la file avec une lampe et marquez son point d’entrée au ruban de masquage. L’université du Kentucky recommande cette remontée de piste avant tout calfeutrage. Une photo du repère, envoyée à votre artisan comme à nous, évite que chacun travaille de son côté. Notez aussi ce que vous savez du mur : une ancienne porte condamnée, un conduit abandonné ou une fuite réparée expliquent parfois un trajet qui paraît absurde.',
      '**Pendant le chantier, on protège l’appât.** Poussière de plâtre, apprêt, lessive de murs : tout ce qui recouvre le gel le rend inutile. Convenez donc d’une zone laissée au repos, même petite. Si la pièce entière doit être démolie, l’appât se pose plutôt du côté où les ouvrières continuent de passer, derrière la cloison ou dans la pièce attenante. Profitez-en pour noter les percements de l’électricien et du plombier : ce sont eux qu’il faudra refermer une fois le traitement terminé.',
      '**Après, on referme.** Collerettes autour des tuyaux, mastic au pourtour des câbles, joint sous les huisseries : ces finitions coûtent peu quand l’artisan est encore là. Elles n’ont d’effet que si la colonie est éteinte ou restée dehors. Dans le cas contraire, vous aurez une belle finition et des fourmis derrière. Le bon signal est simple : plus aucune ouvrière sur la piste pendant plusieurs soirées de suite, sans produit ménager pour fausser l’observation.',
      'Un dernier mot sur la saison. Le climat clichois est de type océanique altéré, avec un hiver froid, note Wikipédia. Des travaux menés en janvier ne diront rien d’une fourmi des jardins, qui se manifeste plutôt aux beaux jours. Une fourmi jaune pâle aperçue à cette période, en revanche, mérite que l’on arrête le rouleau quelques minutes. Notre guide sur [la vie et la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) aide à lire ce calendrier.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Clichy (92110) : quatre étapes compatibles avec un chantier',
    etapes: [
      { t: 'Le point de situation', x: 'Racontez-nous l’essentiel : où sortent les fourmis, ce qui a été démonté, ce qui doit être refermé et à quelle date. Ajoutez une photo de l’insecte sur WhatsApp. Vous recevez un devis gratuit, **dès 120 € TTC** pour un appartement ; locaux, cours et immeubles entiers sont chiffrés sur devis ([repères de tarifs](/tarifs/fourmis)).' },
      { t: 'L’examen des ouvertures', x: 'Le technicien profite de ce qui est accessible : saignée, trappe, coffrage, plancher levé. Il identifie l’espèce, remonte la piste et cherche le nid. Si tout est déjà refermé, il travaille à partir des plinthes, des prises et des arrivées d’eau, sans rien casser.' },
      { t: 'L’appât, loin de la poussière', x: 'Un gel professionnel propre à l’espèce est déposé à couvert, sur la route des ouvrières, qui l’emportent jusqu’à la reine. Un nid accessible, dans une boiserie ou sous un pavé, reçoit un traitement ciblé. L’application est réservée à nos techniciens titulaires du **Certibiocide**.' },
      { t: 'Le feu vert pour refermer', x: 'Le résultat est en général visible sous **48 h** ; la disparition de toute la colonie peut demander plusieurs semaines. Nous contrôlons, repassons si besoin et colmatons les accès repérés. L’artisan peut alors finir son mur. La garantie dure **un an** sur les zones traitées, avec une attestation pour le bailleur, le syndic ou le maître d’ouvrage.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Clichy (92110) : cinq situations types, du mur ouvert au local neuf',
    cas: [
      { t: 'Mur ouvert dans une salle de bains', x: 'Cas type : le carreleur dépose une faïence et trouve un va-et-vient de fourmis pâles contre une canalisation. Le chantier s’interrompt sur ce pan de mur seulement. Un appât est placé à proximité, les voisins de la même colonne sont interrogés, et la faïence attend la fin de l’activité.' },
      { t: 'Fenêtre changée, file toujours là', x: 'Cas type : le vieux châssis est parti, le neuf est posé, mais des fourmis noires longent encore le tableau. L’exterminateur découvre un vide entre maçonnerie et cadre, relié au rebord extérieur. Gel d’abord, joint périphérique repris ensuite avec le poseur.' },
      { t: 'Logement loué juste après rafraîchissement', x: 'Cas type : peinture fraîche, clés remises, et une file autour de l’évier la première semaine. Le locataire prend une photo et prévient le bailleur le jour où il la voit. Le traitement a lieu sans toucher à la peinture, et l’entrée est calfeutrée derrière le meuble.' },
      { t: 'Cour repavée à moitié', x: 'Cas type : les pavés neufs s’arrêtent devant la loge, et de petites fourmis brunes occupent la partie ancienne. Dans la cour, elles peuvent rester. Seul le seuil de la loge, par où les ouvrières commencent à entrer, est appâté puis rejointoyé.' },
      { t: 'Épicerie avant ouverture', x: 'Cas type : les étagères arrivent demain et une colonne suit le câble du futur réfrigérateur. L’inspection se fait local vide, ce qui raccourcit les recherches. Les denrées ne sont livrées que sur des rayonnages propres, écartés du mur de quelques centimètres.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis révélées par des travaux à Clichy : bailleur, locataire, entreprise ou syndic ?',
    paras: [
      'Un chantier ne crée pas forcément la colonie ; il la montre. La question du paiement dépend donc de la cause. Dans un logement loué, l’article 6 de la loi du 6 juillet 1989 met à la charge du bailleur la remise d’un logement décent, et service-public.fr inclut dans cette notion l’absence de nuisibles. Une fissure, un bois pourri ou un vide laissé dans un mur lui sont à signaler par écrit, avec date et photos.',
      'Clichy a par ailleurs adopté le **permis de louer**, d’après Wikipédia. Renseignez-vous auprès de la mairie pour savoir si votre adresse est concernée. Ce dispositif ne remplace pas un signalement : le locataire qui voit des fourmis a tout intérêt à garder la trace de ses échanges, puis à consulter l’ADIL si la réponse tarde. Un conciliateur de justice peut aussi être saisi.',
      'Si la fourmilière se trouve dans une gaine, une cour ou un mur commun, le dossier revient au syndic. Le traitement des parties communes entre dans les charges récupérables auprès des locataires. Quant à un défaut de finition récent, voyez-le directement avec l’entreprise qui a fait les travaux, facture en main. D’autres cas figurent dans [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte une intervention contre les fourmis à Clichy ?', a: 'Pour un appartement, le traitement débute à **120 € TTC**. Une boutique en travaux, une cour ou plusieurs logements d’un même immeuble demandent un devis, gratuit lui aussi. Indiquez s’il reste des murs ouverts : cela modifie le temps de recherche.' },
    { q: 'Je refais ma cuisine le mois prochain : quand traiter les fourmis ?', a: 'Dès maintenant, tant que la file est en place et que les meubles vous montrent son trajet. L’appât peut demander plusieurs semaines pour toute la colonie. Gardez pour la fin le calfeutrage des tuyaux et la pose du plan de travail.' },
    { q: 'L’artisan a trouvé des fourmis derrière une cloison : doit-il arrêter le chantier ?', a: 'Il suffit en général de laisser ce pan de mur ouvert et de poursuivre ailleurs. Demandez-lui de ne rien pulvériser et de prendre une photo de l’insecte à côté d’une vis ou d’une pièce. Nous verrons ensuite s’il s’agit d’un simple passage ou d’un nid.' },
    { q: 'Le plâtre et l’enduit suffisent-ils à bloquer une fourmilière ?', a: 'Ils ferment un trou, pas une colonie. Derrière le mur, les ouvrières peuvent emprunter une prise, une plinthe ou le contour d’un tuyau. L’ordre logique reste l’appât, la vérification, puis l’enduit.' },
    { q: 'Mon immeuble Art déco va être ravalé : faut-il prévoir un contrôle des boiseries ?', a: 'Oui, c’est le bon moment, puisque l’échafaudage donne accès aux fenêtres et aux persiennes. Demandez à l’entreprise de signaler tout bois mou et toute sciure. Seules ces zones suspectes ont besoin d’un avis sur la fourmi charpentière. Une fois l’échafaudage démonté, atteindre une lucarne ou un volet du dernier étage redevient une autre affaire.' },
    { q: 'Le parc des Impressionnistes a été créé sur une ancienne friche : ses fourmis sont-elles différentes ?', a: 'Rien ne permet de l’affirmer. Le terrain a été rehaussé avec des remblais avant l’ouverture du parc en 2010, mais une fourmi se reconnaît à sa taille, à sa couleur et à son nid, pas à l’histoire du sol. Dans une pelouse, laissez-la tranquille.' },
    { q: 'J’emménage dans une résidence neuve à Clichy : que vérifier contre les fourmis ?', a: 'Le pourtour des canalisations sous l’évier, le bas des portes-fenêtres, la terre des bacs livrés avec la terrasse. Notez tout vide apparent dans vos réserves. Un joint demandé dès la réception se règle plus simplement qu’une file découverte au printemps. Si des ouvrières circulent déjà, photographiez-les avant que l’entreprise ne vienne lever les réserves.' },
    { q: 'Je suis en HLM : puis-je faire traiter mon appartement moi-même ?', a: 'Mieux vaut en parler d’abord au gardien ou à l’agence de votre bailleur, qui peut avoir une procédure et connaître d’autres signalements. À Clichy, l’Insee recense 8 850 ménages dans un logement HLM loué vide. Une fois réglée la question de savoir qui commande le traitement, nous pouvons intervenir.' },
    { q: 'Mon studio donne sur une cour pavée : les fourmis viennent-elles de là ?', a: 'La cour est une piste sérieuse, surtout si l’insecte est petit et brun foncé. Suivez la file un soir jusqu’à la porte ou à la fenêtre. Si elle s’arrête à une plinthe sans jamais rejoindre l’extérieur, il faudra regarder du côté du bâtiment.' },
    { q: 'Des fourmis autour d’une prise récente : puis-je mettre du mastic ?', a: 'Pas vous-même dans le boîtier : l’électricité impose de couper le courant et de respecter les règles de l’installation. N’y injectez ni gel ni aérosol. Photographiez la file et faites vérifier la gaine ; l’appât se posera à côté, jamais dedans.' },
    { q: 'La peinture fraîche fait-elle fuir les fourmis ?', a: 'Ne comptez pas dessus. Elle peut masquer la piste pendant quelque temps, sans atteindre la reine. Si la file reprend au bord d’un angle repeint, marquez l’endroit au crayon et envoyez-nous l’image avant d’appliquer une seconde couche.' },
    { q: 'Vaut-il mieux un traitement par logement ou pour tout l’immeuble ?', a: 'Cela dépend de l’espèce. Une fourmi noire entrée par une fenêtre se règle chez vous. Une pharaon vue sur plusieurs paliers demande une action commune, organisée par le syndic ou le bailleur. L’identification évite de payer trop, ou de traiter trop peu.' },
    { q: 'Est-ce que le gel tache un mur ou un parquet rénové ?', a: 'Il est déposé en petits points, à couvert, dans une fente ou sous un élément fixe. Montrez-nous les surfaces neuves, poreuses ou fraîchement vernies : le technicien choisira un autre appui. Il vous indiquera aussi quand et comment retirer les traces éventuelles.' },
    { q: 'Au bout de combien de temps puis-je faire refermer le mur ?', a: 'Quand plus aucune ouvrière ne circule et que nous l’avons vérifié. L’amélioration est en général visible sous **48 h**, mais l’université de Californie rappelle qu’une colonie entière peut exiger plusieurs semaines. Prévoyez une finition provisoire plutôt qu’un enduit définitif.' },
    { q: 'Une fumigation du logement vide avant l’emménagement est-elle une bonne idée ?', a: 'Contre les fourmis, non. L’université du Kentucky souligne que les diffuseurs automatiques n’atteignent pas les insectes cachés. Un logement vide est en revanche parfait pour inspecter les plinthes, les gaines et les fenêtres, puis pour poser un appât sans être dérangé.' },
    { q: 'J’ouvre un restaurant à Clichy : quel document garder contre les nuisibles ?', a: 'Conservez l’attestation d’intervention avec votre dossier d’hygiène. Le règlement (CE) 852/2004 vous demande de maîtriser les nuisibles. Le plus simple est de faire contrôler le local vide, avant l’installation des équipements, puis de surveiller réserve et livraisons.' },
    { q: 'Intervenez-vous en urgence si l’entreprise de travaux attend votre passage ?', a: 'Dites-le dès l’appel au **07 68 07 72 19** : nous chercherons un créneau, soir et week-end compris. Laissez la zone accessible, sans gravats ni outils devant. La pose de l’appât n’empêche pas l’artisan d’avancer dans une autre pièce.' },
    { q: 'Que devient la garantie si l’on rouvre le mur après votre traitement ?', a: 'Elle porte un an sur les zones traitées. Prévenez-nous avant de rouvrir, pour que nous puissions vous dire où se trouve l’appât et ce qu’il vaut mieux laisser en place. Si les fourmis réapparaissent, une photo de l’endroit et la liste des travaux effectués nous aideront à comprendre.' },
    { q: 'Quelles communes autour de Clichy pouvez-vous traiter contre les fourmis ?', a: 'Nous allons à [Levallois-Perret](/fourmis/levallois-perret), au sud-ouest, et à [Asnières-sur-Seine](/fourmis/asnieres-sur-seine), en face, de l’autre côté de la Seine. Saint-Ouen-sur-Seine et le 17e arrondissement de Paris, également limitrophes, sont desservis eux aussi.' },
    { q: 'Comment reconnaître l’espèce sans attendre le technicien ?', a: 'Placez une règle à côté de l’insecte et notez sa couleur. Comparez ensuite avec les quatre portraits de cette page, puis avec ceux de notre page [fourmis d’Île-de-France](/fourmis). En cas d’hésitation, l’[outil d’identification](/identifier-nuisible) élargit la recherche à d’autres insectes.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CLI,
    WIKI_CLI,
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
      titre: 'Se débarrasser des fourmis à Clichy (92110) : la feuille de route en 7 lignes',
      points: [
        '**Regarder** : suivre la file et marquer son entrée avant toute démolition.',
        '**Nommer** : terre, bois mouillé, dalle ou mur chauffé, l’espèce oriente la réparation.',
        '**Appâter** : un gel professionnel que les ouvrières portent à la reine.',
        '**Patienter** : premiers effets en général sous 48 h, plusieurs semaines parfois pour la colonie.',
        '**Refermer** : tuyaux, câbles, seuils et fenêtres, une fois la piste éteinte.',
        '**Compter** : appartement dès 120 € TTC, autres lieux sur devis gratuit ([tarifs fourmis](/tarifs/fourmis)).',
        '**Archiver** : attestation d’intervention et garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Nous citons nos références : Insee pour les logements clichois, encyclopédies pour les espèces, universités américaines pour l’appât, le calfeutrage et les fumigènes. Elles sont regroupées sous les questions, avec leurs liens.',
    interventionNote: 'Une piste traverse déjà le plan de travail ? Les gestes immédiats sont dans [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser). Pour la méthode complète, consultez la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Clichy : à chaque corps de métier son rôle',
      intro: 'Un mur sain est un travail d’équipe. Nous nous occupons de l’insecte ; le plombier, le menuisier et le maçon s’occupent de ce qui l’a laissé passer.',
      items: [
        { t: 'Le technicien : l’appât et le nid', x: 'Il identifie, suit la piste, pose le gel adapté et traite directement une fourmilière accessible. Son but est l’élimination de la colonie, pas un sol propre pour la soirée.' },
        { t: 'Le plombier : la fuite', x: 'Un meuble humide ou une cloison mouillée entretient les dégâts du bois. Réparer l’eau passe avant de remplacer la boiserie.' },
        { t: 'Le menuisier : le bois creusé', x: 'Après le traitement des galeries, il dépose la partie abîmée et vérifie que l’air circule. Une peinture sur un bois mou ne tiendra pas.' },
        { t: 'Le maçon : le joint', x: 'Seuil, pied de mur, dallage : il intervient en dernier, sur un passage devenu inactif et repéré ensemble.' },
        { t: 'Personne : la bombe', x: 'Un aérosol tue les ouvrières visibles et n’atteint pas le nid, explique l’université de Californie. Sur un chantier, il complique aussi la pose du gel.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Clichy : pourquoi nous associer à vos travaux',
      items: [
        { t: 'Un diagnostic utile à l’artisan', x: 'Savoir où passe la file permet d’ouvrir au bon endroit, et moins largement.' },
        { t: 'Des horaires conciliables', x: 'Nous venons aussi en soirée ou le week-end, lorsque le chantier est au calme.' },
        { t: 'Un devis séparé', x: 'Le traitement est chiffré à part et gratuitement, ce qui clarifie les responsabilités de chacun.' },
        { t: 'Un produit posé avec mesure', x: 'Quelques points de gel, appliqués par un technicien Certibiocide, valent mieux qu’un mur imprégné.' },
        { t: 'Une arrivée sans enseigne', x: 'Sur demande, le véhicule est banalisé : vos voisins et vos clients n’en sauront rien.' },
        { t: 'Un justificatif', x: 'L’attestation trouve sa place dans le dossier du bailleur, du syndic ou du commerce.' },
      ],
    },
    attente: {
      titre: 'Avant le technicien à Clichy : ce que l’on prépare, ce que l’on reporte',
      faire: [
        'Tracer un **repère au ruban** autour du point de sortie.',
        'Photographier la zone **avant démolition**, puis après.',
        'Réunir les **dates** prévues par chaque artisan.',
        'Mettre les **denrées** du chantier et du logement en boîte.',
        'Conserver un **échantillon** du bois ou de la sciure.',
      ],
      eviter: [
        'Projeter de la **mousse expansive** dans la fissure.',
        'Repeindre ou **enduire** par-dessus la piste.',
        'Brûler les fourmis au **décapeur thermique**.',
        'Aspirer la **sciure** avant de l’avoir photographiée.',
        'Laisser les **restes de repas** du chantier au sol.',
      ],
      note: 'Si un mur doit absolument être refermé, ménagez une trappe ou une plinthe démontable : ce petit accès évitera d’avoir à le rouvrir.',
    },
    tarifsIntro: 'Le devis clichois dépend de trois choses : l’espèce, le nombre de pièces ou de logements touchés et l’accès au nid. Il est gratuit. Pour un appartement, le traitement commence à 120 € TTC.',
    garantie: {
      titre: 'Fourmis après travaux à Clichy : ce que couvre notre garantie d’un an',
      paras: [
        'La garantie prend en compte les zones où nous avons traité, pour une durée d’un an. Une file qui ressort au même angle, derrière la même plinthe ou au bord de la même fenêtre nous fait revenir. Nous comparons alors la photo du premier jour avec la nouvelle.',
        'Elle ne porte pas sur la qualité du mur, de la menuiserie ou de la plomberie, qui relève des entreprises concernées. Si une fuite reprend ou qu’un joint se rouvre, nous vous le disons, afin que la bonne réparation soit demandée à la bonne personne.',
      ],
    },
    pros: {
      titre: 'Gestionnaires, hôteliers et commerçants de Clichy : intégrer les fourmis au calendrier des travaux',
      intro: 'L’Insee recense à Clichy **14 hôtels** et 1 122 chambres, auxquels s’ajoutent boutiques, bureaux et immeubles gérés. Rénover un lieu qui reste ouvert demande de l’organisation : le traitement contre les fourmis se glisse alors entre deux étapes, sans allonger inutilement le planning.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Une visite avant le remplacement des colonnes d’eau ou le ravalement permet de regrouper les signalements et de traiter les logements touchés tant que les gaines sont ouvertes.' },
        { t: 'Hôtels en rénovation', x: 'Aile par aile, les chambres fermées sont inspectées en même temps que les salles d’eau. Celles qui restent louées sont traitées entre deux clients.' },
        { t: 'Commerces alimentaires', x: 'Contrôle du local nu, puis de la réserve garnie. L’attestation complète les pièces attendues au titre du règlement (CE) 852/2004.' },
        { t: 'Bureaux et foyers', x: 'Le coin repas, les gaines du faux plafond et les plantes sont examinés en dehors de la présence du public, avec des emplacements d’appât tenus hors de portée.' },
      ],
    },
    prevention: {
      titre: 'Un logement clichois rénové et sans fourmis : cinq finitions à réclamer',
      items: [
        { t: 'Une collerette par tuyau', x: 'Sous l’évier, derrière les toilettes, au pied du radiateur : chaque traversée doit être ajustée.' },
        { t: 'Un joint continu sous la fenêtre', x: 'Passez une feuille de papier le long de l’appui ; si elle file dessous, une fourmi le peut aussi.' },
        { t: 'Une trappe de visite', x: 'Elle permet de contrôler un coffrage sans perceuse, année après année.' },
        { t: 'Un bois sec avant peinture', x: 'Une pièce encore humide se remplace ou se laisse sécher. La peinture ne répare pas.' },
        { t: 'Des plantations à distance', x: 'Cour, balcon ou jardin partagé, la terre et le paillage restent à l’écart des façades.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Clichy (92110) : une société de désinsectisation joignable en plein chantier',
      paras: [
        'Un nid mis au jour dans une chambre, une nuée d’ailées au-dessus d’un plancher levé, une réserve alimentaire touchée la veille de l’ouverture : appelez le **07 68 07 72 19**. L’**urgence** se signale de vive voix, tous les jours, soir et week-end compris.',
        'En nous attendant, éloignez enfants et animaux de la zone, posez les outils et ne pulvérisez rien. Votre **exterminateur** pourra observer la colonie telle qu’elle a été découverte, ce qui vaut toutes les descriptions.',
      ],
    },
    mairieNote: 'La ville de Clichy dispose d’un pôle hygiène au sein de ses services de santé : il peut vous orienter si un logement se dégrade et que le propriétaire ne répond pas. Pour de simples fourmis dans un appartement, commencez par le bailleur ou le syndic.',
  },
}

export default fiche
