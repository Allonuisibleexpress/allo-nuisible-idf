// Dépigeonnage à Paris 6e (26/12/2026). Angle : près des grands jardins, biset ou ramier, bien identifier avant d’agir.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-6.txt et punaises-plus/insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75106', 'Paris 6e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 6e Arrondissement (75106) : logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75106' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Du blanc au cou ou pas de blanc ? Entre le Luxembourg et la Seine, deux pigeons peuvent convoiter votre balcon, et ils n’y cherchent pas la même chose. Nous mettons un nom sur l’oiseau, nous nettoyons ce qu’il a laissé, puis nous posons la barrière qui lui correspond, sans le blesser.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 6e (75006) : d’abord le nom de l’oiseau, ensuite l’outil',
    paras: [
      'Un arrondissement qui possède un jardin de plus de vingt-deux hectares ne se protège pas comme un quartier tout en pierre. Le pigeon des façades cherche un rebord ; le ramier, lui, vient des arbres et regarde vos bacs à fleurs. Notre **société de dépigeonnage** commence donc par une question que l’on oublie facilement : lequel des deux avez-vous vu ? La réponse change le matériel, l’endroit de la pose et parfois la date.',
      'Se tromper coûte du temps. Des pointes alignées sur une corniche n’ont aucun effet sur un oiseau installé entre deux géraniums, et un filet tendu devant une fenêtre ne sert à rien si le couple dort sur le bandeau du dessus. Une photo nette du cou, prise derrière la vitre, vaut mieux qu’une longue description au téléphone. Vous pouvez nous l’envoyer sur WhatsApp, le devis est gratuit.',
      'Nos techniciens viennent de **Saint-Maurice**, tous les jours de la semaine, sans supplément le soir ni le dimanche. S’ils aperçoivent autre chose en ouvrant la caisse, ils vous le disent : des crottes de rongeur au pied d’une cour mènent à notre page [dératisation à Paris 6e](/deratisation/paris-6), un va-et-vient d’insectes sous une avancée de toit à celle sur les [nids de guêpes à Paris 6e](/destruction-nid-guepes/paris-6).',
    ],
  },
  chiffres: [
    { valeur: '22,45 hectares', texte: 'pour le seul jardin du Luxembourg, au cœur d’un arrondissement de 2,15 km² : les arbres ne sont jamais loin des façades.', source: wiki('Jardin du Luxembourg', 'superficie') },
    { valeur: '65,3 %', texte: 'des résidences principales du 6e ont été achevées avant 1919. Appuis profonds, moulures, lucarnes : un bâti plein de paliers pour un oiseau de falaise.', source: INSEE },
    { valeur: '3 espèces', texte: 'de pigeons vivent à Paris : le biset, le ramier et le colombin. Les confondre, c’est risquer de poser la mauvaise protection.', source: PARIS_PIGEONS },
    { valeur: '16 à 19 jours', texte: 'de couvaison chez le biset. Une ponte repérée tôt permet d’estimer la suite et de réserver la pose.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Dépigeonnage dans le 6e : cinq endroits où l’on ne cherche pas le même pigeon',
    intro: 'Plus on s’éloigne des grands arbres, plus la pierre prend le dessus. Du jardin aux quais, voici l’oiseau que nous envisageons en premier et le support que nous examinons.',
    zones: [
      {
        nom: 'Les immeubles autour du jardin du Luxembourg',
        texte: 'Rue de Vaugirard ou rue Guynemer, une fenêtre peut donner droit sur les frondaisons. Le **ramier**, qui niche dans les arbres, y trouve un prolongement commode : une jardinière garnie, à hauteur de branche, abritée par le balcon du dessus. Avant de penser aux pics, nous regardons donc ce qui pousse chez vous. Un bac déplacé ou replanté, puis une ouverture fermée par un filet, répondent mieux à cette visite-là.',
        photo: photoVille('paris-6', 'jardin-du-luxembourg.jpg', 'Le grand bassin du jardin du Luxembourg, sa fontaine et la rangée d’arbres nus derrière la balustrade', 'Le **jardin du Luxembourg** : derrière la balustrade commence le domaine des arbres, celui où niche le ramier.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_6e_Jardin_du_Luxembourg_Bassin_127.jpg'),
      },
      {
        nom: 'Saint-Germain-des-Prés et la placette de Furstemberg',
        texte: 'Quelques arbres au milieu, des immeubles à persiennes tout autour : sur une petite place comme celle-ci, **les deux espèces peuvent se croiser**. Le tri se fait au regard. Un oiseau posé sur une branche puis sur un garde-corps, avec du blanc au cou, ne se gère pas comme un couple gris qui longe le bandeau de l’étage. Les volets restés ouverts méritent un contrôle : le vide entre le bois et le mur fait un coin tranquille.',
        photo: photoVille('paris-6', 'placette-de-furstemberg.jpg', 'Les arbres de la placette de Furstemberg, un lampadaire à globes et des façades à persiennes', 'La **placette de Furstemberg** : l’arbre et l’appui de fenêtre se font face, à quelques battements d’ailes.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_Furstemberg,_Paris_6e_1.jpg'),
      },
      {
        nom: 'L’Odéon et la cour de Rohan',
        texte: 'Pavés, vieux murs couverts de vigne vierge, lucarnes et brique : une cour ancienne multiplie les creux. Le **biset** y retrouve la paroi rocheuse de ses origines. La végétation complique l’enquête, car un nid peut se cacher derrière les feuilles et ne se révéler qu’en hiver. Nous inspectons le mur depuis le sol, puis depuis les étages, et nous vérifions toujours qu’un autre oiseau, protégé celui-là, n’occupe pas la place.',
        photo: photoVille('paris-6', 'cour-de-rohan-paves.jpg', 'La cour de Rohan : sol pavé, pots fleuris, mur couvert de vigne vierge et façades de brique et de pierre à lucarnes', 'La **cour de Rohan** : sous la vigne vierge et autour des lucarnes, chaque creux se vérifie avant d’être fermé.', 'Philippe Alès', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cour_de_Rohan,_cour_et_h%C3%B4tel.JPG'),
      },
      {
        nom: 'La rue de Buci, ses terrasses et ses stores',
        texte: 'Auvents, bannes et marquises bordent une rue où l’on mange dehors. Une croûte tombée d’une table peut nourrir un oiseau, et le dessus d’un **store** lui sert ensuite de salle d’attente. Le problème se règle avec un restaurateur en deux gestes : une protection sur la ligne où les fientes s’accumulent, et une terrasse débarrassée sans tarder. Le perchoir seul, ou la propreté seule, ne donne qu’une moitié de résultat.',
        photo: photoVille('paris-6', 'rue-de-buci.jpg', 'La rue de Buci, ses stores, sa marquise vitrée et ses passants', 'La **rue de Buci** : stores et marquises avancent au-dessus des tables, ce sont les premiers appuis à examiner.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_Buci_(Paris)_2012-09-20.jpg'),
      },
      {
        nom: 'La rue de Seine et le quartier de la Monnaie',
        texte: 'Façades étroites, garde-corps de fer à chaque fenêtre, galeries au rez-de-chaussée : ici, la pierre domine et le **biset** est le suspect principal. Une fiente sur une vitrine ou sur une enseigne se nettoie, mais une coulure répétée finit par marquer la pierre, que son acidité attaque. Un fil tendu ou une rangée de pics fins protège l’appui sans masquer les ferronneries. Le propriétaire de l’immeuble, lui, doit donner son accord.',
        photo: photoVille('paris-6', 'rue-de-seine.jpg', 'La rue de Seine, ses immeubles anciens et les garde-corps en fer de ses fenêtres', 'La **rue de Seine** : à chaque fenêtre un garde-corps, et derrière chaque garde-corps un appui de pierre.', 'Ralf Treinen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris,_Rue_de_Seine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Biset ou ramier à Paris 6e ? Apprenez à trancher depuis votre fenêtre',
    intro: 'Pas besoin d’être ornithologue. Trois détails suffisent : la couleur du cou, la corpulence et l’endroit choisi. Le nid et les fientes complètent le portrait.',
    items: [
      {
        nom: 'Le biset, gris et sans col blanc',
        texte: 'C’est le pigeon des villes par excellence. Son cou brille de **vert et de violet** selon la lumière, son allure est plus légère que celle du ramier, et il préfère le minéral : appui, corniche, dessus de coffre de volet. Regardez où il se pose quand rien ne l’inquiète. S’il choisit la pierre plutôt que la branche, la piste se confirme, et les pics ou le fil deviennent des options sérieuses.',
        photo: { ...PH_BISET, legende: 'Deux **pigeons bisets** dans un square : cou irisé, aucune tache blanche.' },
      },
      {
        nom: 'Le ramier, plus lourd et marqué de blanc',
        texte: 'Une **poitrine rosée**, une carrure nettement plus forte, et surtout cette tache claire de part et d’autre du cou. Attention au piège : les jeunes ne la portent pas. Un oiseau tout gris dans une jardinière peut donc être un petit ramier que ses parents nourrissent encore. Attendez de voir un adulte revenir avant de conclure, et ne touchez à rien pendant ce temps.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier adulte** et ses deux jeunes : le blanc du cou n’apparaît que chez le parent.' },
      },
      {
        nom: 'Le nid, sommaire chez l’un comme chez l’autre',
        texte: 'Une poignée de tiges dans un pot, et voilà le berceau. L’emplacement parle davantage que la forme. Dans un arbuste en bac, pensez au ramier ; au fond d’un appui ou derrière un volet, pensez au biset. Dès qu’il contient **un œuf ou un petit**, la question de l’espèce ne change plus rien à la règle : l’article L. 424-10 du code de l’environnement protège le nid, et l’on patiente.',
        photo: { ...PH_NID, legende: 'Un **nid dans une jardinière** : deux œufs blancs, et l’obligation de laisser faire.' },
      },
      {
        nom: 'Les fientes, un plan des habitudes de l’oiseau',
        texte: 'Dispersées sur une table, elles trahissent un simple passage. En **cône épais** sous un même point, elles signalent un dortoir ou un nid. Notez l’endroit avant de laver, puis mouillez longuement. À l’état de poudre, elles peuvent transmettre l’ornithose à celui qui respire la poussière : c’est la raison pour laquelle un vieux dépôt se confie à une équipe munie de masques FFP2.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt en tas** indique un point de repos régulier, juste à la verticale.' },
      },
    ],
  },
  local: {
    titre: 'Vivre près du Luxembourg : ce que le voisinage des arbres change pour vos balcons',
    paras: [
      'Le 6e a deux visages. Au sud, autour du jardin et des avenues plantées, la verdure touche presque les façades. Au nord, vers la Seine, les rues se resserrent et la pierre occupe tout. Cette différence explique pourquoi un conseil entendu chez des amis à trois rues de là peut échouer chez vous. Il a été donné pour **un autre pigeon**.',
      'L’âge des immeubles joue aussi. Près des deux tiers des logements principaux datent d’avant 1919, d’après l’Insee, et cette architecture aime les reliefs. Consoles, frontons, œils-de-bœuf et garde-corps ouvragés offrent des appuis que le béton lisse n’a pas. Ils imposent en échange une contrainte : on ne perce pas une **moulure** comme on perce un mur neuf. Le mode de fixation se décide devant le support, jamais sur catalogue.',
      'Il y a enfin les occupants que l’on n’attend pas. Une **hirondelle**, un **martinet** ou un **moineau** peuvent loger sous une avancée de toit ou dans un trou de façade. Ces espèces sont protégées, leur nid aussi, et boucher l’entrée est interdit. Lorsqu’un client nous parle d’un « petit pigeon brun qui entre dans le mur », nous demandons une photo avant toute chose. Un filet mal placé pourrait enfermer un oiseau que la loi protège.',
      'Prendre deux jours pour observer n’est donc pas du temps perdu, à une condition : que rien ne soit encore pondu. Tant que l’oiseau hésite, retirez ce qu’il apporte et occupez le terrain. Quand il couve, l’observation devient une date à noter sur le calendrier. Entre les deux, la marge est mince, car un couple de bisets peut enchaîner **sept ou huit couvées dans l’année** et reprendre le même nid.',
    ],
  },
  intervention: {
    titre: 'Intervention contre les pigeons à Paris 6e (75006) : observer, laver, protéger, revoir',
    etapes: [
      { t: 'Reconnaître', x: 'Une image du cou, une autre du lieu, l’étage et la nature du support. Avec cela, nous distinguons biset, ramier et espèce protégée, puis nous repérons un éventuel nid. Un **balcon ou un rebord** revient au tarif de base, **dès 150 € TTC** avec la pose ; le reste se chiffre sur devis ([grille des prix pigeons](/tarifs/pigeons)).' },
      { t: 'Laver à l’eau', x: 'On imbibe les fientes avant de les décoller, on les enferme dans un sac, on rince, on **désinfecte**. Gants, combinaison et masque protègent le technicien, et votre fenêtre reste close pendant l’opération. Les pots et les bacs sont examinés un par un, car un œuf peut s’y trouver.' },
      { t: 'Choisir la barrière selon l’espèce', x: 'Pour un biset sur un appui étroit, des **pics en inox** ou un fil tendu. Pour un ramier attiré par des plantes, un **filet** sur mesure qui ferme l’ouverture du balcon. Quand les deux sont possibles, nous retenons la solution qui arrête l’un et l’autre.' },
      { t: 'Revoir et ajuster', x: 'Avant de partir, nous relisons la pose sous plusieurs angles, dedans et dehors. Vous savez ce qu’il faut surveiller, et la garantie court pendant **un an** : si l’oiseau trouve un contournement, nous revenons corriger l’installation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de pigeons dans le 6e ? Ce n’est pas notre métier : cinq situations types',
    cas: [
      { t: 'Le bac à lauriers, face aux arbres', x: 'Imaginons un quatrième étage qui domine les cimes. Un gros oiseau au cou taché de blanc s’assoit chaque matin dans le bac. Il s’agit d’un ramier en repérage. Aucun œuf : nous retirons les brindilles, conseillons de garnir la terre, et tendons un filet devant le balcon. Des pics auraient été hors sujet.' },
      { t: 'Le jeune oiseau « abandonné »', x: 'Situation type : un pigeonneau immobile, gris, sans marque blanche, seul dans une jardinière. L’appel arrive avec l’envie de bien faire. Notre réponse tient en un mot, attendre. Les parents peuvent être partis chercher à manger. Nous convenons d’un nouveau point photo, et la pose se prévoit après l’envol.' },
      { t: 'Le volet qui ne se ferme plus', x: 'Un appartement servant de pied-à-terre, une persienne bloquée par des brindilles et des plumes. Dans ce scénario, nous contrôlons si le nid est vide, à deux reprises. S’il l’est, tout part en sac fermé, l’appui est désinfecté et l’espace derrière le bois devient inaccessible sans gêner la fermeture.' },
      { t: 'La vitrine de galerie tachée', x: 'Cas fictif : chaque lundi, une traînée blanche barre la vitre d’une galerie. Le perchoir est un bandeau de pierre au premier étage, donc une partie commune. Nous préparons deux devis distincts, l’un pour l’enseigne du commerçant, l’autre pour la façade, que le syndic pourra examiner.' },
      { t: 'Le trou sous la corniche', x: 'Un riverain veut faire boucher une cavité « à pigeons ». Sur la vidéo, un petit oiseau brun y entre d’un trait. Hypothèse la plus probable : un moineau. La demande s’arrête là. Rien ne se ferme, et l’on se concentre sur le vrai perchoir, un étage plus bas.' },
    ],
  },
  quiPaie: {
    titre: 'Appui, façade ou jardin : à qui revient la facture des pigeons dans le 6e ?',
    paras: [
      '**À l’intérieur de vos limites, c’est vous.** Balcon, terrasse et appui privatifs s’entretiennent par celui qui les occupe : Service-public.fr range le nettoyage régulier des terrasses et auvents parmi les réparations locatives. Avant de fixer quoi que ce soit, un locataire écrit à son bailleur. Un devis avec emplacement et matériel facilite l’accord, et rien n’interdit de discuter d’un partage des frais.',
      '**Au-delà, c’est l’immeuble.** Corniches, bandeaux, toiture, cour commune : la commande revient au syndic, et la dépense se répartit selon les règles de la copropriété. Dans un bâtiment ancien, la question de l’aspect extérieur se pose aussi. Pour faire voter un dépigeonnage, présentez la photo du perchoir avec celle des dégâts, plutôt qu’une plainte générale sur « les pigeons du quartier ».',
      '**Dans les jardins publics et la rue, ce n’est ni l’un ni l’autre.** Le Luxembourg relève du Sénat, la voie publique de la Ville. Quant au nourrissage, l’article 120 du règlement sanitaire départemental l’interdit partout où il attire les pigeons, et la Ville de Paris annonce 135 € d’amende. Pour un désaccord avec votre bailleur, notre article [qui paie quand il y a des nuisibles](/blog/nuisibles-location-copropriete-qui-paie) fait le point.',
    ],
  },
  faq: [
    { q: 'Comment savoir si j’ai un ramier ou un biset sur mon balcon du 6e ?', a: 'Regardez le cou d’un adulte. Une tache blanche de chaque côté désigne le ramier ; des reflets verts et violets sans blanc, le biset. La taille aide aussi : le ramier est plus massif. Dans le doute, envoyez une photo ou passez par notre page [identifier un nuisible](/identifier-nuisible).' },
    { q: 'Mon appartement donne sur le jardin du Luxembourg : suis-je condamné aux pigeons ?', a: 'Pas du tout. La proximité des arbres augmente les occasions de visite, elle ne les transforme pas en fatalité. Un balcon entretenu, des bacs bien garnis et une ouverture fermée par un filet si un oiseau insiste, voilà de quoi profiter de la vue.' },
    { q: 'Combien coûte un dépigeonnage à Paris 6e ?', a: 'Le premier prix est de **150 € TTC**, pose comprise, pour un balcon ou un rebord. Pour une corniche, une cour ou un toit, nous établissons un devis gratuit après avoir vu l’accès et le support ([tarifs pigeons](/tarifs/pigeons)).' },
    { q: 'Les pics arrêtent-ils aussi le pigeon ramier ?', a: 'Sur un rebord nu, ils gênent tout oiseau qui voudrait s’y poser. Dans une jardinière, ils ne répondent pas au problème, puisque le ramier s’installe au milieu des plantes. Le filet, qui ferme l’accès au balcon entier, est alors plus cohérent.' },
    { q: 'Un ramier couve dans ma jardinière, puis-je arroser mes plantes ?', a: 'Avec douceur et sans mouiller le nid, si l’oiseau ne s’envole pas à votre approche. S’il s’affole, abstenez-vous quelques jours ou arrosez à distance. Ne coupez aucune branche autour, ne tournez pas le bac et gardez les enfants et le chat à l’intérieur.' },
    { q: 'Que risque-t-on à enlever un nid avec des œufs ?', a: 'Vous seriez dans l’illégalité : le code de l’environnement interdit d’enlever, de détruire ou d’endommager volontairement nids et œufs. Nous refusons donc cette demande, même pressante. Notre article [nid de pigeon sur un balcon](/blog/nid-de-pigeon-balcon-enlever) explique ce qui reste permis.' },
    { q: 'Ma façade rue de Seine est ancienne : peut-on y fixer quelque chose ?', a: 'Oui, à condition d’examiner la pierre et d’obtenir l’accord de la copropriété. Certaines protections se collent, d’autres se tendent entre deux points. Le devis précise la méthode envisagée, pour que le syndic sache exactement ce qui touchera la façade.' },
    { q: 'Je tiens un restaurant rue de Buci : quand pouvez-vous venir ?', a: 'Nous convenons d’un créneau en dehors du service, y compris un week-end, sans majoration. Le but est de travailler sur un store ou une marquise sans client dessous. Pensez à nous indiquer les heures où la terrasse est vide.' },
    { q: 'Pourquoi un pigeon revient-il toujours sur le même appui ?', a: 'Parce que l’endroit lui convient et qu’il le connaît. Le biset peut même réutiliser son ancien nid. Le faire fuir en tapant dans ses mains ne lui retire pas cet avantage. Seule une barrière bien ajustée modifie la donne, une fois les brindilles et les fientes retirées.' },
    { q: 'Le pigeon colombin, c’est quoi ?', a: 'La troisième espèce signalée à Paris par la Ville, à côté du biset et du ramier. Si votre oiseau ne ressemble à aucun des deux, ne tirez pas de conclusion hâtive : une photo permettra de trancher, et nous ne posons rien avant d’avoir un avis clair.' },
    { q: 'Un trou de ma façade abrite des petits oiseaux bruns : faut-il le boucher ?', a: 'Non, surtout pas. Il peut s’agir de moineaux, protégés comme les hirondelles et les martinets, nid compris. Prévenez la copropriété avant un ravalement. Nous n’intervenons pas sur ces espèces et nous vous le dirons sans détour.' },
    { q: 'Les plantes éloignent-elles les pigeons ?', a: 'Un bac bien rempli laisse moins de place à un nid qu’une terre nue, c’est utile. Compter sur un parfum ou une épice pour repousser un couple décidé est illusoire. Voyez la végétation comme une aide, et le filet comme la fermeture.' },
    { q: 'Avant un dépigeonnage, peut-on laver soi-même un vieux tas de fientes ?', a: 'S’il est petit et frais, avec des gants, de l’eau et du papier jetable. S’il est sec et épais, non : la poussière peut transmettre une infection pulmonaire, l’ornithose. Les étapes sont détaillées dans [fientes de pigeon : dangers et nettoyage](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Je suis immunodéprimé et mon balcon est sale : que faire ?', a: 'Ne nettoyez pas, même avec un masque, et laissez fermée la fenêtre qui touche le dépôt. Confiez le travail à un proche en bonne santé pour une trace minime, ou à notre équipe pour une couche installée. Parlez-en à votre médecin si vous toussez.' },
    { q: 'Le filet abîmera-t-il la vue sur les arbres ?', a: 'Une maille tendue se fait oublier de près comme de loin, bien plus qu’un voile qui pend. Nous choisissons la teinte en fonction du fond, façade claire ou feuillage. Demandez-nous de vous montrer l’alignement prévu avant la fixation.' },
    { q: 'Faut-il attendre l’automne pour un dépigeonnage à Paris 6e ?', a: 'Non. Le bon moment dépend du nid, pas du calendrier. S’il est absent ou vide, la pose peut avoir lieu en toute saison. Agir pendant que l’oiseau ne fait que passer évite d’avoir à respecter ensuite plusieurs semaines de couvaison et d’élevage.' },
    { q: 'Mon voisin jette du pain dans la cour, que puis-je faire ?', a: 'Lui expliquer d’abord que c’est interdit et que les miettes profitent aussi aux [rats attirés par le nourrissage](/blog/nourrir-oiseaux-pigeons-attire-rats). Sans changement, écrivez au syndic avec des dates et des photos du sol, sans photographier les personnes.' },
    { q: 'Utilisez-vous des ultrasons, des lasers ou des rapaces ?', a: 'Non. Notre dépigeonnage repose sur des obstacles que l’on voit et que l’on peut contrôler : pics, fils tendus, filets, grillages. Un câble électrifié à basse tension peut compléter la liste, sur devis. Pas d’effarouchement par le bruit ni par un prédateur. Le résultat se vérifie à l’œil nu.' },
    { q: 'Vous déplacez-vous aussi dans les arrondissements voisins ?', a: 'Oui : [Paris 5e](/depigeonnage/paris-5) et [Paris 7e](/depigeonnage/paris-7) de part et d’autre, [Paris 14e](/depigeonnage/paris-14) et [Paris 15e](/depigeonnage/paris-15) au sud, [Paris 1er](/depigeonnage/paris-1) de l’autre côté de la Seine. La page [dépigeonnage en Île-de-France](/services/pigeons) couvre le reste.' },
    { q: 'Que dois-je écrire pour recevoir un devis pigeons dans le 6e ?', a: 'Quatre éléments : l’étage, le support, la présence ou non d’un nid, et une photo de l’oiseau. Envoyez le tout au **07 68 07 72 19** par WhatsApp, ou téléphonez si vous préférez parler. Le chiffrage est gratuit et vous restez libre. S’il s’agit d’une urgence, commencez votre message par ce mot.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('6e arrondissement de Paris', 'quartiers, jardin du Luxembourg, Saint-Germain-des-Prés'),
    wiki('Jardin du Luxembourg', 'superficie'),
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
      titre: 'Se débarrasser des pigeons à Paris 6e (75006) : l’essentiel avant d’appeler',
      points: [
        '**Tache blanche au cou** : c’est un ramier adulte.',
        '**Cou irisé, pas de blanc** : c’est un biset, ou un jeune ramier.',
        '**Bac à fleurs** : pensez filet. **Appui de pierre** : pensez pics ou fil.',
        '**Un œuf ou un petit** : on observe, on ne déplace rien.',
        '**Petit oiseau brun dans un trou** : peut-être un moineau, espèce protégée.',
        '**Dépôt sec** : fenêtre fermée, pas de balai, un masque FFP2 pour l’équipe.',
        '**Dès 150 € TTC** le balcon ou le rebord, pose incluse et garantie un an ([voir les tarifs](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Superficie du jardin, âge des immeubles, durée de couvaison : chaque nombre de cette page est rattaché à sa source, en bas. Envie de voir le résultat sur un vrai balcon ? Suivez [un nettoyage complet suivi d’une pose de filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Une erreur d’espèce n’est pas un détail : fermer l’accès à un nid de martinet ou d’hirondelle est interdit. En cas d’hésitation, nous repoussons la pose et nous réexaminons les images avec vous.',
    methodes: {
      titre: 'Quelle protection anti-pigeons selon l’oiseau que vous avez reconnu ?',
      intro: 'Un traitement qui tient part de l’espèce, puis du support. Ce croisement élimine les mauvaises idées, y compris celles qui semblaient évidentes.',
      items: [
        { t: 'Filet contre le ramier des jardinières', x: 'Il ferme tout le volume du balcon, plantes comprises. Le câble périphérique garde la maille droite. Vous continuez à jardiner derrière, et un petit accès peut être prévu pour les bacs suspendus à l’extérieur.' },
        { t: 'Pics contre le biset des appuis', x: 'Des tiges d’inox plantées sur une base, fixées sur un rebord propre et sec. Elles suppriment la place où poser les pattes. On les réserve aux surfaces étroites, en couvrant bien les extrémités.' },
        { t: 'Fil tendu sur les ferronneries', x: 'Un garde-corps ancien mérite qu’on ne le cache pas. Un fil d’inox, à quelques centimètres au-dessus de la main courante, rend l’appui instable et se confond avec le fer forgé.' },
        { t: 'Grillage devant une lucarne ouverte', x: 'Sous les toits, une vitre manquante suffit à ouvrir les combles. Nous contrôlons l’intérieur, nous attendons si un nid est actif, puis nous fermons en laissant circuler l’air.' },
        { t: 'Nettoyage et désinfection', x: 'Un traitement complet passe par là : sans support propre, rien ne tient, et les vieilles brindilles servent de rappel. Cette prestation peut aussi être demandée seule, pour rendre une terrasse utilisable.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage dans le 6e : notre façon de travailler, en six engagements',
      items: [
        { t: 'Identifier avant de vendre', x: 'Si votre visiteur est une espèce protégée, nous vous le disons et nous renonçons à la pose.' },
        { t: 'Une solution pour un oiseau précis', x: 'Le traitement proposé correspond au biset ou au ramier que vous avez, pas à un pigeon imaginaire.' },
        { t: 'De la discrétion', x: 'Teinte du filet, finesse du fil, alignement des pics : sur une façade du XIXe siècle, le détail compte.' },
        { t: 'Des horaires souples', x: 'Commerçant, étudiant ou gardien, vous choisissez un créneau en semaine, le soir ou le week-end, au même prix.' },
        { t: 'Aucun animal blessé', x: 'Ni appât, ni colle, ni cage. Nous reprenons un emplacement, l’oiseau garde ses ailes et ses arbres.' },
        { t: 'Un devis que l’on peut transmettre', x: 'Bailleur ou syndic y lisent l’endroit, le matériel et le mode de fixation, sans jargon.' },
      ],
    },
    attente: {
      titre: 'Un pigeon hésite sur votre balcon du 6e : gestes utiles et gestes à oublier',
      faire: [
        'Photographier le **cou** d’un adulte, à travers la vitre.',
        'Noter l’**heure** et l’endroit où il se pose.',
        'Ôter les **tiges** déposées, si vous êtes certain qu’aucun œuf n’est là.',
        'Compléter les **bacs dégarnis** ou les rentrer.',
        'Demander à l’étage du dessus s’il voit **un nid**.',
      ],
      eviter: [
        'Conclure à un biset devant un **oisillon** tout gris.',
        'Boucher une **cavité** sans savoir qui y loge.',
        'Passer l’**aspirateur** sur des fientes sèches.',
        'Laisser un **chat** ou un chien près d’un nid occupé.',
        'Monter sur un **appui de fenêtre** pour voir de plus près.',
      ],
      note: 'Si vous entendez gratter sous les toits sans rien voir dehors, l’animal n’est peut-être pas un oiseau : comparez avec [les bruits de faux plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Le prix d’un dépigeonnage dans le 6e dépend de l’espèce, puisqu’elle détermine le matériel, puis de l’accès et de la fragilité du support. Un balcon simple reste au premier tarif.',
    garantie: {
      titre: 'Garantie d’un an : comment vérifier que l’oiseau a bien changé d’adresse',
      paras: [
        'Pendant quelques jours, le couple peut revenir se poser en face et regarder. Laissez-lui le temps de renoncer. Ce qui doit vous alerter, c’est un oiseau qui **touche la protection** toujours au même point, ou qui passe derrière. Une vidéo courte nous montre la faille, et nous venons la refermer pendant l’année de garantie.',
        'Près des arbres, ajoutez un contrôle après la chute des feuilles : elles s’accumulent dans les pics et contre le filet, retiennent l’eau et finissent par former un petit matelas. Un coup de main ganté suffit pour les ôter. Vérifiez aussi que vos **plantes grimpantes** ne tirent pas sur les attaches, car une tige vigoureuse détend une maille plus sûrement qu’un pigeon.',
      ],
    },
    pros: {
      titre: 'Galeries, hôtels, écoles et syndics du 6e : protéger sans gâcher la façade',
      intro: 'Ici, l’adresse compte et l’apparence aussi. Une protection visible de travers fait presque aussi mauvais effet que les fientes elles-mêmes.',
      items: [
        { t: 'Galeries et boutiques', x: 'Nous traitons l’enseigne, le bandeau et la saillie au-dessus de la porte, avant l’ouverture. Mettez les œuvres et les étals à l’abri pendant le nettoyage.' },
        { t: 'Hôtels et brasseries', x: 'Balcons de chambres, marquises, terrasses : la priorité va aux points situés au-dessus des clients. Nous avançons par zones pour ne pas fermer l’établissement.' },
        { t: 'Établissements d’enseignement', x: 'Préaux, cours et appuis de classe se protègent hors de la présence des élèves. Un dépôt ancien s’enlève à l’humide, dans un secteur fermé au passage.' },
        { t: 'Syndics d’immeubles anciens', x: 'Repérage des appuis, distinction des espèces, solution de fixation par type de pierre : voyez aussi notre page [copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Un balcon fleuri sans nid de pigeon : cinq réflexes à prendre dans le 6e',
      items: [
        { t: 'Ne jamais laisser de terre nue', x: 'Un bac vidé en fin de saison devient un creux moelleux. Replantez, couvrez de gros galets ou rangez-le.' },
        { t: 'Tailler les arbustes en pot', x: 'Un feuillage épais cache un début de nid. Regardez au cœur de la plante avant chaque coupe, et arrêtez-vous si vous voyez des brindilles.' },
        { t: 'Mettre les graines hors jeu', x: 'La mangeoire destinée aux mésanges sert aussi le pigeon qui ramasse dessous. Renoncer au nourrissage règle les deux.' },
        { t: 'Manœuvrer les persiennes', x: 'Un volet que l’on ouvre et ferme ne reste pas un abri. Dans un logement peu utilisé, demandez à quelqu’un de le faire à sa visite.' },
        { t: 'Regarder vers le haut', x: 'Une corniche tachée au-dessus de vous annonce des salissures futures. Signalez-la au syndic avant que votre propre balcon ne serve d’étape.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons dans le 6e (75006) : distinguer le pressé du pénible',
      paras: [
        'Un oiseau coincé dans un conduit ou une verrière, une marche rendue glissante sous un porche, de l’eau qui déborde d’une gouttière bouchée par un nid : appelez, c’est une **urgence**. Un ramier qui roucoule à l’aube, non, même si l’on comprend votre fatigue. Dans ce second cas, prenez une photo et dormez côté cour.',
        'Le **07 68 07 72 19** répond toute la semaine, soirs compris, au tarif habituel. Précisez s’il y a un nid : c’est la première information dont nous avons besoin pour vous dire ce qui est possible. Un oiseau blessé relève, lui, d’un centre de soins de la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie du 6e** ne pose pas de protection sur les immeubles privés. Pour un balcon, voyez votre bailleur ; pour une corniche, le syndic. Dans le jardin du Luxembourg, la gestion relève du **Sénat** ; dans la rue, un nourrissage qui dure se signale à la Ville de Paris.',
  },
}

export default fiche
