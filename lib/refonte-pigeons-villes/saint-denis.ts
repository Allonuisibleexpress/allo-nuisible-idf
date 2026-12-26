// Dépigeonnage à Saint-Denis (26/12/2026). Angle : du signalement à la pose, le parcours du locataire, puis les grandes charpentes (halle, ateliers).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-denis.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('93066', 'Saint-Denis')
const INSEE = { label: 'Insee, dossier complet, Saint-Denis (93066) : statut d’occupation et parc de logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93066' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Vous avez appelé, on vous a répondu « c’est noté », et les pigeons sont toujours là. À Saint-Denis, où près de trois ménages sur quatre louent leur logement, un dépigeonnage commence par le bon message envoyé à la bonne personne. Nous vous aidons à le préparer, puis nous passons à l’action : fientes enlevées, accès fermé, oiseaux indemnes.',
  societe: {
    titre: 'Dépigeonnage à Saint-Denis (93200) : une société pour les locataires, les bailleurs et les ateliers',
    paras: [
      'Le problème est simple à voir et compliqué à attribuer. Un oiseau dort sur la poutre d’un hall : est-ce au gardien, au bailleur, à la copropriété ? Il niche sur votre balcon, mais il est entré par celui d’un appartement vide : qui commence ? Tant que la question reste sans réponse, rien ne bouge. Notre **société de dépigeonnage** apporte un document qui met tout le monde d’accord sur l’essentiel : l’endroit, le matériel, le prix.',
      'La commune, réunie avec **Pierrefitte-sur-Seine** depuis le 1er janvier 2025, rassemble des mondes très différents. Un centre piétonnier aux immeubles anciens, une halle de marché, des cités d’habitation, la Plaine et ses anciennes usines rebâties, des rues de pavillons au nord. Une loggia et une charpente métallique n’ont rien en commun, sinon l’oiseau qui s’y repose.',
      'Nous venons de Saint-Maurice tous les jours, dimanche inclus, et le tarif ne grimpe pas après 18 heures. L’équipe s’occupe des balcons, des fenêtres et des cours, mais aussi des **toitures et des façades**, sur devis. Le traitement des causes compte aussi. Quand des déchets alimentaires traînent, les oiseaux ne sont pas seuls à table, et la page [dératisation à Saint-Denis](/deratisation/saint-denis) s’occupe des autres convives.',
    ],
  },
  chiffres: [
    { valeur: '74,9 %', texte: 'des ménages de Saint-Denis sont locataires. La demande de travaux passe alors par un propriétaire ou un organisme, pas par une simple commande.', source: INSEE },
    { valeur: '149 077', texte: 'habitants sur 15,77 km² : la commune réunit immeubles anciens, grands ensembles, bureaux et pavillons, donc plusieurs façons de protéger.', source: GEO },
    { valeur: '16 à 19 jours', texte: 'suffisent à couver les œufs d’un biset. Un courrier resté un mois sans réponse, et la nichée est déjà née.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes par an pour un seul pigeon, au maximum, d’après la Ville de Paris. De quoi justifier une demande écrite sans exagérer.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Saint-Denis : cinq bâtis, cinq interlocuteurs à contacter',
    intro: 'Avant de choisir un filet, il faut savoir qui peut dire oui. Pour chaque secteur, nous indiquons le support à examiner et la personne à qui écrire.',
    zones: [
      {
        nom: 'La halle du marché et ses abords',
        texte: 'La halle date de 1893 et a rouvert fin 2006 après rénovation ; le marché s’y tient le mardi, le vendredi et le dimanche matin. Une grande charpente, des étals, des restes au sol : un tel décor peut offrir **le couvert et le perchoir** au même endroit. Pour l’édifice, l’interlocuteur est son gestionnaire. Pour les commerces autour, c’est le propriétaire des murs, et la protection concerne l’auvent, l’enseigne ou la réserve.',
        photo: photoVille('saint-denis', 'marche.jpg', 'La halle du marché de Saint-Denis, son toit métallique vert et les barnums des étals', 'La **halle du marché** : après le départ des étals, le coup de balai compte autant que les pics des boutiques voisines.', 'Chris93', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_de_Saint-Denis_93_-_juin_2016.jpg'),
      },
      {
        nom: 'Le centre ancien et ses passages',
        texte: 'Rues piétonnes, petits immeubles, porches et cours : le centre garde des immeubles anciens, dont certains sont dégradés. Le support est donc à **vérifier avant toute fixation**. Une colle sur une peinture qui cloque tombera avec elle. Ici, le contact est le syndic, ou le propriétaire quand l’immeuble n’en a qu’un. Un appui au premier étage se traite vite ; un mur fatigué appelle d’abord un maçon.',
        photo: photoVille('saint-denis', 'passage-moulin.jpg', 'Une allée piétonne plantée d’arbres entre des immeubles de brique et de béton, avec bornes à déchets, à Saint-Denis', 'Une **allée piétonne** : arbres, rebords et bornes à déchets, trois éléments que l’oiseau relie en quelques secondes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passage_Moulin_Choisel_-_Saint-Denis_(FR93)_-_2022-07-17_-_1.jpg'),
      },
      {
        nom: 'Les Cosmonautes, le Franc-Moisin, Floréal',
        texte: 'Dans un grand ensemble, les balcons se ressemblent, et un même bailleur peut avoir la charge de tout un bâtiment. C’est une chance : **une seule décision** peut couvrir une colonne entière. La cité des Cosmonautes compte douze immeubles et 448 logements. Un signalement isolé peut y passer pour une gêne personnelle ; dix signalements avec étage et photo dessinent une carte. Demandez à l’amicale ou au gardien de regrouper les messages avant l’envoi.',
        photo: photoVille('saint-denis', 'cosmonautes.jpg', 'Un immeuble blanc à balcons colorés de la cité des Cosmonautes à Saint-Denis, derrière des arbres en fleurs', 'La **cité des Cosmonautes** : des balcons bien repérables à leur couleur, pratiques pour situer une photo.', 'Chris93', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cosmonautes_Saint-Denis_Terechkova_1.jpg'),
      },
      {
        nom: 'La Plaine, Pleyel et le canal',
        texte: 'Entre le canal et Paris, d’anciennes emprises industrielles voisinent avec des bureaux et des logements des dernières décennies. Les **grands volumes** posent une question particulière : poutrelles, quais de chargement, portes laissées ouvertes la journée. On ne tend pas un filet sous mille mètres de toiture sans réfléchir. On ferme d’abord les ouvertures inutiles, puis on protège les poutres au-dessus des marchandises. Contact : l’exploitant et le propriétaire du local.',
        photo: photoVille('saint-denis', 'pont-mobile.jpg', 'Le canal Saint-Denis, un pont mobile et des bâtiments à toits plats sur la rive opposée', 'Le **canal Saint-Denis** : de l’eau au premier plan, de longs toits plats derrière, que personne ne voit depuis le quai.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Mobile_Canal_Saint_Denis_-_Saint-Denis_(FR93)_-_2022-01-01_-_1.jpg'),
      },
      {
        nom: 'Pierrefitte et ses pavillons',
        texte: 'Au nord, la commune déléguée garde des rues de maisons. Pas de bailleur à relancer, pas d’assemblée : le propriétaire appelle et décide. Les points à examiner sont **la rive du toit, le garage et la descente d’eau**. En revanche, le voisin compte double, car un nid chez lui et des graines chez vous forment un aller-retour quotidien. Une discussion par-dessus la clôture précède utilement le devis.',
        photo: photoVille('saint-denis', 'pierrefitte-mare-republique.jpg', 'La mare du parc de la République à Pierrefitte, avec des pavillons à toits de tuiles et une tour en arrière-plan', 'Le **parc de la République à Pierrefitte** : toits de tuiles et tour d’habitation, deux dossiers, deux signatures.', 'Chris93', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_la_R%C3%A9publique_Pierrefitte_-_mare.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Bien décrire l’oiseau dans votre signalement : quatre fiches pour Saint-Denis',
    intro: 'Un message précis obtient une réponse précise. Écrivez l’espèce, l’endroit et l’état du nid, et l’on saura déjà quel chantier prévoir.',
    items: [
      {
        nom: 'À écrire : « pigeon biset »',
        texte: 'Utilisez ce nom si l’oiseau est gris, sans blanc sur les côtés du cou, et s’il marche entre les passants. Il descend d’une espèce des **falaises**, ce qui explique son goût pour les dalles, les poutres et les corniches. Précisez combien vous en voyez à la fois et s’ils passent la nuit sur place : la réponse oriente vers des pics ou vers un filet.',
        photo: { ...PH_BISET, legende: 'Le **biset** : deux oiseaux ensemble, c’est l’information à noter, car un couple cherche à nicher.' },
      },
      {
        nom: 'À écrire : « pigeon ramier »',
        texte: 'Choisissez celui-ci pour un oiseau nettement plus gros, avec une **tache claire de chaque côté du cou** et la poitrine rosée. Il niche dans les arbres et peut essayer un bac à fleurs, surtout près d’un parc. Dans un arbre, il ne relève d’aucune intervention. Sur un balcon, il compte autant qu’un biset et la règle du nid est la même.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** et sa nichée : signalez toujours si le nid se trouve dans un arbre ou sur un bâtiment.' },
      },
      {
        nom: 'À écrire : « nid vide » ou « nid occupé »',
        texte: 'Ces deux mots changent le calendrier. Vide depuis longtemps, il peut être retiré. Occupé, il est protégé : le code de l’environnement **défend d’enlever œufs et nid**, que l’on soit locataire, bailleur ou entreprise. Joignez une image prise à distance. N’écrivez pas « à enlever d’urgence » s’il y a des petits, personne ne le pourra.',
        photo: { ...PH_NID, legende: 'Un **nid occupé** : la mention à porter dans le courrier, avec la date du cliché.' },
      },
      {
        nom: 'À écrire : « trace fraîche » ou « dépôt sec »',
        texte: 'Une trace fraîche se nettoie avec de l’eau et du papier. Un dépôt sec, en couche, dans une cage d’escalier, un local ou un entrepôt, demande un personnel équipé : gants, combinaison, masque. La raison tient dans la **poussière**, qui peut porter la bactérie de l’ornithose jusqu’aux poumons. Indiquez aussi si des enfants ou des personnes fragiles passent par là.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt sec et épais** : on le photographie, on n’y passe ni la main ni le balai.' },
      },
    ],
  },
  local: {
    titre: 'Le signalement qui aboutit : écrire à son bailleur pour des pigeons à Saint-Denis',
    paras: [
      'Commencez par **les faits, dans l’ordre**. « Le 3 du mois, j’ai vu deux pigeons sur le balcon du troisième, escalier B. Le 10, des brindilles. Le 17, deux œufs. » Trois lignes de ce genre valent mieux qu’une page de colère. Elles permettent au destinataire de comprendre que la situation avance, et qu’un délai a un coût : une nichée supplémentaire, un nettoyage plus long.',
      'Continuez par **ce que vous avez déjà fait**. Balcon vidé, sol lavé, voisin prévenu, gardien informé. Vous montrez ainsi que l’entretien courant est assuré de votre côté. Ajoutez ce que vous ne pouvez pas faire : accéder au logement vide, monter sur le toit, percer un mur qui ne vous appartient pas. La demande devient alors légitime et facile à transmettre au service technique.',
      'Terminez par **une demande unique**. Pas « faites quelque chose », mais « merci d’autoriser la pose d’un filet sur mon balcon » ou « merci de faire vérifier l’appartement du quatrième gauche ». Joignez deux photos et, si vous en avez un, notre devis gratuit. Gardez une copie, notez la date d’envoi, et relancez au bout de quinze jours avec la même référence.',
      'Que se passe-t-il ensuite ? Le bailleur peut accepter, refuser, ou proposer autre chose. En cas de refus pour votre balcon, une solution sans perçage reste parfois ouverte, avec son accord. En cas de silence sur une partie commune, l’amicale des locataires donne plus de poids à la relance. Nous n’écrivons pas à votre place, mais notre devis fournit **la partie technique** : l’emplacement, la protection et le prix.',
    ],
  },
  intervention: {
    titre: 'Une fois l’accord obtenu : votre dépigeonnage à Saint-Denis (93200) pas à pas',
    etapes: [
      { t: 'Le devis, avant ou après l’accord', x: 'Il est gratuit et se prépare sur photos. Pour un balcon ou un rebord, le tarif commence à **150 € TTC**, matériel fixé. Un toit, une cour, un entrepôt ou une façade s’étudient à part, et les principes figurent sur [notre page de tarifs](/tarifs/pigeons).' },
      { t: 'La prise de rendez-vous', x: 'Locataire, gardien, responsable d’atelier : on convient d’une heure avec la personne qui détient les clés. Le samedi et le dimanche sont possibles, au même prix, ce qui aide ceux qui travaillent en semaine.' },
      { t: 'L’assainissement', x: 'Zone écartée du passage, dépôts **mouillés puis retirés**, déchets mis en sac, surface désinfectée. L’équipe porte sa protection respiratoire du début à la fin. Une fixation ne commence que sur un support sec.' },
      { t: 'La barrière et sa vérification', x: 'Selon le lieu, pics, filet, fil ou grillage. Nous faisons constater le résultat à l’occupant ou au responsable. S’ensuit une **année de garantie sur la pose** : un oiseau qui la contourne entraîne notre retour.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur ne vous aiderait pas : cinq dossiers types de Saint-Denis, du courrier au filet',
    cas: [
      { t: 'La locataire et l’appartement vide', x: 'Situation type : les oiseaux entrent par une fenêtre brisée, juste au-dessus. La locataire protège son balcon, le bailleur fait fermer le logement après avoir vérifié qu’aucun petit ne s’y trouve. Deux actions, deux responsables, et le va-et-vient cesse.' },
      { t: 'L’atelier aux portes ouvertes', x: 'Imaginons un local de la Plaine où l’on charge toute la journée. Les pigeons dorment sur les poutrelles, les cartons sont tachés. On note les heures d’ouverture, on ferme les ouvertures inutiles par du grillage, puis on tend un filet au-dessus de la zone de stockage seulement.' },
      { t: 'L’épicerie du centre', x: 'Dans cet exemple, l’auvent abrite les cageots et reçoit les oiseaux. Le commerçant relève les cageots le soir, nous posons les pics sur la tranche supérieure. Le propriétaire des murs a donné son accord par écrit, ce qui évite de tout reprendre à la fin du bail.' },
      { t: 'La colonne aux six balcons', x: 'Cas imaginé : six familles, six messages différents envoyés en six mois. Un tableau unique, avec l’étage et la date, change l’échelle de la demande. Le bailleur peut alors commander un même filet pour toute la colonne, au lieu d’un bricolage par étage.' },
      { t: 'Le garage de Pierrefitte', x: 'Scénario : une porte basculante restée entrebâillée tout l’hiver, un établi couvert de croûtes sèches. On ne range rien avant le passage de l’équipe. Assainissement complet, puis fermeture du vide au-dessus de la porte. Les outils sont essuyés un à un, à l’humide, par leur propriétaire.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur social, propriétaire privé, exploitant : le partage des frais à Saint-Denis',
    paras: [
      '**Logement social ou privé loué.** Le locataire assure l’entretien ordinaire : laver son balcon ou sa terrasse, tenir l’écoulement dégagé. C’est ce que retient la liste des réparations locatives présentée par Service-public.fr. Le reste, en particulier un équipement fixé au bâtiment, se négocie avec le bailleur. Rien n’empêche d’envoyer un devis à l’appui de la demande.',
      '**Hall, toit, façade, logement inoccupé.** Le locataire n’a pas à payer directement une protection posée sur ces parties : le bailleur ou la copropriété la commande. Demandez comment elle sera répartie, car certaines dépenses d’entretien peuvent se retrouver dans les charges. Les règles et les exemples figurent dans [notre article sur la prise en charge](/blog/nuisibles-location-copropriete-qui-paie).',
      '**Atelier, entrepôt, boutique.** Tout dépend du bail commercial. L’exploitant se charge en général de ce qui touche à l’activité, le propriétaire de l’enveloppe du bâtiment. Si vos marchandises risquent d’être souillées, n’attendez pas la fin de l’échange pour les couvrir et les éloigner des poutres.',
    ],
  },
  faq: [
    { q: 'Que dois-je écrire à mon bailleur pour un problème de pigeons à Saint-Denis ?', a: 'Dates, étage, escalier, photos, démarches déjà faites, puis une seule demande claire. Précisez si le nid est vide ou occupé. Envoyez le tout par un moyen qui laisse une trace, et conservez une copie. Notre devis gratuit peut être joint.' },
    { q: 'Mon bailleur ne répond pas : puis-je faire poser un filet quand même ?', a: 'Évitez de percer sans accord, on pourrait vous demander une remise en état. Relancez par écrit, sollicitez l’amicale, et demandez au moins l’autorisation d’une pose sans perçage. Pendant ce temps, videz le balcon et retirez les brindilles encore sans œufs.' },
    { q: 'Quel est le prix d’un dépigeonnage à Saint-Denis ?', a: 'Le premier niveau est de **150 € TTC** pour un balcon ou un rebord, pose comprise. Halle, atelier, toiture, façade ou cour relèvent d’un devis gratuit. Le week-end ne change rien au montant. Voir le détail des [prix](/tarifs/pigeons).' },
    { q: 'Des pigeons dorment dans le hall de mon immeuble : qui doit agir ?', a: 'Le bailleur ou le syndic, puisque c’est une partie commune. Signalez surtout ce qui leur permet d’entrer : porte bloquée ouverte, vitre manquante, imposte cassée. Nettoyer sans fermer l’accès ne servirait qu’à recommencer.' },
    { q: 'Comment protéger un atelier ou un entrepôt de la Plaine ?', a: 'On observe les entrées, puis les poutres occupées. Les ouvertures sans usage sont grillagées et un filet isole la zone sensible. Les portes de quai, elles, restent une affaire d’habitude : les refermer entre deux livraisons fait une vraie différence.' },
    { q: 'Le marché attire-t-il les pigeons sur mon balcon du centre ?', a: 'Des restes au sol peuvent les amener dans le secteur. Pour dormir ou pondre, ils choisissent un lieu calme et abrité. Votre balcon entre en jeu s’il remplit ces deux conditions. Rangé, occupé ou fermé par un filet, il perd son attrait.' },
    { q: 'J’habite aux Cosmonautes : peut-on protéger plusieurs balcons à la fois ?', a: 'Oui, si le bailleur passe la commande ou donne son accord. Un relevé par étage aide à chiffrer. Commencez par recenser les logements concernés avec vos voisins, y compris ceux qui n’ont que des traces et pas de nid.' },
    { q: 'Pierrefitte dépend-elle désormais des mêmes démarches ?', a: 'La commune a rejoint Saint-Denis le 1er janvier 2025. Pour un pavillon, rien ne change dans votre décision : le propriétaire commande. Pour l’espace public, adressez-vous à la Ville, qui vous orientera vers la mairie déléguée si nécessaire.' },
    { q: 'Vous engagez-vous à préserver les oiseaux ?', a: 'Oui. Pas de poison, pas de cage, pas de glu, pas de stérilisation. Nos protections empêchent de se poser ou d’entrer. Lorsqu’un nid est habité, la pose est décalée, même si le donneur d’ordre est pressé.' },
    { q: 'Que se passe-t-il si l’on découvre des œufs le jour du chantier ?', a: 'On s’arrête à cet endroit. Le reste peut être traité si cela ne dérange pas les adultes. Une nouvelle date est fixée après l’envol, vers cinq semaines d’âge pour les jeunes bisets. Le cadre légal est expliqué dans [cet article sur le nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Mon enfant est asthmatique, les fientes sont-elles un danger ?', a: 'Évitez-lui l’exposition aux poussières, gardez la fenêtre fermée et demandez conseil à son médecin. Ne nettoyez pas en sa présence. Une petite trace récente présente peu de risque ; une couche sèche dans un lieu fermé appelle un professionnel équipé.' },
    { q: 'Le gardien peut-il nettoyer lui-même un gros dépôt ?', a: 'Pas sans équipement ni consignes. Son employeur doit prévenir l’exposition aux poussières. L’INRS conseille d’humidifier, de limiter la haute pression et de porter une protection. Pour comprendre les étapes, lisez [notre dossier sur les fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Une personne nourrit les pigeons au pied de la tour : que faire ?', a: 'Le règlement sanitaire départemental l’interdit, à l’article 120, quand cela attire les oiseaux. Une affiche dans le hall et un échange respectueux d’abord, le bailleur ensuite. Il peut s’agir d’une personne isolée : le ton compte autant que la règle.' },
    { q: 'La nourriture jetée attire-t-elle aussi les rats ?', a: 'Oui, les mêmes restes servent la nuit aux rongeurs. En supprimant la source, on aide deux dossiers d’un coup. Le lien est détaillé dans [nourrir les oiseaux, nourrir les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    { q: 'Mon mur est abîmé : la protection tiendra-t-elle ?', a: 'Pas sur un support qui s’effrite. Nous le vérifions avant de commencer et proposons, si c’est possible, un ancrage ailleurs. Dans certains cas, la réparation du mur doit précéder la pose. Mieux vaut l’apprendre sur le devis que sur le trottoir.' },
    { q: 'Puis-je encore étendre mon linge derrière un filet ?', a: 'Bien sûr. Le filet se tient en limite de balcon, vous gardez toute la place à l’intérieur. L’air et le soleil passent. Évitez simplement d’y accrocher des pinces ou un étendoir, dont le poids le détendrait.' },
    { q: 'Quel document donner à l’assurance ou au propriétaire après les travaux ?', a: 'La facture et le devis accepté, qui indiquent la zone et la nature de l’intervention. Gardez aussi vos propres photos datées. L’assurance ne couvre pas forcément ce type de dépense : posez-lui la question avant de compter dessus.' },
    { q: 'Dans quelles villes proches de Saint-Denis intervenez-vous ?', a: 'Partout autour : [Aubervilliers](/depigeonnage/aubervilliers), [Paris 18e](/depigeonnage/paris-18), Saint-Ouen-sur-Seine, L’Île-Saint-Denis, La Courneuve, Stains, Villetaneuse, Épinay-sur-Seine, Sarcelles et Montmagny. Voir aussi [le service pigeons](/services/pigeons).' },
    { q: 'J’ai des piqûres depuis que le nid est vide : est-ce lié ?', a: 'Un nid abandonné peut héberger des acariens d’oiseaux, qui cherchent alors un autre hôte. D’autres insectes donnent des marques semblables, dont [la punaise de lit](/punaises-de-lit/saint-denis). Faites identifier avant de traiter, sans secouer le nid.' },
    { q: 'Comment demander une intervention en urgence à Saint-Denis ?', a: 'Au **07 68 07 72 19**, par appel ou WhatsApp, sept jours sur sept. Dites qui a les clés et si le lieu est une partie commune : ces deux réponses font gagner un aller-retour. Une photo complète le message.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Saint-Denis (Seine-Saint-Denis)', 'commune nouvelle, halle du marché, Plaine, Pleyel, Cosmonautes'),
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
      titre: 'Se débarrasser des pigeons à Saint-Denis (93200) : la marche à suivre en sept temps',
      points: [
        '**Dater** chaque observation et prendre une photo à distance.',
        '**Identifier** à qui appartient l’endroit : vous, le bailleur, le syndic, l’exploitant.',
        '**Écrire** une demande unique et garder une copie.',
        '**Joindre** un devis gratuit pour rendre la décision facile.',
        '**Attendre** si le nid est habité, c’est une obligation légale.',
        '**Assainir** à l’eau, avec un équipement adapté, avant de fermer.',
        '**Compter** à partir de 150 € TTC pour un balcon ou un rebord, garantie d’un an sur la pose.',
      ],
    },
    barometre: 'La part de locataires et la population proviennent de l’Insee et du découpage officiel. Les durées et quantités relatives aux oiseaux viennent de sources publiques, réunies en bas de page. Pour montrer à un bailleur à quoi ressemble une pose, transmettez-lui [cet exemple de balcon fermé par un filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Vérifiez l’espèce avant d’écrire « pigeon » : un nid de moineau, de martinet ou d’hirondelle est protégé, et nul ne peut le faire fermer. Notre page [reconnaître un nuisible](/identifier-nuisible) évite une demande inutile.',
    methodes: {
      titre: 'Du balcon à l’entrepôt : quel traitement anti-pigeons demander à Saint-Denis ?',
      intro: 'Nommer la bonne solution dans un courrier accélère la réponse. Voici les termes exacts et ce qu’ils recouvrent.',
      items: [
        { t: '« Filet de balcon sur câble »', x: 'La toile ferme l’ouverture entière et se fixe en périphérie. C’est la demande type d’un locataire dont la loggia sert de dortoir. L’autorisation porte sur les attaches et la teinte.' },
        { t: '« Pics en inox sur rebord »', x: 'Une rangée de tiges sur un appui, une enseigne, une marquise. La demande précise le support et sa longueur. Selon la matière, on colle ou on visse.' },
        { t: '« Filet sous charpente »', x: 'Pour un atelier, un préau ou un quai couvert. On isole les poutres au-dessus de la zone à protéger. L’éclairage et les accès de secours sont repérés avant de tendre la toile.' },
        { t: '« Fermeture d’une ouverture par grillage »', x: 'Fenêtre sans vitre, trappe, jour sous toiture. La maille arrête l’oiseau et laisse l’air. Elle ne remplace ni un vitrage ni une réparation, et s’installe dans un lieu vérifié vide.' },
        { t: '« Assainissement après pigeons »', x: 'Enlèvement des fientes et des vieux nids à l’humide, puis désinfection. Un fil tendu ou des pics peuvent compléter. Ce traitement convient aussi à un logement repris après une longue vacance.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage à Saint-Denis : ce que nous faisons pour vous, et ce que nous ne faisons pas',
      items: [
        { t: 'Nous parlons à votre bailleur', x: 'S’il a une question technique sur le devis, il peut nous appeler directement. La décision, elle, lui appartient.' },
        { t: 'Nous montrons où est le problème', x: 'L’emplacement est décrit en mots simples, étage et orientation compris, pour que personne ne se trompe de balcon.' },
        { t: 'Nous travaillons quand vous êtes là', x: 'Soir, samedi, dimanche : les horaires s’étendent, le tarif ne bouge pas.' },
        { t: 'Nous atteignons aussi le haut', x: 'Toiture, façade, charpente : l’équipe intervient après une étude de l’accès, nacelle si besoin, au moment du devis.' },
        { t: 'Nous ne maltraitons pas', x: 'Aucun oiseau n’est tué, attrapé ou affamé. Toute proposition contraire, d’où qu’elle vienne, est à refuser.' },
        { t: 'Nous ne vendons pas l’inutile', x: 'Un rebord se protège sans refaire l’immeuble. Si un simple dépigeonnage de balcon suffit, le devis s’arrête là.' },
      ],
    },
    attente: {
      titre: 'En attendant la réponse du bailleur à Saint-Denis : agir sans se mettre en tort',
      faire: [
        'Tenir un **carnet daté** avec photos, étage et escalier.',
        'Débarrasser le balcon des **objets qui servent d’abri**.',
        'Demander au gardien si **d’autres logements** sont touchés.',
        'Garder les **enfants à l’écart** d’un dépôt sec.',
        'Couvrir les **denrées et marchandises** placées sous un perchoir.',
      ],
      eviter: [
        'Percer un mur **sans accord écrit**.',
        'Forcer l’entrée d’un **logement inoccupé**.',
        'Retirer un nid qui contient des **œufs ou des jeunes**.',
        'Nettoyer une cage d’escalier **à sec** pour rendre service.',
        'Accuser un voisin **sans l’avoir vu nourrir** les oiseaux.',
      ],
      note: 'Pas d’oiseau visible, mais des bruits la nuit dans une gaine ou un plafond ? La demande à formuler sera différente. Vérifiez grâce à [cet article sur les bruits d’animaux](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'À Saint-Denis, le devis sert deux fois : à fixer le prix du dépigeonnage et à appuyer votre demande. Il indique la zone, la protection prévue et l’accès, pour un balcon comme pour une charpente d’atelier.',
    garantie: {
      titre: 'Après la pose : une garantie d’un an, et des papiers à conserver',
      paras: [
        'Rangez le devis et la facture avec le bail : ils prouvent la date du dépigeonnage et l’endroit équipé. En cas de **contournement par un pigeon** dans l’année, donnez-nous l’adresse, l’étage et une photo du point franchi, et nous revenons ajuster. Pensez à prévenir aussi le bailleur, qui a autorisé la pose.',
        'D’autres événements méritent un message : une toile coupée pour passer un câble de parabole, une attache retirée lors d’un ravalement, un nouveau nid dans l’appartement d’à côté. Signalez ces changements sans attendre. Plus une ouverture est repérée tôt, plus la correction est simple.',
      ],
    },
    pros: {
      titre: 'Bailleurs, entrepôts, commerces de bouche : les pigeons au travail à Saint-Denis',
      intro: 'Un colis taché, un quai glissant, un locataire excédé : pour une organisation, l’oiseau se compte en réclamations. Une société de dépigeonnage aide à planifier le remède.',
      items: [
        { t: 'Bailleurs et gestionnaires', x: 'Un relevé par cage d’escalier, logements vacants inclus, puis un ordre de priorité. Les colonnes occupées par un nid attendent, les autres avancent.' },
        { t: 'Logistique et ateliers', x: 'Poutrelles, lanterneaux, quais. Nous étudions la zone de stockage en premier, au rythme de vos livraisons. D’autres nuisibles ? Voyez l’offre pour les [professionnels](/professionnels).' },
        { t: 'Commerces alimentaires', x: 'Auvents, cageots, réserve ouverte sur cour : une hygiène stricte en bas, une protection en haut. Rien n’est nettoyé au-dessus de denrées exposées.' },
        { t: 'Copropriétés du centre', x: 'Façades anciennes, cours, toits. Le conseil syndical reçoit un devis par partie d’immeuble, à voter en une ou plusieurs fois. Plus de détails sur la page [copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Compléter le dépigeonnage à Saint-Denis : cinq règles à afficher dans le hall',
      items: [
        { t: 'Une porte se referme', x: 'Hall, local à vélos, sous-sol : un oiseau entre par une porte calée avec un carton. Un groom qui fonctionne vaut mieux qu’un nettoyage par mois.' },
        { t: 'Le pain va à la poubelle', x: 'Ou se partage entre voisins. Émietté sur une pelouse, il réunit les oiseaux le matin et les rongeurs le soir.' },
        { t: 'Une vitre cassée se signale', x: 'Dans une cave ou un appartement sans occupant, c’est une entrée. Prévenez le gardien dès le premier jour, avec le numéro du palier.' },
        { t: 'Un balcon reste un balcon', x: 'Pas un garde-meuble. Matelas, cartons et pneus font des cachettes excellentes, en plus de gêner l’évacuation de l’eau.' },
        { t: 'On se prévient avant de partir', x: 'Un voisin qui surveille votre balcon pendant l’été repère les premières tiges. Rendez-lui la pareille à la rentrée.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Saint-Denis (93200) : les cas où l’on appelle avant d’écrire',
      paras: [
        'Le courrier peut suivre plus tard si une cage d’escalier est devenue dangereuse, si un oiseau est prisonnier d’un filet abîmé, si un écoulement bouché inonde un palier ou si des denrées viennent d’être souillées. Prévenez aussitôt **le gardien ou l’astreinte du bailleur**, puis nous. Balisez avec ce que vous avez sous la main.',
        'La ligne est la même tous les jours : **07 68 07 72 19**. Une urgence dans une partie commune demande l’accord du gestionnaire, que nous pouvons avoir au téléphone pendant que vous restez sur place. Aucun supplément pour la nuit tombée ou le dimanche. Si l’oiseau est blessé, un centre de soins pour la faune sauvage prendra le relais.',
      ],
    },
    mairieNote: 'La **Ville de Saint-Denis** gère ses rues et ses équipements. Elle ne pose pas de filet sur un logement privé ou social : voyez votre **bailleur**, votre **syndic** ou le **propriétaire**. Signalez-lui en revanche un nourrissage régulier sur la voie publique.',
  },
}

export default fiche
