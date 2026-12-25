// Mites à Montereau-Fault-Yonne (25/12/2026). Angle : version courte, version longue. On dit « Montereau », le nom complet ajoute « où finit l’Yonne » : chaque sujet reçoit d’abord sa réponse brève, puis la précision que l’abrégé fait perdre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montereau-fault-yonne.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77305', 'Montereau-Fault-Yonne')
const INSEE = { label: 'Insee, dossier complet, Montereau-Fault-Yonne (77305) : logements par type et époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77305' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'On dit « Montereau », et tout le monde comprend. Le nom entier en raconte davantage : il précise que l’Yonne finit ici. Avec les mites, l’abrégé tient en quatre mots, « trouver ce qu’elles mangent ». La version complète demande une visite, un tri et un traitement. Nous vous donnons les deux, sans vous faire attendre pour la première.',
  societe: {
    titre: 'Société de désinsectisation à Montereau-Fault-Yonne (77130) : les mites, en bref puis en détail',
    paras: [
      '**En bref** : un papillon dans la cuisine vient de vos denrées, un trou dans un gilet vient de l’armoire ou d’un tapis. **En détail** : il s’agit de deux espèces qui ne partagent rien. La **mite alimentaire** se développe dans la farine, la semoule, les noix ou les croquettes ; la **mite des vêtements** se développe sur la laine, la plume, le feutre et le cuir. Notre **société de désinsectisation** commence par dire laquelle est chez vous, car le reste du travail en découle.',
      '**En bref** : la larve abîme, le papillon pond. **En détail** : écraser les adultes laisse intacts les œufs et les larves, et l’université du Kentucky rappelle que rien n’est réglé tant que l’aliment infesté n’a pas été retrouvé et détruit. Parmi les **22 279 habitants** de la commune (Insee), certains vivent dans une tour de Surville, d’autres dans une maison de la ville basse : le garde-manger, la cave et le grenier n’y occupent pas la même place, notre parcours change donc avec l’adresse.',
      '**En bref** : nous venons jusqu’à vous. **En détail** : nos techniciens **Certibiocide** partent de Saint-Maurice et prennent l’A5, en semaine comme le dimanche. Ils traitent aussi ce que l’on confond avec les mites. Des marques sur la peau au réveil relèvent plutôt de la page [punaises de lit à Montereau](/punaises-de-lit/montereau-fault-yonne) ; un sac rongé et des crottes noires, de la [dératisation à Montereau](/deratisation/montereau-fault-yonne).',
    ],
  },
  chiffres: [
    { valeur: '72,5 %', texte: 'des logements montereaulais sont des appartements, 6 426 en 2023. En bref : une mite de cuisine a des voisins. En détail : on contrôle chez soi avant de regarder le palier.', source: INSEE },
    { valeur: '41,4 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus. C’est assez pour qu’un tapis ou un manteau ait été oublié, et retrouvé par des larves.', source: INSEE },
    { valeur: '50 jours', texte: 'environ pour un cycle ordinaire de mite alimentaire. Version longue : de 30 à 300 jours, selon la température et la nourriture disponible.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'pour une femelle de mite des vêtements. Un seul lainage taché, laissé au calme, offre une table à toute la descendance.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Ville haute, ville basse : où chercher des mites à Montereau, réponse courte et réponse longue',
    intro: 'La commune réunit une **ville haute** au nord, avec Surville et ses lotissements, une **ville basse** au bord de l’eau et une zone industrielle. Pour chaque secteur, voici d’abord l’endroit à ouvrir ce soir, ensuite ce que nous contrôlons en plus.',
    zones: [
      {
        nom: 'Surville, les tours du plateau',
        texte: '**Réponse courte** : l’étagère la plus proche du four. **Réponse longue** : dans un appartement chauffé, la mite alimentaire se reproduit en hiver comme en été, puisque ses papillons apparaissent dès que l’air atteint à peu près 20 °C. Une larve repue abandonne le paquet et grimpe vers l’angle du plafond. Nous relions donc le cocon du haut au sachet du bas, avant de traiter les perçages et le dos des caissons. Si le bailleur gère plusieurs cuisines touchées, une visite groupée évite les allers-retours.',
        photo: photoVille('montereau-fault-yonne', 'surville.jpg', 'Deux tours d’habitation et un parking dans le quartier de Surville à Montereau', 'Les tours de **Surville** : dans une cuisine chauffée tout l’hiver, le cycle de la mite alimentaire ne marque pas de pause.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montereau-Fault-Yonne_-_Surville_-_Place_Jean_XXIII_-_2.jpg'),
      },
      {
        nom: 'Les lotissements de la ville haute',
        texte: '**Réponse courte** : le sac de graines pour oiseaux. **Réponse longue** : une maison ajoute à la cuisine un garage, un abri, parfois des combles. Des graines, des croquettes ou de la farine en réserve y nourrissent très bien des larves pendant que l’on trie les placards. Côté textile, un nid d’oiseau abandonné sous la toiture contient des plumes, matière que la mite des vêtements consomme aussi. Nous commençons par la dépendance quand la cuisine semble irréprochable.',
      },
      {
        nom: 'Le confluent et le centre de la ville basse',
        texte: '**Réponse courte** : ce qui dort à la cave. **Réponse longue** : le centre compte des immeubles anciens dotés de caves. Un vieux tapis descendu là fait partie des sources que cite l’université du Kentucky. L’ombre, le silence et la laine suffisent à la larve. Nous demandons à voir l’objet déroulé, des deux côtés, puis nous décidons : aspiration et vapeur sèche, froid, ou abandon de la pièce si les fibres ne tiennent plus.',
      },
      {
        nom: 'Le quartier de la gare',
        texte: '**Réponse courte** : la patère de l’entrée. **Réponse longue** : si vous prenez le train tous les jours, le manteau que vous portez ne risque pas grand-chose, car un vêtement régulièrement mis est rarement atteint. Celui qui pend derrière, jamais décroché, est une meilleure cible. Dans les appartements proches de la gare, nous inspectons ce second rang : cols, revers, écharpe au fond d’une manche. Puis nous aspirons le fond du placard et ses plinthes.',
        photo: photoVille('montereau-fault-yonne', 'gare.jpg', 'La façade claire et l’horloge du bâtiment voyageurs de la gare de Montereau', 'La **gare de Montereau** : le manteau porté chaque matin intéresse peu les mites, celui qui reste au fond du placard bien davantage.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Montereau_-_1.jpg'),
      },
      {
        nom: 'Autour du musée de la faïence',
        texte: '**Réponse courte** : le pot sans joint. **Réponse longue** : le musée rappelle le passé industriel de la ville, et un beau pot en faïence peut très bien trôner sur une étagère de cuisine. Son couvercle posé, en revanche, ne ferme pas de manière étanche. Une mite peut pondre tout près, une jeune larve s’introduire par le jour. Gardez l’objet pour le décor, ou glissez à l’intérieur une boîte à joint. Dans les logements anciens du secteur, nous vérifions aussi les fentes de l’étagère qui le porte.',
        photo: photoVille('montereau-fault-yonne', 'musee-faience.jpg', 'La cour et la façade ornée d’assiettes du musée de la faïence de Montereau', 'Le **musée de la faïence**, à Montereau : un joli pot à farine sans joint ne protège pas des mites alimentaires.', 'Philippe48', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montereau_mus%C3%A9e.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Montereau : une ligne pour décider, trois pour vérifier',
    intro: 'Sous chaque photo, la première phrase vous permet de trancher rapidement. La suite sert à lever un doute, avant de nous écrire ou de jeter quoi que ce soit.',
    items: [
      {
        nom: 'Deux couleurs sur l’aile : la mite alimentaire',
        texte: '**En une ligne** : gris clair devant, cuivre derrière, dans la cuisine. **Pour vérifier** : l’insecte s’appelle **pyrale des fruits secs**. Une femelle laisse 100 à 300 œufs, et l’éclosion survient entre le 2e et le 14e jour. Un papillon posé sur le mur n’indique donc pas seulement une présence, il annonce une suite. Regardez du côté des farines grossières, puis des fruits secs.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vivante : la moitié claire et la moitié cuivrée de l’aile suffisent à la nommer.' },
      },
      {
        nom: 'La même, sans vie, dans un luminaire',
        texte: '**En une ligne** : morte, elle garde ses deux teintes. **Pour vérifier** : examinez la zone alentour. Une chenille blanc sale ou rosée, de 12 à 14 mm, qui avance sur le mur, prouve que des larves ont fini de manger. Des grains agglomérés par un voile de soie désignent la denrée d’origine. Sans l’un ni l’autre, l’insecte peut être un simple reste.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : ses ailes ternies restent lisibles, et le paquet le plus proche mérite un contrôle.' },
      },
      {
        nom: 'Un reflet doré qui s’enfuit : la mite des vêtements',
        texte: '**En une ligne** : petite, dorée, pressée de retrouver l’ombre. **Pour vérifier** : elle mesure 7 à 10 mm, n’a pas de motif, et ne s’alimente plus une fois adulte. La larve, d’un blanc crème, peut atteindre environ 1,3 cm. Si l’insecte file dans un pli quand vous ouvrez l’armoire, laissez les vêtements en place et prenez d’abord une photo.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée, sans dessin sur l’aile, elle quitte la lumière dès que l’on ouvre la porte.' },
      },
      {
        nom: 'Un trou accompagné de soie',
        texte: '**En une ligne** : laine rongée et fils de soie, c’est la mite des vêtements. **Pour vérifier** : les larves fabriquent des tubes ou des plaques soyeuses et laissent des crottes assorties à la couleur du tissu. Revers, col et coutures sont visés en premier. Des peaux velues, sans aucune soie, accusent une autre larve, celle de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué par des mites** : la trame ouverte et les petites crottes se lisent mieux en lumière rasante.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des mites à Montereau ? Quatre raccourcis, et ce qu’ils oublient',
    paras: [
      '**« C’est une question de propreté. »** Trop court. Une cuisine impeccable peut recevoir un paquet contaminé avant l’achat, et la mite ne fait aucune différence entre une étagère lustrée et une étagère poussiéreuse. Ce qui compte, c’est l’accès à la nourriture et le temps qu’on lui laisse. Un sachet refermé avec une pince reste accessible ; une boîte à joint ne l’est plus. Le ménage aide pour une autre raison : il révèle plus tôt les fils et les miettes.',
      '**« Elles viennent avec la chaleur. »** À moitié vrai. La chaleur accélère le cycle, qui peut descendre à 25 jours en cuisine, et les larves de la mite des vêtements prospèrent autour de 28 °C. Mais la saison importe moins que le chauffage. Un logement tenu à 20 °C en janvier permet aux papillons de la cuisine de voler. Le parc de la commune date pour près d’un tiers des années **1946 à 1970** (Insee) ; quel que soit l’âge des murs, c’est la température de la pièce qui décide.',
      '**« Elles passent par la fenêtre. »** Possible, rarement suffisant. La mite alimentaire vole et peut venir d’une autre cuisine. Avant d’en être sûr, il faut avoir ouvert ses propres réserves, y compris les croquettes, le cacao et les épis décoratifs. Dans une ville où trois logements sur quatre environ sont en immeuble, les deux hypothèses existent et nous les examinons dans cet ordre : chez vous, puis autour.',
      '**« C’est fini, je n’en vois plus. »** Trop optimiste. La mite des vêtements peut mettre d’un mois à deux ans pour passer de l’œuf à l’adulte. Une armoire silencieuse au printemps n’est donc pas forcément une armoire saine. La phrase entière serait : je n’en vois plus, j’ai retiré la source, le meuble a été aspiré et rien de neuf n’apparaît après plusieurs semaines. Il manque un morceau ? Le traitement n’est pas terminé, et un second traitement partiel ne le remplacera pas.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Montereau (77130) : le résumé, puis chaque étape',
    etapes: [
      { t: 'Vous décrivez, nous nommons', x: 'Résumé : une photo suffit. En pratique, joignez l’insecte ou le dégât, puis la pièce entière. Nous répondons avec l’espèce et un prix, **à partir de 120 € TTC** pour une cuisine ou une penderie. Une maison complète ou un local d’activité fait l’objet d’un devis gratuit ([combien coûte un traitement des mites](/tarifs/mites)).' },
      { t: 'Nous remontons à la source', x: 'Résumé : on cherche ce qui est mangé. En pratique, le technicien ouvre les denrées une à une, inspecte les perçages, soulève les tapis, palpe les coutures. Il vous pose aussi une question simple : qu’est-ce qui n’a pas bougé depuis longtemps ? La réponse raccourcit la visite.' },
      { t: 'Nous traitons la pièce, pas le dîner', x: 'Résumé : le produit ne touche ni la nourriture ni le linge. En pratique, l’**aspiration** précède la **vapeur sèche** sur les supports solides ; le **froid** prend en charge les textiles délicats ; un **insecticide professionnel**, limité aux fentes, complète si les larves se sont dispersées.' },
      { t: 'Nous vérifions que cela tient', x: 'Résumé : une année de garantie. En pratique, des **pièges à phéromones** renseignent sur les mâles encore présents et vous recevez une attestation. Si l’activité persiste, un nouveau passage est organisé si besoin, sur la base de vos observations.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montereau (77130) : cinq situations types, du résumé à la solution',
    cas: [
      { t: '« J’ai tout jeté et ça revient »', x: 'Situation type. Le résumé oublie en général une denrée : la gamelle de réserve, un sachet de noix, la guirlande d’épis au mur. Il oublie aussi les larves sorties des paquets avant la poubelle. Nous reprenons l’inventaire avec vous, nous explorons le dos des meubles, puis nous traitons les fentes où des cocons attendent.' },
      { t: '« Un pull est troué, les autres vont bien »', x: 'Imaginons une pile de six lainages. Le premier trou n’est que le plus visible. Chaque pièce se déplie près d’une fenêtre, coutures comprises, avant d’être déclarée saine. Celle qui porte de la soie part au lavage à chaud, au pressing ou au froid selon son étiquette, et l’étagère vide reçoit notre traitement.' },
      { t: '« Le tapis est à la cave, il ne gêne personne »', x: 'Cas imaginé dans un immeuble de la ville basse. Le tapis ne gêne pas, il nourrit. S’il est infesté, le remonter tel quel transporterait le foyer dans la chambre. Nous le contrôlons sur place, l’emballons, et choisissons entre une vapeur sèche sur ses deux faces et une mise à l’écart définitive.' },
      { t: '« Le voisin en a aussi »', x: 'Dans cette situation type en tour, deux cuisines voient voler des papillons. Chacune peut avoir sa propre source, achetée séparément. Nous ne supposons pas que l’une contamine l’autre : nous cherchons dans les deux. Un traitement coordonné et une même liste de consignes ferment le dossier plus nettement.' },
      { t: '« C’est juste la réserve du magasin »', x: 'Supposons un commerce du centre avec trois sacs de semoule. Une réserve approvisionne le rayon, et le rayon les clients. Nous proposons d’isoler les sacs au même endroit, d’inspecter les palettes voisines et de traiter sols et murs après leur retrait. Un compte rendu reste à votre disposition pour l’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Montereau : qui paie ? La réponse courte et ses exceptions',
    paras: [
      '**Réponse courte : l’occupant.** Des denrées achetées, des lainages rangés, un meuble récupéré relèvent de la vie quotidienne du logement. Dans ce cas, chercher le foyer et le traiter revient à la personne qui habite les lieux, qu’elle soit propriétaire ou locataire.',
      '**Première exception : l’infestation était là avant le bail.** Un propriétaire doit remettre un bien où ne vivent ni nuisibles ni parasites, selon l’article 6 de la **loi du 6 juillet 1989**, et cette absence entre dans la définition du logement décent. Des cocons découverts le jour de l’emménagement se photographient et se signalent par écrit. La chronologie est votre meilleur argument.',
      '**Seconde exception : la source est dans l’immeuble.** Combles, local fermé, couloir de caves : c’est au **syndic** ou au bailleur unique d’agir. La dépense de désinsectisation des espaces communs peut ensuite figurer parmi les charges demandées aux locataires. Notre article [location et copropriété, qui règle quoi](/blog/nuisibles-location-copropriete-qui-paie) détaille les cas intermédiaires.',
    ],
  },
  faq: [
    { q: 'Faut-il chercher « mites Montereau » ou « mites Montereau-Fault-Yonne » ?', a: 'Les deux mènent au même endroit, car le nom d’usage est simplement plus court. Pour le rendez-vous, donnez tout de même le code postal **77130** : une autre commune de Seine-et-Marne s’appelle Montereau-sur-le-Jard, et une troisième se trouve dans le Loiret.' },
    { q: 'Quel prix pour un traitement anti-mites à Montereau ?', a: 'Version brève : **dès 120 € TTC** pour une pièce. Version complète : un logement entier, un stock ou plusieurs foyers demandent un devis, gratuit et établi à partir de vos photos. Nous n’ajoutons pas de supplément pour un samedi ou une soirée.' },
    { q: 'J’habite une tour de Surville : dois-je prévenir le bailleur ?', a: 'Commencez par vos placards. Si la source est chez vous, le traitement se règle dans votre logement. Si vos denrées sont saines et que des papillons continuent d’entrer, écrivez au bailleur avec des dates et des photos : lui seul peut faire vérifier d’autres étages.' },
    { q: 'Ma cave de la ville basse sent l’humidité : est-ce cela qui attire les mites ?', a: 'Ce qui les nourrit, c’est la laine, la plume ou le cuir que l’on y dépose. Videz la cave de ces matières ou emballez-les propres, dans une housse vraiment fermée. L’humidité pose d’autres problèmes, mais elle ne remplace pas un repas pour la larve.' },
    { q: 'Je garde ma farine dans un pot en faïence : est-ce suffisant ?', a: 'Pas si le couvercle est seulement posé. Il faut une fermeture à joint, qui serre sur tout le tour. Conservez le pot pour son allure et placez la farine dans une boîte étanche à l’intérieur, ou réservez-le aux ustensiles. Pensez à en nettoyer le fond.' },
    { q: 'Venez-vous vraiment jusqu’à Montereau depuis Saint-Maurice ?', a: 'Oui, par l’A5, tous les jours de la semaine. L’intervention se prépare à distance grâce aux photos, afin que le technicien arrive avec le matériel adapté à votre cuisine ou à votre armoire. Un véhicule banalisé est possible sur simple demande.' },
    { q: 'Je pars une semaine avec le train de Montereau : que faire avant ?', a: 'Sortez du logement les denrées ouvertes que vous ne finirez pas et mettez les autres en bocaux. Rangez les lainages propres. Une semaine d’absence ne crée pas de mites, mais elle laisse travailler celles qui sont déjà là sans que personne ne les voie.' },
    { q: 'Les graines que je donne aux oiseaux dans mon jardin de la ville haute posent-elles problème ?', a: 'Elles font partie des aliments que la mite alimentaire recherche. Versez-les dans un récipient rigide au couvercle serré et inspectez le fond du sac précédent. Un petit reste suspect peut être congelé quatre jours à −18 °C avant d’être distribué.' },
    { q: 'Comment distinguer une mite de cuisine d’une mite de penderie en dix secondes ?', a: 'Regardez l’aile. Deux teintes, claire puis cuivrée : cuisine. Une seule teinte dorée : penderie. S’il vous reste une minute, notez le comportement, car la seconde évite la lumière. Le reste se lit dans [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Quels aliments faut-il ouvrir en premier ?', a: 'Farines et semoules, puis fruits secs, chocolat, céréales, lait en poudre, légumes secs, riz, pâtes, thé, épices. Ajoutez la nourriture des animaux. Ouvrez au-dessus d’un plateau clair et cherchez des fils fins ou des grains collés, plus faciles à voir que les œufs.' },
    { q: 'Un vêtement en coton peut-il être attaqué ?', a: 'La larve mange des matières d’origine animale. Un coton troué oriente donc vers l’usure ou un accroc. Vérifiez toutefois l’étiquette : une maille peut contenir une part de laine, et un manteau de coton avoir un col de fourrure ou une garniture de plume.' },
    { q: 'Mes lainages sont propres et en housse : peuvent-ils être atteints ?', a: 'Le risque devient faible si le vêtement était lavé avant et si la housse ferme sur toute sa longueur. Une housse ouverte en bas, elle, n’arrête rien. Ce sont les traces de transpiration qui attirent les larves vers le col et les revers.' },
    { q: 'Combien de temps laisser un pull au congélateur ?', a: 'Réponse brève : deux semaines au minimum. Réponse complète : emballage étanche, température comprise entre −18 et −20 °C pendant toute la durée, selon English Heritage. Attendez que le paquet soit revenu à la température de la pièce pour le déballer.' },
    { q: 'Les pièges à phéromones vendus en magasin règlent-ils le problème ?', a: 'Non. Ils capturent des mâles et laissent les larves à table. Leur intérêt est ailleurs : montrer une activité, puis confirmer sa baisse après un traitement. Nous en posons dans ce but, jamais à la place de la recherche du foyer.' },
    { q: 'Et le bois de cèdre, et les boules de nos grands-parents ?', a: 'Le cèdre est rarement efficace, d’après l’université du Kentucky. Quant aux vieilles boules, certaines contiennent du paradichlorobenzène, que l’Union européenne n’autorise plus comme biocide depuis 2008. N’en remettez pas dans une armoire, même en petite quantité.' },
    { q: 'Les mites sont-elles dangereuses pour ma famille ?', a: 'Elles ne piquent pas, et on ne leur connaît pas de maladie à transmettre. La mite des vêtements peut provoquer une réaction allergique chez certaines personnes. Un aliment souillé se jette. Si une gêne apparaît, un médecin ou un pharmacien vous répondra mieux que nous.' },
    { q: 'Peut-on rester chez soi pendant le traitement ?', a: 'Cela dépend de la méthode. L’aspiration, la vapeur sèche et le froid n’imposent pas de quitter le logement. Si un insecticide est appliqué dans des fentes, le technicien vous précise le délai avant de réutiliser la pièce et de remplir les placards.' },
    { q: 'Que faire du sac de l’aspirateur après avoir nettoyé un placard ?', a: 'Fermez-le, glissez-le dans un second sac et sortez-le du logement sans attendre. Il peut contenir des œufs, des larves et leurs cocons. Pour un appareil sans sac, videz le bac dehors, puis lavez-le.' },
    { q: 'Votre zone s’arrête-t-elle à Montereau ?', a: 'Non, nous couvrons toute l’Île-de-France, dont les communes du confluent et le reste de la Seine-et-Marne. La page [traitement des mites en Île-de-France](/services/mites) présente la méthode et les villes desservies. Une adresse et une photo suffisent pour préparer le devis.' },
    { q: 'Quel message envoyer pour obtenir un devis rapidement ?', a: 'Une phrase et deux photos. Par exemple : « papillons dans la cuisine depuis trois semaines, farine jetée, appartement ». Envoyez-la sur WhatsApp au **07 68 07 72 19**. Nous rappelons si un détail manque, puis nous vous donnons un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Montereau-Fault-Yonne', 'toponymie, ville haute et ville basse, Surville, gare, confluent'),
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
      titre: 'Se débarrasser des mites à Montereau (77130) : la version en 7 lignes',
      points: [
        '**Qui ?** Aile bicolore, mite alimentaire ; aile dorée, mite des vêtements.',
        '**Où ?** Dans ce qu’elle mange : denrée sèche d’un côté, laine, plume ou cuir de l’autre.',
        '**Pourquoi cela revient ?** Une source oubliée, ou des cocons restés dans le meuble.',
        '**Comment ?** Tri, aspiration, vapeur sèche, froid, insecticide réservé aux fentes.',
        '**Combien ?** Dès 120 € TTC la pièce, devis gratuit au-delà ([tous les prix](/tarifs/mites)).',
        '**Quand ?** Tous les jours, urgence du soir ou du dimanche au même tarif.',
        '**Et après ?** Une attestation et un an de garantie.',
      ],
    },
    barometre: 'Un chiffre abrégé perd vite sa source : les nôtres sont rattachés à la liste affichée au bas de cette page. Pour la version longue du sujet, deux lectures, l’une sur [les mites dans la cuisine](/blog/mites-alimentaires-cuisine), l’autre sur [les mites dans les vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte ne ressemble à aucune des photos ci-dessus ? Passez par [l’outil d’identification en images](/identifier-nuisible), puis envoyez-nous la vôtre : un cliché même flou permet parfois d’écarter une espèce.',
    methodes: {
      titre: 'Élimination des mites : cinq méthodes en une phrase, puis leur mode d’emploi',
      intro: 'Vapeur, froid ou produit : la question revient à chaque appel. Le résumé vous aide à suivre la conversation, la précision explique pourquoi nous retenons une solution plutôt qu’une autre chez vous.',
      items: [
        { t: 'Trier et aspirer : on retire', x: 'La denrée atteinte sort du logement, puis l’embout fin suit les rainures, les taquets et les plinthes. Rien d’autre ne fonctionne durablement si cette étape manque.' },
        { t: 'Vapeur sèche : on chauffe', x: 'La chaleur agit sur ce qu’elle atteint, au moment où elle l’atteint. Étagères, tapis et sièges s’y prêtent si la matière et la teinture résistent. Aucun effet ne persiste ensuite.' },
        { t: 'Froid : on patiente', x: 'La soie, la fourrure et les tricots fins le préfèrent à la chaleur. Il faut un sac fermé et une durée respectée jusqu’au bout.' },
        { t: 'Insecticide : on cible', x: 'Il se loge dans une fente ou derrière un meuble, là où des larves se cachent hors d’atteinte. Un professionnel certifié l’applique, et la vaisselle comme le linge sont écartés avant.' },
        { t: 'Pièges à phéromones : on observe', x: 'Un mâle capturé est une information. Zéro capture pendant plusieurs semaines en est une meilleure. Dans les deux cas, le piège renseigne sans éliminer la source.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons courtes de choisir notre société de désinsectisation à Montereau',
      items: [
        { t: 'Une réponse claire', x: 'L’espèce, la méthode, le prix : trois informations avant tout rendez-vous, sans jargon.' },
        { t: 'Une réponse complète', x: 'Le technicien cherche au-delà du placard, dans la cave ou les combles quand vous nous y donnez accès.' },
        { t: 'Un tarif stable', x: 'Le montant annoncé pour un mardi vaut aussi pour un dimanche.' },
        { t: 'Toutes les méthodes', x: 'Avec ou sans insecticide, le choix suit vos matériaux et la composition du foyer.' },
        { t: 'Une venue discrète', x: 'Voiture sans marquage si vous le souhaitez : les voisins n’ont pas à lire votre problème sur une portière.' },
        { t: 'Un document utile', x: 'L’attestation nomme l’insecte et les pièces traitées, pour un bailleur, un syndic ou un contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Montereau : cinq « oui », cinq « non »',
      faire: [
        'Oui à la **photo** de l’insecte, même mort.',
        'Oui au **sac fermé** pour chaque denrée suspecte.',
        'Oui à la **mise à l’écart** du lainage troué, emballé seul.',
        'Oui à une **lampe** passée sous les étagères.',
        'Oui à la **liste** de ce qui a déjà été jeté.',
      ],
      eviter: [
        'Non à l’**aérosol** au-dessus des assiettes.',
        'Non au **grand déménagement** des vêtements vers une autre pièce.',
        'Non au **tapis secoué** à la fenêtre.',
        'Non aux **vieilles boules** ressorties du tiroir.',
        'Non aux **courses neuves** posées près des anciennes.',
      ],
      note: 'De petites peaux poilues au bord du tapis, et aucun papillon ? Le résumé change de nom : lisez plutôt [d’où vient l’anthrène et comment le traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'En bref, une pièce traitée commence à 120 € TTC à Montereau. En détail, l’espèce, la surface, la quantité de textiles et la présence d’une dépendance modifient le devis. Rien n’est engagé avant votre accord.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Montereau : le résumé et les petites lignes',
      paras: [
        '**Le résumé** : un an. Après le traitement, un papillon solitaire peut encore quitter un cocon ancien. Relevez le jour, regardez si d’autres suivent et laissez le piège à sa place. Une baisse régulière est le signe attendu.',
        '**Les petites lignes** : il n’y en a pas. Si des larves réapparaissent, si un lainage sain est touché, si les captures remontent, vous nous appelez et nous reprenons la recherche. Un nouveau traitement est réalisé si besoin, pendant **douze mois** à partir de l’intervention.',
      ],
    },
    pros: {
      titre: 'Professionnels de Montereau : les mites en réserve, en chambre ou en rayon',
      intro: 'Commerces du centre, établissements proches de la gare, zone industrielle : un responsable a besoin d’un résumé pour décider et d’un compte rendu pour justifier. Nous fournissons les deux, sur devis.',
      items: [
        { t: 'Cuisines et boulangeries', x: 'Le résumé : farine et semoule d’abord. Le détail : pieds de rayonnages, dessous de pétrins, sacs entamés. L’hygiène des denrées est encadrée par le règlement (CE) n° 852/2004, qui prévoit la lutte contre les nuisibles.' },
        { t: 'Alimentation et animalerie', x: 'Le résumé : graines et croquettes. Le détail : sacs percés, retours, fonds de bac. Un lot douteux est mis de côté avant que l’emplacement soit aspiré puis traité.' },
        { t: 'Hébergement', x: 'Le résumé : tapis et couvertures. Le détail : dessous de lit, lingerie, fauteuils peu déplacés. La vapeur sèche permet de travailler chambre par chambre.' },
        { t: 'Entrepôts et ateliers', x: 'Le résumé : ce qui ne tourne pas. Le détail : lainages, feutres, cuirs ou denrées immobilisés dans un angle. Nous intervenons selon les horaires de l’équipe.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des mites à Montereau : cinq consignes à retenir par cœur',
      items: [
        { t: 'Fermer', x: 'Verre ou plastique épais, avec joint, pour tout ce qui est sec. Un couvercle décoratif ne compte pas comme une fermeture.' },
        { t: 'Finir', x: 'Un paquet entamé passe avant un paquet neuf. Achetez la quantité que vous cuisinez réellement.' },
        { t: 'Laver', x: 'Un lainage porté se nettoie avant sa saison de repos, même s’il ne sent rien. La transpiration ne se voit pas toujours.' },
        { t: 'Soulever', x: 'Tapis, coussins, bas de rideaux en laine : quelques passages d’aspirateur par an du côté caché changent la donne.' },
        { t: 'Relire', x: 'Au changement de saison, ouvrez la boîte que vous n’avez pas ouverte la fois précédente. C’est la suite logique du résumé.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montereau (77130) : dites-le en une phrase',
      paras: [
        'Des larves tombent du plafond au moment du repas, une boutique ouvre demain avec des lainages troués, un logement doit être rendu : l’**urgence** se passe de longs récits. Donnez-nous l’essentiel, nous poserons les questions ensuite, y compris le soir et le dimanche, sans majoration.',
        'Un appel ou un message WhatsApp au **07 68 07 72 19** met en relation avec un **exterminateur** qui sait quoi isoler en attendant. Il fixe le rendez-vous à Montereau et vous donne le prix du traitement avant de partir de Saint-Maurice.',
      ],
    },
    mairieNote: 'En bref, la **mairie de Montereau** n’intervient pas pour des mites dans un appartement privé. En détail, un logement insalubre ou un local abandonné qui touche tout un immeuble peut être signalé à son service d’hygiène, après le **bailleur** ou le **syndic**.',
  },
}

export default fiche
