import type { RefontePun } from '@/lib/refonte-punaises'
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, inseeDep, photo } from './commun'

const INSEE = inseeDep('94', 'Val-de-Marne')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Quarante-sept communes, des tours de Créteil aux fermes de la Brie, et une équipe installée au milieu : à Saint-Maurice. Pour vos punaises de lit, le technicien ne traverse pas l’Île-de-France, il traverse un pont. Deux passages, un prix connu d’avance, une garantie d’un an.',
  societe: {
    titre: 'Punaises de lit dans le Val-de-Marne (94) : une équipe du département, pas une équipe de passage',
    paras: [
      'Allo Nuisible IDF est installée à **Saint-Maurice**, entre la Marne et le bois de Vincennes. Quand quelqu’un nous appelle de Maisons-Alfort ou de Nogent, il parle à des voisins. Cette proximité a une conséquence très concrète : nous connaissons les immeubles, les codes d’accès compliqués, les parkings introuvables et la façon dont on vit dans chaque ville.',
      'Le département réunit **1 426 929 habitants** et des logements qui ne se ressemblent pas. À Vincennes ou à Charenton, on dort derrière la cloison du voisin. À Santeny, on a un jardin autour de la chambre. Notre **société de désinsectisation** règle donc sa méthode sur le bâtiment avant de la régler sur l’insecte : gaines et paliers d’un côté, étages et combles de l’autre.',
      'Le **traitement des punaises de lit** s’appuie sur trois techniques. La **cryogénie** projette une neige carbonique à environ −78 °C. La **vapeur sèche** chauffe les fentes du bois et les coutures. L’**insecticide professionnel**, appliqué par un technicien **Certibiocide**, complète les deux autres quand la colonie est ancienne. Vous savez avant de dire oui laquelle sera employée, dans quelle pièce et pourquoi.',
      'Côté budget, un studio ou un T1 est traité dès **290 € TTC**, les deux visites comprises. Au-delà, le devis est gratuit et se fait sur photo. L’équipe s’occupe aussi des [cafards dans le Val-de-Marne](/cafards/val-de-marne), des [puces](/puces/val-de-marne) et des [souris](/souris/val-de-marne) : si l’insecte photographié n’est pas celui que vous pensiez, vous gardez le même interlocuteur.',
    ],
  },
  chiffres: [
    { valeur: '524 229', texte: 'appartements dans le Val-de-Marne, soit 77,5 % du parc (Insee, 2023). Plus de trois logements sur quatre ont donc un voisin de mur, de plafond ou de palier.', source: INSEE },
    { valeur: '335 959', texte: 'ménages locataires, 54,0 % de l’ensemble. Pour eux, la première lettre à écrire est destinée au propriétaire.', source: INSEE },
    { valeur: '69 531', texte: 'ménages arrivés dans leur logement depuis moins de deux ans : cela fait des milliers de matelas montés dans un ascenseur.', source: INSEE },
    { valeur: '11 %', texte: 'des ménages français ont eu affaire aux punaises de lit entre 2017 et 2022, d’après l’Anses. Vous n’êtes ni seul, ni fautif.', source: ANSES_AVIS },
  ],
  quartiers: {
    titre: 'Punaises de lit dans le 94 : les huit visages du Val-de-Marne, ville par ville',
    intro: 'Nous avons rangé les communes comme nous les vivons sur la route : par façon d’habiter plutôt que par ordre alphabétique. Cherchez la vôtre, sa page détaille les quartiers et les cachettes.',
    zones: [
      {
        nom: 'Autour de notre base, au confluent',
        texte: 'Ici, nous sommes à la maison. Résidences du plateau de Gravelle, studios proches de l’École vétérinaire, pavillons de Polangis, quais de Seine : en quelques rues, le décor change complètement. Les colonies les plus discrètes se logent dans les canapés-lits des petites surfaces, qu’on ouvre le soir et qu’on referme sans regarder dessous. Nos pages : [Saint-Maurice](/punaises-de-lit/saint-maurice), [Charenton-le-Pont](/punaises-de-lit/charenton-le-pont), [Maisons-Alfort](/punaises-de-lit/maisons-alfort), [Joinville-le-Pont](/punaises-de-lit/joinville-le-pont) et [Alfortville](/punaises-de-lit/alfortville).',
        photo: photo('saint-maurice', 'quai-de-la-republique.jpg', 'Le quai de la République à Saint-Maurice', 'Le quai de la République à **Saint-Maurice**, notre commune : c’est d’ici que partent nos techniciens pour tout le département.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_R%C3%A9publique_-_Saint-Maurice_(FR94)_-_2021-01-30_-_1.jpg'),
      },
      {
        nom: 'La lisière du bois de Vincennes et le nord-est',
        texte: 'Immeubles bourgeois collés les uns aux autres côté Paris, villas et jardins à mesure que l’on suit la Marne. Parquets cirés, moulures, têtes de lit anciennes : le bois domine, et avec lui les rainures. La vapeur y passe lentement, au rythme d’une main qui repasse. Au Perreux et à Bry, une maison de trois étages demande de visiter chaque chambre avant d’en traiter une seule. Nos pages : [Vincennes](/punaises-de-lit/vincennes), [Saint-Mandé](/punaises-de-lit/saint-mande), [Fontenay-sous-Bois](/punaises-de-lit/fontenay-sous-bois), [Nogent-sur-Marne](/punaises-de-lit/nogent-sur-marne), [Le Perreux-sur-Marne](/punaises-de-lit/le-perreux-sur-marne) et [Bry-sur-Marne](/punaises-de-lit/bry-sur-marne).',
        photo: photo('vincennes', 'rue-de-fontenay.jpg', 'La rue de Fontenay bordée d’immeubles à Vincennes', 'La rue de Fontenay à **Vincennes** : derrière ces façades serrées, on contrôle aussi l’appartement d’en face.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Fontenay_-_Vincennes_(FR94)_-_2021-04-22_-_1.jpg'),
      },
      {
        nom: 'Créteil, la boucle de Saint-Maur et le téléphérique',
        texte: 'La préfecture a ses tours rondes, son université et son grand hôpital ; Saint-Maur a ses villages de maisons ; le Câble 1 survole désormais Valenton et Limeil-Brévannes jusqu’à Villeneuve. Ce secteur mélange tout : la chambre d’étudiant, le pavillon de famille, le logement neuf livré au printemps. Un bâtiment récent n’a pas de punaises dans ses murs, mais il reçoit des sommiers qui ont déjà vécu. Nos pages : [Créteil](/punaises-de-lit/creteil), [Saint-Maur-des-Fossés](/punaises-de-lit/saint-maur-des-fosses), [Bonneuil-sur-Marne](/punaises-de-lit/bonneuil-sur-marne), [Sucy-en-Brie](/punaises-de-lit/sucy-en-brie), [Valenton](/punaises-de-lit/valenton) et [Limeil-Brévannes](/punaises-de-lit/limeil-brevannes).',
      },
      {
        nom: 'Les portes de Paris et la vallée de la Bièvre',
        texte: 'Métro, RER B, campus et hôpitaux : la vie va vite, les baux aussi. À Ivry, les immeubles en étoile de Renaudie emboîtent leurs logements, si bien qu’un mur peut séparer trois familles. À Cachan et au Kremlin-Bicêtre, les écoles font tourner les studios à chaque rentrée. Dans ces communes, on inspecte les contours de l’appartement avec le même sérieux que le lit. Nos pages : [Ivry-sur-Seine](/punaises-de-lit/ivry-sur-seine), [Le Kremlin-Bicêtre](/punaises-de-lit/le-kremlin-bicetre), [Gentilly](/punaises-de-lit/gentilly), [Arcueil](/punaises-de-lit/arcueil), [Cachan](/punaises-de-lit/cachan) et [Villejuif](/punaises-de-lit/villejuif).',
        photo: photo('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'La mairie d’Ivry-sur-Seine et les immeubles du centre-ville', 'Le centre d’**Ivry-sur-Seine** : des logements imbriqués, où l’on cherche les punaises des deux côtés du mur.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'La vallée de la Seine, de Vitry à Ablon',
        texte: 'Le fleuve aligne des quartiers très différents : cités des années 1950 à Vitry, tours de la dalle à Choisy, maisons familiales à Villeneuve-le-Roi et à Ablon, centre ancien en travaux à Villeneuve-Saint-Georges. Un chantier de rénovation mérite une attention particulière, car il déplace des familles et leurs meubles d’un immeuble à l’autre. Profitez du relogement pour contrôler la literie, pas après. Nos pages : [Vitry-sur-Seine](/punaises-de-lit/vitry-sur-seine), [Choisy-le-Roi](/punaises-de-lit/choisy-le-roi), [Villeneuve-le-Roi](/punaises-de-lit/villeneuve-le-roi), [Ablon-sur-Seine](/punaises-de-lit/ablon-sur-seine) et [Villeneuve-Saint-Georges](/punaises-de-lit/villeneuve-saint-georges).',
      },
      {
        nom: 'Orly, Rungis et le plateau',
        texte: 'Un aéroport, un marché qui travaille la nuit, des hôtels, et tout autour des familles qui vivent là à l’année. Les deux mondes se croisent : un salarié d’hôtel, un livreur, un voyageur en correspondance. À Rungis, le village compte moins d’habitants que certains quartiers de Vitry, mais il possède plus d’hôtels que toute autre commune du département. Nos pages : [Orly](/punaises-de-lit/orly), [Rungis](/punaises-de-lit/rungis), [Thiais](/punaises-de-lit/thiais), [Chevilly-Larue](/punaises-de-lit/chevilly-larue), [Fresnes](/punaises-de-lit/fresnes) et [L’Haÿ-les-Roses](/punaises-de-lit/l-hay-les-roses).',
        photo: photo('orly', 'vue-aerienne-grand-ensemble.jpg', 'Vue aérienne des quartiers est d’Orly et du parc des sports du Grand-Godet', 'Les quartiers est d’**Orly** vus du ciel : un grand ensemble se contrôle par cage d’escalier, jamais porte par porte au hasard.', 'Suaudeau', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue-aerienne-Orly-Grand-godet-Choisy-le-Roi-au-fond.jpg'),
      },
      {
        nom: 'Les coteaux de l’est, du Bois-l’Abbé au Morbras',
        texte: 'Sur une même colline voisinent les tours du Bois-l’Abbé et des lotissements où chacun taille sa haie. À Villiers, le sol de marne fait travailler les murs : une fissure derrière la commode devient un logement pour insecte plat. On la traite, puis on la rebouche. Nos pages : [Champigny-sur-Marne](/punaises-de-lit/champigny-sur-marne), [Chennevières-sur-Marne](/punaises-de-lit/chennevieres-sur-marne), [Villiers-sur-Marne](/punaises-de-lit/villiers-sur-marne), [Le Plessis-Trévise](/punaises-de-lit/le-plessis-trevise), [La Queue-en-Brie](/punaises-de-lit/la-queue-en-brie) et [Ormesson-sur-Marne](/punaises-de-lit/ormesson-sur-marne).',
        photo: photo('champigny-sur-marne', 'tour-rodin-bois-l-abbe.jpg', 'La Tour Rodin dans le quartier du Bois-l’Abbé à Champigny-sur-Marne', 'La tour Rodin au **Bois-l’Abbé** : la gaine technique relie les étages, l’inspection la suit.', 'Siciliathisma', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Rodin.png'),
      },
      {
        nom: 'La Brie boisée, au sud-est',
        texte: 'Forêt de Notre-Dame, vallée du Réveillon, vieux bourgs et rues de pavillons. On y possède son logement, on y reçoit la famille, on y garde tout : le lit d’appoint au grenier, l’ancien canapé dans la pièce du bas. C’est cet ameublement de réserve qui entretient une colonie après le traitement des chambres. Nos pages : [Boissy-Saint-Léger](/punaises-de-lit/boissy-saint-leger), [Marolles-en-Brie](/punaises-de-lit/marolles-en-brie), [Santeny](/punaises-de-lit/santeny), [Villecresnes](/punaises-de-lit/villecresnes), [Mandres-les-Roses](/punaises-de-lit/mandres-les-roses) et [Périgny](/punaises-de-lit/perigny).',
        photo: photo('marolles-en-brie', 'eglise.jpg', 'L’église Saint-Julien-de-Brioude de Marolles-en-Brie et son clocher', 'Le clocher de **Marolles-en-Brie** : dans une maison de village, on n’oublie ni le grenier ni la chambre du fond.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Julien_Brioude_-_Marolles-en-Brie_(FR94)_-_2022-05-22_-_1.jpg'),
      },
    ],
  },
  local: {
    titre: 'Ce que le Val-de-Marne change pour les punaises de lit : dix constats, chiffres à l’appui',
    paras: [
      '**Des studios de plus en plus présents.** Le département comptait 53 801 logements d’une pièce en 2012 ; il en compte **72 511** en 2023. Dans vingt mètres carrés, il n’existe pas de zone neutre : le manteau pend au-dessus du lit et le sac dort au pied. L’avantage, c’est qu’une matinée suffit à tout inspecter.',
      '**Les immeubles d’après-guerre.** Près de trois résidences principales sur dix ont été achevées entre 1946 et 1970, soit **183 248** logements. Dalles de béton, plinthes vissées, colonnes qui montent d’un trait du rez-de-chaussée au dernier étage. Le béton arrête la punaise, mais le trou percé autour du tuyau la laisse passer. Nous regardons donc derrière les cache-tuyaux avant de déplacer l’armoire.',
      '**Le logement social.** Les ménages en HLM loué vide sont **163 072**, et ils y vivent en moyenne depuis 15,3 ans. À Bonneuil ou à Vitry, un signalement rapide au gardien change tout : il connaît les étages, les absents, les portes à ouvrir en premier. Le guide [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social) explique quoi écrire.',
      '**Les pavillons.** Avec **138 188 maisons**, le 94 n’est pas qu’une affaire d’ascenseurs. À [Noiseau](/punaises-de-lit/noiseau), à Santeny ou sur les hauteurs de Sucy, la colonie ne file pas chez le voisin : elle prend son temps et gagne la chambre suivante. Quand les parents remarquent les piqûres, les enfants sont parfois concernés depuis un mois.',
      '**L’aéroport et ses hôtels.** Le département aligne 90 hôtels et **7 965 chambres**, dont une bonne part près d’Orly et de Rungis. Rien n’oblige un voyageur à ramener quoi que ce soit : cinq minutes de contrôle avant de défaire la valise suffisent ([que faire à l’hôtel](/blog/punaises-de-lit-hotel-que-faire)).',
      '**Le Marché de Rungis et le travail de nuit.** Ceux qui dorment le jour se font piquer le jour : l’insecte s’adapte au dormeur, pas à l’horloge. Si vos horaires sont décalés, dites-le au téléphone. Nous plaçons la visite sur vos heures d’éveil, soir et week-end compris, au même prix.',
      '**Les étudiants.** Créteil, Cachan, Villejuif, Maisons-Alfort : le département loge **190 010** jeunes de 15 à 24 ans, entre université, écoles d’ingénieurs et École vétérinaire. Le matelas laissé « en cadeau » par le locataire précédent est le premier objet à examiner, avant même la clé de la boîte aux lettres.',
      '**Les hôpitaux.** Henri-Mondor, Bicêtre, Gustave-Roussy, Charles-Foix : ici, on soigne, on accompagne et l’on dort parfois près d’un proche. Pour une personne fragile qui rentre chez elle, nous écartons l’insecticide de la chambre et préparons la pièce avec la famille. Notre [intervention à Ivry chez une personne âgée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) montre jusqu’où peut aller une infestation restée sans réponse.',
      '**Vivre seul.** Quatre ménages sur dix ne comptent qu’une personne : ils sont **250 545**. Aucun conjoint pour comparer les boutons, aucun enfant pour poser la question. Un proche qui passe le dimanche peut soulever le coin du drap et trancher en deux minutes.',
      '**Le métro, les bus, le téléphérique.** Quatre lignes de métro, cinq de RER, deux tramways et un câble : on bouge énormément dans ce département. Une punaise peut monter dans un sac, mais elle ne s’installe pas sur un quai, faute de dormeur. Inutile de désinfecter vos vêtements chaque soir : le vrai risque se trouve là où quelqu’un passe ses nuits ; l’article sur les [transports en commun](/blog/punaises-de-lit-transports-en-commun) remet le risque à sa place.',
    ],
  },
  intervention: {
    titre: 'Notre traitement des punaises de lit dans le Val-de-Marne, du premier message au dernier contrôle',
    etapes: [
      { t: '1. Vous montrez, nous identifions', x: 'Une image nette de l’insecte ou des points noirs, envoyée sur WhatsApp. Nous disons si c’est bien une punaise de lit et annonçons un montant, avant tout déplacement.' },
      { t: '2. Le logement est lu comme un plan', x: 'Le technicien part du couchage et avance en cercles : cadre, chevet, prises, plinthes, rideaux, canapé. Il note les pièces atteintes, celles qui sont saines et celles à surveiller.' },
      { t: '3. La colonie est attaquée partout à la fois', x: 'Froid sur les tissus et le matelas, chaleur dans les fentes du bois, produit professionnel seulement dans les fissures qui l’exigent. Aucun meuble n’a besoin de partir à la benne.' },
      { t: '4. Dix à quinze jours après, on vérifie', x: 'Les œufs éclosent en 7 à 15 jours : la seconde visite cueille ces larves avant qu’elles ne pondent. Vous recevez l’attestation et la garantie d’un an commence à courir.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de punaises de lit dans le 94 : six situations types et la réponse adaptée',
    cas: [
      { t: 'Un T3 dans une résidence de 1965', x: 'Deux chambres touchées, un voisin qui se gratte. Nous traitons l’appartement et rédigeons pour le bailleur la liste des logements accolés à visiter.' },
      { t: 'Une maison à Saint-Maur ou au Perreux', x: 'Quatre couchages, une chambre d’amis, un bureau avec convertible. Tout est inspecté le même matin, puis le devis fixe l’ordre des pièces.' },
      { t: 'Un studio meublé près d’un campus', x: 'Une seule pièce, un seul prix : **290 € TTC**. Le locataire garde ses affaires en sacs fermés, le bailleur reçoit l’attestation avant le bail suivant.' },
      { t: 'Une chambre médicalisée à domicile', x: 'Lit électrique, matelas à air, aides qui se relaient. Nous travaillons au froid et à la vapeur, en accord avec les soignants pour l’horaire.' },
      { t: 'Un retour de voyage par Orly', x: 'Trois boutons, une valise dans la chambre, aucun insecte vu. La bonne réponse est d’abord une inspection ; un traitement ne se vend pas sur une crainte.' },
      { t: 'Un foyer avec bébé', x: 'Lit à barreaux démonté, froid sur le matelas, vapeur dans les perçages, aucun insecticide dans la pièce ([punaises de lit et bébé](/blog/punaises-de-lit-bebe)).' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, propriétaire, HLM : qui règle le traitement des punaises de lit dans le Val-de-Marne ?',
    paras: [
      '**Le bail d’abord.** La loi du 6 juillet 1989, dans son article 6, exige du bailleur un logement sans espèces nuisibles ni parasites. Un locataire de Choisy ou de Vincennes a donc raison d’écrire à son propriétaire dès la première preuve, sans attendre que la chambre entière soit prise.',
      '**Le courrier qui fait avancer.** Quatre éléments suffisent : la date des premières piqûres, deux photos, les pièces concernées et votre numéro. Ajoutez notre constat si nous sommes déjà passés. Envoyez le tout par un moyen qui laisse une trace, puis gardez la réponse.',
      '**En logement social.** Passez par le gardien ou par le service locataires, et demandez explicitement que les appartements mitoyens soient visités. Un bailleur qui ne traite qu’une porte sur quatre risque de payer deux fois.',
      '**Vous êtes chez vous.** Près de 44 ménages val-de-marnais sur cent sont propriétaires : pour eux, la facture du logement est personnelle. En copropriété, prévenez tout de même le syndic, qui peut faire contrôler les gaines et les lots contigus.',
      '**Vous n’arrivez pas à vous entendre ?** La ligne nationale d’information sur les punaises de lit, dont le numéro figure sur le site public stop-punaises.gouv.fr (lien dans nos sources), indique les démarches et les recours. Notre dossier [location et copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les cas de désaccord.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement des punaises de lit dans le 94 ?', a: 'Dès **290 € TTC** pour un studio ou un T1, avec les deux visites et la garantie d’un an. Une maison ou un T4 se chiffre gratuitement, sur photo ou par téléphone ([les prix](/tarifs/punaises-de-lit)).' },
    { q: 'Couvrez-vous vraiment les 47 communes du Val-de-Marne ?', a: 'Oui, de Gentilly à Périgny, et le tarif du studio reste identique d’un bout à l’autre du département. Chaque commune possède sa propre page sur ce site.' },
    { q: 'Où se trouve votre entreprise ?', a: 'À Saint-Maurice, commune qui touche Charenton, Maisons-Alfort et Joinville. Nos techniciens en partent pour tout le département, de la porte de Gentilly à la boucle de l’Yerres.' },
    { q: 'Travaillez-vous le dimanche dans le Val-de-Marne ?', a: 'Oui, sept jours sur sept et en soirée, sans supplément. Le week-end convient d’ailleurs bien aux familles, car tout le monde peut aider à préparer les chambres.' },
    { q: 'Que mettre dans une photo pour avoir un avis fiable ?', a: 'Une pièce de monnaie à côté de l’insecte, une bonne lumière et un cliché du matelas en entier. Une punaise adulte mesure de 5 à 7 mm ; l’échelle évite de la confondre avec un anthrène.' },
    { q: 'Mon voisin a des punaises de lit, dois-je faire traiter mon appartement ?', a: 'Faites-le d’abord contrôler. Si rien n’est trouvé, il n’y a rien à traiter : surveillez le mur commun, votre literie et les prises pendant quelques semaines.' },
    { q: 'Les tours de Créteil ou de Choisy sont-elles plus difficiles à traiter ?', a: 'L’appartement, non. Ce qui complique, c’est le nombre de portes : il faut l’accord du bailleur pour visiter au-dessus, au-dessous et sur le palier. Nous lui remettons la liste.' },
    { q: 'Une maison isolée peut-elle être infestée ?', a: 'Oui. Les punaises n’arrivent pas du jardin mais par les bagages, les invités et le mobilier de seconde main. Une villa de la Brie est donc exposée aux mêmes visiteurs qu’un deux-pièces.' },
    { q: 'Faut-il vider les armoires avant votre visite ?', a: 'Pas forcément. Attendez notre avis : nous indiquons les meubles à libérer selon la distance au lit. Vider tout, trop tôt, disperse les insectes ([bien préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit)).' },
    { q: 'Pouvez-vous traiter sans insecticide ?', a: 'Oui. Le [froid](/services/cryogenie-punaises-de-lit) et la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) agissent par la température, sans biocide. Cette formule demande un travail plus lent et une préparation soignée.' },
    { q: 'Peut-on rester chez soi pendant l’intervention ?', a: 'Avec le froid et la vapeur, il suffit de changer de pièce. Si un insecticide est appliqué, le technicien précise combien de temps rester dehors et comment aérer au retour.' },
    { q: 'Et mes animaux ?', a: 'Chat et chien attendent dans une pièce non traitée ou chez un proche. Signalez aussi un aquarium ou une cage : ils se déplacent ou se couvrent avant le début du travail.' },
    { q: 'Combien de temps vit une punaise sans piquer ?', a: 'Un adulte peut tenir plusieurs mois. Partir en vacances ou dormir chez des amis ne règle donc rien ; la colonie attend votre retour.' },
    { q: 'Les punaises de lit transmettent-elles des maladies ?', a: 'Aucune transmission n’est connue à ce jour, selon l’Anses. Restent les démangeaisons, le mauvais sommeil et l’anxiété, qui justifient d’agir vite. En cas de réaction importante, consultez un médecin.' },
    { q: 'Ma résidence neuve de Cachan ou d’Ivry peut-elle en avoir ?', a: 'Oui, dès le premier emménagement. Le béton neuf n’apporte pas d’insecte, le mobilier de chaque nouvel occupant peut en apporter. Un contrôle des lits à l’arrivée prend dix minutes.' },
    { q: 'Le véhicule porte-t-il une inscription ?', a: 'Dites-nous si vous préférez la discrétion : nous venons alors avec un véhicule neutre, et rien ne renseigne les passants sur le motif de la visite.' },
    { q: 'Faites-vous venir un chien détecteur dans le Val-de-Marne ?', a: 'C’est possible, sur devis. Le flair sert surtout quand les piqûres continuent sans aucune trace visible, ou pour contrôler un étage complet ([détection canine](/blog/detection-canine-punaises-de-lit)).' },
    { q: 'Que vaut une housse intégrale sur le matelas ?', a: 'Elle emprisonne ce qui reste dedans et supprime les coutures où se cacher. Elle ne traite ni le sommier, ni les plinthes : c’est un complément, posé après notre venue ([les housses](/blog/housse-anti-punaises-de-lit)).' },
    { q: 'Je déménage du Val-de-Marne : comment ne pas emmener les punaises ?', a: 'Faites traiter avant le départ, puis emballez la literie dans des housses fermées. Un carton rempli dans une chambre infestée se marque d’une croix et s’ouvre en dernier, au-dessus d’une baignoire.' },
    { q: 'Que se passe-t-il si une punaise réapparaît après vos deux visites ?', a: 'Photographiez-la et prévenez-nous. Durant un an, nous revenons gratuitement dans les pièces traitées, puis nous cherchons si elle a survécu ou si elle est arrivée de l’extérieur.' },
    { q: 'Donnez-vous un document pour mon propriétaire ?', a: 'Oui : un constat des pièces atteintes, puis une attestation datée à la fin. Ces deux feuilles suffisent dans un dossier de location, d’agence ou de syndic.' },
  ],
  faqComplete: true,
  sources: [INSEE, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
  blocs: {
    essentiel: {
      titre: 'Punaises de lit dans le Val-de-Marne (94) : ce qu’il faut retenir',
      points: [
        '**Où** : 47 communes, une base unique à Saint-Maurice.',
        '**Combien** : 290 € TTC pour un studio ou un T1, seconde visite comprise ; [devis gratuit](/tarifs/punaises-de-lit) pour le reste.',
        '**Comment** : neige carbonique, vapeur sèche, insecticide professionnel si le cas le demande.',
        '**Quand** : tous les jours, soirée et week-end au même tarif.',
        '**Après** : un an de garantie et une attestation datée.',
        '**Pour qui** : familles, étudiants, bailleurs, hôtels, établissements de soin.',
      ],
    },
    barometre: 'Combien de foyers touchés, combien d’argent dépensé, quels textes de loi : le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) rassemble les données publiques, sources comprises.',
    interventionNote: 'Un exemple dans le département : à Créteil, la colonie tenait tout entière dans [les trous des lattes](/blog/punaises-de-lit-creteil-sommier-lattes). Un matelas neuf n’y aurait rien changé.',
    methodes: {
      titre: 'Froid, chaleur ou produit : le bon traitement selon votre logement du 94',
      intro: 'Il n’existe pas de meilleure méthode dans l’absolu. Il en existe une bonne pour votre lit, une autre pour votre parquet, et le technicien passe de l’une à l’autre.',
      items: [
        { t: 'Le froid, pour ce qu’on ne peut pas laver', x: 'Matelas, fauteuil, livres, jouets : la neige carbonique fige l’insecte au contact et disparaît sans mouiller. Voir notre [chantier de sommier](/blog/cryogenie-punaises-de-lit-sommier).' },
        { t: 'La vapeur sèche, pour le bois et les coutures', x: 'Dans les parquets de Saint-Mandé ou les vieilles armoires de famille, la chaleur descend là où aucune brosse n’entre. L’outil avance de quelques centimètres à la fois.' },
        { t: 'L’insecticide, pour les cas installés', x: 'Il forme une barrière dans les fissures, sur la route que l’insecte emprunte la nuit. Il est posé par un technicien certifié, à distance des draps et des jouets.' },
        { t: 'Le mélange des trois, pour les grands logements', x: 'Une maison à deux étages ou un T5 ne se traite pas d’un seul geste. Chaque pièce reçoit ce qui lui convient, et le compte rendu le précise.' },
      ],
      note: 'Grossesse, asthme, nourrisson, traitement médical : signalez-le dès l’appel, nous partons alors sur une formule sans insecticide.',
    },
    pourquoi: {
      titre: 'Une société anti-punaises de lit basée dans le Val-de-Marne : quatre avantages mesurables',
      items: [
        { t: 'Le retour est simple', x: 'La seconde visite et la garantie n’ont de valeur que si l’équipe peut revenir. Entre Saint-Maurice et chez vous, il y a une rivière ou un bout de bois.' },
        { t: 'Des chantiers près de chez vous', x: 'Créteil, Ivry, L’Haÿ, Vincennes : nos récits illustrés viennent du département. À Vincennes, le sol était [couvert d’insectes morts](/blog/punaises-de-lit-vincennes-punaises-mortes) dix jours après.' },
        { t: 'Une seule personne au bout du fil', x: 'Du premier message à l’attestation, vous n’expliquez votre histoire qu’une fois. Le technicien arrive avec vos photos et vos réponses en tête.' },
        { t: 'Un montant écrit', x: 'Il est fixé avant la visite et ne bouge pas parce que l’on sonne un samedi soir.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée dans le Val-de-Marne : les gestes qui aident et ceux qui compliquent',
      faire: [
        'Écarter le lit du mur d’une largeur de main.',
        'Fermer le linge de la chambre dans des sacs, puis laver à **60 °C**.',
        'Noter qui a été piqué, quand et dans quelle pièce.',
        'Conserver un insecte dans un flacon ou sous un ruban adhésif transparent.',
        'Avertir le gardien, le syndic ou le propriétaire par écrit.',
      ],
      eviter: [
        'Émigrer sur le canapé du salon.',
        'Descendre le matelas à la cave « le temps de voir ».',
        'Mélanger eau de Javel, vinaigre et aérosols.',
        'Prêter une valise ou une couverture pendant cette période.',
        'Démonter soi-même les meubles et stocker les morceaux dans le couloir.',
      ],
      note: 'Un objet délicat et propre peut patienter au congélateur, réglé à −20 °C, durant trois jours au moins. Comptez 72 h à partir du moment où il est froid à cœur.',
    },
    tarifsIntro: 'Un studio de Gentilly et un studio de Villecresnes paient la même chose. Seules la surface et l’étendue de la colonie font évoluer le devis.',
    garantie: {
      titre: 'La garantie d’un an, vue du Val-de-Marne',
      paras: [
        'Elle vaut douze mois et porte sur les pièces que nous avons traitées. Une trace fraîche, une piqûre qui recommence, un insecte sur le drap : envoyez l’image, nous reprenons le dossier là où il s’était arrêté, sans nouvelle facture.',
        'Nous vous demandons en échange deux précautions de bon sens. Suivre la feuille de préparation, d’abord. Contrôler ensuite tout couchage qui entre après nous, du lit parapluie prêté au canapé trouvé sur une annonce. Quand la source se situe derrière le mur, le compte rendu l’indique, et c’est au bailleur ou au syndic d’ouvrir la porte suivante.',
      ],
    },
    pros: {
      titre: 'Hôtels d’Orly, foyers, cliniques, bailleurs : l’intervention pour les professionnels du 94',
      items: [
        { t: 'Hôtels et résidences autour de l’aéroport', x: 'Chambre fermée, traitement au froid, contrôle des chambres situées de part et d’autre, puis document daté pour votre registre.' },
        { t: 'Bailleurs et syndics', x: 'Un tableau par cage d’escalier : portes visitées, portes absentes, portes atteintes. Le même technicien suit l’immeuble jusqu’à sa clôture.' },
        { t: 'Foyers et maisons d’enfants', x: 'Nous avons traité au froid [un foyer pour enfants](/blog/cryogenie-punaises-de-lit-foyer-enfants), chambre après chambre, en respectant la vie du lieu.' },
        { t: 'Bureaux, vestiaires, salles de garde', x: 'Un lit de repos ou un fauteuil de veille se contrôle comme un lit d’hôtel. Horaires décalés possibles ([au travail](/blog/punaises-de-lit-au-travail)).' },
      ],
    },
    prevention: {
      titre: 'Garder les punaises de lit hors de chez soi dans le Val-de-Marne : six habitudes simples',
      liste: [
        '**Au retour d’Orly ou d’une gare** : le bagage s’arrête dans l’entrée ou la salle d’eau, jamais sur la couette.',
        '**Avant de louer** : une lampe rasante sur les plinthes, pendant l’état des lieux.',
        '**À la brocante** : du bois, du métal, du verre ; pas de rembourrage.',
        '**Avec les invités** : lit d’appoint refait et regardé après chaque séjour.',
        '**Dans les murs** : trous de tuyaux et fissures bouchés au mastic.',
        '**Une fois par mois** : le matelas soulevé, les quatre coins éclairés.',
      ],
    },
    urgence: {
      titre: 'Urgence punaises de lit dans le Val-de-Marne : l’ordre dans lequel nous procédons',
      paras: [
        'Composez le **07 68 07 72 19** ou envoyez votre image. Trois questions suivent : qui dort dans la pièce, depuis quand, et que contient le logement autour. Avec ces réponses, nous annonçons le prix et cherchons ensemble le premier créneau qui vous convient, dimanche compris.',
        'Certaines urgences passent devant les autres : un nouveau-né, une personne alitée, un état des lieux déjà fixé, une chambre d’hôtel à rouvrir. Dites-le sans détour. En attendant, gardez votre lit : c’est là que la colonie vous cherche, et c’est là que nous la trouverons le plus vite.',
      ],
    },
    mairieNote: '**Où se renseigner dans le Val-de-Marne** : le site public **stop-punaises.gouv.fr** et sa ligne téléphonique, votre bailleur, puis le service d’hygiène de votre commune quand il existe. Pour un encombrant infesté, contactez le service de collecte avant de le sortir, et emballez-le entièrement.',
  },
}

export default fiche
