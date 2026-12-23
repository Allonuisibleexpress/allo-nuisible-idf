// Fourmis à Montrouge (92120) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : la chaleur. Ville d’appartements très dense : fourmis vues en hiver, pièces tièdes, tuyaux, fourmi pharaon à confirmer ou écarter.
// Faits sur la ville : geo.api.gouv.fr (92049) ; Insee RP 2023 ; dossier derat-blocs/dossiers/montrouge.txt (Wikipédia : plateau,
// carrières de calcaire, 89,6 % d’espaces construits en 2017, hiver froid, ligne 4, avenue Aristide-Briand, dix-huit squares).
// Écartés : histoire et personnes nommées, étymologie, comparaison erronée des résidences secondaires, obligations SRU.
// Page département absente : non liée.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92049', 'Montrouge')
const WIKI_MO = wiki('Montrouge', 'plateau et carrières de calcaire, climat et hiver froid, occupation des sols en 2017, squares, lignes 4 et 13 du métro, avenue Aristide-Briand')
const INSEE_MO = { label: 'Insee, dossier complet, Montrouge (92049) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92049' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Il gèle sur la place Émile-Cresp, et de minuscules fourmis se promènent autour de votre lavabo. À Montrouge, où plus de 96 logements sur 100 sont des appartements, la scène n’a rien d’absurde : une espèce au moins passe toute l’année dans les bâtiments chauffés. Nous cherchons où il fait bon chez vous, nous identifions la fourmi, puis nous posons l’appât qu’elle portera à sa reine.',
  societe: {
    titre: 'Société de désinsectisation à Montrouge (92120) : des fourmis au chaud, même en janvier',
    paras: [
      'Montrouge loge **46 324 habitants** sur **2,07 km²**, soit **22 372 personnes au kilomètre carré** d’après la base geo.api.gouv.fr. Wikipédia ajoute que les espaces construits occupaient **89,6 %** du territoire en 2017. Dans une ville pareille, une fourmi trouve moins de pelouses que de plinthes. Dehors, le froid met la vie des insectes au ralenti ; dans un immeuble, le chauffage, l’eau chaude et les cuisines effacent une partie de l’hiver.',
      'Voilà pourquoi notre **société de désinsectisation** pose à Montrouge une question qu’elle pose moins à la campagne : dans quelle pièce fait-il le plus chaud ? La salle de bains sans fenêtre, le placard du chauffe-eau, le dessous de l’évier, le mur où passe la colonne montante. Croisée avec la taille et la couleur de l’insecte, la réponse sépare deux affaires très différentes : une fourmi de jardin de passage, ou une fourmi pharaon installée dans le bâtiment.',
      'Nous partons de **Saint-Maurice**, à l’est de Paris, et nous intervenons sept jours sur sept, en soirée comme le week-end. Dans les appartements montrougiens, nous traitons aussi les [punaises de lit](/punaises-de-lit/montrouge), les [puces](/puces/montrouge), les [anthrènes](/anthrenes/montrouge) des lainages, et les [souris et les rats](/deratisation/montrouge) à la cave. Chacun de ces sujets a sa page, car aucun ne se règle avec un gel pour fourmis.',
    ],
  },
  chiffres: [
    { valeur: '26 361', texte: 'appartements à Montrouge en 2023, soit 96,3 % des logements. Une colonie qui vit dans les cloisons y dispose de plusieurs foyers à visiter, reliés par les mêmes tuyaux.', source: INSEE_MO },
    { valeur: '785 maisons', texte: 'seulement, 2,9 % du parc. Elles gardent un seuil, une cour ou un bout de jardin : c’est là, bien plus que dans une tour, que la fourmi noire des jardins reste la première hypothèse.', source: INSEE_MO },
    { valeur: '1,5 à 2,5 mm', texte: 'c’est la longueur d’une ouvrière de fourmi pharaon, jaune pâle, présente toute l’année dans les immeubles chauffés. Sur un carrelage clair, il faut se pencher pour la voir.', source: WIKI_PHARAON },
    { valeur: '20 ans environ', texte: 'peut vivre la reine de la fourmi noire des jardins. Attendre que le froid règle le problème, c’est lui laisser tout le temps de préparer le printemps suivant.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Montrouge : cinq adresses, cinq façons d’être chauffé',
    intro: 'La commune tient dans un mouchoir de poche, sur un plateau de calcaire bordé au nord par le périphérique. Les distances y sont courtes, mais une tour, un immeuble ancien, une boutique et une maison de pierre ne gardent pas la chaleur de la même manière, et les fourmis ne s’y cachent pas aux mêmes endroits.',
    zones: [
      {
        nom: 'La place Émile-Cresp et ses commerces',
        texte: 'Entre la mairie, le beffroi et les rues commerçantes, les rez-de-chaussée peuvent abriter des cuisines, des réserves et des vitrines réfrigérées. Un appareil qui tourne jour et nuit rejette de l’air tiède à l’arrière, dans un espace que l’on nettoie rarement. C’est l’un des premiers endroits où nous passons la lampe dans un commerce de bouche. Si une file en sort, elle mène peut-être à un passage de tuyau, ou à l’appartement du dessus : le gérant et le syndic ont alors intérêt à se parler.',
        photo: photoVille('montrouge', 'place-emile-cresp.jpg', 'La place Émile-Cresp à Montrouge, avec le beffroi et la mairie en arrière-plan', 'La **place Émile-Cresp** : dans une boutique, nous regardons derrière les appareils qui chauffent avant de suspecter la rue.', 'Ibex73', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Emile_Cresp,_Montrouge.jpg'),
      },
      {
        nom: 'Autour du métro Mairie de Montrouge',
        texte: 'Près de la ligne 4, des immeubles anciens alignent leurs façades de pierre et leurs garde-corps. Dans ce type de bâti, la salle de bains a parfois été ajoutée ou refaite au fil des rénovations, avec des coffrages, des faux plafonds et des tuyaux qui traversent un plancher. Chaque traversée peut laisser un jour autour du tube. Nous démontons peu et nous observons longtemps : une lampe rasante au bas du coffrage, un point d’appât, et la direction prise par les ouvrières.',
        photo: photoVille('montrouge', 'metro-mairie-de-montrouge.jpg', 'L’accès à la station de métro Mairie de Montrouge et un immeuble ancien', 'Près de la station **Mairie de Montrouge** : dans un immeuble ancien, le tour des tuyaux d’une salle de bains refaite mérite la lampe.', 'Fmjwiki', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:M%C3%A9tro_Mairie_de_Montrouge_acc%C3%A8s_sud(1).JPG'),
      },
      {
        nom: 'La résidence Buffalo et son square',
        texte: 'De longues façades claires, des pelouses, des cerisiers en fleurs au printemps : la résidence offre deux terrains à la fois. Au pied des immeubles, les fourmis du sol vivent dehors et ne demandent rien. En hauteur, une fourmi vue en décembre pose une autre question. Notez l’étage, la pièce et la date. Un même insecte signalé dans plusieurs cuisines d’une même cage d’escalier intéresse davantage le gestionnaire qu’une photo isolée, si nette soit-elle.',
        photo: photoVille('montrouge', 'buffalo-cerisiers.jpg', 'Cerisiers en fleurs devant la façade claire d’un immeuble de la résidence Buffalo à Montrouge', 'La **résidence Buffalo** au printemps : la fourmi du gazon s’y promène dehors, celle de l’hiver se cherche à l’intérieur.', 'Ben Siesta', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Buffalo_-_Cerisiers.jpg'),
      },
      {
        nom: 'Au pied des tours, près de l’église Saint-Joseph-Saint-Raymond',
        texte: 'Un parvis dallé, quelques bandes d’herbe, de jeunes arbres, puis une tour d’habitation : le contraste résume la ville. Dans un immeuble haut, une colonie de pharaons n’a pas besoin de descendre au jardin. Elle peut occuper une gaine, un doublage, un socle de baignoire. Lorsqu’un habitant nous appelle, nous l’invitons donc à interroger le palier et les logements au-dessus et au-dessous. Trois réponses identiques changent la taille du traitement, et la façon de partager la facture.',
        photo: photoVille('montrouge', 'parvis-saint-joseph.jpg', 'Façade de l’église Saint-Joseph-Saint-Raymond avec tour de pierre, portes en bois et frise, pelouses, bancs et jeunes arbres, devant une tour d’habitation à Montrouge', 'Le parvis de **Saint-Joseph-Saint-Raymond** : dans un immeuble haut, on suit les tuyaux plutôt que la pelouse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sts_Joseph_Raymond_-_Montrouge_(FR92)_-_2021-01-03_-_1.jpg'),
      },
      {
        nom: 'Les maisons rescapées, comme avenue Léon-Gambetta',
        texte: 'Quelques maisons de pierre tiennent encore entre deux immeubles. Ici, l’hiver retrouve ses droits : le sol gèle, et une file de fourmis noires en janvier étonnerait. Elle peut arriver en revanche dès les premiers beaux jours, par le seuil ou le soupirail. Dans ces maisons, nous examinons aussi les volets, le bas des portes et la cave, car un bois resté mouillé peut accueillir la charpentière. Le chauffage compte moins, l’eau et les joints comptent plus.',
        photo: photoVille('montrouge', 'maison-avenue-gambetta.jpg', 'Un pavillon en pierre à encadrements de brique entre deux immeubles à Montrouge', 'Une **maison de l’avenue Léon-Gambetta**, serrée entre deux immeubles : ses fourmis viennent plutôt du seuil que de la salle de bains.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_26_Avenue_L%C3%A9on_Gambetta_-_Montrouge_(FR92)_-_2026-11-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis d’hiver, fourmis d’été : les quatre espèces à connaître à Montrouge',
    intro: 'Deux renseignements suffisent pour commencer : le mois et la température de la pièce. Ajoutez une photo avec une pièce de monnaie, et l’identification devient presque un jeu.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Une saisonnière. Ses ouvrières, longues de **3 à 5 mm**, partent de la terre d’un square, d’une cour ou d’un petit jardin et montent vers les provisions quand le temps s’adoucit. La colonie rassemble **5 000 à 15 000** têtes suivant la saison. L’hiver, on ne la voit plus guère, sans qu’elle ait disparu : sa reine peut pondre pendant une vingtaine d’années. La file d’avril prochain a donc toutes les chances de reprendre si personne ne s’est occupé du nid.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Montrouge, elle vient d’une cour ou d’un square quand les beaux jours reviennent.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'La frileuse. **1,5 à 2,5 mm**, une robe jaune pâle, et une vie entière passée dans des **bâtiments chauffés** : immeubles, hôpitaux, résidences. Si vos fourmis ignorent le calendrier et se montrent près d’un point d’eau, pensez à elle. Deux règles alors. Pas d’aérosol, qui frappe les ouvrières de sortie et manque le nid. Et pas de traitement solitaire quand les voisins voient la même chose, car le bâtiment entier est son terrain.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : jaune pâle sur un joint clair, elle se repère mieux à la loupe et en plein hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La rare des étages. Longue de **7 à 15 mm**, elle vise un bois **humide ou abîmé**, ce qui la conduit vers une maison, des combles ou une fenêtre ancienne plus que vers une cuisine sous néon. Elle laisse de la sciure au pied de la boiserie. Dans un appartement, sa présence répétée doit faire chercher une infiltration : toiture, balcon, façade. Le traitement et la réparation avancent ensemble.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous les toits d’un immeuble montrougien, elle fait chercher une infiltration en même temps que la colonie.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'La piétonne. Brun foncé, elle niche sous les **dalles**, entre les **pavés**, au bord des **pelouses** : l’allée d’une résidence ou la cour d’une maison lui suffisent. On peut l’enjamber sans y penser. Si elle s’invite dans un logement de plain-pied, nous traitons le point d’entrée, puis nous refermons le joint. L’étage au-dessus n’a en général rien à craindre d’elle.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : au pied des immeubles, elle occupe les joints du dallage et y reste d’ordinaire.' },
      },
    ],
  },
  local: {
    titre: 'Où fait-il chaud chez vous ? Le relevé que nous faisons dans un appartement de Montrouge',
    paras: [
      '**L’eau chaude.** Ballon, colonne montante, retour de chauffage : un tuyau tiède traverse les étages sans s’arrêter aux portes palières. Autour de lui, le trou percé dans la dalle est parfois plus large que le tube. Posez la main sur le mur de la salle de bains, puis regardez la plinthe juste en dessous. Une file qui longe ce mur en février mérite une photo, un étage et une heure.',
      '**La cuisine.** Le moteur du réfrigérateur, la sortie du four, la plinthe amovible sous les meubles : trois endroits tièdes où tombent aussi des miettes. À Montrouge, **45,4 %** des résidences principales comptent une ou deux pièces selon l’Insee, et le coin cuisine peut y partager l’espace du lit. Le ménage derrière les appareils retire de la nourriture, et rend l’appât plus attirant pour les ouvrières.',
      '**La pièce d’eau.** Un sèche-serviettes, un panier de linge humide, un tapis qui ne sèche jamais. L’air y reste doux toute l’année, même quand Wikipédia rappelle que la région connaît un hiver froid. Déplacez ces objets avant notre venue, sans laver la zone où passe la file : nous avons besoin de voir par où elle arrive.',
      '**Et la rue ?** Si aucune pièce chaude n’est concernée, l’enquête change de sens. Une file sous la fenêtre au mois de mai vient sans doute d’une jardinière, d’une cour ou d’un arbre du trottoir. La marche à suivre est alors celle que décrit l’université du Kentucky : suivre les ouvrières jusqu’à leur entrée, puis calfeutrer seuil, fenêtre ou passage de câble.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Montrouge (92120) : quatre temps, du thermomètre à la plinthe',
    etapes: [
      { t: 'Le mois, la pièce, la photo', x: 'Écrivez-nous sur WhatsApp en trois lignes : depuis quand, dans quelle pièce, près de quel appareil ou tuyau. Joignez l’insecte photographié de près. Nous répondons par un devis gratuit. Le traitement d’un appartement commence à **120 € TTC**, celui d’un commerce, d’une maison ou d’un immeuble se chiffre à part ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La visite des points tièdes', x: 'Le technicien reconnaît l’espèce, puis remonte la piste : derrière les appareils, au bas des coffrages, autour des arrivées d’eau, le long des plinthes. S’il s’agit d’une fourmi de jardin, il bascule vers la fenêtre et le seuil. Il vous dit quel scénario il retient, et sur quels indices.' },
      { t: 'L’appât, sans parfum ni vapeur', x: 'Un **gel professionnel** adapté à l’espèce est réparti en points minuscules près de la file. Pas de nuage de produit dans un studio, pas de meuble à vider entièrement. Les ouvrières emportent l’appât, le nid le partage, et la reine est atteinte à son tour. Un nid accessible reçoit un traitement ciblé. Nos techniciens détiennent le **Certibiocide**.' },
      { t: 'La vérification', x: 'La baisse se voit en général en **48 h**. Pour une colonie logée dans un immeuble, il faut accepter plusieurs semaines. Nous contrôlons, repassons si besoin, puis bouchons les trous repérés. La garantie court **un an** sur les zones traitées, attestation à l’appui.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Montrouge (92120) : cinq situations types, de la plus chaude à la plus fraîche',
    cas: [
      { t: 'Le studio et son chauffe-eau', x: 'Dans une pièce unique, le ballon est logé au-dessus de l’évier. En décembre, de très petites fourmis pâles descendent le long du tuyau jusqu’à l’égouttoir. Le profil évoque la pharaon. Nous posons le gel autour du passage de tube, sans aérosol, et l’occupant prévient le gestionnaire pour que l’étage soit interrogé.' },
      { t: 'Le salon de thé et sa vitrine réfrigérée', x: 'La chaleur vient ici du moteur. Une file sort de sous le meuble réfrigéré et gagne la réserve de sucre. Nous intervenons rideau baissé, à l’écart des denrées, puis demandons que le dessous du meuble soit accessible au nettoyage. Le commerçant conserve l’attestation pour son dossier d’hygiène.' },
      { t: 'La chambre d’hôtel qui recommence', x: 'Des fourmis réapparaissent dans trois salles de bains superposées, quel que soit le client. Le point commun est la gaine. Nous traitons les chambres qui la partagent pendant qu’elles sont libres, et la direction note les numéros concernés. Changer le client de chambre ne changeait rien à la colonie.' },
      { t: 'Le dernier étage sous un toit qui fuit', x: 'De grosses fourmis marchent sur un appui de fenêtre taché, avec un peu de sciure. L’étage est tiède, mais c’est l’eau qui compte. Nous pensons à la charpentière, traitons la boiserie si la galerie est accessible, et l’occupant signale l’infiltration au syndic par écrit.' },
      { t: 'Le rez-de-chaussée sur cour', x: 'Fin avril, une ligne de fourmis noires passe sous la porte de la cour et rejoint la gamelle du chat. Rien ne se produit l’hiver. C’est la fourmi des jardins, venue de dehors. Gel au seuil, joint de porte refait ensuite : la salle de bains n’a jamais été en cause.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans un immeuble de Montrouge : qui paie quand la colonie vit dans la gaine ?',
    paras: [
      'Un tuyau qui dessert dix cuisines n’appartient à aucune d’elles. Si l’enquête mène à une gaine, à un faux plafond de couloir ou à une chaufferie, le sujet relève en principe des parties communes, donc du **syndic** ou du **bailleur** propriétaire de l’immeuble. Le coût de la désinsectisation peut ensuite figurer parmi les charges récupérables. Un message groupé, signé par plusieurs occupants, pèse plus lourd que des appels dispersés.',
      'Montrouge compte **54,5 % de locataires** en 2023, selon l’Insee. À l’intérieur du logement, leur propriétaire doit leur garantir un logement décent (article 6 de la loi du 6 juillet 1989). Une présence constatée à l’entrée dans les lieux, ou qui persiste malgré un appartement bien tenu, doit lui être signalée par écrit avec des photos datées. L’entretien quotidien et le rangement des provisions restent du ressort de l’occupant.',
      'Personne ne répond ? Relancez par lettre recommandée, puis tournez-vous vers l’ADIL, dont les conseils sont gratuits, ou vers un conciliateur. Notre attestation nomme l’espèce et les pièces traitées, ce qui évite de rejouer le débat à chaque hiver. Les règles sont expliquées dans [location, copropriété : qui paie contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Est-il possible d’avoir des fourmis en plein hiver à Montrouge ?', a: 'Oui, dans un immeuble chauffé, c’est possible. La fourmi pharaon y vit toute l’année. Une petite fourmi jaune pâle vue en janvier près d’un lavabo doit faire penser à elle. Une fourmi noire plus grande, à la même date, mérite aussi une photo, car le cas est moins attendu.' },
    { q: 'Dois-je baisser le chauffage pour faire partir la colonie ?', a: 'Non, cela ne réglera rien. La température d’un immeuble dépend aussi des voisins, des tuyaux et de l’eau chaude. Vous auriez froid et la colonie resterait. Gardez vos habitudes, laissez la file circuler, et comptez sur l’appât.' },
    { q: 'Pourquoi la salle de bains plutôt que la cuisine ?', a: 'Parce que l’eau et les tuyaux tièdes s’y rejoignent. Plusieurs passages y sont cachés : tablier de baignoire, coffrage, dessous de meuble. Une fourmi n’y cherche pas forcément du sucre. Montrez-nous l’endroit exact où elle disparaît, il vaut toutes les descriptions.' },
    { q: 'J’habite une tour : à qui parler de mes fourmis en premier ?', a: 'À vos voisins directs, puis au gestionnaire. Demandez au palier, au-dessus et au-dessous, si quelqu’un voit la même chose. Transmettez ensuite les réponses au syndic ou au bailleur, avec votre photo. Un traitement coordonné évite de déplacer le problème d’un logement à l’autre.' },
    { q: 'Le métro et les anciennes carrières de Montrouge amènent-ils des fourmis ?', a: 'Rien ne permet de l’affirmer. Ni le calcaire du plateau ni la ligne 4 n’ont de lien établi avec votre évier. Regardez plus près : une gaine, un joint, une jardinière. Une enquête utile commence à moins de deux mètres de la file.' },
    { q: 'Mon appartement donne sur le square Buffalo : faut-il fermer les fenêtres ?', a: 'Non, aérez comme d’habitude. Si une file franchit l’appui, prenez-la en photo et suivez-la des yeux jusqu’à l’intérieur. Un joint, une grille ou un simple dégagement des jardinières suffit parfois. Les fourmis du square, elles, n’ont pas à être traitées.' },
    { q: 'Je tiens un commerce près de la mairie : puis-je rester ouvert ?', a: 'En général oui, car le gel ne demande pas de vider les lieux. Nous préférons toutefois passer avant l’ouverture ou après la fermeture. L’appât est tenu loin des aliments et des surfaces de préparation, et l’attestation rejoint votre dossier d’hygiène.' },
    { q: 'Que faire si mon hôtel montrougien a plusieurs chambres touchées ?', a: 'Faites la liste des numéros et superposez-la au plan des gaines. Des chambres situées l’une au-dessus de l’autre orientent vers une colonne commune. Nous proposons alors un traitement de cet ensemble, au fil des chambres libres, avec un véhicule banalisé si vous le demandez.' },
    { q: 'Ma maison montrougienne est collée à un immeuble : la chaleur passe-t-elle par le mur ?', a: 'Un peu sans doute, mais ce n’est pas un argument pour conclure à la pharaon. L’espèce se reconnaît à la photo. Dans une maison, commencez par la porte sur cour, le soupirail et la terrasse, d’où arrivent plus logiquement les fourmis de jardin.' },
    { q: 'Mon logement est resté vide et froid : les fourmis sont-elles parties ?', a: 'Pas nécessairement. L’Insee recense 2 348 logements vacants à Montrouge, mais aucun n’est isolé du reste de son immeuble. Une colonie installée dans une gaine continue d’être chauffée par les autres. Inspectez la cuisine et la salle de bains à votre retour, avant de ranger les courses.' },
    { q: 'Quel est le prix d’un traitement contre les fourmis à Montrouge ?', a: 'Pour un appartement, il débute à **120 € TTC**. Un commerce, un hôtel, une maison ou plusieurs logements d’un même immeuble donnent lieu à un devis gratuit. Envoyez une photo et la superficie, nous vous répondons avant tout déplacement ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Un sèche-cheveux ou un nettoyeur vapeur peut-il les tuer ?', a: 'Quelques ouvrières, peut-être, la colonie, non. Vous risquez surtout de décoller un joint ou d’abîmer un meuble. La reine est ailleurs, derrière une paroi. Le gel fait le trajet que la chaleur ne fait pas, transporté par les fourmis elles-mêmes.' },
    { q: 'Puis-je utiliser un diffuseur automatique pendant mes vacances ?', a: 'C’est une mauvaise idée. Selon l’université du Kentucky, ces diffuseurs n’atteignent pas les insectes cachés. Dans un petit appartement, le produit se dépose en outre sur la vaisselle et le linge. Préférez une photo et un rendez-vous avant ou après votre absence.' },
    { q: 'Le gel perd-il son effet près d’un radiateur ?', a: 'Nous évitons de le poser sur une surface brûlante, où il sécherait trop vite. Le technicien choisit un point voisin, tiède et abrité : bas de coffrage, joint de plinthe, dessous de meuble. Si vous déplacez un appareil après son passage, essayez de ne pas recouvrir ces points.' },
    { q: 'Mon bébé joue sur le sol de la cuisine : où mettez-vous l’appât ?', a: 'Hors de sa portée. Les points de gel sont déposés dans des interstices, derrière des éléments fixes ou en hauteur. Signalez l’âge des enfants et la présence d’un animal dès la prise de rendez-vous, afin que l’emplacement soit décidé avec vous.' },
    { q: 'Une fourmi pharaon peut-elle passer pour une jeune fourmi noire ?', a: 'Oui, la confusion est possible à l’œil nu, mais la couleur les sépare. La pharaon est jaune pâle et ne dépasse pas 2,5 mm. La fourmi des jardins est sombre et mesure au moins 3 mm. Sous une lampe, avec une feuille blanche derrière l’insecte, la différence saute aux yeux. Comparez les photos de notre guide des [espèces de fourmis](/fourmis).' },
    { q: 'Des ailées dans mon appartement en février, est-ce normal ?', a: 'C’est assez inhabituel pour justifier un avis. La charpentière, par exemple, essaime surtout en mai et juin. Capturez un spécimen sous un verre, photographiez-le, et vérifiez d’abord qu’il s’agit d’une fourmi avec notre outil [identifier un nuisible](/identifier-nuisible).' },
    { q: 'La garantie d’un an couvre-t-elle l’hiver prochain ?', a: 'Oui, elle court douze mois sur les zones traitées, chauffage allumé ou non. Si la même espèce y revient, prévenez-nous avec une image. En immeuble, un retour depuis une partie commune jamais traitée sera signalé à votre gestionnaire, car la solution se trouve alors chez lui.' },
    { q: 'Quelles villes voisines de Montrouge couvrez-vous ?', a: 'Toutes les limitrophes : [Malakoff](/fourmis/malakoff), [Châtillon](/fourmis/chatillon), [Bagneux](/fourmis/bagneux), [Arcueil](/fourmis/arcueil) et [Gentilly](/fourmis/gentilly), ainsi que le 14e arrondissement de Paris, de l’autre côté du périphérique.' },
    { q: 'Un technicien peut-il passer après le travail ?', a: 'Oui, nous travaillons aussi le soir et le week-end. Appelez le **07 68 07 72 19** et donnez vos horaires, le digicode et l’étage. Pour une personne seule, ce qui est le cas de 48,8 % des ménages montrougiens, un créneau tardif évite de poser une journée.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_MO,
    WIKI_MO,
    WIKI_PHARAON,
    WIKI_LASIUS,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_643,
    KENTUCKY_603,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Montrouge (92120) : 7 repères pour un appartement chauffé',
      points: [
        '**Regardez le calendrier** : une fourmi en plein hiver oriente vers une colonie logée dans le bâtiment.',
        '**Regardez la couleur** : jaune pâle et minuscule, pensez à la pharaon ; noire et active au printemps, à la fourmi des jardins.',
        '**Touchez les murs** : tuyau tiède, appareil qui tourne, coffrage de bain, voilà où passer la lampe.',
        '**Interrogez le palier** : deux logements touchés demandent un traitement commun.',
        '**Rangez l’aérosol** : il laisse le nid et la reine intacts.',
        '**Demandez le prix par photo** : 120 € TTC au départ pour un appartement, devis offert dans les autres cas ([tarifs](/tarifs/fourmis)).',
        '**Gardez l’attestation** : elle prouve le traitement et accompagne la garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Nous n’avançons aucun nombre de colonies à Montrouge, car personne ne les compte. Les chiffres de l’Insee décrivent des logements et des ménages ; les tailles et les modes de vie des fourmis viennent de Wikipédia et des universités de Californie et du Kentucky, citées en bas de page.',
    interventionNote: 'La chaleur est notre point de départ à Montrouge, pas une règle universelle. Le protocole général, valable aussi pour une maison avec jardin, est présenté sur la page [désinsectisation des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Montrouge : cinq gestes précis dans un espace compté',
      intro: 'Peu de place, des voisins proches, des tuyaux partagés : dans ces conditions, la précision remplace la quantité.',
      items: [
        { t: 'Observer sans déranger', x: 'Dix minutes devant une plinthe apprennent plus qu’un quart d’heure de démontage. Le technicien repère le sens de marche, les croisements, et l’endroit où la file s’évanouit.' },
        { t: 'Proposer le bon appât', x: 'Toutes les fourmis n’acceptent pas le même produit. Le gel est choisi après l’identification, et posé là où l’espèce passe déjà. S’il est boudé, le technicien en change.' },
        { t: 'Traiter par colonne', x: 'Face à la pharaon, les logements reliés par une même gaine se traitent de préférence ensemble. Le syndic ou le bailleur organise l’accès, nous fournissons un devis unique.' },
        { t: 'Atteindre un nid visible', x: 'Sous une dalle de cour ou dans une boiserie, un traitement ciblé complète l’appât. En appartement, le cas est moins courant, car le nid est caché derrière une paroi.' },
        { t: 'Boucher autour des tubes', x: 'Une fois la file éteinte, le tour des canalisations et des câbles est rendu étanche. Ce petit joint coupe aussi la route à d’autres insectes de gaine.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Montrouge : six avantages d’un diagnostic au bon endroit',
      items: [
        { t: 'Vous ne traitez pas pour rien', x: 'Une fourmi de passage au printemps n’exige pas le même travail qu’une colonie d’immeuble.' },
        { t: 'Vous restez chez vous', x: 'Le gel ne remplit pas l’air de la pièce. Nous vous précisons les points à ne pas nettoyer.' },
        { t: 'Vous parlez au syndic avec des faits', x: 'Une espèce nommée et un passage identifié valent mieux qu’une plainte générale.' },
        { t: 'Vous connaissez le prix', x: 'Le devis est gratuit et précède la visite.' },
        { t: 'Vous avez affaire à des professionnels', x: 'Le Certibiocide atteste leur formation à l’usage de ces produits.' },
        { t: 'Vous restez discret', x: 'Dans une rue où tout le monde se croise, un véhicule sans marquage peut être demandé.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Montrouge : préparer la pièce chaude sans la vider',
      faire: [
        'Noter **l’étage, la pièce et la date** de chaque observation.',
        'Dégager le **dessous de l’évier** et le devant du chauffe-eau.',
        'Placer **farine, sucre et céréales** dans des bocaux.',
        'Capturer une fourmi avec un morceau de **ruban adhésif** clair.',
        'Demander aux **voisins de palier** s’ils voient la même chose.',
      ],
      eviter: [
        'Vider une **bombe insecticide** dans la gaine.',
        'Passer la **vapeur** le long de la file.',
        'Mettre du **silicone** autour du tuyau avant le traitement.',
        'Couper le **chauffage** en espérant les chasser.',
        'Déplacer le **réfrigérateur** sans regarder d’abord derrière.',
      ],
      note: 'Pour tenir la cuisine d’ici là, suivez les conseils de l’article [des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) : ils ne perturbent pas l’appât qui viendra ensuite.',
    },
    tarifsIntro: 'À Montrouge, trois éléments font bouger le devis : l’espèce, le nombre de pièces ou de logements concernés, et la nécessité de traiter ou non une partie commune. Un studio avec une seule file reste le cas le plus simple.',
    garantie: {
      titre: 'Fourmis de retour à Montrouge : un an de garantie, été comme hiver',
      paras: [
        'La période couverte est d’un an, sur les zones traitées. Une fourmi vue le lendemain du passage n’est pas un échec : l’appât a besoin de circuler. Si l’activité persiste au-delà des délais annoncés, ou si elle reprend plus tard, envoyez-nous une photo et l’emplacement. Le technicien revient, compare et ajuste.',
        'Dans un immeuble, le résultat dépend aussi de ce qui se passe derrière la cloison. Si une gaine commune ou un logement voisin entretient la colonie, nous vous l’expliquons, et l’attestation vous aide à relancer le gestionnaire. La garantie ne remplace pas un traitement collectif quand il est nécessaire.',
      ],
    },
    pros: {
      titre: 'Hôtels, cuisines, bureaux et résidences de Montrouge : traiter là où l’on chauffe toute l’année',
      intro: 'L’Insee compte à Montrouge **huit hôtels et 996 chambres**, plus une résidence de tourisme de 512 places. Ajoutez les restaurants et les bureaux : la ville ne manque pas de locaux tempérés douze mois sur douze.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Repérage par colonne de salles de bains, chambres traitées quand elles se libèrent, venue discrète. Le client suivant ne remarque rien.' },
        { t: 'Restaurants et boulangeries', x: 'Fournil, plonge, arrière du comptoir : la chaleur y est permanente. Nous intervenons hors service, dans l’esprit du règlement (CE) 852/2004, et laissons une attestation.' },
        { t: 'Bureaux', x: 'Une machine à café, un local de reprographie, une cuisine partagée : trois points tièdes à vérifier, en fin de journée ou le samedi.' },
        { t: 'Foyers, Ehpad et copropriétés', x: 'La fourmi pharaon s’y traite avec un responsable unique, qui ouvre les portes et tient la liste des chambres ou des lots touchés.' },
      ],
    },
    prevention: {
      titre: 'Un appartement chauffé, mais sans fourmis : cinq habitudes à prendre à Montrouge',
      items: [
        { t: 'Nettoyer derrière ce qui tourne', x: 'Réfrigérateur, lave-vaisselle, four : une fois par saison, retirez miettes et graisses. L’endroit restera tiède, mais il n’y aura plus rien à manger.' },
        { t: 'Habiller les tuyaux', x: 'Une rosace ou un joint propre autour de chaque arrivée d’eau ferme un passage. Vérifiez celui du chauffe-eau, facile à oublier.' },
        { t: 'Sécher la salle de bains', x: 'Ventilation dégagée, serviettes étendues, joints en bon état. Un point d’eau sec attire moins l’œil des ouvrières et protège aussi les boiseries.' },
        { t: 'Contrôler les colis alimentaires', x: 'Ouvrez, transvasez, jetez le carton. Un paquet de sucre ou de céréales entamé trouve vite preneur dans un placard tiède.' },
        { t: 'Parler entre voisins', x: 'Une question dans l’ascenseur coûte peu. Une colonie signalée par deux étages le même mois se traite plus tôt et plus simplement.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Montrouge (92120) : quand la chaleur ne laisse pas de répit',
      paras: [
        'Certaines situations ne gagnent rien à attendre le printemps : une chambre de nourrisson traversée par une file, un hôtel complet dont plusieurs salles de bains sont touchées, une cuisine professionnelle avant un contrôle, des ailées sorties d’une cloison. Dites « **urgence** » dès le premier message et ajoutez l’étage.',
        'Notre **exterminateur** se joint au **07 68 07 72 19** ou par WhatsApp, y compris le samedi et le dimanche. Une **urgence** ne dispense pas de l’identification : quelques secondes de vidéo suffisent pour choisir l’appât à emporter. Vous connaissez le prix avant la visite.',
      ],
    },
    mairieNote: 'Squares et trottoirs sont entretenus par la ville, gaines et halls par le gestionnaire de l’immeuble. Si un syndic ou un bailleur ne répond pas à plusieurs courriers et que la situation devient insalubre, la mairie de Montrouge peut être alertée, copies à l’appui.',
  },
}

export default fiche
