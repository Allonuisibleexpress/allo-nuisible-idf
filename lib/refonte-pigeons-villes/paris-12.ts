// Dépigeonnage à Paris 12e (26/12/2026). Angle : le voisin de Saint-Maurice, un dossier suivi de la première photo jusqu’à la pose.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-12.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75112', 'Paris 12e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 12e (75112), RP 2023 : catégories de logement', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75112' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Du 12e à notre base de Saint-Maurice, il n’y a que le bois de Vincennes à traverser. Vous photographiez le balcon, l’enseigne ou la terrasse ; nous répondons avec une solution, un prix et une date. Ensuite vient le chantier : on mouille, on ramasse, on désinfecte, on ferme. Et les pigeons cherchent une autre adresse.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 12e (75012) : vos voisins de Saint-Maurice',
    paras: [
      'Certaines entreprises découvrent votre quartier sur un plan. Nous, nous le longeons : notre base est à **Saint-Maurice**, commune limitrophe du 12e, à 2,6 km selon notre calcul de distance. Pour un dépigeonnage, cette proximité a un intérêt très concret. Un nid occupé demande de passer au bon moment, une protection qui bouge demande de revenir, et les deux se règlent mieux quand le trajet est court.',
      'Une **société de dépigeonnage** sérieuse ne déroule pas un filet par réflexe. Elle commence par comprendre pourquoi l’oiseau a choisi cet endroit : un dessous de store jamais visité, une terrasse de résidence fermée tout l’hiver, une corniche à l’abri de la pluie. De là découle le matériel. Deux balcons du même immeuble peuvent recevoir deux réponses différentes, et c’est normal.',
      'Nous travaillons **7 jours sur 7**, soirs et week-ends compris, sans majoration. Le même numéro vaut pour les autres visiteurs de l’arrondissement : graines et restes de pain au pied d’un mur intéressent aussi les rongeurs, dont parle notre page [dératisation à Paris 12e](/deratisation/paris-12), tandis qu’un vieux nid plein de plumes peut nourrir des [anthrènes à Paris 12e](/anthrenes/paris-12).',
    ],
  },
  chiffres: [
    { valeur: '7 873', texte: 'résidences secondaires et logements occasionnels recensés dans le 12e en 2023. Un balcon où personne ne sort pendant des semaines offre le calme qu’un couple de pigeons recherche.', source: INSEE },
    { valeur: '138 024', texte: 'habitants dans l’arrondissement, bois de Vincennes inclus dans ses limites : la ville dense et la forêt se partagent la même carte.', source: GEO },
    { valeur: '16 à 19 jours', texte: 'de couvaison chez le pigeon biset, pour deux œufs en général. La photo datée du nid sert à calculer la suite.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes, c’est ce qu’un pigeon peut produire au plus en une année. Sur une terrasse, cela se compte en seaux.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Dépigeonnage dans le 12e, de la gare de Lyon à Bel-Air : cinq photos, cinq réponses',
    intro: 'Quand une demande de dépigeonnage arrive, la première image nous dit déjà presque tout : le support, la hauteur, l’abri. Voici comment nous lirions cinq décors de l’arrondissement si vous nous les envoyiez.',
    zones: [
      {
        nom: 'Le viaduc des Arts et l’avenue Daumesnil',
        texte: 'Sous les arches de l’ancien viaduc ferroviaire, des boutiques et des terrasses ; au-dessus, la **coulée verte** et ses plantations. Un store replié, un coffre d’enseigne, un joint de brique en saillie : tout ce qui dépasse à l’abri d’une voûte peut servir de siège. Sur ce genre de vue, nous cherchons le dessus des équipements avant de regarder la maçonnerie, car c’est là que des **pics** se posent sans toucher au mur ancien.',
        photo: photoVille('paris-12', 'viaduc-des-arts.jpg', 'Les arches en brique du viaduc des Arts et leurs terrasses, avenue Daumesnil', 'Le **viaduc des Arts** : sous chaque arche, un store et une enseigne à protéger avant la brique.', 'David McSpadden', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Viaduc_des_arts,_Paris_23_May_2014.jpg'),
      },
      {
        nom: 'Aligre, Trousseau et le faubourg',
        texte: 'Le **marché d’Aligre** ouvre 6 jours sur 7, entre sa halle couverte et ses étals de plein air. À quelques rues, le square Trousseau aligne ses arbres devant des immeubles anciens. Manger d’un côté, dormir de l’autre : pour un pigeon, un tel quartier peut tout offrir dans un mouchoir de poche. La photo utile est celle de la **façade sur cour**, prise en fin de journée, quand les oiseaux rentrent.',
        photo: photoVille('paris-12', 'square-trousseau-tables.jpg', 'Bancs verts, tables de ping-pong et grands arbres du square Trousseau devant des immeubles anciens', 'Le **square Trousseau** : des arbres pour le ramier, des façades anciennes juste derrière pour le biset.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Trousseau_-_Paris_XII_(FR75)_-_2024-08-10_-_1.jpg'),
      },
      {
        nom: 'La gare de Lyon et les Quinze-Vingts',
        texte: 'Hôtels, bureaux, restaurants, parkings : autour de la gare, un appui de fenêtre taché se voit depuis la chambre d’en face. L’image à nous transmettre montre la fenêtre **et** ses voisines du dessus et du dessous. Quand trois appuis portent des traces, équiper le seul qui a fait l’objet d’une plainte ne règle rien. Nous proposons alors une ligne complète, chambre après chambre, selon l’occupation de l’établissement.',
        photo: photoVille('paris-12', 'gare-de-lyon.jpg', 'La façade de la gare de Lyon et sa tour de l’horloge, à Paris', 'La **gare de Lyon** et sa tour : autour, des hôtels dont les appuis de fenêtre se traitent en série.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_ouest_Gare_Lyon_Paris_10.jpg'),
      },
      {
        nom: 'Bercy et ses résidences récentes',
        texte: 'Face aux trois jardins du **parc de Bercy**, les immeubles récents superposent balcons et terrasses en retrait, parfois avec de grandes jardinières. Le bac profond, planté à moitié, est le point faible de ce type d’architecture. Ici, un filet doit composer avec une terrasse plus large qu’un balcon classique : nous demandons les dimensions, la photo du plafond s’il y en a un, et le **règlement de copropriété** quand il parle des façades.',
        photo: photoVille('paris-12', 'parc-de-bercy.jpg', 'Un bassin et sa passerelle dans le parc de Bercy, devant des immeubles', 'Le **parc de Bercy** : en arrière-plan, des terrasses en retrait où le bac à plantes devient vite un berceau.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pond_in_the_Parc_de_Bercy.jpg'),
      },
      {
        nom: 'Reuilly, Picpus et Bel-Air, vers le bois',
        texte: 'Plus on va vers l’est, plus la ville respire : résidences, petites rues, puis le **bois de Vincennes** et le lac Daumesnil. L’oiseau change parfois aussi. Près des grands arbres, un gros pigeon au cou marqué de blanc est un **ramier**, à l’aise dans une jardinière. Joignez donc un portrait de l’animal à la photo du balcon : on n’équipe pas un bac fleuri comme un bandeau de pierre.',
        photo: photoVille('paris-12', 'jardin-de-la-gare-de-reuilly.jpg', 'Les massifs et les bancs du jardin de la Gare-de-Reuilly au pied d’un immeuble', 'Le **jardin de la Gare-de-Reuilly** : un bandeau de pierre d’un côté, des branches de l’autre.', 'O.Taris', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_de_la_Gare-de-Reuilly_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Ce que votre photo nous apprend sur le pigeon du 12e',
    intro: 'Un téléphone suffit. Cadrez l’oiseau adulte, le nid s’il existe, puis la salissure : chacune de ces images change la suite du dossier.',
    items: [
      {
        nom: 'Biset : le citadin au cou irisé',
        texte: 'Sur l’image, cherchez les **reflets verts et violets** et l’absence de blanc au cou. Le biset descend d’oiseaux qui nichent en falaise ; il lui faut un replat dur, au sec, avec vue dégagée. Dessus de coffre, poutre, linteau, fond de balcon : s’il en trouve un et que rien ne le dérange, il y passe la nuit, puis il y revient. C’est lui que visent les pics et les fils.',
        photo: { ...PH_BISET, legende: 'Deux **bisets** au sol. Un couple qui apparaît chaque matin sur la même rambarde a déjà fait son repérage.' },
      },
      {
        nom: 'Ramier : le voisin venu des arbres',
        texte: 'Carrure plus forte, poitrine rosée, **marque blanche des deux côtés du cou** chez l’adulte. Les branches restent son domaine, mais il adopte de plus en plus la jardinière d’un balcon. Du côté du bois de Vincennes comme au-dessus d’un square, vérifiez ce détail avant de commander quoi que ce soit : contre lui, seule la fermeture complète de l’ouverture a du sens.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** et ses deux petits, au cou encore uni : c’est le parent qui permet de conclure.' },
      },
      {
        nom: 'Le nid : quelques tiges, une date à retenir',
        texte: 'L’ouvrage est sommaire et trompe son monde : on le prend pour des débris apportés par le vent. Approchez-vous sans rien soulever. Si des **œufs** ou des petits s’y trouvent, le code de l’environnement interdit de les enlever ou de les abîmer. L’heure et le jour de votre cliché deviennent alors notre point de départ pour prévoir la suite.',
        photo: { ...PH_NID, legende: 'Deux **œufs** dans un bac : la photo est datée, le chantier est programmé pour après.' },
      },
      {
        nom: 'Les fientes : une épaisseur, une histoire',
        texte: 'Trois gouttes claires sur le carrelage, et l’oiseau ne fait que passer. Une croûte en relief au pied du mur, et il loge là. Cette croûte, une fois sèche, relâche des poussières qui peuvent transmettre l’**ornithose**, une infection des poumons. Photographiez sans gratter, fermez la fenêtre, et laissez le ramassage à quelqu’un d’équipé si la surface est grande.',
        photo: { ...PH_FIENTES, legende: 'Une **croûte ancienne** : à cette épaisseur, on ne sort pas la balayette.' },
      },
    ],
  },
  local: {
    titre: 'Entre bois de Vincennes et voies ferrées : pourquoi le 12e plaît aux pigeons',
    paras: [
      'Peu d’arrondissements changent à ce point de visage en quelques rues. Au nord-ouest, les cours du **faubourg Saint-Antoine** ; au centre, un viaduc de brique reconverti ; au sud, des résidences bâties sur les anciens entrepôts de vins ; à l’est, une forêt. Un pigeon des villes n’en a que faire. Il compare des supports : est-ce plat, est-ce sec, est-ce tranquille ? Trois oui, et il s’installe.',
      'La tranquillité compte plus qu’on ne le croit. Le recensement de 2023 dénombre dans le 12e **7 873 résidences secondaires et logements occasionnels**, auxquels s’ajoutent 7 040 logements vacants. Quand un volet reste baissé et un balcon vide, l’oiseau a tout son temps. Si votre voisin est absent la moitié de l’année, un mot au gardien ou au syndic peut éviter que son appui de fenêtre ne devienne le vôtre.',
      'Le bâti raconte la suite. Près de 23 % des résidences principales du 12e datent d’avant 1919, et environ un quart des années 1971 à 1990. D’un côté, corniches, modénatures et courettes ; de l’autre, loggias, acrotères et toits plats. Les premières appellent des protections fines, qui respectent la pierre ; les secondes demandent plutôt de **fermer un volume**. Un devis fait sans savoir de quelle famille relève l’immeuble risque de tomber à côté.',
      'Enfin, il y a le calendrier. Avec **7 ou 8 couvées possibles dans l’année**, le pigeon biset ne laisse pas de longue pause. Attendre « que ça passe » revient à lui offrir une nichée de plus. Appeler dès les allers et retours avec des brindilles au bec, à l’inverse, permet de fermer la place pendant qu’elle est encore libre, sans attendre un envol et sans gros traitement des salissures.',
    ],
  },
  intervention: {
    titre: 'De la photo à la pose : votre dépigeonnage à Paris 12e (75012) en quatre rendez-vous',
    etapes: [
      { t: 'La photo, depuis votre canapé', x: 'Trois images suffisent : le détail, le balcon entier, la façade vue du trottoir ou de la cour. Ajoutez l’étage. Nous répondons par une solution et un montant : **à partir de 150 € TTC** pour un rebord ou un balcon, pose incluse. Tout ce qui est plus vaste part en devis gratuit ([grille des prix pigeons](/tarifs/pigeons)).' },
      { t: 'Le contrôle avant d’ouvrir la caisse', x: 'Sur place, le technicien vérifie deux choses que l’image cache : la solidité du support et l’absence d’œufs ou de jeunes. Un nid occupé arrête tout, avec une nouvelle date à la clé. Une moulure friable, elle, fait changer de fixation.' },
      { t: 'Le lavage, toujours à l’eau', x: 'Brume d’eau sur les dépôts, raclage doux, sacs refermés au fur et à mesure, puis désinfection. Le technicien travaille en combinaison, **gants et masque FFP2**. On attend que le support sèche : une colle posée sur un rebord humide se décroche à la première averse.' },
      { t: 'La pose, puis la dernière photo', x: 'Pics, câble et filet, fil ou grillage sont fixés sans laisser d’angle ouvert. Nous reprenons une image depuis le même endroit que la vôtre : avant, après, la comparaison est immédiate. La pose est **garantie un an**, et notre base voisine rend le retour facile si un oiseau trouve la faille.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur pour des pigeons du 12e ? Mauvais métier : cinq situations types',
    cas: [
      { t: 'Le studio loué, vide entre deux locataires', x: 'Situation type : l’état des lieux révèle un balcon blanchi. Aucun œuf, un nid sec, quelques plumes. Le retrait est permis, le nettoyage et le filet s’enchaînent, et le bailleur peut garder des photos avant et après pour son dossier. La remise des clés se fait sur un balcon utilisable.' },
      { t: 'Le restaurant sous une arche', x: 'Imaginons une terrasse abritée par une voûte de brique. Les oiseaux se tiennent sur le coffre du store, bien au sec. Nous protégeons ce coffre et le rail, sans percer la maçonnerie, puis nous rappelons au personnel que les assiettes desservies tard valent une invitation.' },
      { t: 'La terrasse en retrait d’une résidence de Bercy', x: 'Cas imaginé : au dernier niveau, un couple de ramiers visite un bac d’olivier. Couvrir toute la terrasse serait lourd. On étudie d’abord la fermeture de la partie abritée et la mise hors d’accès du bac, avec l’accord de la copropriété pour ce qui se voit de la rue.' },
      { t: 'L’hôtel dont trois chambres se plaignent', x: 'Les clients parlent de roucoulements à l’aube. Dans ce scénario, nous relevons tous les appuis de la façade concernée et non les trois seuls signalés. Le chantier avance ensuite par lots, au rythme des chambres libres, pour que l’établissement continue de recevoir.' },
      { t: 'Les combles d’un immeuble du faubourg', x: 'Une vitre de lucarne manque, des battements d’ailes résonnent le soir. Supposons qu’un oiseau soit coincé : on lui laisse une sortie, on s’assure qu’aucun nid n’est occupé, et seulement ensuite on ferme par un grillage. Le plancher souillé fait l’objet d’un nettoyage humide séparé.' },
    ],
  },
  quiPaie: {
    titre: 'Nettoyage, filet, façade : à qui la facture dans le 12e ?',
    paras: [
      '**L’occupant entretient ce qu’il utilise.** Parmi les réparations locatives détaillées par Service-public.fr figurent le nettoyage courant des terrasses et le dégorgement des gouttières. Un locataire du 12e qui laisse un balcon se couvrir pendant des mois aura donc du mal à renvoyer la note. La fixation d’un filet, en revanche, touche au bâtiment : écrivez au propriétaire avant toute pose, photos à l’appui.',
      '**Le bailleur ou le syndic s’occupe du reste** : corniche, souche de cheminée, courette, toit-terrasse commun. Si vous vivez dans un logement social, signalez le problème au gardien et gardez une trace écrite. Pour une copropriété, notre proposition chiffrée se joint à l’ordre du jour, avec l’emplacement des protections et la façon d’y accéder.',
      '**Et la personne qui jette du pain ?** Déposer des graines ou des restes qui attirent les pigeons est interdit par l’article 120 du règlement sanitaire départemental, et la Ville de Paris rappelle que l’amende est de 135 €. Une affichette polie dans le hall règle parfois l’affaire. Pour savoir à qui revient chaque dépense, lisez [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Vous êtes à Saint-Maurice : qu’est-ce que cela change pour un dépigeonnage dans le 12e ?', a: 'Nos deux territoires se touchent, bois de Vincennes compris. Un contrôle après la pose, un ajustement, un passage calé sur l’envol d’une nichée : tout cela s’organise plus simplement entre voisins. Le tarif, lui, est le même que partout en Île-de-France.' },
    { q: 'Quelles photos faut-il envoyer pour obtenir un prix ?', a: 'Une vue rapprochée du rebord ou du nid, une vue du balcon entier, une vue de la façade. Indiquez l’étage et la longueur approximative. Envoyez le tout par WhatsApp au **07 68 07 72 19** : c’est gratuit et sans engagement.' },
    { q: 'Combien coûte un dépigeonnage à Paris 12e ?', a: 'Comptez **dès 150 € TTC** pour un rebord ou un balcon, fourniture et pose comprises. Pour une grande terrasse à Bercy, une cour du faubourg ou une corniche sur rue, le prix tient à l’accès : il est donné sur devis ([nos tarifs contre les pigeons](/tarifs/pigeons)).' },
    { q: 'Mon commerce est sous le viaduc des Arts : peut-on poser sans abîmer la brique ?', a: 'C’est l’objectif. Les oiseaux visent d’abord ce qui dépasse, donc le store, son coffre et l’enseigne. Ces équipements peuvent porter des pics sans perçage du mur. Si la maçonnerie doit être touchée, il faut l’accord du propriétaire des lieux.' },
    { q: 'J’habite près du marché d’Aligre, les pigeons viennent-ils de là ?', a: 'Un marché peut les nourrir, il ne les loge pas chez vous. Les oiseaux qui dorment sur votre façade y restent parce qu’ils y trouvent un replat abrité. Supprimez ce replat et le voisinage des étals ne posera plus le même problème.' },
    { q: 'Un gros pigeon à col blanc niche sur mon balcon près du bois de Vincennes : que faire ?', a: 'C’est un ramier. La règle ne change pas : s’il y a des œufs ou des petits, personne n’y touche. Une fois le balcon libre, un filet qui ferme toute l’ouverture est la solution adaptée, car des pics ne protègent pas un bac.' },
    { q: 'Ma résidence de Bercy interdit de modifier la façade : quelles options ?', a: 'Commencez par lire le règlement, puis interrogez le syndic. Un fil fin sur la rambarde ou une protection placée côté intérieur du garde-corps peuvent être acceptés là où un grand filet ne le serait pas. Nous adaptons la proposition à la réponse obtenue.' },
    { q: 'Je gère un hôtel près de la gare de Lyon : faut-il fermer des chambres ?', a: 'Pas l’étage entier. Le travail se découpe selon les chambres disponibles, un groupe après l’autre. Nous avons besoin d’un accès aux fenêtres et d’un plan simple des façades touchées. Voyez aussi notre page pour les [professionnels](/professionnels).' },
    { q: 'Vit-on avec plus de pigeons quand on donne sur la coulée verte ?', a: 'Rien ne permet de l’affirmer. Des arbres peuvent accueillir des ramiers, et un promeneur qui partage son sandwich peut attirer des bisets. Votre balcon reste pourtant le seul point sur lequel vous avez la main : gardez-le occupé et dégagé.' },
    { q: 'Peut-on enlever soi-même un nid sans œufs ?', a: 'Oui pour un nid vide et délaissé de pigeon des villes, avec gants et masque, après l’avoir mouillé. Vérifiez deux fois, matin et soir. En cas de doute sur l’occupation ou sur l’oiseau, abstenez-vous et lisez [que faire d’un nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Combien de semaines attendre si les œufs viennent d’être pondus ?', a: 'Additionnez la couvaison, 16 à 19 jours, et l’élevage, puisque les jeunes commencent à voler vers 35 à 37 jours. On arrive à moins de deux mois. Votre photo datée nous permet de fixer la pose juste derrière.' },
    { q: 'Que risque-t-on à nettoyer un balcon très sale ?', a: 'Le souci vient de la poussière sèche, qui peut transmettre l’ornithose si on la respire. Mouillez, protégez-vous, ne soufflez rien. Une personne immunodéprimée ne doit pas s’en occuper. Notre [guide des fientes de pigeon](/blog/fientes-de-pigeon-dangers-nettoyage) détaille chaque geste.' },
    { q: 'Le filet est-il laid ?', a: 'Bien tendu sur son câble, il dessine un plan régulier que l’œil oublie vite. Mal tendu, il pend et se voit de loin. La teinte se choisit d’après le fond : mur clair, brique ou ouverture sombre.' },
    { q: 'Pourquoi ne pas mettre du répulsif ou des pinces à linge colorées ?', a: 'Parce que l’oiseau s’habitue ou contourne. Les odeurs s’effacent sous la pluie et les objets qui bougent cessent vite de l’inquiéter. Un obstacle solide ne demande aucune surprise : il occupe la place, tout simplement.' },
    { q: 'Vos méthodes font-elles souffrir l’animal ?', a: 'Non. Pas de poison, pas de cage, pas de colle. Nous retirons un logement, et l’oiseau se pose ailleurs. Une protection bien entretenue ne présente ni maille détendue ni pointe tordue où il pourrait se prendre.' },
    { q: 'Les pigeons peuvent-ils boucher ma descente d’eau ?', a: 'Oui. La Ville de Paris cite les fientes, les plumes, les nids et les cadavres parmi ce qui obstrue gouttières et conduits. Si de l’eau déborde après la pluie sous un perchoir, faites contrôler l’évacuation en même temps que la protection.' },
    { q: 'La mairie peut-elle retirer les pigeons de mon immeuble ?', a: 'Elle agit sur l’espace public, pas sur les murs privés. Un balcon regarde son occupant et son propriétaire ; une corniche, la copropriété. Pour un nourrissage dans un square ou sur un trottoir, vous pouvez en revanche alerter la Ville.' },
    { q: 'J’ai des piqûres depuis que le nid est parti, y a-t-il un lien ?', a: 'C’est possible : un nid abandonné peut garder des acariens d’oiseaux. D’autres insectes piquent aussi, d’où l’intérêt d’une identification avant tout traitement. Comparez avec notre page [punaises de lit à Paris 12e](/punaises-de-lit/paris-12) et gardez un spécimen.' },
    { q: 'Quels arrondissements et communes voisins couvrez-vous ?', a: 'Nous intervenons aussi dans le [11e](/depigeonnage/paris-11), le [13e](/depigeonnage/paris-13) et le [20e](/depigeonnage/paris-20), dans le [4e](/depigeonnage/paris-4) et le [5e](/depigeonnage/paris-5), ainsi qu’à Saint-Mandé, Vincennes, Charenton-le-Pont et bien sûr Saint-Maurice. La présentation générale est sur notre page [service pigeons](/services/pigeons).' },
    { q: 'Répondez-vous le dimanche pour une urgence dans le 12e ?', a: 'Oui, 7 jours sur 7 et sans supplément. Précisez ce qui presse : passage glissant, eau qui déborde, oiseau prisonnier, cuisine professionnelle touchée. Nous vous indiquons les premiers gestes, puis le créneau possible.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('12e arrondissement de Paris', 'quartiers, bois de Vincennes, viaduc des Arts, marché d’Aligre'),
    wiki('Parc de Bercy', 'trois jardins sur les anciens entrepôts de vins'),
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
      titre: 'Pigeons à Paris 12e (75012) : l’essentiel avant de nous écrire',
      points: [
        '**Trois photos** : le détail, le balcon, la façade.',
        '**Cou blanc** ou cou irisé : ce détail oriente le choix du matériel.',
        '**Un œuf visible**, et la pose attend l’envol des jeunes.',
        '**Store et enseigne** : on protège l’équipement avant le mur.',
        '**Terrasse de résidence** : vérifiez le règlement de copropriété.',
        '**Poussière sèche** : on mouille d’abord, on ramasse ensuite.',
        '**Balcon ou rebord dès 150 € TTC**, pose garantie un an ([tous les prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Les logements viennent de l’Insee, les données sur l’oiseau de la Ville de Paris et d’encyclopédies ouvertes : tout est listé en bas de page. Vous préférez voir un résultat ? Suivez [un balcon nettoyé, puis équipé d’un filet](/blog/depigeonnage-balcon-filet-nettoyage), image par image.',
    interventionNote: 'Votre photo montre un petit oiseau noir et blanc, ou un moineau ? Arrêtons-nous là : hirondelles, martinets et moineaux sont protégés avec leur nid, nous ne fermons rien. Un doute se lève avec [notre aide à l’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Filet, pics, fil : l’équipement anti-pigeons que la photo désigne',
      intro: 'Regardez votre image et posez-vous une seule question : l’oiseau est-il **dessus**, **dedans** ou **derrière** ? La réponse élimine déjà deux solutions sur trois.',
      items: [
        { t: 'Dessus : les pics inox', x: 'Coffre de store, enseigne, appui, tablette de pierre. Les tiges occupent la largeur utile et privent l’oiseau d’appui. Il faut couvrir jusqu’aux extrémités, faute de quoi il se tasse dans l’espace restant.' },
        { t: 'Dedans : le filet sur câble', x: 'Balcon, loggia, dessous de terrasse, courette. Découpé aux mesures de l’ouverture, il est tendu sur un câble périphérique. C’est la réponse la plus complète, et la seule qui arrête aussi un ramier attiré par une plante.' },
        { t: 'Sur une rambarde : le fil', x: 'Un ou plusieurs fils tendus juste au-dessus de la main courante rendent la pose inconfortable. On garde la vue et le dessin du garde-corps, ce qui compte sur une façade ancienne comme sur une terrasse vitrée.' },
        { t: 'Derrière : le grillage', x: 'Lucarne sans vitre, bouche d’aération, jour sous la toiture. Une fois la certitude acquise que le volume est vide, l’ouverture est fermée par une maille rigide qui laisse circuler l’air.' },
        { t: 'Avant tout : l’assainissement', x: 'Aucune fixation sur une surface souillée. Humidifier, enlever, ensacher, désinfecter : ce traitement peut aussi être commandé seul, par exemple avant de rendre un appartement.' },
      ],
    },
    pourquoi: {
      titre: 'Confier son dépigeonnage dans le 12e à une équipe voisine : six raisons',
      items: [
        { t: 'Un trajet court', x: 'De Saint-Maurice à la place de la Nation, nous restons dans notre secteur quotidien. Revenir contrôler un angle ne demande pas d’organiser une expédition.' },
        { t: 'Une réponse sur image', x: 'Inutile de poser une demi-journée pour un simple rebord : une photo nette permet d’annoncer le prix de départ et le matériel.' },
        { t: 'Un refus quand il le faut', x: 'Œufs, jeunes, espèce protégée : nous disons non, et nous expliquons pourquoi. La loi passe avant le planning.' },
        { t: 'Le même tarif le samedi', x: 'Soir, week-end, jour férié : pas de supplément caché dans une ligne du bas.' },
        { t: 'Une main légère sur le bâti', x: 'Brique de viaduc, pierre de faubourg ou béton de résidence : le mode de fixation est choisi d’après le support et non l’inverse.' },
        { t: 'Un suivi d’un an', x: 'Si un oiseau contourne la protection pendant cette période, nous reprenons la pose. Vous nous envoyez l’image, nous retrouvons le dossier.' },
      ],
    },
    attente: {
      titre: 'Entre votre message et notre venue dans le 12e : les bons réflexes',
      faire: [
        'Noter le **jour et l’heure** où vous voyez les oiseaux.',
        'Ôter les brindilles isolées, **tant qu’il n’y a pas de ponte**.',
        'Mettre à l’abri coussins, linge et **jouets d’enfant**.',
        'Mouiller puis essuyer une **petite salissure récente**, avec des gants.',
        'Demander au syndic si un **autre logement** a signalé le même souci.',
      ],
      eviter: [
        'Passer **l’aspirateur** ou la balayette sur un dépôt sec.',
        'Enfermer un oiseau en **obturant une lucarne** à la hâte.',
        'Verser un **produit irritant** sur le rebord ou dans le bac.',
        'Grimper sur une **chaise près du garde-corps**.',
        'Laisser les **graines des mésanges** à portée des pigeons.',
      ],
      note: 'Le bruit vient du plafond et non du balcon ? Ce n’est peut-être pas un oiseau. Notre article sur les [bruits dans un faux plafond](/blog/bruits-faux-plafond-quel-animal) aide à faire la différence.',
    },
    tarifsIntro: 'Le prix d’un dépigeonnage dans le 12e dépend moins de l’adresse que de l’accès. Un rebord que l’on atteint depuis la fenêtre reste au premier tarif ; une corniche sur rue demande une étude, avec nacelle si besoin.',
    garantie: {
      titre: 'Après la pose : une garantie d’un an et un voisin qui revient',
      paras: [
        'Attendez-vous à quelques visites de curiosité. L’oiseau connaissait la place, il vient constater qu’elle est prise. Tant qu’il se contente de tourner, laissez faire. S’il parvient à se glisser derrière une maille ou à se percher entre deux rangées, prenez une photo : durant **douze mois**, nous revenons corriger.',
        'Votre part tient en un coup d’œil au changement de saison. Le câble est-il droit ? Une feuille morte ou une branche s’est-elle prise dans les pics ? Un déménageur a-t-il décroché une attache ? Un petit défaut signalé tôt reste un petit défaut. Pensez aussi à prévenir votre successeur si vous quittez le logement.',
      ],
    },
    pros: {
      titre: 'Terrasses, hôtels, résidences du 12e : des protections pensées pour l’activité',
      intro: 'Pour un professionnel, la question n’est pas seulement « comment », mais « quand » : avant le service, entre deux départs, pendant la fermeture.',
      items: [
        { t: 'Cafés et restaurants', x: 'Coffres de store, luminaires, enseignes : nous intervenons avant l’arrivée des clients et laissons une terrasse nette. Le reste tient au débarrassage rapide des tables.' },
        { t: 'Hôtellerie', x: 'Une façade se cartographie fenêtre par fenêtre. Les chambres vides passent en premier, les suivantes au fil des départs, sans condamner un étage.' },
        { t: 'Commerçants du marché et du faubourg', x: 'Auvent, réserve ouverte sur cour, quai de livraison : la protection se combine à des contenants fermés, car un sac de graines percé annule le meilleur filet.' },
        { t: 'Copropriétés et bailleurs', x: 'Un relevé pour tout le bâtiment, un ordre de priorité et une proposition à soumettre au vote. Voir notre page [copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Après le dépigeonnage : éviter le retour des pigeons sur un balcon du 12e',
      items: [
        { t: 'Combler les bacs', x: 'La terre nue d’une grande jardinière est une invitation. Paillage serré, plantes denses ou bac retourné : ne laissez pas de cuvette libre.' },
        { t: 'Relever les stores mouillés', x: 'Un store à demi fermé forme un toit. Enroulez-le quand vous ne vous en servez pas, après l’avoir laissé sécher.' },
        { t: 'Faire vivre le balcon d’un absent', x: 'Vous gardez les clés d’un voisin ? Ouvrez la porte-fenêtre à chaque visite, déplacez une chaise, regardez derrière les pots.' },
        { t: 'Garder le pain à la maison', x: 'Émietter une baguette au square semble gentil ; cela fixe les oiseaux et profite [aussi aux rats](/blog/nourrir-oiseaux-pigeons-attire-rats). Le compost ou la poubelle fermée conviennent mieux.' },
        { t: 'Surveiller les premières tiges', x: 'Deux brindilles croisées dans un angle ne sont pas arrivées là par hasard. Retirez-les tout de suite, vérifiez le lendemain, et écrivez-nous si elles reviennent.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 12e (75012) : ce qui ne peut pas attendre',
      paras: [
        'Un escalier extérieur couvert de fientes mouillées, une gouttière qui dégorge dans un appartement, un oiseau pris derrière une vitre de comble, une salle de restaurant souillée une heure avant le service : voilà une **urgence**. Écartez les personnes, ne touchez pas au dépôt, envoyez une image. Un roucoulement matinal, si pénible soit-il, se programme.',
        'Appelez le **07 68 07 72 19**, y compris le dimanche. Nous distinguons ce qui se met en sécurité rapidement de ce qui exige un accès en hauteur, étudié au devis. Pour un pigeon blessé, tournez-vous vers un centre de soins de la faune sauvage : c’est leur métier, pas le nôtre.',
      ],
    },
    mairieNote: 'La **mairie du 12e** et les services de la Ville s’occupent des rues, des squares et du bois de Vincennes. Un mur, un toit ou un balcon privé reste à la charge de son **propriétaire**, avec le **syndic** pour les parties communes.',
  },
}

export default fiche
