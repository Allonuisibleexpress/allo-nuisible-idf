// Dépigeonnage à Champigny-sur-Marne (26/12/2026). Angle : le carnet d’observation. Une journée notée heure par heure (matin, midi, soir), de la tour aux maisons de brique, pour savoir où l’oiseau mange, se repose et dort, donc où poser.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/champigny-sur-marne.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('94017', 'Champigny-sur-Marne')
const INSEE = { label: 'Insee, dossier complet, Champigny-sur-Marne (94017), RP 2023 : types de logements et période de construction', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94017' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Prenez un crayon. Où est le pigeon à huit heures ? À midi ? À la nuit tombée ? À Champigny-sur-Marne, trois lignes dans un carnet en apprennent plus qu’un grand discours, au dixième étage comme derrière un muret de brique. Vous observez une journée, nous lisons vos notes, et la protection va là où l’oiseau tient vraiment.',
  societe: {
    titre: 'Société de dépigeonnage à Champigny-sur-Marne (94500) : une journée d’observation, puis la pose',
    paras: [
      'Un pigeon ne fait pas tout au même endroit. Il se nourrit ici, digère là, dort ailleurs. Une protection posée sur le lieu du goûter dérange dix minutes ; la même, posée sur le lieu du sommeil, change la donne. C’est pourquoi notre **société de dépigeonnage** vous demande d’abord des horaires. L’heure à laquelle vous voyez l’oiseau nous renseigne presque autant que la photo.',
      'Champigny complique joliment l’exercice. La Marne passe des deux côtés de la commune. De grands ensembles se dressent au **Bois-l’Abbé** et aux **Mordacs**, tandis que près d’un logement sur trois est une maison. Le même couple peut donc relier une pelouse, un toit de tour et une gouttière de pavillon. Balcons, fenêtres, cours, façades et toitures : nous pouvons agir sur chacune de ces étapes, les deux dernières sur devis.',
      'L’équipe arrive de Saint-Maurice, un jour férié comme un lundi, avec un tarif unique. Votre carnet révèle aussi parfois des visiteurs qui ne volent pas : crottes au pied du mur, sac percé, course nocturne. Voyez alors nos conseils pour les [rats à Champigny-sur-Marne](/deratisation/champigny-sur-marne) ou les [puces à Champigny-sur-Marne](/puces/champigny-sur-marne), que des animaux de passage peuvent apporter.',
    ],
  },
  chiffres: [
    { valeur: '43,5 %', texte: 'des résidences principales de Champigny datent de 1946 à 1970 : l’époque des barres, des loggias et des toits-terrasses.', source: INSEE },
    { valeur: '10 424', texte: 'maisons en face de 23 074 appartements. Un même carnet d’observation sert dans les deux cas, seule la hauteur change.', source: INSEE },
    { valeur: '7 à 8', texte: 'nichées possibles en un an pour un couple de bisets : attendre la saison suivante n’est pas une méthode.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes annuelles au plus par individu, d’après la Ville de Paris. Le dépôt le plus épais se cherche sous le dortoir, pas sous la mangeoire.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Champigny-sur-Marne : cinq postes d’observation, du plateau à la rivière',
    intro: 'Selon l’endroit où vous habitez, la bonne heure et le bon angle de vue ne sont pas les mêmes. Installez-vous, voici où regarder.',
    zones: [
      {
        nom: 'Le Bois-l’Abbé, au pied de la tour',
        texte: 'La tour Rodin, construite en **1968**, domine le quartier. Ses façades superposent des dizaines de lignes identiques, et l’œil s’y perd. Un repère simple suffit : comptez les étages depuis le hall, puis les fenêtres depuis l’angle. « Huitième étage, troisième fenêtre depuis la gauche » est une information exploitable. Le soir, l’étage où les oiseaux rentrent est celui qu’il faut nous signaler.',
        photo: photoVille('champigny-sur-marne', 'tour-rodin-bois-l-abbe.jpg', 'La tour Rodin et les immeubles du quartier du Bois-l’Abbé à Champigny-sur-Marne', 'La **tour Rodin** au Bois-l’Abbé : sur une façade aussi régulière, un repère d’étage vaut une adresse.', 'Siciliathisma', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Rodin.png'),
      },
      {
        nom: 'Les maisons de brique, derrière les murets',
        texte: 'Des murs rouges, une souche haute, un jardin de façade : la **rue Proudhon** offre un bel exemple de ces rangées. Le matin, regardez la cheminée et le faîtage, premiers endroits touchés par le soleil. Un oiseau qui s’y réchauffe ne niche pas forcément chez vous. Celui qui disparaît sous la rive et ne ressort pas a trouvé une entrée. Notez de quel côté, et si les deux adultes se relaient.',
        photo: photoVille('champigny-sur-marne', 'maisons-brique-rue-proudhon.jpg', 'Des maisons de brique rouge à hautes cheminées rue Proudhon à Champigny-sur-Marne', 'La **rue Proudhon** : une cheminée au soleil attire le regard, mais c’est sous la rive que l’on niche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Proudhon_-_Champigny-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville et les Coteaux',
        texte: 'Commerces, mairie, circulation : à midi, des miettes tombent et les oiseaux peuvent descendre au sol. C’est l’heure où l’on se trompe le plus, car un pigeon qui déjeune n’est pas un pigeon qui habite là. Remontez du regard jusqu’à la **corniche et aux appuis** des façades voisines. Revenez à la fermeture des magasins. Ceux qui restent sur le rebord quand la rue se vide sont les véritables occupants de l’immeuble.',
        photo: photoVille('champigny-sur-marne', 'hotel-de-ville.jpg', 'La longue façade claire à fenêtres alignées de l’hôtel de ville de Champigny-sur-Marne', 'L’**hôtel de ville** : des appuis de fenêtre alignés sur trois niveaux, donc autant à surveiller depuis la rue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Champigny_Marne_8.jpg'),
      },
      {
        nom: 'Cœuilly et le Village Parisien',
        texte: 'Sur le plateau, les rues pavillonnaires entourent un château aux toits d’ardoise, tout en lucarnes et en cheminées. Une maison d’habitation peut présenter les mêmes reliefs, en plus modeste. Le bon poste est **la fenêtre de l’étage**, d’où l’on domine garages et vérandas. Une salissure sur un toit bas trahit un perchoir situé plus haut : une branche, un câble ou votre propre gouttière. Notez l’aplomb avant de nettoyer.',
        photo: photoVille('champigny-sur-marne', 'chateau-de-coeuilly.jpg', 'Le château de Cœuilly à Champigny-sur-Marne, ses toits d’ardoise, ses lucarnes et ses cheminées de brique', 'Le **château de Cœuilly** : ardoise, lucarnes et cheminées, le même genre de relief peut exister, en petit, sur un pavillon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_C%C5%93uilly_-_Champigny-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Les bords de Marne, du Tremblay au Plant',
        texte: 'Entre les promeneurs et les pelouses, les oiseaux passent ici du bon temps, et personne ne doit leur en vouloir. Pour un riverain, l’observation utile a lieu au **crépuscule**. Regardez dans quelle direction part le groupe quand la berge s’assombrit. S’il file vers les arbres, vous avez des ramiers. S’il rejoint votre toit ou celui de la résidence voisine, prenez la photo.',
        photo: photoVille('champigny-sur-marne', 'pont-de-champigny.jpg', 'Une arche et le garde-corps du pont de Champigny sur la Marne', 'Le **pont de Champigny** : à la tombée du jour, suivez des yeux la direction prise par les oiseaux.', 'Lecheminlu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Pont_de_Champigny.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre croquis pour votre carnet : les pigeons de Champigny et leurs indices',
    intro: 'Un dessin maladroit suffit, pourvu qu’il montre le cou de l’oiseau et l’endroit de la tache. Voici les détails qui comptent pour nous.',
    items: [
      {
        nom: 'Croquis 1 : le biset sur son rebord',
        texte: 'Coloriez le corps en gris, le cou en **vert et violet**, et ne mettez pas de blanc sur les côtés. Cet oiseau se tient sur la pierre, la brique, le métal, rarement sur une branche. Dans la nature, il appartient aux falaises. Notez s’ils sont deux et s’ils portent des tiges : c’est le signe qu’un logement est en préparation.',
        photo: { ...PH_BISET, legende: 'Le **biset** en couple : ajoutez dans la marge l’heure à laquelle vous voyez les deux ensemble.' },
      },
      {
        nom: 'Croquis 2 : le ramier dans l’arbre',
        texte: 'Silhouette plus lourde, gorge rose, et surtout une **virgule blanche sur chaque flanc du cou**. Les petits n’en portent pas encore, ce qui prête à confusion. Il se plaît dans les parcs du Plateau et du Tremblay autant que dans les jardins. S’il visite un bac à fleurs, notez-le quand même : l’espèce niche de plus en plus sur les balcons.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** se dessine avec du blanc au cou ; les jeunes, eux, restent unis.' },
      },
      {
        nom: 'Croquis 3 : le nid et sa date',
        texte: 'Trois traits en désordre, deux ovales blancs. La **date du premier œuf aperçu** est l’information la plus précieuse de tout le carnet. Elle permet d’estimer l’éclosion, puis le départ. Pendant ce temps, on ne déplace ni le pot ni les brindilles, car la destruction d’un nid occupé est interdite par le code de l’environnement.',
        photo: { ...PH_NID, legende: 'Deux **œufs dans une jardinière** : écrivez la date, éloignez-vous, envoyez l’image.' },
      },
      {
        nom: 'Croquis 4 : la tache et son contour',
        texte: 'Un cercle bien net annonce un perchoir unique ; une bande allongée, une rangée d’oiseaux. Dessinez la forme **sans vous approcher d’un dépôt sec**. Remué, celui-ci libère des particules capables de transmettre l’ornithose à celui qui les respire. Une salissure récente et limitée s’enlève à l’eau, le reste nous revient.',
        photo: { ...PH_FIENTES, legende: 'Une **accumulation ancienne** : le contour s’observe à distance, le ramassage se fait mouillé.' },
      },
    ],
  },
  local: {
    titre: 'Tenir le carnet des pigeons à Champigny : quatre moments d’une même journée',
    paras: [
      '**Le lever.** Ouvrez le volet doucement et regardez avant de sortir. Un oiseau déjà posé, plumes gonflées, a sans doute passé la nuit là. Un oiseau qui arrive dix minutes plus tard vient en visiteur. Cette distinction oriente tout : au premier, il faut retirer un dortoir ; au second, il suffit parfois de retirer une jardinière vide ou un reste de biscuit.',
      '**La mi-journée.** Les pigeons descendent là où l’on mange. À Champigny, ce peut être une place, un trottoir devant une boulangerie, une berge de la Marne. Ne perdez pas d’encre sur ce chapitre : vous n’y changerez rien, sauf si **la nourriture vient de votre immeuble**. Dans ce cas, inscrivez l’étage et l’heure de la distribution, sans accuser personne. Le gestionnaire saura rappeler la règle.',
      '**La fin d’après-midi.** Les adultes rejoignent leur coin. En façade, suivez la ligne de vol jusqu’à son terme. Un arrêt sur le toit, puis un second sur un balcon plus bas, signifie deux endroits à traiter. L’Insee recense 1 983 logements vacants dans la commune ; si la trajectoire finit devant des volets toujours clos, prévenez le gardien ou le voisin de palier.',
      '**La nuit.** Une lampe de poche braquée depuis votre salon, pas depuis une échelle, montre s’ils sont encore là. Écoutez aussi : un roucoulement sourd vient d’un adulte, des piaillements insistants viennent de petits. Le lendemain, relisez vos quatre notes. **Le lieu qui apparaît matin et soir est celui à protéger.** Les autres peuvent attendre, et votre budget aussi. Un dépigeonnage limité au vrai dortoir se contrôle d’ailleurs plus facilement qu’une façade couverte de matériel.',
    ],
  },
  intervention: {
    titre: 'Du carnet au chantier : le dépigeonnage à Champigny-sur-Marne (94500)',
    etapes: [
      { t: 'Vous transmettez vos notes', x: 'Quelques lignes, une image large, une image serrée. Le premier niveau de prix, **150 € TTC avec installation**, correspond à un balcon ou à un rebord. Toits, façades, cours et grandes terrasses passent par une étude sans frais ; la [page des tarifs](/tarifs/pigeons) explique ce qui fait varier le prix.' },
      { t: 'Nous vérifions sur place', x: 'Les horaires confirment l’hypothèse, l’inspection la valide. Un nid actif suspend la pose. Un simple dortoir permet d’enchaîner. Nous regardons aussi ce que le carnet ne peut pas montrer : solidité du support, accès, écoulement de l’eau.' },
      { t: 'Nous retirons le dépôt', x: 'Arrosage doux, raclage, sacs hermétiques, désinfection, séchage. Le technicien porte une protection respiratoire. Vous, pendant ce temps, gardez les fenêtres proches fermées et les enfants dans une autre pièce.' },
      { t: 'Nous fermons le dortoir', x: 'Filet, pics, fil ou grillage selon la forme des lieux. Reprenez alors votre crayon pendant une semaine. Si un oiseau dort encore au même endroit, la **garantie d’un an** sert exactement à cela : nous revenons modifier la pose.' },
    ],
  },
  cas: {
    titre: 'Cinq pages de carnet à Champigny, et aucune raison d’appeler un exterminateur',
    cas: [
      { t: 'Page 1 : « Présents à 7 h et à 21 h »', x: 'Situation type d’une loggia du Bois-l’Abbé : deux oiseaux y passent la nuit, personne n’y va depuis l’hiver. Le diagnostic tient en un mot, dortoir. Vidage, nettoyage humide, filet sur toute l’ouverture, et le carnet se termine.' },
      { t: 'Page 2 : « Seulement à l’heure du déjeuner »', x: 'Imaginons un rebord de cuisine au-dessus d’une cour. Les pigeons n’y restent qu’un quart d’heure. Une voisine secoue sa nappe deux étages plus haut. Avant de vendre des pics, nous conseillerions de parler à la voisine.' },
      { t: 'Page 3 : « Il entre sous le toit et disparaît »', x: 'Cas imaginé d’une maison de brique : une rive disjointe, des allées et venues à tour de rôle. Ce relais fait penser à une couvaison. Nous contrôlons les combles, attendons le départ des jeunes si besoin, puis grillageons.' },
      { t: 'Page 4 : « Tache ronde sur la véranda »', x: 'Dans cette hypothèse, le perchoir se trouve juste au-dessus, au bout de la gouttière. Laver le verre ne traite que la conséquence. Trois barrettes de pics au bon endroit épargnent la corvée hebdomadaire.' },
      { t: 'Page 5 : « Six oiseaux alignés sur l’enseigne »', x: 'Supposons un commerce du centre, propre le matin, taché à midi. La bande de salissure a la longueur de l’enseigne. La protection aura donc la même, d’un bout à l’autre, sans s’arrêter aux lettres.' },
    ],
  },
  quiPaie: {
    titre: 'Vos notes servent aussi à répartir les frais à Champigny',
    paras: [
      '**Le carnet montre un balcon privatif.** Le nettoyage habituel appartient à celui qui l’occupe, locataire ou non, conformément à la liste des réparations locatives. Quant au filet, un locataire le propose, un propriétaire l’accepte. Datez votre message, joignez deux jours d’observation : la demande paraît tout de suite moins vague.',
      '**Le carnet montre une façade, un toit ou un porche.** Vous sortez du domaine individuel. Dans les résidences sociales, qui logent plus d’un tiers des ménages campinois, le bailleur est l’interlocuteur ; dans une copropriété, c’est le syndic. Plusieurs carnets concordants, remplis par différents étages, dispensent de longues discussions.',
      '**Le carnet montre une maison.** Vous en êtes propriétaire : la décision est immédiate et la dépense vous revient. Vous en êtes locataire : la gouttière accessible et la terrasse sont à votre charge, la réparation du toit ne l’est pas. Les cas intermédiaires sont traités dans [le partage des frais entre bailleur et occupant](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien de jours faut-il observer les pigeons avant de vous appeler ?', a: 'Un seul suffit si vous regardez au lever, le midi et le soir. En présence d’un nid ou d’une infiltration, n’attendez même pas : envoyez la photo telle quelle. Le carnet aide au diagnostic, il ne conditionne pas notre réponse. Une personne âgée ou absente dans la journée peut se contenter de l’observation du soir, la plus parlante des trois.' },
    { q: 'Je vis dans une tour du Bois-l’Abbé, comment vous montrer l’étage ?', a: 'Prenez la façade entière depuis le parvis, puis entourez la fenêtre sur votre téléphone. Ajoutez la photo prise de l’intérieur. Les deux vues réunies évitent de confondre deux loggias semblables.' },
    { q: 'Quel est le tarif d’un dépigeonnage à Champigny-sur-Marne ?', a: 'La base est de **150 € TTC**, avec la pose, pour un balcon ou un rebord. Un toit, une grande terrasse ou une façade entière demandent un chiffrage gratuit. Les critères sont exposés dans [nos prix pigeons](/tarifs/pigeons).' },
    { q: 'Y a-t-il des pigeons partout le long de la Marne ?', a: 'Nous n’avons aucun comptage à vous citer pour Champigny. Une berge attire des oiseaux de plusieurs espèces, ce qui est heureux. Seule compte, pour vous, la présence répétée sur un bâtiment, et cela se vérifie en une journée.' },
    { q: 'Ma maison de brique rouge peut-elle être nettoyée sans trace ?', a: 'La brique absorbe. Un dépôt récent part bien à l’eau et à la brosse, une auréole ancienne peut rester visible. Nous vous disons ce que l’on peut espérer et nous évitons le jet puissant, qui attaque les joints.' },
    { q: 'Mon bailleur demande une preuve : que lui envoyer ?', a: 'Une vue d’ensemble, un gros plan, l’étage, trois dates. Si des voisins ont remarqué la même chose, réunissez vos messages. Demandez qui prend en charge la partie commune et si une pose individuelle est autorisée en attendant.' },
    { q: 'Les futures gares du métro vont-elles déplacer les pigeons du centre ?', a: 'Personne ne peut le prédire. Un chantier modifie les abris d’un secteur, puis de nouveaux bâtiments en créent d’autres. Votre meilleure garantie reste une façade où l’on ne peut ni dormir ni nicher.' },
    { q: 'Pouvez-vous protéger le toit d’un pavillon de Cœuilly ?', a: 'Oui. Nous intervenons nous-mêmes sur les toitures et les façades, sur devis. La hauteur, la pente et le recul disponible dans la rue ou le jardin décident du moyen d’accès, nacelle si besoin.' },
    { q: 'Faut-il tenir le carnet pendant une couvaison ?', a: 'Oui, de loin. Notez la date des œufs, puis celle où vous entendez les petits. Comptez environ cinq semaines entre la naissance et les premiers essais de vol. N’ouvrez pas la fenêtre pour vérifier chaque matin.' },
    { q: 'Que faire si les pigeons changent simplement de balcon ?', a: 'Reprenez l’observation chez le voisin concerné. Quand le balcon d’à côté offre les mêmes conditions, le déplacement est possible. Une protection commune à la colonne se discute alors avec le gestionnaire, et nous pouvons la chiffrer.' },
    { q: 'Le plastique qui brille ou la fausse chouette servent-ils à quelque chose ?', a: 'Inscrivez dans votre carnet le jour de la pose et le jour du retour des oiseaux : la réponse apparaît seule. Un objet immobile finit par faire partie du décor. Un obstacle, lui, continue d’empêcher l’atterrissage.' },
    { q: 'Est-il permis d’arroser un pigeon pour le faire partir ?', a: 'Un oiseau adulte s’en va quand on ouvre la fenêtre, inutile d’aller plus loin. Près d’un nid occupé, n’essayez rien qui puisse le faire abandonner ou l’abîmer. L’eau sert à nettoyer, pas à chasser.' },
    { q: 'Quel masque porter pour enlever quelques fientes ?', a: 'Un FFP2, avec des gants jetables, en humidifiant bien. Lavez-vous les mains ensuite. Dès qu’il s’agit d’une couche épaisse, ou si vous avez une santé fragile, renoncez. Notre article sur [les dangers des fientes](/blog/fientes-de-pigeon-dangers-nettoyage) fixe la limite.' },
    { q: 'Le filet résiste-t-il au vent du plateau ?', a: 'Un filet lâche bat et s’use, un filet tendu laisse passer l’air. Le câble et les attaches sont donc choisis en fonction de l’exposition. Après une tempête, regardez s’il reste plan, et prévenez-nous dans le cas contraire.' },
    { q: 'Peut-on installer des pics au-dessus d’une porte d’immeuble ?', a: 'Oui, hors de portée des mains et avec l’accord du gestionnaire. La fixation se contrôle, car rien ne doit pouvoir tomber sur un passant. Un bord d’auvent très bas appelle plutôt une autre solution, que nous cherchons avec vous sur photo.' },
    { q: 'Une personne de la résidence nourrit les pigeons chaque soir, que dit la règle ?', a: 'Le règlement sanitaire départemental, article 120, interdit ces distributions quand elles attirent les pigeons, y compris dans une cour privée. Relevez les heures, sans filmer la personne, et confiez vos notes au gardien ou au syndic.' },
    { q: 'La mairie de Champigny peut-elle poser un filet chez moi ?', a: 'Non, un logement privé n’entre pas dans ses attributions. Elle reçoit les signalements qui touchent un square, une école ou une rue. Pour votre balcon, adressez-vous au propriétaire ; pour l’immeuble, à celui qui le gère.' },
    { q: 'J’ai aussi vu des petites bêtes près du nid, est-ce lié ?', a: 'C’est possible : un nid délaissé héberge des acariens ou des larves qui se nourrissent de plumes. Gardez un spécimen dans un sachet fermé. Si les boutons apparaissent la nuit, contrôlez aussi le lit et lisez [punaises de lit à Champigny-sur-Marne](/punaises-de-lit/champigny-sur-marne).' },
    { q: 'Dans quelles communes proches vous déplacez-vous ?', a: 'Joinville-le-Pont, Nogent-sur-Marne, Le Perreux-sur-Marne, Bry-sur-Marne, Villiers-sur-Marne, Chennevières-sur-Marne et Le Plessis-Trévise. De l’autre côté de l’eau, une page présente le [dépigeonnage à Saint-Maur-des-Fossés](/depigeonnage/saint-maur-des-fosses). Le [service régional](/services/pigeons) couvre toute l’Île-de-France.' },
    { q: 'Sous quelle forme envoyer mes observations ?', a: 'Un message WhatsApp au **07 68 07 72 19** convient : « matin deux, midi zéro, soir deux, nid non vu ». Joignez les images. Au téléphone, lisez simplement vos notes. La réponse et le devis ne vous engagent pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Champigny-sur-Marne', 'Marne, conseils de quartier, tour Rodin, maisons et logements sociaux'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Champigny-sur-Marne (94500) : la page de garde du carnet',
      points: [
        '**Matin et soir au même endroit** : c’est là qu’il dort.',
        '**À midi seulement** : cherchez la nourriture avant la protection.',
        '**Deux adultes qui se relaient** : soupçonnez des œufs.',
        '**Date de la ponte** : à écrire en grand, elle fixe le calendrier.',
        '**Étage et numéro de fenêtre** : indispensables dans une tour.',
        '**Salissure sèche** : on dessine, on ne gratte pas.',
        '**Devis gratuit**, balcon ou rebord dès 150 € TTC pose comprise ([barème des pigeons](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Les statistiques de cette page se vérifient : logement auprès de l’Insee, biologie dans les encyclopédies, salissures auprès de la Ville de Paris. Pour comparer votre carnet à un cas réel, lisez [le récit d’un balcon envahi](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Votre croquis montre un oiseau minuscule, ou un nid maçonné en boue ? Stop : hirondelles, martinets et moineaux sont protégés, et leur nid reste ouvert. [L’outil pour reconnaître un nuisible](/identifier-nuisible) vous évitera une erreur.',
    methodes: {
      titre: 'Traitement anti-pigeons à Champigny : traduire vos notes en matériel',
      intro: 'À chaque observation son remède. Lisez la première ligne qui ressemble à votre situation, puis envoyez-nous la photo qui va avec.',
      items: [
        { t: '« Il entre et s’installe » : le filet', x: 'Un creux occupé réclame une paroi. Le filet couvre l’ouverture entière, câble compris, en bas comme en haut. Il convient à une loggia de tour comme à une petite cour du centre.' },
        { t: '« Il se tient debout au bord » : les pics', x: 'Un support mince et ferme s’équipe en inox. On calcule la profondeur utile, pas seulement la longueur. Une place laissée derrière la rangée sera adoptée dès le lendemain.' },
        { t: '« Il se pose sur la barre » : le fil', x: 'Quand la rambarde sert de simple escale, un câble mince la rend instable. Ce traitement léger garde la vue dégagée et convient aux garde-corps ajourés.' },
        { t: '« Il passe sous les tuiles » : le grillage', x: 'L’accès aux combles se ferme par une maille métallique qui laisse circuler l’air. La seule question avant la pose : reste-t-il quelqu’un à l’intérieur ?' },
        { t: '« Il est parti, la saleté demeure » : le nettoyage', x: 'Même sans oiseau, un dépôt doit être retiré selon la méthode humide, puis la surface désinfectée. Ce traitement peut se commander seul, après un déménagement par exemple.' },
      ],
    },
    pourquoi: {
      titre: 'Une équipe de dépigeonnage qui lit vos observations à Champigny',
      items: [
        { t: 'Vos notes comptent', x: 'Vous vivez sur place, nous ne voyons les lieux qu’un moment. Ce que vous avez vu à l’aube oriente mieux le devis qu’une visite à quinze heures.' },
        { t: 'Un diagnostic avant un produit', x: 'S’il suffit de fermer une poubelle ou de retirer un bac, nous le dirons. La pose ne vient qu’en réponse à un lieu occupé.' },
        { t: 'Tours et pavillons', x: 'Façade d’immeuble, toiture de maison, balcon, cour : notre équipe fait les quatre, sur devis dès que la hauteur entre en jeu.' },
        { t: 'Une limite claire', x: 'Nous n’utilisons ni appât, ni capture, ni animal dressé. Le lieu devient impraticable, le pigeon poursuit sa vie ailleurs.' },
        { t: 'Un prix lisible', x: 'Nettoyage, matériel, accès : le devis dit ce qui est compris. Le week-end n’y ajoute pas de ligne.' },
        { t: 'Un après-vente simple', x: 'Pendant douze mois, une observation nouvelle au même endroit suffit à nous faire réexaminer la pose.' },
      ],
    },
    attente: {
      titre: 'Avant le dépigeonnage à Champigny : que noter, que ranger, que laisser ?',
      faire: [
        'Inscrire **trois horaires** : lever, déjeuner, coucher du soleil.',
        'Ramasser les **tiges isolées** tant qu’il n’y a pas d’œuf.',
        'Entourer la **bonne fenêtre** sur la photo de la façade.',
        'Rentrer **coussins et jouets** posés sous le perchoir.',
        'Interroger le **voisin du dessus** sur ce qu’il voit.',
      ],
      eviter: [
        'Déranger l’oiseau **toutes les heures** pour l’observer de près.',
        'Escalader un **muret ou un garage** pour une photo.',
        'Laver la tache avant d’avoir **noté sa forme**.',
        'Vider un cendrier ou des **miettes par la fenêtre**.',
        'Poser des **pièges ou de la colle**, cruels et inutiles.',
      ],
      note: 'Si votre carnet ne contient que des sons, sans oiseau visible, ouvrez [notre guide d’écoute des faux plafonds](/blog/bruits-faux-plafond-quel-animal) : l’heure du bruit y sert aussi d’indice.',
    },
    tarifsIntro: 'Un carnet précis évite de payer un dépigeonnage trop large : si un seul rebord sert de dortoir, un seul rebord sera chiffré. La hauteur, la longueur et l’état du mur font le reste.',
    garantie: {
      titre: 'Dépigeonnage garanti un an : rouvrez le carnet après la pose',
      paras: [
        'Reprenez les mêmes horaires les jours suivants. « Matin zéro, soir zéro » : la protection fonctionne. « Matin un, sur la rambarde » : il hésite encore, laissez passer quelques jours. « Soir deux, derrière le filet » : téléphonez, il existe un passage et nous viendrons **le supprimer** dans le cadre de la garantie.',
        'Au-delà des premières semaines, une note par saison suffit. Regardez la tension du filet, la propreté des pics, l’état du mur autour des fixations. Rangez le carnet avec le devis : si vous déménagez, le prochain occupant saura ce qui a été posé et pourquoi.',
      ],
    },
    pros: {
      titre: 'Dépigeonnage pour les professionnels de Champigny : faites remplir le carnet par votre équipe',
      intro: 'Un gardien, un responsable de magasin ou un agent d’entretien voit des choses qui échappent au siège. Trois jours de notes dessinent une carte utile.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Chaque gardien relève les étages touchés aux mêmes heures. Le croisement fait ressortir les colonnes à traiter en premier et les loggias inhabitées.' },
        { t: 'Commerces de bouche', x: 'Notez l’arrivée des livraisons et la sortie des déchets. Si les oiseaux suivent cet horaire, l’organisation compte autant que les pics de l’enseigne.' },
        { t: 'Écoles et salles de sport', x: 'Le préau s’observe pendant une récréation, puis après la sortie. La pose se programme hors présence du public, un samedi au besoin.' },
        { t: 'Syndics de copropriété', x: 'Une demande documentée se vote plus facilement. Nous chiffrons la partie commune et les balcons séparément. Voir [le service aux copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Cinq lignes à relire chaque saison pour garder les pigeons dehors',
      items: [
        { t: '« Rien ne dort sur le balcon »', x: 'Ni matelas roulé, ni étagère bancale, ni pots empilés. Le mobilier que l’on utilise se déplace, celui que l’on oublie devient un abri.' },
        { t: '« Le toit a été regardé »', x: 'Depuis la rue, deux fois l’an, avec la photo précédente en main. Une différence de couleur sous la rive saute aux yeux.' },
        { t: '« Les restes sont à la poubelle »', x: 'Un couvercle fermé et une nappe secouée dans l’évier. Vous privez aussi [les rongeurs du quartier](/blog/nourrir-oiseaux-pigeons-attire-rats) d’un repas facile.' },
        { t: '« Le voisin est au courant »', x: 'Deux balcons surveillés valent mieux qu’un. Échangez vos numéros avant les vacances et regardez chacun celui de l’autre.' },
        { t: '« Les fixations tiennent »', x: 'Une pression légère du doigt sur l’attache accessible, un regard sur les autres. Ce qui bouge en automne tombe en hiver.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Champigny-sur-Marne (94500) : posez le crayon, appelez',
      paras: [
        'Certains faits ne s’observent pas, ils se signalent : eau qui coule le long d’un mur à cause d’un conduit bouché, oiseau pris dans une maille, fientes tombant dans un local alimentaire, hall devenu patinoire. Dans ces cas d’**urgence**, interdisez l’accès à la zone et joignez-nous sans tenir de carnet.',
        'Numéro unique : **07 68 07 72 19**, y compris les jours fériés, au prix de la semaine. Commencez par le mot urgence, puis l’étage. Un nid occupé ne sera pas retiré, même dans la précipitation. Pour un animal blessé, contactez un centre de soins habilité.',
      ],
    },
    mairieNote: 'La **mairie de Champigny-sur-Marne** répond des squares, des rues et des équipements communaux. Au **Bois-l’Abbé** comme aux **Mordacs**, un immeuble se signale à son bailleur ; une maison relève de son **propriétaire**. Joignez vos horaires, ils sont plus parlants qu’une plainte.',
  },
}

export default fiche
