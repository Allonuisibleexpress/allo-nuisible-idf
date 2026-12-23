// Cafards à Paris 15e (75015) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-15.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75115', 'Paris 15e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 15e Arrondissement (75115) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75115' }
const WIKI_P15 = wiki('15e arrondissement de Paris', 'Vaugirard, Grenelle, Javel, Front de Seine, parcs et ports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'C’est l’arrondissement le plus peuplé de Paris, et il se vit en famille, à deux, en solo ou en résidence pour seniors. De la rue du Commerce au Front de Seine, un cafard dans la cuisine dérange tout le foyer. Nous adaptons le traitement à ceux qui habitent là : bébé, grand-père, chat ou colocataire pressé.',
  societe: {
    titre: 'Société de désinsectisation à Paris 15e (75015) : protéger le foyer, déloger les cafards',
    paras: [
      'Avec **229 713 habitants** et **124 797 résidences principales** (Insee), le 15e pourrait figurer parmi les grandes villes de France. Le logement de deux pièces y arrive en tête : **40 276**, soit près d’un tiers. On y cuisine tous les soirs, on y fait réchauffer un biberon la nuit, on y range les courses de la semaine dans trois placards. La cuisine est la pièce la plus utilisée de la maison, et celle que la blatte préfère.',
      'Avant de parler produit, notre **société de désinsectisation** demande donc qui vit là. Un enfant qui marche à quatre pattes, une personne asthmatique, un animal qui lèche les plinthes, une aide à domicile qui passe à dix heures : chacun de ces détails modifie l’emplacement du gel et l’horaire de la visite. Le meilleur protocole est celui que le foyer peut suivre sans bouleverser sa semaine.',
      'Nous partons de **Saint-Maurice** et travaillons aussi le samedi, le dimanche et en soirée, au tarif habituel. Un autre insecte ou un rongeur vous préoccupe ? Lisez [punaises de lit à Paris 15e](/punaises-de-lit/paris-15), [anthrènes à Paris 15e](/anthrenes/paris-15), [puces à Paris 15e](/puces/paris-15) ou [dératisation à Paris 15e](/deratisation/paris-15).',
    ],
  },
  chiffres: [
    { valeur: '229 713', texte: 'habitants dans le 15e, davantage que dans n’importe quel autre arrondissement parisien, et donc des foyers très différents à protéger.', source: INSEE },
    { valeur: '40 276', texte: 'logements de deux pièces, soit 32,3 % des résidences principales. Une surface où la cuisine et la chambre sont voisines, ce qui compte pour choisir l’heure du traitement.', source: INSEE },
    { valeur: '30 jours', texte: 'environ entre la formation de l’oothèque germanique et la naissance des jeunes. Un foyer qui ne voit plus rien au bout d’une semaine doit donc garder ses pièges.', source: WIKI_GERMANIQUE },
    { valeur: '15 °C', texte: 'le seuil sous lequel les jeunes blattes germaniques n’arrivent pas à l’âge adulte. Une cuisine habitée est plus chaude : l’hiver ne fera pas le travail à notre place.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Où les cafards se cachent dans le 15e : cinq promenades entre Seine et Vaugirard',
    intro: 'Le 15e réunit les anciennes communes de Grenelle et de Vaugirard, annexées en 1860. Suivez-nous de la Seine aux jardins : pour chaque secteur, un profil de foyer ou de commerce et le contrôle qui lui correspond.',
    zones: [
      {
        nom: 'Le Front de Seine et ses étages élevés',
        texte: 'Tours et dalle au bord du fleuve : au **Front de Seine**, parkings, gaines, vide-ordures et locaux techniques font partie du décor. Une personne âgée qui vit dans une tour n’a pas à courir de guichet en guichet. Nous examinons son logement, rédigeons un constat clair et précisons au gestionnaire les accès communs à ouvrir. Un proche peut recevoir le compte rendu s’il s’occupe des démarches.',
        photo: photoVille('paris-15', 'front-de-seine.jpg', 'Les tours du Front de Seine au bord de la Seine, avec la tour Eiffel au loin', 'Les tours du **Front de Seine** : un constat écrit aide l’habitant à saisir le bon gestionnaire.', 'Jean-Christophe Benoist', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Front_de_Seine_-_Paris_15.jpg'),
      },
      {
        nom: 'Grenelle et la rue du Commerce',
        texte: 'Boutiques, boulangeries, restaurants, marchés : autour de la **rue du Commerce**, on remplit son panier à pied. Les cartons et les sacs passent directement du trottoir au plan de travail. Notre conseil au foyer est simple : vider, plier, sortir. Côté commerçants, nous regardons la réserve, le dessous du comptoir et la porte par laquelle entrent les livraisons, avant l’ouverture ou après la dernière vente.',
        photo: photoVille('paris-15', 'rue-du-commerce.jpg', 'La rue du Commerce, ses commerces et ses immeubles anciens', 'La **rue du Commerce** : un carton vidé et plié dès le retour des courses, c’est un abri de moins à la maison.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Commerce_@_Paris_(31540644226).jpg'),
      },
      {
        nom: 'Javel, les quais et le parc André-Citroën',
        texte: 'Le **parc André-Citroën**, inauguré en 1992 sur un ancien site industriel, est bordé d’immeubles récents et de bureaux. Un appartement moderne a lui aussi des coins tièdes : sous le lave-vaisselle, derrière un four encastré, près du chauffe-eau. Au bord du fleuve, une péniche habitée demande une attention particulière : volume réduit, cales, cuisine compacte. Nous privilégions là des points d’appât, notés sur un plan.',
        photo: photoVille('paris-15', 'parc-andre-citroen.jpg', 'Les serres vitrées et les bassins du parc de Javel', 'Le **parc André-Citroën** : dans un logement récent, l’électroménager encastré se contrôle en premier.', 'Free On Line Photos', 'Utilisation libre', 'https://commons.wikimedia.org/wiki/File:Serres_Parc-Andr%C3%A9-Citro%C3%ABn-Paris.jpg'),
      },
      {
        nom: 'Saint-Lambert, le quartier du square',
        texte: 'Près du **square Saint-Lambert** comme ailleurs, un foyer avec enfants vit au rythme des goûters. À la maison, les miettes suivent le même chemin que les enfants : chaise haute, canapé, siège auto posé dans l’entrée. Le technicien inclut ces objets dans son inspection. Il place l’appât dans des endroits fermés et explique aux parents, repères à l’appui, ce qui peut être lavé dès le soir et ce qui doit attendre.',
        photo: photoVille('paris-15', 'square-saint-lambert.jpg', 'La grande pelouse, les allées et les bancs du square Saint-Lambert, bordés d’immeubles des années 1930', 'Le **square Saint-Lambert** : les familles du quartier peuvent demander un repérage des points de gel hors de portée des enfants.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_Saint-Lambert_@_Paris_15_(32270539244).jpg'),
      },
      {
        nom: 'Georges-Brassens, la Petite Ceinture et la porte de Versailles',
        texte: 'Le **parc Georges-Brassens** a pris la place des anciens abattoirs de Vaugirard. Le voisinage mêle immeubles des années 1930, résidences et cours. La **Petite Ceinture**, devenue promenade, n’a pas à être soupçonnée d’envoyer des blattes de cuisine dans les étages. Nous cherchons plus près : cave, colonne, appareil acheté d’occasion. Vers la porte de Versailles, les hôtels peuvent programmer un contrôle avant les périodes de salon.',
        photo: photoVille('paris-15', 'parc-georges-brassens.jpg', 'Le beffroi de l’ancien marché aux chevaux de Vaugirard, devenu parc', 'Le **parc Georges-Brassens** : dans les résidences voisines, la recherche porte sur la cave et la colonne, pas sur le jardin.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Beffroi_de_l%27ancien_march%C3%A9_@_Parc_Georges_Brassens_@_Paris_(30158472663).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un cafard dans la cuisine du 15e : l’identifier en famille, sans panique',
    intro: 'Un enfant remarque parfois l’insecte avant tout le monde. Demandez-lui où il allait, puis comparez avec ces quatre photos. L’observation vaut mieux que la chasse à la pantoufle.',
    items: [
      {
        nom: 'La petite rayée : blatte germanique',
        texte: 'Elle mesure entre **13 et 16 mm**. Sa couleur rappelle le caramel, avec **deux raies foncées** juste derrière la tête. Elle s’installe à l’intérieur des logements et aime la proximité de l’eau, de la chaleur et des repas. On la surprend en allumant la cuisine la nuit, pour un biberon ou un verre d’eau. Une photo prise à ce moment, même de loin, peut suffire à la reconnaître.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** et ses deux raies : la petite silhouette surprise la nuit près de l’évier.' },
      },
      {
        nom: 'La grande sombre : blatte orientale',
        texte: 'Avec ses **18 à 29 mm**, elle impressionne les enfants comme les adultes. Presque noire, luisante, elle avance lentement et ne sait pas voler. Elle préfère les lieux frais et humides : cave, local à poussettes en sous-sol, canalisation. La voir dans l’entrée d’un rez-de-chaussée ne signifie pas que la cuisine est envahie. Regardez sous la porte, puis prévenez la personne qui gère l’immeuble.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : grande, sombre et lente, elle oriente les recherches vers le bas de l’immeuble.' },
      },
      {
        nom: 'Le petit sac brun : l’oothèque',
        texte: 'Les œufs ne sont jamais posés en vrac. Ils sont rangés dans une capsule d’**environ 6 mm**, côtelée, que la mère germanique transporte presque jusqu’à la naissance des petits. Trouvée au fond d’un tiroir à couverts, elle se confond avec un pépin ou un grain de café. Ne la laissez pas à un enfant. Mettez-la dans un sachet fermé et photographiez-la à côté d’une pièce.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** : une capsule côtelée, facile à prendre pour un grain au fond d’un tiroir.' },
      },
      {
        nom: 'Les toutes petites : jeunes blattes',
        texte: 'Elles commencent leur vie à **3 mm environ**, foncées et sans ailes. Une famille peut les confondre avec des fourmis, l’erreur est compréhensible. Observez leur trajet : les fourmis avancent en file, les jeunes blattes se dispersent quand on approche. Pour lever le doute, notre comparatif des [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) montre les différences.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : elles se dispersent à la lumière, alors que des fourmis restent en file.' },
      },
    ],
  },
  local: {
    titre: 'Quatre foyers du 15e, quatre manières de vivre avec sa cuisine et d’en chasser les cafards',
    paras: [
      '**Vivre seul.** C’est le cas de **67 599** ménages, soit **54 %**. Quand on dîne tard ou dehors, la cuisine reste dans le noir de longues heures, et une blatte peut passer inaperçue plusieurs semaines. Un piège sous l’évier remplace le regard d’un second habitant. Relevez-le le dimanche soir en même temps que vous sortez les poubelles : cinq secondes suffisent, et la date de la première capture sera connue.',
      '**Élever des enfants.** L’Insee compte **19 407** couples avec enfants dans l’arrondissement. Leur difficulté n’est pas le manque d’hygiène, c’est le nombre de repas : goûter, biscuits de voiture, assiette oubliée. Nous ne demandons pas une maison parfaite. Nous demandons trois gestes tenables, choisis avec les parents, et nous plaçons les appâts dans des vides fermés plutôt que le long des plinthes basses.',
      '**Vieillir chez soi.** Le 15e compte **13 741** habitants de 80 ans ou plus. Déplacer un réfrigérateur ou vider un placard haut peut leur être impossible. Le technicien s’en charge avec précaution et n’exige pas de grand rangement la veille. Il parle à voix claire, écrit les consignes en gros caractères et peut les transmettre à un enfant, une aide à domicile ou une gardienne, si l’habitant le souhaite.',
      '**S’installer pour peu de temps.** **20 013** ménages occupent leur logement depuis moins de deux ans. Un nouvel arrivant ne connaît ni l’histoire de la cuisine ni celle du voisin. Demandez au bailleur si un traitement a déjà eu lieu, regardez l’intérieur des charnières et photographiez les placards vides. Si une colonie était déjà là, ces images datées vous aideront à l’expliquer calmement.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 15e (75015) : le déroulé côté famille et côté technicien',
    etapes: [
      { t: 'Vous racontez, nous écoutons', x: 'Qui vit dans le logement, y compris les animaux ? Où l’insecte a-t-il été vu ? Quels produits sont déjà sous l’évier ? Avec une photo, le prix est donné : **dès 120 € TTC pour un T1 ou un T2**, devis gratuit pour un logement plus grand ou un commerce ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Nous cherchons, vous montrez', x: 'Personne ne connaît la cuisine mieux que vous. Pendant que vous indiquez les lieux et les heures, le technicien inspecte moteurs, joints, tiroirs et canalisations. Il montre les traces trouvées, afin que chacun comprenne le choix du traitement.' },
      { t: 'Nous traitons, la maison continue', x: 'Pour un **gel appât**, la vie du foyer reste presque inchangée. Si une **pulvérisation** par un technicien **Certibiocide** est nécessaire, une sortie est organisée. La **vapeur sèche** nettoie les recoins lavables où un insecticide n’a pas sa place.' },
      { t: 'Vous surveillez, nous concluons', x: 'Un piège, une date, une photo : votre rôle tient en trois mots. Le devis précise le contrôle prévu. Nous remettons ensuite l’**attestation** et rappelons la durée de la **garantie : un an** dans les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 15e (75015) : cinq situations types racontées par ceux qui y vivent',
    cas: [
      { t: 'Imaginons : « Il y en avait un près du biberon »', x: 'Deux parents découvrent un insecte à trois heures du matin. Priorité au plan de travail : tétines et ustensiles lavés, puis rangés dans une boîte fermée. Le lendemain, nous poserions le gel derrière le meuble, loin des zones de préparation, avec un schéma collé à l’intérieur de la porte.' },
      { t: 'Imaginons : « Ma mère ne voit plus très bien »', x: 'Une fille s’inquiète de points noirs dans le placard de sa mère. Le technicien viendrait à une heure choisie avec elle, déplacerait lui-même les objets légers et vérifierait les médicaments rangés dans la cuisine. Le rapport partirait aux deux, avec l’accord de l’habitante.' },
      { t: 'Imaginons : « Le chat joue avec quelque chose »', x: 'Sous la gamelle, trois petites blattes. Les croquettes en libre-service nourrissent tout le monde. Nous conseillerions des repas à heures fixes et un bol surélevé, puis placerions l’appât dans des fentes que la patte ne peut atteindre. Le chat retrouverait sa cuisine, et ses propriétaires leur calme.' },
      { t: 'Imaginons : « La boulangerie ouvre à sept heures »', x: 'Un boulanger voit des insectes près de la chambre de pousse. Farine, chaleur et humidité sont réunies. Le traitement serait calé entre deux fournées, ingrédients couverts, avec une attention pour les roulettes et le dessous des pétrins. Le registre commencerait dès cette visite.' },
      { t: 'Imaginons : « Sur la péniche, tout est encastré »', x: 'Une cuisine de bateau occupe quelques mètres et cache une grande quantité de vides. Nous partirions du réfrigérateur, puis suivrions l’alimentation en eau jusqu’à la cale. Gel en petits points, vapeur limitée aux surfaces adaptées, et plan remis à l’occupant pour qu’il retrouve chaque emplacement.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards et budget du foyer dans le 15e : ce qui revient au locataire, au bailleur, à l’immeuble',
    paras: [
      'Dans le 15e, **79 021** résidences principales sont occupées par des locataires et **40 213** par leur propriétaire (Insee). Pour les premiers, la loi du 6 juillet 1989 prévoit un logement remis **exempt de toute infestation d’espèces nuisibles et parasites**. Un foyer qui découvre des cafards peu après son arrivée a donc intérêt à l’écrire au bailleur sans tarder, avec des photos datées et une demande claire de traitement.',
      'Lorsque l’occupant a introduit la colonie par un appareil ou laissé la situation s’installer, une participation peut lui être demandée. Mais un voisin infesté, une gaine ouverte ou une cave commune racontent une autre histoire. Dans ce cas, c’est le **syndic** ou le bailleur de l’immeuble qui coordonne. La désinsectisation des parties communes fait partie des **charges récupérables**, selon service-public.fr.',
      'Une personne âgée ou un parent débordé n’a pas à mener seul ces échanges. Un proche peut l’aider à rédiger le courrier. L’**ADIL** répond gratuitement aux questions sur le bail, et le **conciliateur de justice** peut réunir les deux parties sans imposer de décision. Gardez le paiement du loyer et le dossier des cafards séparés : mélanger les deux fragilise votre position.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-cafards pour un deux-pièces du 15e ?', a: 'Il est proposé **dès 120 € TTC**, comme pour un studio. C’est le format de logement le plus répandu de l’arrondissement. Pour trois pièces ou plus, une boutique ou une péniche, nous préparons un devis gratuit. Les éléments qui font varier le prix figurent dans [nos tarifs](/tarifs/cafards).' },
    { q: 'Le traitement est-il compatible avec un bébé qui marche à quatre pattes ?', a: 'Oui, à condition de le préparer. Nous plaçons le gel dans des vides fermés, jamais sur un sol ou une plinthe accessible, et nous vous montrons chaque point. Lavez les mains et les jouets comme d’habitude. Si une pulvérisation est nécessaire, l’enfant doit être absent pendant le délai indiqué, puis la pièce est aérée.' },
    { q: 'Mes parents âgés doivent-ils vider toute leur cuisine ?', a: 'Non. Demandez-leur seulement de dégager le dessous de l’évier s’ils le peuvent. Le technicien fait le reste avec leur accord et remet les objets à leur place. Signalez un appareil médical, une difficulté d’audition ou un horaire de soins : la visite sera organisée autour de ces contraintes.' },
    { q: 'J’habite une tour du Front de Seine : que faire si plusieurs étages sont touchés ?', a: 'Prévenez le gestionnaire de la tour en citant les étages connus, sans divulguer de noms. Demandez un contrôle de la gaine et du local à déchets. Nous pouvons traiter votre logement sans attendre, puis poursuivre dans les autres lorsque leur accès est organisé. Un compte rendu par étage évite les oublis.' },
    { q: 'Y a-t-il des cafards dans les marchés et boutiques de la rue du Commerce ?', a: 'Nous n’avons aucune donnée qui permette de le dire, et la densité de commerces n’est pas une preuve. Pour vos courses, le réflexe utile est le même partout : regardez le carton, videz-le près de la porte et jetez-le plié. Un commerçant inquiet peut nous demander un contrôle discret.' },
    { q: 'Intervenez-vous sur les péniches du port de Javel ou de Grenelle ?', a: 'Oui, pour les péniches habitées. Précisez l’emplacement, les conditions d’accès au quai et la ventilation à bord. La cuisine, les cales accessibles et le passage des tuyaux sont examinés en priorité. Nous choisissons des techniques adaptées à un volume réduit et laissons un plan des emplacements traités.' },
    { q: 'Mon chien ou mon chat risque-t-il de manger le gel ?', a: 'Nous faisons tout pour l’éviter : l’appât est déposé en quantité réduite dans des fentes, derrière des caches ou sous des appareils. Montrez-nous les endroits où votre animal dort et mange. S’il en avalait malgré tout, contactez un vétérinaire avec le nom du produit inscrit sur notre attestation.' },
    { q: 'Ma boulangerie du 15e doit-elle fermer pour être traitée ?', a: 'Pas nécessairement. Un gel appât se pose hors production, aliments protégés et surfaces libérées. Une action plus large peut demander un arrêt limité, annoncé avant. Nous fixons l’horaire selon vos fournées. Le règlement européen 852/2004 vous demande aussi une prévention suivie, que notre registre aide à documenter.' },
    { q: 'Pourquoi les cafards sortent-ils la nuit, quand je prépare un biberon ?', a: 'Parce que l’obscurité et le calme leur conviennent pour chercher eau et nourriture. Votre lumière les surprend. Notez l’heure et la direction de leur fuite. Couvrez les ustensiles du bébé et essuyez l’eau autour de l’évier avant de vous recoucher. En voir en plein jour peut indiquer une colonie plus importante.' },
    { q: 'Les blattes peuvent-elles déclencher l’asthme de mon enfant ?', a: 'Elles produisent des **allergènes** capables d’aggraver un asthme chez une personne sensible. Seul un médecin peut dire si c’est le cas de votre enfant. De votre côté, retirez les débris avec un chiffon humide et évitez les aérosols. De notre côté, nous privilégions l’appât et indiquons les précautions avant la visite.' },
    { q: 'Le froid de l’hiver parisien va-t-il régler le problème ?', a: 'Non. Les jeunes blattes germaniques ne deviennent pas adultes sous **15 °C** (université Rutgers), mais une cuisine habitée est plus chaude que cela. Couper le chauffage vous gênerait bien avant elles. Mieux vaut traiter tout de suite et profiter de l’hiver pour vérifier joints et siphons.' },
    { q: 'Combien de temps faut-il garder les pièges après le traitement ?', a: 'Conservez-les au moins jusqu’au contrôle prévu, puis gardez-en un sous l’évier. Les œufs d’une capsule germanique se développent pendant **environ trente jours**, donc une naissance tardive reste possible. Une photo hebdomadaire permet de comparer. Un piège vide plusieurs semaines de suite est une bonne nouvelle mesurable.' },
    { q: 'Peut-on cuisiner le soir de l’intervention ?', a: 'Oui après un simple passage au gel, si le technicien ne donne pas de consigne contraire. Lavez votre plan de travail, mais laissez les points d’appât intacts. Après une pulvérisation, respectez d’abord la durée d’absence et l’aération. Nous vous indiquons quelle surface nettoyer et laquelle laisser tranquille.' },
    { q: 'Que dire à la nounou ou à l’aide à domicile ?', a: 'Dites-lui la vérité, simplement. Indiquez l’emplacement des appâts, les surfaces à ne pas laver et le numéro à appeler si elle voit un insecte. Nous pouvons rédiger une courte fiche. Cela évite qu’elle utilise une bombe ou retire les pièges en croyant bien faire.' },
    { q: 'Un hôtel proche de la porte de Versailles peut-il prévoir un contrôle avant un salon ?', a: 'Oui. L’Insee recense **107 hôtels** dans le 15e. Un passage planifié dans les offices, les cuisines et une sélection de chambres permet de corriger un problème avant l’arrivée des visiteurs. Nous intervenons discrètement, aux heures choisies, et remettons un registre par étage.' },
    { q: 'Travaillez-vous dans les Ehpad et résidences seniors du 15e ?', a: 'Oui, les Ehpad font partie des établissements que nous traitons. La direction valide les zones, les horaires et l’information des familles. Nous évitons les temps de repas, prenons en compte les résidents désorientés et n’installons aucun appât à portée de main. Chaque unité dispose de son propre relevé.' },
    { q: 'Pouvez-vous venir en urgence un samedi soir dans le 15e ?', a: 'Oui, au même tarif qu’en semaine. Téléphonez au **07 68 07 72 19** en précisant l’**urgence** : cuisine de restaurant, bébé, personne fragile, dizaines d’insectes. Nous vous donnons le premier créneau disponible et les gestes à faire en attendant, sans vous vendre de produit au téléphone.' },
    { q: 'Mes enfants veulent aider : que peuvent-ils faire sans manipuler de produit ?', a: 'Confiez-leur le carnet : date, pièce, dessin de l’insecte. Ils peuvent aussi vérifier que les paquets de biscuits sont refermés. En revanche, aucun enfant ne doit toucher un piège, une capsule d’œufs ou un appât. Les adultes manipulent, les plus jeunes observent : chacun participe à sa façon.' },
    { q: 'Vos techniciens vont-ils dans les 7e, 14e, 16e et 6e arrondissements ?', a: 'Oui. Suivez le lien de votre adresse : [cafards à Paris 7e](/cafards/paris-7), [14e](/cafards/paris-14), [16e](/cafards/paris-16) ou [6e](/cafards/paris-6). Pour Issy-les-Moulineaux, Vanves et Malakoff, consultez [les Hauts-de-Seine](/cafards/hauts-de-seine). Les autres arrondissements sont sur [cafards à Paris](/cafards/paris).' },
    { q: 'Peut-on demander un avis avant de prendre rendez-vous ?', a: 'Oui, c’est même la meilleure façon de commencer. Envoyez une photo par WhatsApp avec la taille du logement et la composition du foyer. Si ce n’est pas un cafard, nous vous le disons. Si c’en est un, vous recevez une estimation. Notre numéro est le **07 68 07 72 19**, le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P15,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 15e (75015) : l’aide-mémoire à coller sur le réfrigérateur',
      points: [
        '**Studio ou deux-pièces** : dès 120 € TTC. Plus grand : devis gratuit ([tarifs](/tarifs/cafards)).',
        '**Bébé, animal, personne asthmatique** : à signaler dès le premier message.',
        '**Parents âgés** : pas de grand déménagement de cuisine à prévoir.',
        '**Tour ou résidence** : votre logement d’un côté, les parties communes avec le gestionnaire.',
        '**Boulangeries, restaurants, hôtels** : passage calé sur l’activité, registre fourni.',
        '**Péniches habitées** : visite adaptée au volume et aux accès du quai.',
        '**Numéro à garder** : 07 68 07 72 19, 7 jours sur 7, garantie d’un an.',
      ],
    },
    barometre: 'Les données sur les foyers proviennent de l’Insee et ne mesurent pas le nombre de blattes. Les durées et les seuils cités viennent de travaux universitaires et d’encyclopédies. Vous trouverez nos méthodes sur la page [traitement des cafards et blattes](/services/cafards-blattes), et le calendrier des naissances dans [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Plus bas, nos photos de chantier montrent le travail réel d’un technicien. Pour savoir si un tout petit insecte est bien une blatte, commencez par [reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Un traitement anti-cafards qui respecte la vie du foyer : nos choix dans le 15e',
      intro: 'Chaque technique a une contrainte pour les habitants. Nous la donnons en même temps que son intérêt, pour que vous puissiez choisir avec nous.',
      items: [
        { t: 'Gel appât : peu de dérangement, un peu de patience', x: 'La famille reste chez elle, les blattes viennent se nourrir et la colonie diminue en une semaine ou davantage. En échange, il faut renoncer aux aérosols et ne pas frotter les endroits indiqués. C’est notre premier choix pour un logement habité.' },
        { t: 'Pulvérisation ciblée : pour les cas lourds, avec une absence', x: 'Elle répond à une présence forte ou à des refuges profonds. Un professionnel **Certibiocide** l’applique dans des zones précises. Le foyer sort pendant la durée prescrite, animaux compris, puis aère. Nous n’en faisons pas un réflexe.' },
        { t: 'Vapeur sèche : sans insecticide, au contact seulement', x: 'La chaleur agit sur les adultes, les jeunes et les capsules qu’elle touche. Elle est précieuse près d’une chaise haute ou d’un plan de travail. Elle demande un temps de séchage et n’atteint pas une colonie cachée derrière un mur.' },
        { t: 'Petites réparations : durables, mais au bon moment', x: 'Refaire un joint, ajuster une plinthe, refermer le tour d’un tuyau. Ces gestes réduisent les refuges et l’humidité. Nous les conseillons après la baisse de la colonie et disons lesquels relèvent d’un plombier ou du bailleur.' },
        { t: 'Remèdes de famille : à remettre à leur place', x: 'Vinaigre, laurier et bicarbonate n’éliminent pas une colonie installée. Le vinaigre nettoie, c’est déjà bien. Nous faisons le tri entre ménage et traitement dans [cafards : remèdes maison, acide borique et bicarbonate](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à l’écoute des foyers du 15e : six engagements concrets',
      items: [
        { t: 'Parler à tout le monde', x: 'Un enfant, un aîné ou un gérant n’attend pas la même explication. Nous prenons le temps d’adapter les mots et les consignes.' },
        { t: 'Ne pas juger la cuisine', x: 'Une blatte peut entrer dans un logement impeccable. Nous cherchons un passage et une ressource, pas un coupable.' },
        { t: 'Montrer les emplacements', x: 'Chaque point de gel vous est indiqué. Vous savez où ne pas laver et où ne pas laisser jouer un enfant.' },
        { t: 'Écrire le prix et les limites', x: 'Le devis dit ce qui est compris, ce qui ne l’est pas et ce qui dépend du syndic. Aucune surprise au moment de payer.' },
        { t: 'Employer des produits homologués', x: 'Nos techniciens ont le **Certibiocide**, respectent les doses et consignent le nom des produits sur l’attestation.' },
        { t: 'Répondre après la visite', x: 'Une question le lendemain, un insecte la semaine suivante : le même numéro reste valable, et la garantie d’un an s’applique.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien dans le 15e : une tâche pour chacun, des erreurs pour personne',
      faire: [
        'Ranger **biberons et tétines** dans une boîte fermée.',
        'Servir l’animal à **heures fixes** et retirer la gamelle.',
        'Passer un chiffon sous la **chaise haute** chaque soir.',
        'Plier et sortir les **cartons de courses**.',
        'Tenir un **carnet d’observations** avec la date et la pièce.',
      ],
      eviter: [
        'Vaporiser un produit près d’un **berceau**.',
        'Laisser un enfant ramasser une **capsule d’œufs**.',
        'Déplacer seul un **réfrigérateur lourd**.',
        'Stocker des **croquettes ouvertes** au sol.',
        'Accuser le **voisin** avant d’avoir comparé les pièges.',
      ],
      note: 'Vous en voyez dans une chambre d’enfant ? Lisez [pourquoi un cafard entre dans la chambre](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'Dans le 15e, **69 421** résidences principales sur 124 797 ont une ou deux pièces, et le prix de départ correspond aux deux plus petits formats. La présence d’enfants ou d’un animal change surtout la façon de poser les appâts : signalez-la, le devis gratuit en tiendra compte dès le départ.',
    garantie: {
      titre: 'Un cafard revient chez vous ? Un an de garantie pour toute la maisonnée',
      paras: [
        'Prévenez-nous avec une photo, la date et la pièce. Si l’insecte réapparaît dans une zone traitée pendant l’année de **garantie**, nous revenons vérifier et reprenons le traitement nécessaire. N’utilisez pas de bombe entre-temps : elle fausserait le contrôle et gênerait l’appât.',
        'Le quotidien du foyer nous aide à comprendre. Un réfrigérateur offert par un cousin, des vacances, une nouvelle nounou, des travaux chez le voisin : dites-le-nous sans crainte. Si la cause se trouve dans une partie commune, notre rapport vous permettra d’alerter le **bailleur** ou le **syndic** avec des éléments précis.',
      ],
    },
    pros: {
      titre: 'Boulangers, restaurateurs, hôteliers, Ehpad du 15e : un plan contre les cafards pour vos équipes',
      intro: 'Ici, la maisonnée s’appelle une équipe. Le règlement européen 852/2004 impose des procédures aux métiers de l’alimentation ; leur réussite dépend de gestes connus de tous.',
      items: [
        { t: 'Boulangeries et commerces alimentaires', x: 'Farine, chaleur, livraisons matinales : nous fixons des points de contrôle que l’équipe peut vérifier en ouvrant le rideau.' },
        { t: 'Restaurants', x: 'Plonge, cuisson, bar, réserve : une personne référente, des pièges numérotés et une attestation classée avec les relevés de température.' },
        { t: 'Hôtels', x: 'Pour **7 704 chambres** recensées par l’Insee, chaque signalement doit suivre la même route : femme de chambre, réception, contrôle, trace écrite.' },
        { t: 'Ehpad, foyers et bureaux', x: 'Repas, soins, réunions : nous adaptons l’heure et la méthode. Les consignes sont transmises aux équipes de jour et de nuit.' },
      ],
    },
    prevention: {
      titre: 'Une semaine ordinaire sans cafards dans le 15e : les petits rendez-vous du foyer',
      items: [
        { t: 'Lundi, le tour des paquets', x: 'Céréales, biscuits, farine : ce qui est entamé passe dans une boîte. Les enfants peuvent coller les étiquettes.' },
        { t: 'Mercredi, le dessous de la table', x: 'Après le goûter, un passage d’aspirateur sous la chaise haute et le canapé retire une bonne réserve de nourriture.' },
        { t: 'Vendredi, l’évier au sec', x: 'Essuyez la cuve, regardez le tuyau, touchez le fond du meuble. Une trace humide mérite un joint neuf, pas une seconde éponge.' },
        { t: 'Samedi, le retour des courses', x: 'Les emballages restent près de la porte. Un coup d’œil aux replis, puis direction le bac de tri, sans attendre lundi.' },
        { t: 'Dimanche, le piège', x: 'Regardez-le, datez-le, remplacez-le s’il est poussiéreux. C’est le rendez-vous le plus court de la semaine et le plus instructif.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 15e (75015) : quand la cuisine n’est plus à vous',
      paras: [
        'Un parent qui n’ose plus préparer un repas, un aîné qui dort mal, un restaurateur qui attend quarante couverts : l’**urgence** ne se mesure pas seulement au nombre d’insectes. Dites-nous ce que vous vivez au **07 68 07 72 19**. Nous répondons sept jours sur sept, soirée comprise.',
        'Notre **exterminateur** vient de Saint-Maurice avec de quoi agir dès la première visite. Il sécurise la zone des repas, traite les refuges trouvés et vous laisse des consignes écrites, simples à suivre. Si un second passage est prévu au devis, sa date est convenue avec vous.',
      ],
    },
    mairieNote: 'La mairie du 15e oriente les habitants mais n’envoie pas de technicien dans les logements. Contactez d’abord le **propriétaire** ou le **syndic**. Si un proche fragile vit dans un logement que l’inaction laisse se dégrader, demandez à la Ville de Paris quel service traite les signalements d’insalubrité et joignez vos courriers datés.',
  },
}

export default fiche
