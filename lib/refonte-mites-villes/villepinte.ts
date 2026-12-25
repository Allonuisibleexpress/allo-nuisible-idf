// Mites à Villepinte (25/12/2026). Angle : les bords. Bord du tapis, ourlet, rainure d’étagère, angle du plafond, plinthe : les mites vivent en lisière, dans une ville bordée de bois, de prairies et de voies.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villepinte.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93078', 'Villepinte')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le bord d’un tapis, l’ourlet d’un manteau, la rainure d’une étagère, la ligne où le mur touche le plafond : les mites vivent en lisière. À Villepinte, nous cherchons donc sur les bords, là où l’éponge et l’aspirateur s’arrêtent, avant tout traitement de la cuisine ou de la penderie.',
  societe: {
    titre: 'Société de désinsectisation à Villepinte (93420) : contre les mites, partir des bords',
    paras: [
      'On regarde le centre de l’étagère, le milieu du tapis, le devant du pull. Les mites, elles, occupent le reste. La larve de la **mite alimentaire** quitte sa nourriture pour rejoindre un angle ; celle de la **mite des vêtements** choisit un revers, une couture, la bande de laine cachée par un meuble. Notre **société de désinsectisation** travaille à l’envers de l’habitude : elle part du pourtour de la pièce et revient vers son centre.',
      'Villepinte sait ce qu’est une lisière. D’après Wikipédia, un tiers de la commune est fait de bois, de parcs et d’espaces ouverts, un tiers d’habitat surtout individuel, un tiers d’activités et de transports. Les **41 470 habitants** y sont répartis sur **10,38 km²** (Insee), ce qui laisse de la place aux pavillons, à leurs garages et à leurs abris. Là où il y a des annexes, il y a des bords que personne n’inspecte.',
      'Basés à **Saint-Maurice** et titulaires du **Certibiocide**, nos techniciens interviennent chaque jour de la semaine, au même prix le soir et le week-end. Vous cherchez un autre indésirable ? Les coutures d’un matelas concernent plutôt les [punaises de lit à Villepinte](/punaises-de-lit/villepinte) ; un nid gris au bord du toit, la page [destruction de nid de guêpes à Villepinte](/destruction-nid-guepes/villepinte).',
    ],
  },
  chiffres: [
    { valeur: '41 470', texte: 'habitants à Villepinte, un peu moins de 4 000 par km² : des quartiers aérés, des maisons et des dépendances à ne pas oublier.', source: GEO },
    { valeur: '1 tiers', texte: 'du territoire est occupé par des bois, des parcs et des espaces ouverts, d’après Wikipédia : autour, des maisons où un nid peut se loger sous le toit.', source: wiki('Villepinte (Seine-Saint-Denis)', 'morphologie urbaine') },
    { valeur: '7 à 10 mm', texte: 'c’est la longueur de la mite des vêtements : assez petite pour disparaître dans le pli d’une manche ou sous une bordure.', source: WIKI_TINEOLA },
    { valeur: '2 semaines', texte: 'au minimum entre −18 et −20 °C, le temps de froid conseillé par English Heritage pour un textile atteint, coutures comprises.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Villepinte : les bords à contrôler, du Vieux Pays au Vert-Galant',
    intro: 'L’ancienne route des Petits-Ponts partage la ville en deux, l’autoroute aussi. Pour chaque secteur, nous avons retenu la bordure qui mérite le premier coup de lampe.',
    zones: [
      {
        nom: 'Le Vieux Pays : le bord du toit',
        texte: 'Les plus anciennes maisons de la ville sont ici, avec de vieux **corps de ferme**. Dans ce type de bâti, l’avant-toit peut accueillir des oiseaux. Quand ils sont partis, le nid reste, avec ses **plumes** et ses débris : une table dressée pour les larves de la **mite des vêtements**. Elles entrent ensuite par le haut. Si l’armoire du dernier niveau est la plus touchée, nous demandons à voir les combles avant de vider la penderie.',
        photo: photoVille('villepinte', 'lavoir.jpg', 'Le lavoir couvert du Vieux Pays de Villepinte', 'Le **lavoir du Vieux Pays** : sous une toiture ancienne, un nid délaissé peut entretenir des mites des vêtements.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Villepinte_-_le_lavoir.jpg'),
      },
      {
        nom: 'La Haie-Bertrand et le Sausset : le bord du jardin',
        texte: 'Ces lotissements des années 1980 sont proches du **parc départemental du Sausset**. La limite entre dehors et dedans passe par un garage, une buanderie, un abri. Si vous y gardez des **graines pour oiseaux** ou un grand sac de **croquettes**, la mite alimentaire dispose d’un aliment de choix à deux pas de la cuisine. Nous inspectons cette zone de passage, puis la porte qui la relie à la maison.',
        photo: photoVille('villepinte', 'chemin-epine.jpg', 'Un sentier de terre entre deux prairies bordées de haies, le chemin de l’Épine au parc du Sausset', 'Le **chemin de l’Épine**, au parc du Sausset : dans une maison proche, le garage est la lisière où dorment les graines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_%C3%89pine_Parc_Sausset_-_Villepinte_(FR93)_-_2026-01-31_-_1.jpg'),
      },
      {
        nom: 'Parc de la Noue, Pasteur, Fontaine Mallet : le bord du plafond',
        texte: 'Ces quartiers sont faits d’immeubles, sociaux et privés. Dans une cuisine d’appartement, les meubles hauts s’arrêtent parfois à quelques centimètres du plafond, et cette bande étroite échappe au ménage. C’est là que la larve de la mite alimentaire vient tisser son **cocon**, le long de l’arête. Un escabeau et une lampe renseignent mieux que dix minutes à fixer l’intérieur du placard. Nous aspirons cette ligne sur toute sa longueur.',
        photo: photoVille('villepinte', 'avenue-du-parc.jpg', 'Des immeubles clairs de cinq étages et des arbres taillés en têtard le long de l’avenue du Parc à Villepinte', 'Immeubles de l’**avenue du Parc** : au-dessus des meubles hauts, l’arête du plafond est une cachette classique des cocons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Parc_-_Villepinte_(FR93)_-_2023-04-08_-_1.jpg'),
      },
      {
        nom: 'Bellevue, Clos-Montceleux, Pré-Galant : le bord des tapis',
        texte: 'Dans ces quartiers pavillonnaires, pour une bonne part construits entre les deux guerres, la place Bellevue et celle du Pré-Galant commandent des rues en étoile. À l’intérieur d’une maison habitée depuis longtemps, un tapis de laine peut n’avoir jamais bougé. Le milieu, foulé chaque jour, reste sain. La **bordure** glissée sous le buffet, elle, se dégarnit sans témoin. Soulevez un coin : de la soie, des grains teintés, et la source est trouvée.',
        photo: photoVille('villepinte', 'avenue-aubepines.jpg', 'Une rue de Villepinte bordée de murets enduits à claustras en arcs, des toits de pavillons et des poteaux électriques', 'L’**avenue des Aubépines** et ses pavillons : dans une maison, les larves rongent la bordure du tapis cachée par le meuble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Aub%C3%A9pines_-_Villepinte_(FR93)_-_2023-04-08_-_2.jpg'),
      },
      {
        nom: 'Le Vert-Galant : le bord de l’étagère',
        texte: 'Né avec la gare de **1929** et ses premiers lotissements, le quartier a ses commerces de proximité et de petits immeubles qui remplacent des pavillons. Magasin ou cuisine, une étagère a deux points faibles : la rainure du fond et les **trous de fixation**. La poussière de farine s’y dépose, les larves aussi. Nettoyer le plateau ne suffit pas. Nous démontons les tablettes quand c’est possible et traitons les montants.',
        photo: photoVille('villepinte', 'gare-vert-galant.jpg', 'La gare Art déco du Vert-Galant à Villepinte, ses volumes blancs, son toit-terrasse et un grand escalier', 'La **gare du Vert-Galant** : dans les cuisines et les commerces du quartier, la rainure d’une étagère peut cacher des larves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Vert_Galant_-_Villepinte_(FR93)_-_2026-07-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Où se pose-t-elle ? Les deux mites de Villepinte reconnues à leur place',
    intro: 'La position de l’insecte parle presque aussi bien que ses ailes. Voici les deux espèces, leurs traces, et l’endroit exact où poser l’objectif de votre téléphone.',
    items: [
      {
        nom: 'Au ras du plafond : la mite alimentaire',
        texte: 'Posée à plat contre un mur de cuisine, elle montre une aile coupée en deux, **pâle vers la tête** et **cuivre au bout**. Son point de départ est un aliment sec, où la femelle a pu laisser de **100 à 300 œufs**. Prenez la photo de près et de profil. Puis suivez l’arête du plafond : les cocons de ses congénères y sont peut-être déjà accrochés.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** posée : cherchez ses cocons à la jonction du mur et du plafond.' },
      },
      {
        nom: 'Au fond d’un placard : la même, desséchée',
        texte: 'Les papillons morts finissent dans l’angle arrière des étagères. Leur présence donne une adresse : le paquet responsable se trouve en général à portée de main. Regardez sous les rabats, dans les plis des sachets, au bord des couvercles. Une larve de **12 à 14 mm**, blanchâtre ou rosée, y tisse des **fils** qui soudent la semoule en petits blocs.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** au fond d’un meuble : l’aliment atteint n’est sans doute pas loin.' },
      },
      {
        nom: 'Dans l’ombre d’un pli : la mite des vêtements',
        texte: 'Elle est **dorée**, minuscule, et évite toute clarté. Écartez les cintres : si une paillette pâle court vers le bas du manteau, vous la tenez. L’adulte jeûne, mais il a choisi l’endroit de la ponte, **40 à 50 œufs** au contact d’une fibre animale. L’ourlet, la doublure et le dessous du col sont les premiers à examiner.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : on la surprend dans un pli sombre, pas au milieu de la pièce.' },
      },
      {
        nom: 'Le long d’une couture : les dégâts',
        texte: 'Les larves suivent les reliefs du vêtement : **cols, revers, coutures**. Elles s’abritent dans un tube ou sous une nappe de soie et laissent des crottes assorties au tissu. Un trou sans soie, avec de petites enveloppes poilues à côté, évoque l’**anthrène**. Dans le doute, photographiez l’envers.',
        photo: { ...PH_DEGATS, legende: 'Laine rongée par des **larves de mites** : regardez d’abord le long des coutures et sous les revers.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les bords d’un logement villepintois nourrissent les mites',
    paras: [
      'Un bord, c’est d’abord un endroit **que l’on ne dérange pas**. L’université du Kentucky observe que les vêtements portés régulièrement sont rarement attaqués. Il en va de même des tapis : ce sont les bordures et le dessous qui souffrent. Le passage, la lumière et l’aspirateur protègent le centre. À trente centimètres de là, sous un canapé, les larves disposent d’une bande de laine tranquille.',
      'Un bord, c’est aussi un endroit où **les choses tombent**. Quelques pâtes glissées derrière un tiroir, des miettes de croquettes le long d’une plinthe, un peu de farine dans la rainure d’un meuble. Un tri de placard ne ramasse rien de tout cela. Or une larve de mite alimentaire n’a pas besoin d’un kilo de semoule, un dépôt oublié lui convient, et le tri que l’on croyait complet ne l’était pas.',
      'C’est encore un **chemin**. La larve nourrie remonte le long d’un angle, trouve une fente, s’y enferme. Dans un logement chauffé, l’adulte qui en sort peut voler en plein mois de janvier, puisque **20 °C** environ lui suffisent. Vous voyez alors un papillon sans lien apparent avec un aliment. Le lien existe, il a simplement suivi l’arête du mur.',
      'C’est enfin la **frontière entre deux espaces** : la porte du garage, le palier, la trappe des combles. Dans une ville où un ménage sur deux possède son logement, **50,4 %** selon l’Insee, le sac de graines ou le tapis roulé sont peut-être de l’autre côté de cette frontière. Aucun traitement de cuisine ne tiendra si l’on ne franchit pas la porte.',
    ],
  },
  intervention: {
    titre: 'Comment se déroule un traitement contre les mites à Villepinte (93420)',
    etapes: [
      { t: 'Vos images, notre réponse', x: 'Un gros plan de l’insecte, un autre du bord où vous l’avez trouvé. Nous donnons un nom et un prix : **120 € TTC** au minimum pour une cuisine ou une penderie, un devis gratuit pour une maison, plusieurs foyers ou un établissement ([tarifs mites](/tarifs/mites)).' },
      { t: 'Le tour de la pièce', x: 'Le technicien longe les murs, lampe en main : plinthes, dos des meubles, arête du plafond, charnières, pourtour des tapis. Il inspecte ensuite les denrées et les lainages, puis les annexes. Chaque trace est reliée à la suivante jusqu’à la source.' },
      { t: 'Du bord vers le centre', x: 'L’aliment perdu est évacué. L’**aspiration** nettoie les fentes, la **vapeur sèche** suit les bordures qui la tolèrent, le **froid** prend en charge les pièces délicates. Un **insecticide**, si la situation l’exige, est injecté dans les interstices ; les aliments, le linge et les lits n’en reçoivent pas.' },
      { t: 'La ligne de surveillance', x: 'Un ou plusieurs **pièges à phéromones** restent en place pour intercepter d’éventuels mâles. Leur rôle est d’alerter. Vous conservez une attestation et les consignes de rangement. La **garantie** court pendant **un an**, avec retour du technicien si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villepinte (93420) : cinq bordures, cinq histoires types',
    cas: [
      { t: 'La bande de laine sous le buffet', x: 'Situation type d’un pavillon : on déplace un meuble pour repeindre et le tapis apparaît tondu sur toute une longueur. Rien ailleurs. Nous aspirons les deux faces, passons la vapeur sèche si les couleurs tiennent, puis traitons la plinthe et les pieds du meuble. Le traitement terminé, la pièce entière est contrôlée avant de reposer le tapis.' },
      { t: 'Les cocons au-dessus des meubles hauts', x: 'Imaginons une cuisine d’appartement où des papillons sortent chaque semaine, alors que les bocaux sont fermés depuis un mois. La poussière au sommet des meubles cache une rangée de cocons. Le traitement commence là-haut, à l’aspirateur puis à la vapeur sèche, et l’on cherche le paquet qui les a nourris : il peut avoir été jeté depuis longtemps.' },
      { t: 'Le sac de graines contre la porte du garage', x: 'Les mésanges se régalent tout l’hiver, et des ailes cuivrées tournent dans le cellier voisin. Dans cet exemple, le foyer se trouve d’un côté de la porte et les plaintes de l’autre. Le sac part, le garage et la cuisine sont traités dans la même visite.' },
      { t: 'L’ourlet du manteau de cérémonie', x: 'Un vêtement suspendu pendant des années, un bas de doublure déchiqueté, de la soie dans la couture. Les autres pièces du même côté de l’armoire sont examinées une à une. Nettoyage à sec pour le manteau, froid pour l’étole, traitement des angles pour le meuble.' },
      { t: 'La rainure d’un présentoir', x: 'Dans un commerce, le produit est sain mais le support ne l’est pas : des larves se sont logées dans les glissières. Nous vidons l’élément, aspirons les profils, terminons par un traitement des fentes, puis vérifions les lots voisins avant la remise en rayon.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Villepinte : la limite entre votre charge et celle du bailleur',
    paras: [
      'Là encore, tout est affaire de frontière. **Ce qui entre avec vous** (denrées, lainages, tapis, meubles) relève de votre responsabilité, et le traitement qui en découle aussi. Propriétaire occupant, un ménage sur deux dans la commune, vous décidez seul et sans délai.',
      '**Ce qui était là avant vous** relève du bailleur. L’article 6 de la loi du 6 juillet 1989 l’oblige à proposer un logement sans infestation d’espèces nuisibles et parasites, ce que confirme la fiche de service-public.fr sur la décence. Pour le démontrer, rien ne vaut un cocon photographié sous une étagère avant même que vous y ayez rangé quoi que ce soit.',
      '**Ce qui se trouve de l’autre côté de la porte palière** concerne le syndic ou l’organisme HLM : local commun, toiture, gaine. La désinsectisation y figure au nombre des charges récupérables. Si la limite reste floue, notre attestation indique où se trouvait le foyer ([notre guide sur la prise en charge des frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Pourquoi les mites mangent-elles le bord des tapis et pas le milieu ?', a: 'Le milieu est piétiné, éclairé, aspiré. Le bord glissé sous un meuble ne l’est pas. Les larves de la mite des vêtements cherchent précisément ce calme. Soulevez le tapis sur tout son pourtour, les deux faces comptent.' },
    { q: 'Quel tarif appliquez-vous à Villepinte pour des mites ?', a: 'Le premier prix est de **120 € TTC**, pour une seule pièce. Une maison avec garage et combles, ou un local d’entreprise, donne lieu à un devis gratuit ([nos tarifs](/tarifs/mites)).' },
    { q: 'J’habite au bord du parc du Sausset : les mites viennent-elles de la prairie ?', a: 'Celles qui vous gênent dans la maison dépendent de vos denrées ou de vos lainages. Le voisinage du parc joue un rôle indirect : graines destinées aux oiseaux, nids sous l’avant-toit. Ce sont ces deux points que nous vérifions.' },
    { q: 'Mon pavillon de Bellevue a des placards d’époque : quel traitement supportent-ils ?', a: 'Celui qui ne les abîme pas. On les vide, on aspire rainures et charnières, on emploie la vapeur sèche si la peinture ou le vernis la supporte. Les fentes profondes peuvent recevoir un insecticide ciblé, appliqué par le technicien.' },
    { q: 'Aux Mousseaux, mes voisins de lotissement ont des mites : suis-je exposé ?', a: 'Peu, si vos réserves sont closes. Un papillon peut traverser un jardin et entrer par une fenêtre, mais il lui faut un aliment sec accessible pour que ses larves survivent. Contrôlez surtout ce que l’on vous donne : vêtements, tapis, restes de graines.' },
    { q: 'Je loue à la Fontaine Mallet : à qui signaler des mites ?', a: 'À votre bailleur, par écrit, avec photos et date de découverte. Précisez si elles étaient là à votre arrivée et si d’autres logements sont concernés. Selon l’origine, la dépense revient à l’un ou à l’autre.' },
    { q: 'Mon entreprise est à Paris-Nord 2 : traitez-vous des bureaux et des stocks ?', a: 'Oui, sur devis. Moquettes de laine, feutre, échantillons textiles, denrées sèches : nous inspectons le pourtour des pièces et des rayonnages, puis nous traitons en dehors des heures de présence si vous préférez.' },
    { q: 'Exposer au parc des expositions peut-il ramener des mites ?', a: 'Tout objet de laine, de plumes ou de feutre qui voyage et qui est stocké mérite un contrôle au retour, surtout ses plis et ses coutures. Des échantillons alimentaires ouverts aussi. Isolez ce qui est douteux avant de le ranger avec le reste.' },
    { q: 'Comment inspecter l’arête du plafond sans matériel ?', a: 'Un escabeau stable, une lampe tenue presque à plat contre le mur, et vous verrez les reliefs. Un cocon se trahit par sa soie, accrochée au support. Aspirez-le, puis partez à la recherche du paquet d’origine, plus bas dans la pièce.' },
    { q: 'Dois-je décoller mes plinthes ?', a: 'Pas de votre propre initiative. Le technicien juge si l’aspiration, la vapeur ou un produit placé dans le joint atteint les larves. Une plinthe déjà descellée peut être soulevée pour vérifier ce qui se trouve derrière.' },
    { q: 'Peut-on sauver un tapis dont la bordure est rongée ?', a: 'En général, oui, si la trame tient encore. Aspiration, vapeur sèche ou froid éliminent les larves ; un artisan pourra ensuite reprendre la bordure. Nous vous le disons franchement si la pièce est trop abîmée pour que cela en vaille la peine.' },
    { q: 'Les œufs résistent-ils au lavage à froid ?', a: 'Ne misez pas sur un cycle froid. Les moyens reconnus sont le lavage à chaud, le nettoyage à sec, le sèche-linge ou la congélation prolongée. Suivez l’étiquette, et lisez-la avant de lancer la machine.' },
    { q: 'Un insecticide du commerce, vaporisé le long des murs, est-il une solution ?', a: 'Non. Il ne supprime pas la source et peut souiller ce qui ne doit pas l’être. Sur les vêtements et la literie, l’université du Kentucky le déconseille. Un technicien certifié choisit le produit, le lieu et la quantité, quand il y en a besoin.' },
    { q: 'À quoi servent les pièges si vous avez déjà traité ?', a: 'À vérifier. Ils retiennent les mâles attirés par l’odeur des femelles. Une capture isolée peut être un retardataire, une série signale un foyer. Ils n’ont aucune action sur les larves tapies dans une fente.' },
    { q: 'Copeaux de cèdre et boules blanches : utiles sur les étagères ?', a: 'Le cèdre se montre rarement efficace, note l’université du Kentucky. Les boules de paradichlorobenzène, elles, n’ont plus leur place dans une armoire : interdiction européenne comme biocide depuis 2008.' },
    { q: 'Les mites peuvent-elles me rendre malade ?', a: 'Elles ne piquent pas et l’on ne leur connaît pas de maladie à transmettre. La mite des vêtements peut déclencher une allergie. Un aliment parcouru de soie se jette, même si seule une partie du paquet paraît atteinte.' },
    { q: 'Combien de temps avant de remettre les provisions en place ?', a: 'Dès que les étagères sont nettoyées et sèches après une vapeur, ou après le délai indiqué par le technicien si un insecticide a été appliqué dans les fentes. Rangez uniquement des récipients clos, jamais de sachets ouverts.' },
    { q: 'Quand puis-je considérer que l’élimination est réussie ?', a: 'Lorsque les bords restent propres : ni soie, ni crottes, ni larve pendant un cycle complet. Un cycle de mite alimentaire dure autour de cinquante jours, parfois davantage. Notez vos observations et appelez-nous au moindre doute durant l’année de garantie.' },
    { q: 'Quelles communes autour de Villepinte desservez-vous ?', a: 'Celles qui la touchent : [Aulnay-sous-Bois](/mites/aulnay-sous-bois), [Gonesse](/mites/gonesse), [Sevran](/mites/sevran), [Tremblay-en-France](/mites/tremblay-en-france) et [Vaujours](/mites/vaujours). L’Île-de-France entière est couverte, voyez [la page du service mites](/services/mites).' },
    { q: 'Qui me répond quand j’appelle pour des mites ?', a: 'Un **exterminateur** de l’équipe, au **07 68 07 72 19**, également joignable sur WhatsApp. Il regarde vos photos, vous demande où se trouvaient les traces, et vous adresse un devis gratuit pour votre logement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    { label: 'Insee, comparateur de territoires, Villepinte (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-93078' },
    wiki('Villepinte (Seine-Saint-Denis)', 'quartiers, parc du Sausset, Vert-Galant, Paris-Nord 2'),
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
      titre: 'Se débarrasser des mites à Villepinte : sept bords à surveiller',
      points: [
        '**L’arête du plafond** : cocons de la mite alimentaire.',
        '**Les trous et rainures d’étagère** : larves et farine oubliée.',
        '**Le pourtour des tapis** : larves de la mite des vêtements.',
        '**Cols, ourlets et coutures** : premiers dégâts sur la laine.',
        '**La porte du garage et la trappe des combles** : au-delà, graines, tapis et nids.',
        '**Le budget** : dès 120 € TTC, garantie d’un an, devis gratuit ([tarifs](/tarifs/mites)).',
        '**L’urgence** : une équipe joignable 7j/7, au même prix le dimanche.',
      ],
    },
    barometre: 'Les données chiffrées proviennent de l’Insee, d’universités et d’institutions patrimoniales, avec un lien vers chacune en fin de page. Vous pouvez aussi lire [d’où viennent les mites de la cuisine](/blog/mites-alimentaires-cuisine) et [comment protéger ses lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte dans un angle, mais lequel ? [Notre outil d’identification en images](/identifier-nuisible) et [le comparatif mite alimentaire, mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) répondent en quelques clics.',
    methodes: {
      titre: 'Traitement des bords : cinq techniques contre les mites à Villepinte',
      intro: 'Chaque bordure a sa difficulté : trop étroite, trop haute, trop fragile. Nous choisissons l’outil qui y entre, sans abîmer ce qui l’entoure.',
      items: [
        { t: 'L’embout fin de l’aspirateur', x: 'Il suit une rainure, une charnière, l’envers d’une frange. Larves, soie et cocons partent sans produit. C’est la première étape dans chaque pièce, cuisine ou chambre.' },
        { t: 'La vapeur sèche, à vitesse lente', x: 'Passée le long d’une plinthe ou d’un tapis compatible, elle atteint ce que l’aspiration n’a pas décroché. Son action est immédiate et sans suite : un centimètre oublié est un centimètre non traité.' },
        { t: 'Le froid, jusque dans les coutures', x: 'Un vêtement délicat ne se frotte pas. Emballé hermétiquement et gardé à basse température le temps voulu, il est assaini dans toute son épaisseur, doublure comprise.' },
        { t: 'L’insecticide, dans la fente seulement', x: 'Quand un joint ou un vide de construction abrite des larves, le technicien Certibiocide y place une quantité mesurée. Ni pulvérisation générale, ni contact avec ce que vous mangez ou portez.' },
        { t: 'Le piège, en sentinelle', x: 'Laissé sur place après le traitement, il capture les mâles. On le consulte comme un voyant : allumé, il faut chercher ; éteint, le traitement a porté.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Villepinte : ce que nous faisons différemment',
      items: [
        { t: 'Nous soulevons', x: 'Tapis, tablettes, caisses : le dessous est inspecté au même titre que le dessus.' },
        { t: 'Nous chiffrons d’abord', x: 'Le tarif découle de vos photos et ne change pas selon le jour ou l’heure.' },
        { t: 'Nous franchissons la porte', x: 'Garage, abri, combles : la visite ne s’arrête pas au seuil de la cuisine.' },
        { t: 'Nous dosons', x: 'Une pièce, une fente, une étoffe : à chaque endroit la méthode la plus légère qui fonctionne.' },
        { t: 'Nous passons inaperçus', x: 'Si vous le demandez, la voiture ne porte pas notre nom. Vos voisins de lotissement n’ont rien à savoir.' },
        { t: 'Nous laissons une trace', x: 'Une attestation avec les pièces traitées, des conseils de rangement et un an de garantie.' },
      ],
    },
    attente: {
      titre: 'D’ici notre arrivée à Villepinte : les gestes du pourtour',
      faire: [
        'Passer l’aspirateur le long des **plinthes** et sur les meubles hauts.',
        'Retourner chaque **bord de tapis** et photographier l’envers.',
        'Évacuer les **denrées tissées de soie** dans un sac noué.',
        'Regrouper les lainages sains dans des **housses fermées**.',
        'Dégager l’accès au **garage** et aux combles.',
      ],
      eviter: [
        'Nettoyer **uniquement le milieu** des étagères.',
        'Boucher une fente **avant** qu’elle ait été traitée.',
        'Asperger un **tapis de laine** de produit ménager.',
        'Transférer le contenu d’un paquet douteux **dans un bocal propre**.',
        'Déplacer les **graines infestées** du garage vers la maison.',
      ],
      note: 'Le trou est au milieu du tissu, et de petites peaux poilues traînent autour ? Lisez [notre fiche sur les anthrènes](/blog/anthrenes-origine-traitement), ces autres amateurs de laine.',
    },
    tarifsIntro: 'À Villepinte, un appartement et un pavillon n’ont pas le même linéaire de plinthes, ni les mêmes annexes. Le prix du traitement suit le nombre de pièces, l’espèce et l’état des textiles, et vous est communiqué avant le rendez-vous.',
    garantie: {
      titre: 'Un an de garantie à Villepinte : que faire si un bord bouge de nouveau ?',
      paras: [
        'Un cocon placé très haut ou très profond peut avoir résisté à la recherche. Le papillon qui en sort est alors un isolé. Il ne remet pas le traitement en cause. Attrapez-le, notez l’endroit, vérifiez le piège. Si rien ne suit, l’affaire est close.',
        'Si de la soie fraîche apparaît sur une couture ou dans un sachet, contactez-nous avec une photo. Dans l’année, le technicien revient si besoin, reprend le tour de la pièce et élargit aux espaces voisins. Nous vous demandons seulement d’avoir gardé vos provisions en bocaux et vos lainages sous housse.',
      ],
    },
    pros: {
      titre: 'Professionnels de Villepinte : des mites aux marges de votre activité',
      intro: 'Parc d’activités, parc des expositions, commerces du Vert-Galant : un tiers de la commune est voué aux activités et aux transports. Les mites, elles, s’installent dans les marges d’un stock. Chaque traitement se fait sur devis.',
      items: [
        { t: 'Entrepôts et réserves', x: 'Les palettes en bout de rangée et les lots en fin de vie sont contrôlés les premiers. Pièges au périmètre, fentes traitées, compte rendu remis au responsable.' },
        { t: 'Hôtels et restauration', x: 'Réserve sèche d’un côté, moquettes et couvertures de l’autre : deux mites possibles sous le même toit. Le règlement (CE) n° 852/2004 s’applique dès que l’on prépare des denrées.' },
        { t: 'Standistes et événementiel', x: 'Feutre, laine, tentures et décors passent des mois en caisse. Nous examinons les pliures et proposons le froid ou la vapeur sèche avant la prochaine sortie.' },
        { t: 'Syndics et bailleurs', x: 'Toits, locaux communs, logements vacants : intervention ponctuelle, attestation, coordination avec les occupants ([détails pour les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Tenir les lisières : cinq habitudes contre les mites à Villepinte',
      items: [
        { t: 'Faire le tour, pas le tas', x: 'Au ménage de saison, l’aspirateur longe d’abord les murs, les meubles et les étagères. Le centre vient après.' },
        { t: 'Décaler les meubles', x: 'Un canapé ou un buffet avancé de vingt centimètres, et la bordure du tapis redevient visible.' },
        { t: 'Fermer jusqu’au joint', x: 'Un couvercle posé n’est pas un couvercle fermé. Choisissez des boîtes à joint pour farine, riz, noix et croquettes.' },
        { t: 'Soigner les coutures', x: 'Avant l’été, lavage ou nettoyage à sec des lainages, col et poignets compris, puis housse sans ouverture.' },
        { t: 'Ne rien laisser au seuil', x: 'Garage et abri se vident une fois par an : graines périmées, tapis oublié, nid déserté une fois les oiseaux partis.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villepinte : une équipe au bout du fil 7j/7',
      paras: [
        'Un stand à monter et des tentures mangées, un tapis de famille qui perd ses franges, une réserve de restaurant envahie : certaines situations ne peuvent pas attendre la semaine suivante. L’**urgence** est prise au téléphone tous les jours, et le soir ne coûte pas davantage.',
        'Composez le **07 68 07 72 19**, ou envoyez vos images par WhatsApp. Votre **exterminateur de mites** vous dit ce qu’il faut sortir, ce qu’il faut emballer, puis vous propose un créneau à Villepinte et un tarif pour le traitement.',
      ],
    },
    mairieNote: 'Des mites chez un particulier ne regardent pas la **mairie** de Villepinte. Voyez avec votre **bailleur** ou votre **syndic** pour ce qui dépasse votre porte. Seule une insalubrité avérée, dans un logement ou un local à l’abandon, justifie de saisir le service d’hygiène communal.',
  },
}

export default fiche
