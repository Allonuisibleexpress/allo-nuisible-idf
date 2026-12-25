// Mites à Mantes-la-Jolie (25/12/2026). Angle : huit regards. Les secteurs du Val Fourré portent des noms de métiers (peintres, médecins, explorateurs, aviateurs, musiciens, inventeurs, écrivains, physiciens) : on emprunte le regard de chacun pour trouver et traiter les mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/mantes-la-jolie.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78361', 'Mantes-la-Jolie')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Au Val Fourré, les secteurs s’appellent les Peintres, les Médecins, les Explorateurs, les Aviateurs, les Musiciens, les Inventeurs, les Écrivains et les Physiciens. À Mantes-la-Jolie, nous leur empruntons huit façons de regarder une infestation de mites : la couleur, le signe, le recoin, la vue d’en haut, le rythme, l’outil, la trace écrite et la température.',
  societe: {
    titre: 'Société de désinsectisation à Mantes-la-Jolie (78200) : huit regards sur vos mites',
    paras: [
      'Le **peintre** note deux teintes sur l’aile, gris clair puis cuivre : c’est la mite alimentaire. Une seule teinte dorée : c’est la mite des vêtements. L’**explorateur** cherche où elles vivent. Le **physicien** choisit entre la chaleur et le froid. Notre **société de désinsectisation** réunit ces compétences dans une même visite, parce qu’un seul point de vue laisse toujours un angle mort, et que les larves ont le goût des angles morts.',
      'La ville compte **43 526 habitants** sur **9,43 km²** (Insee). D’après Wikipédia, elle s’est étirée d’est en ouest, du centre-ville au Val Fourré, entre la Seine et les voies ferrées, et plus de huit logements sur dix y sont des appartements. Une cuisine y partage donc un mur, un palier ou une gaine avec d’autres. À **Gassicourt**, au contraire, le pavillon ajoute un jardin, un abri, un sous-sol. Les insectes sont les mêmes, l’itinéraire de recherche non.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice et gagnent Mantes par l’A13, sept jours sur sept, au même prix le samedi. Leur premier service est quelquefois de vous détromper : des insectes bruns qui détalent sous l’évier relèvent de la page [cafards à Mantes-la-Jolie](/cafards/mantes-la-jolie), et de minuscules sauteurs dans le tapis de la page [puces à Mantes-la-Jolie](/puces/mantes-la-jolie).',
    ],
  },
  chiffres: [
    { valeur: '43 526', texte: 'habitants à Mantes-la-Jolie sur 9,43 km², soit 4 613 au km² : une ville où les cuisines se touchent.', source: GEO },
    { valeur: '28 °C', texte: 'la température à laquelle les larves de la mite des vêtements se développent le mieux, facile à approcher derrière un radiateur.', source: WIKI_TINEOLA },
    { valeur: '300 jours', texte: 'c’est la durée maximale d’un cycle de mite alimentaire quand les conditions sont mauvaises, contre 30 quand elles sont bonnes.', source: WIKI_EN_PLODIA },
    { valeur: '25 jours', texte: 'suffisent dans les meilleures conditions, d’après l’université du Kentucky : moins d’un mois entre deux générations de papillons.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Mantes-la-Jolie : quel regard pour quel quartier ?',
    intro: 'Wikipédia distingue quatre secteurs : le centre-ville, dense et commerçant, Gassicourt, pavillonnaire, le Val Fourré, grand ensemble, et les Hautes Garennes, au bord du fleuve. Nous y ajoutons les abords de la gare, et nous confions chaque secteur au regard qui lui convient le mieux.',
    zones: [
      {
        nom: 'Le centre-ville, l’affaire de l’explorateur',
        texte: 'Rues anciennes d’un côté, immeubles de la reconstruction de l’autre : le **centre-ville** juxtapose deux façons de bâtir. Une maison ancienne se prête à l’exploration, avec ses placards sous l’escalier, ses planchers et ses caves. Un tapis de laine oublié dans un réduit, une boîte de semoule tombée derrière un coffrage sont des terres inconnues pour vous, pas pour les larves. Nous avançons lampe en main, sans tenir un seul recoin pour déjà vu.',
        photo: photoVille('mantes-la-jolie', 'maisons-anciennes.jpg', 'Petite place bordée de maisons enduites à volets gris-vert et d’une grange à portail rouge, à Mantes-la-Jolie', 'Des **maisons anciennes** de Mantes-la-Jolie : sous un escalier ou derrière un coffrage, un paquet perdu de vue nourrit des mites.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78)_Rue_Baudin_494.jpg'),
      },
      {
        nom: 'Le Val Fourré, l’affaire de l’aviateur',
        texte: 'Construit à partir des années 1960, le **Val Fourré** est un grand ensemble de logements. Vu d’en haut, le plan s’éclaire : des cuisines superposées, des gaines continues, des paliers communs. Et chez vous aussi, il faut prendre de l’altitude. Les larves de mite alimentaire filent leur cocon au plafond et sur le dessus des meubles, que l’on ne voit jamais depuis le sol. Un escabeau et une lampe apprennent plus qu’un quatrième nettoyage du plan de travail.',
        photo: photoVille('mantes-la-jolie', 'val-fourre.jpg', 'Des immeubles du quartier du Val Fourré à Mantes-la-Jolie', 'Le **Val Fourré** : dans une cuisine d’immeuble, le dessus des meubles et l’angle du plafond sont les premiers endroits à survoler.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_Val_Fourre01.jpg'),
      },
      {
        nom: 'Gassicourt, l’affaire du peintre',
        texte: 'Ancien village réuni à Mantes en 1930, **Gassicourt** associe des maisons bourgeoises et des pavillons. Le peintre y travaille la nuance : une crotte de larve prend la teinte du tapis, un cocon se confond avec le plâtre, un papillon doré disparaît sur un parquet clair. Regardez sous une lumière rasante plutôt que de face, les reliefs apparaissent. N’oubliez pas la palette du garage, où un sac de graines et un paquet de croquettes attendent rarement seuls.',
        photo: photoVille('mantes-la-jolie', 'villa-tourelle.jpg', 'Villa à bandeaux de brique et toits d’ardoise ornés de lambrequins, derrière un mur de meulière, à Mantes-la-Jolie', 'Une **villa mantaise** en brique et meulière : dans une maison, crottes et cocons se fondent dans les teintes du tapis ou du plâtre.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78)_Rue_Castor_509.jpg'),
      },
      {
        nom: 'Les abords de la gare, l’affaire du musicien',
        texte: 'Autour de la **gare**, résidences et commerces de passage vivent au rythme des trains. Le musicien, lui, écoute celui des insectes. Un premier vol, un silence de plusieurs semaines, un second vol plus fourni : voilà une génération qui en a remplacé une autre. Prendre ce silence pour une fin serait une erreur, surtout en location, où il vaut mieux prévenir tôt. Dites-nous les dates des deux vols, l’intervalle parle de lui-même.',
        photo: photoVille('mantes-la-jolie', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Mantes-la-Jolie', 'La **gare de Mantes-la-Jolie** : entre deux vols de papillons, quelques semaines de calme ne signifient pas que l’infestation est finie.', 'Tomtom24', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_sncf_mantes_la_jolie.JPG'),
      },
      {
        nom: 'Les bords de Seine et les Hautes Garennes, l’affaire du physicien',
        texte: 'Le long du fleuve, des quais du centre aux **Hautes Garennes**, une cave proche de l’eau peut être fraîche en été et un appartement neuf très chaud en hiver. Or la température commande tout. Le papillon de la mite alimentaire demande environ **20 °C** pour sortir, et une pièce tiède accélère les larves de la penderie. Descendre un manteau dans un sous-sol frais ralentit l’insecte, sans l’éliminer. Seul un vrai gel, long et contrôlé, y parvient pour un textile.',
        photo: photoVille('mantes-la-jolie', 'quai-cordeliers.jpg', 'Le quai des Cordeliers à Mantes, bordé d’arbres au-dessus de la Seine', 'Le **quai des Cordeliers** : un sous-sol frais ralentit les mites sans les éliminer, contrairement à un froid négatif prolongé.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quai_des_Cordeliers_%C3%A0_Mantes.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Mantes-la-Jolie : quatre images vues par le peintre et par le médecin',
    intro: 'Le premier décrit les couleurs, le second les signes. Ensemble, ils suffisent à poser un nom sur l’insecte. Servez-vous de ces images, puis comparez avec votre propre photo.',
    items: [
      {
        nom: 'Un diptyque gris et cuivre',
        texte: 'Le peintre verrait deux panneaux : le premier **gris clair**, collé au corps, le second **cuivré**, vers la pointe. Rien de tel chez la mite des vêtements. Nommée pyrale des fruits secs, la **mite alimentaire** adulte ne vit pas pour manger, mais pour se reproduire. Ses œufs, entre cent et trois cents, sont confiés aux provisions.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vivante : un diptyque gris et cuivre, posé à plat contre une paroi.' },
      },
      {
        nom: 'Une nature morte dans le placard',
        texte: 'Le médecin constate le décès, puis cherche ce qui reste vivant autour. Un corps sec aux couleurs éteintes, d’accord, mais y a-t-il des **fils tendus** dans le riz ? Des grains qui tiennent ensemble ? Une larve pâle, rosée peut-être, de la longueur d’un ongle ? Ces signes-là décident du traitement, pas le cadavre.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : ce sont les signes autour d’elle qui disent si le foyer est actif.' },
      },
      {
        nom: 'Un monochrome doré',
        texte: 'Moins de dix millimètres, un ton unique entre le **blé et l’or**, une manie de filer sous le premier pli venu. La mite des vêtements adulte n’avale rien ; elle dépose quarante à cinquante œufs là où ses larves pourront se nourrir. Vous l’apercevez en décrochant un manteau d’hiver, non en dînant sous la suspension.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un monochrome doré, qui préfère l’ombre d’un ourlet à la lumière du plafonnier.' },
      },
      {
        nom: 'Une toile abîmée',
        texte: 'Examen d’un lainage : surface pelée, trous sans bord net, **filaments de soie**, petits grains assortis à l’étoffe. Diagnostic, des larves de mites, d’autant plus sûr si l’atteinte suit un col ou une couture. Le diagnostic change si vous ramassez des dépouilles velues sans aucune soie. Dans ce cas, c’est l’**anthrène** qu’il faut poursuivre.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine malade** : zone pelée, soie et grains colorés forment un tableau que l’on reconnaît vite.' },
      },
    ],
  },
  local: {
    titre: 'Musiciens, écrivains, inventeurs : comprendre pourquoi les mites durent dans un logement mantais',
    paras: [
      '**Le rythme, vu par le musicien.** Une cuisine chauffée joue sans pause, puisque la mite alimentaire s’y reproduit même en hiver. Selon les conditions, la partition dure d’un à dix mois, avec une cinquantaine de jours pour mesure ordinaire. La penderie joue plus lentement : jusqu’à deux ans pour une génération de mites des vêtements. Un seul nettoyage tombe forcément à un moment du morceau où certains insectes sont hors d’atteinte, dans un œuf ou dans un cocon.',
      '**Le récit, vu par l’écrivain.** Toute infestation a un début : un sac de farine acheté en promotion, un fauteuil récupéré, une couverture rapportée d’une maison de famille. Racontez-nous la semaine qui a précédé le premier papillon, puis les achats, puis les visites. Une ligne suffit parfois à désigner le coupable, alors que la fouille d’une pièce entière n’aurait rien donné.',
      '**Le bricolage, vu par l’inventeur.** Élastique sur un paquet, pince à linge, boîte sans joint, papier collant sous l’étagère : l’ingéniosité ne manque pas, l’étanchéité si. Une jeune larve profite du moindre jour. L’invention qui marche est vieille comme la confiture, c’est le bocal à fermeture hermétique. Côté armoire, c’est une housse réellement close sur un vêtement réellement propre.',
      '**La contagion, vue par le médecin.** Dans un immeuble, une cuisine saine peut recevoir des papillons d’une autre. Ce n’est la faute de personne, l’insecte arrive avec les courses et passe par une porte ouverte. Traiter un seul logement quand deux sont touchés, c’est soigner un frère et renvoyer l’autre dans la même chambre. Quand les signes désignent le voisinage, nous conseillons d’en parler au gestionnaire et de grouper les passages.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Mantes-la-Jolie (78200) : quatre regards, une seule visite',
    etapes: [
      { t: 'Le peintre identifie', x: 'Votre image arrive par WhatsApp. Couleurs, taille, support : nous nommons l’insecte et donnons un tarif, qui part de **120 € TTC** pour une pièce. Au-delà, logement entier ou local de travail, nous rédigeons un devis ([barème des traitements contre les mites](/tarifs/mites)).' },
      { t: 'L’explorateur trouve', x: 'Placards, dessus de meubles, tapis, valises, cave, garage : le technicien progresse vers la source et marque les zones habitées. Rien n’est appliqué avant que la carte soit complète, ou que la zone restante soit bien délimitée.' },
      { t: 'Le physicien traite', x: 'La source est évacuée, les fentes **aspirées**. Suit la **vapeur sèche** pour ce qui résiste à la chaleur, le **froid** pour ce qui ne la supporte pas, et un **insecticide** réservé aux professionnels dans les interstices encore actifs. Provisions, linge et literie restent en dehors du traitement.' },
      { t: 'L’écrivain conclut', x: 'Vous recevez les consignes de rangement et, si vous en avez besoin, une attestation. Un **piège à phéromones** prend note des mâles restants. La garantie couvre **douze mois** et ouvre droit à un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Mantes-la-Jolie (78200) : cinq scènes imaginées',
    cas: [
      { t: 'Scène du sac de semoule', x: 'Situation type en appartement : un grand sac est rangé derrière la porte de la cuisine, ouvert, car on en prend chaque jour. Il se vide lentement et les larves y vivent au fond. Des papillons apparaissent au salon, puis chez les voisins. Il faudrait évacuer le sac, contrôler les provisions restantes et traiter l’angle du plafond.' },
      { t: 'Scène du manteau de laine', x: 'Imaginons un manteau d’enfant gardé pour le suivant, plié avec ses traces de goûter et de sueur. Deux hivers plus tard, il est percé aux poignets. Le petit frère ne le portera pas, mais le contenu entier du carton mérite un examen, pièce après pièce, avant de retourner dans l’armoire traitée.' },
      { t: 'Scène du local associatif', x: 'Un placard à café, des biscuits, du thé, une clé que plusieurs personnes détiennent. Cas de figure banal : personne ne se rappelle qui a ouvert le premier paquet. Nous proposerions un tri complet en présence d’un responsable, un traitement des fentes et des boîtes étanches pour la suite.' },
      { t: 'Scène du pavillon et de ses oiseaux', x: 'À Gassicourt, supposons un propriétaire qui nourrit les mésanges depuis le garage. Les graines s’y conservent dans leur sac de papier. Le papillon de la cuisine naîtrait là, à dix pas de la table. Le bidon à couvercle, puis le traitement des étagères du garage, règleraient ce que trois tris de placard n’ont pas réglé.' },
      { t: 'Scène du commerce alimentaire', x: 'Un sac de pois chiches présente des fils. Faut-il condamner le rayon ? Pas nécessairement. Dans ce scénario, nous ouvririons les lots contigus, écarterions les suspects et traiterions les rayonnages hors des heures de vente, avec un compte rendu pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Location, bailleur social, copropriété : qui prend en charge les mites à Mantes-la-Jolie ?',
    paras: [
      'Un peu moins d’un tiers des ménages mantais, **30,7 %**, possèdent leur logement ; la question se pose donc surtout entre locataire et bailleur. La règle courante est simple : ce qui vient de la vie dans les lieux, provisions ou vêtements, reste à la charge de celui qui y habite.',
      'Il en va autrement d’un logement déjà infesté à l’arrivée. La loi du 6 juillet 1989, dans son **article 6**, impose au bailleur de fournir un logement exempt de toute infestation d’espèces nuisibles et de parasites. Service-public.fr classe ce point dans la décence. Prenez la plume rapidement : une lettre datée, trois photos, la description des placards à l’entrée.',
      'Pour une cave collective, une gaine ou une toiture, adressez-vous au **gestionnaire** ou au syndic. Les dépenses de désinsectisation des parties communes peuvent ensuite entrer dans les charges récupérables. Notre attestation précise l’insecte et l’endroit, ce qui permet au bailleur de trancher ([tout savoir sur la prise en charge des nuisibles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien demander pour un traitement contre les mites à Mantes-la-Jolie ?', a: 'Pour une cuisine ou une penderie, notre tarif commence à **120 € TTC**. Un pavillon de Gassicourt avec garage, un appartement entièrement touché ou un magasin passent par un devis gratuit. Les cas courants sont détaillés dans nos [tarifs mites](/tarifs/mites).' },
    { q: 'J’habite une tour du Val Fourré et des papillons volent chez moi : l’immeuble est-il infesté ?', a: 'Pas forcément. Inspectez d’abord vos provisions, croquettes et décorations sèches comprises. Si tout est sain, prévenez vos voisins immédiats et le bailleur, photos à l’appui. Deux logements traités à la même période valent mieux qu’un appartement traité deux fois.' },
    { q: 'Nous achetons la semoule et la farine en grande quantité : comment les garder sans mites ?', a: 'Répartissez-les dans plusieurs récipients hermétiques au lieu de puiser dans le sac d’origine. Notez la date sur chacun. Si l’un d’eux est contaminé, les autres sont épargnés, et vous le saurez en regardant à travers la paroi.' },
    { q: 'Ma cave du centre-ville est fraîche : un tapis y est-il protégé ?', a: 'Non. La fraîcheur ralentit les larves, elle ne les arrête pas, et l’obscurité leur plaît. Un tapis ne descend que nettoyé, dans une housse close. S’il présente déjà des trous, laissez-le où il est et envoyez-nous une vue de l’envers.' },
    { q: 'Dans mon pavillon de Gassicourt, un nid se trouve sous le toit : que faire ?', a: 'Attendez que les oiseaux l’aient définitivement quitté, puis retirez-le ou faites-le retirer. Ses plumes nourrissent les larves de la mite des vêtements. Nous vérifions pendant la visite si les combles et la chambre du dessous sont atteints.' },
    { q: 'Je cherche un logement près de la gare : comment repérer des mites pendant une visite ?', a: 'Ouvrez un placard de cuisine et regardez l’arête du plafond, les charnières, les trous d’étagère. Des petits fuseaux blanchâtres ou des fils sont des indices. Signalez-les avant de signer et faites-les noter dans l’état des lieux.' },
    { q: 'Mon bailleur demande une preuve d’infestation : que lui envoyer ?', a: 'Un dossier court : une photo de l’insecte, une vue des larves ou des fils, la date de votre entrée et celle de la première observation. Après notre passage, l’attestation ajoute l’espèce, les pièces concernées et la méthode employée.' },
    { q: 'J’ai rapporté une couverture en laine d’un voyage : comment la contrôler ?', a: 'Dépliez-la au jour, passez la main sur les coutures et l’ourlet, cherchez des tubes de soie ou des grains colorés. En cas de doute, un lavage à chaud compatible avec l’étiquette, un nettoyage à sec ou deux semaines de congélation précèdent son arrivée dans l’armoire.' },
    { q: 'Pourquoi les papillons reviennent-ils quelques semaines après un grand nettoyage ?', a: 'Parce que des œufs, des larves ou des cocons ont échappé au tri. Selon la température, il faut moins d’un mois ou plusieurs mois avant que le vol suivant n’apparaisse. Si le retour se répète, la source n’est pas dans le placard nettoyé.' },
    { q: 'Est-ce une bonne idée de chauffer moins pour freiner les mites ?', a: 'Cela peut les ralentir, sans régler le problème. Le papillon de la mite alimentaire sort quand il fait environ 20 °C, soit la température d’une cuisine habitée. Mieux vaut supprimer la nourriture des larves que vivre dans le froid.' },
    { q: 'Les pâtes sèches et les légumes secs sont-ils concernés ?', a: 'Oui, comme le riz, les noix, le cacao, le café ou les épices. Les farines grossières ont leur préférence. Regardez le fond des paquets, là où se dépose une poudre collée : c’est un signe plus fiable que le papillon.' },
    { q: 'Les boîtes en plastique sont-elles aussi sûres que le verre ?', a: 'Oui si elles sont rigides et munies d’un joint. Un film fin ou un sac de congélation mal pressé ne l’est pas. L’important est la fermeture, et le fait de transvaser tout le contenu au lieu de poser le paquet ouvert dans la boîte.' },
    { q: 'Des trous sont apparus dans mon tapis, sous le lit : est-ce une mite ?', a: 'L’endroit correspond bien, car les larves aiment les zones cachées et peu foulées. Soulevez le bord et cherchez de la soie. Si vous voyez plutôt des larves velues ou leurs mues, consultez notre article sur [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement).' },
    { q: 'Mon enfant dort dans une chambre où il y a des mites : est-ce risqué ?', a: 'Ces insectes ne piquent pas et ne sont pas connus pour transmettre une maladie. La mite des vêtements peut provoquer une réaction allergique chez une personne sensible ; parlez-en à un médecin en cas de gêne. Signalez-nous la présence d’un enfant, la méthode en tiendra compte.' },
    { q: 'Un répulsif parfumé éloigne-t-il les mites d’une armoire ?', a: 'Son effet ne se compare pas à un traitement. L’université du Kentucky juge le bois de cèdre rarement efficace, et une odeur ne détruit ni œuf ni larve. Nettoyer, enfermer et traiter les fentes du meuble donnent un résultat, pas parfumer.' },
    { q: 'Peut-on encore employer du paradichlorobenzène contre les mites ?', a: 'Non. Son usage comme biocide est interdit dans l’Union européenne depuis 2008. Si vous trouvez d’anciennes boules dans une valise ou une armoire, retirez-les, ventilez la pièce et ne les réemployez pas sur vos lainages.' },
    { q: 'Comment congeler un vêtement contre les mites ?', a: 'Placez-le propre et sec dans un sac étanche, chassez l’air, puis laissez-le au moins deux semaines entre −18 et −20 °C, durée recommandée par English Heritage. Il doit revenir à température ambiante dans son sac fermé avant d’être déballé.' },
    { q: 'Combien de temps surveiller après le traitement ?', a: 'Gardez les pièges en place plusieurs semaines et relevez-les régulièrement. Des captures qui diminuent puis s’arrêtent sont bon signe. Si une larve vivante réapparaît, contactez-nous : la garantie s’étend sur un an à compter de l’intervention.' },
    { q: 'Allez-vous traiter les mites à Limay ou à Mantes-la-Ville ?', a: 'Oui. Les deux communes touchent Mantes-la-Jolie et disposent de leur page : [mites à Limay](/mites/limay) et [mites à Mantes-la-Ville](/mites/mantes-la-ville). Pour toute autre adresse en Île-de-France, passez par la présentation du [traitement des mites](/services/mites).' },
    { q: 'Que vous dire au téléphone pour gagner du temps ?', a: 'Racontez comme l’écrivain : quoi, où, depuis quand, après quel achat ou quel meuble. Ajoutez ce que vous avez déjà jeté. Notre **exterminateur** vous répond au **07 68 07 72 19** ou sur WhatsApp, et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Mantes-la-Jolie', 'quatre secteurs, Val Fourré et noms de ses quartiers, Gassicourt, Hautes Garennes, types de logements'),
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
      titre: 'Élimination des mites à Mantes-la-Jolie (78200) : l’essentiel en 7 regards',
      points: [
        '**Peintre** : aile grise et cuivrée pour la cuisine, dorée pour la penderie.',
        '**Médecin** : fils, larves, crottes et trous comptent plus que le papillon.',
        '**Explorateur** : le foyer se trouve au bout d’un tiroir, sous un tapis, au garage.',
        '**Aviateur** : le plafond et le dessus des meubles, avant le plan de travail.',
        '**Physicien** : vapeur sèche ou froid, suivant ce que la matière supporte.',
        '**Écrivain** : prix écrit, 120 € TTC au départ pour une pièce ([les tarifs mites](/tarifs/mites)), attestation et garantie d’un an.',
        '**Urgence** : un interlocuteur tous les jours, week-end compris, au même tarif.',
      ],
    },
    barometre: 'L’écrivain cite ses sources, nous aussi : elles se trouvent sous les questions. Pour lire davantage, voici un guide sur [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et un autre sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Ni diptyque ni monochrome ? Votre insecte figure sans doute sur la page [identifier un nuisible en images](/identifier-nuisible), avec les critères pour le reconnaître.',
    methodes: {
      titre: 'Le laboratoire du physicien : quel traitement anti-mites pour quelle matière ?',
      intro: 'Chaud, froid, dépression de l’air, chimie, odeur : cinq principes, un seul but, l’élimination du foyer. Le technicien les combine selon la pièce, l’étoffe et l’ampleur constatée.',
      items: [
        { t: 'La dépression : aspirer', x: 'Le moteur fait le travail le plus ingrat. Suceur plat dans les rainures, brosse sur l’envers des tapis, tube au plafond : œufs, larves et cocons partent dans un sac que l’on sort du logement.' },
        { t: 'La chaleur : la vapeur sèche', x: 'Elle pénètre les joints et les fibres solides sans détremper. Elle agit sur l’instant et ne protège pas ensuite, d’où un traitement continu, sans zone sautée. Une étoffe fragile n’y est jamais soumise d’office.' },
        { t: 'Le froid : la congélation', x: 'Il convient à la laine fine, à la soie, aux plumes. La matière reste intacte, à condition de respecter l’emballage étanche et la durée. Un court séjour ne donne aucune assurance.' },
        { t: 'La chimie : l’insecticide', x: 'Réservée aux fentes, aux dos de meubles et aux plinthes, entre les mains d’un titulaire du Certibiocide. Ni le garde-manger ni la garde-robe n’en reçoivent. Un délai de retour est indiqué quand il s’impose.' },
        { t: 'L’odeur : la phéromone', x: 'Elle attire les mâles sur une plaque engluée. L’expérience mesure la population, elle ne la détruit pas. Nous la gardons pour la phase de contrôle, après le traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Mantes-la-Jolie contre les mites',
      items: [
        { t: 'Un œil exercé', x: 'Les deux mites et leurs sosies sont distingués sur image, sans frais et avant tout déplacement.' },
        { t: 'Une exploration complète', x: 'Appartement, cave, garage ou combles accessibles : nous allons au bout de la carte.' },
        { t: 'Un chiffre écrit', x: 'Le tarif, à partir de 120 € TTC, est fixé au départ et ne varie pas selon l’heure ou le jour.' },
        { t: 'Un choix expliqué', x: 'Vous savez pourquoi la vapeur ici, pourquoi le froid là, et quand un insecticide se justifie.' },
        { t: 'Une venue sobre', x: 'Le véhicule banalisé, sur demande, évite les questions en bas de l’immeuble.' },
        { t: 'Une suite prévue', x: 'Douze mois de garantie, des consignes simples et une attestation pour le bailleur.' },
      ],
    },
    attente: {
      titre: 'Mites à Mantes-la-Jolie, avant le rendez-vous : jouez l’explorateur, pas le chimiste',
      faire: [
        'Inspecter le **haut des meubles** avec le téléphone et sa lampe.',
        'Prendre une photo **avec une pièce de monnaie** pour donner l’échelle.',
        'Isoler chaque aliment suspect dans un **sac fermé**, puis le jeter dehors.',
        'Relever les **dates** des vols de papillons, même approximatives.',
        'Prévenir le **gardien** ou le bailleur si plusieurs logements sont touchés.',
      ],
      eviter: [
        'Mélanger des **produits** en espérant un effet plus fort.',
        'Traiter au hasard une **chambre d’enfant** ou un lit.',
        'Rouvrir un paquet infesté **au milieu** de la cuisine.',
        'Donner des lainages suspects à un **proche** ou à une collecte.',
        'Conclure trop vite après **quelques jours** sans papillon.',
      ],
      note: 'Votre lainage est troué et vous voulez comprendre d’où cela vient ? L’article sur [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) retrace leur parcours, de l’œuf au trou.',
    },
    tarifsIntro: 'À Mantes-la-Jolie, le tarif dépend de l’insecte, des pièces à explorer et des matières à préserver. Nous le fixons sur photo ou par téléphone, et vous l’avez en main avant le départ du technicien.',
    garantie: {
      titre: 'Rappel ou fausse note ? Comment joue la garantie contre les mites',
      paras: [
        'Une fausse note, c’est un papillon isolé sorti d’un cocon oublié, dans les semaines qui suivent. Un rappel, c’est le même air qui recommence : larves neuves, captures en hausse, dégât sur un lainage propre. La première s’observe, le second se signale.',
        'Pendant **une année**, un appel suffit pour rouvrir le dossier. Nous relisons les notes de la première visite, cherchons la zone qui a résisté et programmons un nouveau passage si besoin. Pour que la garantie joue, les provisions restent en récipients étanches et les textiles entrent propres dans l’armoire.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles, santé : les mites chez les professionnels de Mantes-la-Jolie',
      intro: 'Centre commercial du Val Fourré, boutiques du centre, établissements publics : les activités ne manquent pas dans cette ville de services. Un devis précède chaque intervention ([page dédiée aux professionnels](/professionnels)).',
      items: [
        { t: 'Épiceries et supérettes', x: 'Riz, semoule, légumes secs et fruits à coque forment un rayon sensible. Nous contrôlons la réserve et les bas de rayon, puis aidons à retirer les lots atteints.' },
        { t: 'Restaurants et cantines', x: 'La cuisine professionnelle doit maîtriser les nuisibles, règlement (CE) n° 852/2004 à l’appui. Inspection de la réserve sèche, traitement des fentes, attestation pour le contrôle.' },
        { t: 'Établissements de soins et d’accueil', x: 'Lingerie, salle de pause, chambres : chaque zone a ses contraintes. Nous privilégions l’aspiration et la vapeur sèche, à des heures convenues avec l’encadrement.' },
        { t: 'Boutiques de tissus et de prêt-à-porter', x: 'Un rouleau de laine atteint suffit à inquiéter tout l’étal. Nous isolons, examinons, traitons le local, et surveillons ensuite avec des pièges.' },
      ],
    },
    prevention: {
      titre: 'Huit regards, cinq habitudes : garder un logement mantais sans mites',
      items: [
        { t: 'Du peintre : ranger à vue', x: 'Des bocaux transparents montrent leur contenu. Une toile ou un grain collé se remarque avant le premier papillon.' },
        { t: 'De l’aviateur : regarder d’en haut', x: 'Passez un chiffon et l’aspirateur sur le dessus des meubles hauts à chaque changement de saison.' },
        { t: 'Du musicien : tenir le tempo', x: 'Aérer l’armoire, secouer dehors, porter les lainages : un textile que l’on utilise régulièrement est peu exposé.' },
        { t: 'Du médecin : soigner avant de coucher', x: 'Lavage ou nettoyage à sec avant tout rangement long, sans exception pour un vêtement mis une seule fois.' },
        { t: 'De l’écrivain : tenir la liste', x: 'Une page pour ce qui dort à la cave, au garage ou chez un proche. Ce qui est écrit n’est pas oublié.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Mantes-la-Jolie (78200) : quand le tempo s’accélère',
      paras: [
        'Des larves dans le lait en poudre, un rayon de fruits secs à retirer, un tapis précieux qui se défait : ces cas passent devant les autres. Pour une **urgence**, nous sommes disponibles soirs, week-ends et jours fériés, sans que le tarif change.',
        'Un numéro, le **07 68 07 72 19**, et WhatsApp pour les images. L’**exterminateur de mites** qui vous répond donne les premières consignes, propose un traitement et convient d’un horaire avec vous.',
      ],
    },
    mairieNote: 'À Mantes-la-Jolie, la **mairie** n’envoie pas de technicien pour des mites chez un particulier. Contactez votre **bailleur** ou votre **syndic** ; le service d’hygiène de la commune se saisit des logements insalubres, sur signalement.',
  },
}

export default fiche
