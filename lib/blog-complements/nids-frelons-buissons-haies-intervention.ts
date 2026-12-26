import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Quand tailler sa haie sans tomber sur un nid ? Le calendrier croisé frelons et oiseaux" },
    { t: 'p', x: "**L'hiver est la période la plus calme** : de décembre à février, la colonie de frelons s'éteint et les oiseaux ne nichent pas encore. Si votre haie demande une coupe en septembre, elle reste possible côté oiseaux, mais c'est le moment où les nids de frelons et de guêpes sont les plus peuplés. Le tableau ci-dessous croise les phases de vie du frelon asiatique, décrites dans le plan national de lutte, avec la saison des nids d'oiseaux." },
    { t: 'table', head: ["Période", "Côté frelons", "Côté oiseaux", "Notre conseil"], rows: [
      ["Décembre à février", "Colonie en fin de vie, reines cachées ailleurs", "Pas encore de couvée en général", "Le bon créneau pour une taille franche"],
      ["Mars à juin", "Une reine seule bâtit un petit nid, parfois dans un buisson", "Pleine saison des nids", "Reporter, sauf besoin de sécurité"],
      ["Juillet à mi-août", "La colonie grossit vite", "Dernières nichées", "Reporter, ou inspecter de très près"],
      ["Mi-août à novembre", "Effectif maximal, départ des futures reines", "Haie presque libre", "Taille possible après une inspection sérieuse"],
    ] },
    { t: 'p', x: "Une colonie peut aussi avoir **quitté** la haie. Dans environ 70 % des cas, le frelon asiatique abandonne son premier nid pour en construire un autre plus haut. Une boule de papier vide au milieu des branches, en août, n'est donc pas rare. Elle ne dit rien du reste : le second nid est peut-être dans l'arbre d'à côté, comme dans [cette intervention filmée au pied d'un arbre](/blog/enorme-nid-frelons-asiatiques-arbre)." },

    { t: 'h2', x: "Taille des haies du 16 mars au 15 août : interdiction ou simple recommandation ?" },
    { t: 'p', x: "**Pour le jardin d'un particulier, c'est une recommandation.** L'interdiction de tailler du 16 mars au 15 août vise les agriculteurs qui touchent les aides de la politique agricole commune. La préfecture de l'Yonne a même publié un rectificatif en 2023 pour le rappeler, après une confusion dans la presse. En revanche, une autre règle s'applique à tout le monde et **toute l'année** : on ne détruit pas le nid, les œufs ou les petits d'un oiseau protégé." },
    { t: 'table', head: ["Qui", "Ce qui est obligatoire", "Ce qui est conseillé"], rows: [
      ["Agriculteur aidé par la PAC", "Pas de taille du 16 mars au 15 août", "Vérifier aussi l'arrêté de son département"],
      ["Particulier, haie de son jardin", "Ne pas détruire un nid d'oiseau protégé", "Éviter de tailler de mars à août"],
      ["Paysagiste, commune", "La même protection des oiseaux", "Planifier hors nidification"],
      ["Haie qui n'est pas celle d'un jardin d'habitation", "Période fixée par arrêté du préfet, prévue à partir du 1er janvier 2027", "Se renseigner auprès de la préfecture"],
    ] },
    { t: 'p', x: "La dernière ligne est récente. Le décret n° 2026-829 du 28 août 2026 organise un régime unique de la haie, avec une **période d'interdiction de travaux d'au moins 21 semaines**, fixée département par département. L'instruction envoyée aux préfets la fait démarrer le 1er janvier 2027. Elle précise aussi que les haies qui forment l'enceinte d'un jardin attenant à une habitation, ou qui se trouvent à l'intérieur, **sortent de ce régime**. Votre haie borde un champ, un chemin ou un terrain sans maison ? Demandez à la préfecture de votre département quelles dates elle a retenues avant de programmer la coupe." },
    { t: 'img', src: '/blog/nid-de-merle-dans-une-haie.jpg', alt: "Nid de merle noir vide, coupe de brindilles et de mousse posée au milieu des rameaux verts d'une haie", legende: "Un **nid de merle** au milieu des rameaux : une coupe ouverte de brindilles, sans enveloppe en papier. À deux mètres, il se devine à peine.", credit: 'Père Igor', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:P%C3%A9rigueux_nid_de_merle.JPG' },
    { t: 'p', x: "Le rouge-gorge, le moineau domestique et la mésange charbonnière, habitués des jardins, figurent sur la liste des oiseaux protégés de l'arrêté du 29 octobre 2009. Si vous trouvez un nid occupé, le plus simple est de refermer les branches et de **reporter la coupe** autour. Une question sur une espèce ou un cas urgent ? L'Office français de la biodiversité est l'interlocuteur officiel." },

    { t: 'h2', x: "Comment inspecter une haie avant la taille : ce que vous voyez, ce que cela veut dire" },
    { t: 'p', x: "L'observation à distance, décrite plus haut, donne l'alerte. Reste à **interpréter** ce que l'on voit, car une haie vivante bourdonne souvent pour de bonnes raisons. Regardez des deux côtés, puis au pied, puis au sommet. Une haie en fleurs attire des butineurs dispersés un peu partout. Un nid, lui, crée une ligne droite dans l'air, toujours la même." },
    { t: 'table', head: ["Ce que vous observez", "Explication probable", "Ce que vous faites"], rows: [
      ["Va-et-vient rapide vers un seul point du feuillage", "Nid de frelons ou de guêpes", "Pas de taille, appel à un professionnel"],
      ["Insectes qui sortent du sol, au pied de la haie", "Nid de guêpes enterré", "Pas de tondeuse ni de débroussailleuse non plus"],
      ["Insectes dispersés, de fleur en fleur", "Butinage", "Attendre la fin de la floraison"],
      ["Un oiseau qui entre avec de la nourriture au bec", "Nichée en cours", "Reporter la coupe"],
      ["Boule grise ou beige, aucun mouvement par temps doux", "Ancien nid, peut-être vide", "Le faire confirmer avant d'y toucher"],
      ["Grappe compacte d'insectes sur une branche", "Essaim d'abeilles de passage", "Joindre un apiculteur"],
    ] },
    { t: 'p', x: "Refaites ce tour **le jour même de la taille**, même si vous l'avez fait la semaine précédente. Pour savoir à qui appartient une boule de papier, comparez-la avec [les 6 indices qui séparent guêpes et frelons](/blog/nid-guepes-ou-frelons-reconnaitre)." },
    { t: 'img', src: '/blog/haie-taillee-a-moitie-taille-haie.jpg', alt: "Grande haie de conifères taillée à gauche et encore touffue à droite, avec un taille-haie électrique et son enrouleur posés au sol", legende: "Moitié taillée, moitié touffue : un nid caché dans la partie droite serait **invisible depuis le chemin**. On inspecte chaque tronçon avant de l'attaquer.", credit: 'wim harwig', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Electric_hedge_trimmer_and_partly_trimmed_hedge.jpg' },

    { t: 'h2', x: "Le taille-haie a touché le nid : que faire dans la minute qui suit" },
    { t: 'p', x: "**Partez, tout de suite, et ne revenez pas chercher la machine.** Une colonie ouverte par la lame défend ce qu'il en reste, et chaque seconde passée sur place ajoute des piqûres." },
    { t: 'ol', items: [
      "**Relâchez les commandes** et posez l'outil. S'il tourne encore ou s'il est branché, coupez le courant au tableau, depuis la maison.",
      "**Éloignez-vous sans grands gestes**, en protégeant votre visage avec les mains, jusqu'à une pièce ou une voiture fermée. Sur un escabeau, descendez d'abord.",
      "**Comptez les piqûres** et regardez l'heure. Plus de 20 chez un adulte, 4 ou 5 chez un enfant : appelez le 15 ou le 112, même si la personne se sent bien.",
      "**Appelez aussi sans attendre** en cas de malaise, de gêne pour respirer, de gonflement du visage ou de piqûre dans la bouche.",
      "**Fermez le secteur** : prévenez la famille et le voisin de l'autre côté de la haie, rentrez les animaux.",
      "**Contactez-nous** en précisant que le nid est abîmé. C'est une urgence, et le technicien prépare son approche autrement.",
    ] },
    { t: 'p', x: "Un nid éventré n'est pas un nid détruit. Tant que la colonie vit, elle peut le réparer ou rester groupée sur les morceaux. Ne pulvérisez rien, n'arrosez pas, n'y retournez pas à la nuit tombée avec une lampe. Le soin des piqûres simples est détaillé dans [notre guide sur les piqûres](/blog/piqure-guepe-frelon-que-faire)." },

    { t: 'h2', x: "Jardinier, paysagiste, haie mitoyenne : qui vérifie et qui décide ?" },
    { t: 'p', x: "**Côté professionnels du jardin, la visite préalable fait partie du travail.** La MSA d'Île-de-France leur demande de repérer les nids avant le chantier, d'établir un périmètre de sécurité s'il y en a un, de prévenir leur responsable et de ne jamais détruire un nid sans formation. Vous faites appel à un jardinier ? Dites-lui ce que vous avez vu, même un simple passage de frelons au mois de juillet. Et demandez-lui ce qui se passe s'il découvre un nid : report gratuit, déplacement facturé, taille des autres tronçons. C'est plus facile à régler avant." },
    { t: 'p', x: "**Pour une haie mitoyenne, chacun entretient son côté**, indique Service Public, qui conseille de tailler les deux faces au même moment. C'est aussi la meilleure façon de ne pas se surprendre : un nid suspendu au milieu réagit au taille-haie du voisin autant qu'au vôtre. Fixez une date commune, inspectez chacun votre face, et partagez l'information." },
    { t: 'ul', items: [
      "**La haie est à vous seul** : vous décidez du traitement. Si des branches dépassent chez le voisin, il peut vous obliger à les couper, pas les couper à votre place.",
      "**La haie est au voisin** : prévenez-le par écrit avec une photo. N'entrez pas chez lui et ne coupez rien, même pour « dégager » le nid.",
      "**La haie est commune** : décidez à deux, et mettez-vous d'accord sur le partage du devis avant l'intervention. Service Public ne donne pas de règle propre aux nids d'insectes.",
      "**La haie borde un trottoir ou une école** : prévenez aussi la mairie, surtout si le passage continue.",
    ] },
    { t: 'p', x: "Si le voisin ne répond pas alors que le nid donne sur votre terrasse, gardez une trace de vos messages et passez par la mairie. Un conciliateur de justice peut aussi vous aider, sans frais. Notre société de désinsectisation, elle, a besoin de l'accord de la personne chez qui se trouve l'accès au nid. Le traitement d'un nid accessible est proposé dès 89 € TTC : [voir comment nous procédons](/services/guepes-frelons) ou, selon votre secteur, nos pages [Val-de-Marne](/destruction-nid-frelon/val-de-marne) et [Hauts-de-Seine](/destruction-nid-frelon/hauts-de-seine)." },
    { t: 'callout', tone: 'info', title: "La phrase à glisser dans le devis du jardinier", x: "« Avant chaque taille, l'entreprise inspecte la haie des deux côtés. En présence d'un nid d'insectes ou d'oiseaux occupé, elle arrête la zone concernée et prévient le client avant toute reprise. » Deux lignes, et tout le monde sait quoi faire le jour venu." },
  ],
  faq: [
    { q: "Puis-je tailler seulement l'autre bout de la haie ?", a: "Évitez tant que le nid est actif. Les vibrations courent le long des branches et des clôtures, et l'Assurance Maladie demande de rester au moins à 5 mètres d'un nid. Si la haie est très longue, demandez l'avis du technicien avec une photo d'ensemble." },
    { q: "Un taille-haie sur batterie dérange-t-il moins les frelons ?", a: "Il fait moins de bruit, mais il secoue les branches de la même façon, et c'est la lame dans le feuillage qui pose problème. Ne comptez pas sur un moteur silencieux pour travailler près d'un nid." },
    { q: "Mon chien tourne autour d'un point précis de la haie : est-ce un signe ?", a: "C'est un signal à prendre au sérieux, sans preuve certaine : il peut aussi s'agir d'un hérisson ou d'un rongeur. Rappelez le chien, observez de loin, et ne passez pas la main pour vérifier." },
    { q: "Ai-je le droit de retirer un nid d'oiseau vide en hiver ?", a: "Un doute subsiste selon l'espèce, car certaines réutilisent le même site et l'arrêté protège aussi les lieux de reproduction. Laissez-le en place si possible, ou demandez à l'Office français de la biodiversité." },
    { q: "Le produit utilisé contre les frelons abîme-t-il la haie ?", a: "Le traitement vise le nid, pas le feuillage entier. Signalez au technicien une haie fruitière, un potager ou un bassin à proximité : il adapte sa façon de faire et vous donne les consignes à suivre après son passage." },
    { q: "Faut-il arracher la haie pour éviter un nouveau nid ?", a: "Non. Un nid de frelons n'est jamais réoccupé et une nouvelle reine peut choisir un abri ou un auvent aussi bien qu'un buisson. Une surveillance au printemps suffit, et la haie garde son utilité pour les oiseaux." },
    { q: "Que faire des déchets de taille si un morceau de nid est tombé dedans ?", a: "N'y touchez pas tant que des insectes bougent. Quand le technicien a confirmé la fin de l'activité, ramassez avec des gants épais. Demandez-lui comment jeter les morceaux d'un nid qui a reçu un insecticide." },
    { q: "Dois-je déclarer un nid de frelons asiatiques trouvé dans ma haie ?", a: "L'Assurance Maladie conseille de le signaler à la mairie ou à l'organisme qui anime la lutte dans votre département. La procédure exacte dépend du plan de chaque préfet : la mairie vous dira où en est le vôtre." },
  ],
  sources: [
    { label: "Préfecture de l'Yonne, bonnes pratiques d'entretien des haies, rappel et précisions (2023, PDF)", url: 'https://www.yonne.gouv.fr/index.php/contenu/telechargement/39931/324707/file/CP_bonnes%20pratiques%20taille%20haies%20240323.pdf' },
    { label: "Décret n° 2026-829 du 28 août 2026, régime unique de la haie (AIDA, Ineris)", url: 'https://aida.ineris.fr/reglementation/decret-ndeg-2026-829-280826-relatif-regime-unique-haie' },
    { label: "Ministère de la Transition écologique, instruction aux préfets sur le régime unique de la haie (2026, PDF)", url: 'https://www.bulletin-officiel.developpement-durable.gouv.fr/documents/Bulletinofficiel-0034650/TECL2618420J.pdf' },
    { label: "Assemblée nationale, réponse ministérielle sur la taille des haies (16 décembre 2025)", url: 'https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE6363.pdf' },
    { label: "Arrêté du 29 octobre 2009, oiseaux protégés (AIDA, Ineris)", url: 'https://aida.ineris.fr/reglementation/arrete-291009-fixant-liste-oiseaux-proteges-lensemble-territoire-modalites' },
    { label: "Service Public, plantation et entretien des haies entre voisins", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F614' },
    { label: "Ministère de la Transition écologique, plan national de lutte contre le frelon à pattes jaunes (2026)", url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/26193_PN.frelon-asiatique_BATweb_0.pdf' },
    { label: "MSA Île-de-France, prévention dans les métiers du paysage (PDF)", url: 'https://iledefrance.msa.fr/lfy/documents/98865/7099609/FICHE+7+ZOONOSES+paysage.pdf' },
    { label: "Assurance Maladie, piqûres de guêpes, abeilles, frelons et bourdons", url: 'https://www.ameli.fr/assure/sante/urgence/morsures-griffures-piqures/piqures-guepes-abeilles-frelons-bourdons' },
  ],
}

export default complement
