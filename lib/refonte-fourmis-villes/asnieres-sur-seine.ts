// Fourmis à Asnières-sur-Seine (92600) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (92004) ; Insee, dossier complet RP 2023 (logements, périodes, emménagement, hébergements) ;
// Wikipédia (anciens bras de Seine remblayés, sol sableux humide, demi-sous-sols, cité-jardin de 1934, quartiers, parcs, gares).
// Angle : lire l’immeuble de bas en haut, du demi-sous-sol au pignon, dans une ville posée sur des remblais.
// Voisines avec page fourmis : Gennevilliers, Colombes, Courbevoie, Clichy, Levallois-Perret. Pas de page département.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92004', 'Asnières-sur-Seine')
const INSEE = { label: 'Insee, dossier complet, Asnières-sur-Seine (92004) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92004' }
const WIKI_AS = wiki('Asnières-sur-Seine', 'anciens bras de Seine remblayés, terrains sableux humides et demi-sous-sols, cité-jardin de 1934, quartiers, parcs, transports, toponymie')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Asnières-sur-Seine repose en partie sur d’anciens bras du fleuve comblés, avec du sable humide et des demi-sous-sols près des quais. Pour comprendre une file de fourmis, nous lisons donc votre bâtiment de bas en haut : le sol, le seuil, la cuisine, les gaines, puis les bois du toit. Une fois le nid situé, un gel appât adapté à l’espèce vise la reine.',
  societe: {
    titre: 'Société de désinsectisation à Asnières-sur-Seine (92600) : comprendre le sol pour trouver les fourmis',
    paras: [
      'Sur la rive gauche de la Seine, Asnières loge **93 941 habitants** dans **4,82 km²**, à raison de **19 485 au km²** (geo.api.gouv.fr). Le terrain est plat, et l’homme l’a remanié : Wikipédia rapporte que des bras du fleuve ont été remblayés, effaçant l’île des Ravageurs et l’île Robinson. Près des quais, le sol reste sableux et humide, et les immeubles y ont surtout des demi-sous-sols qui servent de vide sanitaire.',
      'Cette histoire souterraine intéresse une **société de désinsectisation**. Un sable meuble se creuse sans effort, un vide sanitaire se visite rarement, un bois posé au bas d’un mur humide s’abîme. Ailleurs dans la commune, le décor change : maisons de ville, pavillons et immeubles alternent, et le secteur de Bécon-les-Bruyères a été bâti bien avant les quais. Il n’existe donc pas une fourmi asniéroise, mais des nids à chercher à des hauteurs différentes.',
      'Nous intervenons depuis **Saint-Maurice**, chaque jour de la semaine, avec possibilité de rendez-vous le soir ou le week-end. Nos techniciens possèdent le **Certibiocide**. Si l’examen de votre photo écarte la fourmi, nous avons d’autres réponses pour la commune : [puces](/puces/asnieres-sur-seine), [punaises de lit](/punaises-de-lit/asnieres-sur-seine), [guêpes](/destruction-nid-guepes/asnieres-sur-seine) et [frelons](/destruction-nid-frelon/asnieres-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '27,2 %', texte: 'des résidences principales asniéroises ont été achevées avant 1946, soit 11 018 logements (Insee, 2023). Briques jointoyées, planchers de bois, vieilles fenêtres : l’ancien offre des entrées que l’on ne soupçonne pas.', source: INSEE },
    { valeur: '16 754', texte: 'ménages occupent leur logement depuis moins de cinq ans, d’après l’Insee. Une file découverte juste après un emménagement se photographie et se date tout de suite, avant les cartons.', source: INSEE },
    { valeur: '20 ans environ', texte: 'c’est l’espérance de vie d’une reine de fourmi noire des jardins. Une colonie laissée en paix sous une dalle a donc de la mémoire : elle repart au même endroit d’un printemps à l’autre.', source: WIKI_LASIUS },
    { valeur: 'Mai et juin', texte: 'forment la période principale des vols de la fourmi charpentière, qui se prolongent parfois jusqu’en août. C’est le bon moment pour inspecter les fenêtres et les avant-toits.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Asnières-sur-Seine : cinq bâtiments à lire, du quai au pignon',
    intro: 'L’Insee distingue sept grands quartiers : Bécon-Flachat, Champs-Magenta, Alma-Philosophes, Mairie, Grésillons, Renoir-Métro et Nord. Nous les avons parcourus autrement, à partir de ce que l’on voit au pied d’une façade.',
    zones: [
      {
        nom: 'Au ras du fleuve : le parc de l’Île-Robinson et les quais',
        texte: 'Il porte le nom d’une île qui n’existe plus. Sous les platanes du parc, le kiosque se dresse sur une terre battue qui rappelle la nature du sol. Dans les immeubles proches de la Seine, demandez au gardien comment se ventile le demi-sous-sol et s’il est accessible. Une fourmi noire installée contre un mur peut entrer par une aération sans grillage fin. Nous regardons aussi les portes de caves en bois, premières à souffrir de l’humidité.',
        photo: photoVille('asnieres-sur-seine', 'parc-robinson-kiosque.jpg', 'Kiosque à musique octogonal sous de grands platanes, bancs et allées de terre battue au parc de l’Île-Robinson à Asnières-sur-Seine', 'Le **parc de l’Île-Robinson** : près des quais, on commence la recherche des fourmis par les aérations et les portes du demi-sous-sol.', 'G.Garitan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:KioSque_parc_Robinson_1509502.jpg'),
      },
      {
        nom: 'La villa au pignon de bois : regarder aussi en l’air',
        texte: 'Rue de Nanterre, une maison de brique et d’enduit dresse un pignon orné de bois, une tourelle d’ardoise et deux cheminées. Superbe, et exigeante. Sur une villa de ce genre, les pièces de charpente apparentes, les rives de toit et les encadrements reçoivent la pluie de plein fouet. Si une peinture s’écaille et que le bois noircit, la fourmi charpentière peut s’y loger. L’inspection se fait donc du perron jusqu’au grenier, à la lampe, avant de choisir un traitement.',
        photo: photoVille('asnieres-sur-seine', 'maison-rue-de-nanterre.jpg', 'Maison de brique et d’enduit à pignon orné de bois, tourelle coiffée d’ardoise et cheminées de brique, rue de Nanterre à Asnières-sur-Seine', 'Une maison de la **rue de Nanterre** : sur un pignon à décor de bois, l’état de la peinture et des rives se vérifie avant d’incriminer le jardin.', 'Rc1959', 'CC0', 'https://commons.wikimedia.org/wiki/File:Maison_rue_de_Nanterre,_Asni%C3%A8res-sur-Seine..jpg'),
      },
      {
        nom: 'Les Grésillons : brique rouge et pelouses de cité-jardin',
        texte: 'En 1934, des immeubles de brique séparés par des espaces verts ont pris la place d’anciens champs d’épandage, indique Wikipédia. Haies basses, bandes d’herbe et arbres longent encore les façades. L’appartement du rez-de-chaussée y a la verdure sous la fenêtre, celui du quatrième est entouré de paliers et de gaines. À fourmi égale, l’enquête diverge : massif et soupirail en bas, tuyauteries et logements voisins en haut. Le bailleur est notre interlocuteur pour tout ce qui est commun.',
        photo: photoVille('asnieres-sur-seine', 'cite-gresillons-allee.jpg', 'Allée intérieure de la cité-jardin des Grésillons, immeubles de brique et pelouses', 'La **cité-jardin des Grésillons** : au rez-de-chaussée, la haie est à un pas de la fenêtre ; dans les étages, ce sont les gaines qu’il faut suivre.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_jardins_des_Gr%C3%A9sillons_int%C3%A9rieur.jpg'),
      },
      {
        nom: 'La résidence aux massifs soignés : attention au paillage',
        texte: 'Square Gay-Lussac, deux barres claires encadrent une allée bordée de rosiers, de yuccas et de copeaux. L’ensemble est soigné, et c’est justement là qu’un détail compte : un paillage épais collé au mur garde la fraîcheur et masque les pistes. L’université de Californie conseille de l’éloigner des bâtiments. En copropriété, proposez au conseil syndical une bande de gravier entre massif et façade. Elle rend visible la moindre file, sans sacrifier les plantations.',
        photo: photoVille('asnieres-sur-seine', 'residence-gay-lussac.jpg', 'Allée privée entre deux immeubles clairs à balcons et volets roulants, massifs de rosiers et de yuccas, square Gay-Lussac à Asnières-sur-Seine', '**Square Gay-Lussac** : massifs et copeaux au pied des immeubles, un aménagement où l’on gagne à garder le bas des murs dégagé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Gay_Lussac_-_Asni%C3%A8res-sur-Seine_(FR92)_-_2024-04-01_-_1.jpg'),
      },
      {
        nom: 'Le boulevard Voltaire : des commerces sous les logements',
        texte: 'Le quartier des Philosophes, au cœur historique de la ville, est en pleine mutation autour de la place Voltaire. Sur le boulevard, supermarché, agences et boutiques occupent les rez-de-chaussée. Une réserve alimentaire et un appartement séparés par un simple plancher partagent parfois les mêmes tuyaux. Quand une file apparaît au premier étage, nous demandons au commerçant du dessous s’il a vu quelque chose. Traiter les deux côtés le même jour évite de déplacer le problème.',
        photo: photoVille('asnieres-sur-seine', 'boulevard-voltaire.jpg', 'Immeubles et commerces le long du boulevard Voltaire à Asnières-sur-Seine', 'Le **boulevard Voltaire** : entre une boutique et le logement du dessus, une même gaine peut servir de chemin aux fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Voltaire_-_Asni%C3%A8res-sur-Seine_(FR92)_-_2024-04-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Asnières-sur-Seine : quatre espèces, quatre hauteurs dans le bâtiment',
    intro: 'Le lieu où vous voyez la fourmi est déjà un début de réponse. Au sol, au mur, dans le bois ou contre un tuyau chaud, ce n’est pas la même. Mettez une règle ou une pièce à côté d’elle et comparez.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Niveau : **le sol et le seuil**. Longue de **3 à 5 mm**, foncée, elle part d’un massif, d’un trottoir ou d’un muret. Sa colonie réunit de **5 000 à 15 000** membres au fil des saisons. On la voit au bas d’une porte, puis sur le plan de travail, toujours sur la même ligne. Dans une maison de ville asniéroise, la courette et le soupirail sont les deux points que nous contrôlons d’abord.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Asnières, la courette, le soupirail et le seuil sont ses portes d’entrée à vérifier.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Niveau : **les réseaux intérieurs**. Une ouvrière ne dépasse pas **2,5 mm**, sa couleur tire vers le jaune pâle. Il lui faut un **bâtiment chauffé**, du type immeuble, hôpital ou résidence, et elle s’y montre en toute saison. Vous la verrez au bord d’un lavabo, près d’un chauffe-eau, dans un placard mitoyen. Pour la traiter, on ne coupe pas son chemin : on lui laisse emporter l’appât.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : près d’un lavabo ou d’un chauffe-eau, elle suit les tuyaux et se moque du calendrier.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Niveau : **les bois, de la porte de cave au toit**. C’est la géante du lot, **7 à 15 mm** pour les ouvrières. Un bois sain et sec ne l’attire guère ; une pièce **mouillée ou altérée** lui convient. Écoutez, regardez, passez la main sous la moulure : une poudre de sciure en dit plus que la fourmi elle-même. Le traitement vise la galerie, et la réparation du bois vient juste après.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sur une maison à pignon de bois, la sciure tombée au pied du mur guide la recherche.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Niveau : **les pavés et l’herbe rase**. Discrète et brun foncé, elle s’établit entre deux dalles, au bord d’une allée de résidence ou d’une place de stationnement. Elle ne justifie rien tant qu’elle y reste. Un traitement s’envisage si elle entre dans une loge, un hall ou une cuisine en rez-de-jardin, avec un appât au point de passage et un joint à refaire.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, la **fourmi des gazons** : entre deux pavés d’une allée de résidence, on la laisse vivre ; dans le hall, on la traite.' },
      },
    ],
  },
  local: {
    titre: 'Remblais, brique et hivers froids : ce qui guide les fourmis à Asnières-sur-Seine',
    paras: [
      'Le terrain des bords de Seine **bouge** : il suit, écrit Wikipédia, des mouvements périodiques liés au niveau des nappes de l’ancien fond marécageux. Un sol qui travaille finit par ouvrir un joint, décoller une plinthe, fendre un seuil. Rien de grave pour l’immeuble, peut-être, mais une fente très fine laisse passer une ouvrière. Quand la file revient chaque année au même angle de pièce, nous cherchons cette fissure plutôt qu’un manque de ménage.',
      'La **brique** marque le paysage, des petites maisons à la cité-jardin. Elle dure, à condition que ses joints soient entretenus. Un mortier creusé crée de petites loges sèches, orientées au soleil, à portée d’une fenêtre. L’université du Kentucky recommande de suivre les ouvrières jusqu’à leur trou, puis de boucher seuils, fenêtres, passages de tuyaux et de câbles. Sur une façade de brique, on ajoute à la liste les joints situés à hauteur de main.',
      'La ville se renouvelle aussi : **4 734 logements** de plus entre 2017 et 2023 selon l’Insee. Dans l’est, l’ancien site industriel de Seine Est change de fonction ; au nord, les Hauts d’Asnières ont connu une vaste rénovation, avec un jardin public ouvert en 2023. Qui dit chantier dit terre remuée et plantations nouvelles. Une fourmi trouvée dans un logement livré récemment n’est donc pas le signe d’un immeuble mal construit, seulement d’un passage à fermer.',
      'Quant au rythme de l’année, il se devine depuis la fenêtre. L’hiver froid met les colonies du dehors au ralenti, le printemps les relance, l’été voit sortir les ailés. À l’intérieur, le chauffage efface ces repères pour la fourmi pharaon. Si vous tenez un simple carnet, date, pièce, nombre approximatif, vous nous donnez l’information la plus utile de toutes : la régularité. Notre article sur [la vie d’une fourmilière](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) complète ce calendrier.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Asnières-sur-Seine (92600) : quatre étapes, un étage à la fois',
    etapes: [
      { t: 'Identifier sans se déplacer', x: 'Une photo nette, le lieu, la hauteur à laquelle vous voyez la file : WhatsApp suffit pour un premier avis et un devis gratuit. Le traitement d’un appartement est proposé **dès 120 € TTC**. Villa, jardin, boutique ou copropriété : le montant figure sur un devis préparé d’après vos images ([grille des tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Inspecter de bas en haut', x: 'Demi-sous-sol, soupiraux, courette, seuil, cuisine, salle d’eau, combles si besoin. Le technicien garde la file intacte et cherche l’endroit où elle quitte la pièce. Dans une copropriété, il vous dit s’il faut ouvrir une gaine ou un local commun avec le syndic.' },
      { t: 'Nourrir la colonie avec l’appât', x: 'On dépose un **gel appât professionnel** correspondant à l’espèce, par petites touches, sur le trajet. Les ouvrières le transportent, le distribuent, et la reine est atteinte à son tour. C’est la voie la plus sûre vers l’élimination de la colonie. Un nid ouvert dans un bois ou sous un pavé reçoit un traitement direct.' },
      { t: 'Boucher, revoir, attester', x: 'Les premiers effets se constatent en général sous **48 h**. Les passages repérés sont colmatés, un contrôle a lieu, un second passage suit si besoin. Vous disposez d’**un an de garantie** sur les zones traitées et, à votre demande, d’une attestation pour un propriétaire, une copropriété ou un contrôle sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Asnières-sur-Seine (92600) : cinq situations types, de la cave au grenier',
    cas: [
      { t: 'Situation type au demi-sous-sol', x: 'Une buanderie à moitié enterrée, une petite fenêtre haute, une file noire qui descend le mur. Le nid se trouve sans doute à l’extérieur, au niveau de la terre. On traite le bord de la fenêtre, puis on pose un grillage fin et l’on déplace la pile de linge qui touchait la paroi.' },
      { t: 'Situation type au rez-de-chaussée', x: 'Cuisine sur courette, porte-fenêtre qui frotte, gamelle du chat à un mètre. Les ouvrières viennent pour les croquettes. Un appât au ras du seuil, une gamelle relevée entre les repas et une barre de seuil remplacée suffisent à rompre l’habitude.' },
      { t: 'Situation type dans les étages', x: 'De minuscules fourmis pâles sortent derrière un lavabo, au moment où le chauffage tourne à plein. On vérifie l’étage du dessus et celui du dessous. Si l’espèce est la pharaon, le syndic reçoit notre avis pour qu’un traitement englobe toute la colonne.' },
      { t: 'Situation type sous les toits', x: 'Dans une chambre mansardée, de grosses fourmis longent une poutre après un orage. Une tuile déplacée a laissé l’eau entrer. Notre exterminateur localise les galeries et les traite, puis le couvreur répare. Dans l’ordre inverse, on refermerait le toit sur une colonie vivante.' },
      { t: 'Situation type le jour de l’emménagement', x: 'Les cartons arrivent, une file aussi, le long de la plinthe du salon. On la photographie avec la date, on l’ajoute à l’état des lieux ou on l’envoie au propriétaire, puis on demande un devis. Les meubles restent un peu à l’écart du mur, le temps du traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Asnières-sur-Seine : quand le propriétaire, l’occupant ou la copropriété doit agir',
    paras: [
      'Tout part de l’origine. L’article 6 de la loi du 6 juillet 1989 oblige le bailleur à délivrer un logement **décent**, ce qui exclut les nuisibles et les parasites selon service-public.fr. Des fourmis déjà installées à la remise des clés, ou entrées par un défaut du bâti, concernent donc le propriétaire. Les **23 597 ménages locataires** de la commune ont intérêt à consigner leurs constats dès l’arrivée.',
      'Cour, gaine, cave commune, massif de résidence : ces espaces se gèrent en **copropriété**. Un copropriétaire peut demander au syndic d’inscrire la question à l’ordre du jour. Le locataire, lui, passe par son bailleur. À savoir : la désinsectisation des parties communes fait partie des charges qui peuvent être répercutées sur l’occupant.',
      'Vous êtes propriétaire occupant d’une maison ? La décision vous revient, et le devis gratuit vous aide à la prendre. Si un mur mitoyen est en cause, montrez au voisin où passe la file avant de parler d’argent. Pour un litige avec un bailleur, l’**ADIL** et le conciliateur de justice sont deux recours simples. Voir aussi [nuisibles : qui règle la facture](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien prévoir pour faire traiter des fourmis à Asnières-sur-Seine ?', a: 'Pour un appartement, à partir de **120 € TTC**. Pour une villa, un jardin, une boutique ou une copropriété, le montant est donné sur devis. Vous l’obtenez gratuitement en envoyant deux ou trois photos. Les critères pris en compte sont expliqués sur la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Mon immeuble proche de la Seine a un demi-sous-sol : est-ce par là que les fourmis entrent ?', a: 'C’est une piste sérieuse, à confirmer sur place. Cet espace touche la terre, il est ventilé par des ouvertures et peu surveillé. Suivez la file au rez-de-chaussée : si elle disparaît au bas du mur donnant sur l’extérieur, parlez-en au syndic pour que nous puissions y accéder.' },
    { q: 'Une fissure revient chaque année au même endroit et les fourmis avec : que faire ?', a: 'Faites les choses dans l’ordre : traiter la colonie, attendre qu’il n’y ait plus de passage, puis reboucher avec un matériau souple. Un enduit rigide risque de se rouvrir si le support bouge. Si la fissure s’élargit, demandez l’avis d’un professionnel du bâtiment, car ce n’est plus une affaire d’insectes.' },
    { q: 'Peut-il y avoir un nid dans un mur de brique ?', a: 'Oui, dans un joint creusé plutôt que dans la brique elle-même. On le repère aux allées et venues autour d’un même point, par temps doux. L’appât est posé à proximité, puis le joint est repris une fois la colonie éteinte. Inutile de rejointoyer toute la façade pour un seul trou.' },
    { q: 'Je viens d’acheter une maison ancienne près de Bécon : que contrôler en premier pour les fourmis ?', a: 'Les bois exposés à la pluie, les seuils, la courette et le tour des tuyaux. Tapotez les appuis de fenêtre : un son creux ou une surface molle mérite un examen. Cherchez aussi de la sciure dans les combles. Faites ce tour avant de repeindre, car une couche neuve cache les indices.' },
    { q: 'Le locataire de la cité-jardin doit-il traiter lui-même le massif sous sa fenêtre ?', a: 'Non, un massif collectif se signale au bailleur ou au gardien. Répandre un insecticide dans un espace partagé expose les enfants et les animaux qui y jouent. Occupez-vous de votre rebord de fenêtre et de la nourriture à portée ; l’entretien extérieur se décide avec le gestionnaire.' },
    { q: 'Les fourmis peuvent-elles passer du commerce au logement situé au-dessus ?', a: 'Oui, si une gaine ou un tuyau traverse le plancher sans collerette. Prévenez le commerçant sans l’accuser : la piste peut aussi descendre de chez vous. Une visite des deux locaux le même jour permet de voir où se trouve la source et de poser l’appât au bon étage.' },
    { q: 'Le parc Voyer-d’Argenson ou les squares voisins sont-ils responsables de mes fourmis ?', a: 'Peu probable. Les colonies d’un parc vivent sur place, où elles sont utiles au sol. Celle qui visite votre cuisine niche dans un rayon bien plus court : courette, pied de mur, bac de balcon. Cherchez autour de la maison avant de regarder de l’autre côté de la rue.' },
    { q: 'Que vaut une ligne de craie, de talc ou de cannelle devant la porte ?', a: 'Au mieux, elle dévie la file quelques heures. Les ouvrières contournent l’obstacle et la colonie continue de vivre. Pire, vous perdez la trace qui aurait mené au nid. Si vous tenez à agir avant notre venue, contentez-vous de retirer la nourriture et de photographier le trajet.' },
    { q: 'Ma chambre mansardée a une poutre qui perd de la sciure : est-ce forcément des fourmis ?', a: 'Pas forcément, d’autres insectes attaquent le bois. La fourmi charpentière laisse une sciure mêlée de débris au pied d’une fente, et l’on finit par voir de grandes ouvrières le soir. Recueillez un peu de poudre, photographiez la poutre et envoyez le tout : nous vous dirons si le cas relève de notre métier.' },
    { q: 'Des fourmis dans les toilettes ou sous la douche, pourquoi là ?', a: 'Elles y trouvent de l’eau et un accès discret autour des évacuations. Un joint de receveur fatigué suffit. L’espèce change la suite : noire, elle vient sans doute de l’extérieur ; jaune et minuscule, elle circule dans l’immeuble. Essuyez les flaques, mais ne versez pas de javel dans le trou.' },
    { q: 'Faut-il déplacer les meubles avant le traitement ?', a: 'Seulement ceux qui cachent la file. Écartez-les d’une largeur de main pour que le technicien passe. Ne videz pas toute la cuisine : l’appât se pose dans des fentes et derrière les plinthes, pas sur la vaisselle. Il vous indiquera ce qui doit rester en place ensuite.' },
    { q: 'Le gel est-il visible une fois posé ?', a: 'À peine. Ce sont de petites gouttes, glissées dans des angles et des interstices. Elles ne coulent pas et n’imposent pas d’aérer pendant des heures. Si un point se trouve sur un passage de main, dites-le : le technicien le déplacera vers un endroit plus abrité.' },
    { q: 'Je vois plus de fourmis le lendemain de la pose, est-ce un échec ?', a: 'Non, un regroupement autour des gouttes montre que l’appât plaît. Laissez-les emporter leur charge. La diminution suit, en général sous 48 h, puis s’accentue dans les jours d’après. En revanche, si aucune fourmi ne touche au gel, prévenez-nous : il faudra revoir l’emplacement ou le choix du produit.' },
    { q: 'Un fumigène dans la cave réglerait-il la question ?', a: 'Non. L’université du Kentucky indique que ces diffuseurs n’atteignent pas les insectes cachés. La fumée se dépose sur les surfaces, tandis que la fourmilière reste à l’abri dans le sol ou le mur. Vous auriez un local à nettoyer et la même file au bout de quelques jours.' },
    { q: 'Que se passe-t-il si une autre espèce apparaît pendant l’année de garantie ?', a: 'La garantie d’un an concerne les zones traitées et la fourmi identifiée lors de l’intervention. Une espèce différente suppose un autre appât et un autre diagnostic. Envoyez une photo avant de vous inquiéter : nous vérifions gratuitement s’il s’agit de la même, puis nous vous disons ce qui est couvert.' },
    { q: 'Puis-je vous joindre un dimanche soir pour une urgence fourmis ?', a: 'Oui, au **07 68 07 72 19**. Nous sommes disponibles sept jours sur sept, soirée comprise. Dites où sont les fourmis, qui vit dans le logement et si quelque chose a été pulvérisé. Nous vous indiquons les premiers gestes et fixons ensemble un rendez-vous.' },
    { q: 'Une copropriété peut-elle demander un seul devis pour tout l’immeuble ?', a: 'Oui, et c’est la bonne formule quand plusieurs lots sont touchés. Le syndic nous transmet la liste des étages concernés, nous visitons les communs et nous chiffrons l’ensemble. Chaque occupant sait à l’avance ce qu’il doit dégager. Une attestation est remise au gestionnaire après l’intervention.' },
    { q: 'Allez-vous aussi à Gennevilliers, Clichy ou Courbevoie pour des fourmis ?', a: 'Oui. Autour d’Asnières, consultez [Gennevilliers](/fourmis/gennevilliers), [Colombes](/fourmis/colombes), [Courbevoie](/fourmis/courbevoie), et sur l’autre rive [Clichy](/fourmis/clichy) et [Levallois-Perret](/fourmis/levallois-perret). Nous nous rendons aussi à Bois-Colombes. Le détail de nos méthodes se trouve sur [traitement des fourmis](/services/fourmis).' },
    { q: 'Comment être certain qu’il s’agit bien d’une fourmi ?', a: 'Trois indices : une taille étranglée, des antennes en coude et un déplacement en file. Un insecte plat et rapide qui fuit la lumière n’en est pas une. Notre [aide à l’identification](/identifier-nuisible) propose des images, et vous pouvez toujours nous envoyer la vôtre.' },
  ],
  faqComplete: true,
  sources: [
    GEO, INSEE, WIKI_AS, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS,
    KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Asnières-sur-Seine (92600) : le mémo en 7 points',
      points: [
        '**Où regarder** : le bas des murs et les soupiraux, puis les tuyaux, puis les bois du toit.',
        '**Quand s’alerter** : une fourmi claire en hiver, des ailés dans une pièce, de la sciure sous une poutre.',
        '**Combien** : appartement dès 120 € TTC, le reste sur devis gratuit d’après photo.',
        '**Comment** : gel appât professionnel sur la piste, traitement direct du nid s’il est accessible.',
        '**Combien de temps** : un effet en général sous 48 h, plusieurs semaines pour une grosse colonie.',
        '**Et après** : colmatage des entrées et garantie d’un an sur les zones traitées.',
        '**Qui appeler** : le 07 68 07 72 19, tous les jours, soirs et week-ends compris.',
      ],
    },
    barometre: 'Aucun chiffre de cette page n’est estimé par nos soins : l’Insee pour les logements, des universités et des encyclopédies pour les insectes, avec les liens en bas de page. Les portraits détaillés des espèces sont réunis sur [notre page fourmis](/fourmis).',
    interventionNote: 'Vous entendez gratter dans le plancher ? Une fourmi ne fait pas ce bruit. Regardez plutôt notre page [dératisation à Asnières-sur-Seine](/deratisation/asnieres-sur-seine). Pour tout ce qui touche à l’appât et au nid, la référence est la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Asnières-sur-Seine : cinq outils et leur juste place',
      intro: 'Nous n’arrivons pas avec une solution unique. Selon la hauteur du nid et la matière qui l’abrite, tel outil sert et tel autre reste dans le véhicule.',
      items: [
        { t: 'La lampe et le miroir', x: 'Sous un évier, derrière un bâti de douche ou dans un soupirail, voir la file vaut mieux que la supposer. Cette étape décide de tout le reste.' },
        { t: 'Le gel, pour la colonie', x: 'Il convient dès que le nid est caché. Son efficacité tient à l’échange de nourriture entre fourmis : ce que l’ouvrière avale, elle le partage au nid, reine comprise.' },
        { t: 'Le traitement ciblé, pour le nid visible', x: 'Pavé descellé, bois creusé, dessous de bac : le produit est appliqué dans le nid, pas autour. Les abords et les plantations ne sont pas arrosés pour rien.' },
        { t: 'Le mastic et la grille', x: 'Après l’extinction de la file, un joint souple au seuil et un grillage serré sur l’aération ferment la voie. Un vide sanitaire doit rester ventilé : on grillage, on ne bouche pas.' },
        { t: 'Le sécateur et la pelle', x: 'Écarter un rosier du mur ou retirer un paillage épais relève de vous ou du jardinier. L’université de Californie range ce geste parmi les mesures utiles contre les intrusions.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation pour vos fourmis à Asnières : ce que cela change',
      items: [
        { t: 'Un regard d’ensemble', x: 'Du sous-sol au grenier, nous reconstituons le trajet au lieu de traiter la seule pièce visible.' },
        { t: 'Des produits professionnels', x: 'Ils sont appliqués par des techniciens Certibiocide, à la dose et à l’endroit utiles.' },
        { t: 'Une réponse franche', x: 'Si le problème est une fuite ou une toiture, vous l’apprenez avant de payer un traitement inutile.' },
        { t: 'Un tarif annoncé', x: 'Vous acceptez un devis gratuit, puis nous intervenons, dans cet ordre.' },
        { t: 'Un voisinage préservé', x: 'Un véhicule banalisé peut être demandé, et l’appât ne dégage ni fumée ni brouillard.' },
        { t: 'Une année couverte', x: 'Les zones traitées sont garanties douze mois.' },
      ],
    },
    attente: {
      titre: 'Fourmis chez vous à Asnières : que faire d’ici notre passage, et que laisser de côté',
      faire: [
        'Suivre la file **vers le bas**, jusqu’au mur extérieur ou au tuyau.',
        'Demander l’accès au **demi-sous-sol** ou à la cave commune.',
        'Relever la **gamelle** et essuyer l’eau autour des éviers.',
        'Photographier **fissures, sciure et aérations**.',
        'Lister les **produits** déjà employés, même anciens.',
      ],
      eviter: [
        'Obstruer une **aération** du vide sanitaire.',
        'Gratter un **bois creusé** pour voir ce qu’il contient.',
        'Répandre du **talc ou de la craie** sur le trajet.',
        'Poser un **répulsif parfumé** à côté de la file.',
        'Repeindre la **plinthe** avant le diagnostic.',
      ],
      note: 'Des ailés sont sortis d’un coup ? Lisez [fourmis volantes : d’où viennent-elles](/blog/fourmis-volantes-maison) avant de tout asperger.',
    },
    tarifsIntro: 'Notre devis reflète la hauteur du chantier : un seuil et une cuisine demandent peu, une villa à inspecter de la cave aux combles davantage. Précisez le type de bâtiment, l’étage et les endroits où la file apparaît.',
    garantie: {
      titre: 'Fourmis revenues à Asnières-sur-Seine : la garantie d’un an en clair',
      paras: [
        'Notre engagement dure **un an** et porte sur les zones traitées. Une file de la même espèce réapparaît au seuil où nous avons posé l’appât ? Vous nous prévenez, nous revenons. Il n’est pas nécessaire d’attendre qu’elle grossisse : trois ouvrières photographiées au même endroit suffisent à ouvrir la discussion.',
        'Pour que le résultat tienne, deux choses dépendent de vous. La première est de laisser l’appât agir, sans aérosol ni nettoyage à cet endroit. La seconde est de faire réparer ce que nous avons signalé, seuil fendu, bois mouillé ou grille absente. Une colonie voisine profite toujours d’une porte restée ouverte.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences et bureaux asniérois : un traitement des fourmis réglé sur vos horaires',
      intro: 'Boutiques du boulevard Voltaire, bureaux des nouveaux quartiers de l’est, 939 places en résidences de tourisme et assimilées (Insee) : l’activité ne s’arrête pas pour une fourmi.',
      items: [
        { t: 'Boutiques alimentaires', x: 'Nous examinons la réserve, les cartons ouverts et le bas du rideau. Le gel se place loin des produits exposés. L’attestation montre que le risque est suivi, comme le demande le règlement (CE) 852/2004.' },
        { t: 'Résidences de tourisme', x: 'Un client signale trois fourmis près de la kitchenette : on contrôle aussi le logement mitoyen. L’intervention se glisse entre un départ et une arrivée, sans immobiliser l’étage.' },
        { t: 'Bureaux et ateliers', x: 'Les plantes en pot et la salle de pause sont nos deux premières étapes. Un passage tôt le matin ou en fin de journée laisse les postes de travail libres.' },
        { t: 'Conseils syndicaux', x: 'Nous vous aidons à distinguer ce qui relève d’un lot privé, d’un massif ou d’une gaine, afin que le devis porte sur la source et non sur les symptômes.' },
      ],
    },
    prevention: {
      titre: 'Empêcher le retour des fourmis à Asnières-sur-Seine : l’entretien, saison par saison',
      items: [
        { t: 'En février', x: 'Passez les seuils et les plinthes en revue : un joint se refait mieux avant la reprise des colonies.' },
        { t: 'En avril', x: 'Taillez ce qui touche la façade et amincissez le paillage près des murs.' },
        { t: 'En juin', x: 'Surveillez combles, poutres et fenêtres au moment des vols de la charpentière.' },
        { t: 'En septembre', x: 'Nettoyez les gouttières et regardez si un bois de rive reste foncé après la pluie.' },
        { t: 'Toute l’année', x: 'Bocaux fermés, évier sec le soir, poubelle à couvercle : la cuisine perd son intérêt.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Asnières-sur-Seine (92600) : quand appeler sans attendre lundi',
      paras: [
        'Il y a **urgence** quand la file atteint le lit d’un nourrisson, une personne alitée ou des aliments destinés à la vente, ou quand des ailés jaillissent d’une cloison. Le numéro est le **07 68 07 72 19**, sept jours sur sept, soir et week-end inclus.',
        'Pendant l’appel, nous vous demandons une photo, puis nous vous guidons : déplacer le lit du mur, isoler la nourriture, fermer la porte de la pièce. N’utilisez pas d’aérosol, même si la tentation est forte. Il ferait fuir les ouvrières dont nous avons besoin pour remonter au nid.',
      ],
    },
    mairieNote: 'Pour des fourmis dans un parc, un square ou une rue, contactez la mairie d’Asnières-sur-Seine. Pour un appartement ou une cour de résidence, écrivez d’abord au propriétaire, au bailleur ou au syndic, en gardant une copie datée.',
  },
}

export default fiche
