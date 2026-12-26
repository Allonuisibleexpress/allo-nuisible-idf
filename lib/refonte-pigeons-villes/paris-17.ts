// Dépigeonnage à Paris 17e (26/12/2026). Angle : deux générations de balcons, la pierre des Ternes et les loggias du quartier récent.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-17.txt, infos.py et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75117', 'Paris 17e Arrondissement')
const INSEE = { label: 'Paris 17e, logements (période d’achèvement) et hôtels, recensement 2023 de l’Insee', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75117' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Un balcon filant en pierre aux Ternes, une loggia en béton à Clichy-Batignolles : le pigeon aime les deux, mais il n’y entre pas de la même façon. Nous adaptons la protection à l’âge du bâtiment, nous retirons les fientes à l’humide, puis nous posons pics, fil ou filet, sans faire de mal à l’oiseau.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 17e (75017) : une réponse par époque de construction',
    paras: [
      'Le 17e a grandi par morceaux. À l’ouest, les Ternes et la Plaine-Monceau alignent leurs immeubles haussmanniens. À l’est, les Batignolles et les Épinettes gardent un air de village. Au nord, un quartier entier est sorti de terre sur d’anciens terrains ferroviaires. Une **société de dépigeonnage** qui proposerait le même kit partout finirait donc par poser des pics là où il fallait un filet.',
      'Nous posons d’abord une question simple : de quoi votre balcon est-il fait ? La **pierre de taille** supporte mal un perçage improvisé et retient les taches. Une façade **isolée par l’extérieur** cache parfois plusieurs centimètres de matériau tendre derrière son enduit, et une cheville ordinaire n’y tient pas. Le choix de la fixation vient avant celui du filet.',
      'Notre base est à **Saint-Maurice**, dans le Val-de-Marne. Nous venons tous les jours de la semaine, samedi et dimanche compris, sans supplément. Et si votre balcon cache autre chose que des plumes, les autres nuisibles de l’arrondissement ont leur page : [rats et souris à Paris 17e](/deratisation/paris-17) pour les graines tombées au sol, [anthrènes à Paris 17e](/anthrenes/paris-17) pour les larves qui se nourrissent de plumes et de laine.',
    ],
  },
  chiffres: [
    { valeur: '38,4 %', texte: 'des résidences principales du 17e datent d’avant 1919 (Insee, 2023) : une réserve de corniches, de consoles et de balcons en pierre.', source: INSEE },
    { valeur: '3 576', texte: 'résidences principales de l’arrondissement ont été achevées entre 2006 et 2020 : c’est l’autre génération, celle des loggias et des toits plats.', source: INSEE },
    { valeur: '7 ou 8 couvées', texte: 'par an au maximum pour un couple de bisets, qui peut reprendre le même nid. Laisser passer une nichée sans rien prévoir, c’est risquer la suivante.', source: WIKI_BISET },
    { valeur: '135 €', texte: 'd’amende annoncés par la Ville de Paris pour le nourrissage des pigeons. Un balcon bien protégé tient mieux quand personne ne remplit la gamelle en bas.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Les pigeons à Paris 17e, de la pierre des Ternes au verre de la porte de Clichy',
    intro: 'Suivez l’arrondissement d’ouest en est, puis remontez vers le nord. À chaque étape, la forme du bâtiment change, et la bonne protection avec elle.',
    zones: [
      {
        nom: 'Les Ternes, le règne du balcon filant',
        texte: 'Un balcon qui court sur toute la largeur de l’immeuble dessert plusieurs pièces, et parfois plusieurs logements. Pour un pigeon, c’est un trottoir en hauteur. Protéger les deux mètres devant votre chambre l’envoie simplement devant le salon d’à côté. Autour de l’**avenue des Ternes**, nous raisonnons donc en longueur continue, avec un **fil tendu** sur le garde-corps quand la ferronnerie mérite de rester visible.',
        photo: photoVille('paris-17', 'avenue-des-ternes.jpg', 'Une avenue plantée d’arbres, bordée d’immeubles en pierre à balcons, dans le quartier des Ternes', 'L’**avenue des Ternes** : balcons de pierre d’un côté, grands arbres de l’autre, deux raisons de lever les yeux.', 'Thomas Sauzedde', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Ternes,_Paris_August_2011.jpg'),
      },
      {
        nom: 'La Plaine-Monceau, l’ornement qui sert de reposoir',
        texte: 'Hôtels particuliers et grands immeubles se succèdent jusqu’au parc Monceau. Frontons, chapiteaux, dessus de bow-window : plus une façade est sculptée, plus elle compte de petits plats où se poser. Tout équiper serait laid et inutile. Nous cherchons les rares reliefs réellement salis, et nous y plaçons des **pics étroits**, assez fins pour se faire oublier depuis le trottoir.',
        photo: photoVille('paris-17', 'rue-de-prony.jpg', 'Une rue bordée d’immeubles bourgeois menant à la rotonde du parc Monceau', 'La **rue de Prony** : des façades riches en reliefs, à deux pas des arbres du parc.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1050397_Paris_XVII_rue_de_Prony-parc_Monceau_rwk.JPG'),
      },
      {
        nom: 'Le village des Batignolles, la vie en terrasse',
        texte: 'Une placette arborée, des cafés, des poussettes : le décor est charmant, et une miette de croissant y trouve vite preneur. L’oiseau mange en bas puis se repose sur le premier appui de fenêtre. Dans ces immeubles plus modestes, les rebords sont courts et accessibles depuis le logement. Une **pose de pics** y reste donc une opération légère, à condition de nettoyer le zinc ou la pierre au préalable.',
        photo: photoVille('paris-17', 'place-lobligeois.jpg', 'Une petite place arborée au cœur du village des Batignolles', 'Au cœur du **village des Batignolles** : des arbres, des tables et des appuis de fenêtre à portée d’aile.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1160935_Paris_XVII_place_du_Docteur_F%C3%A9lix_Lobligeois_rwk.jpg'),
      },
      {
        nom: 'Clichy-Batignolles, la génération des loggias',
        texte: 'Ici, plus de corniche, mais des **loggias profondes**, des retraits, des toitures plates et des équipements techniques. Une loggia a un plafond, trois murs et un sol lisse : l’abri parfait dès que deux cartons y traînent. Le filet s’y pose bien, car l’ouverture est régulière. Le point délicat se trouve ailleurs : sur un immeuble encore couvert par des garanties de construction, on évite de percer sans accord.',
        photo: photoVille('paris-17', 'tribunal-de-paris.jpg', 'Une tour vitrée en gradins qui domine des arbres et un toit de brique', 'Vers la **porte de Clichy**, le quartier récent empile terrasses, verre et toits plats au-dessus des arbres.', 'Coppertarzan', 'CC0', 'https://commons.wikimedia.org/wiki/File:Tribunal_de_Paris_seen_from_Batignolles_park.jpg'),
      },
      {
        nom: 'Vers le périphérique, les longs balcons de l’après-guerre',
        texte: 'Entre la pierre et le verre, une génération intermédiaire : des barres et des résidences aux **balcons superposés**, tous identiques, avec des séparatifs entre voisins. Le pigeon passe d’une case à l’autre par le vide laissé au-dessus du séparatif. Nous vérifions toujours ce raccord, car un filet impeccable côté rue ne vaut rien si l’on peut entrer par le côté.',
        photo: photoVille('paris-17', 'square-marguerite-long.jpg', 'Grands bacs de béton à facettes plantés d’arbustes et de rosiers devant un immeuble à balcons filants, au square Marguerite-Long', 'Le **square Marguerite-Long** : des bacs plantés au sol, et au-dessus des rangées de balcons tous semblables.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Marguerite_Long_-_Paris_XVII_(FR75)_-_2026-07-13_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Biset, ramier, nid ou simple salissure : que voyez-vous depuis votre fenêtre du 17e ?',
    intro: 'La Ville de Paris recense trois pigeons : le biset, le ramier et le colombin. Les deux premiers nous occupent sur les balcons. Quatre photos pour vous situer.',
    items: [
      {
        nom: 'Le biset, amateur de pierre et de béton',
        texte: 'C’est lui qui marche entre les tables. Sa famille sauvage niche dans les parois rocheuses, et une façade lui en tient lieu, qu’elle ait un siècle ou dix ans. Plumage gris, cou irisé, aucune tache blanche. Il connaît **son rebord** et y tient : le faire s’envoler dix fois par jour ne change rien à son idée.',
        photo: { ...PH_BISET, legende: 'Deux **pigeons bisets** au sol : le même couple peut occuper un balcon ancien ou une loggia neuve.' },
      },
      {
        nom: 'Le ramier, descendu des platanes',
        texte: 'Les avenues plantées et les squares du 17e offrent un décor à sa mesure. Il est nettement **plus corpulent**, la gorge teintée de rose, avec une marque blanche au cou que ses petits n’ont pas encore. D’ordinaire, il bâtit dans un arbre. Mais une jardinière garnie, à hauteur de branche, lui convient de plus en plus.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** et ses deux jeunes : la virgule blanche au cou n’existe que chez l’adulte.' },
      },
      {
        nom: 'Deux œufs blancs dans un bac',
        texte: 'La ponte compte en général **deux œufs**, couvés de 16 à 19 jours. Le nid tient en quelques tiges, si bien qu’on le prend pour de la poussière de balayage. Avant de soulever un pot, regardez dedans. S’il est occupé, la loi protège son contenu, et notre rôle devient celui d’un agenda : fixer la date où le balcon redeviendra libre.',
        photo: { ...PH_NID, legende: 'Un **nid dans une jardinière** : le pot ne bouge plus, et la photo nous parvient.' },
      },
      {
        nom: 'La croûte claire sur la pierre',
        texte: 'Les fientes sont acides. Sur un calcaire tendre, elles creusent et tachent ; sur un béton lisse, elles forment une plaque qui sèche et s’effrite. Dans les deux cas, le danger vient de la **poussière respirée**, qui peut transmettre une infection pulmonaire, l’ornithose. On mouille, on attend, on décolle. Jamais de brosse sèche.',
        photo: { ...PH_FIENTES, legende: 'Une **accumulation ancienne** : la matière s’est desséchée, il faut la mouiller avant de la toucher.' },
      },
    ],
  },
  local: {
    titre: 'Deux générations de balcons dans le 17e : ce que chacune offre à l’oiseau',
    paras: [
      'Le **balcon ancien** est peu profond. Un pot, une chaise pliante, et il est plein. Il ne protège guère de la pluie, sauf au ras du mur, sous le balcon de l’étage supérieur. Le pigeon s’y perche, observe, laisse sa trace, et cherche mieux pour nicher : derrière un volet ouvert à demeure, dans l’angle d’une console, sur un entablement que personne ne voit de l’intérieur. Le problème, ici, est surtout la **salissure de la pierre**.',
      'La **loggia récente** pose la question inverse. Elle est large, couverte, abritée du vent. S’il s’y accumule un vélo, un étendoir et le carton du dernier meuble, elle devient un labyrinthe. Peu de perchoirs, mais un vrai fond de grotte. L’oiseau n’y passe pas, il s’y installe. La salissure reste à l’intérieur du logement, invisible de la rue, et le voisin ne se plaint de rien. On découvre donc le nid plus tard, en cherchant une chaise.',
      'Entre les deux, l’arrondissement compte aussi des immeubles de l’entre-deux-guerres et des décennies suivantes. Leurs balcons en béton ont une épaisseur commode et un dessous plat où l’eau ne coule pas. C’est là qu’il faut regarder **sous la dalle** et pas seulement dessus : une descente d’eaux pluviales qui longe le balcon, avec son coude, suffit à caler quelques brindilles.',
      'Cette différence d’âge a une conséquence sur le budget et sur les autorisations. Sur l’ancien, l’aspect de la façade compte, et le syndic voudra savoir ce qui se verra. Sur le neuf, on s’inquiète plutôt de l’étanchéité et de l’isolant. Une photo du **mur vu de près**, prise en même temps que celle de l’oiseau, nous fait gagner une étape dans les deux situations.',
    ],
  },
  intervention: {
    titre: 'Comment se passe un dépigeonnage à Paris 17e (75017), du premier message à la dernière attache',
    etapes: [
      { t: 'Vous montrez, nous questionnons', x: 'Une photo de l’endroit sali, une autre du mur ou du plafond auquel on pourrait se fixer. Nous demandons l’étage, l’année approximative de l’immeuble et la présence éventuelle d’un nid. Le tarif commence **dès 150 € TTC** pour un balcon ou un rebord, pose comprise. Le reste est chiffré sur devis gratuit ([repères de prix](/tarifs/pigeons)).' },
      { t: 'Nous rendons le support propre', x: 'Pulvérisation d’eau, raclage doux, ramassage en sacs clos, puis désinfection. Sur la pierre, on proscrit les produits agressifs et la pression. Sur un sol de loggia, on protège l’évacuation avec un tamis, sinon les plumes partent dans la descente commune.' },
      { t: 'Nous choisissons l’ancrage', x: 'Tout le traitement repose dessus. Collage sur un appui sain, vissage dans la maçonnerie pleine, fixation au plafond ou sur le garde-corps quand la façade est isolée. L’étape est peu spectaculaire, mais un filet bien tendu sur de mauvaises attaches finit par **bâiller**.' },
      { t: 'Nous fermons, puis nous testons', x: 'La main doit buter partout : aux angles, le long du séparatif, autour d’une descente d’eau. Vous essayez l’ouverture de la porte-fenêtre et du store devant nous. La pose est **garantie un an**, avec un réglage si un oiseau trouve le défaut avant nous.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur pour des pigeons dans le 17e ? Mauvais métier : cinq situations à la place',
    cas: [
      { t: 'La chambre de service au dernier étage', x: 'Imaginons une petite fenêtre ouvrant sur un chéneau, avec des oiseaux qui dorment contre le carreau. On ne peut pas fermer la gouttière, l’eau doit passer. La solution consiste à équiper le bord et l’appui, puis à demander au syndic un curage : plumes et fientes retiennent l’eau de pluie.' },
      { t: 'Le premier hiver dans du neuf', x: 'Situation type : un couple emménage, la loggia sert de garde-meuble, les pigeons l’adoptent aussi. Le nid est vide. Nous débarrassons un passage, nettoyons, désinfectons, puis posons un filet au nu du plafond et du garde-corps, sans toucher à la façade isolée.' },
      { t: 'Le store banne toujours taché', x: 'Cas imaginé dans une rue commerçante : la toile est lavée chaque semaine, et chaque semaine elle est souillée. Le coupable n’est pas sur le store, il est sur le bandeau de pierre situé au-dessus. Une rangée de pics à cet endroit protège la toile, l’étal et les clients.' },
      { t: 'La location meublée entre deux séjours', x: 'Un logement inoccupé quelques semaines, un balcon où personne ne sort. Dans ce scénario, le propriétaire apprend la présence d’un nid par le message d’un voyageur. S’il y a des œufs, nous préparons un mot pour les prochains occupants : porte fermée, on n’y touche pas, et la date prévue pour la pose.' },
      { t: 'Le balcon partagé par deux appartements', x: 'Un seul balcon filant, une grille de séparation, deux propriétaires. L’un veut un filet, l’autre tient à sa vue. Le compromis pourrait être un fil tendu sur toute la rambarde et des pics sur le seul relief occupé : l’oiseau perd son perchoir, chacun garde sa fenêtre dégagée.' },
    ],
  },
  quiPaie: {
    titre: 'Qui règle la facture d’un dépigeonnage dans le 17e, selon l’endroit sali ?',
    paras: [
      '**À l’intérieur du balcon**, c’est l’occupant qui entretient. Service-public.fr range le nettoyage des terrasses et le dégorgement des gouttières parmi les réparations locatives. Un locataire peut donc nous confier le nettoyage directement. Pour percer un mur ou tendre un filet, il lui faut en revanche l’accord du bailleur, de préférence par écrit et avec notre devis joint.',
      '**Sur la pierre de façade, le chéneau ou la toiture**, la question dépasse votre appartement. Le règlement de copropriété dit ce qui est commun, et il arrive qu’un balcon filant le soit en partie. Le syndic tranche, commande et répartit. Si plusieurs étages se plaignent, réunissez les photos dans un seul courrier : une demande commune avance mieux que six appels.',
      '**Dans un immeuble tout récent**, relisez les documents remis avec les clés avant de fixer quoi que ce soit. Un perçage mal placé peut toucher l’étanchéité ou l’isolant. Le gestionnaire vous dira ce qui est admis. Pour la répartition des frais dans les autres cas, notre guide [qui paie quand il y a des nuisibles](/blog/nuisibles-location-copropriete-qui-paie) passe les situations en revue.',
    ],
  },
  faq: [
    { q: 'Quel dépigeonnage pour un balcon filant de l’avenue des Ternes ?', a: 'Un fil tendu ou des pics sur toute la longueur occupée, plutôt qu’un filet sur une portion. Un balcon continu se traite comme un seul perchoir, même quand il longe trois pièces. Le voisin qui le partage doit être prévenu.' },
    { q: 'Ma loggia de Clichy-Batignolles est neuve : peut-on y poser un filet sans percer la façade ?', a: 'C’est à étudier sur place ou sur photo. Selon la loggia, les attaches peuvent se placer au plafond, au sol ou sur le garde-corps. Demandez d’abord au syndic ce que le règlement autorise : nous adaptons le système à sa réponse.' },
    { q: 'Combien coûte une protection contre les pigeons à Paris 17e ?', a: 'Pour un rebord ou un balcon, comptez **à partir de 150 € TTC**, pose comprise. Une façade sculptée, une toiture ou une cour se chiffrent sur devis, car l’accès et la longueur changent tout. Les éléments du prix sont expliqués sur la page [tarif d’un dépigeonnage](/tarifs/pigeons).' },
    { q: 'La pierre de mon immeuble haussmannien est tachée : la marque partira-t-elle ?', a: 'Nous retirons le dépôt et nous désinfectons. Une trace imprimée dans le calcaire peut rester, car l’acidité des fientes attaque la pierre. La restauration de façade est un autre métier, que le syndic pourra solliciter une fois les oiseaux tenus à distance.' },
    { q: 'J’habite près du square des Batignolles : les pigeons viennent-ils de là ?', a: 'Un square offre des arbres, de l’eau et des miettes, donc des oiseaux de passage. Cela ne suffit pas à expliquer un nid chez vous. Cherchez ce que votre balcon a de particulier : un angle couvert, du calme, un objet qui ne bouge jamais.' },
    { q: 'Les pigeons entrent dans ma loggia par-dessus la séparation avec le voisin : que faire ?', a: 'Il faut fermer ce passage en même temps que la façade. Un petit pan de filet vertical, tendu entre le séparatif et le plafond, règle la question. Si votre voisin a le même souci, une pose des deux côtés le même jour simplifie les raccords.' },
    { q: 'Des oiseaux se glissent sous mes panneaux ou mes appareils en toiture plate : intervenez-vous ?', a: 'Oui, sur devis, après étude de l’accès. L’idée est de grillager le pourtour des espaces bas où ils s’abritent, sans gêner l’air ni l’entretien des machines. L’accord du gestionnaire de l’immeuble est nécessaire.' },
    { q: 'Mon immeuble des Épinettes a une cour sur laquelle donnent toutes les cuisines : qui dois-je contacter ?', a: 'Le syndic, car une cour est en général commune. Joignez une photo du sol et une photo des appuis salis. S’il souhaite un chiffrage, il nous l’envoie ou vous nous transmettez ses coordonnées avec son accord.' },
    { q: 'Peut-on faire partir un pigeon qui couve dans ma jardinière ?', a: 'Non. L’article L. 424-10 du code de l’environnement interdit d’endommager ou d’enlever intentionnellement un nid et ses œufs. Gardez la porte fermée, laissez le bac à sa place et convenez avec nous d’une date après l’envol.' },
    { q: 'Combien de temps faut-il attendre si les œufs viennent d’être pondus ?', a: 'Comptez 16 à 19 jours de couvaison, puis environ cinq semaines avant que les jeunes commencent à voler. Nous retenons une date approximative, que nous confirmons ensemble avec une photo du nid vide.' },
    { q: 'Quelle est la différence entre un pigeon ramier et un pigeon des villes ?', a: 'La taille et le cou. Le ramier est plus gros, avec du rose sur la poitrine et une tache blanche de chaque côté du cou à l’âge adulte. Le pigeon des villes a le cou vert et violet, sans blanc.' },
    { q: 'Faites-vous du mal aux oiseaux ?', a: 'Aucunement. Ni piège, ni produit, ni tir. Nous rendons un endroit impraticable pour s’y poser ou y nicher. Tuer un pigeon ne libérerait d’ailleurs pas la place : le rebord resterait accueillant pour le prochain.' },
    { q: 'Un répulsif à vaporiser ou un ultrason règle-t-il le problème ?', a: 'Nous ne les proposons pas. Une odeur s’en va avec la pluie, un bruit devient une habitude, et le rebord reste libre. Ce qui dure, c’est de supprimer l’appui ou de fermer l’ouverture.' },
    { q: 'Je suis sous traitement immunosuppresseur : puis-je nettoyer mon balcon ?', a: 'Non, confiez-le à quelqu’un d’autre. Les personnes immunodéprimées doivent éviter ce nettoyage à cause des poussières de fientes. Gardez les fenêtres proches fermées pendant l’opération et parlez-en à votre médecin.' },
    { q: 'Avec quoi laver quelques fientes fraîches sur un garde-corps ?', a: 'De l’eau, un chiffon jetable et des gants. Mouillez, essuyez, jetez, lavez-vous les mains. Pour un dépôt sec ou épais, ne grattez pas et lisez d’abord [comment nettoyer des fientes de pigeon](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Le filet va-t-il assombrir mon salon ?', a: 'Très peu. La maille est fine et l’œil finit par passer au travers, comme devant une moustiquaire. La couleur compte : une teinte sombre s’oublie depuis l’intérieur, une teinte claire se fond mieux sur une façade de pierre.' },
    { q: 'Une protection anti-pigeons abîme-t-elle un garde-corps en fer forgé ?', a: 'Pas si elle est serrée sur la rambarde au lieu d’être percée. Nous plaçons les attaches aux endroits solides et protégeons la peinture. Le jour où vous retirez le système, la ferronnerie se retrouve comme avant.' },
    { q: 'Mon voisin jette du pain dans la cour, que dit le règlement ?', a: 'L’article 120 du règlement sanitaire interdit de jeter de quoi manger aux pigeons, y compris dans une cour. Parlez-lui, puis écrivez au syndic. Rappelez aussi que [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats) : l’argument porte.' },
    { q: 'Intervenez-vous autour du 17e, à Levallois ou à Clichy ?', a: 'Oui. Nous allons à Clichy, Levallois-Perret, Neuilly-sur-Seine et Saint-Ouen-sur-Seine, ainsi que dans les arrondissements voisins : [pigeons à Paris 8e](/depigeonnage/paris-8), [Paris 9e](/depigeonnage/paris-9), [Paris 16e](/depigeonnage/paris-16) et [Paris 18e](/depigeonnage/paris-18).' },
    { q: 'Comment vous transmettre ma demande depuis le 17e ?', a: 'Par WhatsApp ou par téléphone au **07 68 07 72 19**, tous les jours. Indiquez l’étage, le type d’immeuble (pierre, béton, façade isolée) et si vous avez vu un nid. Le devis ne coûte rien et ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('17e arrondissement de Paris', 'quartiers, annexion de 1860, Clichy-Batignolles'),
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
      titre: 'Pigeons à Paris 17e (75017) : l’essentiel avant de fixer quoi que ce soit',
      points: [
        '**Immeuble en pierre** : fil tendu et pics étroits, posés sans abîmer la façade.',
        '**Loggia récente** : filet sur l’ouverture entière, séparatif compris.',
        '**Façade isolée par l’extérieur** : pas de cheville sans vérification du support.',
        '**Nid occupé** : la loi le protège, la pose attend l’envol.',
        '**Saletés sèches** : on mouille d’abord, on ramasse ensuite.',
        '**Accord à demander** : au propriétaire, et au syndic si l’aspect extérieur change.',
        '**Tarif de départ : 150 € TTC**, pose comprise, pour un balcon ou un rebord. Garantie un an ([tous les repères](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Les âges d’immeubles cités ici sortent du recensement de l’Insee ; les données sur les couvées et les amendes, de sources publiques listées en bas de page. Pour visualiser le résultat d’une pose sur un balcon, suivez [ce chantier de nettoyage et de filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un petit nid de boue ou de plumes calé sous un toit n’est peut-être pas celui d’un pigeon. Hirondelles, martinets et moineaux bénéficient d’une protection qui couvre aussi le nid. Dans le doute, comparez avec [notre aide à l’identification](/identifier-nuisible) et ne bouchez rien.',
    methodes: {
      titre: 'Anti-pigeons à Paris 17e : associer chaque technique à une forme de façade',
      intro: 'Oubliez un instant les catalogues. Passez la main sur le support : est-il long, creux, ajouré ou percé ? La réponse vous mène à l’une de ces cinq lignes.',
      items: [
        { t: 'Support long : des pics', x: 'Bandeau, linteau, dessus de caisson de volet roulant. Les tiges en **inox** occupent la place où l’oiseau posait les pattes. On ajuste le nombre de rangs à la largeur, et l’on commence au ras du mur, là où il aime s’adosser.' },
        { t: 'Volume creux : un filet', x: 'Loggia, balcon couvert, renfoncement. Un câble périphérique porte le **filet sur mesure**, tendu comme une peau de tambour. S’il fait des vagues, un bec ou une aile peut s’y prendre : la tension compte plus que la solidité du fil.' },
        { t: 'Rambarde ajourée : un fil', x: 'Une ligne fine montée sur ressort, un peu au-dessus de la main courante. Le pigeon qui veut atterrir n’a plus d’équilibre et repart. C’est la solution que l’on propose en premier pour un balcon ancien dont on veut garder le dessin.' },
        { t: 'Trou dans le toit : un grillage', x: 'Lucarne, chatière cassée, passage sous une rive. Avant de fermer, on contrôle l’intérieur, lampe à la main. Enfermer un adulte séparé de ses petits serait cruel, et l’odeur deviendrait vite l’affaire de tout l’étage.' },
        { t: 'Surface souillée : un lavage humide', x: 'Le nettoyage n’est pas une option décorative. Il ôte les germes, évite de coller sur de la poussière et rend le dépôt suivant visible. Ce **traitement** peut aussi être commandé seul, par exemple avant un état des lieux.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des pigeons dans le 17e : les six points sur lesquels nous juger',
      items: [
        { t: 'Le support examiné avant le prix', x: 'Pierre, brique, béton, enduit sur isolant : nous demandons à voir le mur, car une attache qui lâche au premier coup de vent ne protège personne.' },
        { t: 'Une esthétique discutée', x: 'Teinte du filet, hauteur du fil, largeur des pics : vous choisissez avec nous, en pensant à la vue de dedans comme à celle de dehors.' },
        { t: 'La loi respectée', x: 'Si des œufs sont présents, nous reportons. Un artisan qui accepterait de les jeter vous ferait partager une infraction.' },
        { t: 'Un tarif lisible', x: 'Le devis sépare le nettoyage, la protection et l’accès. Le dimanche coûte la même chose que le mardi.' },
        { t: 'Des protections propres', x: 'Quand un technicien retire des fientes, il porte gants, combinaison et masque de type FFP2, et il repart avec un sol lavé derrière lui.' },
        { t: 'Une parole tenue après la pose', x: 'Un an de garantie, avec un retour pour régler ce que les oiseaux auraient contourné. Un **dépigeonnage** se juge au bout de quelques mois.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue dans le 17e : ce qui aide, ce qui complique',
      faire: [
        'Chercher sur le **carnet de l’immeuble** ou auprès du gestionnaire le type de façade.',
        'Dégager le **fond de la loggia** si aucun nid n’est occupé.',
        'Noter à quelle **heure** les oiseaux arrivent et d’où ils viennent.',
        'Couvrir une table ou un vélo avec une **bâche lavable**.',
        'Demander au voisin de palier s’il subit **la même gêne**.',
      ],
      eviter: [
        'Percer un mur isolé avec une **cheville au hasard**.',
        'Frotter la pierre avec un **détartrant ou un acide**.',
        'Attraper un jeune posé au sol en pensant qu’il est **abandonné**.',
        'Laisser un **seau d’eau ou de graines** à portée de bec.',
        'Boucher une cachette sans avoir **regardé dedans**.',
      ],
      note: 'Des grattements au plafond du dernier étage, la nuit ? Ce n’est peut-être pas un oiseau. Notre article sur [les bruits de faux plafond](/blog/bruits-faux-plafond-quel-animal) aide à faire la différence.',
    },
    tarifsIntro: 'Le prix d’un dépigeonnage dans le 17e dépend de l’époque de l’immeuble autant que de sa hauteur : fixer un filet dans du béton sain ou protéger un entablement sculpté ne demande pas le même temps.',
    garantie: {
      titre: 'Garantie d’un an : la visite de contrôle que vous pouvez faire vous-même',
      paras: [
        'Choisissez un matin calme et faites le tour, une main sur le filet ou l’œil sur les pics. Sur un **balcon ancien**, surveillez les extrémités, près des descentes d’eau, où les colles souffrent. Dans une **loggia**, vérifiez plutôt le bas : un pied de chaise, un jouet, un arrosoir peuvent écarter la maille sans que l’on y prenne garde.',
        'Une fiente isolée n’est pas un échec : l’oiseau a pu passer au-dessus. Trois jours de suite au même endroit, c’est un signe. Écrivez-nous avec une photo, et nous venons **corriger la pose** si un accès est resté. Prévenez-nous aussi avant un ravalement, un changement de store ou de garde-corps : la protection devra être démontée puis refaite.',
      ],
    },
    pros: {
      titre: 'Hôtels, boutiques, bureaux, copropriétés : le dépigeonnage professionnel à Paris 17e',
      intro: 'L’Insee recense 123 hôtels dans l’arrondissement, auxquels s’ajoutent commerces et sièges d’entreprises. Pour eux, une façade tachée se voit avant l’enseigne.',
      items: [
        { t: 'Hôtels', x: 'Appuis de chambre, marquise d’entrée, courette des cuisines. Nous avançons par colonnes de fenêtres, aux heures où les chambres sont libres, pour ne jamais neutraliser un étage entier.' },
        { t: 'Commerces de bouche', x: 'Rue de Lévis ou aux abords d’un marché couvert, l’auvent protège l’étal, encore faut-il que rien ne se perche dessus. Pose et nettoyage se calent avant l’installation des produits.' },
        { t: 'Immeubles de bureaux', x: 'Toits-terrasses, brise-soleil, groupes techniques : nous dressons la liste des points occupés avec le responsable du site, puis les classons par gêne réelle.' },
        { t: 'Copropriétés', x: 'Un ravalement approche ? C’est le moment d’intégrer la protection au projet, tant que l’accès à la façade existe. Voir nos services pour [les copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Un balcon du 17e qui n’intéresse plus les pigeons : cinq réglages',
      items: [
        { t: 'Vider la loggia de ses réserves', x: 'Si elle sert de cave, rangez en hauteur, dans une armoire fermée jusqu’au sol. C’est l’espace entre le carton et le mur qui plaît, pas le carton.' },
        { t: 'Bouger les volets', x: 'Des persiennes ouvertes en permanence forment une niche étroite contre la façade. Les rabattre de temps à autre empêche d’y caler des brindilles.' },
        { t: 'Garder les évacuations libres', x: 'Une crapaudine bouchée transforme le balcon en pataugeoire. L’oiseau y boit, et l’eau finit chez le voisin du dessous.' },
        { t: 'Choisir des plantes couvrantes', x: 'Un bac dont la terre disparaît sous le feuillage laisse moins de place à une ponte qu’un pot dégarni en fin de saison.' },
        { t: 'Prévoir avant les travaux', x: 'Échafaudage, bâche, fenêtres closes pendant des semaines : un chantier de façade crée du calme et des appuis. Demandez un passage de contrôle avant le démontage.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 17e (75017) : distinguer le pressant du pénible',
      paras: [
        'Est pressant ce qui met quelqu’un en difficulté : un oiseau coincé derrière un filet mal tendu, un chéneau obstrué qui déverse la pluie dans une chambre, un perron d’hôtel recouvert et glissant. Écrivez **urgence** dès le premier mot du message, joignez l’image et protégez le passage en attendant. Un roucoulement à l’aube, lui, est pénible mais peut attendre un rendez-vous normal.',
        'En cas d’urgence comme pour un simple devis, nous répondons tous les jours au **07 68 07 72 19**. Selon le cas, le premier passage sert à nettoyer et à sécuriser, la pose complète venant ensuite. Le tarif reste identique le soir et le week-end. Pour un animal blessé, adressez-vous à un centre de sauvegarde de la faune.',
      ],
    },
    mairieNote: 'La **mairie du 17e** peut vous orienter, mais elle ne nettoie ni un balcon ni une corniche privée. Pour un dépigeonnage, tournez-vous vers le **bailleur** ou le **syndic**. Dans un immeuble récent, le **gestionnaire** garde les documents techniques de la façade : demandez-les avant toute fixation.',
  },
}

export default fiche
