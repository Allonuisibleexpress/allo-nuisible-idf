// Mites à Joinville-le-Pont (25/12/2026). Angle : une ville de saisons ; ce qui se referme en octobre et se rouvre en avril (bateaux, réserves, textiles d’extérieur).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/joinville-le-pont.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94042', 'Joinville-le-Pont')
const WIKI_VILLE = wiki('Joinville-le-Pont', 'Haut et Bas, île Fanac, Polangis, logements en 2022, guinguettes')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Joinville-le-Pont vit au rythme de la belle saison : on ouvre la terrasse, on sort le bateau, on range les plaids. Entre deux saisons, les mites travaillent en silence dans ce qui reste fermé. Nous identifions l’espèce, nous rouvrons les bons coffres et nous traitons la cuisine, la penderie ou la réserve.',
  societe: {
    titre: 'Société de désinsectisation à Joinville-le-Pont (94340) : des mites en toute saison',
    paras: [
      'La **Marne** coupe Joinville par le milieu : le Haut à l’ouest, contre le bois de Vincennes, le Bas à l’est, avec Polangis et Palissy. Ses **20 525 habitants** (Insee) se partagent entre **77,5 % d’appartements** et **22,2 % de maisons** en 2022 (Wikipédia). Des villas d’aujourd’hui étaient hier des maisons de week-end, ouvertes l’été et closes l’hiver. Aujourd’hui encore, une pièce, un abri ou une malle fermés six mois de suite suffisent à loger une infestation.',
      'C’est ce sommeil que recherchent les larves de la **mite des vêtements**, tapies dans un plaid, un tapis, un gilet marin. La **mite alimentaire**, elle, ignore le calendrier : donnez-lui une cuisine chauffée et un paquet de flocons, elle se reproduira à Noël comme en juillet. Une **société de désinsectisation** doit donc poser deux questions : quel insecte, et depuis quelle saison ?',
      'Nous venons de **Saint-Maurice**, la commune qui prolonge Joinville vers l’ouest. Techniciens **Certibiocide**, interventions chaque jour de l’année, week-ends de beau temps compris, sans tarif de haute saison. Des larves en forme de petit goupillon dans la laine ? Ce sont celles de l’anthrène, décrites sur la page [anthrènes à Joinville-le-Pont](/anthrenes/joinville-le-pont).',
    ],
  },
  chiffres: [
    { valeur: '22,2 %', texte: 'de maisons individuelles parmi les logements joinvillais en 2022, avec leurs abris, leurs malles et leurs greniers à inspecter.', source: WIKI_VILLE },
    { valeur: '20 525', texte: 'habitants sur 2,29 km², de part et d’autre de la Marne : du pavillon de Polangis à l’appartement du centre.', source: GEO },
    { valeur: '30 à 300 jours', texte: 'l’étendue possible du cycle de la mite alimentaire : un paquet oublié à l’automne peut livrer ses papillons au printemps.', source: WIKI_EN_PLODIA },
    { valeur: '2 ans', texte: 'la durée maximale du cycle de la mite des vêtements : une malle fermée deux étés de suite peut encore être habitée.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Haut, Bas et îles : les mites dans chaque coin de Joinville-le-Pont',
    intro: 'Plutôt qu’une liste de rues, une liste de fermetures : ce que chaque secteur met en sommeil, et ce que l’on y retrouve au réveil.',
    zones: [
      {
        nom: 'Polangis : l’abri de jardin et la malle à plaids',
        texte: 'Le long du **canal de Polangis**, les jardins descendent vers l’eau. Imaginons un abri fermé d’octobre à avril, avec des coussins, des couvertures de terrasse, un tapis de véranda et des graines pour les mésanges. Les deux espèces de mites peuvent s’y suivre : l’une dans la laine, l’autre dans le sac de graines. Au premier apéritif dehors, le plaid sortirait en dentelle. Nous traitons l’abri vide, étagères et planches comprises.',
        photo: photoVille('joinville-le-pont', 'canal-de-polangis.jpg', 'Les jardins au bord du canal de Polangis', 'Le **canal de Polangis** : si plaids et graines passent l’hiver dans le même abri de jardin, c’est là que nous commençons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Polangis_vu_depuis_Quai_Polangis_-_Joinville-le-Pont_(FR94)_-_2021-02-04_-_1.jpg'),
      },
      {
        nom: 'Palissy : les maisons à lucarnes et leurs chambres d’amis',
        texte: 'De l’autre côté de l’avenue du Général-Gallieni, encore des pavillons. La **chambre d’amis** y mérite un détour : lit fait, armoire pleine de ce qui ne va nulle part, chauffage réduit, volets mi-clos. Personne n’y entre pendant des mois. La mite des vêtements ne trouvera pas meilleure adresse dans la maison. Vérifiez l’édredon, le tapis de descente de lit et le manteau de mariage.',
        photo: photoVille('joinville-le-pont', 'maisons-lucarnes-persiennes.jpg', 'Deux maisons jumelles avec lucarnes, persiennes ajourées et tuiles', 'Des **maisons à lucarnes** de Joinville : la chambre d’amis, fermée des mois, est un refuge pour la mite des vêtements.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Joinville-le-Pont_(94)_Maisons_585.jpg'),
      },
      {
        nom: 'L’île Fanac et le port : cabines, coffres et équipets',
        texte: 'On oublie qu’un **bateau** est un logement miniature. Couvertures de laine, coussins, paquets de pâtes et de biscuits y restent d’une sortie à l’autre, dans des coffres étroits. Le volume est petit, l’infestation y est vite générale. Sur le **port de plaisance** comme sur l’île, il faut débarquer textiles et vivres, puis aspirer chaque coffre. Un appareil à vapeur convient bien aux recoins vernis, après essai.',
        photo: photoVille('joinville-le-pont', 'port-de-plaisance.jpg', 'Des bateaux à quai dans le port de plaisance de Joinville', 'Le **port de plaisance** : à bord, une couverture de laine et un paquet de biscuits oubliés suffisent aux deux mites.', 'Lecheminlu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Port_de_plaisance.jpg'),
      },
      {
        nom: 'Les quais et leurs restaurants : la réserve entre deux saisons',
        texte: 'Les guinguettes et les tables du bord de l’eau s’animent surtout aux beaux jours. L’hiver, un fond de farine, de riz ou de chapelure peut rester en étagère. À la réouverture, un film de soie relie les sacs. Pour un exploitant, la visite utile se place **avant la première commande**, quand la réserve est presque vide et que le traitement ne gêne personne.',
        photo: photoVille('joinville-le-pont', 'pont-de-joinville-marne.jpg', 'Le pont de Joinville enjambant la Marne', 'Le **pont de Joinville** : près des quais, les réserves des restaurants se contrôlent avant l’ouverture de la saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Joinville_-_Joinville-le-Pont_(FR94)_-_2021-02-07_-_1.jpg'),
      },
      {
        nom: 'Joinville-le-Haut : appartements du centre, de Vautier et des Canadiens',
        texte: 'Autour de la gare du **RER A** et de la mairie, l’appartement reprend l’avantage. Pas d’abri ni de coffre, mais un rythme de vie : départ le vendredi, vacances, cuisine au repos. La **mite alimentaire** profite de ces absences dans un logement qui reste tiède. En lisière du bois de Vincennes, un nid sur un rebord ou sous une toiture ajoute parfois la mite des vêtements au tableau.',
        photo: photoVille('joinville-le-pont', 'eglise-saint-charles-borromee.jpg', 'Le clocher d’ardoise de l’église Saint-Charles-Borromée à côté d’un immeuble', 'L’**église Saint-Charles-Borromée** et ses immeubles voisins : une cuisine chauffée et vide pendant les congés profite aux mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Charles_Borrom%C3%A9e_Joinville_Pont_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Les deux mites de Joinville-le-Pont, à reconnaître au premier coup d’œil',
    intro: 'Au bord de l’eau, d’autres papillons entrent par les fenêtres ouvertes le soir. Avant de vider vos placards, vérifiez que le vôtre figure bien parmi ces portraits.',
    items: [
      {
        nom: 'La mite alimentaire, active douze mois sur douze',
        texte: 'Son manteau est en deux pièces : **gris pâle** sur les épaules, **cuivre** sur le reste. À l’inverse des papillons de nuit du jardin, elle réapparaît le lendemain, au même endroit, même fenêtres fermées. C’est ce retour quotidien qui doit vous alerter. Entre une naissance et la suivante, il peut s’écouler un mois dans une cuisine chaude, bien plus dans un cellier frais.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : si elle revient chaque soir fenêtres closes, elle n’arrive pas du jardin.' },
      },
      {
        nom: 'La même, retrouvée au printemps',
        texte: 'À la réouverture d’un cabanon ou d’une réserve, c’est un petit corps sec que l’on ramasse. Ne concluez pas que l’affaire est close : ses descendants peuvent attendre dans une rainure. Cherchez les **cocons blancs** au sommet des murs, les toiles entre deux sacs, les vers **ivoire à rosés** au creux des grains. S’il y a de la soie, il y a eu des larves.',
        photo: { ...PH_PLODIA, legende: 'Une mite **sèche** découverte à la réouverture : on inspecte alors les rainures et le haut des murs.' },
      },
      {
        nom: 'La mite des vêtements, reine des pièces fermées',
        texte: 'Un trait de lumière dorée qui disparaît quand on tire le rideau. À peine un centimètre, aucune tache, aucune envie de voler vers la lampe. Elle fait ses **40 à 50 œufs** et meurt. Le vêtement que vous portez chaque semaine ne l’intéresse guère : elle cherche le calme, et une maison qui vit par saisons lui en offre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : sans tache, dorée, elle profite des pièces que l’on n’ouvre pas de l’hiver.' },
      },
      {
        nom: 'Le constat, au changement de garde-robe',
        texte: 'Tenez le tricot devant une vitre : la lumière passe là où la larve est passée. Des trous groupés près d’un ourlet, un **fourreau** accroché, un sable coloré qui tombe quand on secoue. Notez quelle saison le vêtement a passée au repos et où : l’adresse du foyer est là, dans la malle, le tiroir ou l’armoire où il attendait.',
        photo: { ...PH_DEGATS, legende: '**Trame rongée** vue de près : le sable foncé est fait de déjections, il confirme la mite des vêtements.' },
      },
    ],
  },
  local: {
    titre: 'Le calendrier des mites à Joinville-le-Pont, trimestre par trimestre',
    paras: [
      '**Janvier à mars.** Dehors, rien ne vole. Dedans, le chauffage maintient la vingtaine de degrés nécessaire au papillon de la mite alimentaire (Wikipédia). Un paquet de farine de châtaigne ouvert pour les fêtes peut donner une première génération avant la fin de l’hiver. C’est aussi la bonne période pour inspecter les combles : les nids sont vides, et leurs **plumes** n’ont pas encore nourri de nouvelles larves.',
      '**Avril à juin.** On rouvre. L’abri, le bateau, la véranda, la réserve du restaurant livrent leurs surprises : coussins dégarnis, sacs reliés par des fils. On range les pulls sans les laver, parce qu’ils n’ont servi qu’une fois, et l’on commet l’erreur de l’année. La transpiration, même légère, attire les larves de la mite des vêtements.',
      '**Juillet à septembre.** Il fait chaud, les logements se vident. Sous un toit de Palissy ou dans un appartement du centre exposé au sud, les larves avancent plus vite. Personne ne les dérange. Les fenêtres ouvertes laissent aussi circuler les papillons d’une cuisine à l’autre. Au retour des congés, ouvrez les placards avant les valises.',
      '**Octobre à décembre.** Le chandail ressort, le trou apparaît. Il date peut-être de juin. Dans le même temps, on fait provision de noix, d’amandes et de chocolat, trois mets de choix pour la mite alimentaire. Décembre est donc un double rendez-vous : celui des dégâts anciens que l’on découvre, et celui des infestations neuves que l’on prépare sans le savoir.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Joinville-le-Pont (94340) : nos quatre étapes, quel que soit le mois',
    etapes: [
      { t: 'Situer dans le temps', x: 'Quand avez-vous vu le premier papillon ? Quand la pièce a-t-elle servi pour la dernière fois ? Avec une photo, ces deux dates nous mettent sur la voie. Vous recevez dans la foulée le prix, **120 € TTC au départ** pour une pièce, ou un devis gratuit s’il y a une maison, un bateau ou un restaurant ([voir les tarifs mites](/tarifs/mites)).' },
      { t: 'Rouvrir ce qui dort', x: 'Malles, coffres, chambre d’amis, abri, dessus de poutre. Nous avançons du lieu le moins visité vers le plus habité, à l’opposé du réflexe habituel. En cuisine, c’est l’inverse : du paquet le plus récent au plus ancien.' },
      { t: 'Interrompre le cycle', x: 'Œufs, larves, cocons, papillons : chaque stade a sa réponse. L’**aspiration** pour ce qui est accessible, la **vapeur sèche** pour les surfaces, le **froid** pour les lainages, un **insecticide** déposé dans les fentes par un technicien certifié quand le reste ne suffit pas. Vivres, vêtements et draps restent en dehors de cette dernière étape.' },
      { t: 'Suivre jusqu’à la saison suivante', x: 'Les **pièges à phéromones** traversent l’hiver avec vous et donnent l’alerte au moindre redémarrage. La **garantie d’un an** a un avantage simple ici : elle couvre les quatre saisons. Une attestation est fournie sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Joinville-le-Pont (94340) : cinq histoires de réouverture',
    cas: [
      { t: 'Le cabanon de Polangis au mois d’avril', x: 'Imaginons quatre coussins, deux plaids, un sac de tournesol. Les papillons s’échappent quand la porte s’ouvre. Tout est sorti sur une bâche, les graines sont jetées sous double emballage, les plaids lavés à chaud, puis les planches sont aspirées et traitées avant l’été.' },
      { t: 'La chambre d’amis avant une visite de famille', x: 'Au moment de faire le lit, l’édredon perd ses plumes par un accroc bordé de soie. Situation type d’une pièce trop tranquille. Nous traitons le sommier, le tapis et l’armoire, et l’édredon part au froid s’il vaut la peine d’être gardé.' },
      { t: 'La réserve d’un restaurant des quais', x: 'Trois semaines avant l’ouverture, des vers dans la semoule. C’est le meilleur moment pour agir : peu de stock, pas de service. Les étagères sont démontées, le traitement des fentes se fait local vide, les pièges sont datés, et les premières livraisons arrivent dans un local propre.' },
      { t: 'Le retour de vacances dans un appartement du Haut', x: 'Trois semaines d’absence, une cuisine à 27 degrés, une dizaine de papillons au plafond. Nous cherchons le paquet entamé en juillet, nous retirons les cocons du haut des murs, et la cuisine redevient utilisable après le traitement.' },
      { t: 'La cabine d’un bateau au port', x: 'Un pull marin troué dans l’équipet, des biscuits filandreux dans le coffre d’à côté. Les deux mites cohabitent dans trois mètres cubes. Débarquement complet, aspiration, traitement à la vapeur, puis des boîtes hermétiques pour la saison à venir.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Joinville-le-Pont : à qui revient la dépense ?',
    paras: [
      'Pour une **maison** que vous possédez, abri et bateau compris, elle est pour vous. Pour une location, on regarde la chronologie : le locataire assume une infestation née de ses provisions ou de ses lainages, pas celle qu’il a trouvée en entrant.',
      'Le texte de référence est l’article 6 de la loi du 6 juillet 1989, qui impose au bailleur un logement indemne d’infestation d’espèces nuisibles et de parasites. Il concerne la maison louée vide comme l’appartement du centre. Attention aux **annexes** : si le bail inclut un cabanon ou une cave, faites-les ouvrir pendant l’état des lieux et mentionnez ce que vous y voyez.',
      'Dans un immeuble, combles et locaux collectifs dépendent de la copropriété, représentée par son **syndic** ; leur désinsectisation peut être répercutée dans les charges. Un restaurateur règle le traitement de sa réserve. Les cas limites sont expliqués dans [nuisibles en location : qui doit payer](/blog/nuisibles-location-copropriete-qui-paie), et notre attestation décrit ce que nous avons constaté.',
    ],
  },
  faq: [
    { q: 'Mes plaids de terrasse ont été mangés dans l’abri, à Polangis : comment les ranger cet hiver ?', a: 'Lavez-les, séchez-les complètement, puis enfermez-les dans un coffre rigide à joint, à l’intérieur de la maison de préférence. L’abri doit d’abord être vidé et traité, sinon les larves restées entre les planches recommenceront. Choisissez pour dehors des textiles synthétiques.' },
    { q: 'Pouvez-vous intervenir sur un bateau au port de plaisance de Joinville ?', a: 'Oui, sur devis, si l’accès au ponton est possible. Nous vous demandons de débarquer vivres et couvertures la veille. Le traitement combine aspiration et vapeur, et un produit seulement dans les interstices, avec un temps d’aération de la cabine avant la prochaine sortie.' },
    { q: 'J’exploite un restaurant au bord de la Marne : quand faire contrôler la réserve ?', a: 'Juste avant de remplir. Une réserve vide se lit d’un coup d’œil et se traite sans déplacer de stock. Un second relevé des pièges à la fermeture de saison complète le dispositif. En cas de découverte en plein été, nous réalisons le traitement après le service.' },
    { q: 'La Marne et l’humidité de l’île Fanac attirent-elles les mites ?', a: 'Non. Ces insectes n’ont besoin ni d’eau ni de berge. Une pièce humide abîme en revanche les emballages en carton et incite à déplacer les lainages sous le toit, où ils sont oubliés. L’humidité agit donc sur vos habitudes, pas sur l’insecte.' },
    { q: 'Ma maison de Palissy est restée fermée une partie de l’année : par où commencer ?', a: 'Par la lumière. Ouvrez les volets, puis soulevez les tapis et retournez les coussins : les adultes de la mite des vêtements s’enfuient, les larves restent dans leur fourreau. Photographiez avant d’aspirer. Nous vous dirons si une pièce ou toute la maison est à traiter.' },
    { q: 'Les papillons du soir, au bord du canal, sont-ils des mites ?', a: 'En règle générale, non : ils viennent du jardin, entrent vers la lampe et disparaissent le lendemain. Une mite alimentaire, elle, se montre aussi en hiver, fenêtres fermées. Attrapez-en un sous un verre et envoyez-nous sa photo, le dessin des ailes tranche.' },
    { q: 'Pour une fête, j’ai loué des costumes en laine : comment éviter de ramener des mites ?', a: 'Examinez les cols et les ourlets avant de les suspendre dans votre penderie. Le plus simple est de les garder dans leur housse, dans une autre pièce, et de les rendre sans tarder. Vos vêtements ne doivent pas toucher ceux du loueur.' },
    { q: 'Venez-vous un dimanche d’été à Joinville, quand les quais sont pleins ?', a: 'Oui, nous adaptons l’heure pour éviter l’affluence. Le tarif ne bouge pas le dimanche ni un jour férié. Indiquez-nous un endroit où décharger le matériel, surtout du côté des quais et de l’île.' },
    { q: 'Quel est le prix pour en finir avec les mites à Joinville-le-Pont ?', a: 'Le premier niveau est à **120 € TTC**, pour une cuisine, une chambre ou un dressing. Une maison avec abri, un bateau ou un restaurant reçoivent un devis gratuit, écrit, avant tout engagement. Le montant ne dépend pas de la saison.' },
    { q: 'Est-ce que l’hiver tue les mites dans un abri non chauffé ?', a: 'N’y comptez pas. Quelques nuits de gel ne valent pas un froid constant : il faut, pour un textile, au moins deux semaines entre −18 et −20 °C. Un hiver francilien ralentit les larves, qui reprennent quand la température remonte.' },
    { q: 'Que faire des noix et des châtaignes ramassées à l’automne ?', a: 'Triez-les, écartez celles qui sont percées et gardez le reste dans un bocal vissé, au frais. Pour un petit lot, quatre jours à −18 °C sont une précaution raisonnable. Un filet suspendu dans la cuisine, si décoratif soit-il, nourrit la mite alimentaire.' },
    { q: 'Une couronne de fleurs séchées peut-elle abriter des larves ?', a: 'Oui. Les épis et les fleurs séchées figurent parmi les sources négligées citées par l’université du Kentucky. Secouez la couronne au-dessus d’une feuille blanche : poussière, grains liés ou petits vers la condamnent. Jetez-la en sac fermé et vérifiez le mur derrière.' },
    { q: 'Mes pulls ont des trous, mais je n’ai jamais vu de papillon : est-ce possible ?', a: 'Tout à fait. L’adulte se cache et vit peu, la larve ne sort pas de son étui. Le trou est alors le premier signe, et il justifie déjà un traitement. Si aucune soie n’est visible, une larve d’anthrène reste envisageable ; la loupe et une bonne photo font la différence.' },
    { q: 'Faut-il laver toute la garde-robe à chaque changement de saison ?', a: 'Lavez ce qui est en matière animale et ce qui a été porté, même une heure. Le coton propre peut attendre. Ajoutez une housse fermée et un passage d’aspirateur au fond de l’armoire : vous aurez supprimé l’odeur de sueur et la poussière qui attirent les larves.' },
    { q: 'À quoi bon un piège si l’on ne voit plus rien ?', a: 'À le prouver. Un piège à phéromones resté vide plusieurs semaines est un bon signe, sans être une preuve absolue, puisqu’il ne concerne que les mâles d’une espèce. Il ne débarrasse pas d’une infestation, il aide le technicien à suivre le résultat du traitement.' },
    { q: 'La vapeur peut-elle abîmer un tapis ancien ?', a: 'Elle peut faire bouger une teinture fragile, c’est pourquoi un essai précède toujours. Si le coton blanc se colore, nous changeons de voie : aspiration des deux faces, froid si la taille le permet, ou nettoyage spécialisé. Rien n’est tenté sur la pièce entière sans votre accord.' },
    { q: 'Un sachet de lavande ou un bloc de cèdre peut-il éviter le traitement ?', a: 'Non, pas une fois les larves installées. Le cèdre est rarement efficace selon l’université du Kentucky. Les vieilles boules au paradichlorobenzène, quant à elles, n’ont plus le droit d’être vendues comme biocide en Europe depuis 2008. Le lavage et l’enfermement restent les vraies protections.' },
    { q: 'Les mites sont-elles dangereuses pour un nourrisson ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre de maladie. Contrôlez tout de même le lait en poudre et les céréales infantiles, qui peuvent être infestés, et jetez toute boîte suspecte. Pour des boutons sur la peau, consultez, et regardez aussi du côté des [punaises de lit](/punaises-de-lit/joinville-le-pont).' },
    { q: 'Autour de Joinville, dans quelles villes traitez-vous les mites ?', a: 'Sur les deux rives : [Saint-Maurice](/mites/saint-maurice), [Maisons-Alfort](/mites/maisons-alfort), [Saint-Maur-des-Fossés](/mites/saint-maur-des-fosses), [Champigny-sur-Marne](/mites/champigny-sur-marne) et [Nogent-sur-Marne](/mites/nogent-sur-marne), ainsi que [Paris 12e](/mites/paris-12) côté bois. La page [traiter les mites](/services/mites) résume notre façon de faire.' },
    { q: 'Que préparer pour que la visite soit efficace ?', a: 'Les clés de l’abri, de la cave ou du bateau, et un endroit dégagé pour étaler les textiles. Envoyez d’avance vos photos au **07 68 07 72 19**, avec la date de dernière ouverture de chaque lieu fermé. Le technicien choisira son matériel en conséquence.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Joinville-le-Pont (94340) : l’année en 7 rappels',
      points: [
        '**Toute l’année** : la mite alimentaire ne connaît pas l’hiver dans une cuisine chauffée.',
        '**Au printemps** : ouvrez abri, bateau et malles à la lumière, avant d’y remettre quoi que ce soit.',
        '**En été** : pas de paquet entamé dans un logement vide.',
        '**À l’automne** : un trou dans un pull impose de contrôler l’endroit où il dormait.',
        '**Le prix** : 120 € TTC au départ, devis gratuit pour maison, bateau ou restaurant ([tarifs](/tarifs/mites)).',
        '**Le traitement** : mécanique, thermique, puis insecticide ciblé si nécessaire.',
        '**La garantie** : un an, et une équipe joignable en **urgence** 7j/7.',
      ],
    },
    barometre: 'Les durées de cycle et les températures données ici ne sont pas des estimations maison : la liste des références clôt la page. Notre article [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les réunit dans un tableau.',
    interventionNote: 'Entre les papillons du jardin, ceux de la cuisine et ceux de l’armoire, l’erreur est facile au bord de l’eau. Vérifiez sur [identifier un nuisible](/identifier-nuisible) avant de condamner une pièce.',
    methodes: {
      titre: 'À chaque stade son arme : l’élimination des mites expliquée aux Joinvillais',
      intro: 'Œuf, larve, cocon, papillon : une mite change quatre fois de visage. Un moyen qui agit sur un seul stade laisse les autres reprendre le flambeau.',
      items: [
        { t: 'Contre les œufs : retirer et laver', x: 'Ils sont collés aux fibres ou mêlés à la farine. Un sac jeté, une lessive chaude, un aspirateur dans les coutures les éliminent avant qu’ils ne posent problème.' },
        { t: 'Contre les larves : chaleur ou froid', x: 'La vapeur sèche les atteint dans un tapis ou une rainure. Le congélateur les tue dans un châle, à condition de tenir la durée. Elles sont seules responsables des dégâts, elles passent donc en premier.' },
        { t: 'Contre les cocons : le travail à la main', x: 'Angles hauts, gonds, dos de tableaux. On les décolle, on les aspire, on repasse la buse. Aucun appareil ne remplace une lampe et de la patience.' },
        { t: 'Contre les survivantes : l’insecticide ciblé', x: 'Une application courte, dans une fente repérée, par un titulaire du Certibiocide. Elle vient en renfort et ne concerne ni les denrées, ni le linge, ni les couchages.' },
        { t: 'Pour les adultes : la surveillance', x: 'Le papillon ne mange ni vos pulls ni votre farine. Le capturer sur une plaque à phéromones sert à mesurer, pas à guérir.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses mites à notre équipe quand on habite Joinville-le-Pont',
      items: [
        { t: 'Nous traitons aussi les annexes', x: 'Cabanon, cave, véranda, cabine : le foyer s’y trouve parfois, et le devis les mentionne clairement.' },
        { t: 'Nous travaillons à contre-saison', x: 'Le restaurateur en mars, le plaisancier en avril, le particulier quand il rentre : l’agenda suit votre activité.' },
        { t: 'Nous partons d’à côté', x: 'Saint-Maurice et Joinville se touchent, sur la même rive que le centre-ville.' },
        { t: 'Nous écrivons le prix', x: '120 € TTC pour une première pièce, et le même barème un dimanche de juin ou un lundi de novembre.' },
        { t: 'Nous nommons l’insecte', x: 'Papillon de jardin, mite, anthrène : l’identification sur photo ne vous est pas facturée.' },
        { t: 'Nous couvrons les quatre saisons', x: 'Douze mois de garantie, soit un cycle complet de rangements et de réouvertures.' },
      ],
    },
    attente: {
      titre: 'Mites repérées à Joinville : votre liste en attendant le technicien',
      faire: [
        'Ouvrir les **volets** de la pièce fermée et photographier les textiles.',
        'Reconstituer les **dates** : dernier usage, premier papillon, premier trou.',
        'Étendre une **bâche** devant l’abri avant de le vider.',
        'Peser le pour et le contre de chaque **objet** : à sauver ou à jeter.',
        'Laisser les **clés** des annexes à une personne présente.',
      ],
      eviter: [
        'Remettre les **coussins** au salon après leur hiver dehors.',
        'Laisser une **lampe** allumée fenêtre ouverte près du canal.',
        'Traiter la **cabine** d’un bateau à l’aérosol, dans un volume clos.',
        'Passer une **commande** de farine avant l’inspection de la réserve.',
        'Reporter au **prochain hiver** en espérant le gel.',
      ],
      note: 'Sur un rebord de fenêtre, au printemps, un petit coléoptère rond et tacheté ? C’est peut-être un anthrène adulte. Ses larves mangent aussi la laine : [origine et traitement de l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Joinville, le devis d’un traitement contre les mites énumère les lieux, y compris ceux que l’on oublie : chambre d’amis, abri, cabine. Vous choisissez ce que nous traitons, et vous en connaissez le coût.',
    garantie: {
      titre: 'Une garantie de quatre saisons contre les mites à Joinville-le-Pont',
      paras: [
        'Un traitement réalisé au printemps se juge vraiment à l’automne, quand les lainages ressortent. C’est l’intérêt d’une garantie d’**un an** : elle couvre ce moment de vérité. Dans les premières semaines, quelques adultes issus de vieux cocons peuvent encore se montrer.',
        'Au changement de saison, inspectez une pièce de laine et une boîte de farine. Un doute, une photo : si l’infestation traitée reprend, nous revenons, et nous complétons le traitement si besoin. Merci en retour de ne pas remettre au repos un plaid sale ni un sac de graines ouvert.',
      ],
    },
    pros: {
      titre: 'Restaurants, clubs et ateliers de Joinville-le-Pont : les mites côté professionnels',
      intro: 'Une activité qui dépend des beaux jours ne peut pas perdre une semaine en mai. Nous plaçons les visites dans les creux, avec un devis par site et un compte rendu à chaque passage.',
      items: [
        { t: 'Guinguettes et tables des quais', x: 'Audit de la réserve sèche avant réouverture, contrôle des livraisons, pièges relevés à la fermeture. Vous démontrez ainsi votre maîtrise des nuisibles, demandée par le règlement (CE) n° 852/2004.' },
        { t: 'Clubs nautiques et associations', x: 'Vestiaires, malles de textiles, coin cuisine partagé : nous vérifions ce que personne n’a la charge de vérifier.' },
        { t: 'Studios et ateliers de l’image', x: 'Tentures, feutres d’insonorisation, accessoires en laine : un stock textile se contrôle par lots, sans pulvérisation sur les pièces.' },
        { t: 'Hébergements et chambres meublées', x: 'Édredons, tapis et couvertures d’appoint sont examinés entre deux séjours, avec une attestation pour le propriétaire.' },
      ],
    },
    prevention: {
      titre: 'Fermer et rouvrir sans mites : cinq rituels pour Joinville-le-Pont',
      items: [
        { t: 'Le rituel d’octobre', x: 'Avant de verrouiller l’abri : textiles rentrés, graines en bidon, planches balayées puis aspirées.' },
        { t: 'Le rituel de décembre', x: 'Noix, amandes, cacao des fêtes : en bocaux le soir même, et l’on termine avant février ce qui a été ouvert.' },
        { t: 'Le rituel d’avril', x: 'Les pulls partent à la lessive, pas à l’armoire. Une housse par manteau, fermée jusqu’en haut.' },
        { t: 'Le rituel des vacances', x: 'Réfrigérateur trié, placards passés en revue, plus rien d’entamé derrière la porte.' },
        { t: 'Le rituel de chaque mois', x: 'Ouvrir la pièce où l’on ne va pas, tirer les rideaux, soulever un coin de tapis. Trois minutes suffisent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Joinville-le-Pont (94340) : même en pleine saison',
      paras: [
        'Salle réservée pour un mariage, réserve contaminée un vendredi, robe de famille attaquée à la veille d’une cérémonie : une **urgence** a sa place dans notre planning, soirées, dimanches et ponts de mai inclus, sans majoration.',
        'Téléphonez au **07 68 07 72 19**. Votre **exterminateur** vous demande ce qui était fermé, vous aide à protéger ce qui ne l’est pas et réserve la date du traitement.',
      ],
    },
    mairieNote: 'Pour des mites chez vous, la **mairie de Joinville-le-Pont** n’est pas compétente : voyez votre **bailleur**, votre **syndic**, ou traitez directement si vous êtes propriétaire. Un local abandonné ou un logement insalubre peut en revanche lui être signalé.',
  },
}

export default fiche
