// Mites à Paris 15e (25/12/2026). Angle : la chronologie d’une infestation, dans l’arrondissement le plus peuplé de Paris.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-15.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75115', 'Paris 15e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un papillon mardi, trois le week-end, une dizaine le mois suivant : une infestation de mites a un rythme, et il se lit. Dans les tours du Front de Seine comme dans les immeubles de Vaugirard, nous datons le problème, nous trouvons son point de départ et nous coupons la génération suivante.',
  societe: {
    titre: 'Société de désinsectisation à Paris 15e (75015) : arrêter les mites avant la génération suivante',
    paras: [
      'Avec **229 713 habitants**, le 15e est l’arrondissement le plus peuplé de Paris. Chaque soir, il s’y ouvre des dizaines de milliers de placards. Dans l’un d’eux, un paquet de farine complète contient quelques œufs. Personne ne le sait encore. C’est à ce moment que tout serait simple, et c’est rarement à ce moment que l’on nous appelle.',
      'La suite obéit à un calendrier connu. Chez la **mite alimentaire**, les œufs éclosent en **2 à 14 jours**, les larves mangent, montent au plafond, se transforment, et de nouveaux papillons pondent à leur tour. Chez la **mite des vêtements**, tout est plus lent, de **un mois à deux ans**, et plus silencieux. Une **société de désinsectisation** sérieuse commence donc par une question de date : depuis quand, et combien ?',
      'Notre base est à Saint-Maurice et nous traitons tout le 15e, de Montparnasse au périphérique, chaque jour de la semaine. Les techniciens sont titulaires du **Certibiocide**. Vos traces ne correspondent ni à l’une ni à l’autre des mites ? Comparez avec les [anthrènes à Paris 15e](/anthrenes/paris-15), autre amateur de laine, ou avec les [cafards à Paris 15e](/cafards/paris-15) si l’insecte détale sur le carrelage.',
    ],
  },
  chiffres: [
    { valeur: '27 132', texte: 'habitants par km² dans le 15e : sur un même palier, plusieurs cuisines peuvent échanger des papillons sans que personne ne s’en rende compte.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion des œufs de mite alimentaire. C’est le délai pendant lequel un paquet paraît encore intact.', source: WIKI_EN_PLODIA },
    { valeur: '20 °C', texte: 'environ : la température qui permet au papillon de sortir de son cocon. Un appartement chauffé l’offre tout l’hiver.', source: WIKI_PLODIA },
    { valeur: '1,3 cm', texte: 'la taille maximale, à peu près, d’une larve de mite des vêtements : blanc crème, elle disparaît dans l’envers d’un tapis clair.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Paris 15e : cinq types d’habitat, cinq façons de se faire surprendre',
    intro: 'Le 15e s’étend de la Seine à la gare Montparnasse, sur **8,47 km²**. Tours au bord de l’eau, immeubles des années 1930, rues commerçantes, maisons au fond d’une ruelle : l’insecte est le même, le délai avant qu’on le remarque change.',
    zones: [
      {
        nom: 'Le Front de Seine, vivre en hauteur',
        texte: 'Dans une **tour au-dessus de la dalle**, les logements s’empilent autour des mêmes gaines, avec une température égale du matin au soir. Pour la mite alimentaire, c’est un printemps permanent. L’occupant voit un papillon au vingtième étage et en conclut qu’il est monté tout seul : en réalité, il est plus probablement né dans un placard tout proche. Nous vérifions d’abord votre logement, puis nous aidons le gestionnaire à interroger les étages voisins.',
        photo: photoVille('paris-15', 'front-de-seine.jpg', 'Les tours du Front de Seine au bord de la Seine, avec la tour Eiffel au loin', 'Les **tours du Front de Seine** : à température constante, les mites alimentaires enchaînent les générations sans pause hivernale.', 'Jean-Christophe Benoist', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Front_de_Seine_-_Paris_15.jpg'),
      },
      {
        nom: 'Grenelle et la rue du Commerce',
        texte: 'Boutiques et boulangeries au rez-de-chaussée, familles au-dessus : la **rue du Commerce** superpose des réserves et des chambres. Un commerce de bouche dont la réserve est touchée peut gêner tout un escalier, et l’inverse existe aussi. Dans les appartements, ce sont les goûters des enfants qui trinquent, biscuits, céréales, chocolat, parce qu’ils sont ouverts, refermés, oubliés. Nous intervenons en coordonnant les deux niveaux quand les occupants sont d’accord.',
        photo: photoVille('paris-15', 'rue-du-commerce.jpg', 'La rue du Commerce, ses commerces et ses immeubles anciens', 'La **rue du Commerce** : quand une réserve alimentaire et des logements partagent un immeuble, on inspecte les deux.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Commerce_@_Paris_(31540644226).jpg'),
      },
      {
        nom: 'Saint-Lambert et les immeubles des années 1930',
        texte: 'Autour du square, les immeubles de l’entre-deux-guerres gardent parfois leurs **placards de couloir**, profonds et sans aération. On y met en haut ce que l’on ne veut plus voir : manteaux de laine, étoles, couvertures de l’ancienne chambre d’enfant. La mite des vêtements y dispose de mois de tranquillité. Nous sortons tout, étage par étage, et nous éclairons les angles du fond avant d’aspirer et de traiter.',
        photo: photoVille('paris-15', 'square-saint-lambert.jpg', 'La grande pelouse, les allées et les bancs du square Saint-Lambert, bordés d’immeubles des années 1930', 'Le **square Saint-Lambert** : dans les immeubles des années 1930, les placards de couloir abritent des lainages que l’on ne sort jamais.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_Saint-Lambert_@_Paris_15_(32270539244).jpg'),
      },
      {
        nom: 'Javel et les résidences autour du parc André-Citroën',
        texte: 'Là où tournaient des usines s’élèvent des **immeubles récents**, avec cuisines intégrées. Ces meubles posés d’un seul bloc ont un défaut discret : un vide derrière les caissons et sous le socle. Les miettes y tombent, les larves aussi. Un placard impeccable peut donc cacher un foyer à trente centimètres. Le technicien **dépose la plinthe** du bas quand elle est clipsée et inspecte l’arrière à la lampe avant de choisir son traitement.',
        photo: photoVille('paris-15', 'parc-andre-citroen.jpg', 'Les serres vitrées et les bassins du parc de Javel', 'Le **parc André-Citroën**, à Javel : dans les cuisines intégrées des résidences voisines, le vide sous les meubles se contrôle aussi.', 'Free On Line Photos', 'Utilisation libre', 'https://commons.wikimedia.org/wiki/File:Serres_Parc-Andr%C3%A9-Citro%C3%ABn-Paris.jpg'),
      },
      {
        nom: 'Vaugirard, ses ruelles et ses ateliers',
        texte: 'Près du **parc Georges-Brassens**, quelques voies pavées gardent des maisons et des ateliers d’artistes, comme la **villa Santos-Dumont**. On y trouve ce que les appartements n’ont pas : une mezzanine, un appentis, un toit accessible. Feutres, tentures, instruments, costumes y dorment longtemps. Une larve de mite des vêtements ne demande rien de plus. Ici, notre visite prend de la hauteur : nous contrôlons les combles et les traces de nids avant les chambres.',
        photo: photoVille('paris-15', 'villa-santos-dumont.jpg', 'La ruelle pavée de la villa Santos-Dumont et ses maisons couvertes de plantes grimpantes', 'La **villa Santos-Dumont** : dans une maison ou un atelier, les mites des vêtements partent parfois de la mezzanine ou du toit.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Santos-Dumont_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites du 15e en quatre images : à quel stade en êtes-vous ?',
    intro: 'Chaque photo correspond à un moment de l’histoire. Repérez la vôtre : elle vous dira non seulement qui est l’insecte, mais aussi depuis combien de temps il est probablement là.',
    items: [
      {
        nom: 'Le premier papillon de la cuisine',
        texte: 'Base d’aile **gris pâle**, extrémité **cuivre** : voici la mite alimentaire. Si vous n’en avez vu qu’une, la fenêtre est encore ouverte. Fouillez les produits achetés récemment, surtout ceux en vrac ou à grain grossier, et isolez ce qui présente le moindre fil. Vous êtes au début, profitez-en.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** isolée : au début d’une infestation, c’est le seul indice visible.' },
      },
      {
        nom: 'Les cadavres dans le plafonnier',
        texte: 'Trouver plusieurs papillons morts signifie que **des générations se sont déjà succédé**. Le placard contient alors tous les stades à la fois : œufs, larves rosées de 12 à 14 mm, cocons dans les angles. Jeter un seul paquet n’est plus suffisant. C’est le stade où un tri complet et un traitement des fentes évitent de recommencer le mois d’après.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : en découvrir plusieurs indique une présence déjà installée.' },
      },
      {
        nom: 'L’éclair doré derrière les manteaux',
        texte: 'La mite des vêtements est **blonde, unie, très petite**, et elle déteste être éclairée. On la surprend une seconde, le temps d’écarter deux cintres. Elle ne s’alimente plus à l’âge adulte : son unique affaire est de pondre dans un lainage. La voir signifie que des larves ont déjà mangé quelque part, parfois depuis l’an dernier.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : son corps doré apparaît une seconde quand on écarte les cintres.' },
      },
      {
        nom: 'Le constat, plusieurs mois après',
        texte: 'Les trous sont la fin du récit, pas son début. Autour, cherchez des **fourreaux de soie**, des plaques grisâtres et des crottes teintées comme l’étoffe. Les larves aiment les zones tachées de sueur, sous les bras et au col. Un vêtement mis chaque semaine reste à peu près tranquille : le manteau de cérémonie, lui, a tout son temps pour être mangé.',
        photo: { ...PH_DEGATS, legende: 'Des **fibres de laine rongées** : ces dégâts se découvrent des mois après l’arrivée des larves.' },
      },
    ],
  },
  local: {
    titre: 'Chronologie d’une infestation de mites dans un appartement du 15e',
    paras: [
      '**Semaines 1 et 2, rien à voir.** Un paquet entre dans la cuisine avec quelques œufs, parmi les **100 à 300** qu’une femelle peut pondre. Il rejoint l’étagère, se retrouve pincé par une épingle à linge. Tout est calme. À ce stade, un simple bocal hermétique aurait enfermé le problème avec sa nourriture, et vous n’auriez jamais lu cette page.',
      '**Semaines 3 à 6, les premiers signes.** La farine « accroche », le riz forme de petits paquets, un ver clair traverse le mur en direction du plafond. Il ne cherche pas à manger : il a fini. Il va tisser son cocon dans une arête, derrière une hotte, dans un trou d’étagère. Au plus rapide, il ne faut que **25 jours** pour faire un cycle complet. On nettoie alors le placard et l’on se croit débarrassé, alors que la relève est déjà en hauteur.',
      '**Deuxième et troisième mois, l’étalement.** Les papillons issus de ces cocons pondent dans ce qui reste : tisane, noisettes, nourriture du chat, guirlande de fleurs séchées. L’occupant commence à parler de l’étage du dessous. Dans un arrondissement où l’on vit si près les uns des autres, l’hypothèse mérite d’être posée, mais elle ne se vérifie qu’après avoir passé au peigne fin **ses propres réserves**.',
      '**La penderie, elle, vit au ralenti.** Pour les textiles, le calendrier suit les saisons : manteaux rangés en avril, ponte en mai, larves tout l’été dans un logement fermé pour les vacances, découverte à l’automne. Entre-temps, aucun bruit ni aucun vol n’alerte. C’est pour cette raison que nous recommandons une **visite de la garde-robe en juillet**, avant la fermeture de l’appartement : cinq minutes, une lampe, et les cols retournés.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Paris 15e (75015) : casser le cycle en quatre actes',
    etapes: [
      { t: 'Dater', x: 'Quand avez-vous vu la première bête, et combien depuis ? Avec ces réponses et une photo, nous évaluons le stade et donnons le prix : **dès 120 € TTC** pour une cuisine ou une penderie. Au-delà d’une pièce, le devis est gratuit ([combien coûte un traitement des mites](/tarifs/mites)).' },
      { t: 'Localiser', x: 'Nous partons du papillon et remontons : cocons au plafond, larves en chemin, paquet d’origine. Socles de meubles, hotte, faux plafond, placard de couloir et dessous de tapis sont examinés. Dans une tour, la gaine technique l’est aussi quand elle est accessible.' },
      { t: 'Interrompre', x: 'Tous les stades sont visés dans la même visite : denrées atteintes évacuées, cocons **aspirés**, surfaces passées à la **vapeur sèche**, lainages orientés vers le lavage, le pressing ou le **froid**. Si la dispersion l’exige, un produit professionnel est déposé dans les fentes, hors des aliments et des tissus.' },
      { t: 'Suivre', x: 'Un **piège à phéromones** daté donne la courbe des semaines suivantes : elle doit descendre. Nous vous disons comment la lire. La **garantie d’un an** prend le relais, et nous retraitons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 15e (75015) : cinq scénarios, du plus récent au plus ancien',
    cas: [
      { t: 'Hier soir, un papillon près de la hotte', x: 'Premier signalement, une seule bête, des courses faites la semaine passée. Dans ce scénario, une photo et quelques conseils permettent parfois de cerner le paquet en une heure. Si rien n’est trouvé, le traitement a lieu avant que les larves ne gagnent le plafond.' },
      { t: 'Un mois après un grand ménage', x: 'Le placard brille et les papillons reprennent. Situation type d’un nettoyage qui a retiré la nourriture mais laissé les **cocons**, dans les trous de taquets et derrière le socle. Le traitement porte cette fois sur le meuble lui-même, et pas seulement sur ce qu’il contient.' },
      { t: 'Au retour des vacances', x: 'Imaginons un appartement de Javel fermé cinq semaines en août, vingt-huit degrés dans la chambre. Au retour, des papillons blonds sortent du dressing. Nous séparons fibres animales et autres tissus, contrôlons le tapis, traitons le meuble vide, puis le linge revient propre.' },
      { t: 'Deux paliers qui se renvoient la balle', x: 'Le troisième accuse le quatrième, le quatrième accuse la boutique. Nous proposons au gestionnaire une inspection des **logements volontaires** dans la même demi-journée. Le foyer se trouve, un seul traitement suit, et la discussion s’arrête d’elle-même.' },
      { t: 'La succession fermée depuis deux ans', x: 'Un logement de famille à Vaugirard, des armoires pleines, une malle, des tapis superposés. Les dégâts sont anciens et mêlés, mites et anthrènes compris. Nous trions avec les proches ce qui se sauve, puis nous traitons pièce par pièce sur devis.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans un immeuble du 15e : partager les frais sans se fâcher',
    paras: [
      'Dans un immeuble, chacun répond de **ce qui se passe chez lui**. L’occupant règle le traitement de sa cuisine ou de son dressing quand l’insecte est venu avec un achat, un vêtement ou une négligence de rangement. Rien n’interdit à deux voisins de commander ensemble : l’inspection y gagne, la relation aussi.',
      'Pour un locataire qui vient d’emménager, le point de départ est différent. La loi du 6 juillet 1989 demande au bailleur un logement **sans infestation d’espèces nuisibles et parasites**, et le critère figure parmi ceux du logement décent sur service-public.fr. L’élément décisif est la date. Une série de photos des placards **le jour de l’entrée** vaut mieux que toutes les explications.',
      'Pour une gaine, un local commun ou des combles, le **syndic** décide et la copropriété paie ; la désinsectisation des parties communes fait partie des dépenses que le bailleur peut répercuter en charges. Nous remettons un document qui distingue clairement partie privative et partie commune. Tout est repris dans [notre article sur le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’habite au vingtième étage du Front de Seine : comment des mites sont-elles arrivées là ?', a: 'Par l’ascenseur, dans vos courses. L’altitude ne protège pas d’un paquet contaminé. Une fois sur place, l’insecte trouve une chaleur régulière et des placards garnis. L’hypothèse du voisin vient après, quand vos propres denrées ont été contrôlées une par une.' },
    { q: 'Depuis combien de temps ai-je des mites alimentaires ?', a: 'Comptez les adultes. Un seul papillon évoque un achat récent. Plusieurs par jour, des cocons au plafond et des fils dans deux ou trois paquets supposent que des générations se sont enchaînées, donc au moins un à deux mois. Plus ils sont visibles, plus la présence est ancienne.' },
    { q: 'Combien coûte une intervention contre les mites à Paris 15e ?', a: 'À partir de **120 € TTC pour une pièce**. Un appartement complet, un immeuble ou un commerce font l’objet d’un devis gratuit. Le montant vous est communiqué d’après photos, avant tout déplacement ([tarifs mites](/tarifs/mites)).' },
    { q: 'Mes placards de couloir, dans un immeuble de 1930, sentent le renfermé : est-ce un terrain à mites ?', a: 'Un placard profond, sombre et jamais ouvert est exactement ce que recherche la mite des vêtements. Videz-le une fois par an, aspirez le fond et les tasseaux, et n’y laissez que des textiles propres en housses closes. Des fils de soie sur les parois demandent un examen.' },
    { q: 'La cuisine intégrée de ma résidence à Javel a des plinthes clipsées : faut-il regarder derrière ?', a: 'Oui, cela prend deux minutes. Tirez la plinthe, éclairez, cherchez miettes, soies et larves claires. Si vous trouvez des cocons, ne remettez pas la plinthe en l’oubliant : c’est précisément l’endroit où un tri de placard ne va jamais.' },
    { q: 'Une boulangerie se trouve sous mon appartement, rue du Commerce : dois-je m’inquiéter ?', a: 'Pas par principe. Un commerce alimentaire a l’obligation de maîtriser les nuisibles et surveille ses réserves. Si vos denrées sont saines et que des papillons entrent encore, parlez-en au commerçant avec courtoisie, puis au gestionnaire. Une visite commune règle la question.' },
    { q: 'Je pars cinq semaines l’été : que faire de mes lainages et de mes provisions ?', a: 'Lavez puis enfermez les lainages, passez l’aspirateur au fond du dressing, videz les paquets ouverts et emportez la nourriture des animaux dans une boîte. Au retour, ouvrez les placards **avant** de défaire les valises : vous verrez tout de suite si quelque chose a bougé.' },
    { q: 'Je loue un atelier dans le 15e, avec des feutres et des costumes : quelle fréquence de contrôle ?', a: 'Un tour complet à chaque changement de saison, avec les pièces les moins utilisées en premier. Notez la date sur la housse. Entre deux tours, un piège à phéromones spécifique à la mite des vêtements sert d’alerte, sans prétendre régler le problème.' },
    { q: 'Un ver au plafond, c’est le début ou la fin de l’histoire ?', a: 'Le milieu. La larve a terminé son repas et cherche où se transformer. Si vous l’enlevez, vous supprimez un futur papillon, mais ses sœurs sont encore dans l’aliment. Suivez le mur vers le bas : le paquet en cause est en général dans le placard le plus proche.' },
    { q: 'Pourquoi le problème revient-il toujours au bout d’un mois ?', a: 'Parce que c’est à peu près la durée d’un cycle rapide. Un nettoyage incomplet laisse des œufs ou des cocons ; il ne se passe rien pendant trois à quatre semaines, puis les adultes sortent ensemble. Le retour n’est pas une nouvelle invasion, c’est la suite de la première.' },
    { q: 'Quels aliments vérifier en premier ?', a: 'Dans l’ordre : farines complètes, semoule et flocons, puis fruits secs et noix, chocolat, lait en poudre, nourriture pour animaux. Ensuite viennent les oubliés, tisanes, épices, pâtes, légumes secs, et les décorations en épis de blé.' },
    { q: 'Le froid d’un balcon en hiver suffit-il à tuer les larves ?', a: 'Non. À Paris, une nuit fraîche ne ressemble en rien à un congélateur. Pour une denrée, il faut **−18 °C pendant quatre jours** ; pour un textile, au moins **deux semaines entre −18 et −20 °C**, sous emballage étanche.' },
    { q: 'Comment distinguer une mite des vêtements d’un simple papillon de nuit ?', a: 'Le papillon de nuit entre par la fenêtre et se jette sur l’ampoule. La mite des vêtements, 7 à 10 mm, fuit la lampe, marche vite et se glisse dans un pli. Pour la séparer de la mite de cuisine, consultez [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Mes tee-shirts en coton ont de petits trous : des mites ?', a: 'Peu probable. Les larves se nourrissent de matières animales : laine, soie, plumes, fourrure, cuir. Un coton percé au niveau du ventre fait plutôt penser à un frottement contre une ceinture ou un plan de travail. Une photo nous permettra de vous répondre.' },
    { q: 'Que valent les produits antimites du supermarché ?', a: 'Aucun ne règle une infestation. Un parfum gêne peut-être l’adulte, un spray couche les papillons présents, et les larves continuent de manger à l’abri. Pour vraiment se débarrasser des mites, il faut retirer leur nourriture et traiter les endroits où elles se transforment.' },
    { q: 'À quel moment les papillons cessent-ils de voler après un traitement ?', a: 'Leur nombre baisse, puis les derniers cocons encore cachés se vident. Voir un adulte isolé pendant cette période n’a rien d’alarmant. Le bon indicateur est la **tendance** du piège, semaine après semaine : si elle remonte, prévenez-nous.' },
    { q: 'Le traitement est-il compatible avec un bébé ou un chat ?', a: 'Dites-le nous dès l’appel. Le tri, l’aspiration et la vapeur constituent alors la base du travail. Si un insecticide est utile, il reste dans des fentes hors de portée, dans une pièce fermée, et nous vous indiquons le délai avant d’y retourner.' },
    { q: 'Et dans les communes et arrondissements qui touchent le 15e ?', a: 'Nous y allons aussi : [mites à Paris 14e](/mites/paris-14), [mites à Paris 7e](/mites/paris-7), [mites à Paris 6e](/mites/paris-6), [mites à Paris 16e](/mites/paris-16) de l’autre côté de la Seine, [mites à Issy-les-Moulineaux](/mites/issy-les-moulineaux) et [mites à Vanves](/mites/vanves) au-delà du périphérique.' },
    { q: 'Un syndic peut-il vous demander d’inspecter plusieurs étages ?', a: 'Oui. Nous préparons un planning avec le gardien, visitons les logements dont les occupants ont donné leur accord et remettons une synthèse : étages sains, étage atteint, mesures à prendre. Le devis est établi pour l’ensemble.' },
    { q: 'Que noter avant de vous téléphoner ?', a: 'Trois dates et un nombre : première bête vue, dernier grand ménage, dernier achat en vrac ou d’occasion, et combien de papillons par jour. Ajoutez une photo, votre étage et le type de cuisine. Avec cela, l’**exterminateur** sait déjà où regarder.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('15e arrondissement de Paris', 'population, limites, Front de Seine, Grenelle, Javel, Vaugirard'),
    WIKI_EN_PLODIA,
    WIKI_PLODIA,
    UKY_612,
    UKY_609,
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
      titre: 'Mites à Paris 15e (75015) : sept repères pour agir au bon moment',
      points: [
        '**Un seul papillon** : cherchez tout de suite, vous êtes au début.',
        '**Plusieurs par jour** : la deuxième génération est là, le tri seul ne tiendra pas.',
        '**Un cycle éclair** existe : 25 jours pour la mite alimentaire en cuisine chaude.',
        '**La penderie prévient tard** : les trous arrivent des mois après la ponte.',
        '**Budget** : traitement à partir de 120 € TTC la pièce, devis gratuit pour le reste ([tarifs mites](/tarifs/mites)).',
        '**Le traitement vise tous les stades** le même jour, puis un piège confirme.',
        '**Urgence** : ligne ouverte tous les jours, soirs et fêtes au même prix, garantie 1 an.',
      ],
    },
    barometre: 'Les durées citées ici viennent de travaux universitaires et d’encyclopédies consultables, réunis en fin de page. À lire aussi : [comment les mites arrivent dans une cuisine](/blog/mites-alimentaires-cuisine) et [vivre sans mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous n’avez qu’une larve et aucune certitude ? Passez par notre page [identifier le nuisible](/identifier-nuisible), puis envoyez-nous l’image la plus nette : nous confirmons ou corrigeons.',
    methodes: {
      titre: 'Quel traitement contre les mites pour quel stade ? Œuf, larve, cocon, papillon',
      intro: 'Une méthode qui n’atteint qu’un stade laisse passer les trois autres. Nous combinons donc plusieurs outils au cours de la même visite.',
      items: [
        { t: 'Contre les œufs : retirer le support', x: 'Un œuf ne se voit pas à l’œil dans une farine. On ne le cherche donc pas, on évacue le paquet. Pour un petit volume que l’on tient à garder, le congélateur fait le travail en quatre jours.' },
        { t: 'Contre les larves : chaleur ou froid', x: 'La vapeur sèche atteint les coutures, les tapis et les joints de meubles. Le froid prolongé prend en charge les étoffes que la chaleur feutrerait. Le choix se fait étiquette en main.' },
        { t: 'Contre les cocons : l’aspirateur, embout fin', x: 'Arêtes du plafond, dessus de hotte, socles et trous de taquets sont parcourus un par un. Le sac est retiré et sorti de l’immeuble à la fin de l’intervention.' },
        { t: 'Contre les larves dispersées : le produit ciblé', x: 'Lorsque des larves ont quitté leur nourriture et se sont glissées sous une plinthe fixe, un insecticide professionnel est appliqué au point précis, dans une pièce dégagée.' },
        { t: 'Contre l’incertitude : le piège daté', x: 'Il capture des mâles, rien d’autre. Nous l’employons comme un relevé : combien cette semaine, combien la suivante. Il ne remplace aucune des étapes ci-dessus.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses mites à des professionnels dans le 15e : six raisons concrètes',
      items: [
        { t: 'Un diagnostic daté', x: 'Nous ne disons pas seulement « ce sont des mites » : nous estimons depuis quand, ce qui oriente toute la recherche.' },
        { t: 'Une visite qui va derrière les meubles', x: 'Socles, hottes, gaines, placards maçonnés : l’habitat du 15e est varié, nos outils aussi.' },
        { t: 'Un tarif annoncé', x: 'La somme est fixée après examen de vos photos et reste identique le dimanche ou en soirée.' },
        { t: 'Un travail à l’échelle de l’immeuble', x: 'Plusieurs paliers, un commerce, un gardien : nous savons organiser une demi-journée commune.' },
        { t: 'Des techniciens formés', x: 'Certibiocide en poche, ils expliquent chaque produit, sa place et le temps à attendre avant de rouvrir la pièce.' },
        { t: 'Un après', x: 'Piège, lecture des résultats, attestation si besoin et garantie d’un an : le dossier ne se referme pas avec la porte.' },
      ],
    },
    attente: {
      titre: 'Mites à Paris 15e : ce que vous pouvez faire dès maintenant',
      faire: [
        'Tenir un **petit relevé** : date, pièce, nombre de papillons.',
        'Ouvrir en priorité les produits à **grain grossier** et ceux du dernier achat en vrac.',
        'Mettre au congélateur un **petit sachet douteux** plutôt que de le remettre en place.',
        'Suspendre au soleil et brosser les **cols et revers** des manteaux rangés.',
        'Prévenir le **gardien** si plusieurs étages parlent de papillons.',
      ],
      eviter: [
        'Attendre « de voir » pendant **un mois entier** : c’est la durée d’un cycle rapide.',
        'Refaire les courses **avant** d’avoir assaini les étagères.',
        'Écraser les cocons au doigt et les laisser **tomber derrière le meuble**.',
        'Brûler des bâtonnets parfumés en pensant **chasser** les larves.',
        'Entasser les lainages suspects **sur le lit** de la chambre.',
      ],
      note: 'Des petites peaux velues au lieu de soie, sous un tapis ou dans une plinthe ? Ce n’est plus une mite : voyez [d’où viennent les anthrènes et comment les traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Plus une infestation est prise tôt, moins il y a de pièces à traiter. C’est la seule règle de prix à connaître dans le 15e : une photo aujourd’hui peut éviter un appartement entier au trimestre prochain.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Paris 15e : comment elle fonctionne',
      paras: [
        'Pendant les semaines qui suivent, le piège raconte la fin de l’histoire. Trois captures, puis une, puis zéro : la population s’éteint. Vous pouvez nous envoyer une photo du carton collant pour avis, nous la lisons avec vous.',
        'Si la courbe repart, la **garantie d’un an** s’applique. Nous revenons vérifier les endroits laissés en attente, élargissons au logement voisin si l’occupant accepte, et refaisons un traitement si besoin. En échange, nous demandons deux gestes : aucun aliment en sachet ouvert, aucun lainage rangé sale.',
      ],
    },
    pros: {
      titre: 'Entreprises et immeubles du 15e : maîtriser les mites dans la durée',
      intro: 'Dans l’arrondissement le plus peuplé de la capitale, le problème prend vite une dimension collective. Nos comptes rendus servent de fil conducteur d’une visite à l’autre.',
      items: [
        { t: 'Boulangeries et cafés de Grenelle', x: 'Le stock de farine tourne vite, sauf le sac du fond. Nous contrôlons ce coin-là, traitons hors service et laissons un suivi conforme à l’esprit du règlement (CE) n° 852/2004.' },
        { t: 'Syndics de tours et de résidences', x: 'Information des occupants, inspection groupée, synthèse par étage : la méthode évite les interventions isolées qui se succèdent sans fin.' },
        { t: 'Ateliers, théâtres et salles', x: 'Costumes, rideaux et feutres passent de longs mois en réserve. Nous inspectons par portant et proposons vapeur ou froid selon la matière.' },
        { t: 'Hôtels de Montparnasse et de la porte de Versailles', x: 'Entre deux salons, le calendrier est serré : le traitement avance par groupes de chambres et rendons un état écrit au responsable ([espace professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Un calendrier anti-mites pour votre appartement du 15e',
      items: [
        { t: 'À chaque retour de courses', x: 'Le vrac et les paquets entamés passent en boîte rigide à joint. Le reste attend son tour, bien visible, à hauteur d’yeux.' },
        { t: 'Au printemps', x: 'Manteaux et pulls sont nettoyés **avant** d’être rangés, puis enfermés. Un vêtement porté puis stocké sale est une invitation.' },
        { t: 'Avant les vacances', x: 'Dressing aspiré, paquets ouverts terminés ou jetés, croquettes en boîte : le logement fermé ne doit rien offrir.' },
        { t: 'À l’automne', x: 'On sort les lainages un par un, sous une bonne lumière, et on regarde l’envers des tapis avant de rallumer le chauffage.' },
        { t: 'Une fois l’an', x: 'La plinthe de cuisine se déclipse, le placard du couloir se vide, la guirlande de fleurs séchées part à la retraite.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 15e (75015) : ne laissez pas passer un cycle',
      paras: [
        'Pour cet insecte, l’**urgence** ne tient pas au danger mais au temps. Chaque semaine sans traitement ajoute des cocons, et une réserve de commerce ou une collection de costumes peut se perdre pendant que l’on compare des sprays. Nous sommes joignables tous les jours, en soirée comme les jours fériés, sans supplément.',
        'Le numéro est le **07 68 07 72 19**, et WhatsApp accepte vos photos à toute heure. L’**exterminateur** évalue le stade avec vous, annonce le prix du traitement et réserve un passage dans le 15e.',
      ],
    },
    mairieNote: 'Inutile d’appeler la **mairie du 15e** pour des papillons dans un placard : l’intérieur des logements ne relève pas d’elle. Votre premier contact est le **gardien** ou le gestionnaire s’il y a plusieurs étages touchés, et le **propriétaire** si l’insecte vous attendait à l’emménagement.',
  },
}

export default fiche
