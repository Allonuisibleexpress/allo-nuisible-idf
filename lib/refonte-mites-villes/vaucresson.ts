// Mites à Vaucresson (25/12/2026). Angle : la pièce où l’on n’entre plus. Dans une ville de grandes maisons, les mites vivent derrière les portes peu ouvertes (chambre d’amis, lingerie, cellier, combles) : on fait le tour des portes avant de traiter.
// Pas de dossier dératisation : faits repris des pages déjà en ligne (lib/refonte-punaises.ts, refonte-guepes.ts, refonte-frelons.ts, refonte-diogene.ts ; Insee et Wikipédia) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92076', 'Vaucresson')
const INSEE = { label: 'Insee, dossier complet, Vaucresson (92076) : taille des logements, occupation et ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92076' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Quand avez-vous ouvert pour la dernière fois la porte de la chambre d’amis ? Celle de la lingerie, du cellier, du grenier ? À Vaucresson, une maison compte plus de six pièces en moyenne, et les mites choisissent celles où personne n’entre. Nous faisons le tour des portes avec vous, puis nous traitons derrière la bonne.',
  societe: {
    titre: 'Société de désinsectisation à Vaucresson (92420) : les mites sont derrière la porte que l’on n’ouvre pas',
    paras: [
      'Une pièce vivante gêne les mites : on y marche, on aspire, on déplace, on allume. Une pièce en sommeil leur offre l’inverse. Dans une ville où **39,4 %** des logements habités ont cinq pièces ou davantage (Insee, 2023), cette différence pèse lourd. Le papillon se montre au salon, mais son histoire a débuté derrière une porte close. Notre **société de désinsectisation** commence donc par une question simple : quelles pièces n’utilisez-vous plus ?',
      'La réponse désigne en partie l’insecte. Derrière la porte d’un **cellier** ou d’un garage, on trouve plutôt la mite alimentaire, attirée par les farines, les noix, les croquettes. Derrière celle d’une **chambre d’amis** ou d’une lingerie, c’est le domaine de la mite des vêtements, dont les larves mangent laine, soie, plumes et fourrure. Une photo confirme, et le traitement suit.',
      'Vaucresson compte **8 432 habitants** sur **3,09 km²** (Insee), à mi-chemin entre Versailles et Saint-Cloud. Nos techniciens **Certibiocide** rejoignent la ville par l’A86 depuis Saint-Maurice, y compris le soir et le dimanche, au même prix. Dans la chambre d’amis, ce sont plutôt des piqûres qui inquiètent vos invités ? Lisez alors [punaises de lit à Vaucresson](/punaises-de-lit/vaucresson).',
    ],
  },
  chiffres: [
    { valeur: '28,4 %', texte: 'des foyers vaucressonnais vivent en « sous-occupation très accentuée », selon l’Insee : bien plus de pièces que d’occupants, donc des portes qui restent fermées.', source: INSEE },
    { valeur: '2 725', texte: 'habitants par km² à Vaucresson, 8 432 au total : les maisons sont espacées, et une mite y a rarement un voisin à accuser.', source: GEO },
    { valeur: '28 °C', texte: 'environ : la température qui convient le mieux aux larves de la mite des vêtements. Une pièce close au-dessus d’une chaufferie peut s’en approcher.', source: WIKI_TINEOLA },
    { valeur: '2 à 14 jours', texte: 'pour que les œufs de la mite alimentaire éclosent : un cellier laissé sans visite change vite.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Vaucresson : cinq secteurs, cinq portes à pousser',
    intro: 'Un village ancien, un lotissement en damier de 1860, des villas d’architectes, des résidences d’après-guerre : la commune a grandi par époques. Chacune a laissé ses pièces annexes, et c’est par elles que nous entrons.',
    zones: [
      {
        nom: 'Le centre : la porte du placard d’entrée',
        texte: 'Les appartements forment les deux tiers du parc, avec **2 669 logements** sur **3 970** (Insee, 2023). Dans une résidence du centre, pas de grenier ni de lingerie : la « pièce fermée » est un placard profond, dans le couloir. Manteaux, sac de voyage, réserve de pâtes et litière s’y côtoient parfois. Nous le vidons par couches, du plus récent au plus ancien, et l’objet coupable se trouve généralement contre le mur du fond.',
        photo: photoVille('vaucresson', 'hotel-de-ville-2.jpg', 'La façade claire de l’hôtel de ville de Vaucresson vue depuis son jardin', 'L’**hôtel de ville** de Vaucresson : dans les appartements du centre, le grand placard du couloir joue le rôle du grenier.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vaucresson_-_Town_hall_-_2.jpg'),
      },
      {
        nom: 'Le boulevard de la République : la porte de la lingerie',
        texte: 'Villa à tourelles de **1880**, maisons modernes des années 1920 et 1930 : le boulevard et ses abords réunissent des demeures remarquables. Certaines ont des **placards intégrés** et des banquettes maçonnées. Un meuble que l’on ne déplace jamais se fouille autrement : lampe rasante, embout fin, dépose d’un panneau quand il est prévu pour cela. Les lainages rangés derrière sont examinés un par un, sur une table claire.',
        photo: photoVille('vaucresson', 'castel-aubert.jpg', 'Une villa de 1880 à tourelles, en brique et pierre, derrière un mur de meulière à Vaucresson', 'Une **villa de 1880** boulevard de la République : derrière ses portes, plus d’une pièce peut rester plusieurs mois sans visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Castel_Aubert_-_Vaucresson_(FR92)_-_2023-09-02_-_1.jpg'),
      },
      {
        nom: 'Le vieux village : la porte de la cave',
        texte: 'Le nom de Vaucresson apparaît dès **1145**, et quelques ruelles pavées rappellent le bourg. Dans l’ensemble de la commune, **272 maisons** habitées datent d’avant 1919 (Insee, 2023). Une cave de pierre semble hostile aux insectes. Pourtant, l’université du Kentucky mentionne le **vieux tapis à la cave** comme départ possible d’une infestation. Nous descendons avec vous, déroulons ce qui est roulé, ouvrons ce qui est ficelé.',
        photo: photoVille('vaucresson', 'impasse-du-lavoir.jpg', 'Une ruelle pavée entre des maisons anciennes en pierre, l’impasse du Lavoir à Vaucresson', 'L’**impasse du Lavoir** : dans une maison ancienne, le tapis descendu à la cave se vérifie avant l’armoire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Lavoir_-_Vaucresson_(FR92)_-_2023-02-18_-_1.jpg'),
      },
      {
        nom: 'Le plateau et ses pavillons : la porte du garage',
        texte: 'De 132 à 178 mètres, la commune occupe un plateau boisé, et **74,2 %** des logements disposent d’un stationnement réservé (Insee, 2023). Si votre garage accueille aussi le sac de **croquettes**, les graines du jardin et les conserves de l’année, il devient un second garde-manger, sans la surveillance du premier. Papillons dans la cuisine, foyer près de la voiture : ce scénario explique bien des tris sans résultat.',
        photo: photoVille('vaucresson', 'chateau-d-eau.jpg', 'Le château d’eau en forme de champignon au-dessus d’un pavillon à toit de tuiles, à Vaucresson', 'Le **château d’eau** domine les pavillons : au garage, un sac de graines entamé peut alimenter toute la cuisine en mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Eau_-_Vaucresson_(FR92)_-_2023-09-02_-_1.jpg'),
      },
      {
        nom: 'La lisière de Fausses-Reposes : la trappe des combles',
        texte: 'Plus de **30 hectares** de bois sont protégés dans la commune (Wikipédia), et une montgolfière partie de Versailles s’est posée à leur bord en **1783**. Côté toitures, les oiseaux sont chez eux. Un nid abandonné sous une tuile contient assez de **plumes** pour nourrir des larves, qui gagnent ensuite les chambres du dernier niveau. La trappe des combles est l’ouverture la moins empruntée de la maison : elle mérite une échelle et une lampe.',
        photo: photoVille('vaucresson', 'route-cote-grise.jpg', 'Une petite route forestière au milieu d’un sous-bois dense à Vaucresson', 'La **route forestière de la Côte-Grise** : près des bois, un nid vide sous le toit peut intéresser la mite des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Foresti%C3%A8re_C%C3%B4te_Grise_-_Vaucresson_(FR92)_-_2023-09-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui vit derrière la porte ? Les mites de Vaucresson en quatre photos',
    intro: 'En rouvrant une pièce, ne nettoyez pas tout de suite. Cherchez l’insecte, regardez-le, prenez-le en photo. Ces repères vous diront dans quel sens poursuivre.',
    items: [
      {
        nom: 'Au cellier : la mite des provisions',
        texte: 'Posée sur un mur ou contre un carton, elle montre une aile **gris clair en haut, cuivrée en bas**. Vous êtes dans une pièce à provisions ? Tout concorde. Ses **100 à 300 œufs** se trouvent dans une denrée sèche : farine, fruits secs, chocolat, graines, lait en poudre. Commencez par ce qui est ouvert et par ce qui est le plus vieux.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : dans un cellier, elle désigne un paquet ouvert ou très ancien.' },
      },
      {
        nom: 'Sur le rebord de la lucarne : la mite morte',
        texte: 'Plusieurs papillons secs près d’une fenêtre indiquent qu’une génération a vécu dans la pièce. Le dessin de l’aile reste lisible, avec sa **séparation nette** entre deux couleurs. Cherchez ensuite des larves **blanc sale à rosées**, un voile de soie au creux des paquets, et des cocons à la jonction du mur et du plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : à plusieurs sur un rebord, elles racontent une pièce longtemps fermée.' },
      },
      {
        nom: 'Dans la chambre d’amis : la mite dorée',
        texte: 'Tirez les rideaux, ouvrez l’armoire : un petit insecte **doré** se glisse dans un pli. Il mesure **7 à 10 mm** et n’aime pas la clarté que vous venez de faire entrer. L’adulte ne mange rien. Les larves, issues de **40 à 50 œufs**, vivent dans la couverture de laine, l’édredon ou la bordure du tapis.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une chambre obscure et silencieuse lui convient mieux qu’un séjour.' },
      },
      {
        nom: 'Dans la malle : les dégâts',
        texte: 'Au fond, un lainage percé, des fibres rases, de fins **étuis de soie** et des grains **couleur du tissu**. L’attaque commence aux coutures, aux revers et aux cols. Si vous ne trouvez que des dépouilles velues, sans soie, l’occupant est un **anthrène** : autre insecte, mêmes victimes, et un traitement à adapter.',
        photo: { ...PH_DEGATS, legende: 'Une **laine attaquée** : les coutures et les plis d’une malle sont les premiers à examiner.' },
      },
    ],
  },
  local: {
    titre: 'Grandes maisons, pièces endormies : ce qui favorise les mites à Vaucresson',
    paras: [
      'La maison vaucressonnaise moyenne aligne **6,4 pièces**, l’appartement **3,3** (Insee, 2023). Le foyer moyen, lui, est passé de **3,18 personnes** en 1968 à **2,27** en 2023. L’arithmétique est simple : des chambres se libèrent, et une pièce libérée peut devenir un vestiaire, une réserve, un bureau d’appoint. Rien de tout cela n’est un problème, tant que l’on y passe l’aspirateur et que l’on sait ce que contiennent les cartons.',
      'Le temps travaille aussi pour les larves. **52,3 %** des ménages n’ont pas déménagé depuis au moins dix ans (Insee, 2023). Un déménagement oblige à tout ouvrir ; sans lui, une malle peut rester vingt ans au même endroit. Or le cycle de la mite des vêtements s’étire d’**un mois à deux ans**. Dans une pièce délaissée, plusieurs générations peuvent se succéder sans que l’on en voie une seule.',
      'La **saison** compte moins que le chauffage. Une chambre d’amis dont le radiateur reste ouvert « au cas où », un cellier contre la chaudière : à environ **20 °C**, la mite alimentaire donne des papillons en toute saison. À l’inverse, baisser le chauffage d’une pièce ne suffit pas à y arrêter une infestation. Le froid qui tue les larves dans un textile est celui d’un congélateur, pas celui d’une chambre fraîche.',
      'Reste l’**absence**. L’Insee recense ici des logements vacants, **234** en 2023, et Wikipédia quelques dizaines de résidences occasionnelles. Si votre maison doit rester close pendant un long voyage, faites-en le tour avant de partir : aliments secs en boîtes ou donnés, lainages propres sous housse, tapis aspirés dessus et dessous. Une source enfermée avec la maison risque d’avoir grandi à votre retour.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Vaucresson (92420) : le tour des portes en quatre temps',
    etapes: [
      { t: 'La liste des portes', x: 'Par téléphone, nous recensons les pièces, y compris les moins utilisées, et vous joignez vos photos. Nous nommons l’insecte et chiffrons : **dès 120 € TTC** la pièce, devis gratuit pour une maison ou un commerce ([combien coûte un traitement](/tarifs/mites)).' },
      { t: 'L’ouverture', x: 'Le technicien entre d’abord là où l’on n’entre plus. Il fait la lumière, déplace un meuble, ouvre malles et paquets. La pièce source se reconnaît à la concentration des indices : soie, crottes, larves, papillons secs.' },
      { t: 'Le traitement, porte par porte', x: 'Dans une réserve alimentaire : tri, **aspiration**, **vapeur sèche** sur les tablettes. Dans une chambre : reprise des tapis et du mobilier, **froid** pour les pièces délicates. Un **insecticide** peut être appliqué dans les fentes si des larves y subsistent, jamais sur ce qui se mange, se porte ou sert à dormir.' },
      { t: 'La réouverture', x: 'Vous savez ce qui peut revenir dans la pièce, et dans quel emballage. Des **pièges à phéromones** surveillent les mâles. La **garantie** s’étend sur un an, avec retour du technicien si besoin, et une attestation vous est remise sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vaucresson (92420) : cinq portes, cinq situations types',
    cas: [
      { t: 'La chambre des enfants partis', x: 'Imaginons une chambre intacte depuis des années, avec ses pulls d’adolescent et sa couverture en laine. Un visiteur remarque des trous. Nous trions lainage par lainage, traitons l’armoire et le tapis, et gardons ce qui a une valeur pour vous, après lavage, nettoyage à sec ou froid.' },
      { t: 'Le cellier sous l’escalier', x: 'Situation type d’une réserve profonde, remplie par l’avant et vidée par l’avant. Au fond, un paquet de fruits secs oublié entretient les papillons. La réserve est entièrement sortie, les denrées saines regagnent des boîtes étanches, les tablettes reçoivent leur traitement à nu.' },
      { t: 'Le dressing d’une villa moderne', x: 'Un cas imaginé de rangement encastré, beau, fermé, jamais dépoussiéré derrière les tiroirs. Des larves passent d’un caisson à l’autre par les réservations. Le technicien retire les tiroirs, suit les rainures et choisit une méthode compatible avec les finitions.' },
      { t: 'La maison rouverte après un long séjour', x: 'Au retour, une dizaine de papillons dans l’entrée. On peut supposer que la source a eu plusieurs semaines pour elle seule. Nous commençons par les denrées restées ouvertes, puis par les tapis, et nous remettons la maison en service pièce après pièce.' },
      { t: 'La salle d’un traiteur', x: 'Une réserve d’appoint, éloignée de la cuisine, sert deux fois l’an. Une farine y a vieilli. Le stock est isolé avec le responsable, les fissures sont traitées hors présence de denrées, et la réserve secondaire entre dans le plan de contrôle au même titre que la principale.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Vaucresson : qui règle quand la pièce fermée n’est pas la vôtre ?',
    paras: [
      'Dans **70,3 %** des résidences principales, l’occupant est propriétaire (Insee, 2023) : il décide du traitement et le règle. Pour les autres foyers, tout dépend de la porte derrière laquelle se trouvait la source.',
      'Votre placard, votre cuisine, vos vêtements : la dépense vous incombe d’ordinaire. Une pièce infestée **dès votre arrivée** relève au contraire du bailleur, que la loi du 6 juillet 1989 oblige, dans son article 6, à délivrer un logement indemne de toute espèce nuisible ou parasite. Les critères du logement décent, sur service-public.fr, vont dans ce sens. Si le propriétaire a gardé une pièce fermée à clé, demandez-lui par écrit qu’elle soit contrôlée.',
      'Une cave ou un grenier **collectif** concerne la copropriété. Le syndic commande, et la désinsectisation des parties communes peut être comptée dans les charges récupérables. Pour des cas concrets, suivez le lien : [frais de désinsectisation, propriétaire ou locataire](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Ma chambre d’amis ne sert que deux fois par an : comment éviter les mites ?', a: 'Traitez-la comme une pièce vivante. Aspirez le tapis et le dessous du lit entre deux séjours, ouvrez l’armoire, enfermez la couverture de laine propre dans une housse close. Une visite de dix minutes à chaque saison vaut mieux qu’une journée de tri dans deux ans.' },
    { q: 'À combien revient le traitement d’une grande maison à Vaucresson ?', a: 'Tout dépend du nombre de pièces réellement atteintes. Une pièce seule commence à **120 € TTC** ; au-delà, nous rédigeons un devis gratuit qui distingue ce qui se traite et ce qui se contrôle. Voyez [nos tarifs mites](/tarifs/mites).' },
    { q: 'Nous partons plusieurs mois à l’étranger : que faire avant de fermer la maison ?', a: 'Videz les placards des denrées ouvertes, sans oublier les croquettes et les graines. Lavez les lainages et mettez-les sous housse. Aspirez les tapis des deux côtés. Si vous avez vu des papillons dans les semaines précédentes, faites contrôler la cuisine avant le départ, pas après.' },
    { q: 'Mon cellier est au sous-sol, près de la chaudière : est-ce un mauvais endroit ?', a: 'Pour des aliments secs mal fermés, oui, car la chaleur accélère le cycle de la mite alimentaire. Gardez la pièce si elle est pratique, mais utilisez des récipients étanches et videz les étagères une fois par saison.' },
    { q: 'Une villa classée ou ancienne impose-t-elle des précautions particulières ?', a: 'Oui. Boiseries, menuiseries d’origine et sols fragiles se protègent, et la vapeur s’essaie d’abord sur une zone discrète. Dites-nous ce qui ne doit pas être démonté. L’aspiration et le froid permettent dans bien des cas d’avancer sans toucher au décor.' },
    { q: 'Les mites peuvent-elles venir de la maison d’à côté ?', a: 'Pour la mite alimentaire, c’est imaginable par une fenêtre, mais peu probable entre deux maisons séparées par des jardins. Cherchez d’abord chez vous, derrière vos propres portes. En résidence, la question du logement voisin est plus sérieuse.' },
    { q: 'J’ai retrouvé une malle d’uniformes et de couvertures au grenier : puis-je la descendre ?', a: 'Pas encore. Ouvrez-la sur place, cherchez de la soie et des grains colorés. S’il y en a, emballez les textiles dans des sacs étanches avant de traverser la maison. Une photo du contenu nous permettra de vous conseiller.' },
    { q: 'Comment vérifier un dressing encastré sans tout démonter ?', a: 'Retirez les tiroirs, passez une lampe dans l’espace libéré, regardez les rails et le bas des panneaux. Des fils, des fourreaux ou des grains vous alerteront. Le technicien prend le relais pour les volumes que l’on n’atteint pas à la main.' },
    { q: 'Nos draps et serviettes de la lingerie sont-ils menacés ?', a: 'Le coton et le lin n’intéressent guère ces larves, qui recherchent des matières animales. Dans une lingerie, contrôlez plutôt les plaids, les couvertures de laine, les couettes en plumes et les vêtements en attente de repassage.' },
    { q: 'Que faire de vieux sachets antimites retrouvés dans une armoire de famille ?', a: 'Éloignez-les des textiles. Les anciens produits au paradichlorobenzène n’ont plus leur place dans une maison : cette substance est interdite comme biocide dans l’Union européenne depuis **2008**. Aérez la pièce, et nous chercherons avec vous s’il reste des larves.' },
    { q: 'Le cèdre d’un coffre ancien est-il une protection fiable ?', a: 'Non, pas à lui seul. L’université du Kentucky le juge rarement efficace. Un coffre fermé longtemps, même en cèdre, reste un lieu calme et sombre. Ce sont la propreté des lainages et les contrôles qui font la différence.' },
    { q: 'Voit-on les mites en plein jour ?', a: 'La mite alimentaire se repose sur un mur ou un plafond, visible si l’on y prête attention. La mite des vêtements se cache dès qu’il fait clair. Pour celle-ci, cherchez les larves et les dégâts plutôt que l’adulte.' },
    { q: 'Des chenilles tombent du plafond de l’arrière-cuisine : d’où sortent-elles ?', a: 'D’un aliment situé plus bas. La larve rassasiée grimpe pour se transformer dans un angle, et certaines retombent. Aspirez-les, puis videz les étagères de la pièce jusqu’à découvrir la denrée tissée de soie.' },
    { q: 'Faut-il jeter une couette en duvet infestée ?', a: 'Pas systématiquement. Si l’enveloppe est saine, un nettoyage adapté ou le froid peuvent suffire : sac étanche, deux semaines au moins entre −18 et −20 °C. Si les coutures sont ouvertes et le garnissage rempli de soie, mieux vaut s’en séparer.' },
    { q: 'Ces insectes présentent-ils un danger pour un bébé ou un animal ?', a: 'Ils ne piquent pas et ne sont pas connus pour transmettre une maladie. Une réaction allergique à la mite des vêtements reste possible. Le choix du traitement tient compte des occupants : signalez-nous un enfant en bas âge, une grossesse, un chat ou un oiseau.' },
    { q: 'Que nous apprennent les pièges posés dans une pièce fermée ?', a: 'S’ils prennent des mâles, qu’une population est présente. S’ils restent vides après le traitement, que la situation s’améliore. Ils ne prennent pas les femelles et n’arrêtent pas les larves : c’est un instrument de mesure.' },
    { q: 'Et si je trouve des mues velues à la place des papillons ?', a: 'Vous avez probablement des anthrènes, dont les larves mangent les mêmes étoffes sans produire de soie. [Ce guide sur l’anthrène](/blog/anthrenes-origine-traitement) les montre à chaque stade. Nous les traitons également, avec un devis séparé si les deux insectes sont là.' },
    { q: 'Puis-je rester chez moi pendant l’intervention ?', a: 'Oui, dans une autre partie de la maison. C’est l’un des avantages du traitement par pièce. Après un insecticide, une durée d’attente s’applique avant de rouvrir la porte concernée ; le technicien vous l’indique.' },
    { q: 'Quelles sont les communes voisines où vous traitez les mites ?', a: 'Autour de Vaucresson : [Garches](/mites/garches), [Marnes-la-Coquette](/mites/marnes-la-coquette), [Rueil-Malmaison](/mites/rueil-malmaison), [La Celle-Saint-Cloud](/mites/la-celle-saint-cloud), [Le Chesnay-Rocquencourt](/mites/le-chesnay-rocquencourt) et [Versailles](/mites/versailles). Le reste de la région est présenté sur [la page du service mites](/services/mites).' },
    { q: 'Comment organiser la visite d’une maison de famille inoccupée ?', a: 'Donnez-nous le nombre de pièces, l’état du chauffage et de l’électricité, puis quelques photos des armoires et des tapis. Un proche ou un gardien peut ouvrir. Le rendez-vous se prend au **07 68 07 72 19** ou sur WhatsApp, et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Vaucresson', 'histoire, relief, villas, lotissement de 1860, espaces boisés, habitat'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Vaucresson (92420) : sept clés pour ouvrir la bonne porte',
      points: [
        '**Cherchez la pièce endormie** avant de traiter celle où vole le papillon.',
        '**Cellier, garage** : pensez à la mite alimentaire et aux denrées sèches.',
        '**Chambre d’amis, combles** : pensez à la mite des vêtements, à la laine et aux plumes.',
        '**Tarif** : 120 € TTC pour commencer, devis gratuit dès que plusieurs pièces sont en jeu ([tarifs](/tarifs/mites)).',
        '**Moyens employés** : tri, aspiration, vapeur sèche, froid, insecticide dans les seules fentes.',
        '**Absence prolongée** : aliments secs enfermés, lainages propres, tapis aspirés.',
        '**Urgence, soir, dimanche** : même numéro, même prix, et une année de garantie.',
      ],
    },
    barometre: 'Chaque donnée de cette page possède sa source, à retrouver tout en bas. Deux articles ouvrent d’autres portes : [mites dans les provisions, d’où viennent-elles ?](/blog/mites-alimentaires-cuisine) et [mites dans la penderie, comment les arrêter ?](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez rouvert une pièce et trouvé un insecte inconnu ? Avant de nettoyer, comparez-le aux photos de [notre outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites à Vaucresson : la méthode selon la pièce',
      intro: 'Un cellier, un dressing et un grenier ne supportent pas les mêmes gestes. Voici comment nos moyens se répartissent entre eux, et dans quel ordre.',
      items: [
        { t: 'Faire la lumière', x: 'Ouvrir, éclairer, déplacer, trier. Une pièce remise en mouvement perd déjà la tranquillité qui convenait aux larves, et la source devient visible.' },
        { t: 'Aspirer le sol et les creux', x: 'Tapis dessus et dessous, plinthes, rails, trous de tablette. Dans un grenier, l’aspiration concerne aussi les restes d’un nid abandonné.' },
        { t: 'Passer la vapeur sèche', x: 'Sur les étagères du cellier, les bois solides, les tapis résistants. La chaleur agit au contact ; le passage doit donc couvrir toute la surface atteinte.' },
        { t: 'Recourir au froid', x: 'Pour les étoles, fourrures et lainages fins sortis d’une malle. Une fois emballés, ils restent deux semaines ou plus entre −18 et −20 °C, puis reviennent sans hâte à température.' },
        { t: 'Compléter par un insecticide', x: 'Dans les interstices d’un dressing ou d’un parquet, lorsque les larves se sont éparpillées. Le technicien délimite la zone et vous précise quand rouvrir la pièce.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Vaucresson : une clé pour chaque pièce',
      items: [
        { t: 'Un regard sur toute la maison', x: 'De la cave aux combles, nous demandons à voir ce que l’on ne montre pas d’habitude.' },
        { t: 'Un devis pièce par pièce', x: 'Vous savez où nous traitons, où nous contrôlons seulement, et ce que cela coûte.' },
        { t: 'Des méthodes douces pour les matières', x: 'La vapeur et le froid évitent de sacrifier un tapis ou un manteau quand il peut être sauvé.' },
        { t: 'Un savoir-faire certifié', x: 'Le Certibiocide de nos techniciens atteste leur formation aux produits biocides. Ils savent aussi quand un traitement peut s’en passer.' },
        { t: 'Des horaires adaptés', x: 'Soir, samedi, dimanche : nous venons quand la maison est ouverte, sans majoration.' },
        { t: 'Une présence sobre', x: 'Un véhicule sans enseigne peut se garer devant votre portail, il suffit de le demander.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Vaucresson : commencez le tour des portes',
      faire: [
        'Dresser la **liste des pièces** où vous n’êtes pas entré depuis des mois.',
        'Y poser une **lampe** et observer les murs, les rebords et les tapis.',
        'Enfermer les **denrées tissées de soie** et les sortir de la maison.',
        'Emballer les **textiles atteints** dans la pièce où ils se trouvent.',
        'Retrouver les **clés** de la cave, du cellier et du grenier.',
      ],
      eviter: [
        'Tenir la porte close en espérant que **les larves meurent de faim**.',
        'Faire brûler ou diffuser un **fumigène** du commerce dans la pièce.',
        'Répartir le contenu d’une **malle suspecte** entre plusieurs armoires.',
        'Installer des **invités** dans une chambre qui n’a pas été contrôlée.',
        'Remplir le **congélateur** de textiles sans sac étanche.',
      ],
      note: 'Pour savoir quelle pièce ouvrir en premier, identifiez votre papillon grâce à [la comparaison entre mite alimentaire et mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    },
    tarifsIntro: 'Une grande maison à Vaucresson n’entraîne pas forcément une grande facture : seules les pièces où un indice est relevé entrent dans le traitement. Le devis, gratuit, en dresse la liste.',
    garantie: {
      titre: 'Une mite derrière une autre porte de Vaucresson ? Ce que prévoit la garantie',
      paras: [
        'Quelques adultes peuvent naître de cocons antérieurs au traitement et s’égarer dans le couloir. Ce sont les derniers. En revanche, si des larves apparaissent dans une pièce déjà reprise, prévenez-nous et refermez la porte en attendant.',
        'Durant l’année de **garantie**, le technicien revient si besoin vérifier la pièce, puis celles qui la jouxtent. En contrepartie, il vous faut rouvrir régulièrement ces espaces, conserver les aliments en contenants étanches et n’y ranger que des lainages propres.',
      ],
    },
    pros: {
      titre: 'Professionnels de Vaucresson : la réserve secondaire, angle mort des mites',
      intro: 'Un local annexe, une remise, un vestiaire d’hiver : dans une entreprise aussi, la pièce que personne ne visite est celle qui pose problème.',
      items: [
        { t: 'Commerces alimentaires et traiteurs', x: 'Contrôle de toutes les zones de stockage, principales ou d’appoint. Le règlement (CE) n° 852/2004 vaut pour l’ensemble des locaux où passent des denrées, et l’attestation garde trace de la visite.' },
        { t: 'Bureaux et sièges', x: 'Kitchenette d’étage, distributeur, tiroir à biscuits : une petite réserve suffit à entretenir des papillons. Nous passons en dehors des heures de travail.' },
        { t: 'Établissements scolaires et d’accueil', x: 'Vestiaire de théâtre, tapis de jeu, réserve de goûters : l’intervention se cale sur les périodes sans élèves et privilégie les procédés sans produit.' },
        { t: 'Location meublée', x: 'Entre deux séjours, vérification des couvertures, des tapis et du placard à provisions laissé aux voyageurs. Un indice trouvé, la pièce est traitée avant l’arrivée suivante.' },
      ],
    },
    prevention: {
      titre: 'Une maison sans pièce oubliée : prévenir les mites à Vaucresson',
      items: [
        { t: 'La ronde des saisons', x: 'Quatre fois par an, ouvrez toutes les portes, y compris la trappe. Dix minutes par pièce, une lampe, un aspirateur.' },
        { t: 'Le carton étiqueté', x: 'Contenu et année au feutre. Un carton anonyme ne sera pas ouvert avant longtemps.' },
        { t: 'Un seul lieu pour les denrées', x: 'Regroupez les réserves alimentaires. Trois stocks dans trois pièces multiplient les oublis.' },
        { t: 'Le linge de laine lavé avant l’exil', x: 'Un lainage qui part à l’étage pour des mois doit y monter propre, sec et enfermé.' },
        { t: 'Le toit après les oiseaux', x: 'Une fois le nid déserté, on l’enlève. Les plumes ne restent pas à portée des chambres.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Vaucresson (92420) : refermez la porte, puis appelez',
      paras: [
        'Vous venez d’ouvrir une armoire de famille et tout bouge ? Une réserve de restaurant se couvre de soie ? Isolez la pièce, ne déplacez rien, prenez une photo. Dans l’**urgence**, ce sont les transports improvisés d’une chambre à l’autre qui aggravent la situation.',
        'Composez le **07 68 07 72 19**, n’importe quel jour, ou passez par WhatsApp. Un **exterminateur de mites** vous indique quoi emballer, fixe le prix du traitement et convient d’une venue à Vaucresson.',
      ],
    },
    mairieNote: 'La **mairie** de Vaucresson ne prend pas en charge les mites chez un particulier. Propriétaire, vous nous contactez directement ; locataire ou copropriétaire, prévenez d’abord le **bailleur** ou le **syndic**. Une maison abandonnée et insalubre peut faire l’objet d’un signalement communal.',
  },
}

export default fiche
