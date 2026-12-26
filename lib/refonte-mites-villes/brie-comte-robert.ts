// Mites à Brie-Comte-Robert (25/12/2026). Angle : une fois par an. La ville a sa fête médiévale et sa fête des Roses ; chez soi aussi, il y a ce que l’on ne sort qu’une fois l’an (costume, manteau de ski, farine à crêpes, plaid) : c’est là que les mites ont le temps.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/brie-comte-robert.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77053', 'Brie-Comte-Robert')
const INSEE = { label: 'Insee, dossier complet, Brie-Comte-Robert (77053) : logements par type et époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77053' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une cape de feutre pour la fête médiévale, un châle pour la fête des Roses, un sachet de farine pour les crêpes de février : certaines choses ne servent qu’une fois par an. Les 364 autres jours, elles attendent, et les mites adorent ce qui attend. À Brie-Comte-Robert, c’est par ces oubliés du calendrier que nous commençons la recherche du foyer.',
  societe: {
    titre: 'Société de désinsectisation à Brie-Comte-Robert (77170) : les mites et tout ce qui ne sert qu’une fois l’an',
    paras: [
      'L’université du Kentucky l’observe : les vêtements portés régulièrement sont rarement atteints. L’inverse mérite réflexion. Un costume, une étole de cérémonie, un bonnet de montagne passent l’année entière dans le noir, et la **mite des vêtements** y trouve laine, soie, feutre, plume ou cuir. En cuisine, même histoire avec la **mite alimentaire** : farine spéciale, noix achetées pour un gâteau, vermicelles d’un seul dessert. Une **société de désinsectisation** pose donc une question inhabituelle : que sortez-vous le moins ?',
      'Brie-Comte-Robert réunit **19 003 habitants** (Insee) dans une ville au centre médiéval et aux quartiers récents. Les volumes de rangement n’y ont rien de commun, d’une cave ancienne à la penderie intégrée d’un appartement neuf. Ce qui les rapproche, c’est l’étagère du haut, la valise sous le lit, la boîte marquée « fêtes ». Nous inspectons ces rangements dormants avant de traiter la pièce où le papillon s’est montré.',
      'Nos intervenants **Certibiocide** arrivent de Saint-Maurice par la N19, le week-end aussi. Ils reconnaissent d’autres hôtes qui profitent des affaires remisées. Un lit d’appoint déplié pour des invités et des piqûres au matin orientent vers les [punaises de lit à Brie-Comte-Robert](/punaises-de-lit/brie-comte-robert). Un carton de décorations rongé oriente vers la [dératisation à Brie-Comte-Robert](/deratisation/brie-comte-robert).',
    ],
  },
  chiffres: [
    { valeur: '28,5 %', texte: 'des résidences principales datent de 2006 à 2020. Un placard neuf reçoit pourtant, dès le premier jour, des affaires qui ont déjà des années.', source: INSEE },
    { valeur: '61,6 %', texte: 'des logements briards sont des appartements (5 570 en 2023) : peu de grenier, et des objets rares rangés tout près des objets quotidiens.', source: INSEE },
    { valeur: '1 mois à 2 ans', texte: 'pour un cycle de mite des vêtements. Entre deux fêtes annuelles, une génération entière peut grandir dans un costume.', source: UKY_609 },
    { valeur: '300 jours', texte: 'au maximum pour un cycle de mite alimentaire, 30 au minimum selon la même source. Une farine gardée d’une Chandeleur à l’autre laisse le temps d’en voir défiler plusieurs.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Brie-Comte-Robert : l’objet annuel à vérifier, du château au grand parc',
    intro: 'Pour chaque secteur, nous avons imaginé l’objet qui sort le moins. Le vôtre est peut-être différent : l’exercice consiste à le trouver avant les larves, ou juste après elles.',
    zones: [
      {
        nom: 'Le château et les maisons voisines',
        texte: '**L’objet annuel : le costume.** La ville organise une fête médiévale, et une cape de laine ou un chapeau de feutre font de très bons déguisements. Le lendemain, ils portent des traces de transpiration, qui attirent les larves vers le col et les coutures. S’ils sont remisés tels quels dans une maison ancienne, au fond d’une malle, l’année suivante peut réserver une mauvaise surprise. Nous contrôlons la malle, son contenu et le sol autour, puis nous traitons les fentes.',
        photo: photoVille('brie-comte-robert', 'chateau.jpg', 'Une tour ronde en pierre du château de Brie-Comte-Robert', 'Le **château de Brie-Comte-Robert** : une cape de laine rangée sans lavage après la fête attire les mites jusqu’à l’année suivante.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Brie_-_Brie-Comte-Robert_(FR77)_-_2023-09-30_-_11.jpg'),
      },
      {
        nom: 'La place du Marché et le centre',
        texte: '**L’objet annuel : l’ingrédient d’une seule recette.** Farine de sarrasin, poudre d’amande, fruits confits : on en utilise cent grammes et le reste attend. Autour de la **place du Marché**, commerces de bouche et logements partagent parfois le même immeuble ancien. La mite alimentaire vole d’une étagère à l’autre sans se soucier des usages. Avant le traitement, nous vérifions les denrées rares en premier, car ce sont elles qui restent ouvertes le plus longtemps.',
      },
      {
        nom: 'Autour de l’ancien couvent des Minimes',
        texte: '**L’objet annuel : le linge de cérémonie.** Dans ces rues résidentielles, maisons et jardins laissent de la place aux armoires. Une robe de baptême, un voile de soie, un costume de mariage n’en sortent que pour une grande occasion. Ils méritent une housse vraiment close et un contrôle annuel, même sans occasion. En cas de larves, le froid convient à ces matières délicates. Le traitement du meuble, du plancher et des tapis se fait pendant ce délai.',
        photo: photoVille('brie-comte-robert', 'minimes.jpg', 'Le grand bâtiment à volets de l’ancien couvent des Minimes, aujourd’hui entouré de rues résidentielles', 'Le bâtiment des **Minimes** : dans les maisons du quartier, le linge de cérémonie est une cible tranquille pour les mites.', 'Luso-Tuga', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Couvent_des_Minimes.JPG'),
      },
      {
        nom: 'Le grand parc et ses abords',
        texte: '**L’objet annuel : la couverture de pique-nique.** Un plaid de laine étalé près du plan d’eau récolte miettes, herbe et sueur, puis retourne dans le coffre ou au garage jusqu’aux beaux jours. Il cumule tout ce que la larve apprécie. Lavez-le à la fin de la saison et non au début de la suivante. Dans les logements proches du parc, nous regardons aussi le sac de graines acheté pour les oiseaux de l’hiver, s’il n’a pas été terminé.',
        photo: photoVille('brie-comte-robert', 'parc-mitterrand.jpg', 'Le plan d’eau du grand parc de Brie-Comte-Robert sous un ciel bleu', 'Le **plan d’eau du grand parc** : le plaid de laine se lave après le dernier pique-nique, avant que les mites ne s’y installent.', 'SC Lusoense', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Francois_Mitterrand_-_Brie2.jpg'),
      },
      {
        nom: 'Le Petit Val, le Moulin fleuri et Villemeneux',
        texte: '**L’objet annuel : la tenue de neige.** Bonnet, chaussettes de laine, gants doublés, veste garnie de plume : tout rentre dans le même sac au retour des vacances. Dans une résidence récente, ce sac va en haut du dressing ; dans une maison du hameau de **Villemeneux**, il peut rejoindre un abri. Nous le vidons sur une surface claire, séparons fibres animales et synthétiques, puis contrôlons le rangement lui-même. Un sac de sport s’aspire aussi, jusque dans ses coutures, avant le traitement du placard.',
      },
    ],
  },
  especes: {
    titre: 'Quatre découvertes à faire en ouvrant un carton annuel à Brie-Comte-Robert',
    intro: 'Vous sortez les affaires de la fête, de la neige ou du réveillon, et quelque chose bouge. Comparez avant de secouer : un insecte écrasé ou une trace effacée se lit moins bien.',
    items: [
      {
        nom: 'Dans la boîte à pâtisserie : l’aile cuivrée',
        texte: 'Entre les décors en sucre et la poudre d’amande apparaît un papillon dont l’aile change de teinte à mi-longueur, **du gris clair au cuivre**. C’est la mite alimentaire. Elle a pu pondre jusqu’à 300 œufs. La boîte entière est à contrôler, y compris les caissettes en papier et le paquet de noix tombé au fond.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une visiteuse possible de la boîte à pâtisserie que l’on ouvre une fois l’an.' },
      },
      {
        nom: 'Sous l’étagère du haut : un adulte desséché',
        texte: 'Il est mort là, sans que l’on sache quand. Retournez la planche ou passez une lampe sous son bord. Une larve sur le départ, **rosée ou blanc sale**, de 12 à 14 mm au plus, indiquerait une génération récente. Un cocon ouvert et vide indiquerait un départ. Les deux peuvent se trouver au même endroit.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : sous une étagère rarement visitée, elle invite à chercher des cocons.' },
      },
      {
        nom: 'Au fond de la malle : un éclat d’or',
        texte: 'Un papillon de moins d’un centimètre file sous la cape. Pas de dessin, une couleur de paille brillante : la **mite des vêtements**. Elle n’a plus besoin de manger. Ses larves, elles, ont trouvé le feutre du chapeau, la doublure de soie ou le col de fourrure. Refermez la malle et photographiez par l’entrebâillement.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : la malle à costumes lui offre l’ombre et le calme qu’elle recherche.' },
      },
      {
        nom: 'Sur le costume : une broderie de trop',
        texte: 'Des tubes blanchâtres suivent la couture, des grains colorés s’accrochent à la trame, et le tissu manque par endroits. C’est l’ouvrage de plusieurs **larves**. Un costume composite aide au diagnostic : elles ont mangé la laine et délaissé l’acrylique. Si vous trouvez des dépouilles velues sans aucun fil, pensez à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine abîmée par des mites** : sur un costume, les fibres synthétiques voisines peuvent rester intactes.' },
      },
    ],
  },
  local: {
    titre: 'L’année d’une mite à Brie-Comte-Robert, vue depuis quatre rangements',
    paras: [
      '**Après l’hiver.** Écharpes, gants, manteaux, plaids : la saison froide finit et tout rentre d’un coup. C’est le moment qui décide de l’année. Une pièce lavée puis enfermée dans une housse étanche n’intéresse guère les larves. Une pièce rangée « telle quelle, elle n’a presque pas servi » porte des traces de sueur invisibles. Prévoyez deux paniers près de la porte : ce qui va au lavage, ce qui part au pressing. Rien ne regagne l’armoire sans être passé par l’un des deux.',
      '**À la belle saison.** Les fêtes de la ville, les baptêmes et les mariages font sortir les tenues rares. Profitez-en pour regarder la boîte entière et pas seulement ce dont vous avez besoin. Les larves de la mite des vêtements se développent au mieux vers 28 °C ; un rangement sous un toit chauffé par le soleil peut s’en rapprocher. Déplacez les lainages les plus précieux vers une pièce plus fraîche et plus visitée.',
      '**À la rentrée.** Le cartable ressort, et avec lui les paquets entamés avant les vacances. Une cuisine fermée plusieurs semaines n’a pas été inspectée. La mite alimentaire peut y avoir bouclé son cycle, qui peut ne durer que 25 jours. Avant de racheter, ouvrez farines, céréales et goûters restés au placard. Dix paquets vérifiés à ce moment-là évitent d’exposer tous les achats de l’automne.',
      '**En fin d’année.** Chocolats, fruits secs, épices à pain d’épices : les denrées rares arrivent ensemble. Les restes se prolongent jusqu’au printemps. La chaleur du logement permet à la mite de cuisine de voler en janvier comme en juin, à partir de 20 °C environ. Fixez une date de fin aux provisions de fête, et rangez les décorations végétales, épis et fleurs séchées, dans une boîte à part, contrôlée avant et après usage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Brie-Comte-Robert (77170) : un inventaire que l’on ne fait qu’une fois',
    etapes: [
      { t: 'La photo et la question du calendrier', x: 'Vous montrez l’insecte ou le dégât, et vous dites quand l’objet a servi pour la dernière fois. Nous identifions la mite et chiffrons le passage : **120 € TTC au minimum** pour une cuisine ou une penderie, devis gratuit si plusieurs rangements sont en cause ([tarif du traitement des mites](/tarifs/mites)).' },
      { t: 'L’ouverture des rangements dormants', x: 'Haut de placard, malle, valise, boîte à gâteaux, coffre de lit : le technicien les ouvre un par un. Il compare ensuite avec les rangements de tous les jours. En quelques vérifications, le foyer principal se dessine et le traitement se précise.' },
      { t: 'Le soin des objets et du meuble', x: 'Cocons et fils sont retirés par **aspiration**. La **vapeur sèche** passe sur les parois, les tapis et les valises assez solides. Les tissus rares sont confiés au **froid**. Un **insecticide professionnel** peut compléter dans une fente, jamais sur une denrée, un vêtement ou un matelas.' },
      { t: 'Le rendez-vous de contrôle', x: 'Vous gardez une liste d’objets à revoir et la date conseillée. Les **pièges à phéromones** surveillent les mâles entre-temps. L’attestation et la garantie d’**un an** couvrent justement une année entière, donc une saison complète de fêtes, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Brie-Comte-Robert (77170) : cinq objets sortis trop tard, situations types',
    cas: [
      { t: 'Le costume de fête', x: 'Situation type : à quelques jours d’un défilé, une cape de laine montre trois trous et des fils. Les larves vivantes se cachent dans l’ourlet. La cape part au nettoyage à sec, ce qui règle son cas à temps. La malle, les autres déguisements et le bas du placard sont contrôlés, puis traités dans la foulée.' },
      { t: 'La farine de la Chandeleur', x: 'Imaginons un sachet rouvert un an plus tard, collant et voilé. Il se jette sans hésiter. Les papillons, eux, ont déjà visité les paquets voisins. Nous passons le placard au crible, retirons les cocons des perçages, et proposons une règle simple : une farine de fête s’achète en petit et se finit le mois même.' },
      { t: 'Le service à fondue et son napperon', x: 'Cas imaginé dans une résidence récente : un carton d’ustensiles, un napperon de feutre et quelques sachets d’épices. Deux espèces peuvent s’y rencontrer. Nous séparons les denrées des textiles, identifions chaque trace et traitons le placard selon ce que nous trouvons. L’acier et la faïence se lavent, rien de plus.' },
      { t: 'L’armoire de la chambre d’amis', x: 'Situation type : elle ne s’ouvre que pour les visites. Couvertures de laine et oreillers de plume y passent onze mois. L’invité découvre le trou avant l’hôte. La literie atteinte est séparée de la literie saine, l’armoire reçoit notre traitement, et la prochaine réserve se compose de couettes lavables sous housse.' },
      { t: 'La vitrine de saison d’un commerçant', x: 'Supposons un magasin du centre qui conserve ses décors : gerbes d’épis, tissus feutrés, couronnes. Au déballage, des papillons des deux sortes. Les végétaux infestés sont écartés, les textiles triés, la réserve traitée après dégagement. Le décor suivant se range en caisses fermées, étiquetées à la date du contrôle.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Brie-Comte-Robert : qui paie, l’occupant, le bailleur ou l’immeuble ?',
    paras: [
      'Une malle, une réserve de pâtisserie, une garde-robe vous appartiennent. Le traitement des mites qui s’y sont installées est donc à votre charge, que vous soyez propriétaire ou non. C’est la situation courante, et la moins compliquée : vous décidez de la date, de la méthode et des objets à garder.',
      'Le cas diffère si l’insecte vous attendait. Un locataire entre une seule fois dans les lieux, et ce jour-là compte : l’article 6 de la **loi du 6 juillet 1989** oblige à livrer un logement indemne de nuisibles et de parasites, ce que reprend la définition de la décence. Ouvrez tous les placards pendant l’état des lieux. Des cocons consignés sur ce document valent mieux qu’un souvenir.',
      'Dans les résidences, un local peu visité fonctionne comme une grande malle collective. S’il abrite la source, écrivez au **syndic** ou au gestionnaire. Les frais de désinsectisation des espaces communs peuvent se retrouver dans les charges du locataire. Un point complet figure dans [copropriété et location : la facture des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment ranger un costume après la fête médiévale de Brie ?', a: 'Lavez ou faites nettoyer tout ce qui contient de la laine, du feutre, de la soie ou du cuir, même porté une seule journée. Attendez le séchage complet. Glissez ensuite chaque pièce dans une housse étanche et notez la date. Les accessoires en métal ou en plastique peuvent rester à part.' },
    { q: 'Je loue ou je prête des costumes : que contrôler au retour ?', a: 'Le col, les poignets, l’ourlet et la doublure, là où la peau et la sueur ont laissé une trace. Un vêtement revenu ne rejoint pas les autres avant son nettoyage. Une tringle réservée aux retours, loin des tenues propres, évite de mélanger le sain et le douteux.' },
    { q: 'Quel est le prix pour traiter une seule penderie à Brie-Comte-Robert ?', a: 'Il débute à **120 € TTC**, comme pour une cuisine. Si la penderie, la cave et la cuisine sont concernées ensemble, un devis gratuit précise le total. Les samedis, dimanches et soirées sont facturés comme les autres jours.' },
    { q: 'Mon appartement a moins de vingt ans : d’où viennent ces mites ?', a: 'De ce que vous y avez apporté, ou d’un paquet acheté depuis. L’âge de l’immeuble n’entre pas en ligne de compte. Une couverture d’enfance, un tapis hérité, une boîte de fruits secs suffisent. Cherchez l’objet le plus ancien ou le moins utilisé de la pièce.' },
    { q: 'La farine de sarrasin de l’an dernier est-elle encore bonne ?', a: 'Regardez d’abord sa date, puis versez-en un peu dans une assiette. Des fils, des amas ou des larves imposent de la jeter, sachet fermé, hors du logement. Si elle semble propre, transvasez-la et consommez-la vite. Une farine grossière compte parmi les aliments favoris de la mite.' },
    { q: 'Une maison ancienne près du château est-elle plus exposée ?', a: 'Elle offre davantage de recoins, une cave, parfois un grenier avec un nid abandonné. Cela multiplie les endroits oubliés, sans condamner la maison. Une visite annuelle de ces volumes, avec une lampe, vaut mieux qu’une inquiétude permanente. Nous pouvons les inspecter pendant l’intervention.' },
    { q: 'Le retour du ski est-il un moment à risque pour mes affaires ?', a: 'Le moment à surveiller est le rangement. Bonnets, chaussettes et gants de laine se lavent avant de disparaître pour des mois. Une veste garnie de plume se nettoie selon son étiquette. Le sac se vide, s’aspire et se ferme. Vous retrouverez alors l’ensemble en bon état.' },
    { q: 'Mes décorations de Noël peuvent-elles contenir des mites ?', a: 'Celles en plastique, en verre ou en métal, non. Celles en épis, en fleurs séchées ou en feutre peuvent nourrir l’une ou l’autre espèce. Inspectez-les en sortant le carton, puis avant de le refermer. Une boîte rigide avec joint remplace utilement le carton ouvert.' },
    { q: 'Que faire d’une robe de mariée atteinte par des larves ?', a: 'Isolez-la dans un emballage étanche et ne la frottez pas. Selon la matière, un pressing ou un passage au froid d’au moins deux semaines, entre −18 et −20 °C, peut convenir. Montrez-nous les photos avant de choisir. Le traitement du meuble se fait à part, robe sortie.' },
    { q: 'Les larves percent-elles les vêtements en lin ou en coton de l’été ?', a: 'Elles recherchent des fibres animales. Un lin troué a probablement une autre histoire. Vérifiez les mélanges, les galons, les boutons recouverts de feutre. Une robe d’été rangée contre un manteau de laine infesté ne sera pas son repas, mais secouez-la dehors avant de la remettre.' },
    { q: 'Combien de fois par an faut-il inspecter ses placards ?', a: 'Deux moments suffisent dans la vie courante : la fin de l’hiver pour les lainages, la rentrée pour les denrées. Ajoutez une vérification à chaque sortie d’un objet rare. Après un traitement, rapprochez les contrôles pendant quelques semaines, puis reprenez ce rythme.' },
    { q: 'Un sac aspiré sous vide protège-t-il un pull ?', a: 'Il fait barrière s’il reste intact et si le pull était sain. Ne comptez pas sur lui comme traitement : si des larves sont enfermées avec le vêtement, il faut le laver ou le confier au froid. Si le sac se regonfle, sa fermeture n’est plus étanche : remplacez-le et regardez le contenu.' },
    { q: 'J’ai mangé une part de gâteau avant de voir un ver dans la noix : que risqué-je ?', a: 'On ne connaît pas de maladie transmise par cet insecte. Le désagrément est réel, mais il ne justifie pas de paniquer. Jetez le reste du paquet. En cas d’allergie connue ou de malaise, contactez un médecin ou un pharmacien.' },
    { q: 'Le cèdre, la lavande ou un savon parfumé remplacent-ils la housse ?', a: 'Non. Le placard en cèdre protège rarement, d’après l’université du Kentucky, et un parfum ne retire aucune larve. La combinaison utile reste un vêtement propre et une fermeture sans jour. Parfumez vos armoires pour le plaisir, sans compter dessus.' },
    { q: 'J’ai hérité d’une malle avec des boules antimites : puis-je porter ces vêtements ?', a: 'Pas avant de les avoir aérés dehors et nettoyés. Des boules anciennes peuvent contenir du paradichlorobenzène, retiré des usages biocides dans l’Union européenne depuis 2008. Ne remettez pas ces boules en service et tenez-les loin des enfants.' },
    { q: 'Puis-je surveiller mes placards avec un piège toute l’année ?', a: 'Oui, comme signal. Une plaquette pour mite alimentaire dans la cuisine attire les mâles de cette espèce et vous alerte. Renouvelez-la selon sa notice. Si elle se remplit, cherchez le foyer ou appelez-nous, car elle ne détruit ni les œufs ni les larves.' },
    { q: 'Le traitement va-t-il tacher ou parfumer mes affaires ?', a: 'Vos affaires ne reçoivent pas de produit. Celles qui sont atteintes passent par un lavage, un nettoyage à sec ou le froid. L’aspiration et la vapeur concernent les meubles et les textiles qui les supportent. Un insecticide éventuel reste cantonné aux fentes.' },
    { q: 'Je ne sors ce tapis que pour les fêtes : comment le garder roulé ?', a: 'Aspirez l’endroit et l’envers, assurez-vous qu’il est sec, puis emballez-le entièrement, extrémités comprises. Rangez-le hors du sol de la cave. Une fois l’an, déroulez-le, même si vous ne recevez personne, et regardez les bords à la lumière.' },
    { q: 'Mes parents habitent Combs-la-Ville et ma sœur Périgny : intervenez-vous là-bas ?', a: 'Oui, ces deux communes sont limitrophes de Brie-Comte-Robert. Consultez [mites à Combs-la-Ville](/mites/combs-la-ville) ou [mites à Périgny](/mites/perigny). Le [service de lutte contre les mites](/services/mites) couvre aussi le reste de l’Île-de-France.' },
    { q: 'Quand appeler si la fête est dans quelques jours ?', a: 'Tout de suite. Envoyez la photo du costume ou du placard sur WhatsApp, au **07 68 07 72 19**, avec la date de l’événement. Nous vous disons ce qui peut être sauvé à temps, ce qui doit être isolé, et nous préparons un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Brie-Comte-Robert', 'centre historique, fêtes, quartiers, Villemeneux, parc et plan d’eau'),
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
      titre: 'Se débarrasser des mites à Brie-Comte-Robert (77170) : 7 dates à cocher',
      points: [
        '**Le jour de la découverte** : une photo, un sac fermé, rien de secoué.',
        '**Le jour de l’appel** : l’espèce et le prix, dès 120 € TTC pour une pièce ([voir les tarifs](/tarifs/mites)).',
        '**Le jour du passage** : ouverture des rangements dormants, puis traitement.',
        '**Les semaines suivantes** : pièges observés, denrées en bocaux.',
        '**La fin de l’hiver** : lainages lavés, housses closes.',
        '**La veille d’une fête** : costume et nappe contrôlés à temps.',
        '**Toute l’année** : garantie d’un an, et une urgence prise en charge 7j/7.',
      ],
    },
    barometre: 'Une année, c’est aussi le temps qu’il faut pour vérifier un conseil. Nos données chiffrées proviennent des références réunies plus bas. À lire au bon moment : [les mites alimentaires](/blog/mites-alimentaires-cuisine) avant les fêtes, [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) avant le printemps.',
    interventionNote: 'Papillon de cuisine ou papillon de malle ? Le [tableau des différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) répond en quelques lignes. Pour une bête sans ailes, ouvrez plutôt [l’aide à l’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites : cinq méthodes, selon le temps qui reste avant la prochaine occasion',
      intro: 'Une robe portée dans un an et un costume attendu samedi n’appellent pas la même réponse. Le délai compte autant que la matière, et nous vous demandons les deux.',
      items: [
        { t: 'Tout de suite : tri et aspiration', x: 'La malle ou le placard est vidé, trié, puis aspiré dans ses angles. C’est la seule étape qui ne se reporte pas, car elle retire la nourriture et une partie des larves.' },
        { t: 'Dans la visite : la vapeur sèche', x: 'Ce traitement se fait sur place, sur une étagère, une valise rigide ou un tapis robuste. L’objet refroidit, sèche et retrouve son usage. Une matière qui craint la chaleur en est dispensée.' },
        { t: 'Sur plusieurs semaines : le froid', x: 'Parfait pour un vêtement dont on n’a pas besoin avant longtemps. On l’emballe, on inscrit la date de sortie, on n’ouvre pas avant.' },
        { t: 'Au cas par cas : l’insecticide', x: 'Le technicien l’emploie dans un joint ou derrière un caisson lorsque des larves y sont réfugiées. Il s’assure que rien de comestible ni de textile n’est à proximité.' },
        { t: 'Entre deux saisons : les pièges', x: 'Ils tiennent la garde quand personne n’ouvre le placard. Une capture vous prévient avant la prochaine fête, mais ne dispense pas de chercher la source.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier vos mites à Brie-Comte-Robert plutôt que de remettre à l’an prochain',
      items: [
        { t: 'Une recherche inhabituelle', x: 'Nous commençons par ce que vous n’utilisez pas. C’est là que les larves ont eu du temps.' },
        { t: 'Un avis sur vos objets', x: 'Costume, tapis, étole, malle : vous savez lequel se soigne et lequel a trop souffert.' },
        { t: 'Un prix arrêté', x: 'Le montant est annoncé avant la visite et ne dépend ni de la saison ni du jour.' },
        { t: 'Une méthode au choix', x: 'Si vous préférez éviter tout produit, dites-le : aspiration, vapeur et froid sont examinés d’abord.' },
        { t: 'Un passage sans enseigne', x: 'Le véhicule banalisé, sur demande, évite les questions des invités et du voisinage.' },
        { t: 'Une année de suivi', x: 'Garantie, attestation et liste des objets à revoir vous accompagnent jusqu’à la saison suivante.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Brie-Comte-Robert : ouvrir peu, noter tout',
      faire: [
        'Lister ce qui n’a **pas servi** depuis un an.',
        'Refermer la **malle suspecte** et y coller une étiquette.',
        'Vérifier les **farines de fête** et les fruits secs.',
        'Sortir un **costume attendu** de son placard, sous emballage.',
        'Prendre une **photo d’ensemble** du rangement.',
      ],
      eviter: [
        'Déballer un carton atteint sur le **canapé**.',
        'Porter une **cape trouée** au milieu d’autres manteaux.',
        'Laver la malle à **grande eau**, au risque de l’abîmer.',
        'Vaporiser un **répulsif parfumé** sur la soie.',
        'Remettre le tri à la **prochaine saison**.',
      ],
      note: 'Votre carton de lainages contient des mues poilues et pas un seul fil ? Le coupable a d’autres habitudes : découvrez [l’anthrène, d’où il vient et comment l’arrêter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Brie-Comte-Robert, un placard annuel et une cuisine quotidienne ne demandent pas le même temps de travail. Nous chiffrons d’après vos photos et la liste des rangements à ouvrir.',
    garantie: {
      titre: 'Une garantie d’un an à Brie-Comte-Robert : le temps de refaire le tour du calendrier',
      paras: [
        'Les tout premiers temps, un papillon tardif peut sortir d’un cocon que rien ne laissait voir. Inscrivez sa date et surveillez la suite. En l’absence de larves, de fils récents et de dégâts nouveaux, le résultat se confirme de semaine en semaine.',
        'Si un signe d’activité réapparaît, même des mois plus tard en ouvrant un carton, contactez-nous. Pendant **un an**, nous revenons examiner ce qui avait été vu et ce qui ne l’avait pas été, puis nous engageons un autre traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Brie-Comte-Robert : stocks de saison, tenues et décors face aux mites',
      intro: 'Commerces du centre, zone commerciale de la Haie Passart, restaurants, associations de fêtes : tous ont une réserve qui ne tourne qu’à certaines périodes. Nous intervenons en dehors de l’affluence, sur devis.',
      items: [
        { t: 'Boulangeries et chocolateries', x: 'Les ingrédients de saison se contrôlent à l’arrivée et au dernier jour de vente. Le règlement (CE) n° 852/2004 impose des mesures contre les nuisibles, qui concernent aussi les stocks dormants.' },
        { t: 'Restaurants et salles de réception', x: 'Épices rares, farines spéciales, nappages de feutre : nous relevons ce qui reste d’un banquet à l’autre, puis nous traitons la réserve vidée.' },
        { t: 'Troupes, associations et loueurs de costumes', x: 'Portants, malles et accessoires sont examinés avant la saison. Une remise à zéro annuelle limite les mauvaises découvertes de dernière minute.' },
        { t: 'Magasins de vêtements et de sport', x: 'Les collections d’hiver invendues attendent dans une réserve. Nous vérifions laines, plumes et cuirs avant leur retour en rayon.' },
      ],
    },
    prevention: {
      titre: 'Cinq rendez-vous annuels contre les mites, à noter sur le calendrier briard',
      items: [
        { t: 'Mars, le lavage des lainages', x: 'Tout ce qui a été porté passe au lavage ou au pressing avant la housse. Le reste ressort pour une inspection.' },
        { t: 'Juin, le tour des hauteurs', x: 'Étagères supérieures, combles, dessus d’armoire : une lampe, un aspirateur, et l’on sait ce qui s’y trouve.' },
        { t: 'Septembre, la revue du garde-manger', x: 'Les restes d’avant l’été sont ouverts, triés, transvasés. Les courses reprennent sur une étagère propre.' },
        { t: 'Novembre, l’ouverture des cartons de fête', x: 'On vérifie tôt, afin d’avoir le temps de nettoyer ou de remplacer un textile ou une décoration.' },
        { t: 'Janvier, la fin des provisions', x: 'Noix, chocolats, épices : on finit, on partage ce qui est intact, on ferme le reste. Rien n’attend la fête suivante.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Brie-Comte-Robert (77170) : la fête n’attendra pas',
      paras: [
        'Un défilé, un mariage, un banquet, une ouverture de magasin : certaines dates ne se déplacent pas. Si vous découvrez des larves à l’approche de l’une d’elles, traitez la situation comme une **urgence**. Nous répondons 7j/7, y compris en soirée, avec le même tarif qu’un jour ordinaire.',
        'Contactez le **07 68 07 72 19** par téléphone ou WhatsApp. L’**exterminateur** trie avec vous ce qui presse et ce qui peut attendre, vous communique le prix du traitement et réserve un passage à Brie-Comte-Robert.',
      ],
    },
    mairieNote: 'La **mairie de Brie-Comte-Robert** n’a pas à intervenir pour des mites dans une malle ou une cuisine privées. Alertez-la si un immeuble laissé à l’abandon ou insalubre entretient une infestation, après avoir écrit au **propriétaire** ou au **syndic**.',
  },
}

export default fiche
