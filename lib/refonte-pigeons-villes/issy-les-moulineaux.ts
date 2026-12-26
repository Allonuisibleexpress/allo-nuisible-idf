// Dépigeonnage à Issy-les-Moulineaux (26/12/2026). Angle : la descente du Fort à la Seine, architectures récentes et toits-terrasses vus d’en haut.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/issy-les-moulineaux.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('92040', 'Issy-les-Moulineaux')
const INSEE = { label: 'Insee, dossier complet, Issy-les-Moulineaux (92040) : époque de construction et types de logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92040' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Depuis les hauteurs du Fort, on voit ce que les immeubles du bas ne montrent jamais : leurs toits. C’est aussi le point de vue des pigeons. À Issy-les-Moulineaux, ville en pente aux constructions récentes, nous partons d’en haut, du toit-terrasse, puis nous descendons vers les loggias, les casquettes de béton et les entrées, pour nettoyer et fermer chaque refuge en douceur.',
  societe: {
    titre: 'Société de dépigeonnage à Issy-les-Moulineaux (92130) : lire la ville de haut en bas',
    paras: [
      'On croit parfois qu’un immeuble neuf est à l’abri. Il n’a ni corniche moulurée ni lucarne, donc rien pour les oiseaux. C’est oublier l’architecture d’aujourd’hui : **loggias en creux, casquettes au-dessus des baies, brise-soleil, garde-corps pleins, terrasses en gradins**. Une forme épurée reste une forme, et un renfoncement de béton ressemble plus à une grotte qu’une façade ancienne bien lisse.',
      'Issy ajoute un second ingrédient, son **fort dénivelé** entre les bords de Seine et les Hauts d’Issy. D’une rue haute, on surplombe la toiture de la résidence suivante. L’occupant du dernier étage peut ainsi découvrir des dépôts qu’il ne soupçonnait pas, grâce à un voisin placé plus haut. Notre **société de dépigeonnage** exploite cette pente : une photo prise d’en haut vaut un premier repérage.',
      'Nos techniciens s’occupent des balcons et des fenêtres, et montent aussi sur les **toitures et le long des façades**, sur devis. Ils arrivent de Saint-Maurice, week-ends et soirées compris, sans supplément. Pour les autres habitants indésirables des jardins et des parkings, reportez-vous aux pages [dératisation à Issy-les-Moulineaux](/deratisation/issy-les-moulineaux) et [fourmis à Issy-les-Moulineaux](/fourmis/issy-les-moulineaux).',
    ],
  },
  chiffres: [
    { valeur: '18,2 %', texte: 'des résidences principales d’Issy bâties avant 2021 l’ont été depuis 2006, à l’époque des loggias, des terrasses et des toits plats.', source: INSEE },
    { valeur: '93,2 %', texte: 'des logements sont des appartements. Le toit est donc une affaire collective, qu’un seul occupant ne peut trancher.', source: INSEE },
    { valeur: '7 à 8', texte: 'couvées par an au plus pour le biset, capable de reprendre un nid ancien. Une terrasse sans visite lui laisse le temps de recommencer.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes par an et par oiseau, au maximum, indique la Ville de Paris, avec un effet connu sur les évacuations d’eau : elles se bouchent.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Issy-les-Moulineaux : du Fort au fleuve, cinq paliers à inspecter',
    intro: 'Suivez la pente avec nous. À chaque niveau, une époque de construction, et un détail d’architecture qui peut servir de dortoir.',
    zones: [
      {
        nom: 'Premier palier, le Fort et les Hauts d’Issy',
        texte: 'L’ancien fort est devenu un écoquartier, achevé en 2013, avec des résidences claires, des cheminements plantés et des **balcons aux volumes décalés**. Quand un balcon avance et que le suivant recule, le dessous du premier forme un plafond pour le second. L’oiseau y gagne un coin sec. Nous fermons ces décrochements par un filet coupé sur gabarit, en laissant la façade lisible et les plantations à leur place.',
        photo: photoVille('issy-les-moulineaux', 'ecoquartier-fort-d-issy.jpg', 'Un chemin planté entre des clôtures de bois et des résidences récentes à balcons, écoquartier du Fort d’Issy-les-Moulineaux', 'L’**écoquartier du Fort** : des balcons en avancée, de la verdure au pied, et un horizon ouvert sur les toits du bas.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Fort_d%27Issy-les-Moulineaux_(34984409671).jpg'),
      },
      {
        nom: 'Deuxième palier, les résidences entourées de jardins',
        texte: 'À flanc de ville, des ensembles d’appartements s’ouvrent sur des pelouses, comme autour du parc de la Ferme. Les arbres montent à la hauteur des premiers balcons : **le ramier est à un saut de branche**. Avant de protéger, il faut donc savoir qui vient. Un biset vise la loggia, un ramier vise la jardinière. Le traitement s’en déduit : le filet répond aux deux, les pics à un seul.',
        photo: photoVille('issy-les-moulineaux', 'parc-de-la-ferme.jpg', 'Le parc de la Ferme à Issy-les-Moulineaux, arbres et bancs au pied d’immeubles à balcons', 'Le **parc de la Ferme** : entre la cime des arbres et le premier balcon, quelques mètres seulement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ferme_-_Issy-les-Moulineaux_(FR92)_-_2023-08-29_-_1.jpg'),
      },
      {
        nom: 'Troisième palier, le Centre-ville et Corentin-Celton',
        texte: 'Le quartier le plus dense mêle des immeubles anciens et l’îlot récent Issy Cœur de Ville. On passe en quelques pas d’un **bandeau de pierre à une terrasse d’angle vitrée**. Sur l’ancien, l’enjeu est la salissure acide, à retirer sans frotter à sec. Sur le neuf, c’est l’étanchéité et les joints, qu’aucune vis ne doit traverser sans accord. Deux chantiers voisins peuvent ainsi n’avoir aucun matériel en commun.',
        photo: photoVille('issy-les-moulineaux', 'hotel-de-ville.jpg', 'La mairie d’Issy-les-Moulineaux, façades claires à fenêtres cintrées, bandeau et corniche', 'La **mairie d’Issy** : un bandeau horizontal à mi-hauteur, une corniche en haut, deux lignes à suivre sur le bâti ancien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Issy_Moulineaux_1.jpg'),
      },
      {
        nom: 'Quatrième palier, le Val de Seine et ses bureaux',
        texte: 'Façades vitrées, étages en retrait, entrées sous auvent : le quartier d’affaires joue sur les horizontales. Les traces blanches y sont d’autant plus visibles que tout est **lisse et réfléchissant**. On ne protège pas le verre, on protège la ligne qui le surmonte. Un relevé depuis la terrasse la plus haute repère en une fois les points salis des niveaux inférieurs. Le gestionnaire choisit ensuite l’ordre des travaux.',
        photo: photoVille('issy-les-moulineaux', 'val-de-seine.jpg', 'Les immeubles de bureaux vitrés du Val de Seine à Issy-les-Moulineaux, avec étages en retrait', 'Le **Val de Seine** : des bandeaux continus à chaque étage et des sommets en retrait, invisibles du trottoir.', 'Metropolitan', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Val_de_Seine.jpg'),
      },
      {
        nom: 'Dernier palier, le petit bras de Seine',
        texte: 'Tout en bas, des péniches, des quais et des immeubles à **terrasses étagées** regardent l’île Saint-Germain. Une terrasse en gradins, c’est le toit du voisin du dessous devenu jardin. Les fientes de l’un peuvent tomber sur les transats de l’autre. La protection se décide alors à deux : une ligne de pics sur l’acrotère, un filet au droit des renfoncements, et une évacuation d’eau que l’on garde dégagée.',
        photo: photoVille('issy-les-moulineaux', 'petit-bras-de-seine.jpg', 'Le petit bras de la Seine à Issy-les-Moulineaux, ses péniches et ses immeubles à terrasses étagées', 'Le **petit bras de Seine** : au bout de la descente, des péniches et des terrasses en escalier.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Petit_Bras_de_Seine_@_Issy-les-Moulineaux_@_Paris_(30184037683).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Sur la terrasse, dans l’arbre, au fond de la loggia : quatre indices à lire à Issy-les-Moulineaux',
    intro: 'La pente permet de voir les oiseaux de dos, d’en haut, posés sur un toit. C’est l’occasion de croiser plusieurs indices au lieu d’un seul.',
    items: [
      {
        nom: 'Le biset, amateur de béton brut',
        texte: 'Une paroi verticale et un creux horizontal : l’architecture contemporaine reproduit sans le vouloir la **falaise d’origine** de cet oiseau. Il apprécie le plat d’un acrotère pour observer, le fond d’une loggia pour dormir. Vu d’en haut, c’est un oiseau gris, sans tache claire au cou. Sa constance surprend : il préférera un coin connu à un coin meilleur.',
        photo: { ...PH_BISET, legende: 'Un **couple de bisets** : là où l’un se pose, l’autre arrive dans la minute.' },
      },
      {
        nom: 'Le ramier, jardinier malgré lui',
        texte: 'Large, lent au décollage, avec deux **plages blanches au cou** chez l’adulte. Les coteaux plantés et l’île Saint-Germain lui conviennent. Une terrasse végétalisée au dernier étage aussi, puisqu’il niche de plus en plus en bac. S’il choisit l’olivier de votre balcon, c’est un compliment pour vos plantes, et quelques semaines de patience pour vous.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier et ses petits** : l’adulte seul porte la marque blanche, utile pour ne pas se tromper.' },
      },
      {
        nom: 'Le nid au bord de l’évacuation',
        texte: 'Sur un toit plat, les brindilles s’accumulent là où l’eau s’en va : contre la crapaudine, dans un angle. Un nid à cet endroit retient la pluie. La tentation est grande de l’enlever sur-le-champ. S’il contient des œufs ou des petits, **la loi l’interdit**, et il faut plutôt surveiller le niveau d’eau en attendant leur départ.',
        photo: { ...PH_NID, legende: 'Des **œufs dans un nid sommaire** : posé près d’une évacuation, il demande une surveillance, pas un retrait.' },
      },
      {
        nom: 'La fiente, visible sur le verre, cachée sur le toit',
        texte: 'Une goutte sur une vitre alerte en une heure. Une couche sur une terrasse inaccessible peut vieillir longtemps sans témoin. Sèche, elle se réduit en **fines particules** au premier coup de pelle, et peut transmettre l’ornithose à qui les inhale. Le dépigeonnage d’un toit commence donc par un arrosage doux, jamais par un balai.',
        photo: { ...PH_FIENTES, legende: 'Une **accumulation ancienne** : ce que l’on trouve quand un toit n’a pas été visité depuis longtemps.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un immeuble récent d’Issy-les-Moulineaux peut plaire aux pigeons',
    paras: [
      'Dessinez une loggia de profil. Vous obtenez un U couché : un sol, un fond, un plafond. Ajoutez un garde-corps plein, et l’intérieur devient **invisible de la rue**. Pour l’occupant, c’est de l’intimité. Pour un oiseau, c’est la même chose. Ajoutez encore une jardinière intégrée laissée vide, et l’on tient un lieu de ponte clé en main, sans qu’aucune erreur n’ait été commise par l’architecte.',
      'Regardez ensuite les **casquettes**, ces petites avancées au-dessus des fenêtres. Elles protègent du soleil. Leur face supérieure, plate, ne se voit d’aucun logement, sauf de celui du dessus. Si vos vitres se couvrent de traces sans que vous voyiez jamais d’oiseau, montez d’un étage et demandez à regarder. L’explication peut tenir dans cette bande étroite.',
      'Le toit-terrasse mérite un paragraphe à lui seul. On y trouve un relevé d’étanchéité, un bord que l’on appelle l’**acrotère**, des sorties d’air, parfois un tapis de végétation. Entre deux contrôles, personne n’y met les pieds. Un oiseau, lui, peut y venir chaque matin. Demander au syndic la date de la dernière visite est une question simple, qui fait parfois avancer le sujet plus vite qu’une pétition.',
      'Reste la pente, dont on peut tirer parti. Si vous habitez en contrebas, sollicitez une vue depuis la rue supérieure ou un étage élevé. Si vous habitez en haut, prévenez la résidence du dessous quand vous apercevez un nid sur son toit. Ce coup d’œil gratuit peut lui épargner un **dégât des eaux** à l’automne. L’entraide, à Issy, a une altitude.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Issy-les-Moulineaux (92130) : on commence par le sommet',
    etapes: [
      { t: 'La vue plongeante', x: 'Envoyez ce que vous voyez de plus haut que l’immeuble, si c’est possible, et une image de l’endroit sali. Un balcon ou un rebord : **150 € TTC en prix de départ**, pose incluse. Une terrasse, une toiture, une façade : montant fixé par devis gratuit, voir [combien coûte un dépigeonnage](/tarifs/pigeons).' },
      { t: 'L’examen des supports', x: 'Béton peint, métal laqué, verre, membrane d’étanchéité : chacun accepte ou refuse une fixation. Nous le déterminons avant de choisir entre collage, serrage et ancrage. Une membrane ne se perce pas.' },
      { t: 'Le nettoyage du haut vers le bas', x: 'Toit, puis casquette, puis balcon. Dans l’autre sens, on salirait ce que l’on vient de laver. Tout se fait **à l’humide**, avec masque, gants et combinaison ; la désinfection clôt cette étape.' },
      { t: 'La fermeture et l’essai', x: 'Filet, pics, fil ou grillage prennent place. On vérifie que les portes coulissent, que l’eau s’évacue et que rien ne vibre. L’installation est **garantie douze mois**, avec retour de l’équipe si un oiseau la contourne.' },
    ],
  },
  cas: {
    titre: 'Pas d’exterminateur de pigeons à Issy-les-Moulineaux : cinq scénarios et la réponse adaptée',
    cas: [
      { t: 'La loggia au garde-corps plein', x: 'Situation type : depuis le salon, on ne voit que le ciel. En ouvrant pour arroser, on trouve deux œufs au ras du sol. La pose attend. Un rideau tiré, une porte condamnée, et l’on fixe un rendez-vous après l’envol pour nettoyer et tendre un filet au-dessus du garde-corps.' },
      { t: 'La terrasse en gradins', x: 'Imaginons deux voisins, l’un au cinquième, l’autre au quatrième en avancée. Le premier a les oiseaux, le second a les taches. Un seul devis traite l’acrotère du haut et le sol du bas. Chacun paie sa part, et personne n’accuse plus personne.' },
      { t: 'Le brise-soleil du plateau de bureaux', x: 'Dans ce cas imaginé, des lames horizontales servent de barreaux d’échelle. Couvrir chaque lame serait absurde. On repère les deux ou trois niveaux où l’oiseau se tient vraiment, on y tend un fil, et l’on observe avant d’étendre.' },
      { t: 'Le toit planté', x: 'Scénario : une couverture végétale, un nid près d’une sortie d’eau, vide depuis des semaines. Nous l’ôtons, dégageons la grille, puis protégeons le bord où l’oiseau se tenait. La végétation, elle, n’a pas à être arrachée.' },
      { t: 'La péniche et son taud', x: 'Exemple imaginé : une bâche tendue, un toit de cabine tiède, des visites à l’aube. Une péniche bouge et ne se perce pas à la légère. On étudie sur photo si des pics ou un filet sont envisageables, et l’on ne promet rien tant que le support n’a pas été vu.' },
    ],
  },
  quiPaie: {
    titre: 'Balcon privatif, toit commun, immeuble neuf : qui finance à Issy-les-Moulineaux ?',
    paras: [
      '**Le balcon et la loggia.** L’usage est privé, la structure ne l’est pas toujours. Vous nettoyez, vous rangez, vous payez en principe la protection de votre espace. Mais une cheville dans le béton de façade peut nécessiter un accord. Lisez votre règlement de copropriété à la page « aspect extérieur » avant de choisir la couleur du filet.',
      '**Le toit-terrasse et la façade.** Ce sont, sauf exception, des parties communes. Le syndic commande, la charge se répartit. Dans une résidence récente, demandez-lui aussi si des **garanties de construction** sont encore en cours : une fixation dans l’étanchéité pourrait compliquer un recours. C’est une raison supplémentaire de ne rien percer sans avis.',
      '**L’appartement loué.** Le locataire tient sa terrasse propre et le bailleur décide des équipements durables. Si le propriétaire est lui-même un organisme, passez par son service technique, photos et étage à l’appui. Le partage des frais, cas par cas, est décrit dans [notre guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon immeuble d’Issy a moins de quinze ans : pourquoi des pigeons s’y installent-ils ?', a: 'L’âge ne compte pas, la forme si. Loggias profondes, casquettes et terrasses peu visitées reproduisent les creux d’une paroi. Un bâtiment neuf peut donc convenir autant qu’un ancien. La protection se conçoit simplement avec d’autres fixations.' },
    { q: 'Peut-on poser une protection sur un toit-terrasse sans abîmer l’étanchéité ?', a: 'Oui, en évitant la membrane. Les attaches se placent sur l’acrotère, un garde-corps ou un élément autorisé par le syndic. Si aucun support ne convient, nous le disons au lieu d’improviser. Cette étude précède toujours le chiffrage.' },
    { q: 'À combien s’élève un dépigeonnage à Issy-les-Moulineaux ?', a: 'Au minimum à **150 € TTC**, pour un balcon ou un rebord avec la pose. Les toits, façades et grandes terrasses sont étudiés sur devis gratuit. Vous trouverez les critères qui font varier le prix sur la page [tarifs](/tarifs/pigeons).' },
    { q: 'J’habite en contrebas du Fort et je ne vois pas mon toit : comment savoir s’il est occupé ?', a: 'Demandez une photo à une personne logée plus haut, ou prenez-la depuis une rue supérieure en zoomant. Autres signes : eau qui stagne après la pluie, plumes dans une descente, traînées sur la partie haute de la façade.' },
    { q: 'Les bureaux du Val de Seine peuvent-ils faire traiter une façade vitrée ?', a: 'Oui. L’intervention porte sur les bandeaux, auvents et retraits, pas sur le vitrage lui-même. L’accès, nacelle si besoin, est défini avec le gestionnaire. Précisez les horaires d’occupation et les règles de sécurité du site dès la demande.' },
    { q: 'Ma résidence donne sur le parc de la Ferme : est-ce le parc qu’il faut traiter ?', a: 'Non. Les oiseaux y ont leur place et l’espace public n’est pas de notre ressort. On agit sur le bâtiment, là où ils dorment ou nichent. Éviter de nourrir sous les fenêtres reste la meilleure contribution des riverains.' },
    { q: 'Puis-je protéger une péniche du petit bras de Seine ?', a: 'Cela se regarde au cas par cas. Le support bouge, l’humidité est constante et les ouvertures doivent rester libres. Envoyez des photos du toit, du taud et des garde-corps. Nous vous dirons franchement si une solution tenable existe.' },
    { q: 'Quelle couleur de filet choisir sur une façade blanche ?', a: 'Contre toute attente, une teinte claire n’est pas toujours la plus discrète : devant une loggia sombre, une maille foncée se perd mieux. Le règlement de copropriété peut trancher à votre place. Demandez-le avant la commande.' },
    { q: 'Comment empêcher un pigeon de pondre dans ma jardinière intégrée ?', a: 'Ne la laissez pas nue. Plantez serré, posez des galets lourds ou un grillage à plat sur la terre. Si des tiges apparaissent malgré tout, réagissez avant la ponte, car ensuite [le nid ne peut plus être déplacé](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Combien de semaines dure une nichée ?', a: 'Pour le biset, comptez entre seize et dix-neuf jours de couvaison, puis environ cinq semaines avant les premiers vols. Soit près de deux mois au pire, bien moins si les petits sont déjà nés. Une photo permet d’estimer où l’on en est.' },
    { q: 'La copropriété tarde à répondre : que puis-je faire seul ?', a: 'Votre balcon peut être protégé sans attendre le toit, dans les limites du règlement. Continuez en parallèle à documenter le reste, avec des dates. Un dossier de six photos sur deux mois pèse davantage qu’un courriel isolé.' },
    { q: 'Existe-t-il un répulsif efficace à vaporiser ?', a: 'Nous n’en utilisons pas. Dehors, la pluie et le soleil effacent vite ce type de produit, et l’oiseau motivé passe outre. Une barrière physique reste en place par tous les temps. C’est moins spectaculaire à acheter, plus logique à long terme.' },
    { q: 'Le jet d’eau du jardin peut-il servir à nettoyer une terrasse ?', a: 'À faible pression, pour humidifier avant de ramasser, oui. À pleine puissance, non : il disperse les fientes et peut inonder le voisin du dessous. Suivez l’ordre donné dans [ce guide de nettoyage](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Quels symptômes doivent alerter après avoir nettoyé des fientes ?', a: 'Fièvre, toux ou fatigue inhabituelle dans les jours ou semaines qui suivent justifient un avis médical. Dites au médecin que vous avez respiré des poussières de fientes. L’ornithose est une piste à laquelle il pensera plus vite.' },
    { q: 'Les pigeons abîment-ils les plantes de ma terrasse ?', a: 'Ils peuvent tasser la terre, arracher de jeunes pousses et souiller les feuilles. Un filet devant l’ouverture protège le jardin suspendu dans son ensemble. Pensez à la hauteur future de l’arbuste avant d’arrêter les dimensions.' },
    { q: 'Mon voisin du dessus met du pain sur son rebord : comment réagir ?', a: 'Dites-lui ce que cela provoque chez vous, photo à la main. Au besoin, rappelez que le règlement sanitaire départemental, dans son article 120, proscrit la nourriture qui attire les pigeons. Le syndic peut ensuite afficher ce rappel dans le hall.' },
    { q: 'Un pigeon est entré dans mon salon : comment le faire sortir ?', a: 'Éteignez, tirez les rideaux des fenêtres fermées et ouvrez grand la dernière. Il ira vers la lumière. Quittez la pièce et laissez-lui quelques minutes. S’il semble blessé, contactez un centre de soins de la faune sauvage.' },
    { q: 'Vos équipes vont-elles à Boulogne, à Vanves ou dans le 15e ?', a: 'Bien sûr. Autour d’Issy, nous couvrons [Boulogne-Billancourt](/depigeonnage/boulogne-billancourt), Vanves, Clamart, Meudon, le [15e](/depigeonnage/paris-15) et le [16e arrondissement](/depigeonnage/paris-16), puis toute l’Île-de-France.' },
    { q: 'Avez-vous besoin d’un plan de l’immeuble ?', a: 'Pour un balcon, non. Pour une toiture ou une façade entière, un plan fourni par le syndic fait gagner du temps, surtout s’il indique les évacuations et les accès. À défaut, des photos numérotées remplissent le même rôle.' },
    { q: 'Où envoyer les photos pour un devis à Issy-les-Moulineaux ?', a: 'Au **07 68 07 72 19**, sur WhatsApp. Trois images suffisent : l’endroit sali, le balcon ou la terrasse en entier, l’immeuble vu de la rue. Ajoutez l’étage et l’époque approximative du bâtiment. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Issy-les-Moulineaux', 'relief, quartiers, écoquartier du Fort, Val de Seine'),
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
      titre: 'Se débarrasser des pigeons à Issy-les-Moulineaux (92130) : à retenir en sept points',
      points: [
        '**Regardez d’en haut** : le toit et les casquettes ne se jugent pas depuis le trottoir.',
        '**Le neuf attire aussi** : une loggia profonde vaut une cavité.',
        '**Biset ou ramier** : le premier veut le béton, le second la jardinière.',
        '**Étanchéité** : aucune vis dans une membrane.',
        '**Nichée en cours** : protection reportée, évacuation d’eau surveillée.',
        '**Toits, façades, terrasses** : réalisés par notre équipe, sur devis.',
        '**Balcon ou rebord** : premier prix à 150 € TTC, garantie de pose d’un an.',
      ],
    },
    barometre: 'L’âge des logements est tiré du recensement de l’Insee. Couvées, poids des fientes et effets sur les écoulements sont tirés de sources publiques, indiquées à la fin. Pour visualiser la pose d’un filet, parcourez [le récit d’un balcon protégé](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un martinet qui file sous un joint de façade, une hirondelle, un moineau dans un caisson : ces espèces sont protégées avec leur nid, et nous renonçons alors à fermer. Pour lever un doute, consultez [quel animal ai-je vu ?](/identifier-nuisible).',
    methodes: {
      titre: 'Architecture contemporaine et traitement anti-pigeons : cinq associations qui fonctionnent à Issy',
      intro: 'Voici, élément par élément, la protection que nous étudions en premier sur un bâtiment récent. Le relevé sur place confirme ou corrige.',
      items: [
        { t: 'Loggia profonde et filet', x: 'La toile est tendue dans le cadre de béton, contre l’extérieur. Le câble court le long des quatre bords. L’espace redevient habitable, avec la vue en prime.' },
        { t: 'Acrotère et pics', x: 'Le bord du toit reçoit une ou plusieurs lignes d’inox selon sa largeur. On ne travaille que sur la partie pleine, à l’écart du revêtement étanche.' },
        { t: 'Casquette, brise-soleil et fil', x: 'Sur une pièce mince et dessinée, le fil tendu respecte la ligne. Il gêne l’équilibre de l’oiseau et passe inaperçu à quelques mètres.' },
        { t: 'Vide technique et grillage', x: 'Un passage sous un caisson, un jour derrière un bardage. On ferme une fois l’espace vide, avec une maille qui garantit la circulation de l’air.' },
        { t: 'Terrasse abandonnée et nettoyage complet', x: 'Humidification, ramassage, évacuation, désinfection. Ce traitement peut se commander seul avant des travaux ou l’arrivée d’un nouvel occupant.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre équipe apporte à un dépigeonnage d’Issy-les-Moulineaux',
      items: [
        { t: 'L’habitude des matériaux modernes', x: 'Laquage, composite, verre et béton teinté n’acceptent pas la même colle. On choisit d’après le support, pas d’après le stock du camion.' },
        { t: 'Le regard sur l’eau', x: 'Une terrasse protégée mais mal drainée serait un mauvais service. Les évacuations sont regardées en même temps que les perchoirs.' },
        { t: 'Le courage de dire non', x: 'Support douteux, nid occupé, espèce protégée : trois situations où nous refusons de poser, explications comprises.' },
        { t: 'Une seule équipe, du toit au hall', x: 'La même entreprise monte, nettoie et protège. Vous gardez un contact unique pour toute la hauteur du bâtiment.' },
        { t: 'Des mots pour convaincre', x: 'Un devis de dépigeonnage clair, zone par zone, aide un conseil syndical à décider sans y passer trois réunions.' },
        { t: 'Une douceur assumée', x: 'Les oiseaux ne sont ni capturés ni empoisonnés. Ils partent parce que l’endroit ne leur sert plus.' },
      ],
    },
    attente: {
      titre: 'Avant le chantier à Issy-les-Moulineaux : cinq actions, cinq interdits',
      faire: [
        'Obtenir une **vue plongeante** du toit ou du balcon.',
        'Garnir ou retourner la **jardinière intégrée**.',
        'Contrôler que l’**eau de la terrasse** s’écoule encore.',
        'Demander au syndic la **date de la dernière visite** en toiture.',
        'Couvrir la **table et les coussins** placés sous le perchoir.',
      ],
      eviter: [
        'Percer une **façade isolée** ou une étanchéité.',
        'Enjamber un **garde-corps** pour atteindre une casquette.',
        'Dégager une évacuation en emportant un **nid habité**.',
        'Employer un **souffleur** sur une terrasse salie.',
        'Installer un **film brillant** en espérant régler l’affaire.',
      ],
      note: 'Des pas légers résonnent dans le plafond du dernier étage ? Toit plat ou combles, la méthode d’écoute est la même : [identifier l’animal par le bruit](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Sur les pentes d’Issy, deux balcons semblables peuvent demander des moyens différents selon la rue qui les borde. Le devis de dépigeonnage précise donc la zone, le support et l’accès, avant toute date.',
    garantie: {
      titre: 'Un an de garantie sur la pose, et un rendez-vous avec votre toit',
      paras: [
        'Dès la fin du chantier, prenez une photo de référence, du même endroit que celle du devis. Si l’oiseau réapparaît, la comparaison saute aux yeux : une maille détendue, une ligne franchie, ou tout bonnement un **autre balcon** choisi à la place du vôtre. Dans les deux premiers cas, nous revenons ajuster, au titre de la garantie.',
        'Profitez de la visite d’entretien de la toiture pour faire regarder l’installation. Une branche, une feuille prise dans les tiges ou un joint fatigué se corrigent en peu de temps. Signalez aussi tout **ravalement ou changement de garde-corps** : il vaut mieux prévoir la suite que retrouver la protection au fond d’une benne.',
      ],
    },
    pros: {
      titre: 'Sièges, résidences, crèches et hôtels d’Issy-les-Moulineaux : organiser un dépigeonnage',
      intro: 'Dans une ville où bureaux et logements récents se côtoient, le donneur d’ordre change d’un trottoir à l’autre. Notre devis s’adresse à celui qui décide.',
      items: [
        { t: 'Gestionnaires de bureaux', x: 'Auvents d’accueil, terrasses du personnel, retraits d’étage. Pensez à inscrire ces points à votre propre calendrier d’entretien. Plus d’informations pour les [entreprises](/professionnels).' },
        { t: 'Syndics d’écoquartiers', x: 'Toits plantés, balcons décalés, matériaux isolants : l’étude des fixations passe avant le choix de la maille. Consultez notre offre pour les [immeubles en copropriété](/professionnels/coproprietes).' },
        { t: 'Crèches et groupes scolaires', x: 'Le sol de la cour et les auvents passent en premier. Le nettoyage à l’humide se programme en l’absence des enfants, à une date choisie avec l’établissement.' },
        { t: 'Restaurants et hôtels', x: 'Terrasse, verrière, appuis des chambres. On protège ce que le client voit, puis ce qu’il ne voit pas, avec un horaire décidé ensemble.' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes d’entretien pour des terrasses d’Issy-les-Moulineaux sans pigeons',
      items: [
        { t: 'Inscrire le toit à l’agenda', x: 'Deux visites par an, au printemps et après la chute des feuilles, suffisent à surprendre un début de nid avant la ponte.' },
        { t: 'Vider les creux', x: 'Un bac sans plante, un coffre entrouvert, un fauteuil sous housse : dans une loggia, chaque volume clos est un candidat.' },
        { t: 'Nettoyer dès la première tache', x: 'Fraîche, elle part avec un chiffon mouillé. Vous supprimez au passage le repère visuel qui signale une place occupée.' },
        { t: 'Penser au mobilier haut', x: 'Une pergola, un parasol fermé, un treillage offrent une vue dégagée. Fermez le parasol dans sa housse et rangez-le contre le mur.' },
        { t: 'Se parler entre niveaux', x: 'Celui d’en haut voit le toit, celui d’en bas reçoit les traces. Un groupe de messagerie d’immeuble rend enfin service.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Issy-les-Moulineaux (92130) : eau qui monte, sol glissant, oiseau pris au piège',
      paras: [
        'Sur un toit plat, le pire ennemi n’est pas la tache mais l’**eau retenue**. Une évacuation obstruée par un nid, avec de la pluie annoncée, justifie un appel immédiat. Même chose pour une rampe d’accès devenue grasse, une bête emmêlée dans une toile détendue ou des débris tombant sur un passage. Une vitre sale n’est pas une urgence.',
        'Appelez le **07 68 07 72 19**, sept jours sur sept. Dites quel étage, quel toit, et s’il y a des petits dans le nid : la réponse à cette dernière question commande tout. Une urgence du dimanche soir est facturée comme un rendez-vous de semaine, et nous vous guidons au téléphone pour limiter les dégâts d’ici notre arrivée.',
      ],
    },
    mairieNote: 'La **mairie d’Issy-les-Moulineaux** entretient les parcs, les rues et les bâtiments municipaux. Votre loggia dépend de vous et du **propriétaire**, le toit et la façade du **syndic**. Si quelqu’un nourrit les oiseaux dans un square, c’est en revanche à la commune qu’il faut le dire.',
  },
}

export default fiche
