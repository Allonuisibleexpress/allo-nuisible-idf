// Dépigeonnage à Paris 19e (26/12/2026). Angle : parcs, bassins et grands immeubles, le calendrier d’un nid semaine par semaine.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-19.txt, infos.py et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75119', 'Paris 19e Arrondissement')
const INSEE = { label: 'Paris 19e, logements (période d’achèvement, statut d’occupation), recensement 2023 de l’Insee', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75119' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Deux œufs sur le balcon, et tout le monde demande la même chose : « C’est fini quand ? » Dans le 19e, entre les Buttes-Chaumont, le bassin de la Villette et les tours, nous répondons avec un calendrier. Vous saurez quoi faire cette semaine, quand l’envol approche et à quel moment poser la protection.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 19e (75019) : le bon geste à la bonne semaine',
    paras: [
      'En matière de pigeons, la date compte autant que le matériel. Un filet posé avant la ponte règle l’affaire en une visite. Le même filet, trois jours plus tard, enfermerait une couvée protégée par la loi. Notre **société de dépigeonnage** commence donc par situer votre nid dans le temps : simple repérage, premières tiges, œufs, petits, ou nid abandonné.',
      'Cette méthode convient bien au 19e, où l’on habite à la fois haut et près de la verdure. Une loggia au douzième étage, un balcon face au canal, une maison basse de la Mouzaïa : l’accès n’a rien de commun, mais **le compte à rebours est identique** partout. Une photo prise aujourd’hui et une autre dans quatre jours nous en apprennent davantage qu’un long récit.',
      'Le trajet depuis notre base de **Saint-Maurice** se fait tous les jours, week-ends inclus, sans changer de tarif. Pendant l’attente, gardez un œil sur ce qui tombe au sol : des graines sous un balcon peuvent aussi attirer des rongeurs, que nous traitons par ailleurs ([rats et souris à Paris 19e](/deratisation/paris-19)).',
    ],
  },
  chiffres: [
    { valeur: '16 à 19 jours', texte: 'de couvaison chez le pigeon biset, en général pour deux œufs. C’est la première partie du calendrier, la plus immobile.', source: WIKI_BISET },
    { valeur: '5 semaines', texte: 'environ après l’éclosion, les jeunes se lancent (35 à 37 jours). Seconde partie du calendrier, la plus salissante.', source: WIKI_BISET },
    { valeur: '32,6 %', texte: 'des résidences principales du 19e datent de 1971 à 1990 (Insee, 2023), première tranche de l’arrondissement : l’époque des tours et des loggias en série.', source: INSEE },
    { valeur: '26 356', texte: 'habitants au km², malgré deux des plus grands parcs de Paris : les oiseaux ont les arbres, les balcons ont les recoins.', source: GEO },
  ],
  quartiers: {
    titre: 'Où nichent les pigeons à Paris 19e : du ras de l’eau au dernier étage',
    intro: 'Cinq secteurs, cinq hauteurs. Pour chacun, l’endroit à inspecter en premier et le moment où il faut le faire.',
    zones: [
      {
        nom: 'Le bassin de la Villette et ses quais',
        texte: 'Achevé en **1809**, le bassin attire promeneurs, bateaux et pique-niques. Une rive animée nourrit, une façade tranquille héberge. Sur les immeubles des quais, regardez les **retraits du dernier étage** et les loggias tournées vers la cour. Le bon moment pour les contrôler est le lendemain d’un grand week-end, quand les restes laissés au bord de l’eau ont pu rassembler les oiseaux.',
        photo: photoVille('paris-19', 'bassin-de-la-villette.jpg', 'Les quais pavés et les immeubles qui bordent le bassin de la Villette', 'Le **bassin de la Villette** : de l’eau, des quais ouverts et des façades hautes tout autour.', 'HJ Mitchell', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_de_la_Villette,_Paris_01.jpg'),
      },
      {
        nom: 'Les Orgues de Flandre et les grandes tours',
        texte: 'Sur une tour, un même balcon se répète des dizaines de fois. L’oiseau qui trouve l’un fermé n’a qu’à monter ou descendre. La réussite passe donc par un **relevé d’étages** : qui est occupé, qui a des œufs, qui n’a que des traces. Les logements sans nid s’équipent d’emblée, les autres suivent à mesure des envols. Une pose en deux vagues, notée sur un simple tableau.',
        photo: photoVille('paris-19', 'orgues-de-flandre.jpg', 'Les tours des Orgues de Flandre vues depuis les hauteurs des Buttes-Chaumont', 'Les **Orgues de Flandre** vues des Buttes-Chaumont : sur des immeubles aussi hauts, on raisonne par colonnes de balcons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Orgues_Flandre_vus_depuis_Belv%C3%A9d%C3%A8re_Buttes_Chaumont_Paris_2.jpg'),
      },
      {
        nom: 'La place des Fêtes, sa dalle et son marché',
        texte: 'Un marché au pied des tours, une dalle, des édicules et des auvents : ici, la vie se passe sur deux niveaux. Un pigeon peut en faire autant, manger en bas puis se tenir sur le premier abri venu, à trois mètres du sol. Ces **dessous de dalle** et ces poutrelles méritent un contrôle régulier, car une tige posée sur une lampe ou un chemin de câbles passe inaperçue des semaines durant.',
        photo: photoVille('paris-19', 'place-des-fetes.jpg', 'Les tours d’habitation de la place des Fêtes', 'La **place des Fêtes** : des tours, un grand sol ouvert et des abris bas entre les deux.', 'DXR', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_des_F%C3%AAtes,_Paris_19e_20140427_1.jpg'),
      },
      {
        nom: 'Autour des Buttes-Chaumont, les courettes ouvertes',
        texte: 'Certains immeubles anciens proches du parc ouvrent leurs cours vers la rue, avec des balcons de fer forgé et des rangées de jardinières. Le **ramier** des grands arbres n’a que quelques battements d’ailes à faire. Dès que les plantations fanent et que la terre se découvre, passez en revue les bacs : c’est la semaine où l’on évite deux mois d’attente.',
        photo: photoVille('paris-19', 'guepes-square-bolivar.jpg', 'Des façades claires de six étages aux balcons de fer forgé garnis de jardinières, au square Bolivar', 'Le **square Bolivar** : des jardinières aux fenêtres, à deux pas des arbres des Buttes-Chaumont.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1350329_Paris_XIX_square_Bolivar_rwk.jpg'),
      },
      {
        nom: 'La Mouzaïa et les villas du quartier d’Amérique',
        texte: 'Des ruelles pavées, des grilles, des maisons à un ou deux étages : le décor d’une petite ville. Le problème se loge plutôt dans la **toiture**, sous une rive, derrière une lucarne, dans un grenier qu’on n’ouvre qu’en été. Si vous entendez marcher là-haut le matin, montez voir avec une lampe avant toute réparation du toit. Refermer sur un nid occupé serait la pire des dates.',
        photo: photoVille('paris-19', 'villa-du-progres.jpg', 'La ruelle pavée de la villa du Progrès, ses grilles, ses maisons et ses jardins, dans le quartier de la Mouzaïa', 'La **villa du Progrès**, à la Mouzaïa : des maisons basses, où c’est le toit qu’il faut surveiller.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1200540_Paris_XIX_villa_du_Progr%C3%A8s_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pigeons du 19e : identifier l’oiseau pour dater le nid',
    intro: 'Les durées de notre calendrier sont celles du biset, le plus présent en façade. Vérifiez donc à qui vous avez affaire avant de cocher des jours.',
    items: [
      {
        nom: 'Le biset, celui du calendrier',
        texte: 'Tête sombre, cou à **reflets métalliques**, pas la moindre plume blanche au cou. À l’état sauvage, il élève ses petits dans une cavité de falaise ; une loggia au dixième étage joue le même rôle. Il peut enchaîner plusieurs couvées dans l’année et reprendre un nid ancien. Notre fenêtre d’action se situe donc entre un départ et une nouvelle ponte.',
        photo: { ...PH_BISET, legende: 'Un **couple de bisets** : si deux oiseaux restent ensemble au même endroit, ouvrez l’œil sur les recoins.' },
      },
      {
        nom: 'Le ramier, celui des grands arbres',
        texte: 'Avec les Buttes-Chaumont et la Villette, il a de quoi se loger sans vous. Il lui arrive quand même de préférer un bac à fleurs. On le reconnaît à sa **masse**, à sa poitrine lavée de rose et aux taches blanches du cou. Pour lui, nous ne promettons pas de date au jour près : nous nous fions aux photos que vous envoyez.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier et sa nichée** : les jeunes au nid indiquent que la seconde partie de l’attente a commencé.' },
      },
      {
        nom: 'Le nid, votre point de départ',
        texte: 'Des tiges sans œuf : vous êtes au **jour zéro**, tout est encore possible, une visite suffit. Un œuf ou deux : le décompte commence, et la loi interdit d’y toucher. Une coquille ouverte et deux petites masses serrées : l’éclosion a eu lieu. Notez la date de cette découverte sur le calendrier de la cuisine, elle vaut de l’or.',
        photo: { ...PH_NID, legende: 'Une **ponte complète** : c’est la photo à nous envoyer, avec le jour où vous l’avez vue.' },
      },
      {
        nom: 'Le dépôt, votre indice de durée',
        texte: 'Quelques taches rondes : l’oiseau vient d’arriver. Un anneau épais autour du nid : des petits y ont grandi. Une croûte grise et dure : le lieu sert depuis longtemps. Dans ce dernier cas, la **poussière** est à craindre, car elle peut transmettre l’ornithose à celui qui la respire. On n’y touche qu’avec de l’eau et une protection.',
        photo: { ...PH_FIENTES, legende: 'Une **couche ancienne** : elle raconte une occupation longue et se retire à l’humide.' },
      },
    ],
  },
  local: {
    titre: 'Un nid de pigeon dans le 19e, semaine par semaine',
    paras: [
      '**Avant la semaine 1 : les tiges.** Un couple revient au même angle, une brindille au bec. Rien n’est pondu. Retirez les tiges chaque matin, videz le coin, appelez pour la pose. C’est la seule période où tout se règle d’un coup, et elle peut être très courte. Dans une loggia de tour où l’on ne sort qu’en été, elle passe facilement sans témoin.',
      '**Semaines 1 à 3 : les œufs.** L’adulte ne bouge presque plus. La couvaison prend de 16 à 19 jours. Vous pouvez encore utiliser votre balcon avec douceur, mais le bac reste où il est. Profitez de ce calme pour organiser la suite : mesures, accord du bailleur ou du syndic, choix de la protection. Un dossier prêt à la troisième semaine évite de courir à la huitième.',
      '**Semaines 3 à 8 : les petits.** Les parents font la navette et la salissure augmente. C’est le moment le plus ingrat. Protégez le sol autour avec un carton que l’on jette, sans approcher du nid. Fermez la fenêtre voisine. Vers **35 à 37 jours**, les jeunes commencent à voler. Entre la ponte et ce premier vol, comptez donc environ sept à huit semaines.',
      '**Après l’envol : quelques jours pour agir.** Un jeune peut revenir dormir, un adulte peut préparer la suite. Vérifiez le nid matin et soir. Deux constats de vide, et nous venons : retrait, nettoyage humide, désinfection, fermeture. Attendre « la semaine prochaine » est l’erreur classique, car le même nid peut resservir et **remettre le compteur à zéro**.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Paris 19e (75019) : quatre rendez-vous possibles avec nous',
    etapes: [
      { t: 'Le jour de la photo', x: 'Vous nous écrivez, nous situons le nid dans son calendrier et vous disons s’il faut agir ou patienter. Un premier prix est donné : **à partir de 150 € TTC, pose comprise**, pour un rebord ou un balcon. Terrasse, façade ou combles : devis gratuit après examen ([ce qui fait varier le prix](/tarifs/pigeons)).' },
      { t: 'Le temps de l’attente', x: 'Rien à payer, rien à démonter. Vous envoyez une photo de temps en temps, nous ajustons la date. Si la salissure devient gênante pour l’étage inférieur, nous indiquons ce qui peut être protégé sans déranger la nichée.' },
      { t: 'La visite complète', x: 'Le nid vide est retiré mouillé, puis le sol, le mur et le garde-corps sont lavés et désinfectés. Une fois le support sec, nous posons la protection choisie : **filet** pour une loggia, pics pour un bord, fil pour une rambarde, grillage pour un accès au toit.' },
      { t: 'La vérification à froid', x: 'Quelques semaines plus tard, regardez si les oiseaux ont renoncé. Une photo suffit. S’ils ont trouvé une fente, nous la fermons : la pose est couverte par une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Pas d’exterminateur pour un nid : cinq calendriers imaginés dans le 19e',
    cas: [
      { t: 'Jour 0, des tiges au douzième étage', x: 'Situation type : trois brindilles dans l’angle d’une loggia, aucun œuf. L’occupant les retire, dégage un vélo et nous appelle. Nettoyage, filet, terminé. C’est le scénario le plus court de la liste, et le plus économique en patience.' },
      { t: 'Jour 5, deux œufs près du canal', x: 'Imaginons un balcon sur le quai, deux œufs dans une caisse de bouteilles. On ne déplace pas la caisse. Nous inscrivons une date d’envol approximative, faisons valider le filet par le syndic entre-temps, et la pose se cale sur le premier matin où le nid est vide.' },
      { t: 'Jour 30, deux jeunes et un déménagement', x: 'Un locataire rend ses clés dans quinze jours, les petits sont encore au nid. Dans ce scénario, il prévient le propriétaire par écrit, photo à l’appui, et lui transmet notre devis. Le suivant n’a pas de mauvaise découverte, et la **date de pose** survit au changement d’occupant.' },
      { t: 'Jour 60, le nid vide que l’on garde', x: 'Les oiseaux sont partis, on souffle, on remet le ménage à plus tard. Trois semaines après, une nouvelle ponte. Ce cas d’école explique notre insistance : une fois l’envol constaté, la visite passe en tête de liste.' },
      { t: 'Date inconnue, le grenier de la Mouzaïa', x: 'Une maison, des bruits, une tuile décalée. Personne ne sait depuis quand. Nous inspectons avant de réparer. Si le grenier est vide, on nettoie et on grillage. S’il abrite des petits, le couvreur attend, et nous fixons l’ordre des interventions avec lui.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur, syndic, locataire : qui prend en charge les pigeons dans le 19e ?',
    paras: [
      '**Si vous louez**, la règle de départ est l’entretien courant : laver son balcon, libérer sa gouttière. Ces tâches figurent dans les réparations locatives. Un dépigeonnage avec pose de filet sort de ce cadre. Dans l’arrondissement, environ un tiers des résidences principales sont des HLM loués vides, selon l’Insee : pour ces locataires, l’accord se demande au **bailleur social**, via le gardien ou l’agence.',
      '**Si l’immeuble est en copropriété**, le balcon s’entretient côté occupant, la façade et la toiture se décident ensemble. Profitez des semaines d’attente pour écrire au syndic : la couvaison est longue, une réponse l’est parfois aussi. Mentionnez la date prévue d’envol dans l’objet du courrier. Une échéance écrite fait remonter un dossier.',
      '**Si vous possédez une maison**, tout dépend de vous, toit compris. Demandez un devis unique pour l’inspection, le nettoyage et la fermeture. Et si le logement est loué, clarifiez avant les travaux ce qui revient à chacun, avec [ce guide des frais entre locataire et propriétaire](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Il y a deux œufs de pigeon sur mon balcon à Paris 19e : combien de temps vais-je attendre ?', a: 'Sept à huit semaines environ si la ponte vient d’avoir lieu : 16 à 19 jours de couvaison, puis 35 à 37 jours jusqu’aux premiers vols. Si les petits sont déjà nés, retirez trois semaines à ce calcul.' },
    { q: 'Puis-je déplacer le nid de quelques mètres pour utiliser ma loggia ?', a: 'Non. Déplacer un nid occupé revient à le mettre en péril, ce que le code de l’environnement interdit. Laissez un passage, limitez les allées et venues près de l’angle, et gardez les enfants à distance.' },
    { q: 'Comment savoir si un nid de pigeon est vraiment abandonné ?', a: 'Pas d’œuf, pas de petit, aucun adulte qui revient lors de deux contrôles, un le matin et un le soir. Dans le doute, posez-nous la question avec une photo. Les étapes du retrait sont dans l’article [enlever un nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'J’habite une tour des Orgues de Flandre : faut-il traiter tous les étages ?', a: 'Pas forcément tous, mais il faut les regarder tous. Un relevé permet d’équiper les loggias occupées et leurs voisines directes. Le bailleur ou le syndic peut lancer ce recensement avec un mot dans les boîtes aux lettres.' },
    { q: 'Vivre près des Buttes-Chaumont augmente-t-il le risque d’avoir un nid ?', a: 'Un parc de près de 25 hectares offre des arbres aux oiseaux, ramier compris. Une jardinière voisine peut lui servir d’annexe. Gardez-la plantée serré et surveillez-la quand elle se dégarnit.' },
    { q: 'Et si l’oiseau aperçu près du bassin de la Villette n’est pas un pigeon ?', a: 'Alors notre dépigeonnage ne le concerne pas. Si un oiseau que vous ne connaissez pas s’est installé chez vous, prenez une photo et ne touchez à rien : son espèce est peut-être protégée.' },
    { q: 'Combien facturez-vous une loggia dans le 19e ?', a: 'Un balcon démarre à **150 € TTC, pose comprise**. Pour une loggia très large ou une hauteur particulière, nous établissons un devis gratuit. Le prix ne change pas selon le jour de la semaine. Consultez [la page des tarifs](/tarifs/pigeons).' },
    { q: 'Le gardien de ma résidence peut-il retirer lui-même un nid vide ?', a: 'Oui s’il est réellement vide et abandonné, avec des gants, un masque FFP2 et un pulvérisateur d’eau. Mais retirer sans fermer l’accès ne fait que préparer la place pour le nid suivant.' },
    { q: 'Que faire pendant la couvaison si je dois sortir sur mon balcon tous les jours ?', a: 'Sortez calmement, toujours du même côté. Une présence calme le dérange moins qu’une irruption. Évitez les gestes brusques, les nettoyages à grande eau et les visites de curieux près du nid.' },
    { q: 'Ma maison de la Mouzaïa a des pigeons sous le toit : par quoi commencer ?', a: 'Par une inspection, pas par la fermeture. Il faut savoir s’il y a des œufs ou des petits. Ensuite viennent le nettoyage du grenier et la pose d’un grillage, sur devis. Un couvreur interviendra s’il manque des tuiles.' },
    { q: 'Peut-on prévoir le dépigeonnage dès maintenant alors que les petits sont au nid ?', a: 'Oui, et c’est même conseillé. Nous réservons une période, vous confirmez par une photo du nid vide. L’accord du propriétaire et le choix du matériel seront déjà réglés.' },
    { q: 'Le pigeon va-t-il revenir pondre au même endroit ?', a: 'C’est possible : le biset peut réutiliser son nid, et un couple mène jusqu’à sept ou huit couvées par an. Seule une barrière met fin à la série. Un simple coup de balai lui rend service.' },
    { q: 'Les parents abandonnent-ils les petits si quelqu’un s’approche ?', a: 'Nous ne pouvons pas vous le promettre dans un sens ni dans l’autre. Par prudence, on observe de loin, derrière la vitre, et on ne touche ni aux jeunes ni aux œufs.' },
    { q: 'Est-il sain de garder un nid près de la chambre ?', a: 'Tenez la fenêtre fermée et ne remuez pas le dépôt. Le risque vient des poussières de fientes sèches. Une personne dont les défenses sont affaiblies doit rester à l’écart du nettoyage et peut demander conseil à son médecin.' },
    { q: 'Un nid de pigeon peut-il amener des puces dans l’appartement ?', a: 'Un vieux nid peut héberger divers parasites et insectes. Retirez-le vite une fois vide. Si vous êtes piqué aux chevilles, le chat ou le chien est une piste plus classique : voyez [les puces à Paris 19e](/puces/paris-19).' },
    { q: 'Quelle protection convient à un garde-corps vitré de résidence récente ?', a: 'Le dessus de la vitre est fin, mais l’oiseau s’y perche. Un fil tendu ou un filet passant devant l’ouverture donne de bons résultats. Aucun perçage dans le verre : les attaches se placent sur la structure.' },
    { q: 'Tuer les adultes ferait-il gagner du temps ?', a: 'Non, et nous ne le faisons pas. Les petits mourraient dans le nid, ce qui serait cruel et illégal. Notre travail consiste à attendre l’envol, puis à rendre l’endroit inutilisable pour une prochaine couvée.' },
    { q: 'Nourrir les pigeons au bord du canal est-il permis ?', a: 'Non. Le règlement sanitaire l’interdit et la Ville de Paris annonce une amende de 135 €. Cette règle vaut aussi depuis une fenêtre, même pour un quignon de pain.' },
    { q: 'Allez-vous à Pantin, aux Lilas ou au Pré-Saint-Gervais ?', a: 'Oui, comme à Aubervilliers. Côté Paris, nos pages voisines sont [dépigeonnage à Paris 10e](/depigeonnage/paris-10), [à Paris 18e](/depigeonnage/paris-18) et [à Paris 20e](/depigeonnage/paris-20). La méthode générale est décrite sur [notre page pigeons](/services/pigeons).' },
    { q: 'Que dois-je écrire dans mon message pour recevoir une date de pose ?', a: 'La date à laquelle vous avez vu les œufs ou les petits, l’étage, et si vous êtes locataire. Joignez une photo du nid et une de la loggia entière, au **07 68 07 72 19**. Nous répondons avec une période et un prix.' },
  ],
  faqComplete: true,
  sources: [
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    GEO,
    INSEE,
    wiki('19e arrondissement de Paris', 'quartiers, bassin de la Villette, parcs'),
    wiki('Parc des Buttes-Chaumont', 'superficie'),
    PARIS_PIGEONS,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Nid de pigeon à Paris 19e (75019) : le calendrier en sept lignes',
      points: [
        '**Tiges seules** : on retire, on ferme, c’est réglé.',
        '**Œufs** : 16 à 19 jours de couvaison, on prépare la suite.',
        '**Petits au nid** : environ cinq semaines, on protège le sol.',
        '**Envol** : deux vérifications, un matin et un soir.',
        '**Nid vide** : nettoyage humide et protection sans traîner.',
        '**Nouvelle ponte** : tout recommence, d’où l’intérêt d’agir vite.',
        '**Coût d’un balcon ou d’un rebord** : à partir de 150 € TTC, pose comprise, avec un an de garantie ([grille complète](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Les durées de ce calendrier sont des moyennes publiées, pas des promesses : une nichée peut prendre un peu d’avance ou de retard. Les sources figurent en bas de page. Pour voir la dernière étape en images, consultez [un balcon nettoyé avant la pose du filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un calendrier de pigeon ne s’applique pas aux autres oiseaux. Nids de martinets, d’hirondelles et de moineaux sont protégés : nous n’y touchons pas et ne condamnons pas leur entrée. Vérifiez l’espèce avec [cet outil](/identifier-nuisible).',
    methodes: {
      titre: 'Protection anti-pigeons à Paris 19e : quoi poser, et à quel moment',
      intro: 'Certaines solutions peuvent s’installer dans la minute où l’on constate l’absence de nid. D’autres exigent une préparation. Voici nos cinq techniques, rangées de la plus simple à la plus préparée.',
      items: [
        { t: 'Les pics, dès que le bord est libre', x: 'Un appui, une poutrelle, le dessus d’une applique : l’**inox** se colle ou se visse sur une surface lavée et sèche. Peu de mesures à prendre. Attention, ils ne servent à rien au fond d’une loggia, où l’oiseau vit par terre.' },
        { t: 'Le fil, quand la vue compte', x: 'Sur un garde-corps face au bassin ou au parc, personne ne veut de barrière visible. Un fil fin, tendu à la bonne hauteur, empêche l’atterrissage. Il demande deux points d’ancrage solides, à repérer sur la photo.' },
        { t: 'Le filet, à mesurer pendant l’attente', x: 'C’est le **traitement de référence** d’une loggia. Largeur, hauteur, emplacement des attaches : tout peut se préparer pendant la couvaison. Le jour où le nid est vide, il ne reste qu’à nettoyer et à tendre.' },
        { t: 'Le grillage, après inspection des combles', x: 'Réservé aux ouvertures de toiture. Il ferme le passage et conserve l’aération. On ne le pose qu’après avoir éclairé chaque recoin, car un oiseau enfermé ne prévient pas.' },
        { t: 'Le nettoyage humide, toujours au bon moment', x: 'Avant l’envol, il se limite à ce qui est loin du nid. Après, il concerne tout : sol, plinthes, rail de la baie vitrée. Les sacs sont fermés sur place, et la désinfection termine le travail.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des pigeons dans le 19e avec une équipe qui sait attendre',
      items: [
        { t: 'Une date plutôt qu’un flou', x: 'Vous obtenez une période d’envol estimée, que nous corrigeons au fil de vos photos.' },
        { t: 'Un conseil gratuit pendant l’attente', x: 'Vous pouvez nous écrire sans payer un passage inutile. Venir pour constater des œufs ne servirait personne.' },
        { t: 'Une lecture par colonne de balcons', x: 'Sur une tour, nous raisonnons à la verticale : le voisin du dessus et celui du dessous comptent autant que votre étage.' },
        { t: 'Un accès réfléchi', x: 'Loggia, toit, dalle : la voie la plus simple est cherchée avant tout traitement. Une nacelle n’est prévue au devis que si besoin.' },
        { t: 'Aucun oiseau sacrifié', x: 'Notre dépigeonnage n’emploie ni appât, ni cage, ni colle. La nichée grandit, s’en va, et l’adresse est fermée derrière elle.' },
        { t: 'Un tarif qui ignore le calendrier', x: 'Si l’envol a lieu un vendredi, nous pouvons intervenir le samedi sans facturer davantage.' },
      ],
    },
    attente: {
      titre: 'Pendant la couvaison dans le 19e : vivre avec un nid quelques semaines',
      faire: [
        'Noter la **date de la première photo** et celle de l’éclosion.',
        'Poser un **carton** au sol, à distance du nid, et le jeter plié.',
        'Prévenir le **bailleur** ou le syndic pour obtenir l’accord de pose.',
        'Montrer le nid aux enfants **derrière la vitre**.',
        'Ranger ailleurs ce qui n’est pas contre le **nid occupé**.',
      ],
      eviter: [
        'Secouer, tourner ou **refroidir les œufs**.',
        'Apporter à boire ou à **manger aux parents**.',
        'Allumer un **barbecue** ou une cigarette juste à côté.',
        'Fermer un volet qui couperait le **passage des adultes**.',
        'Laisser le nid vide en place **« pour plus tard »**.',
      ],
      note: 'Vous entendez quelque chose mais ne trouvez aucun nid ? Le bruit vient peut-être de l’intérieur : voici [comment reconnaître l’animal du faux plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Attendre l’envol ne coûte rien. Dans le 19e, le prix d’un dépigeonnage se calcule sur la surface à fermer, l’état du sol et l’accès, jamais sur le nombre de semaines passées à patienter.',
    garantie: {
      titre: 'Un an de garantie, soit le temps de voir passer toutes les tentatives',
      paras: [
        'Un couple de bisets peut nicher plusieurs fois dans la même année. Une protection sérieuse doit donc résister à plusieurs essais, pas à un seul. C’est le sens de notre **garantie d’un an** : si l’oiseau découvre un passage au troisième mois ou au dixième, nous venons le supprimer. Gardez le devis et deux photos de la pose neuve, elles serviront de comparaison.',
        'Dans un logement en hauteur, le vent travaille les attaches. Passez la paume sur le câble une fois par saison ; s’il s’enfonce mollement, écrivez-nous. Une plume prise dans la maille se retire sans outil. Une **ouverture**, même de la taille d’un poing, se signale sans attendre.',
      ],
    },
    pros: {
      titre: 'Résidences, salles, écoles, commerces du 19e : planifier le dépigeonnage',
      intro: 'Pour un gestionnaire, le calendrier d’un nid s’ajoute à celui des travaux, des spectacles et des vacances. Nous les faisons coïncider.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Relevé par bâtiment, tri entre logements libres, occupés et souillés, pose par vagues. Les gardiens savent ainsi quels nids laisser en place.' },
        { t: 'Lieux de culture et de spectacle', x: 'Grandes charpentes, auvents, entrées du public : l’inspection se fait bien avant la saison, pour qu’une couvée ne bloque pas un montage.' },
        { t: 'Établissements scolaires', x: 'Préau, rebords de cour, local à vélos. Le contrôle se place avant une période de vacances, et la pose pendant, quand la cour est vide.' },
        { t: 'Restaurants des quais', x: 'Pergolas et stores se vérifient avant l’ouverture de la terrasse. Une simple tige repérée ce jour-là évite de condamner une table. Nos services : [espace professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Un calendrier de prévention pour votre balcon du 19e',
      items: [
        { t: 'Chaque semaine : un tour d’horizon', x: 'Trente secondes, porte ouverte, les yeux vers les angles et sous la table. Une tige isolée n’est pas un déchet du vent, c’est un avertissement.' },
        { t: 'Chaque mois : un déplacement', x: 'Tournez les bacs, changez la chaise de place. Un décor qui bouge n’est pas un décor où l’on niche.' },
        { t: 'À chaque saison : un lavage', x: 'Sol mouillé, siphon dégagé, restes de feuilles enlevés. Vous repérez au passage une attache fatiguée ou un trou dans un filet.' },
        { t: 'Avant chaque départ : un vide', x: 'Pliez, empilez, rentrez. Si vous partez plusieurs semaines, demandez à un voisin d’ouvrir la porte-fenêtre une ou deux fois.' },
        { t: 'Une fois par an : la partie commune', x: 'Dalles, auvents et locaux techniques doivent figurer dans la tournée du gardien. Les restes de repas aussi, car ils [nourrissent les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 19e (75019) : quand le calendrier ne tient plus',
      paras: [
        'Certains événements bousculent tout. Un jeune tombé au fond d’un puits de lumière, un filet arraché par le vent qui retient un adulte, une descente pluviale engorgée au-dessus d’un logement, une livraison bloquée par un sol souillé : signalez-les comme une **urgence**. Tenez les gens à l’écart et ne tentez pas de vous hisser vers l’animal.',
        'Composez le **07 68 07 72 19**, chaque jour de la semaine. Nous disons franchement ce qui relève de nous : dégager, nettoyer, sécuriser. Un oiseau blessé doit rejoindre un centre de soins pour animaux sauvages. En urgence, on pare au plus gênant ; le traitement complet reprend ensuite sa place dans le calendrier, sans surcoût pour un dimanche ou une soirée.',
      ],
    },
    mairieNote: 'La **mairie du 19e** ne vient pas enlever un nid chez un particulier. Locataire HLM, écrivez à votre **bailleur** ; copropriétaire, à votre **syndic**. Les parcs et les quais dépendent de leurs gestionnaires publics, à qui l’on peut signaler un nourrissage répété.',
  },
}

export default fiche
