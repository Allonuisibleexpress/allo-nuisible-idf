// Dépigeonnage à Paris 8e (26/12/2026). Angle : bureaux, hôtels et enseignes, la façade comme vitrine.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-8.txt et punaises-plus/insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75108', 'Paris 8e Arrondissement')
const WIKI8 = wiki('8e arrondissement de Paris', 'emplois en 2023, quartiers, hôtels, gare Saint-Lazare')
const INSEE = { label: 'Insee, dossier complet, Paris 8e Arrondissement (75108) : hôtels et chambres', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75108' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Un client lève les yeux vers l’enseigne et voit surtout la traînée blanche. Dans le 8e, la façade parle avant l’accueil : elle doit rester nette. Nous retirons les fientes, équipons bandeaux, balcons et marquises, et nous réglons le chantier sur vos heures creuses, sans faire de mal aux pigeons.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 8e (75008) : rendre sa netteté à une façade qui reçoit',
    paras: [
      'Le 8e travaille plus qu’il ne dort. On y comptait **176 116 emplois en 2023** pour 35 317 habitants : la personne qui remarque les fientes est ici, selon toute logique, un agent d’accueil, un responsable de site ou un directeur d’hôtel. Le balcon privé existe, bien sûr, et nous le traitons. Mais une demande professionnelle tient ici en une phrase : « Nous recevons du monde, il faut que ce soit propre. »',
      'Une **société de dépigeonnage** qui intervient sur une adresse de prestige doit réussir deux choses à la fois. Empêcher l’oiseau de se poser, évidemment. Et faire en sorte que personne ne remarque comment. Un filet qui bâille au-dessus d’une porte cochère remplace une laideur par une autre. Nous discutons donc de la teinte, de l’alignement et du point de vue du passant avant de parler de fixation.',
      'Nos équipes viennent de **Saint-Maurice** et travaillent aussi le soir, le samedi et le dimanche, au tarif de la semaine. Dans un même immeuble, d’autres visites peuvent s’imposer : une literie suspecte relève de la page [punaises de lit à Paris 8e](/punaises-de-lit/paris-8), une cuisine d’établissement de celle sur les [cafards à Paris 8e](/cafards/paris-8).',
    ],
  },
  chiffres: [
    { valeur: 'Près de 5', texte: 'emplois par résident dans le 8e, en 2023. Les façades y sont d’abord vues par des visiteurs, des clients et des salariés.', source: WIKI8 },
    { valeur: '155 hôtels', texte: 'et 9 281 chambres recensés dans l’arrondissement. Chaque appui de fenêtre d’une chambre est une carte de visite, propre ou non.', source: INSEE },
    { valeur: 'Jusqu’à 12 kg', texte: 'de fientes produites en un an par un seul pigeon. Quelques habitués suffisent à ternir une marquise fraîchement lavée.', source: PARIS_PIGEONS },
    { valeur: '2 œufs', texte: 'par ponte, en général, chez le biset. Leur présence suspend le chantier : la loi passe avant l’inauguration.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Façades du 8e et pigeons : cinq adresses, cinq exigences d’image',
    intro: 'Une boutique, un siège social et un hôtel particulier n’ont ni la même hauteur ni le même public. Voici la contrainte qui domine dans chaque secteur.',
    zones: [
      {
        nom: 'L’avenue des Champs-Élysées et ses vitrines',
        texte: 'Boutiques, restaurants, hôtels et bureaux se superposent le long de l’**avenue**. L’enseigne éclairée est le point sensible : son caisson forme une tablette, et la chaleur de l’éclairage peut la rendre accueillante. Les fientes tombent alors devant l’entrée, au seul endroit où tout le monde passe. Nous examinons le dessus du caisson, les câbles et la corniche, puis nous intervenons à l’heure la plus calme.',
        photo: photoVille('paris-8', 'avenue-des-champs-elysees.jpg', 'Les arbres illuminés en rouge de l’avenue des Champs-Élysées, de nuit, et leur reflet dans une flaque', 'L’**avenue des Champs-Élysées** la nuit : une enseigne éclairée attire l’œil, et les traces de fientes avec elle.', 'Pierre Blaché', 'CC0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Champs-Elys%C3%A9es,_Paris_12_December_2020.jpg'),
      },
      {
        nom: 'Le Faubourg-du-Roule et ses grands hôtels particuliers',
        texte: 'Rotonde, balustrades, lucarnes et longues corniches : une demeure comme celle du **musée Jacquemart-André** montre l’architecture à laquelle on se mesure ici. La symétrie y règne, et une rangée de pics posée de travers se verrait davantage que l’oiseau. Pour une façade de ce type, nous proposons un repérage ligne par ligne, avec un matériel fin, soumis au gestionnaire avant toute pose.',
        photo: photoVille('paris-8', 'jacquemart-andre.jpg', 'La façade de pierre à rotonde du musée Jacquemart-André, ses balustrades et ses toits d’ardoise', 'Le **musée Jacquemart-André** : balustrades et corniches continues, le genre de décor qui exige une pose rectiligne.', 'Thomon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_Mus%C3%A9e_Jacquemart-Andr%C3%A9.jpg'),
      },
      {
        nom: 'Le parc Monceau et les immeubles qui l’entourent',
        texte: 'Avec ses 8,25 hectares, le **parc Monceau** apporte au quartier ses grands arbres et, avec eux, la possibilité d’un ramier dans une jardinière. Pour une étude, un cabinet ou un appartement de réception donnant sur le feuillage, la terrasse plantée devient alors le vrai sujet. On vérifie l’espèce au blanc du cou, puis l’on ferme le balcon par un filet dont la couleur se perd dans la verdure.',
        photo: photoVille('paris-8', 'parc-monceau.jpg', 'Une allée du parc Monceau bordée de grands arbres et de pelouses', 'Une allée du **parc Monceau** : quand les arbres touchent la vue, le ramier entre dans la liste des suspects.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Sud_Ouest_Parc_Monceau_-_Paris_VIII_(FR75)_-_2021-09-14_-_1.jpg'),
      },
      {
        nom: 'La Madeleine et le boulevard Malesherbes',
        texte: 'Traiteurs, épiceries fines et plateaux de bureaux cohabitent autour de la **Madeleine**. Sur le boulevard, les immeubles alignent balcons, consoles et portes monumentales. La plainte peut venir du rez-de-chaussée alors que le perchoir se trouve au troisième, chez une entreprise qui ignore tout du problème. Notre premier travail consiste à relier la tache à son origine, donc à mettre les bons interlocuteurs autour de la même photo.',
        photo: photoVille('paris-8', 'mairie-8e.jpg', 'La façade de pierre de l’hôtel Cail, mairie du 8e arrondissement, derrière les arbres du boulevard Malesherbes', 'Boulevard Malesherbes, la **mairie du 8e** : pierre sculptée, balcons et arbres sur la même ligne de regard.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Cail,_mairie_du_8e_arrondissement_de_Paris,_56_boulevard_Malesherbes.jpg'),
      },
      {
        nom: 'La gare Saint-Lazare et le quartier de l’Europe',
        texte: 'Des voyageurs pressés, un sandwich mangé debout, des miettes : autour de la **gare Saint-Lazare**, un oiseau peut se nourrir sans effort. Les commerces de restauration rapide et les hôtels voisins ont intérêt à protéger leurs auvents, car le sol sali devient glissant sous des milliers de semelles. Derrière la gare, les immeubles de l’Europe reposent une question plus classique, celle des cours et des appuis sur rue.',
        photo: photoVille('paris-8', 'gare-saint-lazare.jpg', 'La façade de la gare Saint-Lazare, son horloge, ses baies cintrées et son parvis', 'La **gare Saint-Lazare** et son parvis : là où l’on mange en marchant, les auvents voisins se surveillent.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Paris-Saint-Lazare_001.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre images pour décrire le problème à votre direction ou à votre gestionnaire',
    intro: 'Un message précis fait gagner une semaine d’échanges. Dites quel oiseau, quel nid, quel dépôt, et joignez la vue correspondante.',
    items: [
      {
        nom: 'Biset : l’occupant de l’enseigne et de la corniche',
        texte: 'Plumage gris, **reflets métalliques au cou**, démarche sans crainte entre les passants. Il aime les supports durs et horizontaux, comme son cousin sauvage des falaises. Dans un immeuble de bureaux, cherchez-le au-dessus des entrées, sur les climatiseurs et sur les têtes de colonne. Une série de points de pose alignés à la même hauteur désigne la corniche à équiper en premier.',
        photo: { ...PH_BISET, legende: '**Pigeons bisets** : les voir au sol devant une entrée invite à regarder ce qui la surplombe.' },
      },
      {
        nom: 'Ramier : le visiteur des terrasses de direction',
        texte: 'Nettement plus corpulent, il porte **deux taches blanches au cou** et une teinte rosée sur la poitrine. Une terrasse d’entreprise paysagée, avec ses grands bacs, peut lui servir de sous-bois. S’il y niche, l’événement prévu sur place doit composer avec lui : on neutralise l’angle concerné et l’on reçoit de l’autre côté, le temps que les jeunes s’envolent.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier et sa nichée** : une terrasse plantée peut lui convenir autant qu’un arbre.' },
      },
      {
        nom: 'Nid : le point qui décide du planning',
        texte: 'Il peut tenir derrière une lettre d’enseigne ou dans un bac de l’accueil. Vide et abandonné, il part avec le nettoyage. **Occupé, il gèle la zone** : le code de l’environnement interdit d’abîmer volontairement œufs et nids. Prévenez le prestataire de vitrerie et l’afficheur, pour qu’aucun d’eux ne l’enlève en croyant bien faire.',
        photo: { ...PH_NID, legende: 'Un **nid garni** : l’information à transmettre à tous les prestataires de l’immeuble.' },
      },
      {
        nom: 'Fientes : l’argument de sécurité',
        texte: 'Sur un perron de pierre polie, elles glissent. Sur une prise d’air, elles inquiètent, et à juste titre : une **poussière sèche** inhalée peut transmettre l’ornithose. Signalez tout dépôt proche d’une gaine de ventilation, d’une cuisine ou d’une fenêtre de travail. L’agent d’entretien ne doit pas s’en occuper à sec, même en vitesse avant une visite.',
        photo: { ...PH_FIENTES, legende: 'Un **tas ancien** : ce n’est plus une question d’image, c’est une question de santé au travail.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une façade du 8e se salit alors que personne n’y habite',
    paras: [
      'Le soir, un plateau de bureaux se vide. Le vendredi, un immeuble de bureaux entier peut se taire jusqu’au lundi. Ces plages de silence comptent pour un oiseau qui choisit un dortoir : la rue a beau être passante, **la façade, elle, est au repos**. Voilà comment une adresse très animée en bas devient très calme au quatrième étage.',
      'Le second facteur est le relief. Marquise, enseigne drapeau, projecteur, caméra, store motorisé : chaque équipement ajouté au fil des ans crée une petite plateforme que l’architecte n’avait pas dessinée. Faire l’**inventaire de ces ajouts** est instructif : la dernière enseigne posée, le dernier climatiseur accroché ont pu ouvrir la place. Prévoir la protection en même temps que l’installation évite de faire revenir une nacelle.',
      'Troisième facteur, le partage des responsabilités. Une entreprise loue deux étages, la boutique tient le rez-de-chaussée, le propriétaire confie l’ensemble à un gestionnaire, un prestataire lave les vitres. Chacun voit la saleté, chacun pense que l’autre a prévenu. Désigner **une seule personne** qui centralise photos et devis fait avancer le dossier plus vite que cinq courriels indignés.',
      'Reste le regard. Un immeuble de réception ne peut pas attendre l’assemblée de l’an prochain pour nettoyer son perron. Il est possible de découper le travail : l’entrée d’abord, parce que des visiteurs y passent, puis la corniche, dont l’accès demande une étude. Ce phasage a une limite. Si l’on nettoie en bas sans rien fermer en haut, la tache reviendra **au même endroit**.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage d’une façade à Paris 8e (75008) : un chantier qui se fait oublier',
    etapes: [
      { t: 'Cadrer la demande', x: 'Adresse, étage, nature du support, horaires d’ouverture, interlocuteur : nous partons de là et de vos photos. Un **rebord ou un balcon** coûte **à partir de 150 € TTC**, pose comprise. Marquise, corniche, cour ou toiture se chiffrent sur devis gratuit, accès étudié et nacelle si besoin ([tarifs des pigeons](/tarifs/pigeons)).' },
      { t: 'Neutraliser et laver', x: 'Le périmètre au sol est fermé au passage. Les fientes sont mouillées, retirées et mises en sac, puis la surface est **désinfectée**. Masques, gants et combinaisons sont portés du début à la fin. Une prise d’air proche est signalée au responsable technique avant de commencer.' },
      { t: 'Équiper sans défigurer', x: 'Chaque ligne reçoit la protection la plus fine qui convienne : **fil tendu**, pics en inox, filet teinté, grillage. Nous alignons sur les joints ou les moulures existantes, et nous évitons les parties vitrées et les câbles de l’enseigne.' },
      { t: 'Juger depuis le trottoir', x: 'La réception se fait là où se tient votre client, face à l’entrée. Si un élément attire l’œil, il est repris. La pose est couverte par une **garantie d’un an** : un pigeon qui déjoue le dispositif nous fait revenir pour l’ajuster.' },
    ],
  },
  cas: {
    titre: 'Bureaux, hôtels, boutiques du 8e : cinq scénarios où l’exterminateur n’a rien à faire',
    cas: [
      { t: 'L’enseigne lavée chaque semaine', x: 'Imaginons une boutique dont le store est rincé tous les lundis et taché tous les mercredis. Le budget de nettoyage file sans rien résoudre. Nous cherchons l’appui, en l’occurrence le dessus du caisson lumineux, nous l’équipons de pics étroits, et le lavage redevient une opération occasionnelle.' },
      { t: 'La chambre avec vue sur un nid', x: 'Situation type dans un hôtel : le client du cinquième trouve la scène charmante, celui du quatrième reçoit les fientes. L’appui est occupé par une couvée. Nous protégeons le rebord inférieur, l’hôtel évite de louer la chambre du dessous si c’est possible, et la fermeture attend l’envol.' },
      { t: 'La terrasse du dernier étage', x: 'Un cabinet veut y organiser une réception. Bacs volumineux, mobilier bas, éclairage encastré : un décor idéal pour les invités comme pour un ramier. Dans cet exemple, aucun nid n’est trouvé. Le lieu est lavé, puis un filet discret ferme la partie couverte, celle où l’oiseau pouvait s’abriter.' },
      { t: 'La gaine technique tapissée de plumes', x: 'Un responsable maintenance découvre des fientes sous une grille d’aération descellée. Hypothèse prudente : on coupe l’installation si c’est faisable, on interdit l’accès, on appelle. L’ouverture est inspectée, nettoyée à l’humide, puis refermée par un grillage qui n’étouffe pas le débit d’air.' },
      { t: 'L’immeuble aux trois locataires', x: 'Une corniche commune, trois entreprises, trois avis. Ce cas fictif se débloque avec une vue d’ensemble annotée : ici le perchoir, là les dégâts. Le gestionnaire reçoit un devis unique pour la ligne entière, et non trois demi-solutions qui laisseraient des trous entre elles.' },
    ],
  },
  quiPaie: {
    titre: 'Bail commercial, copropriété, logement : qui finance le dépigeonnage dans le 8e ?',
    paras: [
      '**Pour un local professionnel, ouvrez le bail.** La répartition entre bailleur et preneur y est écrite, notamment pour l’entretien de la devanture et des équipements que vous avez ajoutés. Une enseigne vous appartient, la corniche qui la surmonte probablement pas. En cas de doute, nous séparons les postes sur le devis, afin que chaque partie sache ce qu’elle signe.',
      '**Pour une façade en copropriété, le syndic décide avec l’assemblée.** Un argument concret aide : la Ville de Paris rappelle que l’acidité des fientes attaque la pierre et que les débris bouchent les écoulements. Présenter le dépigeonnage comme un entretien du bâti, plutôt que comme un caprice esthétique, rassemble plus facilement les copropriétaires hésitants.',
      '**Pour un appartement loué**, le nettoyage courant de la terrasse incombe à l’occupant, d’après la liste des réparations locatives de Service-public.fr. L’équipement fixe se négocie avec le bailleur. Enfin, si un salarié ou un passant nourrit les oiseaux devant chez vous, rappelez-lui l’article 120 du règlement sanitaire : c’est interdit. Notre article sur [la répartition des frais de nuisibles](/blog/nuisibles-location-copropriete-qui-paie) complète ces repères.',
    ],
  },
  faq: [
    { q: 'Pouvez-vous traiter une façade de bureaux du 8e en dehors des heures de travail ?', a: 'Oui, le soir ou le week-end, sans supplément. Il faut prévoir l’accès : badge, gardien, alarme, ascenseur de service. Donnez-nous ces informations avec les photos, elles comptent autant que la longueur de la corniche.' },
    { q: 'Notre enseigne sur les Champs-Élysées est tachée : faut-il la déposer ?', a: 'Pas forcément. Si le dessus du caisson est accessible, il se nettoie et s’équipe en place. Nous vérifions que la protection ne masque pas l’éclairage et ne perce pas une partie électrique. En cas de doute, votre enseigniste est consulté.' },
    { q: 'Combien demander au budget pour un dépigeonnage à Paris 8e ?', a: 'Un rebord ou un balcon commence à **150 € TTC**, pose comprise. Pour une façade, une marquise ou une toiture, demandez un devis : il est gratuit et peut être divisé en phases. Les repères sont sur la page [prix du dépigeonnage](/tarifs/pigeons).' },
    { q: 'Un hôtel peut-il rester ouvert pendant l’intervention ?', a: 'Oui, en avançant par zones. Une chambre ou deux sont bloquées, l’entrée est protégée ou traitée à une heure calme. Le nettoyage à l’humide évite de disperser la poussière vers les couloirs et les fenêtres voisines, que l’on garde fermées.' },
    { q: 'Les pics sont-ils compatibles avec une adresse de luxe ?', a: 'Leur base transparente ou métallique se remarque peu quand la ligne est droite et la hauteur suffisante. Sur un balcon très regardé, un fil tendu est encore plus léger. Nous vous indiquons ce qui se verra, et d’où, avant que vous ne signiez.' },
    { q: 'Que faire si un pigeon entre dans le hall ?', a: 'Éloignez les personnes, éteignez l’éclairage intérieur et ouvrez la porte la plus lumineuse. Ne le poursuivez pas avec un balai. Une fois l’oiseau sorti, essuyez les traces au chiffon mouillé et cherchez ce qui l’a attiré, nourriture ou sas resté ouvert.' },
    { q: 'Notre agent d’entretien refuse de nettoyer les fientes, a-t-il raison ?', a: 'Sur un dépôt sec et épais, sa réserve est justifiée. L’INRS recommande d’humidifier, de limiter les jets à haute pression et de protéger la respiration. Une petite salissure fraîche peut être retirée avec des gants, à condition de ne jamais la gratter à sec.' },
    { q: 'Un nid se trouve derrière une lettre de notre enseigne : peut-on le retirer avant une inauguration ?', a: 'S’il est vide et abandonné, oui. S’il contient des œufs ou des petits, non, quelle que soit la date de la fête. Nous pouvons protéger le sol en dessous et prévoir la fin du chantier ensuite. Voir [nid de pigeon : les règles](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Qui prévenir quand la corniche appartient à la copropriété ?', a: 'Le syndic, par écrit, avec une photo prise de la rue et une autre depuis une fenêtre. Une entreprise locataire passe d’abord par son bailleur. Nous fournissons un devis qui situe précisément la partie concernée.' },
    { q: 'Notre immeuble a un responsable technique : peut-il piloter le dépigeonnage ?', a: 'Oui. Il peut nous transmettre les plans d’accès, les consignes et les photos, puis valider les étapes avec nous. Les autres situations d’entreprise sont présentées sur notre page [professionnels](/professionnels).' },
    { q: 'Le bruit d’une rue animée ne fait-il pas fuir les pigeons ?', a: 'Un pigeon des villes vit au milieu des moteurs et des passants, il s’y habitue. Ce qui le gêne, c’est de ne plus pouvoir poser ses pattes. Une avenue bruyante peut donc avoir des corniches très occupées, surtout si les étages sont vides le soir.' },
    { q: 'Nos bureaux donnent sur le parc Monceau : faut-il une protection différente ?', a: 'Si un ramier s’intéresse à vos plantes, le filet est préférable aux pics. Si seuls des bisets se posent sur l’appui, un fil ou une rangée étroite conviendra. Une photo de l’oiseau oriente le devis dès le premier échange.' },
    { q: 'Peut-on prévoir un traitement avant qu’il y ait des pigeons ?', a: 'C’est le meilleur moment, et le plus propre. Lors d’un ravalement ou de la pose d’une enseigne, l’accès est déjà en place. Prévenez-nous avant le démontage du chantier, afin d’équiper les lignes horizontales pendant qu’elles sont à portée de main.' },
    { q: 'Je possède un appartement à deux pas de la Madeleine : intervenez-vous pour un seul balcon ?', a: 'Bien sûr. Un particulier reçoit le même soin qu’un siège social, avec un traitement à sa mesure. Un balcon se traite depuis le logement, et le tarif de départ s’applique s’il ne présente pas de difficulté d’accès. Le syndic n’est consulté que si l’aspect de la façade change.' },
    { q: 'Le filet résiste-t-il au vent sur un étage élevé ?', a: 'Sa tenue dépend de la tension et du nombre d’attaches, adaptés à l’ouverture. Une maille bien tirée laisse passer l’air au lieu de faire voile. Après une tempête, demandez à quelqu’un de vérifier les angles et envoyez-nous une image au moindre doute.' },
    { q: 'Les fientes sur une prise d’air sont-elles inquiétantes ?', a: 'Elles méritent une réaction rapide, car une poussière contaminée peut être respirée et provoquer une ornithose. Arrêtez la ventilation si votre technicien le permet, interdisez le balayage et demandez un nettoyage à l’humide. Plus de détails dans notre [guide sur les fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Vos méthodes blessent-elles les animaux ?', a: 'Non. Nous posons des obstacles physiques, vérifiés pour qu’un oiseau ne puisse pas s’y prendre. Pas de glu, pas d’appât. Un câble électrifié à basse tension peut aussi être étudié, sur devis, quand la façade demande de la discrétion. Pour l’image d’une maison qui reçoit, ce point peut aussi compter auprès des clients.' },
    { q: 'Que faire des restes de nos cocktails en terrasse ?', a: 'Les rentrer sans attendre le lendemain matin. Un plateau oublié est repéré dès l’aube, et l’oiseau revient vérifier les jours suivants. Fermez aussi les corbeilles : elles intéressent également les rongeurs, comme l’explique [cet article sur le nourrissage](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    { q: 'Couvrez-vous les arrondissements autour du 8e ?', a: 'Oui : à l’est, [Paris 9e](/depigeonnage/paris-9) et [Paris 1er](/depigeonnage/paris-1) ; au nord, [Paris 17e](/depigeonnage/paris-17) ; à l’ouest, [Paris 16e](/depigeonnage/paris-16) ; sur l’autre rive, [Paris 7e](/depigeonnage/paris-7). Un groupe présent dans plusieurs communes trouvera l’ensemble sur la page [pigeons](/services/pigeons).' },
    { q: 'Quelles informations joindre à une demande de devis, même en urgence ?', a: 'Une vue de la façade, un gros plan, vos créneaux et le nom de la personne qui valide. Adressez-les au **07 68 07 72 19**, par WhatsApp, ou appelez pour en parler. Le devis ne coûte rien, que vous soyez une boutique ou un siège.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI8,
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
      titre: 'Se débarrasser des pigeons à Paris 8e (75008) : la note pour un décideur pressé',
      points: [
        '**Problème** : un appui horizontal, calme le soir, au-dessus d’un lieu de passage.',
        '**Conséquences** : image abîmée, sol glissant, pierre attaquée.',
        '**Réponse** : laver à l’humide, puis condamner l’appui sur toute sa longueur.',
        '**Matériel** : fil et pics pour les lignes, filet pour les terrasses et les loggias.',
        '**Blocage possible** : un nid occupé, protégé par la loi jusqu’à l’envol.',
        '**Validation** : bailleur, gestionnaire ou syndic, selon la partie touchée.',
        '**Budget** : dès 150 € TTC le rebord ou le balcon, le reste sur devis, garantie un an ([tarifs](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Emplois, hôtels, poids de fientes : nos chiffres renvoient tous à un organisme public ou à une encyclopédie, listés en fin de page. Pour montrer à votre équipe un avant et un après, partagez [ce dépigeonnage de balcon en photos](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Avant de commander, faites vérifier l’espèce. Un moineau dans une rosace ou un martinet sous une corniche bénéficient d’une protection légale, et le projet doit alors les contourner. Notre [aide pour reconnaître un nuisible](/identifier-nuisible) peut servir de premier filtre.',
    methodes: {
      titre: 'Traitement anti-pigeons d’une façade de prestige : du plus discret au plus complet',
      intro: 'La bonne protection est celle que vos visiteurs ne commentent jamais. Nous partons du matériel le plus léger et n’ajoutons que le nécessaire.',
      items: [
        { t: 'Le fil d’inox', x: 'Première option sur une main courante, une balustrade ou un bandeau très exposé au regard. Il rompt l’équilibre de l’oiseau au moment où il se pose. À éviter si un couple cherche déjà à nicher au même endroit.' },
        { t: 'Les pics en ligne', x: 'Deuxième niveau, pour un dessus d’enseigne, un linteau ou un projecteur. L’essentiel est la continuité : la bande va d’un bord à l’autre, sans créer de palier entre deux éléments.' },
        { t: 'Le filet teinté', x: 'Pour une loggia, une terrasse couverte ou une cour de service. Choisi clair devant la pierre, sombre devant un vide, il s’efface à distance. Il se démonte par partie si un entretien l’exige.' },
        { t: 'La grille sur ouverture technique', x: 'Gaine, soupente ou lucarne : le grillage empêche l’entrée et respecte le passage de l’air. Le service technique valide le modèle avant la pose.' },
        { t: 'Le nettoyage planifié', x: 'Une façade équipée se resalit moins, sans devenir intouchable. Nous pouvons traiter un dépôt isolé, avec désinfection, avant un événement ou une prise de vue.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qu’un établissement du 8e gagne à nous confier ses pigeons',
      items: [
        { t: 'Une façade lue avec vos yeux', x: 'Nous nous plaçons devant l’entrée, comme un client, avant de monter à l’étage.' },
        { t: 'Un calendrier compatible', x: 'Horaires d’ouverture, livraisons, réunions : le chantier s’insère entre eux, week-end compris.' },
        { t: 'Des postes séparés sur le devis', x: 'Enseigne d’un côté, partie commune de l’autre. Chacun paie ce qui lui revient.' },
        { t: 'Une parole claire sur la loi', x: 'Si une nichée impose d’attendre, vous l’apprenez avant de bloquer une date.' },
        { t: 'Aucune cruauté', x: 'Des barrières et rien d’autre. Vous pouvez l’écrire à un client qui s’en inquiète.' },
        { t: 'Une pose suivie', x: 'Elle est garantie un an, avec un ajustement si un oiseau trouve une faille.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue dans le 8e : limiter les dégâts sans faire de faux pas',
      faire: [
        'Écarter la **file d’attente** ou le portier de la zone de chute.',
        'Poser un **tapis absorbant** ou un balisage si le sol glisse.',
        'Désigner **un seul contact** pour l’ensemble de l’immeuble.',
        'Rassembler **plans d’accès** et consignes de sécurité.',
        'Rentrer les **corbeilles** de la terrasse à la fermeture.',
      ],
      eviter: [
        'Envoyer un salarié sur une **marquise vitrée**.',
        'Passer la **haute pression** au-dessus d’une prise d’air.',
        'Faire ôter un nid par le **laveur de vitres**.',
        'Accrocher des **rubans brillants** à une façade qui reçoit.',
        'Se contenter de **pics en plastique** posés à la va-vite.',
      ],
      note: 'Des bruits au-dessus d’une salle de réunion, sans fiente dehors ? L’origine est peut-être ailleurs : lisez [bruits dans un faux plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Pour un professionnel du 8e, trois lignes composent un devis de dépigeonnage : le nettoyage, le matériel, l’accès. Un simple rebord atteignable depuis une fenêtre reste au premier prix.',
    garantie: {
      titre: 'Un an de garantie sur la pose : ce que votre équipe doit regarder',
      paras: [
        'Demandez à la personne qui ouvre le matin de jeter un œil au sol, devant l’entrée. Une tache isolée n’a rien d’alarmant. Trois jours de suite au même endroit, c’est qu’un appui a été **oublié ou déplacé**. Signalez-le avec une photo, et nous venons reprendre la ligne concernée.',
        'Pensez aussi aux autres métiers. Un changement de visuel, le remplacement d’un projecteur ou un lavage de vitres peut coucher une bande de pics. Mentionnez l’existence de la protection dans vos **consignes aux prestataires**, afin qu’ils la remettent en place ou vous préviennent.',
      ],
    },
    pros: {
      titre: 'Hôtels, sièges, boutiques et restaurants du 8e : votre façade, vos priorités',
      intro: 'Nous classons les demandes par ce qu’elles mettent en jeu : l’accueil, la sécurité, l’hygiène ou l’entretien du bâti.',
      items: [
        { t: 'Hôtellerie', x: 'Marquise, balcons de suites, courette de service : ce que voit le client passe en tête, ce qu’il entend et respire suit de près. Les chambres concernées sont rendues l’une après l’autre.' },
        { t: 'Sièges et immeubles de bureaux', x: 'Corniches, terrasses, prises d’air, entrées secondaires. Un repérage global évite de traiter l’entrée principale et de laisser l’accès livraison aux oiseaux.' },
        { t: 'Boutiques', x: 'Le caisson, le store et le seuil sont préparés avant l’ouverture.' },
        { t: 'Restaurants et traiteurs', x: 'Une cour où s’ouvrent des fenêtres de cuisine exige une réaction rapide. Nous séparons la zone de travail des denrées et recommandons un stockage fermé des déchets.' },
      ],
    },
    prevention: {
      titre: 'Conserver une façade nette dans le 8e : cinq consignes à afficher en interne',
      items: [
        { t: 'Anticiper chaque ajout', x: 'Nouvelle enseigne, nouvelle caméra, nouveau store : demandez-vous si un oiseau peut se poser dessus. Si oui, équipez-le avant sa mise en service.' },
        { t: 'Animer les étages vides', x: 'Un plateau en attente de locataire doit être visité. Ouvrir une fenêtre, relever un store et regarder l’appui fait partie de la ronde.' },
        { t: 'Interdire le grignotage donné aux oiseaux', x: 'Un mot près de la terrasse des salariés rappelle que nourrir les pigeons est défendu, et que les miettes se jettent.' },
        { t: 'Surveiller les évacuations', x: 'Plumes et brindilles bouchent une descente d’eau. Un contrôle avant l’automne protège autant le plafond du dernier étage que la façade.' },
        { t: 'Garder un historique', x: 'Notez dates, photos et emplacements. Au troisième signalement sur le même linteau, la dépense se défend toute seule.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons dans le 8e (75008) : quand l’accueil ne peut pas attendre',
      paras: [
        'Une urgence se reconnaît au danger qu’elle fait courir. Un perron glissant à l’heure des arrivées, un oiseau coincé sous une verrière au-dessus du public, une cuisine exposée à des fientes, un morceau de nid qui menace de tomber d’une corniche : ces situations justifient un appel immédiat. Fermez l’accès, orientez les visiteurs vers une autre porte et téléphonez.',
        'Composez le **07 68 07 72 19**, y compris le dimanche ou un jour férié, sans majoration. Décrivez d’abord le danger, ensuite le décor. Nous vous disons ce qui peut être sécurisé et ce qui demandera une étude d’accès. Si l’animal est blessé, un centre de soins pour la faune prend le relais.',
      ],
    },
    mairieNote: 'La **mairie du 8e** n’entretient pas les façades privées, même sur une avenue célèbre. L’occupant s’occupe de son enseigne, le **bailleur** ou le **syndic** de la corniche. Sur le trottoir, dans le parc Monceau ou les jardins des Champs-Élysées, c’est la Ville de Paris qui est compétente.',
  },
}

export default fiche
