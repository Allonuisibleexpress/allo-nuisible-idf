import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94078',
  signes: {
    titre: 'Punaises de lit à Villeneuve-Saint-Georges : ce que l’on trouve, et où le chercher',
    intro: 'Six photos, six endroits précis. Faites le tour du lit à la nuit tombée, une lampe tenue presque à plat contre le tissu : les reliefs projettent une ombre et l’insecte se trahit.',
    items: [
      'Un corps ovale, brun-roux, de 5 à 7 mm. Dans un immeuble du **centre ancien**, il se loge derrière une plinthe décollée ou dans la feuillure d’une porte de chambre.',
      'Plus petites et couleur paille, les larves rougissent après leur repas. Regardez sous le matelas posé à même le sol, là où le tissu touche le revêtement.',
      'Longs d’un millimètre, blanc nacré, ils tiennent au bois comme une goutte de colle sèche. Un lit gigogne en abrite dans les angles de son tiroir roulant.',
      'Ces petits ronds sombres sont des déjections. Au **quartier Nord**, contrôlez aussi le papier peint près du lit, juste sous la baguette du plafond.',
      'Des boutons alignés ou groupés sur la peau découverte pendant le sommeil. Celui qui dort le jour après une nuit de travail peut les découvrir en fin d’après-midi.',
      'Insectes de toutes tailles, œufs et mues réunis dans un même creux : c’est le cœur de l’infestation. Photographiez, refermez, puis attendez notre réponse.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Villeneuve-Saint-Georges : neuf chiffres pour comprendre le terrain',
    intro: 'Aucune statistique publique ne recense les logements touchés dans la commune. Le recensement dit autre chose, d’utile aussi : combien de personnes dorment sous le même toit, depuis quand, et dans quel type de bâtiment.',
    lignes: [
      { i: 'Couples avec enfants', v: '4 471 ménages, soit 34,5 %', x: 'Premier type de ménage de la ville : une visite y porte sur trois, quatre ou cinq couchages, rarement sur un seul.' },
      { i: 'Locataires', v: '8 550 ménages, soit 66,0 %', x: 'Deux foyers sur trois dépendent d’un propriétaire pour la prise en charge : l’écrit daté se prépare dès la première photo.' },
      { i: 'Logements HLM loués vides', v: '4 438, contre 3 822 en 2012', x: 'Le parc social a grandi, et avec lui les cages d’escalier où un seul interlocuteur peut ouvrir plusieurs portes.' },
      { i: 'Appartements', v: '9 663, soit 69,1 %', x: 'Une gaine ou une cloison commune oblige à demander des nouvelles aux voisins du dessus et du dessous.' },
      { i: 'Maisons', v: '3 903, soit 27,9 %', x: 'De Blandin au Val Saint-Georges, elles ont leurs propres cachettes : sous-sol aménagé, chambre sous le toit, canapé du séjour.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '4 605, soit 35,7 %', x: 'La période la mieux représentée, avec des passages de tuyaux et de câbles qu’il faut suivre d’une pièce à la suivante.' },
      { i: 'Logements bâtis avant 1919', v: '755, soit 5,9 %', x: 'Peu d’adresses, mais des planchers et des boiseries qui réclament plus de temps à la buse vapeur.' },
      { i: 'Habitants de 15 à 24 ans', v: '5 680, soit 15,7 %', x: 'L’âge des internats, des colocations et des nuits chez les copains : un sac de voyage se vide loin du lit.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '6 038, soit 46,6 %', x: 'Un foyer sur deux ou presque a eu le temps d’accumuler. Les affaires rangées sous les lits compliquent la fouille.' },
    ],
    note: 'Ces données décrivent les logements en 2023 et n’indiquent rien sur le nombre d’infestations. Les chiffres nationaux sur l’insecte lui-même figurent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Villeneuve-Saint-Georges : cachettes, méthode et préparation selon le logement',
    intro: 'Le bâti décide de la méthode plus sûrement que la surface. Voici six cas de figure rencontrés dans une ville comme celle-ci, avec le travail qui revient au technicien et celui qui vous revient.',
    lignes: [
      { l: 'Deux-pièces du centre, murs abîmés', risque: 'Fentes du plancher, cadres de porte, papier décollé', methode: '**Vapeur sèche** très lente sur chaque joint, froid sur la literie', preparer: 'Retirer les cadres et les rideaux de la chambre' },
      { l: 'Quatre-pièces aux Graviers ou à Sellier', risque: 'Lits d’enfants, canapé, passages de tuyaux', methode: 'Protocole **mixte**, tous les couchages dans la même visite', preparer: 'Numéroter les lits et noter qui dort où' },
      { l: 'Appartement neuf à Villeneuve-Triage', risque: 'Meubles apportés, tête de lit, valises', methode: '**Neige carbonique** sur le mobilier, contrôle des plinthes', preparer: 'Laisser les cartons de linge fermés' },
      { l: 'Pavillon de Blandin-Belleplace', risque: 'Chambres, clic-clac du sous-sol, grenier', methode: 'Fouille du haut vers le bas, puis froid et vapeur', preparer: 'Bloquer les allers-retours de linge entre étages' },
      { l: 'Chambre partagée, matelas au sol', risque: 'Dessous des matelas, bas des murs, sacs', methode: 'Froid sur les deux faces, vapeur au pied des cloisons', preparer: 'Relever les matelas, regrouper les vêtements en sacs' },
      { l: 'Maison du Val Saint-Georges, enfant de retour d’internat', risque: 'Sac de voyage, lit de l’adolescent, bureau', methode: 'Traitement ciblé si une seule chambre est touchée', preparer: 'Poser le sac dans la baignoire, linge à 60 °C' },
    ],
    fin: 'Deux cas se superposent chez vous ? C’est banal, et cela se chiffre très bien à distance avec trois photos. La page [tarifs punaises de lit](/tarifs/punaises-de-lit) explique ce qui entre dans le devis.',
  },
  guide: {
    titre: 'Punaises de lit à Villeneuve-Saint-Georges : sept situations de tous les jours, sept réponses',
    intro: 'Ce guide part des gens plutôt que de l’insecte. Lisez le bloc qui vous concerne, les autres attendront.',
    blocs: [
      {
        t: 'Cinq dormeurs, trois chambres : dresser la carte des lits',
        paras: [
          'Avec 19 776 habitants vivant dans un foyer de couple avec enfants, Villeneuve-Saint-Georges est une ville de familles. Quand l’un se gratte, le réflexe consiste à traiter son lit et à surveiller les autres. Mauvais pari : le petit dernier finit ses nuits chez ses parents, l’aîné s’endort sur le canapé, les cousins occupent le tapis le samedi. Une colonie profite de chacun de ces déplacements.',
          'Prenez une feuille et dessinez l’appartement. Une croix pour chaque endroit où quelqu’un a dormi depuis un mois, même une seule sieste. Ajoutez les prénoms et la date des premières marques. Ce plan prend dix minutes et nous fait gagner une heure, car il révèle le couchage oublié : le fauteuil du père, le matelas d’appoint glissé derrière l’armoire, le lit parapluie replié dans le couloir.',
          'Jusqu’à la visite, **chacun garde sa place**, et l’on cesse de prêter les couettes d’une chambre à l’autre. Les peluches passent au lave-linge à 60 °C ou, si elles sont fragiles, au congélateur à −20 °C pendant 72 heures au moins. Pour les plus jeunes, nous avons réuni les précautions dans un article sur [les punaises de lit et les bébés](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Dormir le jour, travailler la nuit : l’insecte s’adapte',
        paras: [
          'La punaise de lit fuit la lumière, mais elle s’accommode d’un volet fermé à onze heures du matin. Dans une ville de cheminots et de soignants, où une chambre peut servir en pleine journée, le conseil habituel qui consiste à inspecter vers trois heures du matin tombe à plat. Inspectez à la fin de **votre** nuit, quelle que soit l’heure, avant d’ouvrir les rideaux.',
          'Un couple dont les horaires se croisent offre à la colonie deux repas possibles par jour. Il se produit alors un malentendu classique : celui qui rentre à l’aube est piqué, l’autre non, et l’on accuse le matelas du vestiaire. Changez de côté pendant quelques jours, puis comparez. Si les marques restent au même côté du lit, la cachette est toute proche.',
          'Le lieu de travail mérite néanmoins une vérification quand on y fait la sieste. Un canapé de salle de repos, une couverture commune, un casier où s’entassent les sacs : prévenez votre employeur si vous y voyez des taches, et gardez vos affaires dans un sac zippé. Le sujet est développé dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail). Côté rendez-vous, dites-nous vos heures de sommeil ; nous venons aussi le soir et le week-end, au même tarif.',
        ],
      },
      {
        t: 'Grands ensembles : suivre l’insecte d’une porte à l’autre',
        paras: [
          'Aux Graviers, à Sellier ou au Bois Matar, une punaise ne traverse pas un mur plein. Elle emprunte ce que les bâtisseurs ont percé : fourreau électrique, passage du chauffage, jour laissé autour d’une canalisation. De nuit, elle peut aussi longer un palier et se glisser sous une porte, surtout quand un logement a été vaporisé sans méthode et que la colonie se disperse.',
          'Un simple tour des voisins donne la direction. Commencez par ceux qui partagent le mur de votre chambre, puis montez, puis descendez. Demandez « vous grattez-vous le matin ? », la question passe mieux que « avez-vous des punaises ? ». Trois réponses positives sur une même verticale désignent une colonne ; deux portes face à face désignent le palier. Transmettez ces indications **par écrit** au gestionnaire, sans citer les noms si les personnes hésitent.',
          'Le logement social suit ses propres règles de signalement, détaillées dans [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social). Retenez surtout qu’une date commune vaut mieux que cinq interventions éparpillées. Le jour venu, laissez vos clés à quelqu’un de confiance si vous travaillez : une porte restée close au milieu de l’étage fragilise le travail fait chez tous les autres.',
        ],
      },
      {
        t: 'Louer dans le centre : la visite qui se fait les genoux au sol',
        paras: [
          'Un appartement ancien se visite d’habitude le nez en l’air, à regarder la lumière et la hauteur des plafonds. Réservez les cinq dernières minutes au bas des murs. Glissez une feuille de papier sous la plinthe : là où elle entre, une punaise passe. Regardez ensuite les trous laissés par d’anciennes tringles, le revers de la porte de placard, la jonction entre plancher et cheminée s’il y en a une.',
          'Posez une question franche au bailleur : le logement a-t-il été traité récemment, et existe-t-il une attestation ? Une réponse affirmative n’a rien d’inquiétant, au contraire. Elle prouve que quelqu’un s’en est occupé. Demandez la date du second passage et notez-la. Un silence gêné, lui, vaut une inspection plus poussée avant de signer.',
          'Si les lieux sont fatigués, négociez de petites réparations : un joint au pied des murs, une plinthe refixée, un trou rebouché. Ces travaux modestes suppriment des dizaines d’abris et rendent un éventuel traitement des punaises de lit bien plus rapide. Au moment d’apporter vos meubles, consultez notre inventaire des [cachettes de punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit) et passez-les en revue sur le palier, avant la porte.',
        ],
      },
      {
        t: 'Pavillons des coteaux : le sous-sol, cette chambre que l’on oublie',
        paras: [
          'Les 3 903 maisons de la commune ont presque un double fond. Il y a les chambres officielles, à l’étage, et celles qui le sont devenues : une pièce au sous-sol pour le grand fils, un bureau avec convertible, une véranda où l’on fait la sieste. Au téléphone, on oublie facilement de citer ces couchages. Ils changent pourtant le devis et, surtout, le résultat.',
          'Autre particularité, l’escalier. Le linge sale descend, le linge propre remonte, et la panière fait la navette entre une chambre touchée et la buanderie. Fermez le sac dans la chambre, videz-le directement dans le tambour, jetez-le aussitôt. Le linge sec remonte dans un sac neuf. Cette petite discipline évite qu’un étage indemne soit contaminé par la corvée du dimanche.',
          'Regardez enfin les meubles qui changent de vie : la banquette du salon exilée au sous-sol, l’ancien lit gardé « pour les amis ». Un meuble rembourré stocké **sans être vérifié** reste une réserve. S’il est sain, emballez-le. S’il est douteux, montrez-le au technicien pendant sa visite ; notre page sur les [punaises de lit et le canapé](/blog/punaises-de-lit-canape) indique où le tissu se soulève.',
        ],
      },
      {
        t: 'Internat, colocation, premier logement : les 15 à 24 ans',
        paras: [
          'Ils sont 5 680 dans la commune, à l’âge où l’on commence à dormir ailleurs. Un stage, une semaine à l’internat, un week-end chez des amis : le duvet revient roulé en boule au fond d’un sac de sport. Prenez l’habitude de vider ce sac dans la salle de bains, sur un sol clair. Un insecte brun s’y repère d’un coup d’œil ; sur un tapis à motifs, jamais.',
          'Le premier studio cumule les tentations : matelas donné par une tante, fauteuil trouvé sur une annonce, étagère laissée par l’ancien occupant. Si le budget oblige à choisir, achetez neuf ce sur quoi l’on dort et prenez d’occasion ce qui se démonte et s’essuie, comme une table ou une chaise en bois. La somme économisée sur un matelas usagé ne pèse rien face à un traitement des punaises de lit.',
          'Parlez-en sans moquerie. Un jeune qui craint d’être jugé cachera ses piqûres jusqu’aux vacances, le temps que la colonie passe à un autre lit. Un message avec photo suffit pour savoir. Et si le doute porte sur l’insecte, [les différences entre puce, moustique et punaise](/blog/piqures-punaise-puce-ou-moustique-difference) se lisent en trois minutes.',
        ],
      },
      {
        t: 'Un hôtel, 49 chambres, et des nuits de dépannage',
        paras: [
          'L’Insee recense un seul hôtel à Villeneuve-Saint-Georges, avec 49 chambres. Une famille en attente de logement, un salarié en déplacement, un proche venu voir un malade y passent quelques nuits. À l’arrivée, posez les bagages dans la salle d’eau, tirez le drap d’un angle et regardez la couture du matelas, puis l’arrière de la tête de lit. Deux minutes, avant d’ouvrir la valise.',
          'Pour un exploitant, le premier signalement se traite comme une fuite d’eau : on isole, on regarde à côté, on répare. La chambre est bloquée avec sa literie dedans, puis les deux voisines et celles situées au-dessus et au-dessous sont inspectées. La [cryogénie](/services/cryogenie-punaises-de-lit) y rend service, car la neige carbonique ne mouille pas la moquette et ne laisse pas d’odeur au client suivant. Nous datons l’attestation chambre par chambre.',
          'Reste le cas des nuits de dépannage chez un proche, quand un logement devient inhabitable. Celui qui reçoit prête un lit, celui qui arrive prête parfois ses insectes, sans le savoir. Convenez d’une règle dès l’entrée : les vêtements vont à la machine, les sacs restent fermés dans un placard du couloir, le couchage provisoire est défait chaque matin. Si des marques apparaissent d’un côté ou de l’autre, dites-le aussitôt. Une **urgence** partagée se règle mieux qu’un reproche trois mois plus tard, et les deux adresses peuvent figurer sur des devis établis en même temps.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Villeneuve-Saint-Georges, de la photo au dernier contrôle',
    intro: 'Exemple type : un quatre-pièces du quartier Nord, deux parents, trois enfants, des piqûres dans deux chambres sur trois.',
    etapes: [
      { t: 'La veille au soir, une photo', x: 'La mère envoie l’image d’une couture tachée et le plan des lits. Nous disons ce que nous voyons, et ce qu’il manque pour en être sûrs.' },
      { t: 'Un prix, puis un courrier', x: 'Le devis arrive par écrit. La famille le joint au signalement adressé à son bailleur, avec les photos et la date des premières marques.' },
      { t: 'Le linge, chambre après chambre', x: 'Une pièce à la fois pour ne rien mélanger. Ce qui sort de la machine attend dans un sac noué et daté au feutre.' },
      { t: 'La grande visite', x: 'Les cinq couchages y passent, y compris le canapé. Froid sur les matelas, vapeur dans les sommiers et au pied des murs, produit dans les fentes si besoin.' },
      { t: 'Le retour, entre le dixième et le quinzième jour', x: 'Des larves ont pu naître depuis. Le technicien reprend chaque lit, rouvre les plinthes sensibles et compare avec ses notes.' },
      { t: 'Une année de veille', x: 'Un drap clair, un regard chaque dimanche. Au moindre indice dans une pièce traitée, un message suffit à déclencher la garantie.' },
    ],
  },
  choisir: {
    titre: 'Contre les punaises de lit à Villeneuve-Saint-Georges, comment choisir son entreprise ?',
    intro: 'Avant de confier vos clés, faites parler votre interlocuteur. Six réponses claires valent mieux qu’une belle brochure, et notre société de désinsectisation accepte l’exercice.',
    criteres: [
      { t: 'Demande-t-il qui dort où ?', x: 'Un exterminateur qui chiffre sans poser cette question risque d’oublier un lit. Le nombre de couchages compte plus que les mètres carrés.' },
      { t: 'Le prix est-il connu avant le trajet ?', x: 'Chez nous, il démarre à **290 € TTC** pour un studio ou un T1. Les logements plus grands reçoivent un devis gratuit, et le dimanche coûte le même prix.' },
      { t: 'Prévoit-il de revenir ?', x: 'Une visite unique laisse des œufs derrière elle. Notre tarif comprend deux passages, espacés de 10 à 15 jours.' },
      { t: 'Peut-il montrer son Certibiocide ?', x: 'Ce certificat encadre l’emploi des insecticides professionnels. Demandez-le au technicien présent chez vous, pas seulement au standard.' },
      { t: 'Que ferez-vous si cela recommence ?', x: 'La réponse doit tenir en une phrase et figurer sur papier : chez nous, un an de garantie dans les pièces traitées.' },
      { t: 'Quel document restera entre vos mains ?', x: 'Une attestation datée, avec l’adresse et les pièces concernées. Elle accompagne votre dossier de locataire, même après un déménagement.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit piquent-elles aussi en plein jour ?', a: 'Oui, si quelqu’un dort dans une pièce sombre. Elles préfèrent la nuit, mais elles s’ajustent au sommeil de la personne, par exemple un salarié en horaires décalés. Inspectez donc le lit à votre réveil, volets encore fermés, avec une lampe. Les premières minutes sont les plus instructives : l’insecte repu regagne lentement sa cachette.' },
    { q: 'Un seul enfant est piqué : faut-il contrôler les autres chambres à Villeneuve-Saint-Georges ?', a: 'Oui, toutes, le même soir. Les réactions varient d’une personne à l’autre, et un frère peut être piqué sans porter la moindre marque. Regardez les coutures, les lattes et le mur derrière chaque lit. Ajoutez le canapé si l’on s’y endort. Vous éviterez de traiter la chambre de celui qui se gratte et d’oublier celle d’à côté.' },
    { q: 'Peut-on faire traiter un seul appartement dans un grand immeuble ?', a: 'Oui, un appartement peut être traité seul, et il faut le faire sans attendre la décision de l’immeuble. Le résultat sera plus durable si les logements mitoyens sont contrôlés en parallèle. Demandez au technicien d’inscrire sur son compte rendu les murs concernés : ce document aide le gestionnaire à cibler les portes suivantes.' },
    { q: 'Les punaises de lit montent-elles sur un lit en métal ?', a: 'Oui, elles grimpent le long des pieds et des tubes, même si le métal leur offre moins de rainures que le bois. Elles se rassemblent alors dans les embouts en plastique, les trous de vis et les coutures du matelas. Un lit métallique se traite plus vite, à condition de démonter les bouchons et d’éloigner la couette du sol.' },
    { q: 'Que faire des affaires stockées sous les lits avant un traitement des punaises de lit ?', a: 'Sortez-les une par une, sans quitter la chambre, et triez en trois tas : lavable à 60 °C, à congeler, à inspecter à la main. Fermez chaque sac avant de le déplacer. Les boîtes en plastique s’essuient et se referment. Évitez surtout de tout transporter dans le salon, où un insecte tombé d’un carton trouverait un nouveau canapé.' },
    { q: 'Une détection canine est-elle possible à Villeneuve-Saint-Georges ?', a: 'Oui, sur devis. Elle rend service quand les piqûres continuent sans trace visible, ou lorsqu’il faut contrôler plusieurs appartements d’un même escalier. Le chien repère une odeur là où l’œil ne passe pas, puis le technicien vérifie. Pour une couture déjà tachée, une photo nette suffit et la recherche du chien n’apporte rien de plus.' },
  ],
}
export default plus
