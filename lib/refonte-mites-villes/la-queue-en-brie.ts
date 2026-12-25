// Mites à La Queue-en-Brie (25/12/2026). Angle : les restes. « Queue » voulait dire « extrémité » : fond de paquet, chute de laine, coin de tapis, dernier papillon. Ce qui reste au bout nourrit les mites, et c’est au bout que l’on vérifie.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/la-queue-en-brie.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94060', 'La Queue-en-Brie')
const INSEE = { label: 'Insee, La Queue-en-Brie (94060) : dossier complet, logements, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94060' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Trois cuillerées de semoule au fond d’un sachet, une chute de laine dans une boîte, le coin d’un tapis coincé sous le buffet : les mites vivent de nos restes. À La Queue-en-Brie, dont le nom signifiait autrefois « l’extrémité », nous allons au bout des placards, là où le ménage s’arrête, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à La Queue-en-Brie (94510) : les mites se cachent dans ce qui reste',
    paras: [
      'On surveille le paquet que l’on ouvre chaque matin. Personne ne surveille sa fin de vie : la poignée de flocons laissée au fond, le sachet de noix roulé derrière la boîte à thé. C’est là qu’une **mite alimentaire** pond. Même logique dans la chambre, où la **mite des vêtements** néglige le gilet de tous les jours et s’installe dans la pelote entamée ou l’écharpe tombée derrière la commode. Notre **société de désinsectisation** cherche ces fins de stock avant tout le reste.',
      'La commune s’y prête. Elle s’étend sur **9,39 km²** pour **12 241 habitants** (Insee), avec **65 %** de maisons parmi ses logements en 2023. Une maison, c’est un garage, parfois un abri ou un grenier, donc plusieurs endroits où un reste peut attendre. Mais un appartement des Marnières possède aussi son dessus d’armoire et son fond de placard : la surface change, le principe demeure.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice**, sans jour de fermeture. Ils identifient l’insecte avant de toucher à quoi que ce soit, car d’autres amateurs de miettes et de fibres circulent dans une maison : l’[anthrène à La Queue-en-Brie](/anthrenes/la-queue-en-brie), dont la larve est couverte de poils, ou les [fourmis à La Queue-en-Brie](/fourmis/la-queue-en-brie), qui défilent en colonne vers le sucre.',
    ],
  },
  chiffres: [
    { valeur: '12 241', texte: 'Caudaciens sur 9,39 km², soit 1 304 habitants au km² : de l’espace, donc des garages et des greniers où un sac oublié peut passer inaperçu.', source: GEO },
    { valeur: '2 lavoirs', texte: 'ont servi ici, un d’été sur le Morbras et un d’hiver à la Pierre Lais. Laver la laine avant de la ranger reste un bon moyen de couper les vivres aux mites.', source: wiki('La Queue-en-Brie', 'toponymie, lavoirs, glacières, forêt de Notre-Dame') },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire bien nourrie, au moment où elle abandonne le fond du paquet pour monter au plafond.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements : un seul morceau de feutre laissé au fond d’un tiroir peut faire vivre toute la ponte.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à La Queue-en-Brie : jusqu’au bout de chaque secteur, du vieux-village à la forêt',
    intro: 'La ville a grandi en absorbant les écarts autour de son vieux-village. Chaque secteur a donc son âge, ses annexes et sa manière de garder des restes. Voici où nous regardons, et pourquoi.',
    zones: [
      {
        nom: 'Le vieux-village et le lavoir d’été',
        texte: 'Au bord du **Morbras**, le lavoir a reçu sa toiture en **1843**. On y frottait le linge à la belle saison. Le conseil n’a pas pris une ride : un lainage lavé garde moins de sueur, donc moins d’attrait pour les larves. Dans les maisons de type briard qui l’entourent, nous vérifions les armoires profondes, les greniers et les tiroirs du bas, où peuvent finir les **chutes de tissu**, les gants dépareillés et les bérets de feutre.',
        photo: photoVille('la-queue-en-brie', 'lavoir-d-ete.jpg', 'Le lavoir d’été du vieux village de La Queue-en-Brie, sous sa toiture, au bord du Morbras', 'Le **lavoir d’été** : un lainage propre intéresse moins les mites qu’un pull rangé avec ses traces de sueur.', 'Al.pliar', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ancien_lavoir_de_la_queue_en_brie.jpg'),
      },
      {
        nom: 'La Pierre Lais et le lavoir d’hiver',
        texte: 'L’eau de source y était moins glaciale que celle du ruisseau : les lavandières s’y installaient en **hiver**. La saison froide n’arrête pas non plus les mites d’un logement chauffé, puisque la mite alimentaire donne des papillons dès que l’air avoisine **20 °C**. Dans les maisons voisines, nous ouvrons la réserve de l’hiver : fonds de sacs de noix, farine de châtaigne, légumes secs que l’on n’a pas terminés.',
        photo: photoVille('la-queue-en-brie', 'lavoir-pierre-lais.jpg', 'Bassin du lavoir de la Pierre Lais couvert de plantes basses, entre murets et arbres, à La Queue-en-Brie', 'Le **lavoir de la Pierre Lais**, dit d’hiver : dans une cuisine chauffée, les mites alimentaires n’ont pas de morte-saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Pierre_Lais_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'L’Hermitage, les Marmousets et leurs glacières',
        texte: 'Ces deux domaines ont eu chacun leur **glacière**, l’une pour les denrées périssables, l’autre surtout pour la viande. Le froid conservait, et il sert encore, autrement : bien conduit, il tue les larves dans la laine. Autour de ces anciennes propriétés devenues ferme ou parc, une **dépendance** peut abriter un reste de grain, une couverture de cheval, un sac de jute. Nous demandons à y jeter un œil avant de traiter la cuisine.',
        photo: photoVille('la-queue-en-brie', 'ferme-de-l-hermitage.jpg', 'Long bâtiment de ferme en pierre sous un toit de tuiles, couvert de lierre, au domaine de l’Hermitage à La Queue-en-Brie', 'Le **domaine de l’Hermitage** : dans une dépendance, un fond de sac de grain peut entretenir des mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_Hermitage_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Des Ormoies au Chemin Vert, les rues de pavillons',
        texte: 'Plus de la moitié des résidences principales (**54,6 %**) ont été achevées entre **1971 et 1990**. Dans un pavillon de cette période, le garage communique parfois avec la maison par une simple porte. Un fond de **croquettes** ou de **graines pour oiseaux** posé près de la chaudière, et les papillons font le trajet. On vide les placards de la cuisine pour rien : la fin du sac est de l’autre côté.',
        photo: photoVille('la-queue-en-brie', 'derat-rue-des-palombes.jpg', 'Rue des Palombes, pavillons au bord d’un champ cultivé à La Queue-en-Brie', 'La **rue des Palombes** : le fond d’un sac de graines au garage compte autant que les placards de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Palombes_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'La lisière de la forêt de Notre-Dame',
        texte: 'La forêt couvre **390 hectares** de la commune. En bordure, un toit peut accueillir un **nid**, et un nid vide est un reste comme un autre, avec ses plumes et son duvet. L’université du Kentucky le range parmi les points de départ des mites des vêtements. Si vos pulls se trouent à l’étage sans raison visible, nous regardons les combles, le conduit inutilisé et le dessous des tuiles accessibles.',
        photo: photoVille('la-queue-en-brie', 'pavillon-route-royale.jpg', 'Un pavillon en brique et pierre à tourelle le long de la route Royale, en lisière de la forêt', 'La **route Royale**, en lisière : les plumes d’un nid déserté peuvent nourrir des larves juste au-dessus des chambres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_For%C3%AAt_Notre_Dame_Route_Royale_-_La_Queue-en-Brie_(FR94)_-_2023-09-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à La Queue-en-Brie par ce qu’elles laissent derrière elles',
    intro: 'Une mite finit toujours par abandonner quelque chose : une aile, un fil, un trou, quelques grains. Ces quatre images montrent à la fois les insectes et leurs restes. Vous n’avez qu’une trace ? Photographiez-la, elle peut suffire.',
    items: [
      {
        nom: 'La mite des provisions, cuivre au bout des ailes',
        texte: 'Repérez l’extrémité : c’est elle qui trahit la **pyrale des fruits secs**. L’aile commence en **gris clair** et s’achève en **brun cuivré**. L’insecte se tient sur un mur ou un plafond, pas dans le paquet, car la nourriture n’intéresse que sa descendance. Une femelle peut laisser jusqu’à **300 œufs** dans des miettes, et les premiers éclosent en deux jours si les conditions s’y prêtent.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : regardez le bout de l’aile, brun cuivré, pour la distinguer de celle des vêtements.' },
      },
      {
        nom: 'Ce qu’elle abandonne dans un placard',
        texte: 'Un corps sec sur l’étagère, des fils qui collent la semoule, une peau vide, un petit cocon dans un trou de fixation. La larve, **blanc sale tirant sur le rose**, a quitté la table bien avant que vous n’arriviez. Suivre ces restes jusqu’au paquet le plus proche mène, dans bien des enquêtes, au foyer.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : autour d’elle, les fils et les grumeaux indiquent le paquet à ouvrir.' },
      },
      {
        nom: 'La mite des lainages, dorée jusqu’au bout',
        texte: 'Ici, pas de changement de teinte : **Tineola bisselliella** est d’un **blond doré** uniforme et ne dépasse pas **10 mm**. Dérangée, elle court se remettre à l’ombre. L’adulte jeûne, il n’a que des œufs à placer, une quarantaine ou une cinquantaine, dans la laine, la fourrure, la soie, la plume, le feutre. Un bout de tissu suffit pour qu’elle s’arrête.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un papillon blond qui se réfugie dans les plis quand la lumière arrive.' },
      },
      {
        nom: 'Les restes d’un lainage',
        texte: 'Après le passage des larves, il manque de la matière et il en reste d’autre : des **tubes de soie**, des plaques feutrées, des crottes qui ont pris la **couleur du fil**. Tout se concentre au bord, au col, à l’ourlet, sous un revers. Si vous ne trouvez que des petites enveloppes velues, sans aucune soie, le coupable est sans doute l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine rongé** : ce qui reste entre les fils, soie et crottes, désigne la mite.' },
      },
    ],
  },
  local: {
    titre: 'Fonds de paquets et bouts de laine : comment les mites tiennent chez les Caudaciens',
    paras: [
      'Prenons un sachet de farine. Neuf, il est fermé. Entamé, il sert. Presque vide, il n’intéresse plus personne : on le pince, on le pousse, on en ouvre un autre devant. La mite alimentaire, elle, juge ce fond de sachet très convenable. Selon l’université du Kentucky, elle a même un faible pour les **farines grossières**, sans dédaigner les fruits secs, le chocolat ou le lait en poudre. Trois restes sur une étagère forment déjà un garde-manger.',
      'La laine suit le même chemin. Un tapis coupé aux mesures d’un couloir laisse une **chute** que l’on garde « au cas où ». Une pelote dort dans un panier, des semelles de feutre dans une boîte à chaussures. Rien de tout cela n’est aspiré, porté ou lavé. Les larves y trouvent le calme et l’obscurité, puis, quand la matière manque, elles poursuivent vers l’armoire. Un inventaire honnête des « ça peut servir » vaut un bon début de traitement.',
      'La forme de la ville ajoute son grain de sel. À La Queue-en-Brie, un reste peut se trouver loin de la pièce où volent les papillons : garage, appentis, combles sous les arbres. Dans les résidences comme celle des **Marnières**, la distance se réduit, mais un papillon de cuisine peut passer d’un logement à l’autre par une porte ou une gaine. Avant de conclure qu’il vient d’à côté, il faut avoir vidé ses propres fonds de placard.',
      'Dernier piège : la fin du traitement. Quand il ne reste « plus qu’un » papillon, l’attention retombe, et la population repart d’un cocon oublié. Avec un cycle qui varie de **30 à 300 jours** pour la mite alimentaire, et qui peut atteindre deux ans pour celle des vêtements, le bout de l’histoire se vérifie, il ne se suppose pas.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à La Queue-en-Brie (94510) : quatre étapes, et rien laissé au bord',
    etapes: [
      { t: 'Montrer la trace', x: 'Aile, fil, larve, tissu percé : envoyez ce que vous avez. Nous reconnaissons l’espèce et nous annonçons un montant. Une pièce seule, cuisine ou penderie, démarre à **120 € TTC**. Pour une maison complète, une réserve ou un atelier, le devis est gratuit ([grille des prix mites](/tarifs/mites)).' },
      { t: 'Rassembler les restes', x: 'Le technicien aligne sur la table tout ce qui est entamé et l’ouvre. Puis il va vers les bords : dessus d’armoire, arrière de tiroir, bout de tapis, sacs du garage, nid sous le toit. Ce qui est atteint part en sac noué ; ce qui peut être sauvé est mis à l’écart.' },
      { t: 'Traiter ce qui ne se jette pas', x: 'Les meubles, les murs et les textiles restent, il faut donc les assainir. **Aspiration** des rainures, **vapeur sèche** là où le matériau la tolère, **froid** pour la laine délicate. Si des larves se sont éparpillées, un **insecticide ciblé** complète dans les fentes, à distance des aliments, du linge et des lits.' },
      { t: 'Compter les derniers', x: 'Quelques papillons tardifs sont possibles. Les **pièges à phéromones** permettent de les suivre et de voir leur nombre tomber. Vous disposez d’une **garantie 1 an**, avec retour du technicien si besoin, et d’une attestation si votre bailleur ou votre syndic la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à La Queue-en-Brie (94510) : cinq histoires de restes',
    cas: [
      { t: 'Le fond de sac de graines', x: 'Imaginons un hiver passé à garnir la mangeoire, puis un sac presque vide rangé contre le mur du garage. Au printemps, des papillons apparaissent dans l’arrière-cuisine. Le sac est la source, les placards sont innocents. On l’évacue fermé, on aspire autour, on traite les fentes proches.' },
      { t: 'La boîte à couture', x: 'Situation type : des coupons de lainage, un reste de feutrine, des boutons, et un voile de soie par-dessus. Les larves ont grandi là, puis gagné la penderie voisine. Nous séparons les tissus à sauver, qui partent au lavage ou au froid, et nous passons le meuble au peigne fin.' },
      { t: 'La moquette coupée au ras du mur', x: 'Les bords s’éclaircissent, juste sous la plinthe, là où l’aspirateur ne descend pas. Dans ce cas de figure, l’embout étroit retire larves et fourreaux, la vapeur sèche suit si la colle et la fibre l’acceptent, et la fente reçoit un traitement ciblé quand c’est nécessaire.' },
      { t: 'Le placard hérité dans une résidence', x: 'Prenons un nouvel occupant qui découvre un paquet de riz collé au fond d’un meuble haut, avec des cocons autour. Le reste ne lui appartient pas, le problème non plus. Photo datée, courrier au bailleur, puis traitement de la cuisine avant de la remplir.' },
      { t: 'La réserve que l’on n’a pas terminée', x: 'Dans un commerce ou une cantine, un sac de semoule entamé change de place à chaque livraison sans jamais être fini. Il suffit à infester ses voisins. Nous aidons à isoler les lots, nous traitons les fentes du local et nous posons des pièges de suivi, en dehors du service.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à La Queue-en-Brie : qui solde la note, propriétaire, bailleur ou locataire ?',
    paras: [
      'En 2023, **66,4 %** des résidences principales de la commune étaient occupées par leur propriétaire (Insee). Pour ces ménages, pas de partage à discuter : le traitement est à leur charge, et ils choisissent la date comme la méthode.',
      'En location, tout dépend de l’auteur du reste. Un paquet acheté par vous, un tapis apporté par vous : la dépense vous revient en principe. Un placard déjà habité par des larves à la remise des clés relève du bailleur, tenu par l’article 6 de la loi du 6 juillet 1989 de fournir un logement exempt d’infestation. Le parc social compte pour **23,8 %** des résidences principales : dans ce cas, c’est l’organisme bailleur qu’il faut prévenir par écrit.',
      'Quant aux parties communes, local encombré, gaine, comble partagé, leur désinsectisation est commandée par le **syndic** ou le bailleur, puis peut figurer parmi les charges récupérables. L’attestation que nous remettons dit quelle espèce a été trouvée et dans quelles pièces. Un article complet traite de la question : [nuisibles, location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement contre les mites à La Queue-en-Brie ?', a: 'Pour une seule pièce, le tarif commence à **120 € TTC**. Dans une maison où le garage, la cuisine et l’étage sont concernés, nous préparons un devis gratuit à partir de vos photos. Les repères sont sur la page [prix mites](/tarifs/mites).' },
    { q: 'Un fond de paquet de farine peut-il vraiment infester toute une cuisine ?', a: 'Oui. Quelques cuillerées nourrissent plusieurs larves, et une seule femelle pond de 100 à 300 œufs. Une fois grandies, les larves quittent le paquet, donc les adultes suivants apparaissent un peu partout. La fin du paquet mérite plus d’attention que son début.' },
    { q: 'Que faire des graines pour oiseaux qui restent après l’hiver, dans mon garage caudacien ?', a: 'Examinez-les dehors. Si elles sont saines, versez-les dans un bidon à couvercle étanche. En cas de doute sur une petite quantité, quatre jours au congélateur à −18 °C conviennent. Si elles sont pleines de fils, enfermez-les dans un sac et débarrassez-vous-en.' },
    { q: 'Je garde des chutes de tapis et des pelotes : dois-je tout jeter ?', a: 'Non. Triez : ce qui est percé ou couvert de soie se met à part, ce qui est sain se lave ou se nettoie, puis va dans une boîte vraiment hermétique. Ce que vous n’utiliserez pas, donnez-le propre. Un reste enfermé ne nourrit personne.' },
    { q: 'Ma maison borde la forêt de Notre-Dame : les papillons du soir sont-ils des mites ?', a: 'Pas forcément. Un papillon attiré par la lampe du salon n’a pas le comportement d’une mite des vêtements, qui fuit la clarté. Celle de la cuisine a des ailes de deux couleurs. Prenez une photo posée, de près : la réponse vient vite.' },
    { q: 'Un nid d’hirondelle ou de moineau vide peut-il provoquer des trous dans mes pulls ?', a: 'C’est une piste sérieuse. Les plumes d’un nid abandonné font partie du menu de la mite des vêtements, qui passe ensuite aux armoires. Nous vérifions que le nid est bien déserté avant toute action : tant qu’il est occupé, il reste en place.' },
    { q: 'Peut-on éviter les mites en lavant la laine à l’ancienne, comme au lavoir ?', a: 'Le lavage aide, car il retire la sueur qui attire les larves. Pour tuer œufs et larves, il faut plutôt un **lavage à chaud**, un nettoyage à sec ou un passage au sèche-linge, si l’étiquette le permet. Sur une infestation installée, cela ne dispense pas de traiter la penderie.' },
    { q: 'Dans une résidence des Marnières, faut-il prévenir les voisins ?', a: 'Si vos paquets sont sains et que des papillons de cuisine continuent d’arriver, oui, parlez-en à l’étage et au gestionnaire. Avant cela, contrôlez vos propres restes. Une mite des vêtements, elle, voyage peu à la lumière : cherchez-la d’abord chez vous.' },
    { q: 'Où pondent les mites alimentaires exactement ?', a: 'Sur la nourriture ou à côté, dans les miettes et les plis d’emballage. L’éclosion demande de 2 à 14 jours. D’où l’intérêt d’aspirer les coins d’étagère et pas seulement de les essuyer : l’éponge pousse les miettes vers les trous.' },
    { q: 'Pourquoi les larves s’éloignent-elles de la nourriture ?', a: 'Pour se transformer. Une fois rassasiées, elles cherchent un angle, le plus haut possible, et tissent un cocon entre mur et plafond. Les voir ramper là-haut signifie que le repas est terminé et que la relève se prépare.' },
    { q: 'Mes conserves et mes bocaux sont-ils concernés ?', a: 'Une conserve fermée et un bocal à joint ne le sont pas. Aspirez tout de même l’étagère et ses angles avant de les remettre en place : des larves peuvent s’être cachées à côté d’eux, sans avoir touché à leur contenu.' },
    { q: 'Les mites des vêtements mangent-elles le cuir et le feutre ?', a: 'Oui, en plus de la laine, de la soie, de la fourrure et des plumes. Un vieux chapeau, des chaussons en feutre ou un étui de cuir oublié peuvent donc servir de point de départ. Notre article sur les [mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) détaille ces sources.' },
    { q: 'Est-ce que les mites transmettent des maladies ?', a: 'Aucune transmission n’est connue, et ni l’une ni l’autre ne pique. Des personnes sensibles peuvent réagir à la mite des vêtements par une allergie. Un aliment garni de fils et de crottes se jette, sans discussion, et un médecin reste le bon interlocuteur en cas de symptôme.' },
    { q: 'Un congélateur domestique convient-il pour un pull ?', a: 'S’il descend réellement à **−18 °C**, oui, à condition de laisser le vêtement au moins **deux semaines** dans un sac étanche. Pour un tapis ou une fourrure, la place manque : le technicien propose alors une autre méthode ou organise le passage au froid.' },
    { q: 'Que valent les pièges collants vendus pour les mites ?', a: 'Ils capturent des mâles d’une espèce donnée et renseignent sur leur présence. Les femelles déjà fécondées pondent tout de même, et les larves n’y viennent pas. Nous en posons après un traitement pour contrôler, jamais à sa place.' },
    { q: 'Il me reste des boules antimites et des blocs de cèdre : puis-je m’en servir ?', a: 'Les anciennes boules au paradichlorobenzène contiennent une substance interdite comme biocide dans l’Union européenne depuis 2008. Le cèdre, lui, n’a que rarement un effet, d’après l’université du Kentucky. Voilà deux restes à ne pas remettre en service.' },
    { q: 'Devrai-je quitter la maison pendant le traitement ?', a: 'Cela dépend de la méthode. L’aspiration et la vapeur sèche demandent seulement de laisser la pièce libre. Si un insecticide ciblé est nécessaire, le technicien vous indique les pièces à éviter et pour combien de temps, avant de commencer.' },
    { q: 'Quand saurai-je que c’est vraiment terminé ?', a: 'Lorsque les pièges ne prennent plus rien sur la durée d’un cycle et qu’aucun fil neuf n’apparaît. Pour la laine, plus lente, la surveillance s’étale sur des mois. C’est l’un des rôles de la garantie d’un an.' },
    { q: 'Dans quelles communes voisines venez-vous pour des mites ?', a: 'Nous traitons les [mites à Ormesson-sur-Marne](/mites/ormesson-sur-marne), à [Noiseau](/mites/noiseau), à [Sucy-en-Brie](/mites/sucy-en-brie), à [Santeny](/mites/santeny), au [Plessis-Trévise](/mites/le-plessis-trevise), à [Chennevières-sur-Marne](/mites/chennevieres-sur-marne) et à [Pontault-Combault](/mites/pontault-combault). Pour le reste de la région, consultez la page [traitement anti-mites](/services/mites).' },
    { q: 'Comment joindre rapidement un exterminateur de mites ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp. Joignez une photo du reste suspect, fond de paquet, bout de tissu, angle de mur, et précisez si vous êtes en maison ou en appartement. Le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('La Queue-en-Brie', 'toponymie, lavoirs, glacières, forêt de Notre-Dame'),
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
      titre: 'Se débarrasser des mites à La Queue-en-Brie (94510) : aller au bout en 7 points',
      points: [
        '**Le fond du paquet** compte plus que le paquet neuf : c’est là que la mite alimentaire s’installe.',
        '**Le bout de laine oublié** nourrit les larves qui troueront ensuite la penderie.',
        '**Hors de la cuisine** aussi : garage, grenier, appentis et nid vide font partie de la recherche.',
        '**Un prix de départ** : 120 € TTC la pièce, devis gratuit au-delà ([voir les tarifs](/tarifs/mites)).',
        '**Quatre gestes** : tri, aspiration, vapeur sèche ou froid, insecticide ciblé seulement si nécessaire.',
        '**Une urgence** se traite tous les jours, dimanche et fériés compris, sans majoration.',
        '**La fin se vérifie** : pièges de contrôle et garantie d’un an.',
      ],
    },
    barometre: 'Tailles, durées, nombre d’œufs : nous n’avançons aucun chiffre sans indiquer d’où il vient, et les références sont réunies en bas de page. Côté cuisine, notre guide montre [comment trouver l’aliment infesté](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Votre trace ne ressemble à aucune de celles décrites ici ? Passez par l’outil [identifier un nuisible](/identifier-nuisible), qui classe les insectes de la maison d’après une photo ou un indice.',
    methodes: {
      titre: 'Élimination des mites à La Queue-en-Brie : une méthode pour chaque sorte de reste',
      intro: 'Un aliment se jette, un meuble se nettoie, une fourrure se soigne. Le bon traitement dépend de ce que vous ne voulez pas perdre.',
      items: [
        { t: 'Le tri des entamés', x: 'Tout ce qui est ouvert passe à la lumière, du sachet de levure au sac de croquettes. C’est l’étape la moins technique, et celle dont dépend la réussite des autres.' },
        { t: 'L’aspiration des bords', x: 'Rainure de tiroir, liseré de moquette, dos de plinthe, trou de taquet : les larves aiment les limites. L’aspirateur les suit, puis son sac quitte la maison bien fermé.' },
        { t: 'La vapeur sèche', x: 'Elle porte la chaleur dans l’épaisseur d’un tapis ou d’un joint, avec très peu d’eau. Ni résidu ni protection prolongée : son efficacité tient à la minutie du passage.' },
        { t: 'Le froid prolongé', x: 'Lointain cousin des glacières de l’Hermitage et des Marmousets, il préserve les matières fragiles. Il exige un emballage hermétique, une température stable et deux semaines au minimum.' },
        { t: 'L’insecticide ciblé et les pièges', x: 'Le premier atteint les larves dispersées dans les fentes, posé par un technicien Certibiocide. Les seconds, à phéromones, surveillent la suite. Aucun des deux ne remplace le tri.' },
      ],
    },
    pourquoi: {
      titre: 'Les raisons de confier vos mites à notre société de désinsectisation à La Queue-en-Brie',
      items: [
        { t: 'Nous finissons ce que le tri commence', x: 'Vous avez vidé les placards ; nous nous occupons des trous, des angles et des annexes où le reste s’est glissé.' },
        { t: 'Une habitude des maisons', x: 'Garage attenant, combles, vide sous l’escalier : la recherche tient compte de tout le bâtiment, pas seulement de la pièce où l’on voit voler.' },
        { t: 'Un chiffre avant le départ', x: 'Le montant est donné sur photo, à partir de 120 € TTC. Le week-end et le soir ne l’alourdissent pas.' },
        { t: 'La main légère sur les produits', x: 'Si l’aspiration et la vapeur règlent le problème, nous nous arrêtons là. L’insecticide n’est jamais un réflexe.' },
        { t: 'Une arrivée discrète', x: 'Sur simple demande, le véhicule ne porte aucune marque. Les mites n’ont rien de honteux, mais cela reste votre affaire.' },
        { t: 'Un écrit et un suivi', x: 'Attestation pour le bailleur, le syndic ou un contrôle d’hygiène, et un an de garantie pour rattraper le dernier cocon.' },
      ],
    },
    attente: {
      titre: 'Mites à La Queue-en-Brie : préparer le passage du technicien sans disperser les restes',
      faire: [
        'Regrouper sur une table tous les **paquets entamés**.',
        'Conserver une **trace** dans un petit sachet : aile, larve ou fil.',
        'Vérifier le **fond des sacs** au garage et dans l’abri.',
        'Mettre les **chutes de laine** et les pelotes dans un sac fermé.',
        'Repérer sous le toit un éventuel **nid vide**, sans y toucher.',
      ],
      eviter: [
        'Vider un paquet infesté dans une **poubelle ouverte** de la cuisine.',
        'Transvaser un fond de sachet douteux dans un **bocal propre**.',
        'Asperger les étagères d’un **insecticide ménager** avant la visite.',
        'Changer une malle de laine **de pièce** pour s’en débarrasser.',
        'Croire à la fin de l’histoire dès que **le vol cesse**.',
      ],
      note: 'Un tapis dégarni avec des mues poilues dans la trame ? Lisez d’abord notre article sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement), le reste de la démarche en dépend.',
    },
    tarifsIntro: 'À La Queue-en-Brie, le prix d’un traitement anti-mites suit le nombre d’endroits à reprendre : une cuisine seule, une penderie, ou une maison avec garage et combles. Trois photos permettent de le fixer avant que nous partions.',
    garantie: {
      titre: 'Le dernier papillon à La Queue-en-Brie : ce que couvre la garantie contre les mites',
      paras: [
        'Le « dernier » papillon n’est pas toujours le dernier. Un adulte sorti d’un vieux cocon peut voler dans les semaines qui suivent le traitement, sans que rien ne recommence. Écrivez la date, regardez le piège, laissez les bocaux fermés.',
        'Si l’on revoit des larves ou des fils frais, le bout n’est pas atteint. Durant **un an**, vous nous appelez, nous reprenons la recherche à partir des nouvelles traces et nous retraitons si besoin. De votre côté, deux engagements suffisent : pas de denrée entamée hors d’un récipient étanche, pas de lainage rangé sans avoir été nettoyé.',
      ],
    },
    pros: {
      titre: 'Professionnels de La Queue-en-Brie : fins de lots, réserves et mites',
      intro: 'De la Croix Saint-Nicolas à Pince-Vent, la commune compte des zones d’activités et des commerces. Les mites y profitent des lots que l’on ne termine pas.',
      items: [
        { t: 'Restauration et cuisine collective', x: 'Contrôle des sacs entamés, des bacs et des dessous d’étagères, traitement des fentes loin des denrées. Le règlement (CE) n° 852/2004 demande des procédures contre les organismes nuisibles : notre attestation vous aide à les documenter.' },
        { t: 'Commerces alimentaires', x: 'Retours, invendus, vrac : ces fins de lots se mettent à part dès le premier fil suspect. Nous intervenons avant l’ouverture ou après la fermeture.' },
        { t: 'Entrepôts et ateliers', x: 'Feutre, cuir, garnitures, sacs de graines : selon ce que vous stockez, la mite à chercher n’est pas la même. Devis après visite ou sur photos.' },
        { t: 'Établissements d’accueil', x: 'Couvertures, tapis, coussins : une inspection des lingeries et des réserves repère le foyer avant qu’il ne gagne les chambres. Plus d’informations sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination : ne plus rien laisser aux mites à La Queue-en-Brie',
      items: [
        { t: 'Terminer les paquets', x: 'Prévoir un repas des restes : lentilles, semoule et noix y passent avant que l’on rouvre un sachet.' },
        { t: 'Réduire les contenants entamés', x: 'Un seul bocal par denrée, avec joint. Deux farines ouvertes, c’est deux fois plus de fonds à surveiller.' },
        { t: 'Décider du sort des chutes', x: 'Laine, feutre, plumes : utiles, elles vont en boîte étanche ; inutiles, elles quittent la maison propres.' },
        { t: 'Aspirer là où ça s’arrête', x: 'Bout de tapis, pied de mur, arrière de meuble. Quelques minutes sur les bords valent mieux qu’une heure au milieu de la pièce.' },
        { t: 'Fermer la saison des oiseaux', x: 'Au printemps, on finit ou on enferme les graines ; quand un nid est définitivement vide, on le retire.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à La Queue-en-Brie (94510) : quand le reste devient envahissant',
      paras: [
        'Des larves dans le lait en poudre, des papillons en nombre avant de recevoir, une réserve professionnelle atteinte : nous prenons ces appels en **urgence**, sept jours sur sept, sans que l’heure ou le jour modifie le tarif.',
        'Composez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp. En quelques questions, le technicien vous indique ce qu’il faut enfermer, ce qu’il vaut mieux ne pas déplacer, et le prix du traitement. Nous partons ensuite de Saint-Maurice avec le matériel adapté.',
      ],
    },
    mairieNote: 'La **mairie de La Queue-en-Brie** ne prend pas en charge les mites d’une habitation. En location, écrivez à votre **bailleur** ; en copropriété, au **syndic**. Le service d’hygiène compétent peut être alerté si un local à l’abandon ou un logement très dégradé attire des insectes chez ses voisins.',
  },
}

export default fiche
