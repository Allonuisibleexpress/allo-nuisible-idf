// Mites à Clichy (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/clichy.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92024', 'Clichy')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vous visitez, vous emménagez, vous vivez là quelques années, puis vous rendez les clés : à chaque étape d’un bail, les mites posent un problème différent. À Clichy, nous identifions l’insecte sur photo, traitons la cuisine ou la penderie, et vous laissons un document clair à montrer au propriétaire.',
  societe: {
    titre: 'Société de désinsectisation à Clichy (92110) : les mites, de l’état des lieux à la remise des clés',
    paras: [
      'Changer de logement, c’est hériter de placards que l’on n’a pas remplis. Un fond de semoule sous une tablette, une moquette de laine posée par un prédécesseur, et l’on devient l’hôte de **mites** que l’on n’a jamais invitées. À l’inverse, on peut emporter les siennes dans un carton. À Clichy, où **14,5 %** de la population était classée parmi les « nouveaux habitants » en 2019 (Wikipédia), notre **société de désinsectisation** prend donc l’histoire du logement au sérieux.',
      'Avec **64 410 habitants** sur **3,08 km²** (Insee), la commune frôle les 21 000 personnes au kilomètre carré. Les propriétaires y représentaient **29,4 %** des occupants en 2019. Pour les autres, la question du traitement s’accompagne d’une seconde : à qui en parler, et avec quelle preuve ? Nous répondons à la première sur place ; pour la seconde, nous fournissons des éléments écrits et datés.',
      'Notre équipe, basée à **Saint-Maurice** et certifiée **Certibiocide**, travaille tous les jours, y compris un samedi de déménagement, au tarif habituel. Elle distingue la **mite alimentaire**, qui se développe dans les denrées sèches, de la **mite des vêtements**, dont les larves consomment laine, soie, plumes et cuir. Si vous découvrez d’autres occupants en ouvrant les placards, voyez aussi [puces à Clichy](/puces/clichy) ou [punaises de lit à Clichy](/punaises-de-lit/clichy).',
    ],
  },
  chiffres: [
    { valeur: '20 916', texte: 'habitants au km² à Clichy : quand un logement change de mains, le précédent occupant a pu laisser des insectes à deux pas de ses voisins.', source: GEO },
    { valeur: '14,5 %', texte: 'de « nouveaux habitants » en 2019 dans la commune : des placards repris, avec ce qu’ils contiennent.', source: wiki('Clichy', 'logement, 2019') },
    { valeur: '2 à 14 jours', texte: 'pour l’éclosion des œufs de mite alimentaire : un paquet sain le jour des cartons peut grouiller avant que tout soit déballé.', source: WIKI_EN_PLODIA },
    { valeur: 'Jusqu’à 2 ans', texte: 'pour certains cycles de mite des vêtements : un tapis peut être atteint sous un locataire et le montrer sous le suivant.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Clichy : ce que chaque adresse demande de vérifier avant de s’installer',
    intro: 'L’Insee compte six grands quartiers, du **Centre-ville** aux **Berges de Seine**. Plutôt que de les classer, nous suivons un locataire imaginaire qui visiterait cinq logements. À chaque porte, un détail à contrôler avant de poser ses provisions ou d’accrocher ses manteaux.',
    zones: [
      {
        nom: 'Rue Henri-Barbusse : le logement ancien au-dessus des commerces',
        texte: 'Première visite dans une rue commerçante bordée d’immeubles anciens. La cuisine a un placard peint et repeint, dont les tasseaux ne joignent plus. Passez le doigt sous la tablette : des grains collés à un fil révèlent une ancienne présence de **mites alimentaires**. Demandez que le placard soit traité avant votre arrivée, pendant qu’il est vide. L’accès est meilleur et rien n’est à protéger.',
        photo: photoVille('clichy', 'rue-henri-barbusse.jpg', 'Une rue commerçante bordée d’immeubles anciens à Clichy', 'La **rue Henri-Barbusse** à Clichy : dans un appartement ancien, inspectez le placard de cuisine avant d’y ranger vos courses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Henri_Barbusse_-_Clichy_(FR92)_-_2023-07-08_-_1.jpg'),
      },
      {
        nom: 'Le Centre-ville Art déco : la moquette d’époque',
        texte: 'Deuxième adresse, derrière une façade **Art déco**. La chambre est recouverte d’une moquette épaisse, plus claire le long de la plinthe. Usure ou larves ? Celles de la **mite des vêtements** s’attaquent aux bords, là où aucun meuble ne protège mais où personne ne marche. Une fibre coupée net et un peu de soie suffisent à justifier une inspection. Mentionnez-le par écrit avant de signer l’état des lieux.',
        photo: photoVille('clichy', 'facade-art-deco.jpg', 'Haut de façade Art déco d’un immeuble ancien à Clichy', 'Une **façade Art déco** de Clichy : à l’intérieur, le bord d’une moquette de laine peut porter la trace de mites plus anciennes que vous.', 'Lolo92110', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_art_d%C3%A9co_-_Clichy.jpg'),
      },
      {
        nom: 'La cité Jouffroy-Renault : la maison et son dernier niveau',
        texte: 'Troisième visite, un pavillon aligné parmi ses semblables. Une maison laisse plus de recoins qu’un studio : appentis, soupente, placard sous l’escalier. Un propriétaire peut y avoir laissé une couverture ou un vieux tapis « qui pourra servir ». Refusez poliment ce cadeau tant qu’il n’a pas été examiné. Si des plumes d’un nid abandonné traînent sous le toit, signalez-les : elles nourrissent aussi ces larves.',
        photo: photoVille('clichy', 'cite-jouffroy-renault.jpg', 'Les pavillons alignés de la cité Jouffroy-Renault à Clichy', 'Les pavillons de la **cité Jouffroy-Renault** : un tapis laissé par l’ancien occupant peut contenir des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Jouffroy_Renault_-_Clichy_(FR92)_-_2023-07-08_-_1.jpg'),
      },
      {
        nom: 'Autour du parc Mozart : la résidence et sa cuisine équipée',
        texte: 'Quatrième porte, près d’un parc créé sur d’anciens terrains industriels et ouvert en **1995**. La cuisine équipée brille. Ouvrez tout de même les charnières et regardez les petits trous percés pour régler les étagères : une larve repue peut s’y transformer. Un aspirateur à embout fin les dégage. Si des papillons sortent dans les jours qui suivent votre arrivée, notez la date, elle parlera en votre faveur.',
        photo: photoVille('clichy', 'parc-mozart.jpg', 'Pelouses et immeubles autour du parc Mozart à Clichy', 'Les immeubles autour du **parc Mozart** : même dans une cuisine équipée, les trous d’étagère peuvent retenir des cocons de mites.', 'Alex Sirac', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Mozart.jpg'),
      },
      {
        nom: 'Le quartier du parc des Impressionnistes : l’appartement récent',
        texte: 'Dernière visite près d’un parc inauguré en **2010**. Un logement récent n’a pas d’histoire, ou si peu. Ce sont alors vos cartons qui la commencent : la boîte de thé entamée, le bonnet de laine, l’édredon. Nous conseillons de les ouvrir un par un, sur un sol dégagé, au lieu de tout glisser dans les rangements. La première infestation d’un appartement neuf arrive par la porte d’entrée.',
        photo: photoVille('clichy', 'impressionnistes-1.jpg', 'Une prairie et une allée pavée au parc des Impressionnistes de Clichy', 'Le **parc des Impressionnistes** : dans un immeuble récent, les mites entrent avec les cartons du déménagement.', 'Artvill', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Impressionnistes_2021_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à inscrire sur l’état des lieux : quatre photos de comparaison pour Clichy',
    intro: 'Un constat précis vaut mieux qu’un « il y a des bêtes ». Voici les termes et les images qui permettent de décrire l’insecte à un propriétaire, à une agence ou à nous, sans se tromper de meuble.',
    items: [
      {
        nom: 'À noter : « papillon bicolore, cuisine »',
        texte: 'Il s’agit de la **mite alimentaire**. L’aile est grisâtre sur sa première partie et **cuivrée** sur la seconde, comme trempée dans une autre teinte. Écrivez où vous l’avez vue : plafond, hotte, intérieur d’un placard vide. Dans une cuisine où vous n’avez encore rien rangé, ce simple relevé suggère que l’insecte vous a précédé.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : photographiée dans une cuisine encore vide, elle témoigne d’une présence antérieure à votre arrivée.' },
      },
      {
        nom: 'À noter : « insectes morts, tablette du haut »',
        texte: 'Des corps secs dans un placard annoncé comme nettoyé méritent une ligne. Précisez leur nombre et leur emplacement. Cherchez aussi les larves, blanchâtres ou rosées, de **12 à 14 mm**, et les amas de grains soudés par la soie. Vivants ou morts, ces éléments permettent de situer le foyer et parfois d’en estimer l’âge.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans un placard de location : photographiez-la en place avant de passer l’éponge.' },
      },
      {
        nom: 'À noter : « petit papillon doré, chambre »',
        texte: 'La **mite des vêtements** ne dépasse pas **10 mm** et son corps doré ne porte aucun motif. Elle se faufile dans l’ombre d’une moquette ou d’un rideau. Le papillon n’avale rien ; si vous en voyez, des larves travaillent quelque part dans une matière animale. Décrivez la pièce et le support : penderie, tapis, tenture.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré près d’une plinthe mérite une mention sur votre état des lieux.' },
      },
      {
        nom: 'À noter : « fibres rasées, dépôts colorés »',
        texte: 'Une moquette ou une tenture abîmée ne prouve pas grand-chose sans détail. Relevez les zones pelées, les **grains de la couleur de la matière**, les tubes soyeux. Pour un lainage qui vous appartient, regardez le col, le revers et l’envers des coutures. Des mues hérissées de poils désignent l’anthrène, et non la mite.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu rongé par des larves** : zones rasées et dépôts colorés, à décrire avec précision dans un constat.' },
      },
    ],
  },
  local: {
    titre: 'Un bail, plusieurs vies : quand les mites passent d’un occupant à l’autre à Clichy',
    paras: [
      'Le **départ** d’un locataire crée une situation particulière : les placards se vident, les insectes non. Une larve de mite alimentaire qui a cessé de manger ne dépend plus d’aucun paquet. Elle attend dans une rainure ou à la limite du plafond. Un ménage soigné, même honnête, peut la manquer. C’est ce qui explique des papillons dans un appartement propre, sans que l’ancien occupant ait voulu cacher quoi que ce soit.',
      'La **vacance** du logement ne règle rien. Privées de denrées, de nouvelles larves ne peuvent pas grandir, mais celles qui étaient prêtes à se transformer donneront des adultes si la pièce atteint une vingtaine de degrés. Côté laine, une moquette offre à la fois le gîte et le repas : la mite des vêtements peut y poursuivre sa route entre deux baux, dans le calme et la pénombre.',
      'L’**installation** ouvre la seconde porte. Un meuble donné, un tapis roulé, une réserve de farine : tout cela arrive le même jour et se retrouve rangé dans l’urgence. Clichy a derrière elle une longue histoire de réhabilitation, avec **571 immeubles** rénovés partiellement ou entièrement entre 1986 et 2007 selon Wikipédia. Un placard ancien et un placard refait cohabitent donc parfois sur le même palier, avec des joints très différents à surveiller.',
      'Vient enfin la **durée**. Au bout de quelques années, le fond du placard est redevenu un inconnu, et c’est votre successeur qui en héritera. Une fois par an, le jour anniversaire du bail si cela vous aide à vous en souvenir, videz une étagère entière et regardez-la nue. Ce que vous trouverez là vous évitera une conversation gênante au moment de l’état des lieux de sortie.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Clichy (92110) : avant, pendant ou après un emménagement',
    etapes: [
      { t: 'Le constat', x: 'Photos de l’insecte, du support et de la pièce, avec la date d’entrée dans les lieux. Nous donnons l’espèce et le prix : une cuisine ou une penderie se traite **dès 120 € TTC**, un logement complet sur devis. Le devis gratuit peut être transmis tel quel au bailleur ([tarifs du traitement anti-mites](/tarifs/mites)).' },
      { t: 'La lecture du logement', x: 'Le technicien sépare ce qui était là de ce que vous avez apporté. Il contrôle les éléments fixes, placards, moquettes, corniches, puis vos cartons, vos denrées et vos lainages. Cette distinction guide le traitement et figure dans nos observations quand les traces le permettent.' },
      { t: 'La remise en état', x: 'Dans une pièce vide, l’aspiration et la vapeur sèche atteignent chaque joint sans obstacle. Dans un logement occupé, nous dégageons zone par zone. Un insecticide peut compléter le travail au cœur des fissures ; vos textiles fragiles prennent le chemin du froid, vos aliments celui du tri.' },
      { t: 'Le dossier remis', x: 'Vous conservez une attestation avec l’espèce et les pièces traitées. La garantie est d’un an. Des pièges à phéromones, relevés par vos soins, montrent si des mâles circulent encore ; s’ils se remplissent, nous réexaminons les lieux et retraitons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Clichy (92110) : cinq moments d’un bail, cinq cas types',
    cas: [
      { t: 'La veille de l’emménagement', x: 'Vous venez mesurer les fenêtres et un papillon s’envole de la hotte. C’est le meilleur moment pour agir : tout est vide. Dans ce scénario, nous traitons les placards nus, et vos provisions n’entrent qu’après le délai indiqué par le technicien.' },
      { t: 'La première semaine', x: 'Les cartons s’empilent, des larves montent au mur. Est-ce votre farine ou l’étagère du haut ? Imaginons que tous vos paquets soient intacts : les recherches se tournent alors vers les fentes du meuble fixe, et un courrier part chez le propriétaire avec les photos.' },
      { t: 'Le meublé et ses couvertures', x: 'Un plaid de laine et deux oreillers en plumes sont fournis avec le studio. S’ils sont piqués de trous ou garnis de soie, ne les utilisez pas et ne les jetez pas : ils appartiennent au bailleur. Isolés dans un sac, ils servent de preuve, puis passent au nettoyage ou au froid.' },
      { t: 'La sous-location entre deux saisons', x: 'Un ami a occupé l’appartement et laissé des provisions. Au retour, des papillons. La discussion peut attendre, pas le tri : le paquet atteint sort, le reste se contrôle, et la cuisine reçoit un traitement dont le coût se partagera entre vous.' },
      { t: 'Le mois du préavis', x: 'Vous partez, et le bas du dressing révèle des larves dans une vieille étole. Un traitement avant l’état des lieux évite de laisser l’insecte au suivant et de l’emporter dans vos valises. Chaque lainage voyage propre et sous emballage.' },
    ],
  },
  quiPaie: {
    titre: 'Mites et bail à Clichy : qui prend le traitement à sa charge, et comment le démontrer ?',
    paras: [
      'Le partage repose sur une date. Avant votre entrée, l’état du logement relève du **propriétaire** : l’article 6 de la loi du 6 juillet 1989 lui demande de délivrer un bien exempt d’infestation d’espèces nuisibles et parasites. Parmi les critères du logement décent, service-public.fr retient également l’absence d’animaux nuisibles. Un état des lieux annoté, des images et un écrit envoyé tôt forment un dossier solide.',
      'Après plusieurs mois d’occupation, l’explication la plus probable se trouve dans vos achats ou vos affaires, et la dépense revient en principe au **locataire**. Entre ces deux situations, rien n’interdit de négocier : un bailleur peut préférer traiter une fois correctement plutôt que voir l’insecte réapparaître au bail suivant. Nous n’arbitrons pas, nous décrivons ce que nous constatons.',
      'Clichy fait partie des communes qui ont instauré le **permis de louer**, d’après Wikipédia. Ce dispositif vise l’état général des logements, pas un paquet de farine. Pour un local commun infesté, tournez-vous vers le **syndic** ; la désinsectisation des parties communes entre dans les charges récupérables. Notre guide [locataire, propriétaire ou copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) développe ces règles.',
    ],
  },
  faq: [
    { q: 'J’emménage à Clichy demain et je vois un papillon dans la cuisine vide : que dois-je faire ?', a: 'Photographiez-le, faites-le noter sur l’état des lieux et laissez vos provisions dans leurs cartons. Prévenez ensuite le propriétaire par écrit. Une cuisine sans vaisselle ni denrées se traite dans les meilleures conditions, alors appelez-nous avant de déballer.' },
    { q: 'L’ancien locataire a laissé des mites alimentaires : l’agence doit-elle intervenir ?', a: 'Adressez-vous au bailleur ou à l’agence qui gère le bien, photos datées à l’appui. L’obligation de remettre un logement sans nuisibles pèse sur le propriétaire. Notre devis gratuit peut accompagner votre demande.' },
    { q: 'La moquette de ma location clichoise perd ses poils : usure ou mites ?', a: 'L’usure touche les passages ; les larves préfèrent les bords et les zones couvertes. Cherchez des tubes de soie et de petits dépôts de la couleur de la fibre. Une moquette synthétique n’offre pas la même nourriture qu’une laine : dites-nous ce qu’indique le bail ou l’étiquette.' },
    { q: 'Combien paie-t-on pour un traitement contre les mites à Clichy ?', a: 'Le prix de départ est de **120 € TTC** pour une pièce, qu’il s’agisse de la cuisine ou du coin penderie. Un appartement entier se chiffre sur devis, sans frais. Retrouvez le détail sur la page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'Mes cartons de déménagement peuvent-ils contenir des mites ?', a: 'Le carton lui-même n’est pas leur repas, son contenu peut l’être : farine, fruits secs, laine, plumes. Ouvrez en priorité ceux qui sont restés fermés longtemps. Un objet douteux reste dans un sac étanche, à l’écart de la nouvelle penderie.' },
    { q: 'Faut-il traiter un logement à Clichy entre deux locataires ?', a: 'Seulement si des traces le justifient : cocons, soie, larves, fibres rongées. Un bailleur peut nous demander un contrôle visuel sur devis. Un traitement appliqué sans insecte ni indice n’aurait pas de sens.' },
    { q: 'Le propriétaire refuse de reconnaître la présence de mites : comment réagir ?', a: 'Restez factuel : dates, photos, copies des échanges. Une attestation d’intervention peut décrire l’espèce et l’emplacement constaté. Pour les démarches juridiques, un organisme public d’information sur le logement vous répondra mieux que nous.' },
    { q: 'Je loue un meublé avec des couvertures en laine : puis-je les laver ?', a: 'Lisez l’étiquette et demandez l’accord du propriétaire. Lavage à chaud, nettoyage à sec ou sèche-linge viennent à bout des larves si la matière les supporte. Une couverture fragile passe deux semaines au moins au congélateur, dans un sac hermétique.' },
    { q: 'Comment inspecter un placard de cuisine en cinq gestes avant de le remplir ?', a: 'Éclairez les coins, regardez sous chaque tablette, aspirez les perforations, passez derrière les charnières, levez les yeux vers le plafond. Soie, larve ou cocon : arrêtez-vous et photographiez. Sinon, rangez vos denrées en boîtes fermées dès le premier jour.' },
    { q: 'Pourquoi des mites sortent-elles d’un placard qui ne contient aucune nourriture ?', a: 'Parce qu’elles ont mangé avant. La larve de mite alimentaire se transforme à distance du paquet, dans un recoin. L’adulte apparaît plus tard, quand la température est suffisante, même si le paquet a disparu depuis longtemps.' },
    { q: 'Les mites alimentaires supportent-elles l’hiver dans un appartement clichois ?', a: 'Oui dès lors qu’il est chauffé. Autour de 20 °C, les papillons continuent d’apparaître et de se reproduire. Dans un logement peu chauffé, ne plus voir de papillons ne prouve pas que les larves ont disparu.' },
    { q: 'Quels textiles contrôler en priorité après un déménagement ?', a: 'Les pièces de laine, de soie, de fourrure ou de feutre qui dormaient dans une housse ouverte, puis les tapis et les coussins de plumes. Les vêtements que vous mettez chaque semaine présentent peu de risques. Notre article sur [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) détaille les cachettes.' },
    { q: 'Peut-on manger ce qui se trouvait à côté d’un paquet infesté ?', a: 'Un bocal ou une boîte de conserve intacts, oui. Un sachet voisin doit être ouvert et examiné. En présence de fils, de grumeaux ou de larves, il part avec le premier. La mite alimentaire n’est connue pour transmettre aucune maladie, mais une denrée souillée ne se garde pas.' },
    { q: 'Un pulvérisateur acheté en magasin réglera-t-il le problème avant l’état des lieux ?', a: 'Non. Il touche des adultes visibles et laisse les œufs, les larves abritées et la source. Vous risquez aussi de contaminer un placard alimentaire. Le tri, l’aspiration et un traitement ciblé par un professionnel s’attaquent à la cause.' },
    { q: 'Le technicien peut-il venir en l’absence du locataire ?', a: 'Oui, si une personne autorisée ouvre la porte : propriétaire, gardien, proche. Les denrées et les lainages doivent rester accessibles. Prévenez-nous des étages, du code et des consignes de stationnement.' },
    { q: 'Vos méthodes conviennent-elles à un tout petit appartement ?', a: 'Elles s’y adaptent. Dans un studio, cuisine et penderie sont proches ; l’aspiration et la vapeur sèche permettent d’agir sans immobiliser longtemps la pièce. Si un insecticide est nécessaire, son emploi se limite aux fentes et le délai de retour vous est précisé.' },
    { q: 'Y a-t-il un rapport entre les mites et la vétusté d’un immeuble ?', a: 'Pas directement. La mite vient d’une denrée ou d’une fibre animale, pas d’un mur fatigué. Un bâti dégradé offre toutefois plus de fentes pour les cocons. Dans une cuisine neuve, un sachet infesté produit les mêmes papillons.' },
    { q: 'Mes boutons au réveil peuvent-ils venir des mites laissées par l’ancien occupant ?', a: 'Aucune mite ne pique. Inspectez le lit et demandez un avis si les lésions se répètent. Les [puces](/puces/clichy) et les [punaises de lit](/punaises-de-lit/clichy) peuvent elles aussi attendre un nouveau locataire et réclament un autre traitement.' },
    { q: 'Je quitte Clichy pour une ville voisine : pouvez-vous traiter les deux adresses ?', a: 'Oui, sur un devis commun ou séparé. Nous couvrons [Asnières-sur-Seine](/mites/asnieres-sur-seine), [Levallois-Perret](/mites/levallois-perret), [Saint-Ouen-sur-Seine](/mites/saint-ouen-sur-seine) et le [17e arrondissement de Paris](/mites/paris-17), ainsi que toute la région depuis notre page [mites](/services/mites).' },
    { q: 'Que vous envoyer pour obtenir un devis rapidement à Clichy ?', a: 'Vos photos, la surface de la pièce, votre date d’entrée ou de départ et la qualité de celui qui commande, locataire ou propriétaire. Sur WhatsApp ou au **07 68 07 72 19**, l’échange est gratuit et vous restez libre de votre décision.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Clichy', 'quartiers, logement, nouveaux habitants, réhabilitation, permis de louer, parcs'),
    WIKI_EN_PLODIA,
    WIKI_PLODIA,
    WIKI_TINEOLA,
    UKY_609,
    UKY_612,
    EH_FROID,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Clichy (92110) : les sept lignes à garder avec votre bail',
      points: [
        '**À l’entrée** : regarder les placards nus et les moquettes, puis tout faire écrire.',
        '**Aux cartons** : ouvrir d’abord les denrées sèches et les lainages longtemps enfermés.',
        '**Dans la cuisine** : la mite alimentaire vit d’un paquet, puis s’en éloigne.',
        '**Dans la chambre** : la mite des vêtements vise les fibres animales que l’on ne remue pas.',
        '**Le prix** : dès 120 € TTC par pièce, devis gratuit pour un logement entier ([tarifs mites](/tarifs/mites)).',
        '**Le papier** : attestation remise, garantie d’un an, utile face à un bailleur.',
        '**À la sortie** : traiter avant de rendre les clés, sans emporter l’insecte.',
      ],
    },
    barometre: 'Les données de biologie et de logement citées ici ont chacune leur référence en bas de page. Avant de remplir un état des lieux, notre comparatif [mite de cuisine ou mite de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous donnera le mot juste.',
    interventionNote: 'L’insecte trouvé dans votre nouveau logement ne ressemble à aucune de nos photos ? Passez par l’outil [identifier un nuisible](/identifier-nuisible) avant d’écrire au propriétaire.',
    methodes: {
      titre: 'Logement vide ou logement occupé : quel traitement contre les mites à Clichy ?',
      intro: 'Le même appartement ne se soigne pas pareil la veille d’un emménagement et cinq ans plus tard. Pour chaque moyen, voici ce que le vide facilite et ce que la présence de vos affaires impose.',
      items: [
        { t: 'Aspiration', x: 'Vide : chaque rainure est à découvert, le travail avance vite. Occupé : on libère une étagère, on aspire, on passe à la suivante. Le sac plein ne séjourne pas dans l’appartement.' },
        { t: 'Vapeur sèche', x: 'Vide : moquettes, plinthes et meubles fixes peuvent être parcourus en entier. Occupé : elle reste pratique, puisqu’elle ne laisse aucun produit, mais les denrées et les objets sensibles sont écartés.' },
        { t: 'Insecticide professionnel', x: 'Vide : le moment idéal pour viser les fissures, si l’étendue le justifie. Occupé : application restreinte, jamais sur la nourriture, les vêtements ou le couchage, avec un délai avant de réinvestir la pièce.' },
        { t: 'Froid pour les textiles', x: 'Sans rapport avec l’état du logement : les lainages délicats y passent pendant que l’on s’occupe du reste. Entre −18 et −20 °C, deux semaines constituent un minimum.' },
        { t: 'Pièges à phéromones', x: 'Dans un appartement vide, ils révèlent une activité que personne n’est là pour voir. Dans un foyer installé, ils suivent la baisse. Ils ne capturent que des mâles et n’assurent donc aucune élimination.' },
      ],
    },
    pourquoi: {
      titre: 'Locataires et bailleurs de Clichy : ce que notre équipe vous apporte contre les mites',
      items: [
        { t: 'Un constat compréhensible', x: 'Nom de l’insecte, pièce, support : des mots simples que chaque partie du bail peut relire sans dictionnaire.' },
        { t: 'Un rendez-vous calé sur vos clés', x: 'Avant les cartons, entre deux occupants, un dimanche de transition : nous intervenons toute la semaine sans supplément.' },
        { t: 'Un technicien certifié', x: 'Le Certibiocide encadre l’usage professionnel des insecticides. Il protège aussi l’occupant suivant d’une application inutile.' },
        { t: 'Un prix transmis d’avance', x: 'Le devis gratuit circule entre locataire, agence et propriétaire avant toute décision.' },
        { t: 'Une arrivée discrète', x: 'Votre premier contact avec le voisinage peut se passer d’un véhicule marqué. Demandez la version banalisée.' },
        { t: 'Une garantie datée', x: 'Un an à compter du traitement, écrit noir sur blanc : chacun sait jusqu’à quand nous rappeler.' },
      ],
    },
    attente: {
      titre: 'Cartons ouverts, mites en vue : que faire avant notre passage à Clichy ?',
      faire: [
        'Noter le **jour** de votre arrivée et celui de la première observation.',
        'Laisser vos denrées en **caisses fermées**, hors des placards suspects.',
        'Photographier la **moquette** et les plinthes avant de poser les meubles.',
        'Mettre à part ce qui appartient au **bailleur** et ce qui vous appartient.',
        'Écrire au propriétaire, en gardant une **copie** du message.',
      ],
      eviter: [
        'Lessiver les placards **avant** les photos de l’état des lieux.',
        'Accepter les **provisions** ou les lainages de l’occupant précédent.',
        'Jeter une couverture fournie **sans accord** écrit.',
        'Empiler tous les cartons de **textiles** contre un mur atteint.',
        'Déclencher une **bombe insecticide** la veille de la remise des clés.',
      ],
      note: 'Des trous mais aucune soie ? Vous avez peut-être repris un logement à anthrènes. Lisez [d’où vient l’anthrène et comment le traiter](/blog/anthrenes-origine-traitement) avant de rédiger votre courrier.',
    },
    tarifsIntro: 'Pour des mites à Clichy, le prix tient à l’espèce, à la surface et au fait que le logement soit vide ou meublé. Locataire comme propriétaire peuvent demander le chiffrage, sur simple envoi de photos.',
    garantie: {
      titre: 'Mites après un emménagement à Clichy : comment s’applique la garantie d’un an',
      paras: [
        'La période débute avec le traitement, pas avec le bail. Si de nouvelles larves se manifestent pendant ces **douze mois**, vous nous adressez une photo et nous reprenons l’examen du logement, avec une nouvelle intervention si besoin. Conservez l’attestation avec vos documents de location : elle rappelle les pièces concernées.',
        'Il faut distinguer un reste d’un retour. Un adulte sorti d’un ancien cocon dans la foulée du passage est un reste. Des grains tissés dans un paquet acheté depuis sont un nouvel apport. Dans les deux cas, prévenez-nous ; tenir ses denrées sous couvercle et ses lainages propres reste votre part du travail.',
      ],
    },
    pros: {
      titre: 'Agences, bailleurs, commerçants de Clichy : gérer les mites entre deux occupants',
      intro: 'La rotation ne concerne pas que les particuliers. Un fonds de commerce, un meublé ou un local de stockage change aussi de mains. Nous préparons un devis par site pour les [professionnels](/professionnels).',
      items: [
        { t: 'Gestionnaires de biens', x: 'Un contrôle ciblé des placards et des moquettes après un signalement, avec un écrit utilisable dans le dossier du logement. L’accès s’organise avec le gardien ou le futur occupant.' },
        { t: 'Reprise d’un restaurant ou d’une épicerie', x: 'Avant de livrer le premier sac de riz, faites examiner la réserve. Le règlement (CE) n° 852/2004 attend de l’exploitant qu’il maîtrise les nuisibles, quel que soit l’état dans lequel il a trouvé les lieux.' },
        { t: 'Location meublée de courte durée', x: 'Plaids, coussins de plumes, fond de café et de thé : des textiles et des denrées qui passent de main en main. Nous examinons les deux et traitons entre un départ et une arrivée.' },
        { t: 'Entrepôts et garde-meubles', x: 'Un tapis atteint peut côtoyer longtemps le salon d’un autre client. Isolement de l’article, inspection de l’allée et traitement des fissures sont chiffrés après visite.' },
      ],
    },
    prevention: {
      titre: 'Tout au long du bail : cinq rendez-vous pour vivre sans mites à Clichy',
      items: [
        { t: 'Le jour des clés', x: 'Aspirez les placards avant d’y poser quoi que ce soit, perforations et charnières comprises. Dix trous vides valent mieux qu’une étagère qui sent bon.' },
        { t: 'La première grande course', x: 'Achetez les récipients à joint en même temps que la farine et les pâtes. Une habitude prise au départ ne coûte plus aucun effort.' },
        { t: 'Le premier printemps', x: 'Lavez ou nettoyez les lainages, puis enfermez-les propres. Une auréole de transpiration suffit à les désigner aux larves.' },
        { t: 'L’anniversaire du bail', x: 'Déplacez un meuble lourd, soulevez un tapis, videz un rayon. Une fois par an, ces endroits revoient le jour.' },
        { t: 'Le préavis', x: 'Triez avant d’emballer, pas après. Vos denrées entamées et vos vieux lainages ne méritent pas tous un voyage.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Clichy (92110) : quand la date des clés approche',
      paras: [
        'Le camion est réservé, l’état des lieux fixé, et des larves apparaissent. Une **urgence** de calendrier est aussi réelle qu’une urgence de cuisine. Donnez-nous vos dates : nous cherchons avec vous le créneau qui permet de traiter avant que les meubles entrent ou que les clés changent de main.',
        'Le **07 68 07 72 19** répond 7 jours sur 7, WhatsApp également. Un **exterminateur** de notre équipe vous précise ce qui peut être déballé, ce qui doit rester fermé, et le prix du traitement avant tout déplacement.',
      ],
    },
    mairieNote: 'Pour un paquet infesté ou un pull troué, inutile de solliciter la **mairie de Clichy** : commencez par le propriétaire ou l’agence. Si les mites s’ajoutent à un logement réellement dégradé, le service municipal chargé de l’hygiène et de l’habitat devient en revanche le bon guichet.',
  },
}

export default fiche
