// Mites à Neuilly-sur-Marne (25/12/2026). Angle : la dépense utile. Ce que les mites coûtent, ce qu’il est inutile d’acheter, ce que l’on peut sauver, ce qui fait varier un devis, dans une ville qui a bâti des logements à bon marché.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/neuilly-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93050', 'Neuilly-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un placard entier à la poubelle, trois aérosols, un sachet de cèdre, un manteau perdu : une infestation de mites coûte cher surtout quand on dépense au mauvais endroit. À Neuilly-sur-Marne, nous commençons par identifier l’insecte sur photo, puis nous vous disons ce qui se garde, ce qui se traite et ce qu’il ne sert à rien d’acheter.',
  societe: {
    titre: 'Mites à Neuilly-sur-Marne (93330) : une société de désinsectisation qui compte avant de traiter',
    paras: [
      'Les mites présentent toujours deux additions. La première est visible : farine, riz, chocolat jetés à cause de la **mite alimentaire**, pulls et tapis ruinés par la **mite des vêtements**. La seconde se voit moins : achats répétés de pièges et de produits, week-ends de tri à recommencer. Notre **société de désinsectisation** cherche à arrêter les deux, en localisant le foyer d’abord et en limitant le traitement à la pièce qui en a besoin.',
      'La question du logement au juste coût a une histoire ici. Neuilly-sur-Marne a vu naître des **habitations à bon marché**, dont une cité-jardin en **1934**, et les immeubles y dominent aujourd’hui : d’après Wikipédia, **78,2 %** des logements sont des appartements. Un appartement est plus vite inspecté qu’une maison. C’est une bonne nouvelle pour le devis, à condition de ne pas attendre que la cuisine et la chambre soient touchées ensemble.',
      'Nos techniciens **Certibiocide** viennent de Saint-Maurice tous les jours, et le tarif du dimanche est celui de la semaine. Si vos paquets sont rongés, avec des crottes à proximité, gardez votre argent pour un autre traitement : pensez plutôt aux [rongeurs](/deratisation/neuilly-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '39 800', texte: 'Nocéens pour 6,95 km², soit 5 724 par km² : des résidences, des lotissements et un bourg ancien au bord de l’eau.', source: GEO },
    { valeur: '78,2 %', texte: 'd’appartements dans la ville en 2019 : moins de pièces à fouiller, un traitement plus facile à limiter.', source: wiki('Neuilly-sur-Marne', 'habitat : maisons et appartements en 2019') },
    { valeur: '300 œufs', texte: 'au plus pour une seule femelle de mite alimentaire : attendre un mois de plus est rarement une économie.', source: WIKI_EN_PLODIA },
    { valeur: '−18 à −20 °C', texte: 'pendant deux semaines : un congélateur domestique peut sauver une étole, pour le prix d’un sac étanche.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Neuilly-sur-Marne quartier par quartier : où une mite fait le plus de dégâts',
    intro: 'La perte n’est pas la même dans un studio, dans un pavillon ou dans une maison du bourg. Pour chaque secteur, nous indiquons ce qui est le plus exposé, et le geste qui limite la note.',
    zones: [
      {
        nom: 'Le bourg et l’église Saint-Baudile',
        texte: 'Le vieux bourg entoure l’**église Saint-Baudile**, commencée en 1198. En 1910, la crue de la Marne est montée jusqu’à la place. Une maison ancienne peut abriter ce qui a le plus de valeur : tapis noué, édredon de plumes, manteau de fourrure. Ce sont aussi les mets favoris des larves de la mite des vêtements. Un examen de ces pièces une fois par an prend peu de temps, leur restauration coûte bien davantage.',
        photo: photoVille('neuilly-sur-marne', 'saint-baudile.jpg', 'L’église Saint-Baudile de Neuilly-sur-Marne', 'L’**église Saint-Baudile** : dans une maison du bourg, un tapis ou une fourrure mérite un contrôle chaque année.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Ste_Baudile_Neuilly_Marne_23.jpg'),
      },
      {
        nom: 'Le canal de Chelles et les bords de Marne',
        texte: 'Une écluse laisse passer un bateau à la fois ; un bon rangement fait de même avec les achats. Près du **canal de Chelles**, si vous avez un garage ou une remise, évitez d’y constituer un stock de croquettes « parce que c’était en promotion ». Un grand sac infesté se jette en entier, et la remise se traite en plus de la cuisine. L’économie du départ s’envole avec les papillons.',
        photo: photoVille('neuilly-sur-marne', 'canal-chelles.jpg', 'L’écluse du canal de Chelles à Neuilly-sur-Marne', 'L’**écluse du canal de Chelles** : en remise, un gros sac de croquettes peut coûter plus qu’il n’a fait gagner.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Chelles_Neuilly_Marne_3.jpg'),
      },
      {
        nom: 'Le lac des Primevères et ses tours',
        texte: 'Des saules, un abri flottant pour les oiseaux, des tours d’habitation à l’horizon : autour du **lac des Primevères**, la vie se passe en étage. Dans une cuisine d’immeuble, la dépense inutile classique consiste à jeter toutes les provisions deux fois de suite, sans regarder les trous d’étagère ni l’angle du plafond. Les cocons y restent, et les courses neuves nourrissent la génération suivante.',
        photo: photoVille('neuilly-sur-marne', 'lac-primeveres.jpg', 'Le lac des Primevères à Neuilly-sur-Marne, saules penchés et tours d’habitation à l’arrière-plan', 'Le **lac des Primevères** et ses tours : en cuisine, on traite les fentes avant de refaire les courses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Primev%C3%A8res_-_Neuilly-sur-Marne_(FR93)_-_2021-04-06_-_1.jpg'),
      },
      {
        nom: 'Maison-Blanche et ses pavillons de brique',
        texte: 'Sur le domaine de **Maison-Blanche**, des pavillons de brique rouge et jaune, coiffés de tuiles, côtoient des immeubles. Emménager, c’est parfois acheter des meubles, des tapis, des rideaux. Regardez la doublure et le dessous d’une pièce d’occasion avant de payer. Un fauteuil à bas prix garni de laine infestée finit par revenir cher, une fois posé sur le tapis du salon.',
        photo: photoVille('neuilly-sur-marne', 'pavillon-renee-vivien.jpg', 'Pavillon de brique rouge et jaune à toits de tuiles, rue Renée-Vivien à Neuilly-sur-Marne', 'Un **pavillon de brique** rue Renée-Vivien : au moment de meubler, l’envers d’un fauteuil d’occasion se regarde avant l’achat.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_Rue_Ren%C3%A9e_Vivien_-_Neuilly-sur-Marne_(FR93)_-_2021-04-08_-_1.jpg'),
      },
      {
        nom: 'Les Fauvettes, l’Avenir et les lotissements du nord',
        texte: 'Au nord, le terrain remonte vers le **plateau d’Avron**, et des lotissements du XXe siècle, dont **l’Avenir** en bordure de Gagny, ont laissé des maisons à jardin. Une maison, c’est un devis plus large si la recherche part de zéro. Vous pouvez la raccourcir : ouvrez vous-même le garage, l’abri et la trappe du grenier, et envoyez-nous les photos. Le technicien ira droit aux points suspects.',
        photo: photoVille('neuilly-sur-marne', 'parc-fauvettes.jpg', 'Pelouse vallonnée, grands arbres et arbre à fleurs roses au parc des Fauvettes à Neuilly-sur-Marne', 'Le **parc des Fauvettes** : dans une maison à jardin, quelques photos des annexes raccourcissent la recherche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Fauvettes_-_Neuilly-sur-Marne_(FR93)_-_2021-04-10_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite avez-vous à Neuilly-sur-Marne ? L’identification qui évite les achats inutiles',
    intro: 'Un piège acheté pour la mauvaise espèce ne prend rien. Avant de sortir la carte bancaire, comparez votre insecte avec ces photos : c’est gratuit, et notre avis aussi.',
    items: [
      {
        nom: 'La mite alimentaire, qui coûte en provisions',
        texte: 'Ailes **gris clair puis cuivrées**, vol irrégulier dans la cuisine. Elle s’attaque aux farines, surtout les plus **grossières**, aux fruits secs, au lait en poudre, au chocolat, aux légumineuses et aux aliments pour animaux. La perte se limite aux paquets touchés si on la repère tôt. Son cycle dure de **30 à 300 jours**, d’après l’encyclopédie Wikipédia en anglais.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vivante : la reconnaître tôt limite la perte à un ou deux paquets.' },
      },
      {
        nom: 'La même, retrouvée dans un bocal vide',
        texte: 'Un papillon mort au fond d’un récipient indique que la fermeture n’était pas étanche, ou que le contenu était déjà infesté. Regardez le joint, il vaut mieux le remplacer que racheter toute la série. Une **teinte cuivrée** au bout de l’aile suffit à confirmer l’espèce, même si l’insecte est abîmé.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans un bocal, elle dénonce un joint fatigué.' },
      },
      {
        nom: 'La mite des vêtements, qui coûte en souvenirs',
        texte: 'Un petit papillon **doré** que l’on voit peu, car il se tient à l’abri du jour. Ses larves s’en prennent à la **laine**, à la **soie**, à la fourrure, aux plumes, au feutre et au cuir, soit les matières les plus onéreuses d’une garde-robe. L’adulte ne mange pas : le chasser à la main soulage, sans protéger un seul manteau.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète, et attirée par les matières les plus chères de l’armoire.' },
      },
      {
        nom: 'Les dégâts : réparables ou non ?',
        texte: 'Un trou isolé se reprise. Une zone rasée sur un col, avec **soie** et **crottes** teintées, annonce une attaque plus large. Avant de payer une réparation, faites éliminer les larves : une couturière ne peut rien contre un pli encore habité. Pas de soie mais des mues velues ? C’est peut-être un anthrène, et le raisonnement reste le même.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage abîmé** : les larves s’éliminent d’abord, la réparation vient après.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une infestation de mites finit par coûter cher à un foyer nocéen',
    paras: [
      'Parce qu’on répare au lieu de chercher. On remplace la farine, puis les céréales, puis l’étagère. L’université du Kentucky est claire : sans **trouver et détruire l’aliment infesté**, éliminer les papillons ne change rien. Un paquet de riz oublié derrière le lave-vaisselle peut donc annuler l’effet de plusieurs achats. La recherche prend du temps, elle ne demande presque pas de matériel.',
      'Parce qu’on attend. La mite des vêtements avance lentement, d’**un mois à deux ans** pour un cycle, et ce rythme donne l’illusion que rien ne presse. Un trou sur un gilet paraît anecdotique, et l’on remet l’inspection de la penderie à plus tard. Six mois plus tard, le tapis et le manteau d’hiver sont atteints, et l’on passe d’une penderie à plusieurs pièces. Le devis suit la surface : agir tôt reste la meilleure façon de le garder petit.',
      'Parce qu’on achète ce qui ne marche pas. Le **cèdre** est rarement efficace. Les **pièges** ne retiennent que des mâles. Un aérosol vidé dans une armoire n’atteint pas une larve serrée dans une couture, et il n’a rien à faire sur du linge. Mis bout à bout, ces achats n’enlèvent pas un seul cocon, et ils retardent le traitement qui l’aurait fait.',
      'Parce qu’on jette trop. Des **conserves**, des bocaux étanches, des lainages seulement voisins d’un pull troué peuvent être gardés après contrôle. Un manteau légèrement atteint se nettoie. Un tapis de qualité se traite. Notre rôle, à Neuilly-sur-Marne, est aussi de vous retenir : nous préférons sauver un objet plutôt que d’en voir partir dix par précaution.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Neuilly-sur-Marne : ce que vous payez, étape par étape',
    etapes: [
      { t: 'Le conseil et le devis, offerts', x: 'Vos photos nous permettent d’identifier l’insecte et d’estimer l’étendue. Pour une seule pièce, le traitement débute à **120 € TTC**. Pour un logement complet, nous établissons un devis sans frais, et vous restez libre de le refuser ([tarifs des mites](/tarifs/mites)).' },
      { t: 'La recherche, qui fait gagner le reste', x: 'C’est la partie la plus rentable de la visite. Paquets, étagères, plafond, tapis, manteaux, réserves : le technicien remonte à la source. Une fois trouvée, elle fixe la zone à traiter, et tout ce qui se trouve en dehors est laissé tranquille.' },
      { t: 'Le traitement, au plus juste', x: '**Aspiration** des œufs et des cocons, **vapeur sèche** sur les supports solides, **froid** pour les textiles que l’on veut conserver, **insecticide** professionnel dans les fentes si l’étendue l’exige. Aucun produit sur la nourriture, le linge ou la literie : vous n’avez rien à racheter à cause de nous.' },
      { t: 'Le suivi, pour ne pas payer deux fois', x: 'Nous laissons un **piège à phéromones** comme témoin, des consignes adaptées à votre logement et une attestation. La **garantie** court un an : si l’infestation repart, nous repassons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Neuilly-sur-Marne (93330) : cinq situations types, cinq dépenses évitées',
    cas: [
      { t: 'La cuisine que l’on voulait remplacer', x: 'Situation type : des papillons sortent des meubles, et l’on pense devoir tout changer. Les cocons sont logés dans les perforations des étagères. Aspiration, vapeur, traitement des fentes : les meubles resteraient en place, et le budget cuisine aussi.' },
      { t: 'Le tapis promis à la déchetterie', x: 'Imaginons un tapis de laine rongé sur une largeur de main, contre le mur. Le reste est sain. Une aspiration des deux faces et un passage de vapeur, ou un nettoyage spécialisé, coûteraient moins que son remplacement. La bande abîmée peut rester sous le meuble.' },
      { t: 'Le locataire qui a payé pour rien', x: 'Un occupant type a acheté lui-même des produits pendant trois mois, dans un appartement déjà infesté à son arrivée. Une photo prise le premier jour aurait tout changé. Nous établirions l’espèce et l’origine probable, puis il transmettrait l’attestation au bailleur.' },
      { t: 'La penderie de mariage', x: 'Costume, robe de soie, étole : trois pièces chères, un seul trou. Le réflexe utile serait de les emballer séparément, sans attendre. Nous contrôlerions la penderie, les pièces partiraient au nettoyage à sec ou au froid, et le traitement porterait sur le meuble.' },
      { t: 'Le restaurateur et ses sacs de farine', x: 'Jeter tout le stock avant un week-end serait ruineux. Dans ce cas imaginé, nous trierions sac par sac avec lui, écarterions les lots où l’on voit de la soie, et le traitement de la réserve se ferait après le service, denrées sorties.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Neuilly-sur-Marne : la facture est-elle pour vous, le bailleur ou la copropriété ?',
    paras: [
      'Le principe tient en une phrase : celui dont les affaires ont nourri les larves règle le traitement. **Locataire ou propriétaire**, si le foyer se trouve dans vos provisions ou vos textiles, la dépense vous revient. Demandez le prix avant, posez vos questions, puis décidez. Un message avec deux photos suffit pour obtenir cette réponse.',
      'L’exception concerne l’état du logement à la remise des clés. Selon l’article 6 de la **loi du 6 juillet 1989**, il doit être livré sans infestation de nuisibles ni de parasites, une exigence reprise parmi les critères du **logement décent**. Signalez vite, par écrit, avec des images datées, et gardez une copie de votre courrier. Payer d’abord et réclamer ensuite complique les choses.',
      'Pour une cave collective, un local commun ou une toiture, la demande passe par le **syndic** ou l’organisme gestionnaire. Une désinsectisation des communs peut être répartie dans les charges récupérables. Les cas particuliers sont expliqués dans [locataire, bailleur, syndic : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les mites à Neuilly-sur-Marne ?', a: '**Dès 120 € TTC pour une pièce**. Le prix d’un logement complet dépend du nombre de pièces, des annexes et des textiles à préserver ; il figure sur un devis gratuit ([voir la page tarifs](/tarifs/mites)).' },
    { q: 'Est-ce que je paie plus cher le soir ou le dimanche ?', a: 'Non. Nous travaillons sept jours sur sept, soirées et week-ends compris, et le tarif ne varie pas selon le créneau. Choisissez celui qui vous évite de poser une journée.' },
    { q: 'Qu’est-ce qui peut faire baisser le devis ?', a: 'Une recherche déjà bien avancée : photos nettes, annexes contrôlées, denrées regroupées, placards accessibles. Une seule pièce touchée coûte aussi moins que trois. En revanche, un traitement qui sauterait la recherche du foyer serait une fausse économie.' },
    { q: 'J’habite une tour près du lac des Primevères : traite-t-on un seul appartement ?', a: 'Oui si le foyer est chez vous, ce que l’inspection établit. Si les papillons viennent d’ailleurs, mieux vaut le savoir avant de payer : nous vous le dirons et vous orienterons vers le gestionnaire de la résidence.' },
    { q: 'Ma maison du bourg a connu des crues : l’humidité attire-t-elle les mites ?', a: 'Ce n’est pas l’eau qu’elles cherchent, mais de quoi manger. Une laine ou une farine stockée au rez-de-chaussée est exposée comme ailleurs. Si vous avez monté des affaires dans un grenier pour les protéger, pensez à les y contrôler.' },
    { q: 'Vaut-il mieux faire réparer un manteau troué ou l’abandonner ?', a: 'Commencez par éliminer les larves, au nettoyage à sec ou au froid. Demandez ensuite un avis à un professionnel de la retouche. Un trou dans une couture se reprend bien, un col rasé nettement moins.' },
    { q: 'Je stocke des croquettes dans ma remise, au bord du canal : quel contenant choisir ?', a: 'Un bac rigide à joint, de la taille d’un sac. Videz-le entièrement et essuyez-le avant de le remplir de nouveau : les larves profitent des miettes accumulées au fond.' },
    { q: 'Une plaquette à phéromones achetée en magasin me ferait-elle économiser un traitement ?', a: 'Non. Elle capture des mâles et laisse les femelles, les œufs et les larves. Gardez-la comme indicateur. Le budget utile est celui des bocaux, des housses et, si l’infestation est installée, de l’intervention.' },
    { q: 'Doit-on racheter toute l’épicerie après une infestation ?', a: 'Non, seulement ce qui a été touché ou mal fermé. Vérifiez chaque emballage à la lumière. Attendez que les étagères et les fentes aient été traitées avant de refaire le stock, sinon les achats neufs risquent le même sort.' },
    { q: 'Peut-on manger ce qui se trouvait dans un placard à mites ?', a: 'Un aliment en boîte ou en bocal étanche, oui. Un paquet qui contient des fils, des larves ou des grumeaux, non, même si ces insectes ne transmettent pas de maladie connue. En cas de réaction après un repas, consultez un médecin.' },
    { q: 'Quelles matières protéger en priorité avec un petit budget ?', a: 'La laine, la soie, la fourrure, les plumes et le feutre que vous portez peu. Quelques housses fermées pour ces pièces suffisent. Le coton et le synthétique purs peuvent rester sur l’étagère.' },
    { q: 'Mon congélateur peut-il remplacer votre intervention ?', a: 'Pour un pull ou un petit sac de graines, il rend service : deux semaines entre −18 et −20 °C pour le premier, quatre jours à −18 °C pour le second. Il ne fait rien pour la plinthe, le tapis ou l’étagère où d’autres larves se trouvent.' },
    { q: 'Je m’installe à Maison-Blanche avec des meubles d’occasion : que contrôler ?', a: 'Le dessous des sièges, les plis, les tiroirs retournés, la doublure des rideaux. De la soie ou des grains teintés : laissez l’objet dehors et envoyez-nous une image. Refuser un fauteuil est plus simple que traiter un salon. Si l’achat est déjà fait, gardez le meuble à l’écart des tapis et des lainages en attendant notre réponse.' },
    { q: 'Les larves de mites abîment-elles le bois des meubles ?', a: 'Non. Celles de la cuisine mangent des denrées, celles de la penderie des fibres animales. Elles peuvent se loger dans une fente du meuble pour s’y transformer, sans le ronger. Des galeries dans le bois ont une autre cause.' },
    { q: 'Est-il utile de laver tous les vêtements de la penderie ?', a: 'Les lainages et les soies, oui, selon leur étiquette : chaud, sèche-linge ou nettoyage à sec. Le reste peut reprendre sa place une fois le meuble propre. Vous éviterez une grosse note de pressing.' },
    { q: 'Les anciennes boules antimites sont-elles encore utilisables ?', a: 'N’en faites rien. Leur composant peut être le paradichlorobenzène, retiré des usages biocides autorisés dans l’Union européenne depuis 2008. Une housse à fermeture, avec un lainage lavé à l’intérieur, remplit mieux le même rôle.' },
    { q: 'Que se passe-t-il si des mites reviennent six mois après ?', a: 'Vous êtes sous garantie. Envoyez-nous une photo et l’état du piège. Nous cherchons si un point a été manqué ou si un nouvel objet est entré, et nous repassons si besoin. La garantie dure un an.' },
    { q: 'Faut-il s’absenter pendant le traitement ?', a: 'Cela dépend de la méthode. Aspiration, vapeur et tri se font en votre présence. Si un insecticide est appliqué dans les fentes, le technicien vous précise quand revenir dans la pièce. Rien ne vous oblige à payer une nuit ailleurs.' },
    { q: 'Vous déplacez-vous dans les villes autour de Neuilly-sur-Marne ?', a: 'Oui : [Neuilly-Plaisance](/mites/neuilly-plaisance), [Noisy-le-Grand](/mites/noisy-le-grand), [Gournay-sur-Marne](/mites/gournay-sur-marne), [Gagny](/mites/gagny) et [Villemomble](/mites/villemomble) sont limitrophes, et le tarif de départ y est identique.' },
    { q: 'Comment obtenir un prix sans rendez-vous ?', a: 'Envoyez sur WhatsApp l’insecte, le dégât et une vue de la pièce, ou appelez le **07 68 07 72 19**. Un exterminateur vous répond, pose deux ou trois questions et vous communique le prix. Vous décidez ensuite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Neuilly-sur-Marne', 'bourg, canal de Chelles, logement, cité-jardin, lotissements'),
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
      titre: 'Mites à Neuilly-sur-Marne : sept repères pour ne pas dépenser à côté',
      points: [
        '**Identifier d’abord** : deux mites, deux menus, et un avis gratuit sur photo.',
        '**Une pièce traitée tôt** revient moins cher que trois traitées tard.',
        '**Prix de départ** : 120 € TTC pour la cuisine ou la penderie.',
        '**À garder** : conserves, bocaux étanches, lainages contrôlés et lavés.',
        '**À éviter** : aérosols, cèdre, boules et achats en double.',
        '**Dans le traitement** : recherche, aspiration, vapeur sèche, froid, fentes, piège témoin.',
        '**Urgence** : 7j/7 au même tarif, avec un an de garantie.',
      ],
    },
    barometre: 'Nous ne chiffrons pas vos pertes à votre place, mais les données sur les insectes sont sourcées en bas de page. Deux articles gratuits font gagner du temps : [les mites dans la cuisine, de A à Z](/blog/mites-alimentaires-cuisine) et [les mites dans les vêtements, causes et prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant le moindre achat, vérifiez l’espèce : notre page [identifier un nuisible](/identifier-nuisible) rassemble des photos de comparaison, et un message suffit pour obtenir une confirmation.',
    methodes: {
      titre: 'Se débarrasser des mites à Neuilly-sur-Marne : le bon rapport entre l’effort et le résultat',
      intro: 'Du moins coûteux au plus technique, voici les moyens dont nous disposons. Nous nous arrêtons au premier niveau qui règle le problème.',
      items: [
        { t: 'Le tri raisonné', x: 'Il ne coûte que du temps. On retire la source, on garde le reste. Bien fait, il réduit la suite du chantier à quelques points précis.' },
        { t: 'L’aspiration des cachettes', x: 'Votre appareil fait le gros du sol ; notre matériel va dans les trous d’étagère, les gonds et la ligne du plafond, où se tiennent les cocons.' },
        { t: 'La vapeur sèche', x: 'Pas de produit à acheter ni de linge à relaver. Elle traite les étagères, les tapis solides et les sièges par la seule chaleur, avec un résultat limité aux endroits touchés.' },
        { t: 'Le grand froid', x: 'Pour ce qui a une valeur et ne supporte ni l’eau ni la chaleur. Il demande un emballage étanche et de la patience, pas un gros budget.' },
        { t: 'L’insecticide en fentes', x: 'Nous le réservons aux infestations étendues. Entre les mains d’un technicien Certibiocide, une petite quantité au bon endroit remplace avantageusement un appartement embrumé.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Neuilly-sur-Marne : six engagements qui se vérifient',
      items: [
        { t: 'Le prix avant le trajet', x: 'Vous le connaissez au téléphone ou par message, et il tient compte de ce que montrent vos photos.' },
        { t: 'Un avis sincère', x: 'Si un tri et un lavage suffisent dans votre situation, nous vous le disons et vous gardez votre argent.' },
        { t: 'Un périmètre raisonnable', x: 'Une pièce atteinte n’oblige pas à traiter tout l’appartement. Nous justifions chaque extension.' },
        { t: 'Vos biens d’abord', x: 'Nous cherchons ce qui peut être sauvé avant de parler de ce qui doit partir.' },
        { t: 'Des preuves écrites', x: 'L’attestation d’intervention sert à demander une prise en charge au bailleur ou à rassurer un contrôle d’hygiène.' },
        { t: 'Une année couverte', x: 'La garantie évite de repartir de zéro si un foyer a échappé aux recherches.' },
      ],
    },
    attente: {
      titre: 'Avant le traitement à Neuilly-sur-Marne : les gestes gratuits qui comptent',
      faire: [
        'Regrouper les **denrées sèches** sur la table, sans les mélanger.',
        'Enfermer les objets de **valeur** encore intacts dans des housses.',
        'Photographier chaque **perte** avant de la jeter.',
        'Vérifier le bas des **bacs à croquettes** et des boîtes à biscuits.',
        'Retrouver l’**état des lieux** si vous êtes locataire.',
      ],
      eviter: [
        'Racheter des **provisions** avant que le placard soit traité.',
        'Empiler les **produits antimites** les uns sur les autres.',
        'Jeter un **tapis** ou un manteau sans demander un avis.',
        'Prêter ou céder un **meuble rembourré** de la pièce touchée.',
        'Laisser un sac de déchets **ouvert** dans l’entrée.',
      ],
      note: 'Une réparation, un achat ou un traitement dépend toujours de l’espèce. Pour trancher vous-même, ouvrez notre [tableau des différences entre mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) ; et pour les peaux velues sans soie, notre page sur [les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Voici ce qui fait varier le prix à Neuilly-sur-Marne : le nombre de pièces, la présence d’un garage ou d’un grenier à fouiller, la quantité de textiles à conserver. Les horaires, eux, ne changent rien.',
    garantie: {
      titre: 'La garantie à Neuilly-sur-Marne : un traitement contre les mites payé une fois',
      paras: [
        'Vous avez réglé un traitement, vous attendez un résultat. Il se mesure sur plusieurs semaines : moins de papillons, piège sans nouvelles prises, étagères sans fils. Quelques sorties tardives restent possibles, à partir de cocons fermés avant notre passage.',
        'Si la courbe s’inverse, la garantie joue. Pendant **un an**, nous revenons voir la pièce et reprenons le traitement si besoin. Nous vous demandons seulement de tenir les denrées sous couvercle étanche et de ranger les lainages lavés : c’est la part qui dépend de vous, et la moins chère de toutes.',
      ],
    },
    pros: {
      titre: 'Professionnels de Neuilly-sur-Marne : le coût d’un stock infesté, et comment l’éviter',
      intro: 'Pour une entreprise, une mite se traduit en marchandises perdues, en heures et en réputation. Nous proposons un [devis pour les professionnels](/professionnels) et des interventions en dehors de l’activité.',
      items: [
        { t: 'Restauration collective', x: 'Volumes importants, rotation rapide, contrôles réguliers : nous vérifions les réserves sèches et fournissons l’attestation que l’on peut vous demander au titre du règlement européen n° 852/2004.' },
        { t: 'Commerces alimentaires', x: 'Trier un rayon coûte moins que le retirer. Nous isolons les références touchées et traitons les meubles, joints et plinthes hors ouverture.' },
        { t: 'Établissements de soins et foyers', x: 'Couvertures, fauteuils, réserves de goûters : deux types de mites peuvent s’y installer. La vapeur et l’aspiration passent en premier, chambre après chambre.' },
        { t: 'Ressourceries et vendeurs d’occasion', x: 'Les textiles et les meubles garnis se contrôlent à l’arrivée. Un coin d’attente et un traitement du local évitent de déprécier tout un arrivage.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites : cinq petites dépenses utiles à Neuilly-sur-Marne',
      items: [
        { t: 'Une série de bocaux à joint', x: 'L’achat le plus rentable de la liste. Il protège la farine, les fruits secs, les pâtes et le thé, et il se réutilise des années.' },
        { t: 'Trois housses à fermeture', x: 'Pour les lainages, la soie et la fourrure hors saison. Le vêtement y entre propre, sans trace de transpiration.' },
        { t: 'Des paquets plus petits', x: 'Payer un peu plus au kilo revient moins cher qu’un grand sac à moitié jeté, surtout pour la semoule, les noix et les aliments pour animaux.' },
        { t: 'Un passage sous les meubles', x: 'Le bord des tapis et l’arrière du canapé se nettoient à l’aspirateur plusieurs fois dans l’année. Coût : quelques minutes.' },
        { t: 'Un contrôle des objets que l’on accueille', x: 'Carton récupéré, manteau de seconde main, bouquet d’épis séchés : un regard avant d’entrer évite un traitement après.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Neuilly-sur-Marne : quand attendre coûterait plus cher',
      paras: [
        'Un stock de restaurant à sauver avant le week-end, une fourrure de famille en train de se dégarnir, un logement à rendre dans quelques jours : dans ces moments, l’**urgence** est aussi une question d’argent. Appelez sans tarder, l’appel et l’avis ne vous engagent à rien.',
        'Au **07 68 07 72 19**, nous répondons tous les jours. Votre **exterminateur** vous dit ce qu’il faut mettre à l’abri, annonce le prix et rejoint Neuilly-sur-Marne depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'Inutile de compter sur la **mairie** pour financer ou réaliser un traitement contre les mites dans un logement privé à Neuilly-sur-Marne. Selon l’origine, la demande s’adresse au **bailleur** ou au **syndic**. Seuls les cas d’insalubrité relèvent d’un signalement à la commune.',
  },
}

export default fiche
