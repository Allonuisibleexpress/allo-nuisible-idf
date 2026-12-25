// Mites à Villejuif (25/12/2026). Angle : le temps (cycle des mites, calendrier de traitement, horaires décalés).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villejuif.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94076', 'Villejuif')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une mite que l’on aperçoit ce soir a commencé sa vie il y a des semaines, parfois des mois. À Villejuif, nous raisonnons donc en calendrier : depuis quand sont-elles là, à quel stade, et combien de temps faut-il surveiller ? Mites alimentaires ou mites des vêtements, le bon traitement est celui qui casse le cycle.',
  societe: {
    titre: 'Mites à Villejuif (94800) : notre société de désinsectisation prend le cycle à rebours',
    paras: [
      'Œuf, larve, cocon, papillon : quatre âges, et un seul se remarque. C’est tout le malentendu des mites. On croit agir au début, quand le premier papillon passe devant la lampe, alors qu’une génération complète vient de s’achever. Notre **société de désinsectisation** raisonne dans l’autre sens : à partir de ce que vous voyez, elle estime l’âge de l’infestation, puis choisit un traitement qui atteint aussi ce que vous ne voyez pas.',
      'Le rythme dépend de l’espèce. La **mite alimentaire** est une pressée : dans une cuisine chaude, **25 jours** peuvent lui suffire. La **mite des vêtements** est une patiente, capable d’étaler son développement d’**un mois à deux ans** au fond d’une armoire. On ne surveille donc pas l’une comme l’autre, et l’on ne crie pas victoire à la même date.',
      'Villejuif compte **60 183 habitants** sur **5,28 km²**, des hôpitaux, des gardes de nuit et des réveils à toute heure. Nos techniciens **Certibiocide**, basés à **Saint-Maurice**, s’adaptent à ces emplois du temps : tôt, tard, samedi ou dimanche, au même prix. Une bête velue au lieu d’un papillon ? Consultez [anthrènes à Villejuif](/anthrenes/villejuif). Des démangeaisons ? Ce ne sont pas des mites, voyez plutôt [puces à Villejuif](/puces/villejuif).',
    ],
  },
  chiffres: [
    { valeur: '11 399 hab./km²', texte: 'la densité villejuifoise : une population de mites laissée tranquille a vite fait de trouver la cuisine d’à côté.', source: GEO },
    { valeur: '81,2 %', texte: 'des logements de la ville sont des appartements, contre 15,6 % de maisons : deux terrains, deux calendriers de recherche.', source: wiki('Villejuif', 'habitat et logement, 2022') },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion chez la mite alimentaire : un placard peut sembler sain le lundi et grouiller à la fin du mois.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'de congélation, entre −18 et −20 °C, sont le minimum recommandé pour débarrasser un textile de ses insectes.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Haut-Villejuif, Bas-Villejuif : à chaque adresse son rythme d’infestation',
    intro: 'Une mite se développe plus ou moins vite selon la chaleur, la nourriture et la tranquillité qu’on lui laisse. Ces trois conditions varient d’un bout à l’autre de la commune, et notre façon de chercher aussi.',
    zones: [
      {
        nom: 'Lozaits, Robert-Lebon, Alexandre-Dumas : le cycle court',
        texte: 'Dans un appartement de grand ensemble bien chauffé, l’hiver n’existe pas pour la **mite alimentaire**. Il lui faut environ **20 °C** pour donner des papillons, et elle les a. Les générations s’enchaînent alors de Noël à Pâques, pendant que les fenêtres restent fermées. À **Robert-Lebon** comme aux **Lozaits**, une alerte en janvier est donc à prendre aussi au sérieux qu’en juillet, et l’étage mérite d’être interrogé.',
        photo: photoVille('villejuif', 'coulee-verte-robert-lebon.jpg', 'Les immeubles de la cité Robert-Lebon et la coulée verte à leur pied', 'La **cité Robert-Lebon** : dans un appartement chauffé, les mites alimentaires se succèdent aussi en plein hiver.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_coulee_verte_a_Robert-Lebon.jpg'),
      },
      {
        nom: 'Les jardins familiaux des Hautes-Bruyères : le cycle des récoltes',
        texte: 'Le parc, point le plus haut du Val-de-Marne, compte **85 parcelles**. En fin d’été, on en rapporte des haricots à écosser, des graines à ressemer, des herbes et des fleurs à sécher. Rangées dans une boîte à chaussures jusqu’au printemps, ces petites réserves offrent plusieurs mois de table ouverte. La date à retenir n’est pas celle des semis, mais celle du **tri**, avant l’hiver.',
        photo: photoVille('villejuif', 'parc-hautes-bruyeres.jpg', 'Pelouses et arbres du parc départemental des Hautes-Bruyères', 'Le **parc des Hautes-Bruyères** et ses jardins familiaux : graines et légumes secs se trient avant l’hiver, sinon les mites s’en chargent.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_parc_des_Hautes-Bruyeres.jpg'),
      },
      {
        nom: 'Monsivry et les hôpitaux : le cycle oublié',
        texte: 'Autour de **Paul-Brousse** et de **Paul-Guiraud**, des soignants peuvent dormir le jour et ne presque pas cuisiner en semaine de garde. Un paquet entamé attend, le manteau de laine reste dans le noir. Rien de négligent là-dedans : c’est simplement du **temps sans surveillance**, ce que recherche une mite. Nous proposons des rendez-vous calés sur les plannings, et un contrôle qui tient en une visite.',
        photo: photoVille('villejuif', 'hopital-paul-brousse.jpg', 'Entrée principale de l’hôpital Paul-Brousse à Villejuif', 'L’**hôpital Paul-Brousse** : quand on travaille en horaires décalés, les mites profitent des placards que personne n’ouvre.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Hopital_Paul-Brousse_Villejuif.jpg'),
      },
      {
        nom: 'La RD7 et Louis-Aragon : le cycle des livraisons',
        texte: 'Le long de l’ancienne nationale 7, entre le métro et le tramway, commerces de bouche et restaurants reçoivent de la marchandise toute la semaine. Un lot infesté peut entrer un matin et repartir en sachets le soir. Le remède est une question de **rotation** : le sac arrivé le premier sort le premier. Quand la règle a sauté, nous intervenons hors des heures d’ouverture, rayonnage après rayonnage.',
        photo: photoVille('villejuif', 'rd7-louis-aragon.jpg', 'La RD7 et les voies du tramway près de la station Louis-Aragon', 'La **RD7 à Louis-Aragon** : dans une réserve de commerce, un sac oublié derrière les autres devient un foyer de mites.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_RD7_Aragon.jpg'),
      },
      {
        nom: 'Le Bas-Villejuif et ses pavillons : le cycle long',
        texte: 'Sur les coteaux, les maisons ont parfois une cave, un sous-sol, une chambre d’enfant devenue débarras. La **mite des vêtements** y prend ses aises, car rien ne la dérange. Un feutre de grand-père, un édredon, un nid vide dans la toiture suffisent à la nourrir pendant des saisons entières. Ici, l’infestation que nous datons est en règle générale plus ancienne que ne le pense la famille.',
        photo: photoVille('villejuif', 'sentier-du-trou-fary.jpg', 'Un mur blanc et des jardins de part et d’autre du sentier du Trou-Fary', 'Le **sentier du Trou-Fary** : dans une maison, la pièce où l’on n’entre plus est la première à inspecter contre les mites.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_-_Sentier_du_Trou-Fary_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À quel stade en sont vos mites ? Quatre images pour dater l’infestation à Villejuif',
    intro: 'L’adulte, le cadavre, la fugitive, le dégât : chacune de ces quatre scènes raconte un moment différent. Repérez la vôtre, puis lisez ce qu’elle dit du temps écoulé.',
    items: [
      {
        nom: 'Un papillon bicolore est posé au mur',
        texte: 'C’est une **pyrale des fruits secs** fraîchement sortie du cocon. L’avant de l’aile est **gris clair**, l’arrière tire sur le **cuivre**. Elle va chercher un partenaire, puis pondre **100 à 300 œufs**. Le foyer a au moins quelques semaines. Si vous n’en voyez qu’une, la génération suivante est peut-être déjà dans le riz : c’est le moment d’agir.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale adulte** : elle ne mange rien, mais elle prépare la génération suivante de mites alimentaires.' },
      },
      {
        nom: 'Des mites mortes s’accumulent',
        texte: 'Un corps sec sur l’appui de fenêtre, deux dans le lustre : plusieurs générations ont pu se succéder. L’université du Kentucky le résume ainsi, **le nombre d’insectes renseigne sur l’ancienneté**. Ne balayez pas tout de suite. Comptez, photographiez, regardez si des chenilles de couleur **ivoire ou rosée** circulent encore plus haut.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : plusieurs corps au même endroit trahissent un foyer installé depuis longtemps.' },
      },
      {
        nom: 'Un petit papillon doré fuit la lampe',
        texte: 'La **mite des vêtements** adulte a cessé de manger pour toujours. Ses **7 à 10 mm** de reflets jaunes ne servent plus qu’à la reproduction, dans l’ombre. Chez elle, le calendrier est élastique : ce papillon peut être né d’un œuf pondu **l’avant-dernier hiver**. Il ne renseigne donc pas sur la date, mais il confirme qu’un lainage nourrit des larves non loin.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : la croiser une seule fois justifie d’inspecter tous les lainages au repos.' },
      },
      {
        nom: 'Le pull est troué, sans insecte visible',
        texte: 'Le dégât arrive en dernier. Pour percer une maille, une larve de couleur crème, longue de **1,3 cm au plus**, a mangé pendant des semaines à l’abri d’un **tube de soie**. Vérifiez les crottes : elles prennent la couleur de la laine et se cherchent à la loupe, dans la trame. Des dépouilles poilues à la place ? Le coupable est un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de larves** dans la laine : quand le trou apparaît, le repas dure déjà depuis un moment.' },
      },
    ],
  },
  local: {
    titre: 'Une année avec les mites à Villejuif : les moments où tout se joue',
    paras: [
      '**L’hiver** est la saison des surprises en cuisine. Le chauffage tourne, on pâtisse, on ressort les amandes et le cacao des fêtes précédentes. Dans un logement tenu à plus de 20 °C, la mite alimentaire n’a aucune raison de s’arrêter. Les premiers papillons se montrent le soir, près des lumières, et l’on se demande d’où ils viennent. Réponse la plus simple : d’un paquet acheté à l’automne et jamais fini.',
      '**Le printemps** est le moment décisif pour la laine. On range les manteaux, on ferme la penderie jusqu’en octobre. Si le vêtement est remisé avec un peu de **transpiration** au col, il attire les larves et leur offre six mois de paix. Le lavage à chaud, le pressing et le sèche-linge ne sont pas des détails ménagers, ce sont les gestes qui interrompent un cycle avant qu’il ne commence.',
      '**L’été**, les logements se vident. Une cuisine fermée plusieurs semaines par forte chaleur accélère tout : à la bonne température, l’œuf du départ peut devenir le papillon du retour. Avant les vacances, les farines et céréales ouvertes se finissent ou s’enferment dans des bocaux. C’est aussi la période où des étudiants quittent leur location, en laissant parfois derrière eux un fond de placard.',
      '**L’automne** fait le bilan. Les pulls ressortent, les trous aussi. À ce moment, la tentation est de jeter la pièce abîmée et de passer à autre chose. Mieux vaut s’arrêter une heure : quel vêtement était à côté, quel tapis se trouve en dessous, qu’y a-t-il au-dessus de l’armoire ? Une infestation traitée en octobre laisse un hiver tranquille, une infestation ignorée prépare le printemps suivant.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Villejuif (94800) : le calendrier de l’intervention',
    etapes: [
      { t: 'Avant : dater et chiffrer', x: 'Première apparition, pièce, saison, photo de l’insecte. Ces éléments nous permettent d’identifier la mite et de fixer le prix, **dès 120 € TTC la pièce**. Au-delà d’une pièce ou pour un établissement, nous rédigeons un devis gratuit ([tarifs du traitement](/tarifs/mites)).' },
      { t: 'Le jour du passage : trouver', x: 'Le technicien remonte le temps, du papillon au cocon, du cocon à la nourriture. Il inspecte les angles hauts, les charnières, les paquets du fond, puis l’envers des tapis et les vêtements au repos. Le point de départ est photographié.' },
      { t: 'Dans la foulée : interrompre le cycle', x: 'Chaque stade a son arme. L’**aspirateur** retire cocons et larves, la **vapeur sèche** vient à bout des œufs collés au support, le **froid** s’occupe des étoffes sensibles, l’**insecticide** atteint les larves au fond des fissures. Aucune denrée, aucun habit, aucun matelas n’est traité au produit.' },
      { t: 'Les semaines suivantes : compter', x: 'Un **piège à phéromones** daté permet de suivre les mâles. La courbe doit baisser, puis s’éteindre. Nous lisons vos photos à distance et, si besoin, un nouveau passage est organisé pendant l’année de garantie.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villejuif (94800) : cinq situations types, cinq calendriers',
    cas: [
      { t: 'Retour de vacances, cuisine habitée', x: 'Partis trois semaines en août, revenus avec une dizaine de papillons au plafond. Dans ce cas type, un sachet de semoule entamé a suffi. On le trouve, on traite les étagères et les angles, et un piège vérifie qu’aucun retardataire ne relance l’histoire.' },
      { t: 'Le vestiaire d’hiver d’une infirmière', x: 'Imaginons un caban et deux gilets rangés en avril, ressortis en novembre, mités au col. Les textiles vont au pressing ou au lavage à chaud, la penderie est aspirée et traitée à vide, le tapis de la chambre est contrôlé sur ses bords.' },
      { t: 'Les haricots du jardin', x: 'Mis à sécher après une récolte aux Hautes-Bruyères, oubliés dans un carton sur le réfrigérateur. En mars, des fils et des chenilles. Le carton est évacué, la cuisine traitée, et la semence suivante passe quatre jours à −18 °C avant d’être stockée.' },
      { t: 'La chambre d’un parent, restée fermée', x: 'Une pièce du Bas-Villejuif où l’on n’entre plus depuis des années, avec fourrures, chapeaux et tapis. Nous avançons par étapes : tri avec la famille, sauvetage de ce qui a de la valeur, traitement de la pièce, puis surveillance prolongée.' },
      { t: 'L’office d’un service de restauration', x: 'Un contrôle approche et des mites volent près des sacs. Nous passons en soirée, traitons les rayonnages vidés, posons des pièges numérotés et fournissons une attestation que l’équipe classe avec ses relevés.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Villejuif : la date de l’infestation décide de qui paie',
    paras: [
      'En matière de mites, la question « depuis quand ? » vaut aussi pour la facture. Si les insectes sont arrivés **pendant votre occupation**, par vos achats ou votre garde-robe, le traitement est pour vous. Les bailleurs, privés ou sociaux, n’ont pas à gérer le contenu de vos étagères.',
      'S’ils étaient là **avant votre entrée**, la logique s’inverse. Le propriétaire doit délivrer un logement sans espèces nuisibles, selon l’article 6 de la loi du 6 juillet 1989, et la fiche service-public.fr sur la décence confirme cette exigence. Un cycle de mite pouvant durer des mois, des cocons secs trouvés la première semaine sont un argument solide : datez vos photos, écrivez vite.',
      'S’ils viennent d’un **espace collectif**, vide-ordures, combles ou local fermé, le gestionnaire de l’immeuble prend le relais, et la désinsectisation peut être imputée aux charges. Notre rapport mentionne l’ancienneté estimée, élément utile à la discussion. Pour les autres situations : [qui paie les nuisibles dans une location ou une copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je travaille de nuit à l’hôpital : à quelle heure pouvez-vous venir à Villejuif ?', a: 'À celle qui respecte votre sommeil. Nous passons en matinée, en fin de journée, le samedi comme le dimanche, sans supplément. Indiquez vos jours de repos en envoyant la photo, nous proposons un créneau en conséquence.' },
    { q: 'Comment estimer depuis combien de temps j’ai des mites ?', a: 'Plusieurs indices se recoupent : nombre de papillons, présence de cocons vides au plafond, corps secs dans les luminaires, taille des trous. Un insecte isolé peut n’avoir que quelques semaines d’histoire. Des dizaines, non. Le technicien vous donne une estimation, pas une date exacte.' },
    { q: 'Combien de temps dure le cycle d’une mite alimentaire ?', a: 'De 30 à 300 jours, avec une valeur courante de 50, et jusqu’à 25 jours seulement en conditions idéales. La chaleur et la qualité de la nourriture font la différence. Une cuisine de Villejuif chauffée en continu se situe plutôt du côté rapide.' },
    { q: 'Pourquoi y a-t-il des mites dans ma cuisine en plein mois de janvier ?', a: 'Parce que le thermomètre qui compte est celui de votre intérieur. Au-dessus d’une vingtaine de degrés, les cocons donnent des papillons quelle que soit la saison. Le froid de la rue n’y change rien, tant que le paquet infesté est au chaud.' },
    { q: 'Que coûte le traitement d’une cuisine ou d’une penderie à Villejuif ?', a: 'Le tarif débute à **120 € TTC**. Il est confirmé après examen de vos photos. Au-delà, pour un logement entier ou une activité professionnelle, le devis est gratuit et personnalisé. La page [tarifs mites](/tarifs/mites) récapitule les cas.' },
    { q: 'J’ai une parcelle aux Hautes-Bruyères : mes graines de semence risquent-elles d’être mangées ?', a: 'Oui si elles restent en sachet papier à température ambiante. Un bocal fermé les protège des mites extérieures. En cas de doute sur un petit lot, le Kentucky recommande quatre jours à −18 °C pour les insectes ; la reprise à la germination dépend, elle, de l’espèce semée.' },
    { q: 'Quand puis-je remettre mes provisions en place après le traitement ?', a: 'Après vapeur, dès que les étagères sont sèches. Après un insecticide appliqué dans les fentes, au terme du délai donné par le technicien, sur des surfaces de rangement nettoyées. Profitez-en pour ne remettre que des aliments en contenants fermés.' },
    { q: 'Des mites peuvent-elles survivre dans un appartement inoccupé ?', a: 'Oui, tant qu’il y reste de quoi manger. Un fond de céréales, un tapis de laine, un coussin de plumes les font tenir longtemps, surtout la mite des vêtements. Avant une remise en location, une visite des placards évite un litige avec le futur occupant.' },
    { q: 'Le logement social où j’habite, aux Lozaits, doit-il être traité en entier ?', a: 'Pas forcément. Pour un foyer limité à une cuisine, on traite cette cuisine. Si plusieurs étages signalent des papillons, le bailleur a intérêt à organiser une visite groupée. Commencez par lui écrire et par demander à vos voisins ce qu’ils ont vu.' },
    { q: 'Quand faut-il laver les pulls pour éviter les trous ?', a: 'Au moment de les ranger, pas quand on les ressort. Une laine propre et sèche, enfermée dans une housse étanche, passe la belle saison sans histoires. Un pull porté chaque semaine court peu de risques, celui qui attend au fond bien davantage.' },
    { q: 'Mon écharpe a passé une nuit au congélateur, est-ce suffisant ?', a: 'Non. Les recommandations pour les collections textiles parlent de **deux semaines au moins**, entre −18 et −20 °C, sous emballage étanche. En une nuit, des œufs peuvent survivre au cœur du tissu. Remettez-la, cette fois pour la durée complète.' },
    { q: 'La mite que j’ai tuée suffisait-elle à elle seule à infester la maison ?', a: 'Une femelle, oui, si elle avait déjà pondu. Une mite alimentaire laisse de 100 à 300 œufs, une mite des vêtements de 40 à 50. La question utile est donc : où s’était-elle posée avant ? Inspectez ce coin en premier.' },
    { q: 'Les mites mordent-elles ou transmettent-elles des maladies ?', a: 'Aucune des deux espèces ne pique, et aucune maladie ne leur est attribuée. Des allergies ont été signalées avec la mite des vêtements. Une nourriture souillée par leurs fils ne se consomme pas. Pour un symptôme, votre médecin reste la bonne adresse.' },
    { q: 'Peut-on se débarrasser des mites sans aucun insecticide ?', a: 'Dans un cas simple, oui : foyer retiré, aspiration, vapeur, lavage à chaud ou froid pour les textiles. Il faut alors être strict sur la surveillance. Quand des larves se sont éparpillées dans les fissures, un traitement localisé vient compléter le reste.' },
    { q: 'À quoi sert un piège daté ?', a: 'À lire l’évolution. On note la date de pose, on compte les mâles collés à intervalles réguliers. Deux relevés comparés parlent mieux qu’une impression. La plaque ne traite pas le foyer, puisqu’elle ne prend ni femelles ni chenilles.' },
    { q: 'Que penser des vieilles boules antimites laissées par le précédent occupant ?', a: 'Ne les gardez pas dans la penderie. Les anciennes formules au paradichlorobenzène ne sont plus admises comme biocide dans l’Union européenne depuis 2008. Elles sentent fort et n’indiquent en rien que le problème a été résolu.' },
    { q: 'Comment expliquer que seul un gilet soit troué parmi vingt vêtements ?', a: 'Les larves choisissent : une matière animale, une zone marquée par la transpiration, un endroit calme. Le gilet du milieu, jamais décroché, coche tout. Les autres ne sont pas hors de cause pour la suite, il faut donc contrôler toute la tringle.' },
    { q: 'Les hôpitaux et résidences de Villejuif peuvent-ils faire appel à vous ?', a: 'Oui, sur devis. Lingerie, cuisine, chambres, salons : nous établissons un planning avec le responsable et remettons un compte rendu daté. Les modalités pour les établissements sont décrites sur la page [professionnels](/professionnels).' },
    { q: 'Quelles villes autour de Villejuif desservez-vous contre les mites ?', a: 'Toutes ses voisines : [Le Kremlin-Bicêtre](/mites/le-kremlin-bicetre), [Ivry-sur-Seine](/mites/ivry-sur-seine), [Vitry-sur-Seine](/mites/vitry-sur-seine), [L’Haÿ-les-Roses](/mites/l-hay-les-roses), [Cachan](/mites/cachan) et [Arcueil](/mites/arcueil). Pour le reste de la région, partez de la page [service mites](/services/mites).' },
    { q: 'Est-il trop tôt pour vous appeler si je n’ai vu qu’un papillon ?', a: 'Non, c’est le meilleur moment, car il y a encore peu à traiter. Prenez-le en photo, regardez les paquets les plus anciens et écrivez-nous sur WhatsApp ou au **07 68 07 72 19**. Si ce n’est pas une mite, nous vous le dirons.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Villejuif', 'Haut et Bas-Villejuif, Hautes-Bruyères, Monsivry, transports'),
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
      titre: 'Mites à Villejuif (94800) : 7 repères pour agir au bon moment',
      points: [
        '**Au premier papillon**, le foyer a déjà plusieurs semaines : n’attendez pas le dixième.',
        '**En cuisine**, un cycle peut tenir en 25 jours ; dans l’armoire, il s’étire jusqu’à deux ans.',
        '**Toute l’année**, le chauffage permet aux mites alimentaires de se reproduire.',
        '**Dès 120 € TTC** pour une pièce, devis gratuit pour le reste ([tarifs](/tarifs/mites)).',
        '**Chaque stade est visé** : œufs, larves, cocons et adultes, avec la méthode qui convient.',
        '**Nourriture et textiles** sont tenus à l’écart de tout insecticide.',
        '**Horaires souples** : matin, soir, week-end, **urgence**, sans majoration et avec un an de garantie.',
      ],
    },
    barometre: 'Les durées de cycle indiquées ici sont celles des sources citées en fin de page, avec leurs écarts : aucune mite ne suit un horaire de train. Pour les textiles, notre guide [mites des vêtements : origine, traitement et prévention](/blog/mites-vetements-origine-traitement-prevention) détaille chaque étape.',
    interventionNote: 'Vous n’avez vu que la larve ? Elle suffit à lancer la recherche. Notre page [identifier un nuisible](/identifier-nuisible) montre les insectes de la maison sous leurs différentes formes.',
    methodes: {
      titre: 'Œuf, larve, cocon, papillon : le traitement qui correspond à chaque âge',
      intro: 'Une seule technique rate toujours un stade. Nous les associons donc, dans un ordre qui suit la vie de l’insecte.',
      items: [
        { t: 'Contre les œufs : la chaleur', x: 'La vapeur sèche passe lentement sur les rebords, les joints et la trame des tapis. C’est la vitesse du geste qui fait le résultat, pas la quantité de vapeur.' },
        { t: 'Contre les larves : la faim', x: 'Une chenille sans nourriture n’a pas d’avenir. Retirer l’aliment ou le lainage atteint reste l’acte le plus efficace, à condition d’avoir trouvé le bon.' },
        { t: 'Contre les cocons : l’aspirateur', x: 'Ils se logent dans les angles du plafond, les perforations d’étagère, les plis d’un rideau. L’embout étroit les décolle un par un, puis le sac est jeté dehors.' },
        { t: 'Contre les larves cachées : le produit', x: 'Une application précise dans les fissures et sous les plinthes, par un professionnel certifié, quand l’accès mécanique est impossible. Elle ne se justifie pas dans tous les logements.' },
        { t: 'Contre l’incertitude : la phéromone', x: 'Un leurre qui n’attire que les mâles. Nous l’utilisons pour mesurer l’avant et l’après, jamais comme solution à lui seul.' },
      ],
    },
    pourquoi: {
      titre: 'Confier l’élimination des mites à des professionnels, à Villejuif : ce que vous gagnez',
      items: [
        { t: 'Du temps', x: 'Une recherche méthodique remplace des semaines de placards vidés pour rien.' },
        { t: 'Un diagnostic daté', x: 'Vous savez quelle mite vous avez, où elle vit et depuis quand à peu près.' },
        { t: 'Des horaires compatibles', x: 'Gardes, cours, commerces : nous passons quand c’est possible pour vous, tous les jours de la semaine.' },
        { t: 'Un budget clair', x: 'Le montant est donné sur photos, avant tout déplacement, sans supplément du dimanche.' },
        { t: 'Un traitement mesuré', x: 'L’insecticide n’est employé que s’il apporte quelque chose, et seulement par un technicien Certibiocide.' },
        { t: 'Un après', x: 'Consignes écrites, attestation sur demande, garantie d’un an pour revenir si les mites reviennent.' },
      ],
    },
    attente: {
      titre: 'Les heures avant notre passage à Villejuif : que faire des mites ?',
      faire: [
        'Noter la **date** du premier papillon et le nombre vu depuis.',
        'Contrôler d’abord les paquets les plus **anciens**.',
        'Enfermer le produit atteint dans un sac et le jeter **hors du logement**.',
        'Mettre de côté, sous plastique, les lainages **rongés**.',
        'Laisser les **cocons** en place pour le technicien, après photo.',
      ],
      eviter: [
        'Attendre de voir si **ça passe tout seul**.',
        'Vider un **aérosol** dans une cuisine en service.',
        'Remettre au fond d’un tiroir un pull **non lavé**.',
        'Croire qu’une **nuit au froid** a tout réglé.',
        'Jeter une **pièce de valeur** avant d’avoir eu un avis.',
      ],
      note: 'Vous hésitez entre les deux espèces ? Prenez deux minutes pour lire [ce qui sépare la mite alimentaire de la mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference), la réponse change le tri à faire ce soir.',
    },
    tarifsIntro: 'À Villejuif, plus une infestation est prise tôt, moins il y a de pièces à traiter, et plus le prix reste proche du tarif de départ. Envoyez vos photos dès le premier signe : le chiffrage est gratuit et ne vous engage pas.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Villejuif : le temps de couvrir plusieurs cycles',
      paras: [
        'Pourquoi une année ? Parce qu’une surveillance de quelques jours ne prouve rien face à un insecte dont le développement se compte en mois. Les tout derniers cocons peuvent s’ouvrir après notre départ, et ces papillons-là, sans nourriture accessible, ne fondent pas de nouvelle famille.',
        'Ce qui doit vous alerter, c’est une **reprise** : des larves jeunes, une plaque qui se remplit de nouveau, un trou récent. Envoyez-nous la photo avec sa date. Nous comparons avec le premier constat et nous programmons un autre passage si besoin. De votre côté, tenez les aliments sous couvercle et les lainages propres.',
      ],
    },
    pros: {
      titre: 'Hôpitaux, commerces, résidences : planifier la lutte contre les mites à Villejuif',
      intro: 'Dans un établissement qui tourne sans interruption, le traitement doit trouver sa place entre deux services. Nous bâtissons le calendrier avec vous, puis nous nous y tenons.',
      items: [
        { t: 'Cuisines collectives', x: 'Contrôle périodique des denrées sèches, pièges relevés à date fixe, rapport archivé. Le règlement (CE) n° 852/2004 demande de prévenir l’installation des nuisibles, pas seulement de réagir.' },
        { t: 'Lingeries et vestiaires', x: 'Couvertures, gilets, uniformes en laine : inspection des étagères, traitement des pièces vides, conseils de rangement au personnel.' },
        { t: 'Boulangeries et épiceries de la RD7', x: 'Farines, graines, fruits secs en sacs : nous intervenons à la fermeture et vous rouvrez à l’heure prévue avec les bonnes consignes.' },
        { t: 'Logements étudiants et meublés', x: 'Entre deux locataires, une vérification des placards et des tapis coûte peu de temps et évite une réclamation à l’arrivée.' },
      ],
    },
    prevention: {
      titre: 'Un petit agenda anti-mites pour les logements de Villejuif',
      items: [
        { t: 'À chaque retour de courses', x: 'Un coup d’œil au paquet, puis le bocal. Écrivez la date d’ouverture sur le couvercle.' },
        { t: 'Une fois par mois', x: 'Le fond du placard passe devant, les restes se finissent, les miettes partent à l’aspirateur.' },
        { t: 'En rangeant l’hiver', x: 'Lainages lavés ou nettoyés à sec, séchés, sous housse fermée. Aucun ne retourne au placard après avoir été porté.' },
        { t: 'Avant de partir en congés', x: 'Farine et céréales entamées terminées ou mises en boîte étanche, gamelle de l’animal vidée.' },
        { t: 'Deux fois l’an', x: 'Tapis retournés, dessus d’armoire aspiré, malles ouvertes : les endroits immobiles sont ceux qu’elles préfèrent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villejuif (94800) : quand chaque semaine compte',
      paras: [
        'Toutes les infestations ne pressent pas, et nous vous le dirons honnêtement. Certaines, si : denrées destinées à des patients ou à des clients, vêtements de cérémonie, logement à rendre à date fixe. Ces cas passent en **urgence**, week-end compris.',
        'Appelez le **07 68 07 72 19** ou transmettez vos clichés par WhatsApp. L’**exterminateur** qui vous répond évalue le stade, annonce le prix du traitement et retient une heure qui convient à votre planning.',
      ],
    },
    mairieNote: 'Des mites chez soi ne se déclarent pas en **mairie** de Villejuif. Écrivez au **bailleur** ou au **syndic** si l’origine est collective. Le service d’hygiène de la commune sert de recours lorsque l’état d’un logement ou d’un local menace la salubrité de l’immeuble.',
  },
}

export default fiche
