// Mites à Houilles (25/12/2026). Angle : la semaine. Sept quartiers, sept jours : du lundi où l’on découvre le papillon au dimanche où l’on range, une page construite comme un agenda, avec la place du technicien au milieu.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/houilles.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78311', 'Houilles')
const INSEE = { label: 'Insee, comparateur de territoires, Houilles (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78311' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sept quartiers à Houilles, sept jours dans une semaine : c’est le rythme que nous vous proposons pour vous débarrasser des mites sans vous disperser. Lundi, on regarde. Mardi, on ouvre. Mercredi, on isole. Le reste du calendrier nous appartient en partie : trouver le foyer de mites, traiter la cuisine ou la penderie, puis vous laisser une maison facile à surveiller.',
  societe: {
    titre: 'Société de désinsectisation à Houilles (78800) : les mites ont leur calendrier, prenons le nôtre',
    paras: [
      'Un papillon aperçu lundi soir n’est pas né lundi. Il a été œuf, puis larve, puis cocon, pendant des semaines passées dans un paquet ou un tapis. Notre **société de désinsectisation** remonte ce fil sans se presser et sans traîner : chaque jour a sa tâche, et aucune n’est faite avant celle qui la rend utile.',
      'Deux insectes se cachent derrière un même mot. La **mite alimentaire** occupe la cuisine et vit de farine, de céréales, de chocolat, de graines. La **mite des vêtements** préfère la chambre et se nourrit de laine, de soie, de plumes ou de cuir. Houilles compte **33 983 habitants** sur **4,48 km²** à peine (Insee), avec **42,1 %** de maisons et **57,1 %** d’appartements : la même semaine peut donc nous mener dans les combles d’un pavillon et dans la cuisine d’une résidence.',
      'Nos techniciens, certifiés **Certibiocide**, viennent de Saint-Maurice, du lundi au dimanche. Et si votre semaine révèle un autre locataire, vous serez orienté : des crottes en grains au fond du placard renvoient à la page [souris à Houilles](/souris/houilles), des insectes bruns fuyant la lumière du soir à la page [cafards à Houilles](/cafards/houilles).',
    ],
  },
  chiffres: [
    { valeur: '7 593', texte: 'habitants par km² à Houilles : dans les rues denses, cuisines et greniers se touchent d’une maison à l’autre.', source: GEO },
    { valeur: '62,3 %', texte: 'des ménages ovillois possèdent leur logement et décident eux-mêmes du jour de l’intervention.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion d’un œuf de mite alimentaire : une semaine d’attente peut suffire à voir naître des larves.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille d’une mite des vêtements adulte, dorée, discrète, qui ne se nourrit pas.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Houilles : où regarder d’abord, du marché couvert au Tonkin',
    intro: 'Belles-Vues, Blanches, Centre-ville, Main de fer, Pierrats, Réveil-Matin, Tonkin : les sept quartiers partagent un tissu de pavillons, percé d’immeubles et serré autour d’un vieux centre. Cinq situations résument ce que nous y cherchons.',
    zones: [
      {
        nom: 'Le centre-ville et le marché couvert',
        texte: 'Rues étroites, maisons alignées à un étage, combles, cour intérieure : le centre a gardé la forme du village d’autrefois, et les commerces y entourent le **marché couvert**. Dans ces maisons, rien n’est loin. Un sachet d’amandes posé dans la cuisine, un tapis monté sous les toits, un appentis dans la cour : trois points se vérifient en une matinée. Commencez par ce que vous avez rapporté le plus récemment, continuez par ce que vous n’avez plus touché depuis des années.',
        photo: photoVille('houilles', 'maison-bourgeoise.jpg', 'Maison de ville à façade crème ornée de céramiques vertes, à Houilles', 'Une **maison de ville** du centre de Houilles : des combles au-dessus, une cour derrière, deux endroits à inclure dans la recherche des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_18_Rue_Gambetta_-_Houilles_(FR78)_-_2025-07-14_-_2.jpg'),
      },
      {
        nom: 'Les rues de pavillons, de Réveil-Matin aux Belles-Vues',
        texte: 'Les constructions avec jardin couvrent **les deux tiers** de la commune, d’après Wikipédia. Meulière, brique, béton, maisons agrandies ou reconstruites : une extension récente peut s’appuyer sur une partie ancienne, avec un recoin perdu à la jonction. C’est dans ce type d’angle mort, derrière un placard posé contre l’ancien mur, que des cocons passent inaperçus. Notre visite suit donc le plan réel de la maison, étape par étape, et pas seulement les pièces où l’on vit.',
        photo: photoVille('houilles', 'rue-grilles.jpg', 'Maison jaune à encadrements de brique derrière un portail en fer forgé, dans une rue de Houilles', 'Un **pavillon de Houilles** : le garage et les combles comptent autant que la cuisine quand des mites réapparaissent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Docteur_Zamenhof_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Pharaon, Genêts et les copropriétés',
        texte: 'Livrés en **1982** au nord du grand parc, ces immeubles sont les plus visibles d’un parc collectif dispersé dans la ville. On y trouve des cuisines qui se répètent d’un étage à l’autre, des celliers et des caves. Une copropriété offre un avantage : un mot dans le hall suffit pour savoir si d’autres voient des papillons. Si la réponse est oui, mieux vaut choisir une même semaine pour intervenir. Si elle est non, la source est chez vous, et c’est plutôt une bonne nouvelle.',
        photo: photoVille('houilles', 'genets-pharaon.jpg', 'Les immeubles des Genêts et du Pharaon à Houilles lors de leur construction', 'Les immeubles **Genêts et Pharaon** pendant leur construction : en copropriété, des mites peuvent concerner deux cuisines voisines.', 'PharaonHouilles', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Des_G%C3%AAnets-Pharaon.jpg'),
      },
      {
        nom: 'Le Tonkin, les Pierrats et leurs caves',
        texte: 'Le **Tonkin** est le point le plus bas de la commune, et des caves y ont déjà pris l’eau, comme aux **Pierrats** où la nappe peut remonter. Quand un sous-sol inspire la méfiance, ses occupants peuvent être tentés de déménager cartons et tapis vers le garage ou l’étage. Le bon réflexe : profiter du transfert pour tout ouvrir. Une couverture atteinte déposée au-dessus d’une penderie saine lui apporte des larves sans que personne le remarque.',
        photo: photoVille('houilles', 'potager.jpg', 'Jardin potager à Houilles en fin de saison, clôture de bois et toits de tuiles', 'Un **potager de Houilles** : haricots secs, graines et bouquets de fin d’été se conservent en bocal, sous peine de nourrir des mites.', 'In Vitae Publicae', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Houilles_jardin_et_potager_2.jpg'),
      },
      {
        nom: 'La gare et les journées à la maison',
        texte: 'Le **RER A** met La Défense à quelques minutes, et le télétravail a augmenté la présence en semaine dans la commune, toujours selon Wikipédia. Rester chez soi change le regard : on remarque le papillon de midi, celui qui échappait autrefois. Profitez-en pour noter l’heure et le meuble. Si au contraire vous partez à l’aube, nous proposons un passage le soir ou le samedi, au même prix, et la chambre sert de bureau dès que les conditions le permettent.',
        photo: photoVille('houilles', 'gare-2025.jpg', 'Le bâtiment de la gare de Houilles - Carrières-sur-Seine, façade crème et encadrements bordeaux', 'La **gare de Houilles - Carrières-sur-Seine** : que l’on parte tôt ou que l’on travaille chez soi, l’intervention contre les mites s’adapte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Houilles_Carri%C3%A8res_Seine_-_Houilles_%28FR78%29_-_2025-07-14_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Houilles : quatre photos à garder sous la main toute la semaine',
    intro: 'Avant de remplir l’agenda, nommez l’insecte. Une minute de comparaison évite de consacrer trois soirées à la mauvaise pièce.',
    items: [
      {
        nom: 'Celle du soir, dans la cuisine',
        texte: 'Elle se montre quand on prépare le dîner. Ses ailes sont **claires au départ, cuivrées à l’arrivée**, avec une coupure visible. Son nom savant importe moins que son menu : fruits secs, farines grossières, chocolat, lait en poudre. Chaque femelle laisse derrière elle de **100 à 300 œufs**, et c’est leur descendance qui mange.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : première moitié de l’aile pâle, seconde moitié cuivrée.' },
      },
      {
        nom: 'Celle du ménage, au fond du tiroir',
        texte: 'Le samedi, en déplaçant un plat, on trouve un papillon sec. Ses teintes restent lisibles. L’erreur serait de le jeter et de passer à autre chose. Regardez les paquets autour : des **fils blancs**, une poudre qui forme des boules, une chenille **blanc sale à rosée**. Un seul de ces signes et la semaine change de programme.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : elle date un passage, elle ne dit pas si le foyer est éteint.' },
      },
      {
        nom: 'Celle de l’armoire, que l’on dérange',
        texte: 'Un cintre bouge, un point doré se sauve. Longue de **moins d’un centimètre**, la mite des vêtements déteste être éclairée. Elle ne mange plus depuis qu’elle a des ailes. Ses larves s’en chargent, à partir d’une ponte de **quarante à cinquante œufs** glissés dans un lainage, un col de fourrure ou le bord d’un tapis.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un doré sans motif, et l’habitude de courir vers le coin le plus sombre.' },
      },
      {
        nom: 'Ce qu’elles laissent dans la laine',
        texte: 'Rien d’aligné, rien de rond : les pertes de laine suivent les coutures, le revers, l’intérieur du col. Cherchez aussi des **étuis soyeux** et des grains de la couleur du pull. Un tapis montre des plaques lisses en bordure. S’il n’y a que des dépouilles couvertes de poils, pensez à l’**anthrène**, dont la larve ne file pas de soie.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : les pertes de matière sont irrégulières, les crottes prennent la couleur des fibres.' },
      },
    ],
  },
  local: {
    titre: 'De lundi à dimanche : la semaine type d’un logement ovillois infesté par des mites',
    paras: [
      '**Lundi et mardi, voir et ouvrir.** Le premier soir sert à photographier et à repérer. Le lendemain, on ouvre : chaque farine, chaque boîte de céréales, la réserve du chien, le thé. Rien ne sert de tout jeter avant d’avoir compris. Le paquet qui contient de la soie désigne l’étagère, et l’étagère désigne le mur que les larves ont emprunté pour monter.',
      '**Mercredi, isoler.** Les denrées atteintes sortent dans un sac noué. Les lainages suspects vont dans des housses fermées, chacun la sienne. Un sachet de graines encore sain peut rejoindre le congélateur, où **quatre jours à −18 °C** le mettent hors de cause. Ce jour-là, la maison ne paraît pas plus propre, mais le foyer a cessé de s’étendre.',
      '**Jeudi et vendredi, traiter.** C’est la part du technicien, quel que soit le jour réel du rendez-vous. Il vérifie votre tri, étend la recherche aux pièces voisines, aspire les fentes, choisit entre chaleur, froid et produit. Une cuisine vidée la veille se traite mieux qu’une cuisine en désordre, et une penderie se visite étagère par étagère.',
      '**Samedi et dimanche, ranger puis surveiller.** Tout ce qui revient en place est propre ou enfermé. Un piège reste en poste. Vient alors la phase que l’agenda ne montre pas : des semaines pendant lesquelles un papillon retardataire peut encore sortir d’un cocon. Un cycle complet demande typiquement **50 jours** chez la mite alimentaire ; la vraie fin se juge à cette échelle.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Houilles (78800) : quatre rendez-vous, du premier message au contrôle',
    etapes: [
      { t: 'Le message', x: 'Une photo envoyée depuis votre téléphone, WhatsApp ou appel, avec le quartier et la pièce. L’espèce est identifiée, le prix annoncé : **dès 120 € TTC** pour une cuisine ou une penderie, devis gratuit pour un pavillon entier ou un commerce ([tarif d’un traitement des mites](/tarifs/mites)).' },
      { t: 'L’inspection', x: 'Le technicien refait le chemin de l’insecte à l’envers. Denrées, tablettes, plafonds côté cuisine ; cintres, tapis, sièges et dessus d’armoire côté chambre. Dans une maison, il ajoute le garage, l’appentis et les combles quand on peut y accéder.' },
      { t: 'Le passage', x: 'La source quitte la maison. L’**aspiration** précède toujours le reste. La **vapeur sèche** traite les supports robustes, le **froid** reçoit les textiles délicats, un **insecticide** en application ponctuelle complète le travail dans les fentes. Ni la nourriture, ni les habits, ni la literie ne sont touchés par le produit.' },
      { t: 'Le contrôle', x: 'Un **piège à phéromones** indique si des mâles circulent encore. Vous gardez nos consignes et, sur demande, une attestation. La garantie s’étend sur **une année**, un nouveau passage étant organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Houilles (78800) : cinq semaines types racontées',
    cas: [
      { t: 'La semaine du télétravailleur', x: 'Situation type : un bureau installé dans la chambre d’amis, un tapis de laine sous la chaise, des petits papillons dorés remarqués pendant une réunion. L’envers du tapis porte des étuis. Il serait aspiré puis traité à la vapeur sèche ou au froid, la penderie contrôlée le même jour, et la pièce rendue au travail ensuite.' },
      { t: 'La semaine de l’extension', x: 'Imaginons une cuisine neuve ouverte sur l’ancien salon. Un caisson couvre une niche du vieux mur. Les papillons reviennent, les placards sont pourtant impeccables. Le fond du caisson serait déposé, la niche aspirée et traitée, puis refermée au joint.' },
      { t: 'La semaine du potager', x: 'Supposons des haricots écossés, des épis suspendus et des graines gardées pour le printemps suivant, dans un appentis. La réserve entière est à portée de larve. Chaque lot serait examiné, les bons mis en bocal après un passage au froid, les épis filés sortis de la maison.' },
      { t: 'La semaine du manteau hérité', x: 'Dans ce scénario, un manteau à col de fourrure arrive d’une autre maison et rejoint les vôtres. Deux saisons plus tard, trois lainages sont percés. L’armoire serait vidée, chaque pièce affectée au lavage à chaud, au nettoyage à sec ou à la congélation, et le meuble traité avant leur retour.' },
      { t: 'La semaine de la copropriété', x: 'Cas de figure : une affichette dans le hall révèle trois cuisines touchées sur la même colonne. Les occupants trient le même soir, le syndic ouvre la gaine technique, les traitements se succèdent dans la foulée. Une date commune évite que les papillons d’un étage repeuplent l’autre.' },
    ],
  },
  quiPaie: {
    titre: 'À Houilles, qui prend en charge les mites : propriétaire de pavillon, locataire ou copropriété ?',
    paras: [
      'Dans une ville où plus de six ménages sur dix sont chez eux, la réponse est généralement courte : le propriétaire occupant commande et règle. Un locataire fait de même lorsque les mites sont liées à son garde-manger ou à sa garde-robe.',
      'La loi protège celui qui entre dans un logement déjà infesté. Le bailleur doit remettre des lieux exempts de nuisibles et de parasites (loi du 6 juillet 1989, article 6), et la décence d’un logement inclut ce point, comme l’indique service-public.fr. Prenez des photos le premier jour, joignez-les à un courrier, demandez une réponse écrite. Un silence de plusieurs semaines brouille les responsabilités, car il devient difficile de dire si l’insecte était là avant vos cartons.',
      'Côté copropriété, le **syndic** s’occupe de ce qui est commun, une gaine, un local, une toiture. La dépense de désinsectisation correspondante est récupérable dans les charges locatives. L’attestation établie après notre passage permet à chacun de savoir ce qui a été trouvé et où ([qui règle la note en cas de nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien de temps faut-il pour reprendre la main sur des mites à Houilles ?', a: 'Le tri s’étale sur quelques soirées, le traitement se fait ensuite sur rendez-vous. La surveillance dure plus longtemps, car des cocons déjà formés s’ouvriront encore, même dans une cuisine bien préparée. Jugez le résultat sur un cycle entier, pas sur le lendemain.' },
    { q: 'À partir de quel prix traitez-vous des mites à Houilles ?', a: 'À partir de **120 € TTC** pour une cuisine ou une penderie, quel que soit le jour. Un pavillon entier, une copropriété ou une boutique passent par un devis sans engagement. Tout est expliqué dans nos [tarifs mites](/tarifs/mites).' },
    { q: 'Je télétravaille : dois-je libérer la pièce pendant l’intervention ?', a: 'Seulement la pièce traitée, le temps du passage. Si un produit est appliqué dans des fentes, le technicien vous donne l’heure à laquelle elle peut resservir. Prévoyez un autre coin pour vos appels ce jour-là.' },
    { q: 'Ma maison a été agrandie : où chercher les cocons ?', a: 'À la jonction de l’ancien et du neuf. Un caisson, un faux plafond, un placard adossé au premier mur ménagent des vides. Éclairez-les par le côté et photographiez ce que vous voyez, même si l’image vous semble banale.' },
    { q: 'Le marché couvert est-il une source de mites ?', a: 'Rien ne permet de l’affirmer. Une denrée sèche peut être infestée d’où qu’elle vienne, en vrac comme emballée. Ce qui dépend de vous est simple : regarder, transvaser dans un bocal, noter la date.' },
    { q: 'Ma cave du Tonkin a pris l’eau, j’ai tout remonté : que vérifier ?', a: 'Les textiles de laine, les tapis et les coussins de plumes en priorité. Posez-les séparés, cherchez de la soie sur l’envers, puis rangez ce qui est sain dans des housses. Les cartons humides sont à remplacer par des bacs.' },
    { q: 'Faut-il prévenir les voisins dans une rue de maisons mitoyennes ?', a: 'Quand la source est chez vous, ce n’est pas indispensable. Si vos denrées sont saines et que les papillons persistent, une question par-dessus la clôture est utile, surtout si un grenier ou un appentis est contigu.' },
    { q: 'Mes légumes secs du jardin risquent-ils des mites ?', a: 'Oui, les légumineuses font partie des aliments possibles. Conservez-les en bocal étanche, par petites quantités. Un sachet dont vous doutez passe quatre jours à −18 °C avant d’être rangé.' },
    { q: 'Traitez-vous un appartement des Genêts sans toucher aux parties communes ?', a: 'Oui, votre logement suffit si le foyer s’y trouve. Une gaine ou un local commun nécessite l’accord du syndic. Nous vous remettons de quoi appuyer votre demande : constat, photos, pièces concernées.' },
    { q: 'Quel jour choisir pour un traitement anti-mites ?', a: 'Celui où vous pouvez être présent et où la cuisine n’a pas servi juste avant. Les soirs, samedis et dimanches sont possibles sans majoration. Évitez la veille d’un grand repas : les placards devront rester vides un moment.' },
    { q: 'Les larves tombent-elles dans la nourriture ?', a: 'Elles se trouvent surtout dedans, puisqu’elles y grandissent. Une fois à maturité, elles partent vers le plafond. Couvrez vos plats, retirez la denrée atteinte et ne consommez pas ce qui contient de la soie ou des crottes.' },
    { q: 'Des mites peuvent-elles venir d’une boîte de chocolats ?', a: 'Oui, le chocolat fait partie de leur régime, comme les fruits secs qui l’accompagnent. Une boîte reçue en cadeau et laissée ouverte sur un buffet mérite un coup d’œil avant d’être rangée avec le reste.' },
    { q: 'Le congélateur familial convient-il pour un pull ?', a: 'S’il descend réellement à −18 °C, oui. Laissez le pull **deux semaines au minimum** dans un sac étanche, puis attendez avant d’ouvrir. Vérifiez la température avec un thermomètre plutôt qu’avec le bouton de réglage.' },
    { q: 'Mon canapé en cuir peut-il être mangé ?', a: 'Le cuir figure parmi les matières que la larve consomme, au même titre que le feutre. Regardez les coutures, le dessous des coussins et la doublure. Les garnitures de plume ou de laine méritent la même attention.' },
    { q: 'Une mite peut-elle me piquer pendant la nuit ?', a: 'Non. Ni la mite de cuisine ni celle des vêtements ne pique. Des traces au réveil orientent plutôt vers les [punaises de lit à Houilles](/punaises-de-lit/houilles), que l’on cherche dans les coutures du matelas.' },
    { q: 'Un bloc de cèdre dans chaque tiroir protège-t-il ma garde-robe ?', a: 'Pas vraiment. D’après l’université du Kentucky, le cèdre est rarement efficace. Un vêtement lavé et une housse qui ferme bien ont plus d’effet. Si des larves sont présentes, seul un traitement du foyer y met fin.' },
    { q: 'Puis-je réutiliser des boules antimites retrouvées chez mes grands-parents ?', a: 'Abstenez-vous. Les anciennes boules peuvent contenir du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Laissez-les fermées et montrez-les au technicien.' },
    { q: 'Pourquoi me demander où passent les tapis ?', a: 'Parce qu’un tapis réunit ce que la larve apprécie : la laine, l’ombre sous un meuble, le calme. Un angle caché peut nourrir l’armoire voisine pendant des mois. Le contrôler prend quelques minutes, l’oublier relance tout.' },
    { q: 'Desservez-vous Bezons et Sartrouville ?', a: 'Oui, les deux touchent Houilles et ont leur page : [mites à Bezons](/mites/bezons) et [mites à Sartrouville](/mites/sartrouville). Ailleurs en Île-de-France, la marche à suivre figure sur notre page [mites alimentaires et mites des vêtements](/services/mites).' },
    { q: 'Comment réserver un passage à Houilles cette semaine ?', a: 'Appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp. Donnez vos disponibilités, l’étage ou le type de maison, et la date du premier papillon. Un **exterminateur** vous propose un créneau et un prix gratuitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Houilles', 'sept quartiers, centre ancien, tissu pavillonnaire, immeubles Pharaon et Genêts, gare, télétravail, remontées de nappe'),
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
      titre: 'Se débarrasser des mites à Houilles (78800) : un point par jour, l’essentiel en 7 jours',
      points: [
        '**Lundi** : regarder les ailes, bicolores en cuisine, dorées dans l’armoire.',
        '**Mardi** : ouvrir les denrées, retourner les tapis, chercher la soie.',
        '**Mercredi** : isoler ce qui est atteint, sans l’éparpiller.',
        '**Jeudi** : faire venir un technicien, dès 120 € TTC pour une pièce ([prix](/tarifs/mites)).',
        '**Vendredi** : suivre les consignes après le traitement, placards vides le temps indiqué.',
        '**Samedi** : ranger en bocaux et en housses, après lavage.',
        '**Dimanche** : relever le piège ; en cas d’urgence, nous répondons aussi ce jour-là.',
      ],
    },
    barometre: 'Les durées de cycle, les tailles et les températures sont tirées de sources publiques référencées en fin de page. Pour occuper un trajet en RER : [mite alimentaire ou mite des vêtements, comment choisir](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [l’origine des mites de cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Lundi est passé et l’insecte n’a toujours pas de nom ? L’outil [identifier un nuisible](/identifier-nuisible) compare les suspects un par un ; votre photo sur WhatsApp fera le reste.',
    methodes: {
      titre: 'À chaque étape son outil : les techniques d’élimination des mites que nous utilisons à Houilles',
      intro: 'L’agenda dit quand, la matière dit comment. Un carrelage, un tapis noué et un manteau ne passent pas entre les mêmes mains.',
      items: [
        { t: 'D’abord, l’aspiration', x: 'Elle ouvre la journée. Trous de tablettes, rails de portes, plinthes, lisières de tapis : on retire ce qui vit et ce qui le nourrit. Le contenu de la cuve sort du logement dans un sac clos.' },
        { t: 'Ensuite, la vapeur sèche', x: 'Sur un meuble solide, un joint, un fauteuil qui la supporte, la chaleur pénètre là où la main n’accède pas. Pas de produit, pas d’effet prolongé non plus : chaque zone doit être passée sans interruption.' },
        { t: 'En parallèle, le froid', x: 'Pendant que la pièce est traitée, les étoffes fragiles attendent sous −18 °C. Deux semaines au moins, sac étanche, retour progressif. C’est la seule étape qui dépasse largement notre semaine.' },
        { t: 'Si nécessaire, l’insecticide', x: 'Un traitement de fente, décidé après inspection et confié à un technicien Certibiocide. Il ne concerne ni les étagères où l’on pose des aliments sans emballage, ni les tissus.' },
        { t: 'Pour finir, le piège', x: 'On l’accroche, on note la date, on compte. Des mâles y restent collés, rien de plus. S’il demeure vide semaine après semaine, votre calendrier peut reprendre son cours ordinaire.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi inscrire notre société de désinsectisation à votre agenda à Houilles',
      items: [
        { t: 'Sept jours ouverts', x: 'Lundi matin ou dimanche soir, même tarif et même équipe.' },
        { t: 'Un prix posé avant la date', x: 'Une pièce dès 120 € TTC : la somme est connue quand vous réservez.' },
        { t: 'Une lecture de la maison', x: 'Extension, appentis, combles : les recoins d’un pavillon n’échappent pas à la visite.' },
        { t: 'Des textiles respectés', x: 'Aucun produit sur vos habits, et un avis franc sur ce qui mérite d’être sauvé.' },
        { t: 'De la tenue dans la rue', x: 'Vous pouvez demander un véhicule sans inscription, utile dans une rue de voisins.' },
        { t: 'Un après prévu d’avance', x: 'Consignes, attestation sur demande, garantie d’un an : la suite est écrite.' },
      ],
    },
    attente: {
      titre: 'Mites à Houilles : ce que vous pouvez avancer avant notre rendez-vous',
      faire: [
        '**Classer** vos photos par pièce et par date.',
        '**Vider** une étagère à la fois, en gardant à part ce qui est touché.',
        '**Refermer** les boîtes saines avec un couvercle qui tient.',
        '**Accrocher** les vêtements propres dans une autre pièce, sous housse.',
        '**Libérer** l’accès au garage, à l’appentis et à la trappe des combles.',
      ],
      eviter: [
        '**Commencer** par le week-end de grand ménage, sans avoir cherché la source.',
        '**Répandre** un produit au hasard entre deux réunions.',
        '**Remettre** au lit un plaid dont vous doutez.',
        '**Entasser** les tapis suspects contre la penderie.',
        '**Attendre** que les papillons s’épuisent d’eux-mêmes.',
      ],
      note: 'Vos lainages se percent sans qu’un seul papillon se montre ? L’[anthrène](/blog/anthrenes-origine-traitement) laisse des traces comparables, et notre article explique comment les départager.',
    },
    tarifsIntro: 'À Houilles, une petite cuisine et une maison à trois niveaux ne remplissent pas la même case de l’agenda. Le prix du traitement dépend des pièces touchées et des textiles à préserver ; il vous est communiqué avant toute réservation.',
    garantie: {
      titre: 'Et les semaines suivantes ? La garantie contre les mites après un traitement à Houilles',
      paras: [
        'Semaine un, semaine deux : un papillon peut encore traverser la cuisine. Il était en cocon le jour du passage. Reportez-le dans votre agenda. Trois lignes espacées, puis plus rien, voilà le déroulement attendu.',
        'Si les lignes se rapprochent, ou si une larve apparaît dans une denrée neuve, contactez-nous. La garantie vaut **un an, jour pour jour** : la recherche est rouverte et un passage supplémentaire est programmé si besoin. Nos consignes de rangement facilitent la surveillance, elles ne sont pas une clause.',
      ],
    },
    pros: {
      titre: 'Commerçants, restaurateurs, bureaux : caler un traitement des mites dans la semaine d’un professionnel ovillois',
      intro: 'Autour du marché couvert, de la rue commerçante et de la gare, une fermeture improvisée coûte cher. Nous plaçons l’intervention sur votre jour de repos, avec un devis gratuit ; voir la page [services aux professionnels](/professionnels).',
      items: [
        { t: 'Métiers de bouche', x: 'Réserve de farine, fruits secs, chocolat de laboratoire : contrôle des lots, nettoyage des fentes, traitement hors production. L’exigence de maîtrise des nuisibles vient du règlement (CE) n° 852/2004.' },
        { t: 'Supérettes et primeurs', x: 'Les rayons secs et les cartons de fond de réserve sont inspectés avant une livraison plutôt qu’après. Les produits douteux sont isolés sans attendre.' },
        { t: 'Pressings, retouches, dépôts-vente', x: 'Des vêtements de provenances diverses se côtoient. Une zone d’attente fermée, un contrôle à la réception et un traitement du portant limitent les échanges de larves.' },
        { t: 'Bureaux et espaces partagés', x: 'Une cuisine d’étage, un tapis de salle de réunion : deux foyers modestes, faciles à négliger. Nous passons le soir et l’équipe retrouve ses locaux le lendemain, selon les consignes données.' },
      ],
    },
    prevention: {
      titre: 'L’agenda d’après : cinq rendez-vous réguliers pour garder les mites hors d’une maison de Houilles',
      items: [
        { t: 'Au retour des courses', x: 'On ouvre, on regarde, on verse en bocal. Deux minutes, avant même de ranger le frais.' },
        { t: 'Une fois par saison', x: 'Les tapis se retournent, les meubles avancent d’un pas, l’aspirateur passe derrière.' },
        { t: 'Au changement de garde-robe', x: 'Un lainage se lave avant de disparaître pour six mois, puis rejoint une housse étanche.' },
        { t: 'Après une fête', x: 'Boîtes de chocolats, noix, décorations en épis : on finit, on jette ou on enferme.' },
        { t: 'Une fois par an', x: 'Visite des combles, retrait d’un nid quitté par ses oiseaux, contrôle des cartons de l’appentis.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Houilles (78800) : quand la semaine ne peut pas attendre',
      paras: [
        'Un anniversaire à la maison et des larves dans les gâteaux, un laboratoire à livrer, un tailleur de laine attaqué avant un entretien : certaines **urgences** bousculent l’agenda. Nous intervenons sept jours sur sept, en soirée aussi, sans rien ajouter au tarif.',
        'Le **07 68 07 72 19** et WhatsApp sont les deux chemins les plus courts. Votre **exterminateur de mites** trie avec vous ce qui presse et ce qui peut patienter, puis bloque une date de traitement à Houilles.',
      ],
    },
    mairieNote: 'La **mairie** de Houilles ne programme pas de traitement chez les particuliers. Selon votre situation, tournez-vous vers votre **syndic**, votre **propriétaire** ou une entreprise. Le service d’hygiène se saisit en revanche des locaux insalubres qui nuisent au voisinage.',
  },
}

export default fiche
