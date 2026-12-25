// Mites à Paris 1er (25/12/2026). Angle : les indices ; ce que prouve chaque trace (aile, fil, étui, grain, trou) et ce qu’elle ne prouve pas.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-1.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75101', 'Paris 1er Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une aile sur le rebord de l’évier, un fil dans le muesli, un grain bleu marine sous un manteau bleu marine : une mite signe toujours son passage. Du Louvre aux Halles, nous lisons ces indices, nous remontons jusqu’aux larves et nous traitons l’endroit où elles mangent, cuisine ou penderie.',
  societe: {
    titre: 'Société de désinsectisation à Paris 1er (75001) : lire les traces avant de traiter les mites',
    paras: [
      'On nous appelle pour un papillon. Or le papillon est l’indice le plus voyant et le moins bavard : il vole, il se pose loin de son point de départ, il meurt derrière un radiateur. Un **fil de soie** dans un paquet ou une **crotte de la couleur du tissu** sous un lainage en disent bien davantage, parce que la larve les a laissés sur place. Notre **société de désinsectisation** part de ces preuves discrètes. Elles désignent l’espèce, puis l’adresse exacte du foyer.',
      'Deux signatures reviennent. Celle de la **mite alimentaire**, ou pyrale des fruits secs, se lit dans la farine, les noix, le chocolat ou les croquettes. Celle de la **mite des vêtements** se lit sur la laine, la soie, la fourrure, la plume et le feutre. Elles n’ont en commun que le mot « mite » et l’habitude d’envoyer leurs propriétaires fouiller au mauvais endroit. Une photo nette, reçue sur WhatsApp, suffit en général à les départager et à choisir le traitement.',
      'Le 1er arrondissement réunit **15 114 habitants** sur **1,83 km²** (Insee), avec le Louvre, les Tuileries et les Halles pour voisins de palier. Les techniciens **Certibiocide** que nous y envoyons partent de Saint-Maurice, tous les jours, dimanche compris et sans supplément. Si vos traces ne ressemblent à rien de ce qui suit et que l’insecte détale au ras du carrelage, ouvrez plutôt notre page [cafards à Paris 1er](/cafards/paris-1).',
    ],
  },
  chiffres: [
    { valeur: '15 114', texte: 'habitants dans le 1er, sur 1,83 km². Peu de logements, donc, mais des immeubles où l’appartement partage ses murs avec un commerce ou un hôtel.', source: GEO },
    { valeur: '137', texte: 'commerces et services pour 1 000 habitants, contre 28 en moyenne à Paris : la réserve d’une boutique n’est jamais loin d’une cuisine.', source: wiki('1er arrondissement de Paris', 'commerce, quartiers, jardins, hôtels') },
    { valeur: '7 à 10 mm', texte: 'la taille d’une mite des vêtements. Un reflet doré de cette longueur, au fond d’un placard sombre, est un indice sérieux.', source: WIKI_TINEOLA },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion chez la mite alimentaire : l’œuf ne se remarque pas, la larve qui en sort laisse déjà des fils.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Paris 1er : cinq secteurs, cinq indices à ne pas manquer',
    intro: 'Le 1er compte quatre quartiers administratifs, Saint-Germain-l’Auxerrois, les Halles, Palais-Royal et Place-Vendôme, plus la pointe ouest de l’île de la Cité. À chaque secteur nous associons une trace précise, celle que son bâti invite à chercher en premier.',
    zones: [
      {
        nom: 'Les Halles et la Canopée : la poussière au fond d’un carton',
        texte: 'Sous la **Canopée**, le Forum des Halles superpose commerces, restaurants et niveaux souterrains. Dans une réserve sans fenêtre, le papillon passe inaperçu. L’indice se trouve au fond des **cartons** : poudre collée, grumeaux, soie qui relie deux sachets. Pour un rayon de vêtements, c’est l’épaule d’un manteau en laine qu’il faut retourner. Nous ouvrons donc les emballages du bas de la pile, ceux que l’on déplace en dernier.',
        photo: photoVille('paris-1', 'canopee-des-halles.jpg', 'La Canopée des Halles et les niveaux ouverts du Forum', 'La **Canopée des Halles** : dans une réserve en sous-sol, la trace des mites se cherche au fond des cartons, pas en l’air.', 'xiquinhosilva', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Canop%C3%A9e_des_Halles,_Paris_(36551928931).jpg'),
      },
      {
        nom: 'Saint-Eustache et la rue Montmartre : le fil dans le sachet',
        texte: 'Le **marché Saint-Eustache** se tient rue Montmartre, à deux pas de l’église et du jardin Nelson-Mandela. Noix, semoule ou farine grossière : ces denrées comptent parmi celles que la mite alimentaire recherche, où qu’on les achète. L’indice à connaître est un **voile soyeux** entre les grains, visible en inclinant le sachet vers la fenêtre. Pas de fil, pas de grumeau ? Versez malgré tout le contenu dans un bocal, vous pourrez le surveiller à travers le verre.',
        photo: photoVille('paris-1', 'saint-eustache.jpg', 'Le chevet et les toits de l’église Saint-Eustache au-dessus des arbres', 'L’**église Saint-Eustache** : au retour du marché, inclinez les sachets à la lumière, un voile de soie trahit la mite alimentaire.', 'Edhral', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Saint-Eustache-20101019-001.jpg'),
      },
      {
        nom: 'Le Palais-Royal : le trou près de la couture',
        texte: 'Le jardin du **Palais-Royal** est cerné de galeries, de commerces et d’immeubles anciens. Dans un appartement où l’on conserve de belles étoffes, l’indice se cache **au col, sous un revers ou le long d’une couture**, trois endroits que les larves de la mite des vêtements affectionnent. Un trou isolé au milieu du dos peut avoir une autre cause : accroc, brûlure, usure. Nous examinons le tissu à la loupe avant de prononcer le mot « mite ».',
        photo: photoVille('paris-1', 'palais-royal.jpg', 'Une allée bordée d’arbres taillés et les galeries du jardin du Palais-Royal', 'Le **Palais-Royal** : sur une belle étoffe, le premier trou de mite se cherche au col, au revers et le long des coutures.', 'Gerda Arendt', 'CC0', 'https://commons.wikimedia.org/wiki/File:Jardin_du_Palais-Royal,_Paris.jpg'),
      },
      {
        nom: 'Place Vendôme et marché Saint-Honoré : la moquette qui se dégarnit',
        texte: 'Entre la **place Vendôme**, la rue Saint-Honoré et la place du **Marché-Saint-Honoré**, hôtels, bureaux et boutiques côtoient les logements. Si le sol est couvert de laine, l’indice est une **bande plus rase** le long de la plinthe ou sous un meuble lourd. Elle peut passer pour de l’usure ; mais l’usure se voit là où l’on marche, et la larve travaille là où personne ne passe. La nuance suffit à orienter toute une visite.',
        photo: photoVille('paris-1', 'marche-saint-honore.jpg', 'La façade de verre de la place du Marché-Saint-Honoré, à côté d’un immeuble ancien', 'La **place du Marché-Saint-Honoré** : une moquette de laine usée sous un meuble, là où nul ne marche, évoque des larves de mites.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1040427_Paris_Ier_place_du_March%C3%A9-Saint-Honor%C3%A9_rwk.JPG'),
      },
      {
        nom: 'Place Dauphine et pointe de la Cité : le cocon au ras du plafond',
        texte: 'Sur l’**île de la Cité**, les façades anciennes de la place Dauphine regardent le Pont-Neuf. Dans une petite cuisine sur cour, levez les yeux : un **fuseau blanchâtre** logé dans l’angle du mur et du plafond indique qu’une larve a fini son repas et l’a quitté. Il ne montre donc pas où elle a mangé, seulement qu’elle a grimpé. Notre technicien suit le mur en sens inverse, jusqu’à la denrée.',
        photo: photoVille('paris-1', 'place-dauphine.jpg', 'Les façades anciennes et les arbres de la place Dauphine', 'La **place Dauphine** : dans une cuisine ancienne, un cocon au plafond signale un aliment infesté plus bas.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_Place_Dauphine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Paris 1er : quatre pièces à conviction pour nommer votre mite',
    intro: 'Comparez ce que vous avez sous les yeux à ces quatre images. Il manque toujours un détail sur une photo de téléphone ; envoyez-nous la vôtre, l’identification ne coûte rien.',
    items: [
      {
        nom: 'L’aile en deux teintes : une pyrale vivante',
        texte: 'Premier critère, la **coupure de couleur**. Près de la tête, l’aile de la mite alimentaire est d’un gris clair ; vers la pointe, elle vire au cuivre. Aucun reflet uni, aucune hésitation possible quand l’insecte est posé de profil. Cette preuve établit l’espèce, et donc la pièce à fouiller. Elle n’établit pas l’étagère : la femelle a pu traverser le salon avant de s’arrêter là.',
        photo: { ...PH_PYRALE, legende: 'Pièce n° 1, la **mite alimentaire** : une aile coupée en deux teintes, grise puis cuivrée.' },
      },
      {
        nom: 'Le papillon mort : une preuve à conserver',
        texte: 'Trouvé dans un luminaire ou derrière un bocal, il a perdu son éclat mais pas sa frontière claire et sombre. Ne le jetez pas, **scotchez-le sur une feuille** avec la date et le lieu. Un seul cadavre ancien ne prouve pas une infestation en cours. Trois en une semaine, au même endroit, changent tout à fait la lecture.',
        photo: { ...PH_PLODIA, legende: 'Pièce n° 2, une **mite alimentaire morte** : ternie, mais encore identifiable grâce à ses deux couleurs.' },
      },
      {
        nom: 'L’éclair doré : la mite des vêtements',
        texte: 'Vous écartez deux cintres et quelque chose de **doré** glisse vers le noir. Ce comportement est déjà un indice, car cette espèce fuit la clarté au lieu de tourner autour d’une ampoule. L’adulte ne se nourrit pas et n’a rien abîmé. Il désigne en revanche un placard où des larves blanc crème, longues de 1,3 cm au plus, ont toutes les chances de se trouver.',
        photo: { ...PH_TINEOLA, legende: 'Pièce n° 3, la **mite des vêtements** : petite, dorée, toujours en route vers l’ombre.' },
      },
      {
        nom: 'La laine rongée et ses grains colorés',
        texte: 'Voici la preuve la plus solide. Des fibres coupées, des **plaques ou des tubes de soie**, et des grains qui ont pris la teinte du vêtement : rouges sur un pull rouge, gris sur un tapis gris. Ces trois éléments réunis signent la mite des vêtements. Des mues velues sans la moindre soie renvoient au contraire à l’anthrène, un petit coléoptère qui aime les mêmes lainages.',
        photo: { ...PH_DEGATS, legende: 'Pièce n° 4, le **dégât sur laine** : fibres coupées et grains sombres, la signature des larves.' },
      },
    ],
  },
  local: {
    titre: 'Ce que les traces de mites racontent dans un logement du 1er arrondissement',
    paras: [
      'Un indice répond à trois questions : **qui, où, depuis quand**. Le « qui » se règle vite. Le « où » demande de distinguer la trace mobile de la trace fixe. Papillon, larve en promenade et cocon sont mobiles, ils se trouvent là où l’insecte est allé. Soie dans la farine, étui sur un tapis et grains sous un pull sont fixes, ils se trouvent là où il a mangé. Un traitement qui suit les premières sans chercher les secondes arrose des murs.',
      'Le « depuis quand » est plus délicat. L’université du Kentucky rappelle que **plus on voit d’insectes, plus l’infestation est ancienne**. Un papillon isolé en décembre, dans une cuisine à 20 °C, peut venir d’un paquet acheté à l’automne. Une dizaine par semaine laisse penser que plusieurs générations se sont succédé. Côté textiles, le cycle dure d’un mois à deux ans, si bien qu’un trou découvert ce matin a pu être commencé il y a longtemps.',
      'Le bâti du 1er complique la lecture sur un point. Avec **2 936 locaux commerciaux en rez-de-chaussée** (Wikipédia), un appartement du premier étage peut se trouver juste au-dessus d’un restaurant ou d’un magasin de prêt-à-porter. Un papillon chez vous ne prouve pas que le foyer y soit, et l’inverse vaut aussi pour le commerçant. Nous comparons les traces **fixes** des deux côtés du plancher avant de désigner une origine.',
      'Enfin, l’absence de trace n’est pas une preuve d’absence. Une penderie sombre, un tapis épais ou un double fond de tiroir se taisent tant qu’on ne les déplace pas. Si un logement reste fermé une partie de l’année, personne n’est là pour voir le premier papillon, et la découverte se fait en une fois. Une petite inspection au retour, lampe en main, vaut mieux qu’un placard refermé trop vite.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 1er (75001) : de l’indice au foyer, en quatre étapes',
    etapes: [
      { t: 'Vous envoyez la preuve', x: 'Papillon, fil, grain, trou : photographiez de près, puis de loin pour situer. Nous donnons un nom à l’insecte et un prix à la visite, **dès 120 € TTC pour une pièce**. Au-delà, ou pour un local professionnel, le devis est gratuit ([grille de prix mites](/tarifs/mites)).' },
      { t: 'Nous relevons les traces fixes', x: 'Le technicien ouvre les paquets, retourne les revers, soulève les tapis et éclaire les angles en lumière rasante. Chaque trace est classée : ancienne ou récente, passage ou repas. À la fin de ce relevé, le foyer tient dans un périmètre de quelques étagères ou de quelques cintres.' },
      { t: 'Nous traitons le lieu du repas', x: 'La source sort de la pièce en sac clos. L’**aspiration** enlève larves, œufs et cocons, la **vapeur sèche** suit sur les surfaces qui l’acceptent, le **froid** prend en charge les textiles délicats. Un insecticide professionnel peut compléter dans les fentes, jamais au contact d’un aliment, d’un vêtement ou de la literie.' },
      { t: 'Nous nettoyons, puis nous guettons', x: 'Effacer les anciennes traces a une utilité : toute nouvelle marque devient parlante. Des **pièges à phéromones** complètent la surveillance en retenant les mâles. Attestation sur demande, **garantie 1 an**, et un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 1er (75001) : cinq situations types, relues à partir des traces',
    cas: [
      { t: 'Un papillon chaque soir, aucun paquet suspect', x: 'Imaginons une cuisine impeccable près des Halles, où tout a été ouvert et contrôlé. Reste ce que l’on ne considère pas comme de la nourriture : un bouquet d’épis séchés, les graines destinées aux oiseaux, un sachet de thé en vrac. La soie se trouve là. L’objet part, les fentes voisines sont aspirées, et le piège confirme la suite.' },
      { t: 'Le manteau de laine percé au revers', x: 'Dans ce cas type, le reste de la penderie paraît intact. Nous retournons chaque pièce de laine et de soie, puis nous regardons le sol du placard : des grains de plusieurs couleurs y révéleraient plusieurs vêtements atteints. Le tri se fait sur cette base, et le traitement porte sur les parois, la barre et les plinthes.' },
      { t: 'La moquette d’une chambre d’hôtel', x: 'Supposons une bande dégarnie derrière la tête de lit, signalée par la gouvernante. Le mobilier est écarté, l’embout suit la plinthe, la vapeur passe si la fibre et la colle la supportent. Les chambres mitoyennes sont contrôlées dans la foulée. L’établissement garde un compte rendu qui montre ce qui a été trouvé et où.' },
      { t: 'Le stock de prêt-à-porter douteux', x: 'Situation type d’une boutique : deux pulls troués dans le même carton. Tout l’enjeu consiste à savoir si la larve est arrivée avec le lot ou si elle vivait déjà en réserve. Soie et grains sur l’étagère, sous d’autres cartons, plaident pour la seconde hypothèse. Le lot est isolé, la réserve traitée hors ouverture.' },
      { t: 'Le chocolat offert et jamais ouvert', x: 'Un ballotin attend sur une étagère depuis les fêtes. Le jour où l’on y touche, un voile relie les bonbons. Rien d’extraordinaire : chocolat, noix et fruits secs font partie des mets préférés de la pyrale. Dans cet exemple, un seul paquet est en cause, mais nous vérifions tout le meuble et l’angle du plafond le plus proche.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Paris 1er : quand une trace décide qui paie le traitement',
    paras: [
      'La règle générale est simple. Lorsque les larves vivaient dans vos provisions ou dans vos lainages, le traitement est **pour l’occupant**. Ni le bailleur ni le syndic n’ont à répondre d’un sachet de semoule oublié. Agir dès les premiers signes limite l’étendue du traitement, donc la facture.',
      'Une trace **antérieure à votre arrivée** renverse la situation. Cocons secs sous une étagère fixe, moquette déjà rongée derrière un radiateur : ces indices-là ne peuvent pas être les vôtres si vous avez emménagé la veille. L’article 6 de la loi du 6 juillet 1989 exige un logement remis sans infestation de nuisibles, et service-public.fr reprend ce critère dans sa définition du logement décent. Photographiez, datez, envoyez un courrier au propriétaire.',
      'Troisième hypothèse, l’origine se trouve **dans l’immeuble** : local commun encombré, nid d’oiseau vide sous la toiture, réserve d’un commerce du rez-de-chaussée. Le syndic traite les parties communes, et cette dépense de désinsectisation peut être répercutée dans les charges ; l’exploitant, lui, répond de son local. Notre compte rendu sépare ce qui a été constaté de ce qui reste une supposition. Le partage des frais est détaillé dans notre article [nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Paris 1er ?', a: 'Une pièce, cuisine ou penderie, est traitée **à partir de 120 € TTC**. Un appartement complet, un hôtel ou une boutique font l’objet d’un devis gratuit, établi d’après vos photos et la surface concernée. Le détail figure sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'J’habite au-dessus d’un restaurant des Halles : les mites viennent-elles de chez lui ?', a: 'Peut-être, mais un papillon ne suffit pas à l’affirmer. Cherchez d’abord des fils dans vos propres denrées. Si vous n’en trouvez aucun, prévenez l’exploitant et le gestionnaire de l’immeuble. Nous pouvons inspecter les deux locaux et comparer les traces, ce qui évite les accusations hâtives.' },
    { q: 'Comment distinguer un trou de mite d’un accroc sur un costume ?', a: 'Un accroc tire les fils, une larve les **coupe**. Cherchez autour du trou une zone amincie, un peu de soie, quelques grains de la teinte du tissu. L’emplacement compte aussi : col, revers et coutures font penser à la mite, un coude ou une poche plutôt à l’usure.' },
    { q: 'Je loue un petit logement près du Palais-Royal : quels indices relever le jour de l’entrée ?', a: 'Regardez sous les étagères fixes, dans les angles hauts de la cuisine, au fond de la penderie et sous le bord des tapis fournis. Cocon, soie ou grains : photographiez avec une date et faites-les porter sur l’état des lieux. Cette précaution vaut toutes les discussions ultérieures.' },
    { q: 'Une moquette d’hôtel rue de Rivoli peut-elle être rongée sans que l’on voie d’insecte ?', a: 'Oui, si elle contient de la laine. L’adulte évite la lumière et la larve reste contre la plinthe ou sous le mobilier. L’indice est une zone rase dans un endroit où l’on ne marche pas. Nous écartons les meubles avant de conclure, puis nous traitons la chambre vide.' },
    { q: 'Le tapis de mon entrée perd ses poils : mites ou passage ?', a: 'Retournez un coin. Une usure de passage s’étend au milieu, sans soie ni grains. Une attaque de larves commence **au bord ou en dessous**, avec des étuis collés à la trame. En cas de doute, une photo de l’envers nous renseigne mieux qu’une photo de l’endroit.' },
    { q: 'Les mites peuvent-elles arriver avec un vêtement neuf acheté rue de Rivoli ?', a: 'C’est possible avec un article en laine, comme avec n’importe quel textile resté en stock. Le risque diminue si vous regardez ses coutures et ses revers près d’une fenêtre avant de le suspendre. Un doute sur une pièce ? Gardez-la dans un sac fermé, à l’écart des autres.' },
    { q: 'Faut-il s’inquiéter d’un seul petit papillon à Paris 1er ?', a: 'S’inquiéter non, vérifier oui. Identifiez l’aile : deux teintes pour la cuisine, un doré uni pour la penderie. Contrôlez la pièce correspondante, une seule fois mais à fond. Aucun fil, aucun grain, aucune récidive dans les semaines suivantes ? Il était sans doute de passage, et aucun traitement ne se justifie.' },
    { q: 'À quoi ressemblent les fils laissés par la mite alimentaire ?', a: 'À une toile d’araignée très fine qui collerait la farine ou relierait les grains entre eux. En inclinant le paquet, le contenu ne coule plus librement, il tombe par blocs. Cette soie est produite par la larve, pas par le papillon. Un aliment dans cet état ne se tamise pas, il se jette.' },
    { q: 'Que prouvent les petits grains trouvés sous un pull ?', a: 'Que des larves ont mangé là. Leurs crottes prennent la **couleur du tissu** avalé, ce qui permet parfois de savoir quel vêtement est touché avant même d’avoir vu le trou. Ramassez-en quelques-uns sur un papier blanc, photographiez, puis aspirez le reste.' },
    { q: 'Mites ou anthrènes : quelle trace fait la différence ?', a: 'La soie. La larve de mite en tisse, celle de l’anthrène non ; cette dernière abandonne en revanche de petites **mues velues**. Les dégâts se ressemblent, le traitement des lieux aussi, mais la recherche du foyer diffère. Notre article sur [les anthrènes](/blog/anthrenes-origine-traitement) montre ces dépouilles.' },
    { q: 'Les mites laissent-elles des piqûres ?', a: 'Aucune des deux espèces ne pique. Des boutons ne sont donc jamais un indice de mites. Si vous en constatez au réveil, examinez le matelas et le sommier, puis lisez notre page [punaises de lit à Paris 1er](/punaises-de-lit/paris-1). Des réactions allergiques existent, elles, avec la mite des vêtements.' },
    { q: 'Un piège à phéromones vide signifie-t-il que tout est réglé ?', a: 'Pas à lui seul. Il ne retient que les **mâles**, et d’une seule espèce. Des femelles et des larves peuvent être présentes sans qu’il en dise rien. Nous croisons donc ses relevés avec l’examen des étagères ou des lainages. Plusieurs semaines sans capture et sans trace neuve, voilà un vrai résultat.' },
    { q: 'Un aliment sans trace, mais rangé à côté d’un paquet infesté, est-il perdu ?', a: 'Non. Transvasez-le dans un bocal, puis observez. Pour un petit sac de graines ou de fruits secs auquel vous tenez, le congélateur à **−18 °C pendant 4 jours** détruit ce que l’œil n’a pas vu. Les boîtes de conserve et les bocaux à joint ne sont pas concernés.' },
    { q: 'Combien de temps un lainage suspect doit-il rester au froid ?', a: 'Comptez **deux semaines au minimum, entre −18 et −20 °C**, dans un emballage étanche. C’est la durée retenue pour les collections d’English Heritage. Le nettoyage à sec ou un lavage à chaud, si l’étiquette le permet, sont d’autres voies pour se débarrasser des mites sans produit.' },
    { q: 'Allez-vous pulvériser mon dressing ?', a: 'Non. Nous vidons le meuble, nous l’aspirons, nous appliquons la vapeur s’il la supporte. Si un insecticide est nécessaire, il se limite aux fentes et aux plinthes. Les vêtements suivent une autre filière : lavage, pressing ou froid. L’université du Kentucky déconseille d’ailleurs toute pulvérisation sur l’habillement et la literie.' },
    { q: 'Le bois de cèdre efface-t-il les traces de mites ?', a: 'Il parfume, il n’efface rien. Son efficacité est rarement au rendez-vous d’après l’université du Kentucky. Quant aux boules blanches de nos grands-mères, le paradichlorobenzène qu’elles pouvaient contenir n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. Le nettoyage du placard, puis son traitement, restent le point de départ.' },
    { q: 'Traitez-vous aussi les mites dans les arrondissements qui touchent le 1er ?', a: 'Oui, nos pages voisines sont [mites à Paris 2e](/mites/paris-2), [mites à Paris 3e](/mites/paris-3), [mites à Paris 4e](/mites/paris-4), [mites à Paris 8e](/mites/paris-8) et [mites à Paris 9e](/mites/paris-9), puis, au-delà de la Seine, [mites à Paris 6e](/mites/paris-6) et [mites à Paris 7e](/mites/paris-7). Pour le reste de la région, voyez [notre service contre les mites](/services/mites).' },
    { q: 'Pourquoi trouve-t-on des larves loin du paquet infesté ?', a: 'Parce qu’une larve de mite alimentaire bien nourrie s’en va. Elle longe un mur, monte, et se fixe dans un angle pour tisser son cocon. Une chenille blanc sale à rosée au plafond ne doit donc pas vous faire démonter le plafond : redescendez vers les denrées sèches.' },
    { q: 'Quelles photos envoyer pour un diagnostic à distance ?', a: 'Trois suffisent : l’indice en gros plan, l’indice avec une pièce de monnaie pour l’échelle, la pièce entière. Dites depuis quand vous le voyez et ce que vous avez déjà nettoyé. Écrivez sur WhatsApp ou appelez le **07 68 07 72 19** ; l’avis et le devis sont gratuits.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('1er arrondissement de Paris', 'commerce, quartiers, jardins, hôtels'),
    UKY_612,
    UKY_609,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    REG_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 1er (75001) : sept indices, sept conclusions',
      points: [
        '**Aile grise et cuivrée** : mite alimentaire, on ouvre les placards de cuisine.',
        '**Reflet doré qui fuit** : mite des vêtements, on vide la penderie.',
        '**Soie dans un paquet** : le foyer est là, le paquet sort du logement.',
        '**Grains de la couleur du tissu** : des larves mangent, ou ont mangé, à cet endroit.',
        '**Cocon au plafond** : la denrée fautive se trouve plus bas.',
        '**Prix** : dès 120 € TTC la pièce, devis gratuit pour le reste ([tarifs mites](/tarifs/mites)).',
        '**Urgence** : réponse 7j/7, traitement garanti un an, aucun supplément le dimanche.',
      ],
    },
    barometre: 'Chaque mesure de cette page renvoie à une source publique, listée plus bas. Deux lectures prolongent l’enquête : [les 7 différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [l’origine des mites de cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'La trace ne ressemble à aucune des quatre photos ? Passez par [l’identification des nuisibles en images](/identifier-nuisible), puis envoyez-nous le résultat pour confirmation.',
    methodes: {
      titre: 'Quel traitement anti-mites pour quelle trace, dans le 1er ?',
      intro: 'La méthode découle de ce que nous avons relevé. Une étagère tissée de soie, un tapis rongé et une étole piquée n’appellent pas la même réponse.',
      items: [
        { t: 'Soie et cocons : aspirer', x: 'L’embout étroit décolle les fuseaux, vide les trous de chevilles et suit les rainures. C’est le geste qui retire d’un coup l’insecte et sa trace. Le sac est fermé et sorti sur-le-champ.' },
        { t: 'Étagères et tapis : la vapeur sèche', x: 'La chaleur pénètre là où l’aspirateur s’arrête, sans laisser de résidu. Nous testons d’abord un coin caché, car une colle ou une teinture ancienne peut ne pas l’apprécier.' },
        { t: 'Étole, feutre, fourrure : le froid', x: 'Ces matières redoutent la chaleur et l’eau. Emballées hermétiquement, elles passent au congélateur le temps voulu, puis sont aspirées avec douceur pour ôter soie et grains.' },
        { t: 'Fentes profondes : une touche d’insecticide', x: 'Quand des larves ont disparu dans une plinthe, le technicien Certibiocide applique un produit professionnel dans l’interstice, et seulement là. Il indique ensuite quand réoccuper la pièce.' },
        { t: 'Doute persistant : le piège', x: 'La capsule de phéromones fait venir les mâles des environs. Elle tranche entre une vieille trace et une population encore active, sans prétendre éliminer quoi que ce soit.' },
      ],
    },
    pourquoi: {
      titre: 'Une enquête sur vos mites à Paris 1er : ce que notre équipe apporte',
      items: [
        { t: 'Un œil exercé', x: 'Distinguer une soie fraîche d’une poussière, une usure d’un repas : c’est un métier, et cela évite de traiter pour rien.' },
        { t: 'Une réponse sur photo', x: 'Vous savez à quoi vous avez affaire avant de fixer un rendez-vous. L’avis est gratuit, même s’il conclut à une fausse alerte.' },
        { t: 'Un tarif dit d’avance', x: 'Dès 120 € TTC pour une pièce. Le soir et le week-end ne changent pas le montant annoncé.' },
        { t: 'Des horaires de commerce', x: 'Boutique, hôtel, restaurant : nous passons avant l’ouverture ou après la fermeture, selon vos contraintes.' },
        { t: 'Une arrivée discrète', x: 'Un véhicule banalisé peut être demandé, utile quand on reçoit du public ou que l’on tient à sa tranquillité.' },
        { t: 'Un écrit utilisable', x: 'L’attestation mentionne l’espèce, les traces relevées et les zones traitées. Bailleur, syndic ou contrôleur d’hygiène peuvent s’y référer.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Paris 1er : préserver les indices, protéger le reste',
      faire: [
        '**Photographier** chaque trace avant de passer l’aspirateur.',
        '**Garder un papillon** sous un morceau de ruban adhésif, daté.',
        '**Ensacher** le paquet où vous voyez de la soie et noter ce qu’il contenait.',
        '**Séparer** le lainage troué des autres, dans un sac bien fermé.',
        '**Faire une liste** des pièces et des hauteurs où l’insecte a été vu.',
      ],
      eviter: [
        '**Lessiver** toute la cuisine avant la photo : on efface la piste.',
        '**Écraser** les papillons un à un en pensant régler la question.',
        '**Vider une bombe** insecticide sur des étagères à provisions.',
        '**Déplacer** un tapis suspect vers une chambre saine.',
        '**Remettre** des denrées neuves à côté des anciennes.',
      ],
      note: 'Vous avez des trous mais ni soie ni papillon ? Consultez [la mite des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention), qui passe en revue les signes les moins connus.',
    },
    tarifsIntro: 'Dans le 1er, deux éléments fixent le prix : la pièce touchée et le nombre de textiles ou de denrées à examiner. De bonnes photos nous permettent de l’annoncer sans attendre la visite.',
    garantie: {
      titre: 'Une trace neuve après le traitement à Paris 1er : comment joue la garantie',
      paras: [
        'Tout l’intérêt d’un logement nettoyé est là : la moindre marque nouvelle se voit. Un papillon tardif, sorti d’un cocon déjà formé, ne compte pas pour un échec. Un fil frais dans un bocal, un grain sous un pull propre ou des captures en hausse sont plus parlants, et nous voulons les voir en photo.',
        'La **garantie d’un an** couvre alors une nouvelle recherche, puis un traitement complémentaire si besoin. Nous reprenons le relevé là où il s’était arrêté, en élargissant le périmètre. De votre côté, il suffit d’appliquer les consignes remises : provisions en contenants fermés, lainages rangés propres, piège laissé en place.',
      ],
    },
    pros: {
      titre: 'Hôtels, boutiques et restaurants de Paris 1er : repérer les mites avant le client',
      intro: 'L’arrondissement comptait soixante-douze hôtels en 2016 (Wikipédia), et ses rues alignent commerces de mode et tables de toutes tailles. Un trou dans une couverture ou un papillon en salle se remarque vite. Tout est sur devis ([interventions pour les professionnels](/professionnels)).',
      items: [
        { t: 'Hôtellerie', x: 'Moquettes de laine, plaids, rideaux doublés, office des petits-déjeuners : une même maison peut abriter les deux mites. Nous inspectons par étage, avec un relevé remis à la gouvernante.' },
        { t: 'Mode et accessoires', x: 'Réserve, portants, vitrine : les pièces en laine, soie, cuir ou plumes sont examinées, le lot douteux est isolé, et le local traité une fois le rideau baissé.' },
        { t: 'Restauration et métiers de bouche', x: 'Le règlement (CE) n° 852/2004 demande de maîtriser les nuisibles partout où l’on manipule des denrées. Sacs de farine, épices et fruits secs sont contrôlés, les fentes traitées hors service.' },
        { t: 'Théâtres, galeries, bureaux', x: 'Costumes, tentures, moquettes et fauteuils garnis intéressent les larves. Nous traitons les locaux et laissons à leur responsable toute décision sur une pièce de valeur.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites à Paris 1er : cinq contrôles pour ne plus être surpris',
      items: [
        { t: 'Voir à travers', x: 'Des bocaux en verre à joint : la soie se repère sans ouvrir, et la larve ne change pas d’étagère.' },
        { t: 'Vérifier les cadeaux', x: 'Coffrets de chocolats, fruits secs, thé : à consommer ou à transvaser, plutôt qu’à garder pour une occasion.' },
        { t: 'Retourner les cols', x: 'Au changement de saison, un coup d’œil aux revers et aux coutures, puis un nettoyage avant la mise en housse. La transpiration attire les larves.' },
        { t: 'Soulever un coin', x: 'Tapis, moquette sous un fauteuil, bas de rideau : l’aspirateur passe aussi là où l’on ne marche pas.' },
        { t: 'Relever le piège', x: 'Une date et un chiffre notés au dos. Une hausse soudaine est un indice comme un autre, et le bon moment pour nous écrire.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 1er (75001) : décrivez l’indice, nous prenons le relais',
      paras: [
        'Une collection à livrer, un contrôle d’hygiène annoncé, des larves dans le lait en poudre d’un nourrisson : certaines découvertes ne supportent pas l’attente. Nous traitons ces demandes en **urgence**, sept jours sur sept, au tarif habituel.',
        'Composez le **07 68 07 72 19** ou joignez vos photos sur WhatsApp. Un **exterminateur** examine la trace avec vous, vous indique ce qu’il faut isoler sans délai, puis convient d’un horaire dans le 1er pour le traitement.',
      ],
    },
    mairieNote: 'La **mairie de Paris Centre**, commune aux quatre premiers arrondissements, n’intervient pas pour des mites chez un particulier. Adressez-vous à votre **bailleur** si l’infestation précède votre arrivée, au **syndic** si elle vient d’une partie commune. Le service d’hygiène ne se justifie que pour un logement insalubre.',
  },
}

export default fiche
