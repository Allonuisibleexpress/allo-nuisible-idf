// Puces à Paris 17e (75017) : page refondue le 24/12/2026. Angle : l’appel téléphonique, les questions à se poser et à nous
// transmettre, façon diagnostic guidé. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-17.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75117', 'Paris 17e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 17e Arrondissement (75117) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75117' }
const WIKI_P17 = wiki('17e arrondissement de Paris', 'quartiers administratifs, limites, Clichy-Batignolles, squares, marchés, transports')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: '« Bonjour, j’ai des puces, vous pouvez venir ? » Oui, nous pouvons. Mais trois minutes de questions bien posées changent la suite : où vous êtes-vous fait piquer, depuis quand, qui vivait là avant vous ? Voici, pour le 17e, l’entretien que nous menons au téléphone. Répondez-y dès maintenant : la moitié du diagnostic sera déjà faite.',
  societe: {
    titre: 'Société de désinsectisation à Paris 17e (75017) : décrocher, écouter, puis seulement se déplacer',
    paras: [
      '« Vous avez un chat ? » Cette question vient en premier dans l’esprit de tout le monde. Chez nous, elle vient en troisième. Avant elle, nous demandons ce que vous avez vu et à quel endroit de la pièce. Pourquoi cet ordre ? Parce qu’un « oui » précipité conduit à traiter un panier alors que le problème se trouve sous un canapé acheté la semaine précédente, et qu’un « non » fait croire à tort que les puces sont impossibles. Le traitement suit la preuve, jamais l’inverse. Notre **société de désinsectisation** préfère un fait modeste à une certitude rapide.',
      'Le 17e se prête bien à cet exercice, car on y déménage. En 2023, **14 066 ménages** y habitaient leur logement depuis moins de deux ans, soit 16,7 %. Or un emménagement récent est une réponse à lui seul : l’appartement a une mémoire que vous ne connaissez pas. L’ancien occupant possédait-il un animal ? Combien de temps les lieux sont-ils restés vides ? Le bailleur le sait peut-être, un voisin de palier aussi. Posez-leur la question avant de nous appeler, ou pendant.',
      'Au bout du fil comme sur place, vous parlez à une équipe basée à **Saint-Maurice**, disponible sept jours sur sept, soirées et week-ends compris. Les techniciens sont titulaires du **Certibiocide**. Et si vos réponses désignent un autre coupable, nous vous le disons : l’arrondissement a aussi ses pages sur les [punaises de lit](/punaises-de-lit/paris-17), les [cafards](/cafards/paris-17) et les [rats et souris](/deratisation/paris-17).',
    ],
  },
  chiffres: [
    { valeur: '12 790', texte: 'logements vacants ont été dénombrés dans le 17e. « Était-il vide avant vous ? » est donc une vraie question : dans un lieu inoccupé, la sortie des puces peut être retardée jusqu’à l’arrivée d’un habitant.', source: INSEE },
    { valeur: '52,6 %', texte: 'des résidences principales ont une ou deux pièces (44 213 logements). Le lit, le canapé et le panier y partagent le même tapis, ce qui complique la question « où êtes-vous piqué ? ».', source: INSEE },
    { valeur: '33 cm', texte: 'c’est la longueur qu’une puce peut franchir d’un saut, pour 18 cm de hauteur. Si vos boutons sont tous sous le genou, dites-le-nous.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'séparent l’œuf de l’adulte selon la chaleur et l’humidité. Voilà pourquoi nous vous faisons remonter plusieurs mois en arrière.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Paris 17e : « de quel quartier appelez-vous ? », cinq réponses et ce qu’elles changent',
    intro: 'Le 17e s’étire d’ouest en est entre les Ternes, la Plaine-de-Monceaux, les Batignolles et les Épinettes. L’adresse ne dit pas si vous avez des puces. Elle nous aide en revanche à choisir la question suivante.',
    zones: [
      {
        nom: '« Je suis aux Ternes, au-dessus d’un commerce »',
        texte: '**Nous demandons alors** : au-dessus de quoi, exactement, et y a-t-il des souris ? L’avenue des Ternes est très commerçante, et une réserve en sous-sol peut intéresser les rongeurs, qui portent parfois leurs propres puces. Si vous n’avez pas d’animal et que vous entendez gratter le soir, le lien mérite d’être vérifié. Relevez la présence de crottes sous l’évier, d’un trou autour d’un tuyau, d’un paquet entamé. Sans aucun de ces indices, nous revenons à des pistes plus simples : un visiteur, un meuble, un séjour ailleurs.',
        photo: photoVille('paris-17', 'avenue-des-ternes.jpg', 'Une avenue plantée d’arbres, bordée d’immeubles en pierre à balcons, dans le quartier des Ternes', 'L’**avenue des Ternes** : au-dessus d’une boutique, on pose aussi la question des souris.', 'Thomas Sauzedde', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Ternes,_Paris_August_2011.jpg'),
      },
      {
        nom: '« J’habite près du parc Monceau, un grand appartement »',
        texte: '**Notre question** : quelle pièce évitez-vous depuis que cela a commencé ? On contourne d’instinct le salon où l’on se fait piquer. Dans la Plaine-de-Monceaux, où se succèdent des immeubles bourgeois en pierre, un couloir peut mener à une chambre où personne ne va. Le chien, lui, s’y réfugie peut-être pour être tranquille. Suivez-le discrètement une demi-journée. Ses trois lieux de sieste sont trois lignes à nous dicter, et elles valent mieux qu’une surface totale au mètre carré près.',
        photo: photoVille('paris-17', 'rue-de-prony.jpg', 'Une rue bordée d’immeubles bourgeois menant à la rotonde du parc Monceau', 'La **rue de Prony** et la rotonde du parc Monceau : dans un vaste logement, ce sont les siestes du chien qui dessinent la carte.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1050397_Paris_XVII_rue_de_Prony-parc_Monceau_rwk.JPG'),
      },
      {
        nom: '« Je viens d’arriver aux Batignolles »',
        texte: '**Nous voulons savoir** : les piqûres datent-elles d’avant ou d’après les cartons ? Dans l’ancien village des Batignolles, autour de la place du Docteur-Félix-Lobligeois, comme partout, un appartement remis à neuf peut garder des cocons sous une plinthe. La peinture fraîche ne prouve rien. Dites-nous si le sol a été changé, si un tapis a été laissé, si l’agence a mentionné un chat. Gardez une copie de l’état des lieux ouverte pendant l’appel : la date d’entrée et la description des sols nous serviront.',
        photo: photoVille('paris-17', 'place-lobligeois.jpg', 'Une petite place arborée au cœur du village des Batignolles', 'La **place du Docteur-Félix-Lobligeois**, aux Batignolles : quand on vient d’emménager, l’histoire du logement compte plus que son décor.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1160935_Paris_XVII_place_du_Docteur_F%C3%A9lix_Lobligeois_rwk.jpg'),
      },
      {
        nom: '« Mon immeuble est neuf, à Clichy-Batignolles »',
        texte: '**La bonne question** : qu’est-ce qui est entré chez vous récemment ? Sur d’anciens terrains ferroviaires, ce quartier a vu sortir de terre des immeubles récents autour du parc Martin-Luther-King. Un bâtiment jeune a moins de fentes, mais il ne filtre ni les animaux ni les canapés de seconde main. Nous nous intéressons aux textiles, au local à poussettes, à la garde d’un chat pendant les congés. L’Insee compte 3 576 résidences principales achevées entre 2006 et 2020 dans l’arrondissement : du moderne, pas de l’imperméable. Le traitement, s’il est confirmé, y reste le même.',
        photo: photoVille('paris-17', 'parc-clichy-batignolles.jpg', 'Vue plongeante sur les allées pavées, les pelouses, les jeunes arbres et les transats du parc Martin-Luther-King, entourés d’immeubles neufs', 'Le **parc Martin-Luther-King** et ses immeubles récents : une construction neuve n’empêche pas un tapis d’occasion d’entrer.', 'Guilhem Vellut from Paris, France', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Parc_Clichy-Batignolles_-_Martin-Luther-King_@_Paris_(26959477591).jpg'),
      },
      {
        nom: '« J’ai un rez-de-chaussée sur cour, aux Épinettes »',
        texte: '**On vous demandera** : un chat extérieur a-t-il ses habitudes sous votre fenêtre ? Au niveau de la cour, un animal qui n’est à personne peut se glisser dans un appentis, un local à vélos ou une descente de cave. Regardez s’il y a des poils sur un vieux coussin, une écuelle, un carton aplati en guise de lit. Ne chassez pas l’animal et ne bouchez rien avant d’être certain qu’il est sorti. Une photo de ce coin sombre, prise au flash, peut orienter la visite mieux qu’un long récit.',
        photo: photoVille('paris-17', 'square-des-epinettes.jpg', 'Le kiosque à musique vert du square des Épinettes entouré d’arbres dénudés', 'Le kiosque du **square des Épinettes** : dehors tout est visible, dans une cour il faut éclairer les recoins.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_des_Epinettes_@_Epinettes_@_Paris_17_(32938303806).jpg'),
      },
    ],
  },
  especes: {
    titre: '« Décrivez-moi ce que vous voyez » : reconnaître les puces sans être entomologiste',
    intro: 'Au téléphone, « une petite bête noire » peut désigner vingt insectes. Quatre descriptions simples nous mettent sur la bonne voie. Comparez avec les images, puis choisissez la phrase qui ressemble à la vôtre.',
    items: [
      {
        nom: '« Elle a sauté quand j’ai approché le doigt »',
        texte: 'Très bon indice. Si l’insecte est brun foncé, mince, sans ailes et long de **1 à 3 millimètres**, la puce devient l’hypothèse principale. Celle du chat domine largement : plus de **90 %** des puces relevées sur les chats et les chiens. Pour la photographier, piégez-la dans un verre d’eau savonneuse ou sous un adhésif transparent. Posez une pièce de monnaie à côté : l’échelle nous évite une hésitation.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte : si votre photo ressemble à celle-ci, le reste de l’entretien peut commencer.' },
      },
      {
        nom: '« J’ai trouvé un petit ver blanc sous le tapis »',
        texte: 'Peut-être une larve. Est-elle fine, claire, sans pattes, et cherche-t-elle l’obscurité ? Alors oui, c’est plausible. Mesurez, photographiez, notez le lieu. Ce témoignage est précieux, car les larves représentent environ **35 %** d’une population de puces : là où l’on en voit une, l’insecte grandit. Un ver annelé et velu ou une chenille dans un placard de cuisine nous conduiraient ailleurs.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dites-nous où vous l’avez trouvée, l’emplacement vaut autant que l’image.' },
      },
      {
        nom: '« Il y a des grains de poussière qui collent »',
        texte: 'La phrase paraît anodine. Pourtant, un cocon de puce ressemble exactement à cela : un petit amas gris, accroché à une fibre ou à une plinthe. Dans une photo de près, on devine sa forme allongée. Ne l’écrasez pas, ne le grattez pas dans le vide. Passez l’aspirateur, puis sortez le sac. L’adulte peut y rester jusqu’à **douze mois** au frais, ce qui explique des piqûres sans aucun visiteur récent.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** le long d’une plinthe : le genre de poussière que l’on ne pense jamais à signaler.' },
      },
      {
        nom: '« Je ne vois rien, mais je suis couvert de boutons »',
        texte: 'Nous vous croyons, et nous ne concluons pas. Combien de boutons, à quelle hauteur, apparus à quelle heure ? Des marques regroupées aux chevilles après une soirée au salon font penser aux puces ; des boutons découverts au réveil sur les bras élargissent la liste. Votre pharmacien ou votre médecin s’occupe de la peau. Pour trier les insectes, l’article [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) complète l’entretien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : au téléphone, précisez la hauteur sur la jambe et le moment de la journée.' },
      },
    ],
  },
  local: {
    titre: 'Le diagnostic guidé du 17e : quatre bifurcations pour trouver d’où viennent vos puces',
    paras: [
      '**Première bifurcation : un animal vit-il ou passe-t-il chez vous ?** Si oui, notez son dernier traitement, sans chercher à vous justifier, et prenez rendez-vous avec son vétérinaire. Listez ses couchages, y compris le plus gênant à avouer, votre oreiller. Si la réponse est non, ne raccrochez pas : passez à la question suivante. Et si la réponse est « pas vraiment, mais », continuez votre phrase. Le chat de la voisine nourri en août, le chien d’un ami resté une nuit, le furet d’un colocataire : tout cela compte.',
      '**Deuxième bifurcation : le logement a-t-il changé de mains, ou s’est-il vidé ?** Moins de deux ans sur place, retour de congés, travaux, sous-location : une de ces réponses peut suffire à expliquer un foyer endormi. Le schéma est reconnaissable, car les piqûres commencent brusquement, dans les premiers jours d’occupation. Demandez au bailleur, par écrit et sans accuser, si un animal vivait ici. À l’inverse, un occupant de longue date qui n’a pas quitté les lieux doit regarder du côté de ce qu’il a introduit.',
      '**Troisième bifurcation : qu’avez-vous apporté ?** Fermez les yeux et refaites le trajet de vos dernières acquisitions. Fauteuil chiné, tapis donné, valise prêtée, panier récupéré pour un futur chiot. Donnez-nous la date d’entrée de chaque objet et l’endroit où il a été posé. Si les piqûres se concentrent dans cette pièce, le périmètre se resserre. Si elles étaient là avant, l’objet est disculpé. Cette vérification par les dates paraît scolaire ; elle évite de jeter un bon canapé.',
      '**Quatrième bifurcation : êtes-vous seul concerné ?** Dans un immeuble, demandez à deux ou trois voisins, simplement, s’ils ont remarqué quelque chose. Trois « non » nous ramènent à votre appartement. Un « oui » au même niveau ou en dessous nous conduit vers une cave, un local commun ou un passage de souris. La réponse est une donnée, pas une accusation. Si vous n’osez pas sonner, prévenez le gardien ou le syndic : le message circulera, et la question des parties communes sera posée au bon interlocuteur.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 17e (75017) : ce qui se passe après « d’accord, on vient »',
    etapes: [
      { t: 'Vous recevez un prix clair', x: 'D’après vos réponses et vos images, nous préparons un devis gratuit. Le traitement d’un appartement est proposé **dès 120 € TTC**. Un local professionnel, une maison ou plusieurs logements passent par un devis dédié. Les éléments qui font varier la somme sont expliqués dans nos [tarifs contre les puces](/tarifs/puces).' },
      { t: 'Nous vérifions vos réponses', x: 'Sur place, le technicien relit vos notes et regarde par lui-même : couchages, plinthes, joints, dessous de meubles, textiles, cave si elle est en cause. Il arrive qu’une réponse donnée de bonne foi soit démentie par une plinthe. C’est normal, un entretien sert à ouvrir des pistes, pas à les fermer.' },
      { t: 'Nous traitons ce qui est confirmé', x: 'Un **insecticide professionnel** est appliqué aux sols et aux textiles concernés, avec un **régulateur de croissance** pour que les œufs et les larves ne donnent pas d’adultes. La vapeur sèche s’ajoute sur les tissus qui l’acceptent. Tout le monde sort, chat compris, jusqu’à l’heure donnée.' },
      { t: 'Vous gardez les réponses', x: 'Quand rentrer, quoi laver, à quel rythme aspirer, que penser d’une puce aperçue le dixième jour : tout est dit avant notre départ. Si besoin, un autre passage est organisé. L’attestation accompagne la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 17e (75017) : cinq appels types, reconstitués question par question',
    cas: [
      { t: 'Appel type n° 1 : « Je n’ai jamais eu d’animal »', x: '« Depuis quand ? » Dix jours. « Et que s’est-il passé il y a dix jours ? » Un retour de vacances. « Quelqu’un dormait chez vous ? » Une amie, avec son chat. En quatre répliques, le canapé-lit devient le premier lieu à examiner, et l’amie la première personne à prévenir. Notre page [puces sans chien ni chat](/blog/puces-maison-sans-animal) est faite pour ce type d’appel.' },
      { t: 'Appel type n° 2 : « Tout l’immeuble est infesté »', x: '« Combien de voisins vous l’ont dit ? » Un seul, au même étage. « Avez-vous un point commun ? » La même personne garde leurs deux chiens. L’immeuble entier se réduit à deux logements et un métier. Le hall n’a pas besoin de produit, les deux appartements oui.' },
      { t: 'Appel type n° 3 : « Je viens de tout nettoyer, il n’y a plus rien à voir »', x: '« Avez-vous gardé une photo ? » Non, mais le sac de l’aspirateur est encore là, fermé. Il sera montré au technicien avant d’être jeté dehors. L’inspection porte sur les joints du parquet, là où le grand ménage n’a pas pu passer. Le nettoyage n’a pas été inutile, il a simplement effacé les indices faciles.' },
      { t: 'Appel type n° 4 : « Ça pique au bureau, pas chez moi »', x: '« À quel poste ? » Près de la photocopieuse, sur la moquette. « Un animal vient-il au travail ? » Un chien, le mercredi. L’employeur reprend l’échange, car c’est lui qui doit autoriser l’accès. Une visite hors des heures d’ouverture est organisée, avec une photo du plan de l’étage.' },
      { t: 'Appel type n° 5 : « J’ai peur que ce soient des punaises »', x: '« L’insecte saute-t-il ? » Oui. « Est-il plat vu du dessus, ou mince vu de face ? » Mince. Le mot punaise s’éloigne, sans disparaître tout à fait tant que le lit n’a pas été contrôlé. Une photo reçue sur WhatsApp confirme. L’inquiétude baisse, le plan d’action change, le matelas reste.' },
    ],
  },
  quiPaie: {
    titre: '« Et c’est à moi de payer ? » : les frais de puces en location et en copropriété dans le 17e',
    paras: [
      'C’est la question que l’on pose à la fin, un peu gêné. Elle devrait venir plus tôt, car la réponse dépend de vos preuves. Avec **60,8 %** de ménages locataires, le 17e connaît bien le sujet. Commencez par dater : première piqûre, entrée dans les lieux, dernier traitement de l’animal. Un foyer constaté dès l’installation pointe vers une situation antérieure, donc vers le bailleur, à qui la loi du 6 juillet 1989 impose un logement décent, exempt d’infestation d’espèces nuisibles et parasites.',
      'Un foyer apparu après plusieurs années, avec un chat non protégé, se présente autrement : le locataire prend en principe les frais à sa charge. Entre les deux, il y a des dossiers flous. Écrivez alors au bailleur un message daté, avec les photos, et demandez-lui sa position avant d’engager les travaux. Si vous n’arrivez pas à vous entendre, l’ADIL de Paris vous informe sans prendre parti, et la conciliation peut éviter le tribunal.',
      'Une cave, un hall, un local à vélos ? Appelez votre **syndic**, pas votre voisin. Lui seul peut faire intervenir une entreprise dans ces espaces au nom de la copropriété. Cette dépense figure parmi les charges récupérables, ce qui permet au bailleur d’en demander le remboursement au locataire dans les conditions prévues. Pour préparer votre courrier, lisez [nuisibles : locataire, propriétaire ou syndic ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Que dois-je avoir sous la main avant de vous appeler ?', a: 'Une photo de l’insecte si vous en avez une, la date des premières piqûres, le nombre de pièces, la nature des sols et la date de votre emménagement. Ajoutez l’espèce et le nombre des animaux présents ou passés récemment. Si vous n’avez rien de tout cela, appelez quand même : nous reconstituerons ensemble.' },
    { q: 'Pouvez-vous confirmer des puces uniquement par téléphone ?', a: 'Non, pas avec certitude. L’appel donne une forte présomption et permet d’établir un devis. La confirmation passe par une photo nette ou par l’inspection sur place. Nous préférons vous dire « c’est probable » et vérifier, plutôt que traiter votre appartement sur la foi d’un seul adjectif.' },
    { q: 'Quel budget prévoir pour un traitement contre les puces dans le 17e ?', a: 'Pour un appartement, comptez **à partir de 120 € TTC**. Le montant exact dépend des pièces touchées, de leurs sols et des textiles. Vous l’obtenez gratuitement, après quelques questions et des photos, avant de prendre votre décision.' },
    { q: 'Mon studio fait une seule pièce : comment savoir où se trouve le foyer ?', a: 'Divisez-le en quatre coins et testez-les l’un après l’autre, avec des chaussettes blanches, cinq minutes chacun. Notez combien d’insectes s’y accrochent. Le coin le plus actif se situe en général près d’un tapis ou d’une zone peu aspirée. Ne vous étonnez pas d’en trouver partout, mais dites-nous lequel l’emporte.' },
    { q: 'Je suis à la frontière de Levallois et je déménage le mois prochain : attendre ou traiter ?', a: 'Traitez avant. Un déménagement met en mouvement tapis, matelas et cartons, donc des œufs et des cocons, vers un logement sain. Prévenez aussi le bailleur que vous quittez et, si nécessaire, l’entreprise qui porte vos affaires. L’attestation vous sera utile au moment de rendre les clés.' },
    { q: 'Les puces peuvent-elles venir du square où je promène mon chien ?', a: 'Un chien peut en rencontrer dehors, au contact d’autres animaux ou dans un recoin ombragé et humide. Une pelouse bien ensoleillée leur convient peu. Le square n’est donc ni coupable ni innocent. Ce qui compte pour vous est ce que l’animal rapporte, et le vétérinaire est le bon interlocuteur sur ce point.' },
    { q: 'Je suis piqué uniquement le matin, au lit : est-ce encore une puce ?', a: 'C’est possible si un animal dort avec vous, moins évident sinon. Inspectez les coutures du matelas, le sommier et la tête de lit : des punaises laissent des taches et des mues. Regardez aussi la descente de lit, où des puces peuvent attendre vos pieds. Envoyez-nous des photos des deux endroits.' },
    { q: 'L’entreprise a-t-elle besoin de l’accord de mon propriétaire pour intervenir ?', a: 'Pour traiter chez vous à votre demande, vous pouvez décider en tant qu’occupant. L’avertir reste une bonne idée, par écrit, surtout si vous estimez que les frais lui reviennent ou si des meubles lui appartiennent. Son accord devient indispensable si l’on doit déposer un revêtement ou modifier le logement.' },
    { q: 'Une moquette de 1990 dans une chambre : faut-il l’arracher avant votre venue ?', a: 'Surtout pas avant. La déposer à sec libère une poussière qui contient peut-être des larves et des cocons, et vous la feriez traverser tout l’appartement. Nous inspectons d’abord. Si elle doit partir, nous fixons ensemble le bon moment, et vous la sortez découpée, roulée et emballée.' },
    { q: 'Est-ce une urgence si je vis avec un bébé ?', a: 'C’est une raison de nous le dire dès la première phrase. Installez son lit dans la pièce la moins touchée, lavez sa literie, évitez les jeux au sol et n’appliquez aucun insecticide autour de lui. Pour des boutons étendus ou de la fièvre, contactez son médecin. Nous convenons ensuite d’un horaire où il pourra sortir.' },
    { q: 'Mon chat reste sur le balcon du cinquième étage : peut-il avoir des puces ?', a: 'Oui, même s’il n’a jamais touché le trottoir. Une puce peut entrer avec un visiteur, un autre chat, un vêtement posé sur un couchage infesté ou un meuble. Un vétérinaire vérifiera le pelage et choisira la protection. De notre côté, nous examinons son panier et le bord de fenêtre où il s’installe.' },
    { q: 'Pourquoi me demandez-vous si le logement était vide ?', a: 'Parce que l’absence d’habitants ne fait pas mourir une puce déjà formée dans son cocon. Elle peut attendre un signe de vie, vibration ou chaleur, et se montrer à votre arrivée. Une vacance de plusieurs mois est donc une information aussi utile que la présence d’un chat.' },
    { q: 'Un hôtel du 17e peut-il vous appeler pour une seule chambre ?', a: 'Oui. Donnez-nous le numéro, la date du signalement, le type de sol et l’heure à laquelle la chambre peut rester fermée. Précisez si un client voyageait avec un animal. Le linge attend dans un sac clos, la chambre n’est pas relouée avant l’inspection. Le devis est établi pour ce périmètre.' },
    { q: 'Puis-je dormir chez moi le soir du traitement ?', a: 'En règle générale, oui, une fois passée l’heure de retour indiquée et le logement aéré. Le délai dépend de ce qui a été appliqué et du séchage. Prévoyez une solution de repli pour une personne fragile ou un très jeune enfant, et gardez des draps propres dans un sac fermé.' },
    { q: 'Je suis malentendant : peut-on tout faire par écrit ?', a: 'Oui, WhatsApp convient très bien. Envoyez une photo, votre adresse, le nombre de pièces, les animaux et vos disponibilités. Les réponses restent visibles, ce qui est pratique pour relire les consignes avant et après le traitement. Le jour venu, indiquez au technicien comment vous préférez échanger sur place.' },
    { q: 'Un aspirateur robot peut-il remplacer l’aspiration quotidienne ?', a: 'Il aide sur les grandes surfaces, il ne la remplace pas. Son réservoir est petit et il ignore les bords, l’envers d’un tapis ou les coussins. Passez l’appareil classique avec un suceur fin le long des plinthes, puis videz tout dehors. Un bac laissé plein sur sa station garde ce qu’il a ramassé.' },
    { q: 'Vous ai-je appelé trop tôt si je n’ai vu qu’une seule puce ?', a: 'Non. Les adultes ne forment qu’environ 5 % de l’ensemble, donc une seule puce visible pose une question légitime. Elle peut aussi être arrivée avec vous ce matin même. Capturez-la avant de réclamer un traitement, surveillez trois jours avec des chaussettes claires, faites vérifier l’animal. Si une autre se présente, l’inspection s’impose.' },
    { q: 'Peut-on avoir à la fois des puces et des souris ?', a: 'Oui, et l’une peut expliquer l’autre, puisque des rongeurs transportent des puces. Bruits nocturnes, crottes et emballages percés sont à mentionner pendant l’appel. Si l’inspection le confirme, la [dératisation à Paris 17e](/deratisation/paris-17) et le traitement des puces sont organisés ensemble pour ne pas laisser d’insectes sans hôte.' },
    { q: 'Mon enfant a peut-être avalé une puce : que faire ?', a: 'Ne paniquez pas et appelez son médecin ou votre pharmacien. Un petit ténia, **Dipylidium caninum**, peut se transmettre par une puce avalée. Cela concerne surtout les animaux, rarement les enfants. Seul un soignant peut dire s’il y a lieu de surveiller ou d’analyser quelque chose.' },
    { q: 'Prenez-vous les appels des villes et arrondissements autour du 17e ?', a: 'Oui. Nous nous rendons dans le [16e](/puces/paris-16) et le [18e](/puces/paris-18), à [Neuilly-sur-Seine](/puces/neuilly-sur-seine) et [Levallois-Perret](/puces/levallois-perret) à l’ouest, à [Clichy](/puces/clichy) au nord. L’entretien est le même, seul le code postal change. Pour toute la ville, consultez [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P17, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, NPIC_PUCES, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 17e (75017) : sept questions, sept réponses pour préparer votre appel',
      points: [
        '**Qu’avez-vous vu ?** Un insecte brun de 1 à 3 mm qui saute, à photographier si possible.',
        '**Où ?** La pièce, le meuble et la partie du corps piquée, pas seulement « à la maison ».',
        '**Depuis quand ?** Une date, puis ce qui s’est passé dans les semaines précédentes.',
        '**Qui ?** Animal présent, animal de passage, ancien occupant, rongeurs.',
        '**Combien ?** Dès 120 € TTC l’appartement, devis gratuit ([le détail des prix](/tarifs/puces)).',
        '**Quand ?** Sept jours sur sept, soir et week-end, au 07 68 07 72 19.',
        '**Et après ?** Aspiration régulière, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Une réponse honnête a aussi ses limites : les tableaux de l’Insee décrivent les logements et les habitants du 17e, pas la présence de puces, que personne n’y recense. Les mesures sur l’insecte sont celles des organismes nommés dans les sources. Pour suivre le raisonnement dans le détail, voyez [comment se déroule la vie d’une puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Vous préférez répondre à un questionnaire en images ? Essayez notre outil pour [identifier un nuisible](/identifier-nuisible), puis envoyez-nous le résultat. La présentation complète du service se trouve sur la page [puces : notre méthode](/services/puces).',
    methodes: {
      titre: 'Élimination des puces dans le 17e : à chaque réponse correspond un moyen',
      intro: 'L’entretien n’est pas une formalité. Ce que vous nous dites décide du matériel que nous sortons, et de celui qui reste dans le véhicule.',
      items: [
        { t: '« Le chat dort sur le canapé »', x: 'Housses à 60 °C si elles le supportent, vapeur sèche sur l’assise, produit au sol autour du meuble. Le chat, lui, a rendez-vous chez son vétérinaire.' },
        { t: '« J’ai du parquet dans tout l’appartement »', x: 'Suceur fin dans chaque joint, puis insecticide et régulateur de croissance le long des plinthes et dans les zones où l’animal s’allonge.' },
        { t: '« Le logement était vide »', x: 'Toutes les pièces sont contrôlées, même celles qui semblent calmes. L’objectif est de trouver où les cocons patientent avant de meubler.' },
        { t: '« J’entends des souris »', x: 'Nous recherchons les passages. La dératisation et la fermeture des trous s’ajoutent au traitement, sinon la source reste active.' },
        { t: '« J’ai déjà essayé un fumigène »', x: 'Dites-le sans gêne, avec la date et la notice. L’université du Kentucky ne recommande pas ce procédé contre les puces. L’inspection reprend de zéro.' },
      ],
    },
    pourquoi: {
      titre: 'Six questions à poser à toute société de désinsectisation avant de lui ouvrir la porte',
      items: [
        { t: '« Êtes-vous certifiés ? »', x: 'Notre réponse : oui, les techniciens ont le **Certibiocide**, exigé pour utiliser ces insecticides dans un cadre professionnel.' },
        { t: '« Le devis est-il payant ? »', x: 'Non. Il est gratuit et repose sur vos photos ou sur l’échange téléphonique.' },
        { t: '« Traitez-vous mon chien ? »', x: 'Non, et nous ne vous conseillons aucun médicament. C’est le métier du vétérinaire, dont l’action complète la nôtre.' },
        { t: '« Et si des puces reviennent ? »', x: 'La garantie d’un an s’applique. Nous regardons ce qui se passe avant de décider d’un nouveau traitement.' },
        { t: '« Mes voisins vont-ils le savoir ? »', x: 'Un véhicule sans marquage est possible sur demande. Le reste dépend de ce que vous choisissez de raconter.' },
        { t: '« Aurai-je un document ? »', x: 'Oui, une attestation, à remettre au bailleur, au syndic ou à garder avec votre bail.' },
      ],
    },
    attente: {
      titre: 'Entre l’appel et la visite dans le 17e : cinq choses à faire, cinq à laisser',
      faire: [
        'Tenir un **carnet** : date, pièce, nombre de piqûres, nombre d’insectes.',
        'Appeler le **vétérinaire** si un animal vit avec vous, sans attendre notre passage.',
        'Aspirer **lentement** les tapis, les bords et les joints, puis sortir le sac.',
        'Regrouper le **linge de l’animal** et le laver à 60 °C si l’étiquette le permet.',
        'Noter vos **questions** : celles que l’on oublie reviennent toujours le lendemain.',
      ],
      eviter: [
        'Effacer les **photos floues** : associées à une autre, elles peuvent encore aider.',
        'Changer de **chambre** chaque soir, au risque d’emmener des puces de lit en lit.',
        'Pulvériser des **insecticides** achetés au hasard : ils ne remplacent pas un traitement professionnel.',
        'Déposer un **matelas** dans le hall en attendant de savoir s’il est touché.',
        'Minimiser par gêne : un **détail caché** peut faire traiter la mauvaise pièce.',
      ],
      note: 'De retour de congés, des piqûres dès le premier soir ? Lisez avant de défaire les sacs : [puces et logement resté vide](/blog/puces-retour-de-vacances-logement-vide).',
    },
    tarifsIntro: 'Trois réponses suffisent pour estimer un prix : combien de pièces sont touchées, quels sont les sols, y a-t-il un animal ou des rongeurs. Le devis reste gratuit, même si vous décidez de réfléchir.',
    garantie: {
      titre: '« J’en ai revu une ! » : la garantie anti-puces à Paris 17e, expliquée au téléphone',
      paras: [
        '« Combien, et quand ? » Si vous répondez « une, hier, au sixième jour », respirez. Après un traitement avec régulateur de croissance, des puces continuent d’émerger pendant deux semaines environ. « Avez-vous aspiré ? » Tous les jours ou un jour sur deux, voilà le bon rythme. « L’animal a-t-il vu le vétérinaire ? » Si non, c’est la prochaine tâche de votre liste.',
        'Si vous nous dites « il y en a toujours autant après un mois », la conversation change. Le repère de l’université du Kentucky est de quatre semaines : au-delà, il peut falloir recommencer. Vous disposez d’une **garantie d’un an**, et nous reprenons l’entretien depuis le début. Un nouvel animal ? Un canapé livré ? Une pièce oubliée ? La réponse manquante se trouve parfois dans la question que personne n’avait posée avant le premier traitement.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et immeubles du 17e : l’entretien téléphonique version professionnelle',
      intro: 'La personne qui appelle n’est pas toujours celle qui décide. Pour un professionnel, nous commençons donc par : qui signe, qui ouvre, qui prévient les occupants ? Le devis suit.',
      items: [
        { t: 'Vous dirigez un hôtel', x: 'L’arrondissement en compte 123, avec 7 668 chambres selon l’Insee. Quelle chambre, quel étage, quel animal annoncé à la réservation ? Isolez le linge et bloquez la vente de la chambre.' },
        { t: 'Vous gérez des bureaux', x: 'Où se trouve la moquette, quand les équipes partent-elles, un chien vient-il ? Nous intervenons hors présence du personnel et indiquons l’heure de réouverture.' },
        { t: 'Vous êtes syndic', x: 'Quels étages se plaignent, qui possède les clés des caves, un chat a-t-il été vu ? Ces réponses déterminent s’il faut traiter les communs ou seulement un logement.' },
        { t: 'Vous louez des logements', x: 'Le dernier occupant avait-il un animal ? Si oui, faites regarder les sols avant la prochaine entrée dans les lieux, et conservez l’attestation du traitement éventuel.' },
      ],
    },
    prevention: {
      titre: '« Comment éviter que ça recommence ? » : cinq réponses pour les habitants du 17e',
      items: [
        { t: 'Avec un animal', x: 'Un protocole antiparasitaire décidé par le vétérinaire, noté dans l’agenda comme un loyer : à date régulière.' },
        { t: 'Avant de signer un bail', x: 'Une question de plus pendant la visite : « Y a-t-il eu un chien ou un chat ? » Demandez aussi depuis quand l’appartement est vide.' },
        { t: 'Avant un achat d’occasion', x: 'Regardez sous les coussins, dans les coutures et sous le tissu du fond. Un vendeur qui possède trois chats ne ment pas forcément, mais inspectez davantage.' },
        { t: 'Avant de partir', x: 'Aspirez, videz le bac et lavez le panier. À votre retour, testez le salon en chaussettes blanches avant d’y poser les valises.' },
        { t: 'Toute l’année', x: 'Une pièce que l’on n’aspire jamais finit par abriter quelque chose. Donnez son tour au dessous du lit, au placard d’entrée et au coin du radiateur.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 17e (75017) : les trois phrases à dire en premier',
      paras: [
        '« Je suis dans le 17e, au quatrième étage. Nous sommes piqués depuis samedi dans le séjour. Il y a un nourrisson et un chat. » Trois phrases, et l’essentiel est là : le lieu, les faits, les personnes. En situation d’**urgence**, composez le **07 68 07 72 19**, y compris le soir et le week-end, ou écrivez sur WhatsApp avec une photo.',
        'Pendant que vous attendez, portez des vêtements longs et clairs, restez dans la pièce la moins touchée et ne pulvérisez rien. Une gêne respiratoire, un gonflement du visage ou un malaise ne relèvent pas d’un **exterminateur** : appelez d’abord les secours. Les puces peuvent attendre, pas votre santé.',
      ],
    },
    mairieNote: 'Un square, un trottoir, le parc Martin-Luther-King ? Adressez votre signalement à la Ville de Paris, par l’application DansMaRue. Une cour, un hall, une cave ? Voyez la copropriété et le syndic. Votre salon ? C’est vous, ou votre bailleur selon l’origine du problème.',
  },
}

export default fiche
