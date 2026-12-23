// Fourmis à Bagneux (92220) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : le devis expliqué. Ce qui fait varier le prix d’un traitement selon le logement, l’espèce, les accès et les logements voisins.
// Faits sur la ville : geo.api.gouv.fr (92007) ; Insee RP 2023 ; dossier derat-blocs/dossiers/bagneux.txt (Wikipédia : coulée verte,
// espaces verts, fontaine Gueffier et aqueducs, vingtaine de cités, cité des Musiciens au nord, Tertres-Cuverons au sud, lignes 4 et 13,
// ZAC Victor-Hugo, place Dampierre, communes limitrophes).
// Écartés : opération des Tertres (état actuel incertain), Grand Paris Express (date absente), arbres remarquables (total absent),
// fossiles, étymologie, personnes nommées. Page département absente : non liée.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92007', 'Bagneux')
const WIKI_BA = wiki('Bagneux (Hauts-de-Seine)', 'coulée verte du Sud-Parisien, espaces verts, sources et aqueducs, cités et grands ensembles, métro lignes 4 et 13, quartier Victor-Hugo, communes limitrophes')
const INSEE_BA = { label: 'Insee, dossier complet, Bagneux (92007) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92007' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un studio près du terminus de la ligne 4, un pavillon au bord d’un sentier, un immeuble entier le long de la coulée verte : à Bagneux, trois problèmes de fourmis ne donnent pas trois fois le même devis. Voici, sans jargon, ce qui fait varier le prix, les renseignements à nous donner, et la méthode que ce prix finance : trouver la piste, nourrir la colonie d’appât, atteindre la reine.',
  societe: {
    titre: 'Société de désinsectisation à Bagneux (92220) : un devis que l’on comprend avant d’ouvrir la porte',
    paras: [
      'Demander « combien pour des fourmis ? » revient à demander le prix d’un trajet sans donner l’adresse. À Bagneux, **44 572 habitants** et **4,18 km²** selon geo.api.gouv.fr, l’adresse change en effet la réponse. L’Insee y recense 18 058 appartements et 1 815 maisons. Wikipédia ajoute une vingtaine de cités, un vieux centre, une coulée verte et des espaces verts publics qui couvrent plus de **11 %** de la commune. Chacun de ces terrains demande sa façon de travailler.',
      'Notre **société de désinsectisation** préfère expliquer son calcul. Le premier renseignement est l’espèce, car elle décide de l’appât et de l’étendue des recherches. Viennent ensuite le nombre de pièces, l’accès au nid, et la question qui compte le plus en immeuble : votre logement est-il le seul touché ? Avec trois photos et cinq réponses, nous savons déjà chiffrer un cas ordinaire. Le devis est gratuit et vous restez libre de le refuser.',
      'L’équipe vient de **Saint-Maurice**, dans le département voisin, tous les jours, soirées et week-ends inclus. Le même appel peut servir pour autre chose : nous traitons à Bagneux les [rats et souris](/deratisation/bagneux), les [punaises de lit](/punaises-de-lit/bagneux), les [nids de guêpes](/destruction-nid-guepes/bagneux) et ceux de [frelons](/destruction-nid-frelon/bagneux). Signalez-le au moment du devis, chaque nuisible demande son propre matériel.',
    ],
  },
  chiffres: [
    { valeur: '5 à 10 jours', texte: 'c’est ce qu’il faut à un appât pour réduire nettement les passages, d’après l’université de Californie. Attendez ce délai avant de juger si la dépense valait la peine, la colonie entière pouvant demander des semaines.', source: UC_IPM_FOURMIS },
    { valeur: '9 741 logements', texte: 'HLM loués vides à Bagneux en 2023, soit 51,9 % des résidences principales. Pour ces foyers, la première démarche consiste à prévenir le bailleur, avant de payer quoi que ce soit.', source: INSEE_BA },
    { valeur: '1 815 maisons', texte: 'dans la commune, 9 % des logements. Leur devis inclut un examen extérieur : terrasse, allée, bas des portes, abri de jardin.', source: INSEE_BA },
    { valeur: '5 000 à 15 000', texte: 'fourmis : voilà l’effectif d’une colonie de Lasius niger, variable avec la saison. On paie pour atteindre la reine qui les produit, pas pour balayer les vingt qui traversent l’évier.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Bagneux : cinq adresses et ce qu’elles changent dans le devis',
    intro: 'Du vieux centre aux grands ensembles, la ville réunit des bâtis très différents, reliés par des sentiers et par la coulée verte. Pour chaque décor, nous indiquons ce que le technicien doit prévoir, donc ce qui pèse sur le prix.',
    zones: [
      {
        nom: 'Place Dampierre et le vieux Bagneux',
        texte: 'Une vaste place pavée, un mur végétalisé, des toits de tuiles et la flèche de l’église : le centre ancien a gardé des maisons serrées et des murs épais. **Ce que cela change :** la recherche dure un peu plus longtemps, parce que les files se perdent dans une fissure ou sous un seuil usé. En contrepartie, le nid se laisse parfois atteindre dans la cour. Précisez l’âge approximatif de la maison, joignez une photo du bas de la façade et dites-nous si une cave se trouve sous la pièce touchée.',
        photo: photoVille('bagneux', 'place-dampierre.jpg', 'La place Dampierre pavée, un mur végétalisé, la flèche de l’église et des maisons à toits de tuiles', 'La **place Dampierre** : la petite fourmi des pavés y vit dehors, seul le seuil d’une maison justifierait une ligne de devis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Dampierre_-_Bagneux_(FR92)_-_2023-07-30_-_1.jpg'),
      },
      {
        nom: 'Les sentiers et les maisons, comme rue des Blains',
        texte: 'Des haies hautes, un passage réservé aux piétons, des jardins de part et d’autre : le décor est plaisant et il compte dans l’organisation. **Ce que cela change :** l’accès. Dites-nous où l’on peut stationner et si le jardin communique avec la rue sans traverser la maison. Pour le reste, une seule file au bas d’une baie vitrée est un travail simple. Une pergola rongée ou une dalle à soulever demande davantage de temps.',
        photo: photoVille('bagneux', 'rue-des-blains.jpg', 'Un sentier piéton bordé de haies dans un quartier de maisons à Bagneux', 'Un sentier de la **rue des Blains** : une photo de l’accès et du jardin évite les surprises le jour de la visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Blains_-_Bagneux_(FR92)_-_2023-07-30_-_7.jpg'),
      },
      {
        nom: 'Le long de la coulée verte',
        texte: 'La promenade traverse la ville entre des talus plantés, sur le tracé partiel d’un ancien chemin de Compostelle. **Ce que cela change :** rien, tant que les fourmis restent dans l’herbe. Nous ne chiffrons pas un traitement de talus, ni de jardin, pour leur simple présence, puisqu’elles y rendent service en aérant le sol. Le devis démarre à la limite du logement, là où une file entre par une porte-fenêtre ou un passage de câble.',
        photo: photoVille('bagneux', 'coulee-verte.jpg', 'La coulée verte du Sud-Parisien à Bagneux, avec ses talus plantés', 'La **coulée verte** : des fourmis dans le talus ne coûtent rien à personne, celles de votre cuisine font l’objet d’un devis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_Verte_Bagneux_Hauts_Seine_1.jpg'),
      },
      {
        nom: 'Les résidences et les grands ensembles, du nord au sud',
        texte: 'Wikipédia situe la cité des Musiciens au nord, les ensembles Abbé-Grégoire-Mirabeau-Lincoln et Tertres-Cuverons au sud. **Ce que cela change :** l’échelle. Un locataire peut nous montrer ses fourmis, mais l’immeuble a un gestionnaire, et lui seul peut commander un traitement des gaines ou de la cage d’escalier. Le prix se calcule alors pour un groupe de logements. Votre rôle consiste à fournir l’étage, la pièce et les photos.',
        photo: photoVille('bagneux', 'jardin-ilan-halimi.jpg', 'Allée bétonnée du jardin Ilan-Halimi entre une ganivelle, des fleurs roses, des marronniers et des immeubles', 'Le **jardin Ilan-Halimi**, entre arbres et immeubles : pour une résidence, on chiffre un ensemble de logements et non une pelouse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Ilan_Halimi_-_Bagneux_(FR92)_-_2023-08-01_-_1.jpg'),
      },
      {
        nom: 'Autour du terminus Bagneux - Lucie Aubrac',
        texte: 'La ligne 4 arrive ici, dans un secteur en plein renouvellement avec l’opération Victor-Hugo, qui prévoit logements et équipements publics. **Ce que cela change :** le type de recherche. Dans un appartement récent, les cloisons sont propres mais creuses, et la file suit un passage de tuyau, de câble ou le rail d’une baie. Si l’immeuble vient d’être livré, relisez aussi vos garanties de construction avec le syndic : un joint oublié peut relever de l’entreprise.',
        photo: photoVille('bagneux', 'metro-lucie-aubrac.jpg', 'La station Bagneux-Lucie-Aubrac, terminus de la ligne 4 du métro', 'La station **Bagneux - Lucie Aubrac** : autour du terminus, un logement neuf se chiffre comme un ancien, espèce et accès d’abord.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Station_Bagneux_Lucie_Aubrac_M%C3%A9tro_Paris_Ligne_4_-_Bagneux_(FR92)_-_2025-10-18_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis possibles à Bagneux, quatre devis différents',
    intro: 'Pour une même cuisine et une même surface, deux prix restent possibles : l’espèce en est la première raison. Mieux vaut donc la connaître avant de comparer des offres.',
    items: [
      {
        nom: 'Fourmi noire des jardins (Lasius niger)',
        texte: '**Le cas simple, en général.** Longue de **3 à 5 mm**, brun noir, elle vient du sol et entre par un point précis. Le temps passé sert à trouver ce point, puis à y placer un appât. Sa reine peut vivre vingt ans, et même plus de 28 en laboratoire, ce qui explique pourquoi une bombe à quelques euros se rachète chaque printemps. En rez-de-chaussée ou en pavillon, c’est sur elle que porte d’ordinaire notre premier chiffrage.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : une file, une entrée, un gel, voilà le devis le plus court que nous établissons à Bagneux.' },
      },
      {
        nom: 'Fourmi pharaon (Monomorium pharaonis)',
        texte: '**Le cas à partager.** De **1,5 à 2,5 mm**, jaune pâle, elle occupe toute l’année les **bâtiments chauffés** : immeubles, hôpitaux, résidences. Un prix calculé pour un seul appartement peut être une fausse économie si le logement du dessus est touché lui aussi. Nous vous conseillons alors d’alerter le bailleur ou le syndic avec la photo, afin que le devis couvre le bon périmètre.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble balnéolais, sa photo se transmet d’abord au gestionnaire.' },
      },
      {
        nom: 'Fourmi charpentière (Camponotus ligniperda)',
        texte: '**Le cas à deux factures.** Grande, de **7 à 15 mm**, avec une reine d’environ **19 mm**, elle creuse un bois **humide ou abîmé** et laisse de la sciure au pied de l’ouvrage. Notre devis porte sur la colonie. La réparation du poteau, du volet ou du plancher relève d’un artisan, et la fuite d’un plombier ou d’un couvreur. Mieux vaut le savoir dès le départ que le découvrir après, surtout si le logement est loué et que deux interlocuteurs doivent donner leur accord.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : traiter la colonie et réparer le bois sont deux dépenses distinctes, à prévoir ensemble.' },
      },
      {
        nom: 'Petite fourmi des gazons (Tetramorium)',
        texte: '**Le cas sans dépense, tant qu’elle reste dehors.** Brun foncé et menue, elle s’installe sous les **dalles**, entre les **pavés** ou dans les **pelouses**. Une allée qui en abrite n’a besoin d’aucun produit, et nous refuserons de vous vendre une pulvérisation de terrasse. Le calcul change si elle passe le seuil : un point de gel, un joint refait, et la question est en général réglée à la porte.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : entre deux pavés du vieux Bagneux, elle ne mérite ni produit ni dépense.' },
      },
    ],
  },
  local: {
    titre: 'Le devis anti-fourmis à Bagneux, ligne par ligne : quatre critères qui comptent',
    paras: [
      '**L’étendue.** Une cuisine, ou une cuisine, un cellier et deux chambres ? La surface du logement compte moins que le nombre de zones actives. À Bagneux, **35,5 %** des résidences principales ont trois pièces d’après l’Insee, un format où une seule file reste facile à suivre. Faites le tour des pièces avant de nous écrire : une deuxième piste découverte pendant la visite modifie l’intervention.',
      '**L’accès au nid.** Une dalle posée sur du sable se soulève, une chape coulée, non. Quand le nid est à portée, un traitement ciblé accompagne le gel. Quand il ne l’est pas, l’appât fait seul le voyage et demande parfois plusieurs semaines pour venir à bout de la colonie. Aucune des deux situations n’est mauvaise, mais elles n’occupent pas le technicien de la même façon.',
      '**Le voisinage.** Près de quatre résidences principales sur dix datent des années **1946 à 1970**, selon l’Insee, et quelle que soit l’époque d’un immeuble, sa cage d’escalier dessert plusieurs foyers. Si vos voisins voient la même fourmi, un devis collectif évite de payer deux fois des recherches menées dans la même gaine. Un mot dans le hall, validé par le gardien ou le gestionnaire, suffit à le savoir.',
      '**L’eau et le bois.** La ville compte des sources, la fontaine Gueffier et deux aqueducs, mais c’est l’humidité de votre maison qui nous occupe : une gouttière percée, un abri posé à même la terre. Si une charpentière est en cause, le devis indique la pièce de bois à faire réparer. Oublier cette ligne, c’est prendre le risque de recommencer. À l’inverse, si le bois est sain et que l’insecte mesure à peine quelques millimètres, nul besoin de prévoir un menuisier : le budget se limite au traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Bagneux (92220) : ce que le prix comprend, en quatre étapes',
    etapes: [
      { t: 'Le chiffrage, gratuit', x: 'Vous appelez ou vous envoyez vos photos par WhatsApp : l’insecte, la file, la pièce. Nous posons quelques questions sur l’étage, les animaux, les voisins. Vous recevez un prix : **120 € TTC** au départ pour un appartement, un devis sur mesure pour un pavillon, un commerce ou une résidence ([tarifs fourmis](/tarifs/fourmis)). Rien n’est engagé sans votre accord, et vous pouvez garder le devis quelques jours, le temps d’en parler à votre propriétaire ou à votre conjoint.' },
      { t: 'Le diagnostic sur place', x: 'Le technicien vérifie que la réalité correspond aux photos. Il nomme l’espèce, suit la file, cherche le nid, inspecte les seuils et les traversées de murs. Si la situation diffère de ce qui était prévu, il vous l’explique avant de commencer, et vous décidez.' },
      { t: 'Le traitement', x: 'Un **gel appât professionnel** correspondant à l’espèce est placé sur le parcours des ouvrières, qui le transportent jusqu’au nid. C’est la voie la plus sûre vers la reine. S’y ajoute un traitement du nid lorsque celui-ci est accessible. Vous payez un savoir-faire encadré : chaque technicien détient le **Certibiocide**.' },
      { t: 'Les finitions et la suite', x: 'Colmatage des entrées, conseils, attestation. L’effet est en général perceptible en **48 h** ; comptez quelques semaines pour une colonie entière. Un contrôle et un nouveau passage sont prévus si besoin. Les pièces et abords traités restent garantis **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Bagneux (92220) : cinq cas types et la logique de leur devis',
    cas: [
      { t: 'Un deux-pièces, une file', x: 'Fourmis noires au printemps, du bas de la fenêtre au placard à biscuits. Une seule pièce, un accès facile, des voisins sans problème. C’est le tarif de départ, à 120 € TTC. Une photo nette suffit à le confirmer, et le joint de la fenêtre est repris une fois la file éteinte.' },
      { t: 'Un pavillon, trois pistes', x: 'Une file sous la baie, une autre au garage, une troisième dans la salle d’eau. S’agit-il d’une colonie ou de trois ? Le devis prévoit le temps de les suivre une à une, dehors comme dedans. Les photos de la terrasse et du garage évitent une visite préalable.' },
      { t: 'Une cage d’escalier, quatre foyers', x: 'De minuscules fourmis pâles dans plusieurs cuisines superposées. Un traitement isolé serait mal employé. Le bailleur reçoit un devis groupé, avec la liste des logements à ouvrir. Chaque locataire n’a qu’une chose à faire : être présent, ou se faire représenter par une personne de confiance.' },
      { t: 'Un cabanon qui s’effrite', x: 'Des fourmis d’un centimètre, de la sciure sous l’encadrement de la porte. Le devis porte sur les galeries de la charpentière. À côté, nous notons la pièce à remplacer et le sol à drainer. Si le cabanon est en fin de vie, nous le disons : mieux vaut parfois le démonter que le traiter.' },
      { t: 'Une supérette avant la livraison', x: 'Une file longe le rayon des sucres. Le gérant veut un prix, une heure et un papier. Le devis tient compte de la réserve et d’un passage hors ouverture, avant le premier client ou après le dernier. L’appât est placé loin des denrées, et l’attestation remise à la fin trouve sa place dans le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en location à Bagneux : à qui adresser le devis, au bailleur ou à l’occupant ?',
    paras: [
      'Trois ménages balnéolais sur quatre sont locataires : **75,5 %** en 2023, d’après l’Insee. Avant d’accepter un prix, prévenez donc votre propriétaire ou votre bailleur social. La loi du 6 juillet 1989 lui impose, à l’article 6, de fournir un logement décent, et les nuisibles font partie des critères rappelés par service-public.fr. Un devis joint à votre courrier l’aide à répondre vite, sans vous obliger à avancer la somme.',
      'La réponse dépend ensuite de l’origine. Un défaut du bâtiment ou une colonie déjà présente oriente vers le propriétaire. Un problème né de l’usage du logement peut revenir au locataire. Dans les parties communes, c’est le gestionnaire qui commande, et la dépense de désinsectisation peut être répercutée dans les charges. Gardez une copie de chaque échange, avec sa date.',
      'Désaccord sur la facture ? L’ADIL informe gratuitement locataires et propriétaires, et un conciliateur peut proposer une solution écrite. Demandez conseil avant de payer à la place d’un autre ou de retenir une somme. L’article [qui paie le traitement des nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque situation, y compris la copropriété.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-fourmis à Bagneux ?', a: 'À partir de **120 € TTC** pour un appartement. Au-delà d’un cas simple, le total varie avec l’espèce, le nombre de zones actives et les accès. Une maison, un jardin, un commerce ou un immeuble reçoit un devis gratuit ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Quelles photos envoyer pour obtenir un devis juste ?', a: 'Trois suffisent : l’insecte de près avec une pièce de monnaie, la file dans la pièce, et l’endroit où elle disparaît. Pour une maison, ajoutez la terrasse ou le bas de la façade. Écrivez l’étage et le nombre de pièces touchées sous les images.' },
    { q: 'Je suis locataire HLM à Bagneux : dois-je vous appeler ou prévenir le bailleur ?', a: 'Prévenez d’abord le bailleur, par écrit. Il a peut-être déjà un contrat ou d’autres signalements dans l’immeuble. Vous pouvez nous demander un avis sur photo entre-temps. Si vous choisissez de faire traiter votre logement à vos frais, faites-le en connaissance de cause.' },
    { q: 'Le prix est-il plus élevé dans un pavillon que dans un appartement ?', a: 'Il peut l’être, parce que la recherche se fait aussi dehors. Un pavillon a un seuil, une terrasse, parfois un cabanon et un vide sanitaire. À l’inverse, une seule file au bas d’une porte reste une intervention courte. C’est l’objet du devis : partir de votre cas.' },
    { q: 'Pouvez-vous traiter les fourmis de mon jardin près de la coulée verte ?', a: 'Oui si elles entrent chez vous ou creusent un ouvrage en bois, non pour leur seule présence. L’université du Kentucky rappelle leur utilité au jardin. Dépenser de l’argent pour une pelouse où elles ne gênent personne n’est pas un conseil que nous donnerons.' },
    { q: 'Ma maison du vieux Bagneux a des murs épais : cela complique-t-il le traitement ?', a: 'Un peu, car une file peut entrer dans un joint et ressortir ailleurs. Le gel a l’avantage de voyager avec les ouvrières, même là où le technicien n’a pas accès. Laissez les fissures ouvertes jusqu’à notre passage, le maçon viendra ensuite.' },
    { q: 'La fontaine Gueffier et les aqueducs rendent-ils les maisons humides ?', a: 'Nous n’avons aucune raison de le dire. Pour la fourmi charpentière, seule compte l’humidité d’une pièce de bois précise. Vérifiez vos gouttières, un poteau planté en terre, le dessous d’un évier. Si le bois est dur et sec, cherchez une autre explication.' },
    { q: 'Mon immeuble proche du terminus de la ligne 4 est récent : pourquoi des fourmis ?', a: 'Parce qu’un bâtiment neuf a lui aussi des passages. Une réservation de tuyau, un rail de baie, un joint de seuil suffisent. Photographiez l’endroit et montrez-le au syndic, car un défaut de finition peut relever du constructeur, indépendamment du traitement.' },
    { q: 'Un devis peut-il concerner toute une cage d’escalier ?', a: 'Oui, et c’est parfois le choix le plus économe. Le gestionnaire nous indique les logements touchés et ceux qui les entourent. Nous chiffrons l’ensemble, avec les parties communes si nécessaire. Un calendrier affiché dans le hall aide ensuite chacun à être présent.' },
    { q: 'Faut-il payer avant de savoir de quelle fourmi il s’agit ?', a: 'Non, l’identification sur photo et le devis sont gratuits. Si l’image est floue, nous vous en demandons une autre. Vous pouvez aussi essayer notre outil [identifier un nuisible](/identifier-nuisible) ou regarder les portraits de la page [espèces de fourmis](/fourmis).' },
    { q: 'Comment comparer deux devis contre les fourmis ?', a: 'Lisez ce qu’ils promettent, pas seulement le total. L’espèce est-elle nommée ? La méthode vise-t-elle la reine ? Les zones et la garantie sont-elles écrites ? Le professionnel a-t-il le Certibiocide ? Méfiez-vous d’un montant annoncé sans la moindre question sur votre logement.' },
    { q: 'Les boîtes du commerce coûtent moins cher : pourquoi pas ?', a: 'Elles peuvent convenir à un petit passage de fourmis noires. Leur limite est l’appât unique : s’il ne plaît pas à l’espèce, il reste plein. Si rien n’a changé au bout de quelques semaines, ou si l’insecte est jaune pâle ou très grand, demandez une identification avant d’en racheter.' },
    { q: 'Et la pulvérisation, moins chère elle aussi ?', a: 'Elle donne un sol propre pour un temps court. L’université de Californie indique qu’elle tue les fourmis visibles et laisse le nid en place. Vous risquez de payer plusieurs aérosols, puis un professionnel, qui devra attendre que le produit cesse de gêner l’appât.' },
    { q: 'Que se passe-t-il si vous trouvez plus de travail que prévu ?', a: 'Le technicien s’arrête et vous en parle. Une seconde piste ou un nid inattendu change parfois l’organisation. Vous recevez l’explication, vous donnez ou non votre accord. D’où l’intérêt d’inspecter toutes les pièces avant de nous écrire, même celles où vous n’allez jamais.' },
    { q: 'La réparation du bois ou des joints est-elle comprise ?', a: 'Le colmatage des entrées repérées, oui, il fait partie de notre travail. Une menuiserie, une dalle ou une façade, non. Nous vous indiquons la pièce concernée et le problème à corriger ; un artisan établit ensuite son propre devis.' },
    { q: 'Combien de temps faut-il pour voir que l’argent est bien dépensé ?', a: 'Quarante-huit heures en général pour une première baisse. Un appât fait nettement reculer les fourmis en 5 à 10 jours selon l’université de Californie, et la colonie complète peut demander des semaines. Jugez le résultat sur la file, pas sur une ouvrière isolée.' },
    { q: 'Que couvre la garantie d’un an à Bagneux ?', a: 'Les zones traitées, pendant un an, contre l’espèce visée. Si les mêmes fourmis reviennent au même endroit, appelez-nous avec une photo et la date de notre passage. Les pièces ou les logements qui n’étaient pas dans le devis n’en font pas partie : c’est pourquoi le document les liste.' },
    { q: 'Des fourmis volantes sortent d’une plinthe : faut-il un autre devis ?', a: 'Pas nécessairement, mais signalez-le tout de suite. Des ailées à l’intérieur peuvent indiquer un nid dans le bâtiment, ce qui modifie la recherche. Gardez-en une, photographiez la plinthe, et consultez l’article sur les [fourmis volantes](/blog/fourmis-volantes-maison).' },
    { q: 'Faites-vous des devis dans les villes autour de Bagneux ?', a: 'Oui, dans les sept communes limitrophes : [Montrouge](/fourmis/montrouge), [Châtillon](/fourmis/chatillon), [Fontenay-aux-Roses](/fourmis/fontenay-aux-roses), [Sceaux](/fourmis/sceaux), [Bourg-la-Reine](/fourmis/bourg-la-reine), [Arcueil](/fourmis/arcueil) et [Cachan](/fourmis/cachan).' },
    { q: 'Peut-on obtenir un prix le soir ou le dimanche ?', a: 'Oui, le téléphone et WhatsApp restent ouverts en soirée et le week-end. Appelez le **07 68 07 72 19** avec les réponses à portée de main : étage, pièces, voisins, animaux. Plus la description est complète, plus vite nous pouvons vous donner un montant.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_BA,
    WIKI_BA,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Bagneux (92220) : votre budget en 7 points',
      points: [
        '**Le point de départ** : 120 € TTC pour un appartement, devis gratuit pour tout le reste ([tarifs](/tarifs/fourmis)).',
        '**Le premier critère** : l’espèce. Une photo nette vaut mieux qu’une longue description.',
        '**Le deuxième** : le nombre de pièces où une file circule, pas la surface totale.',
        '**Le troisième** : les voisins. En immeuble, un traitement partagé peut coûter moins à chacun.',
        '**Le bon payeur** : locataire, écrivez au bailleur avant d’accepter un prix.',
        '**La fausse économie** : une bombe élimine des ouvrières et laisse la reine pondre.',
        '**Ce qui reste après** : une attestation et un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Le seul prix écrit sur cette page est le nôtre, celui d’un appartement. Les autres nombres viennent de l’Insee pour les logements, de Wikipédia pour la ville et les espèces, et des universités de Californie et du Kentucky pour l’efficacité des méthodes. Les liens sont en bas de page.',
    interventionNote: 'Pour voir la méthode dans le détail, sans parler d’argent, ouvrez la page [traitement des fourmis](/services/fourmis). Elle vaut pour toute l’Île-de-France, Bagneux compris.',
    methodes: {
      titre: 'Traitement anti-fourmis à Bagneux : cinq postes de travail, et à quoi ils servent',
      intro: 'Un devis bien fait se lit comme une liste d’actions. Voici celles que vous pouvez retrouver dans le nôtre.',
      items: [
        { t: 'La recherche', x: 'Suivre la file et trouver le trou. C’est du temps, pas du produit, et c’est lui qui évite un traitement à l’aveugle. L’université du Kentucky en fait la première étape.' },
        { t: 'L’appât', x: 'Un gel réservé aux professionnels, posé en faible quantité. Son intérêt tient au transport : les ouvrières le livrent à la reine, là où aucune main ne passe.' },
        { t: 'Le nid', x: 'Sous une dalle amovible ou dans un bois ouvert, il est traité directement. S’il est inaccessible, cette ligne disparaît du devis et l’appât fait le travail.' },
        { t: 'Le colmatage', x: 'Seuil, fenêtre, tour de tuyau ou de câble : les entrées trouvées sont fermées une fois leur rôle terminé. Un trou bouché trop tôt oblige la file à en choisir un autre.' },
        { t: 'Le conseil', x: 'Quelles provisions fermer, quel arbuste reculer, quelle fuite réparer. Cette partie ne se voit pas, mais elle évite de payer une seconde fois.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Bagneux : ce que vous obtenez pour votre argent',
      items: [
        { t: 'Un prix expliqué', x: 'Vous savez pourquoi votre devis n’est pas celui du voisin.' },
        { t: 'Un avis franc', x: 'Si le problème ne mérite pas d’intervention, nous vous le disons avant le déplacement.' },
        { t: 'Une espèce identifiée', x: 'Le choix de l’appât en dépend, donc le résultat aussi.' },
        { t: 'Un professionnel certifié', x: 'Le Certibiocide n’est pas une option, chaque technicien le possède.' },
        { t: 'Un document utile', x: 'L’attestation sert auprès du bailleur, du syndic ou d’un service d’hygiène.' },
        { t: 'Une venue discrète', x: 'Un véhicule banalisé peut être demandé, dans une résidence comme dans un sentier.' },
      ],
    },
    attente: {
      titre: 'Avant le devis à Bagneux : gagner du temps, ne pas gaspiller',
      faire: [
        'Visiter **chaque pièce**, cave et garage compris, et compter les pistes.',
        'Prendre **trois photos** nettes en lumière du jour.',
        'Écrire au **bailleur** si vous êtes locataire.',
        'Mettre les **aliments sucrés et les croquettes** sous couvercle.',
        'Noter les **produits déjà utilisés** et leur emplacement.',
      ],
      eviter: [
        'Acheter **trois produits différents** et les employer ensemble.',
        'Déclencher un **fumigène** : il n’atteint pas les insectes cachés.',
        'Accepter un **prix sans question** sur votre logement.',
        'Cacher une **pièce touchée** par crainte du montant.',
        'Reboucher ou **repeindre** la zone la veille.',
      ],
      note: 'Envie de comprendre pourquoi la reine compte plus que le reste ? L’article [tout savoir sur la vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) l’explique en détail.',
    },
    tarifsIntro: 'Le tarif d’appel à Bagneux est celui d’un appartement avec un problème localisé. Dès qu’il faut examiner un jardin, un abri, un commerce ou plusieurs logements, nous préférons un devis personnalisé à une estimation au hasard. Il est gratuit et se demande sur photo.',
    garantie: {
      titre: 'La garantie d’un an à Bagneux : ce qu’elle vous évite de payer',
      paras: [
        'Pendant douze mois, si la même espèce réapparaît dans une zone que nous avons traitée, contactez-nous avec une photo. Le technicien revient chercher la cause et reprend le traitement. Pour que l’échange soit simple, gardez le devis et l’attestation : ils indiquent les pièces concernées.',
        'Une autre fourmi, une autre pièce ou un bois jamais réparé sortent de ce cadre et donnent lieu à un nouvel examen. En immeuble, si le retour vient d’un logement ou d’un local qui n’a pas été traité, nous vous aidons à l’expliquer au gestionnaire. L’honnêteté sur cette limite fait partie du service.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et bailleurs de Bagneux : un devis adapté à chaque métier',
      intro: 'Un professionnel a trois exigences : un montant connu, un horaire respecté, un document à classer. Notre chiffrage est construit autour d’elles.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Un montant par ensemble de logements, avec les gaines et les locaux communs si l’enquête le justifie. Les occupants sont prévenus par vos soins, avec les consignes que nous fournissons.' },
        { t: 'Commerces alimentaires et restaurants', x: 'Réserve, cuisine, salle : chaque zone est chiffrée. L’attestation peut accompagner vos documents au titre du règlement (CE) 852/2004 sur l’hygiène des aliments.' },
        { t: 'Bureaux et locaux d’activité', x: 'Le plus simple est d’envoyer un plan annoté. Nous passons tôt, tard ou le samedi, selon vos contraintes et notre planning.' },
        { t: 'Foyers et résidences hôtelières', x: 'L’Insee recense à Bagneux une résidence de tourisme de 222 places. Dans ce type d’établissement, le devis se fait par groupe de chambres et suit leur disponibilité.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Bagneux : cinq petites dépenses qui en évitent une grande',
      items: [
        { t: 'Un tube de mastic', x: 'Pour le tour d’un tuyau, d’un câble, d’un cadre de fenêtre. À utiliser après le traitement, ou avant toute file, mais jamais pendant que l’appât travaille.' },
        { t: 'Un bas de porte', x: 'Il ferme la route du palier ou du jardin et garde la chaleur. Vérifiez-le en regardant si la lumière passe au ras du sol.' },
        { t: 'Des bocaux', x: 'Quelques récipients hermétiques pour le sucre, la farine et les croquettes. Une provision fermée ne donne aucune raison de revenir.' },
        { t: 'Une paire de cales', x: 'Sous un abri, une jardinière en bois ou une réserve de bûches, elles coupent le contact avec la terre et laissent sécher le bois.' },
        { t: 'Un sécateur', x: 'Gardez les branches et le paillage à distance des murs, comme le conseille l’université de Californie. Un geste au printemps, un autre à l’automne.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Bagneux (92220) : obtenir un prix et un créneau rapidement',
      paras: [
        'File dans la chambre d’un tout-petit, ailées sorties d’un mur, réserve de magasin envahie, contrôle d’hygiène annoncé : dites-le dans la première phrase. Une **urgence** se chiffre au téléphone, avec les photos sur WhatsApp en parallèle. Ne commencez pas un traitement improvisé pendant que vous attendez notre réponse.',
        'Notez le **07 68 07 72 19** : quelqu’un vous y répond en semaine, le soir et le week-end. Un **exterminateur** vous donne un montant, puis l’heure à laquelle il peut venir. Même en cas d’**urgence**, prenez trente secondes pour lire le devis : l’espèce, les pièces et la garantie doivent y figurer.',
      ],
    },
    mairieNote: 'La mairie de Bagneux gère les rues, les squares et ses propres bâtiments, mais ne paie pas le traitement d’un logement privé. Si vos courriers au bailleur ou au syndic restent sans effet et que l’état du logement se dégrade, elle peut être saisie d’un signalement écrit.',
  },
}

export default fiche
