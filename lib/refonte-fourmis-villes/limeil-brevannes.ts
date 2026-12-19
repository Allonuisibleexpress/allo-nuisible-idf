// Fourmis à Limeil-Brévannes (94450) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94044 : 27 406 habitants, 6,95 km², 3 945 hab/km²) et extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/limeil-brevannes.txt (toponymie, fusion de 1790-1794, fouilles de 1860, Seine-et-Oise,
// routes et bus, Câble 1 et ses deux stations, parcs Léon-Bernard, Saint-Martin, de la Mairie, square du Belvédère, coulée verte
// de 2000 et Tégéval, bois de Granville, hôpital Émile-Roux et histoire du château de Brévannes, églises).
// Écoquartier des Temps Durables, vieux Limeil, rue de la Pente, chemin de la Tétière, pavillon Barthez : descriptions des photos.
// Voisines dites limitrophes : Créteil (dossier creteil, « Limeil-Brévannes au sud-est ») et Villecresnes (dossier villecresnes,
// « Limeil-Brévannes et Boissy-Saint-Léger au nord »). Boissy-Saint-Léger citée comme reliée par la coulée verte, Valenton et
// Villeneuve-Saint-Georges comme reliées par le Câble 1, sans les dire limitrophes.
// Photos : 5 jamais utilisées sur les pages cafards, souris et chenilles de la ville (colombier de Brévannes, pavillon Barthez,
// station du Câble 1, maison de la rue de la Pente, chemin de la Tétière) ; cinq fichiers Commons distincts.
// Écartés par prudence : chiffres absents de l’extrait (surface de la forêt et du parc Léon-Bernard, longueur de la coulée verte,
// nombre d’arbustes, distance à Paris), date de mise en service du Câble 1, classement monument historique (sujet ambigu),
// entreprises citées, personnes liées au château et à la commune, camp de 1942, « quartier prioritaire », climat.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94044', 'Limeil-Brévannes')
const WIKI_LB = wiki('Limeil-Brévannes', 'toponymie, fusion de Limeil et de Brévannes, fouilles de 1860, routes et lignes de bus, téléphérique Câble 1, parcs Léon-Bernard et Saint-Martin, parc de la Mairie, square du Belvédère, coulée verte et Tégéval, hôpital Émile-Roux et château de Brévannes')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Limeil-Brévannes descend d’un plateau, l’ancien « village de l’orme », vers une plaine autrefois marécageuse, celle de Brévannes. Entre les deux s’étirent des parcs, une coulée verte posée sur une ancienne voie ferrée, des résidences récentes et des rues de pavillons. Une fourmi n’y mène pas la même vie d’un bout à l’autre de la ville : c’est donc elle que nous identifions en premier.',
  societe: {
    titre: 'Fourmis à Limeil-Brévannes (94450) : une société de désinsectisation entre le plateau et la plaine',
    paras: [
      'D’après geo.api.gouv.fr, **27 406 Brévannais** vivent sur **6,95 km²**, soit **3 945 personnes au km²**. L’Insee classe la commune parmi les grands centres urbains de sa grille de densité de 2022, et pourtant Wikipédia y décrit des parcs, une coulée verte et l’orée d’une forêt domaniale. Ce double visage pèse sur la lutte contre les fourmis : les colonies du sol occupent pelouses et jardins, celles des bâtiments chauffés circulent dans les gaines des immeubles.',
      'Le nom de la ville raconte sa géographie. Limeil viendrait du gaulois lemo, l’orme, et désigne le bourg perché sur la hauteur ; Brévannes, écrit Beuvrannes en 1370, évoquerait un « ruisseau du castor », hameau de la plaine jadis humide. Les deux villages ont fusionné entre 1790 et 1794. Pour notre **société de désinsectisation**, cela fait deux terrains à lire : un plateau de maisons et de jardins, et un bas de ville marqué par l’ancien domaine de Brévannes, devenu hôpital.',
      'Notre équipe rayonne depuis **Saint-Maurice**, du lundi au dimanche, y compris en soirée. À Limeil-Brévannes, elle s’occupe également des [souris](/souris/limeil-brevannes), des [puces](/puces/limeil-brevannes), des [punaises de lit](/punaises-de-lit/limeil-brevannes) et des [chenilles processionnaires](/chenilles-processionnaires/limeil-brevannes) ; pour les rats, consultez la page [dératisation à Limeil-Brévannes](/deratisation/limeil-brevannes).',
    ],
  },
  chiffres: [
    { valeur: '3 945', texte: 'personnes par km², d’après geo.api.gouv.fr. Avec une telle densité, maisons mitoyennes et immeubles se touchent : une colonie qui a trouvé une gaine ou un joint passe d’un foyer à l’autre si un seul logement est soigné.', source: GEO },
    { valeur: '182 arbres', texte: 'ont pris racine au parc urbain du quartier Saint-Martin, parmi lesquels une trentaine d’espèces typiques de la région, rapporte Wikipédia. Sous leurs couronnes, les fourmis du sol recyclent feuilles et brindilles : elles ne deviennent un souci qu’au moment où elles franchissent un seuil.', source: WIKI_LB },
    { valeur: '7 à 15 mm', texte: ': c’est la longueur des ouvrières de Camponotus, dont la reine frôle 19 mm (Wikipédia). À cette taille, on la reconnaît d’emblée ; elle s’installe dans un bois mouillé ou abîmé plutôt que dans une poutre saine et sèche.', source: WIKI_CAMPONOTUS },
    { valeur: '5 à 10 jours', texte: 'suffisent, d’après les spécialistes californiens de l’UC IPM, pour qu’un appât fasse fondre les effectifs visibles ; la disparition de la colonie entière peut réclamer plusieurs semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Limeil-Brévannes : cinq lieux en photo, du colombier au Câble 1',
    intro: 'Wikipédia décrit une ville à deux étages, cousus par un axe vert : le parc Léon-Bernard, ouvert au printemps 2008 en plein centre, relie le haut et le bas. Autour gravitent le parc urbain de Saint-Martin et son belvédère, le parc de la Mairie, le square du Belvédère, la coulée verte et deux stations aériennes du Câble 1.',
    zones: [
      {
        nom: 'Le colombier de Brévannes, souvenir d’un domaine',
        texte: 'Ce **colombier** porte le nom de Brévannes, comme le château dont l’encyclopédie retrace l’histoire : une forteresse médiévale à tours, douves et échauguettes, remplacée à la fin du XVIIIe siècle, puis rachetée en 1883 par l’Assistance publique pour en faire un hospice. Dans un bâti ancien de pierre, la fourmi noire des jardins profite des joints creusés et des pieds de murs posés sur la terre ; la charpentière, elle, ne s’intéresse qu’à une pièce de bois restée humide.',
        photo: photoVille('limeil-brevannes', 'colombier-brevannes.jpg', 'Le colombier de Brévannes à Limeil-Brévannes', 'Le **colombier de Brévannes** : sur un bâti ancien, c’est l’humidité des bois qui attire la charpentière, pas l’âge des pierres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Colombier_Br%C3%A9vannes_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Le pavillon Barthez, au cœur du parc Léon-Bernard',
        texte: 'Le **pavillon Barthez** faisait partie de l’ancien hôpital des enfants convalescents et se dresse aujourd’hui dans le **parc Léon-Bernard**. Wikipédia rappelle comment le site hospitalier s’est étoffé au début du XXe siècle : bâtiments pour les tuberculeux en 1907, quartier réservé aux enfants malades, sanatorium vers 1915. Ses pelouses et ses allées abritent des colonies de plein air qui n’ont aucune raison d’entrer dans un bâtiment ; si l’une d’elles s’y aventure, on remonte sa file jusqu’à la fente d’accès, on appâte, puis on referme.',
        photo: photoVille('limeil-brevannes', 'pavillon-barthez.jpg', 'Le pavillon Barthez de l’ancien hôpital des enfants convalescents à Limeil-Brévannes', 'Le **pavillon Barthez** et ses pelouses : les fourmis du parc restent dehors tant que les seuils des bâtiments sont bien jointés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_Barthez_H%C3%B4pital_Enfants_Convalescents_Parc_L%C3%A9on_Bernard_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Une station du Câble 1, au-dessus des toits',
        texte: 'Le **Câble 1** relie Villeneuve-Saint-Georges, Limeil-Brévannes et Valenton à la ligne 8 du métro, à Créteil-Pointe du Lac. Deux stations desservent la commune : La Végétale Fontaine Saint-Martin et Limeil-Brévannes Plage Bleue. Un équipement de cette taille s’accompagne de terrassements, de massifs replantés et de bâtiments neufs alentour : la terre remuée oblige des colonies à déménager, et des reines fondatrices prennent possession des plantations récentes. Pour les riverains, la consigne reste sobre : éloigner paillis et jardinières des façades, comme le préconise l’université de Californie.',
        photo: photoVille('limeil-brevannes', 'telepherique-cable-1.jpg', 'Une station du téléphérique Câble 1 à Limeil-Brévannes', 'Une station du **Câble 1** : terrassements et massifs neufs bousculent les colonies du sol, qui se cherchent ensuite un autre abri.', 'Matgrt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:C1_Limeil-Brevannes(2025).jpg'),
      },
      {
        nom: 'Combles et tuiles, rue de la Pente',
        texte: 'Toit de tuiles, combles aménagés, jardinet devant la façade : cette maison de la **rue de la Pente** résume le paysage pavillonnaire de la commune. Ce sont ces logements individuels que la fourmi noire des jardins explore au retour des beaux jours, en longeant le soubassement jusqu’au seuil de la cuisine ou à la porte-fenêtre du séjour. Un pied de façade dégagé, sans pot collé au mur, et des seuils rejointoyés coupent l’essentiel des accès.',
        photo: photoVille('limeil-brevannes', 'maison-rue-de-la-pente.jpg', 'Maison aux combles et toit de tuiles dans une rue pavillonnaire de Limeil-Brévannes', 'Une maison de la **rue de la Pente** : soubassement, seuil et porte-fenêtre, les trois étapes d’une file venue du jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_25_Rue_Pente_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Entre deux haies, le chemin de la Tétière',
        texte: 'Bordé de **haies** épaisses, le **chemin de la Tétière** montre que la ville garde des passages plantés entre ses jardins. Feuilles mortes, terre meuble et racines y composent un habitat taillé pour Lasius niger et pour la petite fourmi des gazons. L’université du Kentucky le souligne : au jardin, ces insectes aèrent la terre et décomposent les débris, et ne justifient un traitement qu’à partir du moment où ils s’introduisent chez vous ou endommagent un matériau. Le seul geste utile ici consiste à tailler la haie pour qu’elle ne touche pas les murs.',
        photo: photoVille('limeil-brevannes', 'chemin-tetiere.jpg', 'Le chemin de la Tétière bordé de haies à Limeil-Brévannes', 'Le **chemin de la Tétière** : haies, litière et terre meuble, un monde de fourmis qui ne demande aucun traitement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_T%C3%A9ti%C3%A8re_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Limeil-Brévannes : quatre fourmis, quatre façons de mener le traitement',
    intro: 'Quatre indices orientent le diagnostic : la teinte, le gabarit, le lieu de passage et le mois où l’insecte se montre. Un cliché pris de près, avec un objet familier pour l’échelle, puis un second qui montre le trajet : à partir de là, nous situons en général le foyer, dans la terre d’un massif, derrière un doublage tiède ou au creux d’un bois humide.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Sombre, tirant sur le brun, cette espèce aligne des ouvrières de **3 à 5 mm**, réunies par **5 000 à 15 000** suivant la saison. Leur mère peut dépasser vingt ans ; en élevage, un record de **28 ans et 8 mois** a été noté. Tant que cette pondeuse vit, la colonie répare ses pertes. Côté plateau comme côté plaine, ses cibles sont les pavillons à jardin et les logements de plain-pied qui donnent sur l’herbe ou un dallage.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger : la colonie reste dans la terre, seules ses éclaireuses s’aventurent sur votre carrelage.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Couleur de miel clair, longue de **1,5 à 2,5 mm** au plus, cette espèce ne sort pas des **bâtiments chauffés** : tours et barres d’habitation, hôpitaux, maisons de retraite. Elle chemine dans les doublages, les gaines techniques et les fourreaux de canalisations. Dans un logement collectif bien chauffé, une file presque invisible repérée en plein hiver près d’un évier doit faire penser à elle, et faire ranger l’aérosol : il abattrait quelques ouvrières sans rien changer au nid.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : minuscule, couleur paille, elle ne quitte jamais les bâtiments chauffés ; seul l’appât la rejoint dans les cloisons.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Avec ses ouvrières de **7 à 15 mm** et sa reine voisine de **19 mm**, la charpentière se repère à sa taille. Le bois ne la nourrit pas : il lui sert de logement, à condition d’être **humide ou abîmé**, et elle en évacue une poudre révélatrice. Les reproducteurs ailés quittent le nid principalement en **mai et juin**, quelques-uns encore en août. Abris de jardin, clôtures, terrasses en bois et menuiseries anciennes mal protégées de la pluie sont les premiers endroits à examiner.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sa présence révèle un bois mouillé ou abîmé, et la poussière de bois sous une plinthe la trahit.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Discrète, de teinte brun sombre, Tetramorium installe ses galeries dans la terre des **gazons** et sous les **dalles** ou les **pavés**. On la croise sur les allées des parcs, entre les pavés d’une cour ou en bordure de terrasse, et elle ne provoque aucun dégât. Elle n’appelle un traitement que si elle pénètre dans la maison, par exemple sous une baie vitrée posée au ras d’un dallage.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium : une habitante des allées et des terrasses, sans intérêt pour nous tant qu’elle reste au-dehors.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Limeil-Brévannes : ce que changent les parcs, la coulée verte et les quartiers neufs',
    paras: [
      'L’occupation des lieux remonte loin : une nécropole et une voie gallo-romaine ont été mises au jour lors de fouilles en 1860, rapporte Wikipédia. On la lit aujourd’hui comme un empilement : le bourg ancien sur la hauteur, une plaine où s’est déployé le domaine hospitalier, et entre les deux des quartiers plus récents, dont l’écoquartier des Temps Durables. Pour une colonie de fourmis, chaque étage offre ses abris : vieux murs aux joints creusés en haut, pelouses et allées dans les parcs, gaines et vides techniques dans les constructions neuves.',
      'La coulée verte communale, aménagée par la ville en 2000, reprend le tracé de l’ex-ligne ferroviaire qui reliait Paris-Bastille à Marles-en-Brie, jusqu’à Boissy-Saint-Léger. Elle se raccorde à la Tégéval, liaison verte qui traverse huit communes du sud-est francilien et s’achève à l’orée du bois de Granville, partie de la forêt domaniale de la Grange et du massif de l’Arc boisé. Talus, haies et fonds de jardins forment là un long couloir où prospèrent les fourmis du sol. Les maisons riveraines, le long de la rue Denis-Papin par exemple, gagnent à garder leurs façades dégagées.',
      'Les parcs dessinent un second réseau. Au cœur du quartier Saint-Martin, le parc urbain a reçu des allées accessibles, un éclairage et un belvédère d’où l’on aperçoit Paris, la plaine de Créteil et le bois de Vincennes. Le parc de la Mairie, accolé à l’hôtel de ville, réunit aires de repos, tables de ping-pong et agrès ; le square du Belvédère, à l’angle des rues Gutenberg et du Vieux-Louvre, ses jeux d’enfants. Pour les immeubles voisins, le risque ne vient pas des pelouses mais des rez-de-chaussée mal jointés et des locaux techniques où une colonie peut se loger.',
      'La desserte explique enfin le rythme de la ville : routes nationales 19 et 406, cinq départementales, bus vers le RER A à Boissy-Saint-Léger, vers le RER D à Créteil-Pompadour et à Villeneuve-Saint-Georges, vers la ligne 8 à Pointe du Lac, et désormais le Câble 1. L’hôpital Émile-Roux, rattaché à l’AP-HP et consacré à la gériatrie, s’est installé dans l’ancien château de Brévannes. Un établissement de soins ne se traite pas comme un pavillon : heures creuses, gel hors de portée, compte rendu pour la direction.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Limeil-Brévannes (94450) : comment nous procédons',
    etapes: [
      { t: 'Une photo pour commencer', x: 'Prenez en photo une fourmi bien nette à côté d’un objet courant, puis la colonne qu’elle suit. Envoyées sur WhatsApp, ou décrites en téléphonant au **07 68 07 72 19**, ces images nous permettent d’avancer un nom d’espèce et un prix : un appartement démarre à **120 € TTC**, tandis qu’une maison avec jardin, un commerce ou une résidence entière fait l’objet d’un chiffrage offert ([nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Remonter la file jusqu’à son entrée', x: 'Chez vous, le technicien reprend la colonne là où vous l’avez vue et la suit jusqu’à son point d’accès : fente de carrelage, bas de porte, rebord de fenêtre, passage de câble ou de tuyau. Dehors, il passe en revue terrasse, massifs, bordures et pied de façade, selon la démarche décrite par l’université du Kentucky.' },
      { t: 'Le gel, clé de l’élimination de la colonie', x: 'Sur le trajet, il dépose de petites gouttes de **gel appât professionnel** sélectionné selon la fourmi en cause. Les ouvrières s’en nourrissent et le rapportent au nid, où il atteint larves et reine. Quand le nid est accessible, sous un dallage, dans une plate-bande ou dans une planche, notre intervenant titulaire du **Certibiocide** le traite aussi directement.' },
      { t: 'Refermer les accès, puis vérifier', x: 'L’appât une fois consommé, nous bouchons les entrées, ou nous les signalons au propriétaire ou au syndic quand la réparation lui revient. En général, on ne croise plus que de rares ouvrières au bout de **48 h** ; l’extinction complète, elle, se compte parfois en semaines. Viennent ensuite un contrôle, un deuxième passage si besoin, une garantie d’**un an** et, pour qui la demande, une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Limeil-Brévannes (94450) : cinq demandes typiques',
    cas: [
      { t: 'Une file noire partie de la pelouse d’un pavillon', x: 'Au printemps, une colonne sort d’un massif, suit le bas du mur puis disparaît sous la porte-fenêtre du séjour. Gel sur le parcours, seuil rejointoyé une fois la file tarie, jardinière éloignée du mur.' },
      { t: 'De minuscules fourmis pâles chez plusieurs voisins', x: 'Dans une résidence chauffée, des voisins de palier signalent en plein hiver de petites fourmis jaunâtres autour des éviers. Le tableau oriente vers la pharaon : aucun spray, gel dans chaque logement concerné, courrier au gestionnaire pour coordonner l’ensemble.' },
      { t: 'Une cuisine collective qui sert des repas', x: 'Des ouvrières autour d’une plonge, dans un établissement qui assure la restauration de ses occupants. Passage hors du service, gel tenu loin des denrées et des plans de préparation, rapport remis à la direction.' },
      { t: 'Un abri de jardin qui perd de la sciure', x: 'Grosses fourmis noires et petits tas de sciure au pied des planches d’un abri posé à même la terre : c’est la signature de la charpentière. Les galeries sont traitées, et nous recommandons de surélever l’abri et de changer le bois pourri.' },
      { t: 'Des ailées en mai dans une maison du plateau', x: 'Un essaim jaillit d’une plinthe au printemps. Si les ailées sortent de l’intérieur, la colonie vit dans la maison : recherche du nid, gel et traitement ciblé, puis surveillance de la boiserie en cause.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Limeil-Brévannes : qui règle la facture du traitement ?',
    paras: [
      'Côté location, c’est la loi du 6 juillet 1989 qui répond. Son article 6, expliqué par service-public.fr, impose au propriétaire bailleur de remettre un logement **décent**, exempt d’animaux nuisibles et de parasites. Une colonie déjà installée à votre entrée dans les lieux, ou nourrie par un défaut du bâtiment (gaine ouverte, seuil disjoint, boiserie pourrie) : la facture est pour lui. Adressez-lui un courrier accompagné de clichés datés.',
      'Si les fourmis se sont montrées après votre arrivée, dans votre seul logement, vous réglez en général le traitement. Dès que plusieurs foyers sont concernés, ou que la file émerge d’une cave, d’un local technique ou d’une colonne montante, c’est au **bailleur** ou au **syndic** d’agir ; ce qu’il dépense pour désinsectiser les communs peut être refacturé au titre des charges récupérables.',
      'Dans un pavillon de la rue de la Pente ou en bordure de la coulée verte, le propriétaire occupant finance lui-même le traitement. Restaurants, commerces de bouche et cuisines collectives relèvent du règlement (CE) 852/2004, qui impose de tenir les nuisibles à l’écart ; nous remettons un document qui nomme la fourmi, liste les pièces couvertes et les ouvertures bouchées. Pour les situations moins nettes, lisez [la répartition des frais entre locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien prévoir pour faire traiter un appartement contre les fourmis à Limeil-Brévannes ?', a: 'Le tarif démarre à **120 € TTC**. Maison avec jardin, commerce, copropriété : chiffrage gratuit sur photos, transmises par WhatsApp ou après avoir composé le **07 68 07 72 19** ([grille des tarifs](/tarifs/fourmis)).' },
    { q: 'Ma maison longe la coulée verte : faut-il traiter le talus ?', a: 'Non. Sur les talus et les pelouses, les fourmis recyclent les débris végétaux et aèrent le sol (université du Kentucky). On intervient seulement sur celles qui entrent chez vous. Gardez une bande nette au pied des murs, sans paillage ni jardinière, comme le recommande l’université de Californie.' },
    { q: 'J’habite près du parc Léon-Bernard : les pelouses du parc expliquent-elles les fourmis de ma cuisine ?', a: 'Pas forcément. Les colonies du parc restent en général dans l’herbe. Si une file traverse votre cuisine, elle part d’un nid plus proche : une jardinière, une terrasse, un joint de façade. Nous la remontons pour le localiser.' },
    { q: 'Mon appartement se trouve dans un immeuble du quartier Saint-Martin : d’où viennent ces fourmis ?', a: 'Dans un immeuble chauffé, une petite fourmi pâle vue dans plusieurs logements fait penser à la pharaon ; une fourmi noire au rez-de-chaussée arrive plutôt des espaces verts proches. Dans le premier cas, prévenez le bailleur pour qu’un traitement soit mené dans tous les logements touchés et dans les parties communes.' },
    { q: 'Nous venons d’emménager dans l’écoquartier des Temps Durables : est-il normal de voir des fourmis ?', a: 'Cela arrive dans les constructions récentes : le chantier a retourné la terre et délogé des colonies, et des gaines, menuiseries ou seuils neufs gardent parfois de petits jours. Le gel règle la colonie, puis nous listons chaque défaut pour appuyer votre demande auprès du syndic ou du promoteur.' },
    { q: 'Une maison ancienne du vieux Limeil a des poutres apparentes : comment repérer la fourmi charpentière ?', a: 'Repérez de grosses ouvrières sombres, longues de 7 à 15 mm, et de la poussière de bois au pied d’une poutre, d’une plinthe ou d’un appui. Cette espèce n’élit domicile que dans un bois humide ou abîmé : supprimez d’abord la fuite, nous nous occuperons ensuite de ses galeries.' },
    { q: 'Les travaux autour des stations du Câble 1 ont-ils pu pousser des fourmis vers les logements ?', a: 'C’est possible : tout terrassement remue la terre et force des colonies à chercher un autre abri. Si une file apparaît chez vous, ne pulvérisez rien et envoyez-nous une photo : le gel reste la réponse adaptée.' },
    { q: 'Ma maison est proche du bois de Granville : dois-je craindre la fourmi charpentière ?', a: 'Pas davantage qu’ailleurs, tant que vos bois restent secs. La charpentière creuse un bois humide ou abîmé : souche, abri posé sur la terre, terrasse qui prend l’eau. Surélevez le bois de chauffage, réparez les gouttières et remplacez les lattes pourries.' },
    { q: 'Intervenez-vous dans un établissement de soins ou une résidence pour personnes âgées de la commune ?', a: 'Oui, à un horaire choisi avec la direction, en dehors des soins et des repas. Aucune pulvérisation : le gel est glissé dans des recoins hors de portée des résidents, et un compte rendu écrit est remis en fin de visite.' },
    { q: 'Je tiens un commerce de bouche à Limeil-Brévannes : un passage en dehors des horaires d’accueil est-il possible ?', a: 'Oui : avant l’ouverture, après la fermeture ou le jour de repos. Selon le règlement (CE) 852/2004, toute activité alimentaire doit tenir les nuisibles à distance ; nous plaçons le gel loin des denrées et vous laissons une attestation pour votre plan de maîtrise sanitaire.' },
    { q: 'Une école ou un gymnase de Limeil-Brévannes peut-il faire appel à vous ?', a: 'Oui, à la demande du gestionnaire. Nous intervenons en l’absence des élèves ou des sportifs, sans pulvériser quoi que ce soit, avec un appât logé là où les enfants ne peuvent pas l’atteindre ; un compte rendu suit.' },
    { q: 'Des fourmis volantes sortent d’une cloison : est-ce grave ?', a: 'Quand les ailées émergent d’une cloison ou d’un parquet, c’est que la colonie habite le logement. Ne pulvérisez rien, prenez une photo et consultez [notre article sur les fourmis volantes](/blog/fourmis-volantes-maison) pour distinguer un essaim domestique d’ailées venues du jardin.' },
    { q: 'Pourquoi le spray acheté en magasin ne règle-t-il rien ?', a: 'Parce qu’il n’abat que les fourmis qu’il touche et laisse le nid intact, explique l’université de Californie ; les diffuseurs automatiques ne rejoignent pas non plus les insectes cachés, précise l’université du Kentucky.' },
    { q: 'Combien de jours après le traitement avant de constater un résultat ?', a: 'Sous **48 h** en général, les allées et venues deviennent rares. Les chercheurs de l’université de Californie parlent d’un net recul après cinq à dix jours, la colonie entière pouvant demander plusieurs semaines. Des ouvrières attroupées autour des gouttes au début : signe que l’appât leur plaît.' },
    { q: 'Après votre passage, quelles erreurs faut-il éviter ?', a: 'Laver les gouttes, passer la serpillière dessus ou vaporiser un produit sur la piste. Fermez les paquets de sucre et de biscuits, ramassez les miettes et videz la poubelle : sans autre buffet à disposition, les ouvrières se tournent vers le gel.' },
    { q: 'Un tout-petit et un chat vivent à la maison : le gel pose-t-il problème ?', a: 'Chaque goutte est minuscule et glissée hors de portée, au fond d’une fente, sous un meuble lourd ou dans un boîtier fermé. Signalez la présence de l’enfant et de l’animal : le technicien en tient compte pour chaque point et vous les indique en partant.' },
    { q: 'Une nouvelle invasion est-elle possible au printemps suivant ?', a: 'Elle l’est, dès qu’une colonie différente trouve une faille. Notre garantie d’**un an** couvre l’espèce traitée : nous revenons, localisons l’accès et complétons le traitement. En attendant, rangez les sprays.' },
    { q: 'Faut-il boucher la fissure par où passent les fourmis avant votre venue ?', a: 'Non : la colonie se ménagerait une autre sortie, peut-être introuvable. L’ordre est inverse : d’abord l’appât, ensuite le colmatage des seuils, des fenêtres et des passages de tuyaux, comme le recommande l’université du Kentucky.' },
    { q: 'Des fourmis partout dans la cuisine un dimanche soir : une intervention en urgence est-elle possible à Limeil-Brévannes ?', a: 'Oui, notre planning couvre les sept jours de la semaine, soirées incluses. Cuisines professionnelles, crèches, chambres de bébé et établissements de soins passent devant. Envoyez une image sur WhatsApp ou composez le **07 68 07 72 19** pour caler un créneau.' },
    { q: 'Vos techniciens se déplacent-ils aussi dans les villes limitrophes ?', a: 'Bien sûr. [Créteil](/fourmis/creteil) touche la commune au nord-ouest et [Villecresnes](/fourmis/villecresnes) la borde au sud. Par la coulée verte, on rejoint [Boissy-Saint-Léger](/fourmis/boissy-saint-leger) ; par le Câble 1, [Valenton](/fourmis/valenton) et [Villeneuve-Saint-Georges](/fourmis/villeneuve-saint-georges).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_LB,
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
      titre: 'Se débarrasser des fourmis à Limeil-Brévannes (94450) : ce qu’il faut savoir en bref',
      points: [
        '**Tarif** : un appartement à partir de 120 € TTC ; maison, commerce ou immeuble sur devis offert ([tous nos prix](/tarifs/fourmis)).',
        '**Quatre suspectes** : la fourmi noire au jardin, la pharaon dans les immeubles chauffés, la charpentière dans le bois mouillé, Tetramorium sous les pavés.',
        '**Méthode** : la file est remontée jusqu’à son entrée avant la moindre pose.',
        '**Outil clé** : un gel que la colonne emporte vers la fourmilière, où il touche aussi la reine : c’est l’élimination de la colonie qui est visée.',
        '**À proscrire** : bombe insecticide et fumigène avant notre passage.',
        '**Ensuite** : douze mois de garantie, et un justificatif écrit si votre propriétaire, votre copropriété ou un inspecteur le réclame.',
        '**Délais** : chaque jour de la semaine, soirées comprises, avec un départ de notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Les mesures des ouvrières, l’âge atteint par les reines et la vitesse d’action des appâts proviennent de sources universitaires ou encyclopédiques, toutes listées sous cette page. Pour comprendre comment naît une fourmilière, comment elle s’organise et quand elle essaime, voyez [notre guide sur la vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous hésitez sur l’identité de l’insecte ? [Notre aide à l’identification](/identifier-nuisible) vous guide, [notre galerie des espèces de fourmis](/fourmis) les présente une à une, et [la page de notre service fourmis](/services/fourmis) détaille la marche à suivre.',
    methodes: {
      titre: 'Limeil-Brévannes : les outils de notre traitement contre les fourmis',
      intro: 'Maison du plateau, immeuble du quartier Saint-Martin, logement neuf, établissement de soins : chaque lieu a sa fourmi, et chaque fourmi son protocole.',
      items: [
        { t: 'Un appât choisi pour l’espèce', x: 'Selon la colonie et la saison, les ouvrières recherchent du sucre ou des protéines. Nous posons la formule qui leur convient, en gouttes minuscules qu’elles transportent jusqu’au nid.' },
        { t: 'Un nid accessible, un nid traité', x: 'Quand la fourmilière se cache sous un pavé, dans un massif ou dans une planche creusée par la charpentière, notre technicien **Certibiocide** ajoute au gel un traitement ciblé.' },
        { t: 'Des passages refermés', x: 'Seuils, gaines, plinthes, passages de tuyaux et de câbles sont colmatés une fois la file disparue, comme le conseille l’université du Kentucky.' },
        { t: 'Tout l’immeuble dans le même calendrier', x: 'Face à la pharaon, le bailleur ou le syndic reçoit de notre part un planning unique couvrant chaque logement touché, les caves et les halls.' },
        { t: 'Aucun geste qui sabote le gel', x: 'Ni bombe ni fumigène pendant que l’appât agit : des fourmis mortes sur le carrelage ne disent rien de la reine, qui continue de pondre.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Limeil-Brévannes : ce que change le recours à une société de désinsectisation',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Un appartement dès 120 € TTC, les autres lieux sur devis écrit sans frais.' },
        { t: 'Le bon diagnostic', x: 'Un gel inadapté à l’espèce reste intact : l’identification passe avant tout.' },
        { t: 'La reine pour cible', x: 'Les ouvrières visibles ne représentent qu’une petite part de la colonie.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels autorisés, doses minimes, emplacements inaccessibles.' },
        { t: 'Un écrit pour le bailleur', x: 'Un rapport précis qui l’aide à organiser une intervention commune à tout l’immeuble.' },
        { t: 'Un suivi jusqu’au bout', x: 'Un contrôle, puis un retour couvert par la garantie, du plateau à la plaine.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Limeil-Brévannes : quoi faire, et quoi éviter, avant notre visite',
      faire: [
        'Ranger **sucre, miel, biscuits et céréales** dans des boîtes hermétiques.',
        'Retirer la **gamelle** de l’animal entre ses repas.',
        'Noter l’**endroit** d’où sort la file.',
        'Prendre une **photo** rapprochée d’une fourmi, avec une pièce pour l’échelle.',
        'Demander aux **voisins** s’ils voient aussi des fourmis, et prévenir le gestionnaire le cas échéant.',
      ],
      eviter: [
        'Vaporiser un **insecticide** sur la piste.',
        'Lancer un **diffuseur fumigène**.',
        'Frotter le passage à la **Javel**.',
        'Multiplier les **boîtes-pièges** du commerce.',
        'Boucher l’**entrée** avant le traitement.',
      ],
      note: 'Une colonne de fourmis sur le plan de travail ? [Nos conseils contre les fourmis de cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aident à patienter jusqu’au rendez-vous.',
    },
    tarifsIntro: 'Combien coûte un traitement anti-fourmis à Limeil-Brévannes ? Tout dépend de la fourmi identifiée, des pièces concernées et, le cas échéant, du jardin ou des communs à inclure. Quelques clichés nous permettent de l’estimer.',
    garantie: {
      titre: 'Limeil-Brévannes : si les fourmis reviennent dans l’année',
      paras: [
        'Trois cas se présentent : une autre colonie, installée chez un voisin, dans une plate-bande ou dans une gaine partagée, découvre un passage ; une boiserie restée humide accueille une autre charpentière ; ou un insecticide pulvérisé trop tôt a tué les porteuses avant qu’elles ne rapportent l’appât.',
        'Pendant les douze mois de garantie, il suffit de nous appeler : le technicien repasse, contrôle que l’espèce et les pièces sont bien les mêmes, puis reprend le traitement. Lorsque le foyer se cache dans les communs ou de l’autre côté d’une cloison, nous rédigeons un rapport qui pèse dans vos échanges avec le gestionnaire.',
      ],
    },
    pros: {
      titre: 'Professionnels de Limeil-Brévannes : bailleurs, syndics, commerces et établissements face aux fourmis',
      intro: 'Un hôpital gériatrique, des résidences, des commerces et des équipements publics : pour un client professionnel, nous terminons toujours par un rapport écrit.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Tous les logements signalés, puis caves, halls et gaines : face à la pharaon, une cage d’escalier oubliée lui sert de refuge.' },
        { t: 'Commerces de bouche et restaurants', x: 'Intervention rideau baissé, gel loin des aliments, attestation prête pour le contrôle (règlement (CE) 852/2004).' },
        { t: 'Entreprises et bureaux', x: 'Hors des heures de bureau, l’exterminateur nomme l’espèce et dispose le gel à l’écart des postes et des réserves.' },
        { t: 'Établissements de soins et écoles', x: 'Créneau fixé avec la direction, aucune pulvérisation, appâts hors de portée, bilan écrit.' },
      ],
    },
    prevention: {
      titre: 'Limeil-Brévannes : après le traitement, garder les fourmis dehors',
      items: [
        { t: 'Colmater', x: 'Seuils fendus, plinthes décollées, passages de câbles : un cordon de mastic referme la route.' },
        { t: 'Dégager les façades', x: 'Gardez paillage, pots et haies à quelque distance de la maçonnerie, selon les conseils de l’université de Californie.' },
        { t: 'Assécher le bois', x: 'Abri surélevé, gouttière réparée, latte pourrie remplacée.' },
        { t: 'Supprimer les restes', x: 'Miettes balayées, paquets fermés, poubelle vidée le soir.' },
        { t: 'Guetter le printemps', x: 'Aux premiers jours doux, inspectez seuils, rebords de fenêtres et bas des baies.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Limeil-Brévannes (94450) : une société de désinsectisation joignable sept jours sur sept',
      paras: [
        'Contrôle sanitaire attendu dans une cuisine professionnelle, établissement de soins envahi, file de fourmis au bord d’un berceau, ailées surgies d’une cloison : ces **urgences** passent en tête, le soir et le dimanche compris.',
        'Sur WhatsApp ou au **07 68 07 72 19**, vous obtenez sur-le-champ un tarif et une heure d’arrivée. Notre **exterminateur** quitte Saint-Maurice muni d’un appât adapté à chacune des quatre espèces présentées ci-dessus, et vient dans une voiture banalisée si vous le préférez.',
      ],
    },
    mairieNote: 'À Limeil-Brévannes, des fourmis venues du sous-sol, d’une gaine technique ou des circulations d’une résidence relèvent d’abord de son gestionnaire : écrivez-lui. Sans réponse, et si l’hygiène du bâtiment se dégrade, saisissez les services municipaux.',
  },
}

export default fiche
