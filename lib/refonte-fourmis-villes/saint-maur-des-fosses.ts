// Fourmis à Saint-Maur-des-Fossés : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/saint-maur-des-fosses.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94068', 'Saint-Maur-des-Fossés')
const WIKI_VILLE = wiki('Saint-Maur-des-Fossés', 'presqu’île de la Marne, quartiers, logement, ponts, transports, histoire, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Une colonne de fourmis noires qui sort d’un joint de terrasse à La Varenne, des ouvrières jaune pâle autour d’un évier dans un immeuble de Saint-Maur-Créteil, de la sciure au pied d’un abri de jardin qui a connu la crue : sur la presqu’île, la fourmi change avec la maison. Nous la reconnaissons, suivons sa route et faisons porter l’appât jusqu’à sa reine.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Maur-des-Fossés (94100) : les fourmis d’une presqu’île de maisons et de jardins',
    paras: [
      'Saint-Maur-des-Fossés loge tout entière dans l’ultime boucle de la **Marne**, juste avant que la rivière rejoigne la Seine : une presqu’île de **11,26 km²** où vivent **76 572 habitants**, soit **6 803 au km²** (Insee). Jusqu’en 1791, deux villages se partageaient la boucle, Saint-Maur et **La Varenne-Saint-Hilaire**, et la poste les distingue encore : **94100** d’un côté, **94210** de l’autre. Les lotissements venus avec le chemin de fer ont laissé une ville de jardins et de villas, terrain rêvé pour les fourmis qui nichent dans la terre.',
      'D’après Wikipédia, **33,7 % des logements** de la commune étaient des maisons individuelles en 2021, avec leurs jardins, leurs terrasses et leurs seuils au ras du sol. Pour une **société de désinsectisation**, cela change le travail : le nid se trouve en général dehors, sous une allée, une margelle ou un massif, et les ouvrières n’entrent dans la cuisine que pour se ravitailler. Il faut donc savoir de quel côté du seuil vit la colonie, et quelle espèce la compose, avant de choisir l’appât.',
      'Nos techniciens partent de **Saint-Maurice**, commune voisine de l’autre côté de la Marne  : un pont à franchir, et ils rejoignent Adamville, Champignol ou La Pie en soirée comme le week-end. Ici, nous traitons aussi les [cafards](/cafards/saint-maur-des-fosses), les [souris](/souris/saint-maur-des-fosses), les [chenilles processionnaires](/chenilles-processionnaires/saint-maur-des-fosses), les [frelons](/destruction-nid-frelon/saint-maur-des-fosses) et les rats ([dératisation à Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses)).',
    ],
  },
  chiffres: [
    { valeur: '33,7 %', texte: 'des logements saint-mauriens étaient des maisons en 2021 : derrière chacune, une pelouse, une allée ou une terrasse où une colonie peut s’installer à deux pas de la porte-fenêtre.', source: WIKI_VILLE },
    { valeur: '7 à 15 mm', texte: 'la longueur d’une ouvrière de fourmi charpentière, la plus grosse de nos fourmis. Elle creuse le bois humide ou abîmé : sur la boucle, on la cherche dès qu’une boiserie a pris l’eau.', source: WIKI_CAMPONOTUS },
    { valeur: '5 000 à 15 000', texte: 'individus dans une colonie de fourmi noire des jardins, selon la saison. La file qui traverse votre plan de travail n’en montre qu’une poignée.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'pour que les fourmis se raréfient nettement après la pose d’un appât (université de Californie) ; la colonie entière peut demander plusieurs semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Saint-Maur-des-Fossés : de La Varenne au Vieux Saint-Maur, cinq visages de la boucle',
    intro: 'Wikipédia recense **huit quartiers**, que l’on surnomme aussi des « villages », de La Pie aux Mûriers et du Parc au Vieux Saint-Maur. D’un village à l’autre, la fourmi ne trouve pas le même gîte. Voici cinq secteurs, chacun avec son cas typique.',
    zones: [
      {
        nom: 'Champignol et les quais : des pelouses que la Marne recouvre',
        texte: 'Vers Champigny, **Champignol** vit autour de sa gare du RER A, et ses rues finissent sur les **quais**, où la Marne déborde lors des crues. Sur les pelouses du bord de l’eau, les fourmis ne dérangent personne. Le souci vient des bois qui trempent : plancher de cabanon, pied de clôture, marches de terrasse noyées puis séchées, là où la charpentière vient creuser.',
        photo: photoVille('saint-maur-des-fosses', 'quai-de-champignol.jpg', 'Pelouses du quai de Champignol submergées par la Marne lors d’une crue, à Saint-Maur-des-Fossés', 'Le **quai de Champignol** pendant une crue : une fois l’eau retirée, les bois restés humides attirent la fourmi charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_pr%C3%A8s_Quai_Champignol_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'La Varenne et les Mûriers : grandes maisons et allées de jardin (94210)',
        texte: 'Côté est, **La Varenne**, sa **place du Marché** et sa gare La Varenne-Chennevières, puis **les Mûriers** autour de la place des Molènes, alignent des maisons entourées de jardins. C’est le royaume de la fourmi noire des jardins : nid sous une bordure, au pied d’une haie ou dans un bac à fleurs collé au mur, puis une file qui longe la façade et se glisse sous la porte de la cuisine.',
        photo: photoVille('saint-maur-des-fosses', 'maison-avenue-des-erables.jpg', 'Une maison en pierre à toit mansardé et un pignon couvert de tuiles avenue des Érables à Saint-Maur-des-Fossés', 'Une **maison en pierre avenue des Érables** : lucarnes, pignon et cadres en bois multiplient les passages qu’une piste de fourmis peut emprunter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_15_Avenue_%C3%89rables_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Saint-Maur : place d’Armes pavée et abbaye sur l’éperon',
        texte: 'Le quartier historique occupe l’**éperon rocheux** où fut fondée en 639 l’abbaye Saint-Pierre-du-Fossé, le « fossé » désignant la pente raide qui descend vers la Marne. Autour de la **place d’Armes**, pavée, et du lycée Teilhard-de-Chardin, les joints entre les pavés et les vieux murs offrent à la fourmi des gazons des galeries toutes faites : on la repère aux petits cônes de sable entre les pierres.',
        photo: photoVille('saint-maur-des-fosses', 'lycee-teilhard-place-d-armes.jpg', 'Le lycée Teilhard-de-Chardin en brique et pierre, ses cheminées et la place d’Armes pavée à Saint-Maur-des-Fossés', 'La **place d’Armes**, pavée, devant le lycée Teilhard-de-Chardin : entre les pavés, la fourmi des gazons creuse et rejette son sable.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lyc%C3%A9e_Teilhard_Chardin_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2020-08-24_-_1.jpg'),
      },
      {
        nom: 'Adamville et sa place : commerces, salles et restaurants',
        texte: 'Autour de la **place d’Adamville-Kennedy**, la mairie, le théâtre, le conservatoire, la bibliothèque et le cinéma **Le Lido** côtoient boulangeries, traiteurs et restaurants. Une piste dans un laboratoire ou une réserve se traite sans pulvériser près des denrées.',
        photo: photoVille('saint-maur-des-fosses', 'adamville-cinema-lido.jpg', 'Façade du cinéma Le Lido dans le quartier d’Adamville à Saint-Maur-des-Fossés', 'Le **cinéma Le Lido**, à Adamville : autour de la place, commerces de bouche et restaurants demandent un traitement discret, hors des heures d’ouverture.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Lido_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_2.jpg'),
      },
      {
        nom: 'Saint-Maur-Créteil et les Rives de la Marne : les immeubles face au barrage',
        texte: 'Au sud de la boucle, face à Créteil, le quartier **Saint-Maur-Créteil** regroupe autour de sa gare RER davantage d’immeubles, dont le quartier prioritaire des **Rives de la Marne**, et la rivière y est aménagée avec le **barrage** et sa passerelle. Dans ces bâtiments collectifs chauffés tout l’hiver, une fourmi de deux millimètres, jaune pâle, qui sort d’une gaine ou d’une prise n’est pas montée des berges : c’est en général la pharaon, qui vit à l’intérieur et passe d’un logement à l’autre. Son traitement se pense à l’échelle de la résidence.',
        photo: photoVille('saint-maur-des-fosses', 'marne-passerelle-barrage.jpg', 'Passerelle du barrage enjambant la Marne entre Créteil et le sud de Saint-Maur-des-Fossés', 'La **passerelle du barrage**, au sud de la boucle : côté Saint-Maur-Créteil, les immeubles chauffés posent la question de la fourmi pharaon.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_de_cr%C3%A9teil_-_mars_2015_(4).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis de la presqu’île saint-maurienne : les reconnaître avant tout traitement',
    intro: 'Taille, couleur, lieu de passage : ces trois indices suffisent en général pour distinguer les quatre fourmis que nous rencontrons sur la boucle. Chacune se nourrit à sa façon, et un appât qui séduit l’une laisse l’autre de marbre. Photographiez-en une à côté d’une règle ou d’une pièce.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Brun-noir, **3 à 5 mm** pour une ouvrière. Sa colonie, qui oscille entre **5 000 et 15 000** fourmis au fil de l’année, vit dans la terre : pelouse, bordure, dessous de dalle, pot de fleurs. Sa reine peut dépasser **vingt ans**. Elle entre au printemps et en été, en file régulière, vers le sucre et les miettes.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, celle des pistes qui longent les façades des maisons de La Varenne et des Mûriers jusqu’au placard à sucre.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Minuscule (**1,5 à 2,5 mm**) et **jaune pâle**, elle passe inaperçue sur un plan de travail clair. Elle ne vient pas du jardin : elle vit à demeure dans les **bâtiments chauffés**, immeubles, hôpitaux, résidences, au creux des cloisons, des gaines et des doublages, près de l’eau et de la chaleur. Les insecticides en bombe tuent les ouvrières visibles sans détruire ses nids ; un gel adapté, posé sur ses chemins, est la seule réponse sérieuse.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon**, à soupçonner dans les immeubles chauffés du sud de la boucle, de Saint-Maur-Créteil aux Rives de la Marne.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La plus grande : une ouvrière mesure de **7 à 15 mm**, la reine **quelque 19 mm**. Elle ne se nourrit pas du bois, elle y taille ses galeries, et préfère un **bois humide ou déjà dégradé** : poteau d’abri, plancher de cabanon, linteau sous une gouttière qui fuit. L’envol des ailés se concentre en **mai-juin** et peut se prolonger jusqu’en août. De la sciure poudreuse amassée sous une boiserie : voilà l’indice à photographier.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sur une presqu’île inondable, sa présence près d’une maison trahit en général un bois qui a pris l’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Discrète et **brun foncé**, elle habite sous les **pavés**, les **dalles** et les bordures de pelouse. On la reconnaît moins à sa silhouette qu’à ses travaux : de petits monticules de sable entre les joints d’une allée ou d’une terrasse. Elle ne justifie un traitement que si elle franchit un seuil ou s’installe sous une véranda.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons**, chez elle entre les pavés de la place d’Armes comme sous les terrasses dallées des maisons saint-mauriennes.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Saint-Maur-des-Fossés au rythme de la Marne : crues, essaimages et hivers chauffés',
    paras: [
      'La boucle est entièrement baignée par la Marne, et ses bords ont connu de grandes crues, dont celle de **1910**, qui a noyé caves et rez-de-chaussée. Une boiserie mouillée puis séchée lentement garde longtemps une fragilité que la fourmi charpentière sait exploiter : solive de cave, seuil de porte, marche de terrasse, bas de cloison en bois. Près des quais, ces bois bas passent en tête de notre inspection, et nous vous disons lesquels sécher ou changer : sans cela, le traitement du nid ne tient pas.',
      'Le printemps est la saison des fourmis ailées. Chez la charpentière, l’essaimage a lieu surtout en mai et en juin : reines et mâles quittent la colonie pour fonder ailleurs. Un nuage d’ailés au-dessus d’une haie ne dit rien de votre maison ; si les ailés surgissent d’une plinthe ou d’un caisson de volet plusieurs jours d’affilée, le nid est dedans. Tout le cycle est raconté dans [la vie secrète d’une colonie de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
      'Météo-France range la commune en climat **océanique altéré**, avec un hiver froid et peu de pluie au printemps. Dehors, les colonies ralentissent quand il gèle. Les immeubles chauffés du sud de la boucle ne connaissent pas cette trêve : une file qui circule en plein janvier, loin de toute pelouse, fait penser à une fourmi qui habite les murs, la pharaon par exemple.',
      'Côté jardins, la tradition saint-maurienne de la maison avec terrain pose une question simple : faut-il traiter ? Pour l’université du Kentucky, ces insectes ameublissent la terre et décomposent les déchets végétaux ; au potager ou sous un arbre fruitier, elles ne justifient pas un traitement anti-fourmis tant qu’elles n’entrent pas dans la maison et n’abîment rien. Ce qui compte, c’est la bande de terre au pied des murs : paillage, massifs et jardinières collés à la façade relient la terre aux fenêtres.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Saint-Maur-des-Fossés (94100) : quatre temps pour atteindre la colonie',
    etapes: [
      { t: 'Une photo pour nommer l’espèce', x: 'Par WhatsApp ou au **07 68 07 72 19**, vous nous montrez une fourmi en gros plan, si possible près d’une pièce, et l’endroit où elle circule. Nous vous disons de quelle espèce il s’agit et ce que coûtera le traitement : **dès 120 € TTC** pour un appartement ; pour une maison, un jardin ou un commerce de la boucle, le prix est fixé sur devis gratuit ([nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Suivre la file jusqu’à sa porte', x: 'Le technicien remonte la piste des ouvrières jusqu’à leur entrée, comme le recommande l’université du Kentucky : joint de dallage devant la porte-fenêtre, passage d’un tuyau d’arrosage, rive de toit, cadre de fenêtre, plinthe de cuisine. Au jardin, il cherche le nid sous les bordures, les dalles et les pots.' },
      { t: 'Un gel que la reine finira par manger', x: 'Selon l’espèce, nous déposons un **gel appât professionnel** en petites gouttes sur le trajet. Les ouvrières le rapportent au nid et le distribuent aux larves et à la reine, ce que ne fera jamais une bombe. Si le nid est à portée, dans une bordure ou une boiserie, il est traité directement. Nos techniciens sont titulaires du **Certibiocide**.' },
      { t: 'Fermer, vérifier, garantir', x: 'Nous calfeutrons ou signalons les entrées relevées. Les fourmis se raréfient en général sous **48 h**, même si la colonie entière peut tenir plusieurs semaines. Nous repassons contrôler si besoin, la **garantie court sur 1 an**, et une attestation détaillée peut être remise à votre propriétaire ou à votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Saint-Maur-des-Fossés (94100) : les situations de la boucle, une par une',
    cas: [
      { t: 'Une piste sous la porte-fenêtre, à La Varenne', x: 'Maison avec jardin, terrasse dallée, et chaque après-midi une file noire qui traverse la salle à manger jusqu’à la cuisine. Le nid est sous les dalles ou au pied d’un massif. Le gel est déposé le long de la file et à l’entrée ; nous calfeutrons le bas de la porte-fenêtre.' },
      { t: 'De la sciure dans le cabanon, après une crue', x: 'Au fond d’un jardin proche des quais, de la sciure fine sous le plancher de l’abri et de grosses fourmis sombres : la charpentière a creusé un bois resté humide. Le nid est traité au cœur du bois, puis nous désignons les planches à remplacer ; sans bois sain, une nouvelle colonie s’y installera.' },
      { t: 'Des fourmis jaunes dans un immeuble de Saint-Maur-Créteil', x: 'Elles apparaissent autour de l’évier, d’une prise, d’un radiateur, et les voisins du dessus en voient aussi. Profil typique de la pharaon. Pas de pulvérisation : du gel dans les fentes et les passages, et une note pour le syndic ou le bailleur afin que les logements touchés soient traités ensemble.' },
      { t: 'Un commerce de bouche près de la place d’Adamville-Kennedy', x: 'Une piste remonte du sol jusqu’à une vitrine réfrigérée. Nous intervenons avant l’ouverture, plaçons l’appât loin des denrées, colmatons le passage du câble et laissons une attestation, utile en cas de contrôle d’hygiène.' },
      { t: 'En mai, des ailés jaillissent du même angle du séjour', x: 'Dans une villa ancienne, les fourmis ailées réapparaissent chaque jour au pied de la même plinthe. La colonie loge alors à l’intérieur, sous un parquet ou derrière un lambris. Nous identifions l’espèce, localisons la cavité et la traitons sur place ; notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) explique comment les distinguer d’un essaimage venu du jardin.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des fourmis à Saint-Maur-des-Fossés : à qui revient la dépense ?',
    paras: [
      'Avec un tiers de maisons, la réponse est simple dans une bonne partie de la ville : c’est le propriétaire occupant qui règle le traitement des fourmis, qu’il s’agisse d’une piste dans la cuisine ou d’un nid de charpentières dans un abri. Pour une location, l’article 6 de la loi du 6 juillet 1989 oblige le bailleur à remettre un logement **décent**, sans animaux nuisibles ni parasites, comme le rappelle service-public.fr.',
      'Si les fourmis étaient là avant votre entrée dans les lieux, ou si elles passent par un défaut du bâti (boiserie pourrie, joints ouverts, seuil disjoint), adressez-vous au propriétaire, par écrit, photos à l’appui. Une invasion apparue en cours de bail et limitée à une cuisine relève plutôt de l’entretien courant, donc du locataire. Dans un immeuble de Saint-Maur-Créteil où plusieurs logements sont touchés, le syndic ou le bailleur organise un traitement d’ensemble, et la désinsectisation des parties communes peut être répercutée dans les charges locatives.',
      'Commerçant d’Adamville ou de La Varenne, vous devez pouvoir montrer que vous maîtrisez les nuisibles, comme l’exige le règlement (CE) 852/2004. Notre attestation précise l’espèce et les zones de traitement. Le détail : [répartition des frais entre locataire, propriétaire et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un traitement anti-fourmis à Saint-Maur-des-Fossés ?', a: 'Pour un appartement, comptez **dès 120 € TTC**. Une maison avec jardin, une terrasse en bois ou un commerce d’Adamville sont chiffrés sur devis gratuit, d’après vos photos ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Mon adresse est en 94210, à La Varenne-Saint-Hilaire : intervenez-vous aux mêmes conditions ?', a: 'Oui. Saint-Maur et La Varenne-Saint-Hilaire forment une seule commune depuis la fin du XVIIIe siècle ; seul le code postal les distingue encore. Même équipe, même prix de départ.' },
    { q: 'Ma maison au bord de la Marne a eu de l’eau au sous-sol : dois-je craindre la fourmi charpentière ?', a: 'Restez attentif : elle installe son nid dans un **bois humide ou abîmé**, et une solive, une marche ou un plancher qui ont trempé lui conviennent. Cherchez de la sciure fine au pied des boiseries basses et de grosses fourmis sombres, longues de 7 à 15 mm.' },
    { q: 'Des petits tas de sable apparaissent entre les pavés devant chez moi, dans le Vieux Saint-Maur : est-ce grave ?', a: 'C’est la marque d’une colonie qui creuse sous les pavés, en général la fourmi des gazons. Dehors, elle ne cause pas de dégâts : un coup de balai suffit. Nous n’intervenons que si elle franchit le seuil ou ressort dans un rez-de-chaussée, avec un appât posé devant l’entrée et des joints refaits.' },
    { q: 'J’ai un restaurant près de la place d’Adamville-Kennedy : pouvez-vous traiter sans fermer ?', a: 'Oui : notre exterminateur vient avant le service ou après la fermeture, en véhicule banalisé si vous le demandez. Le gel est posé loin des denrées, dans les fentes et derrière le matériel, et une attestation vous est remise pour les services d’hygiène.' },
    { q: 'Je tiens une boutique alimentaire près de la place du Marché, à La Varenne : que faire face à une piste de fourmis ?', a: 'Ne pulvérisez rien près des produits, notez où les fourmis apparaissent et envoyez-nous une photo. Nous identifions l’espèce, posons l’appât hors service, colmatons les passages de câbles et de tuyaux et laissons un document écrit, utile pour votre plan de maîtrise des nuisibles.' },
    { q: 'Dans notre résidence près de la gare Saint-Maur-Créteil, plusieurs voisins voient de minuscules fourmis : qui doit agir ?', a: 'Le syndic, ou le bailleur s’il s’agit d’un logement social. Des fourmis minuscules et jaune pâle présentes chez plusieurs voisins font penser à la pharaon, qui circule dans les gaines : traiter un seul logement la repousse chez le voisin. Il faut un traitement coordonné des logements touchés.' },
    { q: 'Des fourmis grouillent dans mon potager, aux Mûriers : sont-elles nuisibles pour les légumes ?', a: 'Rarement. Selon l’université du Kentucky, elles travaillent la terre et nettoient les débris : un traitement ne se justifie qu’en cas d’entrée dans la maison ou de dégâts.' },
    { q: 'Ma maison de La Pie a une terrasse en bois sur plots : peut-elle abriter un nid ?', a: 'Oui, si une lame ou une lambourde reste humide, par exemple sous un pot ou au ras d’une pelouse arrosée. La charpentière y creuse, la fourmi des jardins s’y abrite. Si le bois est mou sous la sciure, il faut traiter le nid puis remplacer la pièce.' },
    { q: 'Des fourmis montent jusqu’au premier étage de ma villa : par où passent-elles ?', a: 'Par les façades, en suivant une plante grimpante, une haie ou un tuyau de descente, puis par un cadre de fenêtre ou une rive de toit. Le technicien suit la file à l’extérieur pour trouver l’entrée et pose l’appât sur son trajet.' },
    { q: 'Un essaimage dans la chambre d’un enfant un dimanche à Saint-Maur : pouvez-vous venir en urgence ?', a: 'Oui, une chambre d’enfant envahie est une urgence que nous traitons en priorité, soirées et week-ends compris. D’ici là, fermez la pièce et aspirez les ailés. Appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp.' },
    { q: 'Un fumigène acheté en magasin peut-il suffire contre des fourmis ?', a: 'Non. L’université du Kentucky indique que ces diffuseurs n’atteignent pas les insectes cachés, et la reine, au fond de son nid, n’est jamais touchée.' },
    { q: 'Après votre passage, quand la cuisine sera-t-elle tranquille ?', a: 'En général, l’effet se voit sous **48 h**. D’après l’université de Californie, comptez 5 à 10 jours pour une nette accalmie avec un appât, davantage pour l’élimination de la colonie dans son ensemble.' },
    { q: 'Puis-je laver la piste pendant que le gel agit ?', a: 'Évitez : lessiver ou vaporiser un produit sur la piste brouille les traces que suivent les ouvrières, qui cesseraient de venir chercher l’appât. Rangez plutôt sucre, miel, fruits et croquettes.' },
    { q: 'J’ai un chien qui renifle partout : le gel est-il placé hors de sa portée ?', a: 'Oui. Nous déposons de très petites quantités dans des fentes, sous les appareils ou dans des boîtiers fermés. Dites-nous dès l’appel qu’un chien, un chat ou un jeune enfant vit chez vous : le technicien adapte ses emplacements.' },
    { q: 'Comment savoir si c’est une fourmi pharaon ou une fourmi des jardins ?', a: 'La pharaon mesure 1,5 à 2,5 mm et elle est jaune pâle ; la fourmi des jardins, brun-noir, fait 3 à 5 mm. La première vit dans le bâtiment toute l’année, la seconde vient du dehors aux beaux jours. Notre page sur [les espèces de fourmis](/fourmis) compare leurs photos.' },
    { q: 'Ces petites bêtes dans mes placards, ce sont des fourmis ou autre chose ?', a: 'Regardez la silhouette : la fourmi a une taille très marquée entre thorax et abdomen et des antennes coudées. Un insecte plat qui fuit la lumière évoque plutôt un jeune cafard de cuisine ; dans ce cas, voyez notre page [cafards à Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses). En cas de doute, notre [outil d’identification](/identifier-nuisible) vous aide à trancher.' },
    { q: 'Que couvre votre garantie si les fourmis reviennent ?', a: 'Douze mois de couverture : si la même espèce refait surface dans les pièces ou au jardin traités, nous revenons compléter notre intervention. À condition de ne pas pulvériser sur l’appât.' },
    { q: 'Travaillez-vous dans les communes autour de Saint-Maur ?', a: 'Oui, dans les huit communes qui bordent la boucle : [Joinville-le-Pont](/fourmis/joinville-le-pont), [Champigny-sur-Marne](/fourmis/champigny-sur-marne), [Chennevières-sur-Marne](/fourmis/chennevieres-sur-marne), [Sucy-en-Brie](/fourmis/sucy-en-brie), [Bonneuil-sur-Marne](/fourmis/bonneuil-sur-marne), [Créteil](/fourmis/creteil), [Maisons-Alfort](/fourmis/maisons-alfort) et [Saint-Maurice](/fourmis/saint-maurice), d’où partent nos techniciens.' },
    { q: 'Que faut-il envoyer pour recevoir un devis ?', a: 'Deux photos suffisent : une fourmi en gros plan, si possible à côté d’une pièce, et l’endroit où passe la piste. Par WhatsApp ou au **07 68 07 72 19**, nous identifions l’espèce et vous envoyons un prix écrit, gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des fourmis à Saint-Maur-des-Fossés (94100) : ce qu’il faut retenir',
      points: [
        '**Tarif** : un appartement dès 120 € TTC ; devis gratuit pour une maison, un jardin, une terrasse ou un commerce ([tarifs](/tarifs/fourmis)).',
        '**94100 et 94210** : Saint-Maur et La Varenne-Saint-Hilaire, même équipe et mêmes conditions.',
        '**Identifier d’abord** : fourmi des jardins, pharaon, charpentière ou fourmi des gazons n’appellent pas le même appât.',
        '**Bois mouillé, signal d’alerte** : près des quais, de la sciure au pied d’une boiserie désigne la charpentière.',
        '**Viser la reine** : un gel professionnel que les ouvrières rapportent au nid, pour l’élimination de la colonie.',
        '**Rien sur la piste** : ni bombe, ni fumigène, ni vinaigre avant et pendant le traitement.',
        '**Garantie 1 an**, attestation écrite et passage possible le soir comme le week-end.',
      ],
    },
    barometre: 'Taille des ouvrières, effectif d’une colonie, délai d’action d’un appât : chaque chiffre de cette page renvoie à une université ou à une encyclopédie citée en bas de page. Les photos de comparaison des espèces sont réunies sur notre page [fourmis : les espèces à connaître](/fourmis).',
    interventionNote: 'Avant d’appeler, vous pouvez vérifier l’insecte avec notre [outil d’identification des nuisibles](/identifier-nuisible) ; la méthode complète est décrite sur notre page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Gel appât, nid, joints et bois sec : nos méthodes contre les fourmis à Saint-Maur-des-Fossés',
      intro: 'Une piste qui entre par la terrasse à La Varenne, une colonie de pharaon dans un immeuble du sud de la boucle, des charpentières dans le plancher d’un abri après une crue : la réponse dépend du cas, jamais d’un produit unique.',
      items: [
        { t: 'L’appât choisi pour l’espèce', x: 'Sucre, protéines ou graisses : les besoins d’une colonie varient avec l’espèce et la saison. Le gel est choisi en conséquence, puis déposé en gouttes discrètes sur le passage des ouvrières.' },
        { t: 'Le nid traité quand on l’atteint', x: 'Sous une bordure, au pied d’un mur ou dans un poteau d’abri, le technicien **Certibiocide** traite le nid lui-même en plus de l’appât. Chez la charpentière, c’est la galerie creusée dans le bois qui est visée.' },
        { t: 'Les entrées refermées', x: 'Seuils, bas de portes-fenêtres, passages de tuyaux et de câbles, cadres de fenêtres : après avoir suivi la piste, nous calfeutrons ou signalons chaque passage, comme le conseille l’université du Kentucky.' },
        { t: 'Le bois remis au sec', x: 'Près de la Marne, une gouttière qui déborde ou une cave mal ventilée entretient l’humidité que recherche la charpentière : nous vous disons quoi réparer.' },
        { t: 'Ce que nous évitons', x: 'Pulvériser sur la piste pendant que l’appât agit, ou laisser un fumigène dans une pièce : les ouvrières visibles meurent, le nid reste intact, et la colonie ressort ailleurs.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis sur la boucle : six raisons d’appeler notre société de désinsectisation',
      items: [
        { t: 'Voisins de la boucle', x: 'Départ de Saint-Maurice, sur l’autre rive : repasser pour un contrôle ne pose aucun problème.' },
        { t: 'Un tarif clair', x: 'Un appartement dès 120 € TTC ; pour une maison, un jardin ou un commerce, devis gratuit sur photo.' },
        { t: 'Le bon diagnostic', x: 'Nous nommons l’espèce avant de traiter : c’est elle qui décide de l’appât et des endroits à viser.' },
        { t: 'La colonie, pas seulement les ouvrières', x: 'Notre but : que la reine cesse de pondre, pas un carrelage propre pendant deux jours.' },
        { t: 'Des produits professionnels bien placés', x: 'Techniciens Certibiocide, gel en petites quantités, emplacements montrés avant de partir.' },
        { t: 'Une lecture de votre maison', x: 'Bois humide, joints ouverts, massifs contre la façade : nous disons pourquoi les fourmis entrent.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Saint-Maur : les bons gestes et les erreurs',
      faire: [
        'Ranger **sucre, confiture, miel** et gâteaux dans des boîtes qui ferment bien.',
        'Ne pas laisser la **gamelle** de l’animal pleine entre deux repas.',
        'Noter l’**heure** et le **trajet** de la file, et l’endroit où elle disparaît.',
        'Photographier une fourmi à côté d’une **règle** ou d’une pièce.',
        'Signaler toute trace de **sciure** près d’une boiserie, d’un abri ou d’une terrasse.',
      ],
      eviter: [
        'Vider une **bombe** sur la file de fourmis.',
        'Faire fonctionner un **fumigène** dans la maison.',
        'Lessiver le trajet au **vinaigre** ou à la Javel la veille de notre venue.',
        'Semer des **boîtes d’appât** achetées en magasin dans toutes les pièces.',
        'Reboucher le trou d’entrée avant que nous ayons pu le voir.',
      ],
      note: 'Pour la cuisine, tous nos conseils sont réunis ici : [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Saint-Maur-des-Fossés, le prix tient compte de l’espèce, de la surface, du jardin ou de la terrasse à inclure et de l’accès au nid. Nous le donnons sur photo, avant de nous déplacer.',
    garantie: {
      titre: 'Les fourmis réapparaissent à Saint-Maur-des-Fossés ? Notre garantie d’un an',
      paras: [
        'Quand des fourmis reviennent, nous cherchons pourquoi : une colonie voisine qui a trouvé une autre entrée par le jardin ou la maison mitoyenne, une boiserie restée humide après un hiver pluvieux, ou un insecticide vaporisé sur la piste, qui a tué les porteuses avant qu’elles livrent l’appât au nid.',
        'Pendant **douze mois**, une reprise de la même espèce là où nous sommes intervenus nous fait revenir, constat à l’appui, pour reprendre le traitement. Si la colonie vient d’une partie commune ou d’un logement voisin, notre compte rendu écrit appuie votre demande d’intervention auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, copropriétés et établissements de Saint-Maur-des-Fossés : traiter les fourmis sans gêner l’activité',
      intro: 'Dans un lieu de travail, une piste de fourmis se traite vite et discrètement, avec un document à chaque passage.',
      items: [
        { t: 'Commerces de bouche et restaurants', x: 'Place d’Adamville-Kennedy, place du Marché de La Varenne, abords des gares : passage hors service, gel loin des denrées, document remis pour justifier la maîtrise des nuisibles exigée par le règlement (CE) 852/2004.' },
        { t: 'Syndics de copropriété', x: 'Immeubles du sud de la boucle : passage coordonné dans les logements touchés et les parties communes, indispensable face à la pharaon, et compte rendu par appartement.' },
        { t: 'Locations meublées', x: 'Un voyageur qui signale des fourmis, c’est un avis qui peut coûter cher : intervention entre deux séjours, gel discret, conseils de rangement pour la cuisine.' },
        { t: 'Salles et établissements recevant du public', x: 'Bâtiments chauffés et ouverts tard : horaires adaptés, véhicule banalisé sur demande, identification précise avant tout traitement.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder les fourmis hors de votre maison à Saint-Maur',
      items: [
        { t: 'Les seuils', x: 'Refaites les joints au bas des portes-fenêtres, des marches et des dallages qui touchent la maison.' },
        { t: 'Le pied des murs', x: 'Laissez une bande de terre nue ou de gravier contre la façade : ni paillage, ni jardinière, ni branche qui touche le mur.' },
        { t: 'Les bois', x: 'Après une crue ou un hiver humide, vérifiez cabanons, terrasses et solives de cave ; remplacez les pièces molles.' },
        { t: 'La cuisine', x: 'Essuyez les traces sucrées, fermez les sacs de croquettes, sortez la poubelle le soir.' },
        { t: 'Le printemps', x: 'En avril et en mai, faites le tour des terrasses et des seuils : une piste repérée tôt se traite plus vite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Saint-Maur-des-Fossés (94100) : votre société de désinsectisation est à côté',
      paras: [
        'Une nuée d’ailés qui sort d’un mur, une colonie dans la cuisine d’un restaurant à la veille d’un contrôle, des fourmis autour du lit d’un nourrisson : ces **urgences** passent avant le reste, y compris le dimanche et en soirée.',
        'Envoyez une photo par WhatsApp ou composez le **07 68 07 72 19** : nous vous rappelons avec un prix et un horaire. L’**exterminateur** qui vient chez vous part de Saint-Maurice, à quelques minutes de la boucle, avec des appâts pour les quatre espèces de la ville.',
      ],
    },
    mairieNote: 'À Saint-Maur-des-Fossés, des fourmis qui sortent des caves, des halls ou des gaines d’une résidence concernent le syndic ou le bailleur : écrivez-lui en premier. Pour un nid dans un square, un stade ou un bâtiment municipal, c’est la mairie qu’il faut prévenir.',
  },
}

export default fiche
