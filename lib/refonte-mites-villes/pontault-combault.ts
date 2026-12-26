// Mites à Pontault-Combault (25/12/2026). Angle : le petit pont. Pontault vient d’un mot qui veut dire « petit pont » : entre la source et la pièce où l’on voit les mites, il y a toujours un passage à trouver, puis à retirer.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/pontault-combault.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77373', 'Pontault-Combault')
const INSEE = { label: 'Insee, dossier complet, Pontault-Combault (77373) : logements, statut et ancienneté d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77373' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le nom de Pontault viendrait d’un « petit pont » jeté sur le Morbras. Les mites ont le leur : un sachet, un manteau, une fente, un nid, quelque chose relie toujours la source à la pièce où vous les voyez. Nous retrouvons ce passage, nous le supprimons, et nous traitons les deux rives.',
  societe: {
    titre: 'Société de désinsectisation à Pontault-Combault (77340) : par quel pont vos mites passent-elles ?',
    paras: [
      'D’un côté, une réserve de nourriture. De l’autre, votre cuisine ou votre chambre. Entre les deux, un trajet que l’insecte a fait en volant, en rampant, ou dans vos mains. Tant que ce trajet reste ouvert, un traitement limité à une seule rive ne tient pas longtemps. Notre **société de désinsectisation** cherche donc trois choses : la source, le point d’arrivée et ce qui les relie.',
      'La rive de départ dépend de l’espèce. Denrées sèches, croquettes et graines pour la **mite alimentaire** ; laine, soie, plumes, fourrure, feutre et cuir pour la **mite des vêtements**. La ville offre les deux décors à parts presque égales : sur **16 425 logements**, l’Insee compte **48,1 %** de maisons et **51,4 %** d’appartements. Un garage attenant n’ouvre pas les mêmes passages qu’une gaine d’immeuble.',
      'Depuis Saint-Maurice, la N4 nous amène directement chez vous, tous les jours. Le technicien est titulaire du **Certibiocide** et ne vient pas les mains vides : aspirateur, vapeur, pièges et produits professionnels sont dans le véhicule. S’il s’agit d’un autre visiteur du garage, voyez nos pages [souris à Pontault-Combault](/souris/pontault-combault) ou [fourmis à Pontault-Combault](/fourmis/pontault-combault).',
    ],
  },
  chiffres: [
    { valeur: '18,2 ans', texte: 'd’installation en moyenne pour les propriétaires pontellois : de quoi oublier un tapis ou un carton de laine au fond d’un garage.', source: INSEE },
    { valeur: '39 096', texte: 'habitants sur 13,57 km², du bourg de Pontault aux quartiers proches de la forêt Notre-Dame.', source: GEO },
    { valeur: '4 jours', texte: 'à −18 °C : le séjour au congélateur recommandé pour un petit sac de graines dont on n’est pas sûr.', source: UKY_612 },
    { valeur: '2 semaines', texte: 'au moins, entre −18 et −20 °C, pour un textile. Le froid met plus de temps à protéger un pull qu’un sachet.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Pontault-Combault : les passages à surveiller, d’un quartier à l’autre',
    intro: 'La commune est née en 1839 de l’union de deux villages, Pontault et Combault. Elle s’est ensuite couverte de lotissements et de résidences. À chaque type d’habitat ses ponts, petits ou grands.',
    zones: [
      {
        nom: 'Le bourg de Pontault, au bord du Morbras',
        texte: 'Murs de pierre, caves, maisons serrées : le passage est ici une **affaire de rangement**. Un lainage descend à la cave « pour un temps », un autre en remonte, et les larves de la mite des vêtements changent d’étage dans vos bras. Avant de remonter quoi que ce soit, dépliez-le près d’une fenêtre et regardez l’envers. Un tube de soie, une crotte teintée : l’objet reste emballé, et nous examinons la pièce d’où il vient.',
        photo: photoVille('pontault-combault', 'morbras.jpg', 'Le Morbras entre deux murets et des berges plantées, à Pontault-Combault', 'Le **Morbras**, que franchissait sans doute le petit pont de Pontault : entre la cave et la chambre, un lainage peut servir de passage aux mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Morbras_-_Pontault-Combault_%28FR77%29_-_2023-09-30_-_1.jpg'),
      },
      {
        nom: 'Combault et le Val du Muguet',
        texte: 'Les premiers lotissements y remontent au début du XXe siècle. Une maison agrandie au fil des ans possède des recoins que relient des portes, des trappes, des conduits. Un **nid vide** sous le toit d’un côté, une armoire de l’autre : la mite des vêtements vole d’un point à l’autre sans que personne la voie. La trappe des combles mérite donc le même regard que la penderie, et ses plumes ou débris de nid s’enlèvent une fois les oiseaux partis.',
        photo: photoVille('pontault-combault', 'reservoir.jpg', 'Tour ronde en pierre, coiffée de bois, de l’ancien réservoir de Combault', 'L’ancien **réservoir de Combault** : dans les maisons voisines, une trappe de combles relie parfois un nid abandonné à la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancien_R%C3%A9servoir_Combault_-_Pontault-Combault_%28FR77%29_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Le Pavé, le Bouquet et les rues pavillonnaires',
        texte: 'Le long de l’ancienne grande route de Paris, pavillons et commerces se succèdent. Dans une maison avec **garage communiquant**, la porte qui mène à la cuisine forme le pont idéal. Le sac de croquettes, le seau de graines, les noix du jardin nourrissent les larves d’un côté ; les papillons, eux, apparaissent autour de la lampe de l’autre. Un placard impeccable ne prouve donc rien : ouvrez aussi ce qui se trouve derrière cette porte.',
        photo: photoVille('pontault-combault', 'rue-pavillons.jpg', 'Rue résidentielle de Pontault-Combault, maisons derrière des portails en fer et arbres tout juste plantés', 'Dans ces **pavillons**, la porte entre le garage et la cuisine fait un excellent passage pour les mites alimentaires.', 'AirScott', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pontault-Combault_-_02.jpg'),
      },
      {
        nom: 'La gare, l’Ocil et les résidences',
        texte: 'Autour du RER E et dans les immeubles du centre, le pont change de nature : cage d’escalier, gaine, fenêtre entrouverte. Un papillon de cuisine **vole**, donc un voisin peut vous l’envoyer sans le savoir. Une larve, à l’inverse, ne traverse pas un immeuble. Trouvez-vous des vers chez vous ? La source y est. Seulement des papillons, avec des denrées irréprochables ? Le passage vient d’ailleurs et la discussion s’ouvre avec la résidence.',
        photo: photoVille('pontault-combault', 'gare.jpg', 'Façade de la gare d’Émerainville-Pontault-Combault, desservie par le RER E', 'La **gare du RER E** : dans les résidences proches, un papillon peut arriver d’un autre appartement, une larve non.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_%C3%89merainville_Pontault_Combault_-_Pontault-Combault_(FR77)_-_2025-04-10_-_1.jpg'),
      },
      {
        nom: 'Le sud, le lac du Coq et la lisière',
        texte: 'Près du **lac du Coq** et de la forêt Notre-Dame, un jardin invite à nourrir les oiseaux, à garder des bouquets séchés, à ranger un plaid dans la cabane. Chacun de ces objets peut passer le seuil un jour. Les graines vont vers la cuisine, le plaid vers le canapé, et avec eux d’éventuelles larves. Un contrôle au moment de rentrer les affaires, à la lumière du jour, suffit à fermer ce passage saisonnier.',
        photo: photoVille('pontault-combault', 'lac-du-coq.jpg', 'Plan d’eau et prairies du lac du Coq, au sud de Pontault-Combault', 'Le **lac du Coq** : un plaid ou un sac de graines rentré du jardin peut faire entrer des mites dans la maison.', 'Romain.D.C', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Lac_du_coq_-_panoramio.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Pontault-Combault : qui traverse, et comment ?',
    intro: 'Un des deux papillons voyage à découvert, l’autre en cachette. Reconnaître le voyageur, c’est déjà deviner son itinéraire.',
    items: [
      {
        nom: 'Celle qui traverse la pièce en volant',
        texte: 'La **mite alimentaire** se montre : posée sur un mur blanc, elle affiche des ailes pâles à la naissance, puis brun cuivré. Ses larves naissent dans vos denrées, jusqu’à **300** par ponte. Elle franchit une porte, une fenêtre, un couloir. L’endroit où vous la voyez est une arrivée, rarement un départ.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** se pose à découvert : ce mur est son point d’arrivée, la source est ailleurs.' },
      },
      {
        nom: 'Celle qui s’est arrêtée en chemin',
        texte: 'Un exemplaire mort sur un rebord de fenêtre ou dans une boîte vide indique un **trajet**. Repérez d’où il venait : porte du garage, cellier, étage supérieur. La coupure entre les deux couleurs reste lisible longtemps après, et permet de l’identifier même abîmé.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : sa position trahit parfois la porte ou le conduit par où elle est passée.' },
      },
      {
        nom: 'Celle que l’on transporte sans le savoir',
        texte: 'La **mite des vêtements** déteste la lumière et préfère courir dans les plis. Elle voyage surtout avec les objets : un manteau donné, un fauteuil, un carton. Dorée, longue de 7 à 10 mm, elle ne se nourrit plus à l’âge adulte. Ses œufs, quarante à cinquante, suivent le textile là où vous le posez.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : petite, dorée, elle change de pièce cachée dans un pli de laine.' },
      },
      {
        nom: 'La trace du passage dans l’étoffe',
        texte: 'Un trou au contact de deux vêtements suspendus côte à côte raconte une traversée : la larve est passée de l’un à l’autre. Cherchez des **gaines soyeuses**, des grains de la teinte du tissu, des zones amincies près des coutures. Si vous récoltez des mues velues à la place, le passager était un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage troué** : examinez aussi le vêtement qui le touchait, la larve a pu passer de l’un à l’autre.' },
      },
    ],
  },
  local: {
    titre: 'Cinq ponts ordinaires dans une maison pontelloise',
    paras: [
      '**Le cabas.** Le premier pont part du magasin. Une denrée peut déjà contenir des œufs à l’achat, sans que l’emballage le montre. Semoule, farine de maïs, fruits secs, cacao, légumes secs : posée telle quelle sur l’étagère, elle offre un accès à toutes les autres. Versée dans un récipient étanche, elle devient une impasse.',
      '**La marche des larves.** Le deuxième pont se construit tout seul. Rassasiée, la larve de cuisine sort du paquet et grimpe le long du meuble ou du mur jusqu’au plafond, où elle tisse son cocon. Elle relie ainsi un placard fermé au reste de la pièce. On nettoie le placard, on oublie le haut du mur, et des papillons ressortent quelques semaines après.',
      '**Le contact.** Le troisième concerne la laine. Dans une penderie serrée, une manche en touche une autre ; sous un lit, une couverture touche le tapis. La larve n’a pas besoin d’air libre pour passer. Espacer les vêtements, isoler les pièces précieuses dans des housses closes et aspirer le fond du meuble suppriment ce passage discret.',
      '**La trappe et le carton.** Les deux derniers relient la maison à ses réserves. Combles, abri, garage : un nid abandonné, un vieux tapis, un chapeau de feutre y nourrissent des larves à l’abri des regards. Leurs œufs et leurs papillons rejoignent l’étage par une trappe mal fermée ou par le carton que l’on descend un dimanche. L’endroit s’inspecte donc au même titre que la chambre, et le traitement y commence parfois.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Pontault-Combault (77340) : une rive, l’autre, puis le pont',
    etapes: [
      { t: 'L’échange de départ', x: 'Vous décrivez la rive visible : quelle pièce, quel insecte, quel dégât. Une photo par WhatsApp nous permet de nommer l’espèce et d’annoncer le coût. Il débute à **120 € TTC** pour une pièce ; plusieurs pièces, un pavillon complet ou une activité font l’objet d’un devis gratuit ([tarifs mites](/tarifs/mites)).' },
      { t: 'La recherche de l’autre rive', x: 'Le technicien remonte vers la source : denrées, annexes, combles, textiles stockés. Il teste chaque hypothèse avec vous et ne traite rien avant d’avoir compris le trajet.' },
      { t: 'Le traitement des deux côtés', x: 'À la source, tri et évacuation. Au point d’arrivée, **aspiration** des cocons et **vapeur sèche** sur les surfaces compatibles. Les textiles délicats partent au **froid**. Quand les larves se sont réparties, un **insecticide** réservé aux professionnels rejoint les fentes et les plinthes, à distance de tout aliment, habit ou couchage.' },
      { t: 'La fermeture du passage', x: 'Vous recevez la liste des ponts à garder fermés : couvercle, housse, trappe, porte. Des **pièges à phéromones** surveillent la suite en capturant des mâles. La **garantie 1 an** et, si vous la demandez, une attestation accompagnent le tout.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Pontault-Combault (77340) : cinq passages types à fermer',
    cas: [
      { t: 'De la mangeoire à la cuisine', x: 'Situation type d’un pavillon : les graines pour oiseaux attendent dans l’entrée, les papillons se plaisent au-dessus de la cuisinière. Le pont est un couloir de trois mètres. Le sac infesté est évacué, l’entrée et la cuisine reçoivent chacune leur traitement, et les graines suivantes logent dans un seau à couvercle.' },
      { t: 'De la chambre d’ami au dressing', x: 'Imaginons une couverture de laine prêtée à un invité, puis rangée sans lavage contre des pulls. Quelques mois plus tard, tout le rayon est percé. On sépare, on lave, on met au froid ce qui craint l’eau, et la vapeur passe sur les étagères avant le retour des affaires.' },
      { t: 'De la trappe au couloir', x: 'Dans ce scénario, des mites dorées reviennent toujours devant la même porte. Au-dessus, la trappe des combles et un nid vide de l’an passé. Le nid enlevé, le pourtour de la trappe traité et la laine du couloir nettoyée, le défilé n’a plus de point de départ.' },
      { t: 'D’un appartement à l’autre', x: 'Supposons une résidence où deux paliers voient des papillons. Un logement est vide depuis peu, avec un paquet de riz resté dans un placard. Le gestionnaire ouvre, la denrée part, les angles sont aspirés puis traités. Les voisins n’avaient, eux, rien à se reprocher.' },
      { t: 'Du quai de livraison au rayon', x: 'Prenons un commerce fictif de la N4 : un lot de noix arrive, les vers gagnent le chocolat voisin. Le lot est isolé, le rayonnage démonté, les joints traités à la fermeture. Une zone d’attente pour les arrivages retire ensuite ce pont du circuit.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Pontault-Combault : qui paie quand l’insecte a traversé ?',
    paras: [
      'Première règle : **chacun répond de sa rive**. Les denrées et les lainages d’un occupant relèvent de lui, et le traitement aussi. Avec **57,3 %** de ménages propriétaires (Insee), la question se règle ici le plus simplement du monde dans bien des pavillons, où il n’y a ni bailleur ni syndic à convaincre.',
      'Deuxième règle : **le bailleur répond de ce qu’il remet**. Selon l’article 6 de la loi du 6 juillet 1989, le logement loué ne doit abriter aucune infestation d’espèces nuisibles ou de parasites, principe repris dans la définition du logement décent sur service-public.fr. Des cocons sous les étagères le jour de l’état des lieux se signalent donc tout de suite, images à l’appui.',
      'Troisième règle : **le syndic répond des ponts communs**. Local, toiture, gaine, logement vacant géré par la copropriété : l’intervention passe par lui, et la désinsectisation des espaces partagés entre dans les charges que le locataire peut avoir à rembourser. Pour un cas hésitant, notre [guide du qui paie quoi](/blog/nuisibles-location-copropriete-qui-paie) vous donnera les bons arguments.',
    ],
  },
  faq: [
    { q: 'Quel est le tarif de départ contre les mites à Pontault-Combault ?', a: '**120 € TTC** pour une cuisine ou une penderie. Un traitement qui englobe garage, combles et chambres s’évalue sur devis, sans frais. Toutes les situations sont décrites sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Mon garage donne dans la cuisine : dois-je y chercher aussi ?', a: 'Oui, en premier si vos placards semblent sains. Croquettes, graines, noix et farine de secours y passent des mois. Vérifiez également le dessus des étagères et les angles du plafond, où les larves tissent leur cocon.' },
    { q: 'Je vis près de la forêt Notre-Dame : les mites viennent-elles des bois ?', a: 'Rien ne permet de le dire. Celles qui trouent vos pulls se nourrissent de fibres animales et celles de la cuisine de denrées stockées. En lisière, surveillez surtout ce que vous rentrez : bouquets secs, plaids, graines.' },
    { q: 'Le nom de Berchères évoque une bergerie : y a-t-il plus de mites dans ce quartier ?', a: 'Non, seul le nom garde ce souvenir, Berchères venant d’un mot latin qui désignait une bergerie. La laine qui compte aujourd’hui est celle de vos armoires. Un quartier n’est pas plus exposé qu’un autre, une penderie oubliée si.' },
    { q: 'Ma maison date des années 1980 : est-elle moins sensible aux mites ?', a: 'Non, l’âge des murs n’y fait rien. Un cellier chauffé, un dressing fermé et une moquette de laine leur conviennent aussi bien qu’une vieille armoire. Le contenu des pièces compte davantage que la date du permis de construire.' },
    { q: 'Je suis en résidence près du RER E et mes voisins ont des mites : que faire chez moi ?', a: 'Mettez toutes vos denrées sous couvercle et inspectez les angles du plafond. Si vous ne trouvez aucune larve, un simple contrôle suffit. Demandez au gestionnaire d’organiser le traitement du logement source, sans quoi les visites continueront.' },
    { q: 'J’ai récupéré un fauteuil en laine sur une brocante : comment éviter d’introduire des mites ?', a: 'Laissez-le dans une pièce sans textile, retournez-le, éclairez les replis et l’envers. Soie, crottes colorées ou larves pâles : ne l’installez pas au salon avant un passage à la vapeur sèche. Une photo nous aide à vous répondre.' },
    { q: 'Proposez-vous un traitement anti-mites aux commerces installés le long de la N4 ?', a: 'Oui, hors horaires d’ouverture si vous le voulez. Nous contrôlons l’arrivage, la réserve et le rayon, puis nous rédigeons un compte rendu. Le devis dépend de la surface et des denrées présentes.' },
    { q: 'Une larve peut-elle passer d’un vêtement à un autre ?', a: 'Oui, dès que deux étoffes animales se touchent. C’est pour cela qu’un seul pull percé justifie d’examiner ses voisins de cintre et la pile du dessous. Un vêtement synthétique placé entre les deux ne l’intéresse pas.' },
    { q: 'Pourquoi y a-t-il des vers dans l’angle du plafond alors que le placard est fermé ?', a: 'La porte d’un placard laisse toujours un jour. Une larve de mite alimentaire qui n’a plus faim s’y glisse, monte et s’installe en hauteur. Vous voyez la fin du trajet ; le début se trouve dans une denrée.' },
    { q: 'Quels textiles dois-je vérifier après avoir trouvé une mite dorée ?', a: 'Laine, soie, cachemire, feutre, fourrure, cuir et garnissages de plumes. Pensez aux bords de tapis, aux housses de coussin, aux gants. Le coton propre et le polyester passent après, ils ne nourrissent pas ces larves.' },
    { q: 'Peut-on se débarrasser des mites en vidant simplement la maison de ses réserves ?', a: 'C’est le bon début d’un traitement, rarement la fin. Il reste les cocons formés hors des paquets et les larves logées dans une fente. L’élimination demande de traiter aussi ces abris, sinon le premier sachet neuf relance l’affaire.' },
    { q: 'Que valent les plaquettes collantes que l’on suspend dans la cuisine ?', a: 'Elles prennent des mâles et laissent les femelles pondre. Leur intérêt est de montrer une présence, pièce par pièce. Nous en utilisons pour contrôler un résultat, toujours après avoir supprimé la source.' },
    { q: 'Une armoire en cèdre protège-t-elle une collection de lainages ?', a: 'L’université du Kentucky juge cette protection rarement efficace. La propreté du textile et une fermeture étanche comptent bien plus. Évitez aussi les boules d’un autre temps : le paradichlorobenzène a été écarté des biocides autorisés dans l’Union européenne en 2008.' },
    { q: 'Mes enfants jouent au sol : quelle méthode choisirez-vous ?', a: 'Aspiration et vapeur sèche d’abord. Si le traitement demande un produit, il va dans les interstices, jamais sur un tapis de jeu, et la pièce rouvre après le délai indiqué. Signalez aussi un aquarium, un oiseau ou un rongeur de compagnie.' },
    { q: 'Les mites transmettent-elles quelque chose ?', a: 'On ne leur connaît aucune maladie, et elles ne piquent pas. Quelques personnes réagissent aux mites des vêtements par des allergies. Une denrée habitée ne se consomme pas ; pour une gêne qui dure, voyez votre médecin.' },
    { q: 'Comment laver un manteau de laine suspect ?', a: 'Suivez son étiquette. S’il n’accepte ni eau chaude ni sèche-linge, confiez-le au nettoyage à sec ou placez-le au congélateur dans un emballage étanche, quinze jours pleins au minimum. Rapportez-le dans une armoire déjà nettoyée, pas avant.' },
    { q: 'Combien de temps avant de ne plus voir aucun papillon ?', a: 'Quelques semaines en général, le temps que les derniers cocons s’ouvrent. Le cycle de l’espèce alimentaire tourne autour de 50 jours, avec de larges écarts. Une diminution nette est le signe que le passage est bien coupé.' },
    { q: 'Vous rendez-vous aussi dans les villes qui touchent Pontault-Combault ?', a: 'Oui, et plusieurs ont déjà leur page : [Roissy-en-Brie](/mites/roissy-en-brie), [Ozoir-la-Ferrière](/mites/ozoir-la-ferriere), [Noisy-le-Grand](/mites/noisy-le-grand), [Le Plessis-Trévise](/mites/le-plessis-trevise) et [La Queue-en-Brie](/mites/la-queue-en-brie).' },
    { q: 'Quelles images envoyer pour une réponse précise ?', a: 'Trois suffisent : l’insecte de près, l’endroit où il se trouvait, et la pièce ou l’annexe que vous soupçonnez. Joignez une ligne sur votre logement, maison ou appartement. Par WhatsApp ou de vive voix au **07 68 07 72 19**, vous avez un avis et un devis.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Pontault-Combault', 'toponymie, fusion de 1839, quartiers, Morbras, logement'),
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
      titre: 'Se débarrasser des mites à Pontault-Combault (77340) : sept points pour couper le passage',
      points: [
        '**Deux rives** : là où elles naissent, là où vous les voyez.',
        '**Cinq ponts courants** : le cabas, la larve qui marche, le contact, la trappe, le carton.',
        '**Une larve chez vous** prouve une source chez vous ; un papillon seul ne le prouve pas.',
        '**Tarif** : 120 € TTC à la base pour une pièce, devis offert ensuite ([en savoir plus](/tarifs/mites)).',
        '**Traitement complet** : source évacuée, cocons aspirés, supports passés à la vapeur, fentes protégées.',
        '**Textiles fragiles** : le froid ou le pressing, jamais de pulvérisation.',
        '**Urgence** : appels pris tous les jours, tarif identique, garantie d’une année.',
      ],
    },
    barometre: 'Nous n’avançons aucun chiffre sans son origine : la liste des publications figure au bas de la page. Vous voulez suivre un trajet complet ? Lisez [comment les mites arrivent en cuisine](/blog/mites-alimentaires-cuisine) ou [comment elles gagnent la penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant de chercher un passage, soyez sûr du passager. Un doute entre une mite, un petit coléoptère et un moucheron se lève sur [notre page d’identification](/identifier-nuisible), et la distinction entre les deux mites dans [ce comparatif](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Élimination des mites à Pontault-Combault : un outil par passage',
      intro: 'Un traitement ne vaut que si le chemin est coupé derrière lui. À chaque pont correspond un moyen, que nous retenons ou non après l’inspection.',
      items: [
        { t: 'Contre le cabas : le tri', x: 'On écarte les denrées atteintes, on transvase les autres. Le technicien vous montre les indices à chercher, fils, amas, larves, pour que vous puissiez refaire ce contrôle.' },
        { t: 'Contre la marche des larves : l’aspiration', x: 'Du bas du meuble à l’angle du plafond, l’embout suit leur itinéraire et ramasse au passage les cocons déjà tissés.' },
        { t: 'Contre le contact : la vapeur sèche', x: 'Fond de penderie, tapis, dossier de fauteuil : la chaleur nettoie la zone où les étoffes se touchent, si la matière l’accepte.' },
        { t: 'Contre le textile voyageur : le froid', x: 'Un manteau rapporté, un châle ancien ou un coussin de plumes séjourne au congélateur dans un sac fermé, le temps nécessaire, avant de rejoindre les autres.' },
        { t: 'Contre les fentes : l’application ciblée', x: 'Pourtour de trappe, plinthe, rainure : un insecticide professionnel arrête les larves isolées. Il reste facultatif, et réservé à nos techniciens Certibiocide.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre société de désinsectisation à Pontault-Combault : six raisons concrètes',
      items: [
        { t: 'Nous regardons derrière la porte', x: 'Garage, combles, abri, cellier : la visite ne se limite jamais à la pièce indiquée au téléphone.' },
        { t: 'Nous expliquons le trajet', x: 'À la fin, vous savez d’où venaient les mites et par où elles passaient.' },
        { t: 'Nous annonçons le prix tôt', x: 'Dès les photos reçues, avec le même tarif de traitement le samedi soir et le mardi matin.' },
        { t: 'Nous adaptons les moyens', x: 'Vapeur, froid, aspiration ou produit : le choix tient compte des enfants, des animaux et des matières.' },
        { t: 'Nous restons discrets', x: 'Un véhicule neutre peut se garer devant chez vous si vous le précisez à la réservation.' },
        { t: 'Nous revenons au besoin', x: 'La garantie d’un an laisse le temps de voir si le passage est vraiment fermé.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Pontault-Combault : fermer les ponts, provisoirement',
      faire: [
        'Garder **closes** les portes du garage et du cellier.',
        'Mettre chaque denrée entamée dans une **boîte à joint**.',
        'Écarter les lainages **qui se touchent** dans la penderie.',
        'Photographier la **source supposée** autant que l’insecte.',
        'Emballer dans un **sac noué** ce qui doit être jeté.',
      ],
      eviter: [
        'Déplacer un carton de laine **vers une chambre saine**.',
        'Descendre au garage des provisions **suspectes**.',
        'Asperger la trappe ou le placard d’un **insecticide ménager**.',
        'Offrir un vêtement ou un tapis **non contrôlé**.',
        'Remettre en rayon un paquet **douteux** après l’avoir trié à la main.',
      ],
      note: 'Pas de pont, pas de papillon, mais des trous quand même ? La larve velue de l’anthrène agit ainsi. Nous lui avons consacré [un article complet](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le traitement d’une cuisine seule coûte moins que celui d’une cuisine, d’un garage et de combles. À Pontault-Combault, le devis suit donc la longueur du trajet, l’espèce et les matières à protéger. Vos photos suffisent pour l’établir.',
    garantie: {
      titre: 'Elles ont retraversé ? Ce que prévoit la garantie à Pontault-Combault',
      paras: [
        'Il arrive qu’un cocon resté hors de portée libère un dernier papillon. Seul, sans larve ni toile, il ne remet pas le traitement en question. Gardez les passages fermés et laissez les pièges en place.',
        'Une série de papillons ou un ver tout neuf dans un bocal racontent autre chose : une source inconnue ou un nouvel arrivage. Notre **garantie d’un an** couvre cette situation, sans condition. Nous revenons examiner les deux rives et renouvelons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Entreprises de Pontault-Combault : les ponts entre livraison, réserve et clients',
      intro: 'Près de 15 % du territoire communal est occupé par des zones d’activité, des commerces et des réseaux, d’après Wikipédia. Une palette qui circule suffit à relier deux sites ; le contrôle à l’arrivée vaut toutes les réparations.',
      items: [
        { t: 'Alimentation et restauration', x: 'Le règlement (CE) n° 852/2004 impose des procédures contre les nuisibles. Nous inspectons la réserve sèche, traitons les joints et laissons un document à présenter.' },
        { t: 'Hôtels', x: 'L’Insee en dénombre trois dans la commune, soit 266 chambres. Tapis, plaids et rideaux se vérifient par étage, avec un passage à la vapeur entre deux clients.' },
        { t: 'Entrepôts et magasins', x: 'Zone d’attente pour les lots, contrôle des tapis, des coussins et des vêtements de laine, pièges témoins près des quais.' },
        { t: 'Copropriétés et bailleurs', x: 'Recherche du logement source, traitement des gaines et des locaux, attestation. Nos formules sont présentées sur l’[espace professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des mites : cinq ponts à garder relevés',
      items: [
        { t: 'Entre le magasin et le placard', x: 'Un contrôle visuel, puis un bocal. Le sachet d’origine finit au recyclage le jour de l’achat.' },
        { t: 'Entre le garage et la cuisine', x: 'Les réserves pour animaux restent dans un bac étanche, vidé et essuyé avant chaque nouveau sac.' },
        { t: 'Entre les combles et l’étage', x: 'La trappe ferme bien, le nid vide s’en va, les cartons ne contiennent plus de laine.' },
        { t: 'Entre un pull et son voisin', x: 'On lave avant de ranger et l’on glisse les plus beaux lainages dans une housse à fermeture.' },
        { t: 'Entre la brocante et le salon', x: 'Un tapis ou un fauteuil d’occasion attend dehors ou au garage, le temps d’une inspection en pleine lumière.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Pontault-Combault (77340) : quand elles traversent toute la maison',
      paras: [
        'Papillons dans trois pièces, stock d’une épicerie à trier avant l’ouverture, tapis de valeur qui perd ses fibres : l’**urgence** ne se mesure pas au nombre d’insectes mais à ce que l’on risque de perdre. Nous répondons tous les jours, même tard, au prix de la semaine.',
        'Le **07 68 07 72 19** vous met en relation avec un **exterminateur** qui connaît les deux espèces. Il vous indique quel passage fermer dans l’immédiat, puis fixe avec vous le rendez-vous.',
      ],
    },
    mairieNote: 'La **mairie** de Pontault-Combault n’assure pas la désinsectisation des maisons ni des appartements. L’occupant, le **bailleur** ou le **syndic** s’en charge selon l’origine. Un logement insalubre ou un pavillon à l’abandon qui envoie des insectes chez ses voisins peut, lui, être signalé au service d’hygiène.',
  },
}

export default fiche
