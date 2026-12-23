// Punaises de lit dans les Hauts-de-Seine (23/12/2026) : page département, texte écrit à la main
import type { RefontePun } from '@/lib/refonte-punaises'
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, inseeDep, photo } from './commun'

const INSEE = inseeDep('92', 'Hauts-de-Seine')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Trente-six communes enroulées autour de la Seine, et pas deux chambres pareilles : un studio de tour à Courbevoie, une cité-jardin de brique à Suresnes, une villa sous les arbres à Vaucresson, un hôtel d’affaires à Puteaux. Nous cherchons la punaise de lit là où elle dort, nous la traitons par le froid, la vapeur sèche ou un insecticide professionnel, puis nous revenons vérifier. Le prix est écrit avant le trajet, la garantie dure un an.',
  societe: {
    titre: 'Société de désinsectisation dans les Hauts-de-Seine (92) : une équipe habituée aux étages, aux badges et aux gardiens',
    paras: [
      'Dans le 92, on habite les uns au-dessus des autres. L’Insee y dénombre **754 911 résidences principales** (2023), et près de neuf logements sur dix sont des appartements. La conséquence est simple : une chambre infestée partage une cloison, un plafond et un plancher avec quelqu’un d’autre. Notre travail commence dans votre lit, mais notre raisonnement englobe ce qui l’entoure.',
      'Notre **société de désinsectisation** est basée à Saint-Maurice, dans le Val-de-Marne. Elle rejoint les Hauts-de-Seine **7 jours sur 7**, y compris le soir et le week-end, sans supplément. Dites-nous en réservant s’il faut un code, un badge ou l’accord d’un poste de sécurité : dans une tour, cette précision vaut autant qu’une adresse.',
      'Pour le **traitement des punaises de lit**, nous disposons de trois outils : la neige carbonique, projetée à environ −78 °C, la vapeur sèche et l’insecticide réservé aux techniciens **Certibiocide**. Un lit capitonné de Neuilly, une couchette en métal à Nanterre et un parquet de 1900 à Montrouge n’appellent pas le même geste. Nous vous expliquons notre choix avant de brancher quoi que ce soit.',
      'Un studio ou un T1 se traite dès **290 € TTC**, avec les deux passages. Pour une surface plus grande, le devis est gratuit et se prépare à partir de vos photos. Un autre insecte vous préoccupe ? Voyez nos pages [cafards dans les Hauts-de-Seine](/cafards/hauts-de-seine), [puces dans le 92](/puces/hauts-de-seine), ou l’ensemble de [nos services dans le département](/zones/hauts-de-seine).',
    ],
  },
  chiffres: [
    { valeur: '745 678', texte: 'appartements, soit 88,1 % des logements du département (Insee, 2023) : une piqûre au réveil pose tout de suite la question des voisins.', source: INSEE },
    { valeur: '319 657', texte: 'personnes vivent seules, soit 42,2 % des ménages (Insee, 2023) : sans second avis à la maison, le doute dure plus longtemps.', source: INSEE },
    { valeur: '17 532', texte: 'chambres dans 192 hôtels au 1er janvier 2026 (Insee), dont 57 établissements quatre étoiles : le confort d’un lit n’arrête pas l’insecte.', source: INSEE },
    { valeur: '11 %', texte: 'des ménages français ont connu une infestation entre 2017 et 2022, selon l’Anses. Le niveau de revenu n’y change rien.', source: ANSES_AVIS },
  ],
  quartiers: {
    titre: 'Traiter les punaises de lit dans les 36 communes des Hauts-de-Seine : huit paysages, huit façons de faire',
    intro: 'Du port de Gennevilliers aux étangs de Ville-d’Avray, le département se traverse vite et change sans prévenir. Nous l’avons rangé par type d’habitat plutôt que par canton. Votre commune a sa propre page : le lien vous y mène.',
    zones: [
      {
        nom: 'La Défense, Courbevoie, Puteaux et Nanterre : dormir à côté des bureaux',
        texte: 'Le soir, les plateaux se vident et les chambres se remplissent. [La Défense](/punaises-de-lit/la-defense) réunit des tours d’habitation, des hôtels et des résidences étudiantes au-dessus d’une même dalle. [Courbevoie](/punaises-de-lit/courbevoie) offre à elle seule 2 465 chambres d’hôtel, le premier total du département. À [Puteaux](/punaises-de-lit/puteaux), le vieux centre rénové et les cités de brique du plateau se traitent immeuble par immeuble. [Nanterre](/punaises-de-lit/nanterre) ajoute une université, une préfecture et 69,4 % de locataires : le bailleur y reçoit le premier message.',
        photo: photo('courbevoie', 'courbevoie-la-defense-seine.jpg', 'Les immeubles de Courbevoie et les tours de La Défense au bord de la Seine', '**Courbevoie et La Défense** : derrière chaque fenêtre éclairée, un lit, et parfois une valise à peine rentrée.', 'Poissons1957', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Courbevoie_et_La_D%C3%A9fense_vus_du_pont_de_Levallois.jpg'),
      },
      {
        nom: 'La boucle nord : de Gennevilliers à Bois-Colombes',
        texte: 'Ici se côtoient le grand ensemble et la rue de pavillons. [Gennevilliers](/punaises-de-lit/gennevilliers) compte 74,3 % de locataires, [Villeneuve-la-Garenne](/punaises-de-lit/villeneuve-la-garenne) presque la même part, et l’on y reste longtemps : les voisins se connaissent, ce qui aide à agir ensemble. [Asnières-sur-Seine](/punaises-de-lit/asnieres-sur-seine) va des rues bourgeoises de Bécon à la cité-jardin des Grésillons. À [Colombes](/punaises-de-lit/colombes), un quart des logements sont des maisons. [Bois-Colombes](/punaises-de-lit/bois-colombes) et [La Garenne-Colombes](/punaises-de-lit/la-garenne-colombes) gardent des immeubles du début du siècle dernier, aux plinthes hautes et aux planchers bavards.',
        photo: photo('colombes', 'quartier-du-plateau.jpg', 'Vue sur les toits des pavillons du quartier du Plateau à Colombes', 'Le **Plateau de Colombes** : une maison n’a pas de voisin de palier, mais elle a trois chambres à vérifier.', 'AL', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Colombesplateau.JPG'),
      },
      {
        nom: 'Levallois, Clichy et Neuilly, aux portes de Paris',
        texte: 'Trois communes voisines, trois mondes. [Levallois-Perret](/punaises-de-lit/levallois-perret), la plus dense du pays, voit 16,0 % de ses ménages arriver depuis moins de deux ans : le camion de déménagement y stationne toute l’année. À [Clichy](/punaises-de-lit/clichy), 19,0 % des logements n’ont qu’une pièce, et le lit y voisine avec la table et la penderie. [Neuilly-sur-Seine](/punaises-de-lit/neuilly-sur-seine) réserve de vastes appartements meublés d’ancien, où nous travaillons au froid sur les étoffes et à la vapeur sur les boiseries.',
        photo: photo('levallois-perret', 'rue-danton.jpg', 'La rue Danton, étroite et bordée d’immeubles, à Levallois-Perret', 'La **rue Danton** à Levallois : façades serrées, murs partagés, contrôle élargi aux logements contigus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Danton_-_Levallois-Perret_(FR92)_-_2023-07-06_-_2.jpg'),
      },
      {
        nom: 'Le mont Valérien : Suresnes, Rueil, Saint-Cloud, Garches',
        texte: 'La colline porte des villas, des résidences et des cités-jardins. À [Suresnes](/punaises-de-lit/suresnes), la brique rouge des années 1920 abrite de petits appartements dont les cages d’escalier sont courtes : on fait vite le tour des portes. [Rueil-Malmaison](/punaises-de-lit/rueil-malmaison) s’étend de pavillons en tours, avec onze hôtels entre les deux. [Saint-Cloud](/punaises-de-lit/saint-cloud) se grimpe par des escaliers, et ses immeubles d’après 1871 ont des parquets qui méritent de la patience. [Garches](/punaises-de-lit/garches) est une ville de propriétaires, où l’on inspecte la chambre d’ami avant même celle des enfants.',
        photo: photo('suresnes', 'quai-bas-barrage.jpg', 'Le quai bas de Suresnes au bord de la Seine, avec le barrage au loin', 'Le **quai de Suresnes** : du fleuve au mont Valérien, l’habitat change à chaque rue, et notre plan de visite aussi.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quais_de_Suresnes_51.jpg'),
      },
      {
        nom: 'Boulogne, Issy et Sèvres, face à la Seine',
        texte: '[Boulogne-Billancourt](/punaises-de-lit/boulogne-billancourt) aligne vingt et un hôtels et 17,2 % de logements d’une pièce, entre immeubles des années 1930 et quartier neuf du Trapèze. Une copropriété ancienne et une résidence livrée hier peuvent y connaître le même souci, à trois rues d’écart. À [Issy-les-Moulineaux](/punaises-de-lit/issy-les-moulineaux), la visite passe d’un studio du Val de Seine à un étage élevé des Épinettes. [Sèvres](/punaises-de-lit/sevres) descend de la forêt vers le pont : dans la Grande-Rue, les planchers anciens cachent les œufs entre deux lames.',
        photo: photo('boulogne-billancourt', 'quai-de-stalingrad.jpg', 'Immeubles du quai de Stalingrad au bord de la Seine à Boulogne-Billancourt', 'Le **quai de Stalingrad** à Boulogne : en copropriété, le premier allié du traitement est un syndic prévenu tôt.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulogne-Billancourt_(92)_Quai_de_Stalingrad_214.jpg'),
      },
      {
        nom: 'Les communes des bois, de Meudon à Vaucresson',
        texte: 'La forêt sépare des villes qui dorment les fenêtres ouvertes. [Meudon](/punaises-de-lit/meudon) partage sa population entre les barres de Meudon-la-Forêt et les villas de Bellevue. [Chaville](/punaises-de-lit/chaville) garde des meulières au fond de sa cuvette. [Ville-d’Avray](/punaises-de-lit/ville-d-avray) surprend avec 16,1 % de logements d’une pièce, blottis dans ses résidences. [Vaucresson](/punaises-de-lit/vaucresson) et [Marnes-la-Coquette](/punaises-de-lit/marnes-la-coquette), elles, sont les communes les moins locatives du 92 : grandes maisons, meubles de famille, séjours lointains, et une valise que l’on range trop près des chambres.',
        photo: photo('ville-d-avray', 'etang-neuf.jpg', 'Roseaux au bord de l’étang Neuf de Ville-d’Avray, avec la forêt au fond', 'L’**étang Neuf** à Ville-d’Avray : la promenade ne rapporte pas de punaises de lit, le voyage peut en rapporter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89tang_Neuf_Corot_-_Ville-d%27Avray_(FR92)_-_2023-08-26_-_1.jpg'),
      },
      {
        nom: 'La ceinture sud : Montrouge, Malakoff, Vanves, Châtillon, Bagneux, Clamart',
        texte: 'Aux portes du 14e et du 15e, la ville est serrée et le métro la traverse. [Montrouge](/punaises-de-lit/montrouge) superpose des studios derrière des façades sculptées. [Malakoff](/punaises-de-lit/malakoff) cache des cours d’ateliers où deux maisons partagent un mur sans le savoir. [Vanves](/punaises-de-lit/vanves) loge des élèves et des aînés sur le même palier. [Châtillon](/punaises-de-lit/chatillon) mêle résidences et petites maisons près du marché. À [Bagneux](/punaises-de-lit/bagneux), trois ménages sur quatre sont locataires. [Clamart](/punaises-de-lit/clamart), coupée en deux par son bois, réclame deux préparations différentes.',
        photo: photo('malakoff', 'impasse-puzin.jpg', 'Une impasse bordée de murs anciens et d’immeubles à Malakoff', 'Une **impasse de Malakoff** : murs anciens, cours communes, il faut demander qui dort de l’autre côté.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Puzin_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Autour du parc de Sceaux, jusqu’à Antony',
        texte: 'Le sud du département étudie, jardine et vieillit doucement. [Sceaux](/punaises-de-lit/sceaux) reçoit chaque automne des élèves de classes préparatoires. [Fontenay-aux-Roses](/punaises-de-lit/fontenay-aux-roses) compte une résidence universitaire et un logement sur trois en HLM. [Bourg-la-Reine](/punaises-de-lit/bourg-la-reine) s’étire le long du RER B. [Antony](/punaises-de-lit/antony) additionne chambres d’étudiants, voyageurs d’Orlyval et rues de pavillons. [Châtenay-Malabry](/punaises-de-lit/chatenay-malabry) protège la cité-jardin de la Butte-Rouge, et [Le Plessis-Robinson](/punaises-de-lit/le-plessis-robinson) en possède deux, d’âges très différents.',
        photo: photo('chatenay-malabry', 'cite-jardin-butte-rouge.jpg', 'Vue aérienne de la cité-jardin de la Butte-Rouge à Châtenay-Malabry', 'La **Butte-Rouge** : petits immeubles parmi les arbres, à visiter cage par cage avec le bailleur.', 'Kieffer92', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:BUTTE-ROUGE-1024x683.jpg'),
      },
    ],
  },
  local: {
    titre: 'Pourquoi les punaises de lit trouvent leur place dans les Hauts-de-Seine : dix observations sur l’habitat',
    paras: [
      '**Un plafond qui est aussi un plancher.** Les immeubles règnent dans le 92, sauf à Marnes-la-Coquette, où ils n’abritent que 41,4 % des logements. L’insecte ne traverse pas le béton : il contourne, par le fourreau d’un câble, le jour laissé autour d’un tuyau, la plinthe d’un palier. Lors d’une visite, nous éclairons ces passages et nous vous disons lesquels méritent un joint, une fois le traitement terminé.',
      '**Les Trente Glorieuses en héritage.** **211 632 résidences principales**, soit 28,6 %, datent de 1946 à 1970. À Meudon-la-Forêt comme au Luth ou à la Caravelle, les plans se répètent du premier au dernier niveau : la chambre se trouve sous la chambre, la salle de bains sous la salle de bains. Cette régularité nous sert. Quand un lit est atteint, nous savons d’avance quelle pièce regarder au-dessus et au-dessous.',
      '**Des adresses à mi-temps.** Le département comptait 21 111 résidences secondaires et logements occasionnels en 2012. Il en compte **33 970** en 2023. Un pied-à-terre occupé trois nuits par semaine abrite des insectes patients : ils jeûnent du vendredi au lundi, puis se servent. Si vous habitez le palier d’un logement de ce genre, un message à son propriétaire vaut mieux qu’une supposition.',
      '**Quatre étoiles, mêmes coutures.** Dans le 92, les hôtels quatre étoiles réunissent **7 706 chambres**, davantage que les trois étoiles. La punaise n’a pas de préférence : elle cherche un dormeur et une fente. Une tête de lit rembourrée, fixée au mur, lui convient même mieux qu’un lit de camp. Avant de poser vos affaires, soulevez le drap du côté du mur ([les bons réflexes à l’hôtel](/blog/punaises-de-lit-hotel-que-faire)).',
      '**Seul avec ses boutons.** 180 873 femmes et 138 783 hommes vivent sans personne d’autre au foyer. On se demande alors si l’on n’invente pas. Un test tranche mieux que la nuit blanche : draps clairs, photo chaque matin, date notée. Trois points noirs alignés près d’une couture en disent plus long que dix piqûres ([lire ces taches](/blog/taches-noires-draps-punaises-de-lit)).',
      '**Le deux-pièces, format roi.** Ajoutez **179 915 deux-pièces** aux **98 259 logements d’une pièce** et vous obtenez une bonne part du paysage. Le canapé s’y déplie pour un ami, l’ordinateur finit sur la couette, la penderie déborde sur la chaise. Dans si peu d’espace, le salon n’est jamais une pièce à part : nous l’inspectons avec le même soin que la chambre ([le cas du canapé](/blog/punaises-de-lit-canape)).',
      '**D’une ville à l’autre, le premier interlocuteur change.** À Bagneux, 75,5 % des ménages sont locataires ; à Vaucresson, 26,8 %. Dans la première, un courrier au bailleur ouvre le dossier. Dans la seconde, le propriétaire décroche son téléphone et décide le soir même. Nos documents s’adaptent : constat détaillé pour l’un, devis par chambre pour l’autre.',
      '**Seize ans au même étage.** Les locataires d’un HLM loué vide restent en moyenne **16,0 ans** dans leur appartement. Les placards se remplissent, les matelas prennent de l’âge. Rien là de honteux, et rien qui attire l’insecte. Mais un dessous de lit encombré multiplie les abris : nous vous indiquons quoi sortir, quoi laisser, et quoi mettre en sac ([en logement social](/blog/punaises-de-lit-hlm-logement-social)).',
      '**La rentrée, cette grande migration.** **204 412 Altoséquanais** ont entre 15 et 24 ans. Nanterre, Antony, Sceaux et Fontenay-aux-Roses voient tourner les occupants des chambres meublées à la fin de l’été. Le sommier reste, le locataire change, et la question de savoir qui a amené quoi devient insoluble. Seules des photos prises le jour des clés y répondent.',
      '**Des logements qui attendent.** Au recensement, **57 829 logements** étaient vacants. Entre deux occupants, après une succession ou avant des travaux, une chambre peut rester close des mois durant. Une punaise adulte est capable de supporter ce jeûne. Avant d’emménager, passez la lampe sur les plinthes et ouvrez les placards ; un appartement silencieux n’est pas forcément un appartement libre ([leurs cachettes](/blog/ou-se-cachent-les-punaises-de-lit)).',
    ],
  },
  intervention: {
    titre: 'De la photo à l’attestation : notre traitement des punaises de lit dans le 92',
    etapes: [
      { t: '1. Un message, un montant', x: 'Vous envoyez un cliché de l’insecte, d’une tache ou du lit, avec l’étage et le nombre de pièces. Vous recevez un devis gratuit. Le studio et le T1 débutent à **290 € TTC**, et personne ne prend la route sans votre accord.' },
      { t: '2. Une enquête, lampe en main', x: 'Le technicien démonte ce qui se démonte : lattes, tête de lit, cache de prise. Il lit les traces comme des empreintes, de la plus fraîche à la plus ancienne, et repère le nid principal avant de s’occuper des bords.' },
      { t: '3. Un traitement qui suit les traces', x: 'Neige carbonique sur la literie et les objets délicats, vapeur dans les fissures, insecticide professionnel si l’infestation est installée de longue date. Chaque zone traitée est notée sur la fiche de visite.' },
      { t: '4. Un retour, puis un engagement', x: 'Entre dix et quinze jours après, les œufs restants ont livré leurs larves : c’est le moment du second passage, compris dans le prix. L’attestation vous est remise et l’année de garantie s’ouvre.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de punaises de lit dans les Hauts-de-Seine : six situations types, six réponses',
    cas: [
      { t: 'Le studio au vingtième étage', x: 'Baie vitrée, lit escamotable, moquette. Nous ouvrons le caisson du lit, traitons ses charnières au froid et suivons la moquette le long du mur. Les studios contigus sont signalés au gestionnaire.' },
      { t: 'Le grand appartement et sa chambre de service', x: 'Les piqûres touchent l’employée ou l’étudiante logée là-haut, pas la famille. Les deux adresses communiquent pourtant par le linge et les visites : nous inspectons l’une et l’autre le même matin.' },
      { t: 'La famille en cité-jardin', x: 'Deux enfants, une chambre partagée, un palier de quatre portes. Le bailleur prévient les voisins, nous traitons les couchages touchés et contrôlons l’escalier commun, marche par marche.' },
      { t: 'La résidence hôtelière d’affaires', x: 'Un client installé pour six semaines signale des démangeaisons. Il change de logement avec un simple sac de linge propre, ses bagages sont examinés, et la chambre reste close jusqu’au contrôle.' },
      { t: 'La maison de Colombes en travaux', x: 'Cloisons ouvertes, meubles serrés dans une seule pièce. Nous intervenons avant la peinture et la pose des plinthes : reboucher une fente habitée ne ferait qu’enfermer le problème.' },
      { t: 'Le salon où l’on dort', x: 'Canapé convertible, télévision, bibliothèque. Personne ne pense à la bibliothèque. Les livres rangés contre l’accoudoir passent un à un sous la lampe, puis au froid si une trace apparaît.' },
    ],
  },
  quiPaie: {
    titre: 'Punaises de lit dans le 92 : bailleur, occupant, syndic, à qui revient la dépense ?',
    paras: [
      '**Vous louez à un particulier.** L’article 6 de la **loi du 6 juillet 1989** exige un logement décent, exempt de nuisibles et de parasites. Informez votre propriétaire sans attendre, par un écrit daté, et joignez-y nos observations. Un dossier clair raccourcit la discussion sur la facture.',
      '**Vous louez à un bailleur social.** Dans les Hauts-de-Seine, 179 997 ménages occupent un HLM loué vide. Passez par la gardienne ou le service des réclamations, conservez le numéro de demande, et précisez si d’autres paliers se plaignent.',
      '**Vous possédez votre appartement.** Le traitement de votre lot vous revient. C’est le cas de 43,0 % des ménages du département. Prévenir le syndic reste judicieux : il est le seul à pouvoir écrire à tous les copropriétaires d’une même colonne.',
      '**Vous êtes logé par votre employeur ou dans une résidence.** Le contrat désigne la personne à saisir. Écrivez-lui le jour de la découverte et évitez de commander un traitement sans son accord, car le remboursement serait plus difficile à obtenir.',
      '**Vous ne vous entendez pas.** Composez le **0806 706 806**, la ligne publique d’information sur les punaises de lit. Elle précise vos droits et vous oriente, ce qui évite de laisser l’insecte profiter du désaccord.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les punaises de lit dans les Hauts-de-Seine ?', a: 'Comptez à partir de **290 € TTC** pour un studio ou un T1, second passage compris. Un T2, un duplex ou une maison font l’objet d’un devis gratuit, fondé sur les pièces atteintes et non sur la réputation du quartier ([le détail des prix](/tarifs/punaises-de-lit)).' },
    { q: 'Allez-vous aussi dans les petites communes comme Marnes-la-Coquette ?', a: 'Oui, dans les trente-six communes du 92, de la plus peuplée à la plus discrète. Les conditions sont identiques partout, et chacune a sa page sur ce site.' },
    { q: 'Ma tour a un poste de sécurité, comment organiser votre venue ?', a: 'Donnez-nous la procédure en réservant : nom à inscrire, pièce d’identité, ascenseur de service. Nous arrivons avec le matériel nécessaire pour un seul trajet, et le motif de la visite n’a pas à figurer sur le registre d’accueil.' },
    { q: 'J’ai été piqué une seule nuit, faut-il déjà s’inquiéter ?', a: 'Restez attentif sans vous alarmer. Une piqûre isolée a mille causes. Examinez les coutures du matelas, puis changez les draps pour des draps clairs et observez-les pendant deux semaines ([punaise, puce ou moustique ?](/blog/piqures-punaise-puce-ou-moustique-difference)).' },
    { q: 'Puis-je en rapporter de mon bureau de La Défense ?', a: 'C’est possible, mais peu courant : personne ne dort dans un open space, et l’insecte s’installe près des dormeurs. Un canapé de repos ou un sac posé contre un autre peuvent toutefois servir de relais ([punaises de lit au travail](/blog/punaises-de-lit-au-travail)).' },
    { q: 'Mon parquet en point de Hongrie craint-il la vapeur ?', a: 'La vapeur sèche contient très peu d’eau, et la buse ne s’arrête pas sur le bois. Nous faisons un essai dans un angle avant de poursuivre, et nous préférons le froid si le vernis montre une faiblesse.' },
    { q: 'Je télétravaille : dois-je libérer l’appartement ?', a: 'Pour le froid ou la vapeur, installez-vous dans la pièce la plus éloignée, avec la porte fermée. Si un insecticide est employé, prévoyez quelques heures dehors et une bonne aération au retour. Le technicien vous donne l’horaire exact.' },
    { q: 'Les punaises de lit circulent-elles par la ventilation ?', a: 'Elles suivent surtout les plinthes, les gaines de câbles et le pourtour des tuyaux. Une bouche d’aération n’est pas leur chemin préféré, mais son cadre peut en cacher : nous le regardons quand le lit se trouve juste dessous.' },
    { q: 'Mon pied-à-terre est vide en semaine, vont-elles mourir de faim ?', a: 'Non. Un adulte peut tenir plusieurs mois sans repas. Une absence, même longue, retarde les piqûres sans régler le problème, et vos retours suffisent à nourrir la colonie.' },
    { q: 'À quoi ressemble un œuf de punaise de lit ?', a: 'À un grain blanc nacré de 1 mm, collé dans une fente ou sur du bois brut. Il éclôt en 7 à 15 jours. Une loupe de couturière aide à le distinguer d’une miette ([les reconnaître](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer)).' },
    { q: 'Les pièges à glisser sous les pieds du lit sont-ils utiles ?', a: 'Comme alarme, oui. Ces coupelles retiennent les insectes qui montent ou descendent et confirment leur présence. Elles ne vident pas un sommier, et elles ne servent à rien si la couette touche le sol.' },
    { q: 'Les huiles essentielles éloignent-elles les punaises ?', a: 'Aucune odeur ne remplace un traitement. Au mieux, l’insecte change de cachette, et il devient plus difficile à trouver. Notre article fait le point sur [les répulsifs](/blog/repulsif-punaises-de-lit).' },
    { q: 'Je suis enceinte, quelle méthode privilégier ?', a: 'Signalez-le dès le premier contact : nous étudions un traitement par le froid et la vapeur, sans biocide. Votre médecin ou votre sage-femme reste la bonne personne pour toute question de santé.' },
    { q: 'Faut-il laver les rideaux ?', a: 'Oui s’ils touchent le lit ou le sol, à 60 °C quand l’étiquette le permet. Décrochez-les au-dessus d’un sac ouvert, sans les secouer. Les tringles et leurs supports seront contrôlés pendant la visite.' },
    { q: 'Ma voiture peut-elle être infestée ?', a: 'Cela reste rare, car on y dort peu. Après le transport d’un matelas suspect, aspirez les sièges et le coffre, puis videz l’aspirateur dehors ([que vérifier dans l’habitacle](/blog/punaises-de-lit-voiture)).' },
    { q: 'Mon assurance habitation prend-elle en charge le traitement ?', a: 'Cela dépend du contrat : quelques-uns prévoient une aide, d’autres l’excluent. Relisez vos garanties et posez la question par écrit. Notre devis et notre attestation peuvent accompagner votre demande.' },
    { q: 'Et si vous ne trouvez rien chez moi ?', a: 'Nous vous le disons, et nous ne traitons pas un logement sur une simple impression. On peut alors surveiller le lit quelques semaines ou demander, sur devis, une [détection canine](/blog/detection-canine-punaises-de-lit).' },
    { q: 'Peut-on déposer un matelas infesté au pied de l’immeuble ?', a: 'Pas en l’état : un passant ou un voisin pourrait le ramener chez lui. Attendez notre avis : un matelas courant se traite sur place. S’il doit partir, emballez-le entièrement et prévenez la collecte ([jeter ou garder](/blog/punaises-de-lit-faut-il-jeter-son-matelas)).' },
    { q: 'Mes parents âgés vivent à Vanves : comment les aider à distance ?', a: 'Demandez à un proche ou à l’aide à domicile une photo de chaque angle du matelas. Si une trace apparaît, nous convenons du rendez-vous avec vous, et le technicien vous rend compte par téléphone à la fin de la visite.' },
    { q: 'Que dit exactement l’attestation ?', a: 'Elle indique l’adresse, les dates des deux passages, les pièces traitées et la méthode utilisée. Remettez-en une copie au bailleur, au syndic ou à la résidence, et gardez l’original avec votre bail.' },
    { q: 'Une piqûre trois mois après : la garantie joue-t-elle ?', a: 'Oui, si une punaise réapparaît dans une pièce traitée au cours de l’année. Envoyez une photo avant de laver ou de déplacer quoi que ce soit : nous cherchons d’abord d’où elle vient, puis nous reprenons le traitement sans frais.' },
  ],
  faqComplete: true,
  sources: [INSEE, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
  blocs: {
    essentiel: {
      titre: 'Punaises de lit dans les Hauts-de-Seine (92) : le mémo à garder',
      points: [
        '**Combien** : 290 € TTC au départ, pour un studio ou un T1 ; au-delà, [devis gratuit](/tarifs/punaises-de-lit).',
        '**Combien de visites** : deux, comprises dans le même prix, à dix ou quinze jours d’intervalle.',
        '**Où** : les trente-six communes, quartier de La Défense compris.',
        '**Quand** : tous les jours, soirées et week-ends sans majoration.',
        '**Avec quoi** : froid, vapeur sèche, insecticide professionnel, ou une combinaison.',
        '**Ce qui reste** : une attestation et un an de garantie sur les pièces traitées.',
      ],
    },
    barometre: 'Vous préparez un exposé, un courrier au bailleur ou une assemblée générale ? Les données publiques et leurs sources sont réunies dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026#punaises-ampleur).',
    interventionNote: 'Une vidéo vaut parfois mieux qu’une explication : découvrez [nos chantiers filmés](/nos-interventions). Le service complet, méthode par méthode, est présenté sur la page [punaises de lit](/services/punaises-de-lit).',
    methodes: {
      titre: 'Quelle méthode contre les punaises de lit dans un appartement des Hauts-de-Seine ?',
      intro: 'Un traitement des punaises de lit se choisit d’après trois réponses : dans quoi l’insecte se cache-t-il, depuis combien de temps, et qui dort là ? Nous posons ces questions avant de choisir.',
      items: [
        { t: 'Le froid, quand il faut épargner la matière', x: 'La neige carbonique agit au contact, puis disparaît dans l’air. Velours, cuir, livres, jouets, appareils débranchés : elle atteint l’insecte et ses œufs sans mouiller ([comment cela fonctionne](/blog/cryogenie-punaises-de-lit)).' },
        { t: 'La vapeur sèche, quand il faut aller profond', x: 'Dans les joints d’un parquet de Saint-Cloud ou les assemblages d’un lit en pin, la chaleur descend là où la main ne passe pas. Le technicien avance lentement, car un geste rapide ne chauffe que la surface.' },
        { t: 'L’insecticide, quand l’infestation a pris racine', x: 'Il se dépose en couche fine dans les fissures et derrière les plinthes, jamais au hasard sur un drap. Réservé aux professionnels certifiés, il prolonge l’action entre les deux visites ([dans quels cas](/blog/insecticide-punaises-de-lit)).' },
        { t: 'Le mélange des trois, quand plusieurs pièces sont prises', x: 'Un T4 de Gennevilliers avec sept couchages demande de l’organisation : on progresse du fond du logement vers l’entrée, sans repasser par une pièce déjà traitée.' },
      ],
      note: 'Vous préférez éviter tout insecticide ? Dites-le d’emblée. Nous vous répondrons franchement si le froid et la vapeur suffisent, ou si l’ancienneté de la colonie complique ce choix ([le traitement sans insecticide](/blog/punaises-de-lit-sans-insecticide)).',
    },
    pourquoi: {
      titre: 'Ce que nos clients des Hauts-de-Seine peuvent attendre de nous contre les punaises de lit',
      items: [
        { t: 'De la discrétion dans l’ascenseur', x: 'Voiture sans marquage sur demande, matériel en caisses fermées, aucune annonce à la loge. Vos voisins apprennent ce que vous décidez de leur dire.' },
        { t: 'Un devis que l’on comprend', x: 'Les pièces, la méthode, les deux dates, le total. Quatre lignes lisibles par votre bailleur, votre comptable ou votre colocataire.' },
        { t: 'Une réponse honnête', x: 'Si la photo montre un anthrène ou une punaise des bois, vous le saurez avant de dépenser. Une bonne nouvelle ne se facture pas.' },
        { t: 'Le même dossier jusqu’au bout', x: 'La fiche de la première visite accompagne la seconde. Si vous nous rappelez au printemps, personne ne vous demandera de tout raconter à nouveau.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée dans les Hauts-de-Seine : ce qui aide, ce qui complique',
      faire: [
        'Gardez l’insecte dans un tube ou un flacon, même mort, même abîmé.',
        'Faites tourner les draps et les pyjamas à **60 °C**, puis fermez-les dans un sac neuf.',
        'Libérez cinquante centimètres autour du lit pour que l’on puisse en faire le tour.',
        'Prévenez la gardienne ou le bailleur, en demandant une trace écrite.',
        'Dressez la liste des séjours, des invités et des meubles arrivés depuis deux mois.',
      ],
      eviter: [
        'Changer de chambre, ou inviter quelqu’un dans la vôtre.',
        'Descendre le sommier au parking ou dans la cave de l’immeuble.',
        'Allumer un fumigène : il pousse les insectes vers la cloison du voisin.',
        'Passer la nuit chez un proche avec votre couette et votre oreiller.',
        'Arracher la moquette ou les plinthes avant que nous les ayons vues.',
      ],
      note: 'Et surtout, dormez. Une nuit de plus dans votre lit ne change pas l’issue du traitement ; une semaine sans sommeil change la vôtre.',
    },
    tarifsIntro: 'Studio de Clichy ou T1 de Sceaux, la grille ne bouge pas : elle dépend des pièces atteintes. Le retour du technicien fait partie du prix.',
    garantie: {
      titre: 'Ce que recouvrent douze mois de garantie dans les Hauts-de-Seine',
      paras: [
        'Le compteur démarre au second passage. Pendant l’année qui suit, toute punaise retrouvée dans une pièce mentionnée sur l’attestation nous ramène chez vous, sans facture. Vous n’avez rien à prouver au-delà d’une photo et d’une date.',
        'Dans un immeuble, une question revient : et si elle venait d’à côté ? Nous examinons l’endroit où elle est apparue. Près du mur mitoyen ou d’une gaine, la piste d’un logement voisin devient sérieuse, et nous vous aidons à la documenter auprès du syndic. Près d’une valise ou d’un fauteuil récent, l’explication est ailleurs ([pourquoi elles reviennent](/blog/punaises-de-lit-reviennent-apres-traitement)).',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, résidences, copropriétés : la désinsectisation des professionnels du 92',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Le 92 compte 192 hôtels et 50 résidences de tourisme. Nous planifions selon votre taux d’occupation, étage par étage, et la chambre revient à la vente après un contrôle écrit.' },
        { t: 'Sièges et espaces de travail', x: 'Salle de sieste, canapés d’accueil, cabines d’appel tapissées : une visite tôt le matin ou le samedi évite les questions. Vos équipes reçoivent une note simple et factuelle.' },
        { t: 'Résidences étudiantes et foyers', x: 'Le mois où tout se vide est le bon moment pour contrôler. Entre deux occupants, nous passons les chambres en revue et remettons un état lisible par numéro de porte.' },
        { t: 'Syndics et bailleurs sociaux', x: 'Nous proposons un ordre de visite par colonne, un avis à afficher et un compte rendu par logement. Les absents sont listés, afin que nul ne soit oublié au tour suivant ([nos contrats](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Garder les punaises de lit hors de chez soi dans les Hauts-de-Seine : six habitudes de citadin',
      liste: [
        '**Le sac d’ordinateur** : sur une chaise ou un crochet, pas sur la couette.',
        '**Le retour de mission** : chemises au lave-linge, valise dans l’entrée, dans cet ordre.',
        '**Le meuble du palier** : si un voisin s’en défait, demandez-lui pourquoi avant de le monter.',
        '**Le linge commun** : votre propre panier, fermé, entre l’appartement et la buanderie.',
        '**Les nouveaux draps** : clairs et unis, pour que la moindre tache se voie.',
        '**Les fentes** : un joint autour des tuyaux et derrière les prises de la chambre.',
      ],
    },
    urgence: {
      titre: 'Urgence punaises de lit dans les Hauts-de-Seine : par où commencer ?',
      paras: [
        'Commencez par une photo, même imparfaite, envoyée au **07 68 07 72 19** sur WhatsApp. Si vous préférez parler, appelez le même numéro, y compris le dimanche. Vous obtenez une identification, un prix et une proposition de rendez-vous, puis des consignes courtes pour la nuit à venir.',
        'Certaines dates ne se déplacent pas : une remise de clés, une naissance, un examen, un groupe attendu à l’hôtel. Dites-le tout de suite, nous organisons les deux passages autour de cette échéance. En revanche, ne signez pas dans la panique : un traitement des punaises de lit bien préparé vaut mieux qu’une décision prise à minuit.',
      ],
    },
    mairieNote: '**À qui parler dans les Hauts-de-Seine ?** Au bailleur ou au syndic en premier, puis au **0806 706 806** si la situation se bloque. Le site public stop-punaises.gouv.fr explique les gestes et les démarches. Pour un meuble à jeter, consultez le calendrier des encombrants de votre ville et signalez qu’il est infesté.',
  },
}

export default fiche
