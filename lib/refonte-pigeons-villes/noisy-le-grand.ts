// Dépigeonnage à Noisy-le-Grand (26/12/2026). Angle : la démesure ; une architecture monumentale faite de colonnes, d’arches et de niches, à ramener à l’échelle d’une fenêtre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/noisy-le-grand.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('93051', 'Noisy-le-Grand')
const INSEE: Source = { label: 'Insee, dossier complet, Noisy-le-Grand (93051) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93051' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Des arches, des colonnes, deux cylindres géants posés sur la tranche : à Noisy-le-Grand, des immeubles ont pris des airs de monument. Un pigeon y retrouve la falaise de ses ancêtres. Notre rôle est de ramener ce décor à votre échelle, celle d’un appui, d’une loggia ou d’un bout de toit à protéger.',
  societe: {
    titre: 'Société de dépigeonnage à Noisy-le-Grand (93160) : du monument à la fenêtre',
    paras: [
      'Devant un bâtiment immense, on ne sait plus où regarder. Faut-il tout traiter ? Presque jamais. Une architecture monumentale répète un petit nombre de formes : la même niche, le même chapiteau, le même balcon, vingt ou deux cents fois. Notre **société de dépigeonnage** cherche ce module, l’étudie une bonne fois et repère quels exemplaires sont vraiment occupés. Le géant redevient une liste d’endroits précis.',
      'La ville réunit deux mondes. D’un côté, un **centre ancien** à dominante pavillonnaire, les bords de Marne et leurs jardins. De l’autre, le Mont d’Est et le Pavé-Neuf, nés avec la ville nouvelle de Marne-la-Vallée. Une tuile et un panneau de béton moulé ne posent pas les mêmes questions, mais l’oiseau a les mêmes exigences : un replat, un toit, la paix.',
      'L’A4 nous amène depuis **Saint-Maurice**, sept jours sur sept, au même prix en semaine et le week-end. Pour les locaux à déchets et les parkings où l’on aperçoit des rongeurs, consultez [la dératisation à Noisy-le-Grand](/deratisation/noisy-le-grand).',
    ],
  },
  chiffres: [
    { valeur: '41,4 %', texte: 'des résidences principales de la commune datent de 1971 à 1990, l’époque de la ville nouvelle, de ses dalles et de ses grandes façades de béton.', source: INSEE },
    { valeur: '72 978', texte: 'habitants sur 13,13 km², entre rivière, bois et quartiers sur dalle : les supports changent du tout au tout en deux stations de RER.', source: GEO },
    { valeur: '12 kg', texte: 'de fientes, c’est ce qu’un seul oiseau peut produire en une année selon la Ville de Paris. Multipliez par les balcons d’une façade avant de laisser faire.', source: PARIS_PIGEONS },
    { valeur: '7 ou 8', texte: 'couvées possibles par an pour un couple de bisets, qui peut réemployer son ancien nid. Une niche décorative laissée libre peut donc resservir.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Pigeons à Noisy-le-Grand : cinq échelles, de la grande arche au jardin de bord de Marne',
    intro: 'Plus le bâtiment est grand, plus le dépigeonnage demande de la méthode. Plus il est petit, plus le détail compte. Voici comment nous changeons de focale d’un secteur à l’autre.',
    zones: [
      {
        nom: 'Le Mont d’Est et les Espaces d’Abraxas',
        texte: 'Autour de la gare, bureaux, commerces et logements se superposent. L’ensemble des **Espaces d’Abraxas**, édifié entre 1978 et 1983, compte trois bâtiments d’inspiration postmoderne : un théâtre en demi-cylindre, une arche et un « Palacio » de dix-huit étages. Des volumes pareils ne se traitent pas au coup par coup. On cartographie les appuis salis, on isole les colonnes de fenêtres concernées, puis le gestionnaire décide de l’ordre des travaux.',
        photo: photoVille('noisy-le-grand', 'gare.jpg', 'Le quai de la gare RER A de Noisy-le-Grand-Mont d’Est', 'La gare du **Mont d’Est** : au-dessus des voies, un quartier où logements, bureaux et commerces s’empilent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Noisy_Grand_Mont_Est_Ligne_A_RER_IdF_-_Noisy-le-Grand_(FR93)_-_2023-02-14_-_2.jpg'),
      },
      {
        nom: 'Le Pavé-Neuf et ses « camemberts »',
        texte: 'Deux **cylindres dressés** aux extrémités d’une place, 540 appartements autour : le décor date de 1985 et se reconnaît de loin. Une courbe complique la pose, car un filet se tend entre des points alignés. Il faut donc diviser l’arrondi en panneaux, ou protéger seulement le bord sur lequel l’oiseau se tient. La mesure exacte de l’embrasure passe avant la commande du matériel.',
        photo: photoVille('noisy-le-grand', 'pave-neuf.jpg', 'Le grand cylindre de l’ensemble du Pavé-Neuf à Noisy-le-Grand', 'Un des **cylindres du Pavé-Neuf** : sur une façade courbe, la protection se découpe en petits panneaux droits.', 'Arthur Weidmann', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ar%C3%A8nes_de_Picasso_1.jpg'),
      },
      {
        nom: 'Le centre-ville et la mairie',
        texte: 'Un **balcon à balustres**, des drapeaux, une inscription gravée : l’hôtel de ville joue aussi la solennité, à sa manière. Autour, les maisons anciennes voisinent avec de petits immeubles récents. Entre deux balustres, un oiseau trouve un couloir abrité. Sur un balcon privé du même style, le filet se place derrière la rambarde, pour que la pierre reste visible depuis la rue et que l’espace soit fermé.',
        photo: photoVille('noisy-le-grand', 'hotel-de-ville-2.jpg', 'Le corps central de l’hôtel de ville de Noisy-le-Grand, son balcon à balustres, ses drapeaux et son inscription gravée', 'L’**hôtel de ville** et son balcon à balustres : un modèle du genre pour comprendre où un pigeon se met à l’abri.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Noisy_Grand_5.jpg'),
      },
      {
        nom: 'Les Mares Dimanches et leur pigeonnier',
        texte: 'Au parc des **Mares Dimanches**, un pigeonnier de bois à toit pointu se dresse sur un poteau. Un tel équipement relève de ceux qui gèrent le parc, et nous n’y touchons pas. Il rappelle une chose utile : un pigeon apprécie une boîte sèche, en hauteur, avec une entrée étroite. Si votre loggia encombrée ressemble à cette description, vous savez ce qu’il faut changer en premier.',
        photo: photoVille('noisy-le-grand', 'pigeonnier-mares.jpg', 'Un pigeonnier de bois à toit à quatre pans monté sur un poteau, au parc des Mares Dimanches à Noisy-le-Grand', 'Le **pigeonnier des Mares Dimanches** : haut, sec, bien couvert, il résume les goûts de l’oiseau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pigeonnier_Parc_Mares_Dimanches_-_Noisy-le-Grand_(FR93)_-_2021-10-10_-_1.jpg'),
      },
      {
        nom: 'Les bords de Marne',
        texte: 'Au nord, la rivière longe des quartiers de **maisons et de jardins**. Le monumental s’efface devant la terrasse, l’abri à vélos, le toit de tuiles. Ici, un seul couple suffit à occuper toute l’attention d’une famille. Une avancée de toit se ferme au grillage, un appui reçoit des pics, une terrasse couverte accepte un filet. Le ramier, lui, garde les grands arbres de la berge.',
        photo: photoVille('noisy-le-grand', 'marne.jpg', 'La Marne et ses péniches au bord du quai à Noisy-le-Grand', 'La **Marne** et ses péniches : près de l’eau, on revient à la mesure d’une maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_pr%C3%A8s_Quai_Marne_-_Noisy-le-Grand_(FR93)_-_2021-10-04_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'L’oiseau des colonnes et l’oiseau des berges : les reconnaître à Noisy-le-Grand',
    intro: 'Vu d’en bas, un pigeon au dixième étage n’est qu’une silhouette. Le zoom d’un téléphone, une plume tombée ou une trace apportent la réponse qui manque.',
    items: [
      {
        nom: 'Le biset, amateur de grandes parois',
        texte: 'Son plumage gris, son cou **vert et violet** selon la lumière, son vol en groupe autour d’une façade. L’espèce sauvage vit sur les rochers. Une paroi de béton trouée de niches lui convient donc très bien, sans qu’il fasse la différence entre une œuvre d’architecte et un accident géologique.',
        photo: { ...PH_BISET, legende: 'Un couple de **bisets** : redescendus au sol pour manger, ils remontent dormir en paroi.' },
      },
      {
        nom: 'Le ramier, promeneur des parcs',
        texte: 'Il pèse plus lourd et marche avec une certaine dignité dans l’herbe. Son **col taché de blanc** et son poitrail rosé le trahissent, sauf quand il est jeune. Noisy-le-Grand a des parcs, des berges et un bois : il y est chez lui. On ne s’en occupe que s’il adopte une jardinière.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** avec sa nichée. La tache blanche de l’adulte sert de carte d’identité.' },
      },
      {
        nom: 'Le nid dans la niche',
        texte: 'Un creux décoratif, trois tiges, et voilà une adresse. Depuis votre étage, vous ne verrez peut-être que la queue de l’adulte qui dépasse. S’il reste **immobile pendant des heures**, il couve sans doute. La loi interdit alors de détruire ou d’enlever le nid, quelle que soit la gêne en dessous.',
        photo: { ...PH_NID, legende: 'Vu de près, un **nid et ses deux œufs** : ce que l’on devine à peine depuis l’étage du dessous.' },
      },
      {
        nom: 'La coulée, signature d’un appui',
        texte: 'Sur un béton clair, la fiente dessine une **bande verticale** qui remonte jusqu’à sa source. Suivez-la des yeux : elle s’arrête net au bon étage. Au pied, si une couche s’est formée, évitez de la piétiner. Une fois sèche, elle devient poussière, et cette poussière peut transporter l’agent de l’ornithose.',
        photo: { ...PH_FIENTES, legende: 'Un **amas de fientes** au ras d’un mur : la source se trouve toujours plus haut.' },
      },
    ],
  },
  local: {
    titre: 'Habiter un décor à Noisy-le-Grand : ce que l’architecte n’avait pas prévu pour les pigeons',
    paras: [
      'Une façade lisse n’offre rien à un oiseau. Une façade qui raconte une histoire lui offre tout. Colonnes creuses, frontons, encoches, **corniches en relief** : ces ornements créent de l’ombre, et l’ombre crée des abris. L’habitant y voit un théâtre antique ou une curiosité, selon son humeur. Le pigeon y voit un support d’une vingtaine de centimètres où personne ne passera l’éponge.',
      'La seconde particularité tient à la **dalle**. Dans un quartier construit sur plusieurs niveaux, le sol des piétons est aussi le toit de quelqu’un. Une salissure qui tombe sur la promenade commune touche des passants, un parking situé dessous et l’entrée d’un commerce. Avant même de parler d’oiseaux, il faut savoir qui gère quoi, et cette enquête prend parfois davantage de temps que la pose.',
      'À l’inverse, vers la **Marne** ou dans les zones pavillonnaires, tout se décide à une seule table. Le propriétaire lève les yeux, prend une photo, nous l’envoie. L’erreur la plus commune y est de sous-estimer un petit volume : un auvent, un faux grenier au-dessus du garage, une lucarne. Le grand immeuble impressionne, la maison se laisse surprendre, et c’est là qu’un nid peut passer inaperçu.',
      'Entre ces deux extrêmes, une règle simple fonctionne partout. Demandez-vous à quelle distance de l’oiseau vous vivez. S’il dort à un mètre de votre chambre, on agit **chez vous**. S’il dort trois étages plus haut, on agit chez un autre, avec son accord. Un filet posé au mauvais niveau protège une vue, pas un logement.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Noisy-le-Grand (93160) : passer de la façade entière au point précis',
    etapes: [
      { t: 'Vue large', x: 'Une image du bâtiment complet, prise de loin, avec votre étage entouré. Elle permet de compter les niveaux et de comprendre la répétition des formes. Un balcon ou un rebord particulier commence à **150 € TTC, fourniture et installation comprises** ; un ensemble de façades ou une toiture suit la voie du devis ([page des tarifs](/tarifs/pigeons)).' },
      { t: 'Vue moyenne', x: 'On cadre maintenant la zone salie : quelles niches, quelles loggias, quelle portion de corniche. Les **nids en activité** sont notés et exclus de la pose. Le moyen d’accès est étudié à cette étape, au devis, nacelle si besoin.' },
      { t: 'Vue rapprochée', x: 'Place au support : béton, pierre, métal ou tuile. Les dépôts sont mouillés, retirés, évacués, puis la surface est **désinfectée**. Le personnel porte masque filtrant, gants et combinaison, surtout dans un renfoncement où l’air circule mal.' },
      { t: 'Vue finale', x: 'La protection est mise en place et contrôlée depuis le point de la première photo. Même cadrage, autre résultat. Si un oiseau déjoue le dispositif dans les **douze mois**, nous revenons le régler au titre de la garantie de pose.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur face à une façade géante ? Mauvaise idée : cinq exemples à Noisy-le-Grand',
    cas: [
      { t: 'La colonne creuse', x: 'Imaginons un relief vertical, ouvert en haut, au milieu d’une façade. Des plumes volent au quatrième, le nid est au neuvième. Travailler au quatrième serait perdre son temps. On propose au gestionnaire de fermer l’ouverture supérieure, une fois la cavité vérifiée.' },
      { t: 'La loggia en arc de cercle', x: 'Cas d’étude : une ouverture courbe, un garde-corps plein, un angle à l’ombre. Le filet du commerce fait des poches. Sur mesure, il se compose de plusieurs pans tendus sur câble, et le bord supérieur suit exactement la voûte.' },
      { t: 'Le passage sur la dalle', x: 'Supposons une galerie couverte, avec des bancs et une poutre au-dessus. Des gens s’assoient, puis se lèvent vite. Un nettoyage à l’eau règle la semaine ; des pics sur la poutre règlent la saison. Le banc, entre-temps, peut simplement changer de place.' },
      { t: 'Le rebord de fenêtre au milieu de nulle part', x: 'Un petit appui à mi-hauteur, sans balcon voisin, atteint seulement depuis le logement. C’est l’exemple où la grande taille du bâtiment ne compte pas : une rangée de pics posée de l’intérieur peut convenir, si l’ouvrant le permet.' },
      { t: 'La maison près de la rivière', x: 'Dernière fiction : une toiture ancienne, une rive ouverte, un couple qui entre et sort. Le propriétaire entend gratter à l’aube. Contrôle du grenier, attente de l’envol si nécessaire, puis nettoyage et grillage. Pas de géométrie savante, seulement de l’ordre.' },
    ],
  },
  quiPaie: {
    titre: 'Dalle, façade monumentale, pavillon : qui finance le dépigeonnage à Noisy-le-Grand ?',
    paras: [
      '**La façade d’un grand ensemble** est une partie commune, décor compris. Une niche située à portée de votre main n’est pas à vous pour autant. Le syndic ou le bailleur commande les travaux, et la répartition suit les règles de l’immeuble. Joignez à votre courrier la photo large et la photo proche, avec l’étage indiqué.',
      '**L’espace sur dalle** peut dépendre d’une association de propriétaires, d’un bailleur, d’un centre commercial ou d’une collectivité. Le gardien ou le conseil syndical sait vers qui se tourner. Nous rédigeons le devis au nom de l’entité que vous nous indiquez, après qu’elle nous a donné son feu vert pour la visite.',
      '**L’intérieur de la loggia et le jardin** reviennent à celui qui les occupe, pour l’entretien courant : les terrasses et les gouttières accessibles font partie des réparations locatives. La fixation d’un filet dépend du bailleur. Cherchez votre situation dans [nuisibles et partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’habite les Espaces d’Abraxas et ma fenêtre est sale : que puis-je faire seul ?', a: 'Nettoyer votre appui à l’humide, photographier la façade au-dessus et prévenir le gestionnaire. Une protection sur l’appui peut se poser depuis le logement avec son accord. Les niches et corniches relèvent d’une commande collective.' },
    { q: 'Est-il possible de tendre un filet sur une façade courbe du Pavé-Neuf ?', a: 'Oui, en le découpant en panneaux et en prenant des mesures précises. Il faut un support sain pour les câbles, ainsi que l’accord du propriétaire. Une simple rangée de pics peut convenir si seul le bord est utilisé.' },
    { q: 'Combien coûte un dépigeonnage à Noisy-le-Grand ?', a: 'Le tarif d’appel est de **150 € TTC**, installation comprise, pour un seul balcon ou un seul rebord. Une façade, une dalle, une toiture : le traitement est chiffré par un devis gratuit, en fonction des longueurs et de l’accès. Détails dans [prix anti-pigeons](/tarifs/pigeons).' },
    { q: 'Faites-vous le dépigeonnage d’un seul appui de fenêtre dans une grande résidence ?', a: 'Oui. La taille de l’immeuble n’impose pas de tout commander. Nous protégeons votre point précis, et nous vous signalons si une source située plus haut risque de rendre l’effort incomplet.' },
    { q: 'Le pigeonnier du parc des Mares Dimanches augmente-t-il le nombre de pigeons chez moi ?', a: 'Nous n’avons aucune donnée qui permette de l’affirmer. Il dépend de son gestionnaire, à qui vous pouvez poser la question. Chez vous, ce sont l’abri, le calme et la nourriture disponibles qui font la différence.' },
    { q: 'Le dépigeonnage d’une toiture ou d’une façade haute est-il possible ?', a: 'Oui, notre équipe intervient sur les toits et les façades, toujours sur devis. L’accès s’étudie à ce moment-là, avec une nacelle si besoin. Nous ne donnons pas de réponse toute faite avant d’avoir vu le bâtiment et ses abords.' },
    { q: 'La dalle devant mon hall est glissante : qui appeler en premier ?', a: 'Le gestionnaire de la dalle, pour baliser et nettoyer. Transmettez-lui notre numéro s’il souhaite traiter l’origine. En attendant, contournez la zone et prévenez les personnes qui marchent difficilement.' },
    { q: 'Les fientes attaquent-elles le béton ?', a: 'La Ville de Paris décrit leur acidité et ses effets sur la pierre. Sur un béton, l’urgence est surtout d’éviter une croûte qui retient l’eau et les plumes. Un support dégradé doit être réparé avant de recevoir une attache.' },
    { q: 'Comment regarder un nid situé trois étages au-dessus ?', a: 'Avec le zoom du téléphone, ou en demandant une photo à l’occupant de l’étage voisin. Ne vous penchez pas. L’objectif est de savoir si un adulte couve et si des petits apparaissent, non de tout voir.' },
    { q: 'Je pars un mois : comment laisser ma loggia ?', a: 'Vide, propre, sans pot ni carton. Une loggia nue intéresse moins qu’une loggia meublée. Si des brindilles apparaissent déjà avant votre départ, appelez-nous : il sera plus simple de fermer maintenant qu’à votre retour.' },
    { q: 'Quand les jeunes quittent-ils le nid ?', a: 'La couvaison dure 16 à 19 jours, puis les jeunes bisets commencent à voler vers 35 à 37 jours. Observez encore un peu après le premier vol. Notre article sur [le nid de pigeon au balcon](/blog/nid-de-pigeon-balcon-enlever) détaille la marche à suivre.' },
    { q: 'Des pics en plastique du commerce feraient-ils l’affaire ?', a: 'Nous posons de l’inox, qui supporte mieux la pluie et le soleil. Surtout, le résultat dépend du relevé et de la préparation du support. Une rangée mal placée devient un porte-brindilles, quelle que soit sa matière.' },
    { q: 'Puis-je balayer la fiente tombée sur ma terrasse ?', a: 'Pas à sec. Humidifiez, attendez, ramassez, jetez dans un sac fermé, lavez-vous les mains. Pour un gros volume, l’équipement change : suivez [ce guide de nettoyage](/blog/fientes-de-pigeon-dangers-nettoyage) ou confiez-nous le travail.' },
    { q: 'Existe-t-il un répulsif à étaler sur la corniche ?', a: 'Nous n’en utilisons pas, qu’il s’agisse de gel, de glu ou de diffuseur d’odeur. Un produit collant s’encrasse et peut blesser un oiseau. Un traitement mécanique, fondé sur une barrière, reste lisible et vérifiable.' },
    { q: 'Les pigeons peuvent-ils être capturés puis relâchés plus loin ?', a: 'Ce n’est pas une prestation que nous proposons. Nous ne capturons pas, nous n’empoisonnons pas et nous ne stérilisons pas. Le dépigeonnage consiste à supprimer l’accès à l’appui ou au volume qui les intéresse.' },
    { q: 'Une personne fragile vit chez nous, l’ornithose doit-elle nous inquiéter ?', a: 'Une petite trace nettoyée à l’eau présente peu de risque. Un dépôt sec et épais demande de la distance, surtout pour une personne immunodéprimée. Fermez la fenêtre, ne remuez rien et demandez l’avis d’un médecin en cas de symptômes.' },
    { q: 'Des insectes marchent sur l’appui depuis le départ des oiseaux : est-ce lié ?', a: 'Un nid laissé vide peut en abriter plusieurs sortes. Prenez une photo nette avant de nettoyer. Si vous découvrez aussi des traces noires sur le matelas, lisez la page [punaises de lit à Noisy-le-Grand](/punaises-de-lit/noisy-le-grand).' },
    { q: 'A-t-on le droit de nourrir les pigeons sur la dalle ou en bord de Marne ?', a: 'Le règlement sanitaire départemental, article 120, interdit de jeter graines et nourriture susceptibles de les attirer. La règle ne s’arrête pas à la porte de l’immeuble. Un affichage clair aide à la faire connaître.' },
    { q: 'Quelles villes voisines desservez-vous ?', a: 'Bry-sur-Marne, Villiers-sur-Marne, Neuilly-Plaisance, Neuilly-sur-Marne, Gournay-sur-Marne, Champs-sur-Marne, Le Plessis-Trévise et Pontault-Combault. La page [service pigeons](/services/pigeons) couvre le reste de l’Île-de-France.' },
    { q: 'Comment préparer un message efficace ?', a: 'Trois images : de loin, à mi-distance, de près. Ajoutez le nom de la résidence, l’étage et le contact du gestionnaire si vous l’avez. Le **07 68 07 72 19** reçoit vos photos sur WhatsApp comme vos appels.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Noisy-le-Grand', 'ville nouvelle, Mont d’Est, Pavé-Neuf, parcs'),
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
      titre: 'Se débarrasser des pigeons à Noisy-le-Grand (93160) : garder le sens des proportions',
      points: [
        '**Grande façade** : trouver la forme qui se répète, puis les endroits occupés.',
        '**Façade courbe** : diviser le filet en plusieurs pans.',
        '**Dalle et galerie** : identifier le gestionnaire avant toute chose.',
        '**Pavillon** : contrôler auvents, lucarnes et petits greniers.',
        '**Adulte immobile dans une niche** : couvaison probable, on attend.',
        '**Couche sèche** : ni balai ni pieds, de l’eau et un masque.',
        '**Prix d’un balcon** : 150 € TTC au départ, posé et garanti un an ; le reste sur devis ([tous les prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'L’âge des logements provient de l’Insee, le nombre de couvées de Wikipédia et le poids des fientes de la Ville de Paris. Pour redescendre à l’échelle d’un simple balcon, lisez [ce chantier avec filet, étape par étape](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un creux de façade peut loger un martinet ou un moineau, et une hirondelle peut maçonner sous une dalle. Protégés, ils gardent leur nid et leur passage. Vérifiez votre oiseau avec [l’outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Dispositifs anti-pigeons à Noisy-le-Grand : choisir selon la forme, pas selon la taille',
      intro: 'Un très grand immeuble se protège avec les mêmes familles de matériel qu’une maison. Ce qui change, c’est la répétition et la façon d’y accéder.',
      items: [
        { t: 'Pour une niche ou une alvéole', x: 'Un petit filet tendu en façade du creux, ou un grillage si le volume n’a pas d’usage. L’ombre reste, le logement disparaît.' },
        { t: 'Pour une corniche saillante', x: 'Des pics en inox, en une ou plusieurs rangées selon la profondeur, jusqu’aux retours d’angle.' },
        { t: 'Pour une loggia', x: 'Un filet complet, tendu sur un câble de pourtour. On garde l’accès au garde-corps pour le nettoyage des vitres.' },
        { t: 'Pour une balustrade', x: 'Un fil au-dessus de la main courante si l’oiseau s’y perche ; un filet en retrait s’il circule derrière les balustres.' },
        { t: 'Pour une surface déjà souillée', x: 'Le traitement commence toujours par l’humidification, le ramassage et la désinfection. Aucune fixation ne se pose sur une croûte.' },
      ],
    },
    pourquoi: {
      titre: 'Une équipe pour le dépigeonnage des grands immeubles et des maisons de Noisy-le-Grand',
      items: [
        { t: 'Savoir compter', x: 'Nous distinguons les niches existantes des niches occupées. La différence évite de payer pour des endroits que l’oiseau ignore.' },
        { t: 'Savoir s’arrêter', x: 'Un appui isolé mérite une petite commande. Nous ne transformons pas votre fenêtre en chantier de façade.' },
        { t: 'Savoir monter', x: 'Toitures, façades, balcons et cours entrent dans nos interventions. Le devis indique l’accès envisagé.' },
        { t: 'Savoir attendre', x: 'Une couvée visible suspend la fermeture du volume. Les autres points peuvent avancer si les oiseaux ne sont pas dérangés.' },
        { t: 'Savoir expliquer', x: 'Face à une assemblée ou à un gestionnaire, trois images et des mots simples parlent mieux qu’un jargon de poseur.' },
        { t: 'Savoir revenir', x: 'La garantie d’un an couvre l’ajustement de la pose. Un contournement signalé reçoit une réponse, pas un haussement d’épaules.' },
      ],
    },
    attente: {
      titre: 'Avant la pose à Noisy-le-Grand : agir à votre niveau, dans tous les sens du terme',
      faire: [
        'Compter les **étages** entre votre fenêtre et la source.',
        'Demander à la loge le **contact du gestionnaire**.',
        'Vider la **loggia** de ce qui fait paroi ou cachette.',
        'Laver l’**appui** à l’eau dès qu’une trace apparaît.',
        'Écrire la **date** des premières brindilles et des premiers œufs.',
      ],
      eviter: [
        'Enjamber un **garde-corps** pour atteindre une niche.',
        'Lancer un **objet** depuis un étage pour faire fuir l’oiseau.',
        'Fixer un filet de **jardin** sur une loggia en hauteur.',
        'Pousser les dépôts secs vers la **dalle** ou chez le voisin.',
        'Croire qu’une **nichée** partira plus vite si on la dérange.',
      ],
      note: 'Dans un immeuble, un bruit voyage par les gaines et les faux plafonds. Pour savoir qui marche au-dessus de vous, appuyez-vous sur [notre guide d’écoute](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'À Noisy-le-Grand, un petit appui dans un immense bâtiment peut rester un petit dépigeonnage. Le prix grimpe avec le nombre de points à équiper et avec l’accès, non avec la renommée de la façade.',
    garantie: {
      titre: 'Garantie de pose d’un an : refaire la même photo, au même endroit',
      paras: [
        'Voici une méthode qui ne demande aucune compétence. Gardez l’image de la façade une fois la protection en place. Tous les deux ou trois mois, reprenez-la du même point, à la même heure. Une nouvelle coulée, un câble qui dessine une courbe, un oiseau posé toujours au même angle : la comparaison le fera ressortir mieux que la mémoire.',
        'Envoyez-nous les deux clichés si quelque chose a changé. Pendant **un an**, un contournement de la partie équipée entraîne un retour de l’équipe pour ajustement. Les niches non traitées, elles, restent libres d’accès. Si l’une d’elles prend le relais, elle fera l’objet d’un complément, chiffré séparément.',
      ],
    },
    pros: {
      titre: 'Bureaux, galeries, bailleurs, hôtels de Noisy-le-Grand : ordonner un grand chantier',
      intro: 'Un quartier d’affaires, un pôle commercial et des résidences imposantes se côtoient au Mont d’Est. Dans ces lieux, réussir un dépigeonnage revient d’abord à fixer des priorités.',
      items: [
        { t: 'Bailleurs et syndics de grands ensembles', x: 'On classe les points par gravité : passages, logements habités, décors hauts. Le budget peut suivre cet ordre. La page [syndics et copropriétés](/professionnels/coproprietes) complète ces conseils.' },
        { t: 'Immeubles de bureaux', x: 'Terrasses techniques, bandeaux vitrés, auvent d’accueil : nous convenons des créneaux avec le responsable du site et des zones à fermer au passage.' },
        { t: 'Commerces en galerie ou sur dalle', x: 'La poutre appartient au centre, l’enseigne au commerçant. Deux interlocuteurs, donc deux accords à obtenir avant de poser.' },
        { t: 'Hôtels et restaurants du bord de Marne', x: 'Terrasse, stores, abri du personnel : un repas en plein air attire vite. Nous protégeons les hauteurs et vous gardez les tables nettes. D’autres métiers dans [la rubrique pro](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Empêcher le retour des pigeons à Noisy-le-Grand : cinq gestes à la bonne échelle',
      items: [
        { t: 'À l’échelle de l’appui', x: 'Un coup d’éponge dès la première trace. Une surface marquée se dégrade vite et retient les brindilles.' },
        { t: 'À l’échelle de la loggia', x: 'Pas de meuble contre la paroi du fond. L’espace entre un placard et le mur forme une boîte idéale pour nicher.' },
        { t: 'À l’échelle du palier', x: 'Un mot échangé avec les voisins du dessus et du dessous donne une vision sur trois niveaux au lieu d’un.' },
        { t: 'À l’échelle de l’immeuble', x: 'Faites ajouter la vérification des niches et des grilles à la tournée annuelle du bâtiment. Un point sur l’ordre du jour suffit.' },
        { t: 'À l’échelle du quartier', x: 'Moins de nourriture au sol, moins de visiteurs. Les restes servent aussi les rongeurs, comme l’explique [ce guide sur le nourrissage](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Noisy-le-Grand (93160) : les signes qui changent la priorité',
      paras: [
        'Des plaques de fientes qui se détachent au-dessus d’une entrée, une bouche d’aération obstruée, un oiseau coincé dans un filet abîmé, une terrasse de restaurant inutilisable à l’approche du service : l’**urgence** se mesure au danger pour les personnes, pas au nombre de pigeons. Éloignez les passants, puis prévenez le gestionnaire.',
        'Joignez-nous au **07 68 07 72 19**, y compris le soir et les jours fériés, sans surcoût. Nous vous aidons à trier ce qui doit être isolé, nettoyé ou simplement surveillé. Un pigeon mal en point a besoin d’un centre de soins de la faune, que nous vous conseillons d’appeler avant tout déplacement.',
      ],
    },
    mairieNote: 'La **mairie de Noisy-le-Grand** n’a pas la main sur les façades privées. Pour un grand immeuble, voyez le **bailleur** ou le **syndic** ; pour une dalle, son **gestionnaire** ; pour un parc et son pigeonnier, renseignez-vous auprès de la ville.',
  },
}

export default fiche
