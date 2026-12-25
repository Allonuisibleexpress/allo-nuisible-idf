// Mites à Marolles-en-Brie (25/12/2026). Angle : la clairière. Le nom de la ville voudrait dire « la grande clairière » : contre les mites, on dégage un espace net, on avance parcelle par parcelle, et l’on ne remet en place que ce qui est sain.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/marolles-en-brie.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94048', 'Marolles-en-Brie')
const INSEE = { label: 'Insee, dossier complet, Marolles-en-Brie (94048) : logements, période d’achèvement et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94048' }
const WIKI_VILLE = wiki('Marolles-en-Brie', 'toponymie, forêt, Réveillon, lieux et monuments')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un placard plein, un grenier plein, un garage plein : les mites aiment les endroits où l’on ne circule plus. À Marolles-en-Brie, dont le nom signifierait « la grande clairière », nous commençons par ouvrir un espace vide et propre. Le traitement part de là et gagne le reste, parcelle après parcelle.',
  societe: {
    titre: 'Société de désinsectisation à Marolles-en-Brie (94440) : faire de la place, puis traiter les mites',
    paras: [
      'Traiter une armoire bourrée à craquer revient à débroussailler dans le noir. Pour que l’aspirateur atteigne la rainure et que la vapeur touche l’étagère, il faut d’abord du vide. Notre **société de désinsectisation** organise ce vide : une table, un lit ou un coin de garage dégagé sert de clairière, et tout ce qui sort du meuble y passe à la lumière avant d’être classé.',
      'La ville s’y prête par son bâti. L’Insee compte **87,5 % de maisons** sur 1 871 logements en 2023, et **69,1 %** des résidences principales ont été achevées entre 1971 et 1990. Voilà des maisons qui peuvent avoir accumulé plusieurs vies de famille : tapis d’un ancien salon, manteaux d’un parent, réserve de conserves et de farines au sous-sol. Les deux mites y trouvent leur compte, la **mite alimentaire** en bas, la **mite des vêtements** à l’étage.',
      'Nos techniciens **Certibiocide** rejoignent Marolles depuis Saint-Maurice, chaque jour de la semaine, sans majoration tardive ni dominicale. Une photo leur permet déjà d’écarter deux confusions : l’anthrène, dont la larve poilue perce aussi les lainages ([anthrènes à Marolles-en-Brie](/anthrenes/marolles-en-brie)), et la fourmi ailée, qui n’a rien à voir avec une mite ([fourmis à Marolles-en-Brie](/fourmis/marolles-en-brie)).',
    ],
  },
  chiffres: [
    { valeur: '87,5 %', texte: 'de maisons parmi les logements marollais : la recherche d’un foyer de mites s’étend du sous-sol aux combles.', source: INSEE },
    { valeur: '69,1 %', texte: 'des résidences principales ont été terminées entre 1971 et 1990. Moquettes, placards intégrés et vieux tapis y sont à examiner de près.', source: INSEE },
    { valeur: '50 jours', texte: 'pour un cycle typique de mite alimentaire. Une étagère mal dégagée au premier tri peut relancer le vol en moins de deux mois.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille d’une mite des vêtements adulte. Dans une penderie serrée, elle passe inaperçue tant que l’on ne sort rien.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Où les mites prennent-elles racine à Marolles-en-Brie ? Cinq parcelles à éclaircir',
    intro: 'La partie bâtie de la commune est serrée entre la forêt de Notre-Dame, le domaine de Grosbois et la vallée du Réveillon. À l’intérieur, le logement change d’une rue à l’autre, et l’encombrement avec lui.',
    zones: [
      {
        nom: 'La Belle Image et les demeures à lucarnes',
        texte: 'Toit pentu, lucarnes, vieux mur de pierre : la **Belle Image** rappelle le Marolles d’avant les pavillons. Sous une pente de toit, un placard bas peut s’enfoncer loin, et l’on ne voit plus ce qu’il y a au bout. C’est la parcelle la plus boisée d’une maison. Nous la vidons vers une chambre dégagée, puis nous cherchons des **étuis de soie** le long des lattes et, au-dessus, un éventuel nid dont les plumes auraient nourri les larves.',
        photo: photoVille('marolles-en-brie', 'belle-image.jpg', 'Logis à lucarnes de la Belle Image derrière son mur de pierre et son portail', 'La **Belle Image** : sous les combles, le fond d’un placard bas doit être vidé pour être inspecté.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Belle_Image_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le square du Héron-Cendré et les maisons de ville',
        texte: 'Ces maisons groupées partagent une cour et des murs. Quand la place manque, les réserves de la cuisine peuvent finir dans un **placard sous l’escalier**, avec l’aspirateur, le panier du chien et un sac de croquettes. Un tel mélange profite à la mite alimentaire, car personne n’en voit le fond. Une heure de tri change tout. Ce qui se mange part en contenants rigides, ce qui ne se mange pas change d’étage, et le placard redevient un lieu que l’on peut balayer du regard.',
        photo: photoVille('marolles-en-brie', 'square-du-heron-cendre.jpg', 'Maisons de ville autour d’une cour plantée, square du Héron-Cendré', 'Le **square du Héron-Cendré** : un placard sous l’escalier trop rempli peut dissimuler un foyer de mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_H%C3%A9ron_Cendr%C3%A9_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La ferme de Combault et le vieux village',
        texte: 'La grange et l’étable de cette ferme datent d’avant 1770. Dans les bâtiments de ce genre, l’épaisseur des murs et la profondeur des dépendances invitent à **remettre à plus tard**. Une malle de couvertures glissée derrière des planches peut attendre dix ans que l’on s’en occupe. Les larves, elles, n’attendent pas. Si vous avez une remise de cet ordre, ne la videz pas d’un bloc : dégagez deux mètres carrés, ouvrez une malle, décidez, puis passez à la suivante.',
        photo: photoVille('marolles-en-brie', 'ferme-de-combault.jpg', 'Maison en moellons et chevrons apparents de la ferme de Combault, avec ses jardinières', 'La **ferme de Combault** : une dépendance se trie malle par malle, sur un sol dégagé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Combault_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_2.jpg'),
      },
      {
        nom: 'Le mail des Champs et les pavillons',
        texte: 'Gazon, hautes haies, garages attenants : le Marolles des années 1971 à 1990. Dans une maison de cet âge, une chambre d’enfant peut être devenue bureau, puis débarras. Le lit sert de support à des piles, l’armoire garde un manteau de ski et un duvet en plumes. Voilà une **pièce qui se referme**. Les larves de la mite des vêtements s’y nourrissent à l’abri du passage. Nous conseillons d’y remettre un peu d’air avant même de parler de produit.',
        photo: photoVille('marolles-en-brie', 'mail-des-champs.jpg', 'Allée arborée du mail des Champs, gazon et haute haie', 'Le **mail des Champs** : dans un pavillon, la chambre devenue débarras mérite la première visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Champs_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'L’allée du Renard, à la lisière de la forêt',
        texte: 'Au nord et à l’est, la forêt de Notre-Dame touche les jardins. Près des arbres, on peut être tenté de nourrir les mésanges tout l’hiver, et d’avoir pour cela un **seau de graines** dans l’abri. Ce seau est la clairière à l’envers : un petit tas dense, sombre, oublié. Videz-le à la fin de la saison au lieu de le compléter. Et regardez sous les tuiles de l’abri : un ancien nid peut y fournir des plumes à l’autre espèce de mite.',
        photo: photoVille('marolles-en-brie', 'derat-allee-du-renard.jpg', 'L’allée du Renard sous les arbres de la forêt de Notre-Dame', 'L’**allée du Renard** : les graines destinées aux oiseaux se gardent en boîte étanche, loin de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Renard_-_Marolles-en-Brie_(FR94)_-_2022-05-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites de Marolles : quatre clichés pour savoir quel meuble vider en premier',
    intro: 'Vider la maison entière pour un papillon n’aurait aucun sens. L’identification désigne une pièce, parfois un seul meuble. Voici comment lire ce que vous avez sous les yeux.',
    items: [
      {
        nom: 'Deux couleurs sur l’aile : videz le garde-manger',
        texte: 'La base est **claire**, presque grise ; l’extrémité vire au **cuivre**. Vous tenez la pyrale des fruits secs, la mite alimentaire. Sa larve a pu grandir dans la farine, le chocolat, les noix, les pâtes, le lait en poudre. Laissez les chambres tranquilles et consacrez votre énergie aux placards de la cuisine et à tout ce qui se mange ailleurs dans la maison.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : son aile à deux teintes désigne la cuisine et le cellier.' },
      },
      {
        nom: 'Un cadavre bicolore : videz l’étagère du dessus',
        texte: 'Un adulte mort tombe, une larve monte. Entre les deux se trouve l’étagère fautive. Sortez-en chaque paquet et cherchez un **grain relié à un autre par un fil**. La chenille responsable, de 12 à 14 mm, est blanchâtre avec parfois un reflet rosé. Une fois repue, elle abandonne le paquet : le sachet vide de larves n’est donc pas forcément innocent.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : sortez un à un les paquets rangés au-dessus d’elle.' },
      },
      {
        nom: 'Une lueur dorée : videz la penderie',
        texte: 'Uni, brillant, étroit, ce papillon part se cacher dès que la porte s’ouvre. Il s’agit de la **mite des vêtements**. Comptez de 40 à 50 œufs par femelle, puis des larves crème qui atteignent environ 1,3 cm. Elles vivent dans la laine, la fourrure, le feutre, les plumes, la soie ou le cuir, et préfèrent ce que l’on ne met plus.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : unie et dorée, elle signale un textile animal resté immobile.' },
      },
      {
        nom: 'Des trous sans papillon : videz ce qui l’entoure',
        texte: 'Une étoffe rongée, des **tubes de soie**, des crottes de la teinte du fil : les larves ont mangé ici, et les voisins de cintre sont suspects. Écartez deux doigts entre chaque vêtement et regardez les cols. Le même dégât accompagné de dépouilles velues, sans soie, revient à l’anthrène, qui se traite selon une autre enquête.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine percé** : les pièces rangées contre lui doivent être contrôlées aussi.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites s’épaississent dans les maisons bien remplies de Marolles',
    paras: [
      'L’encombrement ne crée pas les mites, il les **protège**. Une larve a besoin de peu : une fibre, un grain, un pli. Elle profite surtout de la tranquillité. Quand trois couvertures en cachent une quatrième, celle du dessous n’est ni secouée, ni aspirée, ni regardée. L’université du Kentucky relève d’ailleurs que les vêtements portés avec régularité sont rarement atteints. Ce qui circule se défend tout seul.',
      'Une maison garde aussi la mémoire de ceux qui en sont partis. Un duvet, un uniforme, un chapeau, un tapis de couloir : chacun a une raison d’être encore là, et personne n’a de raison de le toucher. L’**objet conservé par affection** mérite une boîte propre et fermée. Laissé en vrac, il devient une réserve de fibres animales au milieu du linge courant.',
      'Côté cuisine, le remplissage prend une autre forme : les **doubles**. Quand on ne voit plus la semoule qui reste, on en rachète. La plus ancienne recule contre le mur, parfois à côté d’un four qui la réchauffe. Un cycle de mite alimentaire peut se boucler en vingt-cinq jours dans les cas les plus rapides. Le paquet oublié a donc eu mille fois le temps de servir de berceau.',
      'Enfin, une maison trop pleine se traite mal, et c’est un argument de méthode. Une fente cachée par des cartons reste une fente non traitée. Le technicien peut faire du bon travail sur un mètre carré dégagé, pas à travers un tas. Voilà pourquoi nous parlons de place avant de parler d’insecticide, et pourquoi le tri fait partie du traitement au même titre que la vapeur.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Marolles-en-Brie (94440) : ouvrir, trier, nettoyer, refermer',
    etapes: [
      { t: 'Ouvrir la clairière', x: 'Nous vous indiquons au téléphone la surface à dégager : une table suffit pour un placard, un lit nu pour une penderie. Vos photos fixent l’espèce et le tarif, **dès 120 € TTC** pour une pièce, devis gratuit au-delà ([prix du traitement contre les mites](/tarifs/mites)).' },
      { t: 'Trier à découvert', x: 'Tout sort par petites quantités, jamais d’un bloc. Le technicien observe chaque paquet ou chaque pli et répartit : à garder, à assainir, à évacuer. Le meuble vidé révèle alors les cocons, les étuis et les rainures habitées.' },
      { t: 'Nettoyer jusqu’au bord', x: '**Aspiration** des angles, des lattes et des trous de cheville ; **vapeur sèche** sur ce qui supporte la chaleur ; **froid** pour l’étoffe fragile. Un **insecticide** ne se justifie que dans les fentes profondes, à distance des denrées, du linge et de la literie.' },
      { t: 'Refermer sans recharger', x: 'On ne remet que du sain, en contenant clos, en laissant voir le fond. Un piège à phéromones reste sur place pour repérer les mâles attardés. Notre **garantie 1 an** couvre la suite, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Marolles-en-Brie (94440) : cinq encombrements types à éclaircir',
    cas: [
      { t: 'La chambre du fils, devenue débarras', x: 'Situation type : sur un lit d’une place, dix ans de manteaux et de couettes. Un papillon doré file quand on soulève la pile. Nous dégageons le sol, trions pièce par pièce, isolons deux lainages rongés, puis aspirons le sommier, la plinthe et le dessous du lit. La chambre retrouve un matelas visible.' },
      { t: 'Le cellier aux trois paquets de farine', x: 'Imaginons un sous-sol où des provisions se sont superposées. Le premier paquet est sain, le deuxième contient des fils, le troisième est une toile. Des larves ont déjà gagné le plafond. Le lot atteint sort en sac noué, les angles sont aspirés, les fissures traitées, et la réserve repart de zéro dans des bocaux.' },
      { t: 'Le tapis d’Orient sous une armoire normande', x: 'Dans ce scénario, l’armoire n’a pas bougé depuis l’installation. La partie du tapis qu’elle couvre a perdu sa laine. À deux, nous déplaçons le meuble vidé, aspirons l’envers et l’endroit, puis jugeons si la vapeur sèche convient à la teinture. L’arrière de l’armoire reçoit le même soin.' },
      { t: 'La maison à vider après une succession', x: 'Supposons des héritiers face à une maison entière. Avant de répartir les objets, il faut savoir lesquels voyagent avec des larves. Nous établissons un ordre : textiles animaux d’abord, denrées ensuite, meubles en dernier. Chacun repart avec du sain, et la maison peut être vendue propre.' },
      { t: 'L’appartement d’une petite résidence', x: 'Tous les Marollais n’ont pas un pavillon : 12,4 % des logements sont des appartements. Cas type : un placard d’entrée de soixante centimètres, manteaux et croquettes ensemble. Deux espèces possibles, un seul meuble. Nous le vidons, séparons les usages et traitons les fentes en une visite.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Marolles-en-Brie : la dépense revient-elle à l’occupant, au bailleur ou à la copropriété ?',
    paras: [
      'Avec **80,6 %** de résidences principales occupées par leur propriétaire (Insee, 2023), le cas le plus simple domine à Marolles : la maison, son contenu et ses mites relèvent de la même personne. Le devis lui est adressé, et lui seul décide de l’étendue du tri.',
      'En **location**, on regarde ce qui a apporté l’insecte. Un sac de graines du locataire ou son tapis : à lui de financer l’intervention. Un placard déjà garni de cocons à l’entrée dans les lieux : le bailleur est concerné, puisque la loi du 6 juillet 1989 (article 6) lui demande un logement décent et sans infestation. Service-public.fr confirme qu’un logement envahi par des nuisibles ne répond pas à cette définition.',
      'En **résidence**, un local commun encombré devient le problème de tous. Vieux tapis dans un couloir de caves, plumes dans une gaine de toiture : le syndic fait vider et traiter, et la désinsectisation des parties communes entre dans les charges récupérables. Notre attestation décrit la zone concernée. Pour approfondir : [qui règle la facture des nuisibles dans un logement loué ou une copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour des mites dans une maison de Marolles-en-Brie ?', a: 'Une cuisine ou une penderie se traite **dès 120 € TTC**. Si le sous-sol, une chambre et un cellier sont concernés, un devis gratuit précise le total. Les photos de l’encombrement comptent autant que celles de l’insecte ([tarifs des traitements mites](/tarifs/mites)).' },
    { q: 'Dois-je vider toute ma maison avant votre visite ?', a: 'Surtout pas. Déplacer des piles entières répand larves et cocons d’une pièce à l’autre. Dégagez une table et un passage devant le meuble suspect. Le reste se fait avec le technicien, dans un ordre qui évite de contaminer la zone propre.' },
    { q: 'Ma maison date des années 1980 : la moquette d’origine peut-elle nourrir des mites ?', a: 'Si elle contient de la laine, oui. Les larves s’attaquent aux bords et aux surfaces couvertes par un meuble. Une moquette entièrement synthétique ne les nourrit pas ; l’étiquette ou un fil que vous nous montrez permet de trancher avant le traitement.' },
    { q: 'Nous vivons près de la forêt de Notre-Dame : les mites viennent-elles des bois ?', a: 'La forêt n’est pas le suspect principal. La mite alimentaire arrive avec une denrée, la mite des vêtements avec un textile, ou depuis un nid d’oiseau abandonné. Vérifiez l’abri de jardin et la toiture avant d’accuser les arbres.' },
    { q: 'Le garage de mon pavillon marollais sert de réserve : que contrôler ?', a: 'Les croquettes, les graines, les paquets de riz ou de pâtes achetés d’avance, puis les tapis roulés et les vêtements de chantier en laine. Ouvrez chaque contenant. Un fil de soie dans un pli de sac vaut une alerte.' },
    { q: 'Comment trier une vieille malle sans disperser les larves ?', a: 'Posez-la sur un drap clair, dans une pièce peu meublée. Sortez un textile à la fois, observez-le, placez-le dans un sac fermé selon son état. Aspirez la malle vide, puis secouez le drap dehors. Une photo de ce que vous trouvez nous aide à conclure.' },
    { q: 'Je dois vendre la maison de mes parents à Marolles : pouvez-vous intervenir avant ?', a: 'Oui. Nous inspectons les textiles, la cuisine et les combles, puis nous traitons les foyers repérés. L’attestation indique l’espèce et les pièces concernées, ce qui répond aux questions d’un acquéreur attentif.' },
    { q: 'Les mites reviennent-elles si je garde les mêmes meubles ?', a: 'Le meuble n’est pas coupable. Ce sont ses rainures, ses trous de taquet et l’arrière du panneau qui retiennent des cocons. Aspirés, puis traités à la vapeur ou au moyen d’un produit localisé, ils reprennent leur place après le traitement.' },
    { q: 'Qu’est-ce qui attire la mite alimentaire dans une cuisine rangée ?', a: 'Un simple paquet déjà infesté à l’achat. Les farines grossières ont sa préférence, avec les fruits secs, le chocolat, les graines et les croquettes. L’ordre ne l’empêche pas d’entrer, mais il permet de la voir plus tôt.' },
    { q: 'Quels aliments faut-il jeter, et lesquels garder ?', a: 'Jetez ce qui contient des fils, des larves ou des amas. Gardez ce qui était en boîte de conserve ou en bocal à joint. Entre les deux, un sachet voisin s’ouvre et s’examine. Un petit sac de graines douteux peut passer quatre jours à −18 °C.' },
    { q: 'Les mites des vêtements volent-elles vers la lumière ?', a: 'Non, elles la fuient. Un papillon qui tourne près d’une lampe de cuisine est bien plus probablement une mite alimentaire. Vous hésitez entre les deux ? Lisez [comment différencier les mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Y a-t-il un danger pour la santé ?', a: 'On ne connaît pas de maladie transmise par ces insectes, et ils ne piquent personne. La mite des vêtements peut toutefois déclencher une réaction allergique. En présence de piqûres, cherchez du côté des [puces](/puces/marolles-en-brie) ou des [punaises de lit](/punaises-de-lit/marolles-en-brie).' },
    { q: 'Peut-on congeler une couette en plumes ou un manteau de fourrure ?', a: 'Oui, si l’appareil est assez grand et descend entre −18 et −20 °C. La pièce reste au moins deux semaines, dans un emballage étanche. C’est la durée retenue par English Heritage pour les textiles de collection.' },
    { q: 'Un placard en cèdre résout-il le problème ?', a: 'Rarement, d’après l’université du Kentucky. Le bois parfumé n’enlève ni les œufs ni les larves déjà présents. Il occupe même l’esprit à la place des vrais gestes : vider, aspirer, nettoyer la laine, refermer.' },
    { q: 'Pourquoi trouvez-vous des larves loin de la nourriture ?', a: 'La chenille de la mite alimentaire s’éloigne quand elle a fini de grandir. Elle grimpe vers un angle, parfois à l’autre bout de la pièce, et s’enferme dans un cocon. Le plafond fait donc partie de la zone à inspecter.' },
    { q: 'Utilisez-vous un insecticide dans tous les cas ?', a: 'Non. Le traitement d’un foyer unique, bien dégagé, peut se limiter au tri, à l’aspiration et à la vapeur sèche. Le produit devient utile quand des larves occupent des fissures inaccessibles. Il n’est jamais déposé sur un aliment, un vêtement ou un matelas.' },
    { q: 'Les pièges achetés en magasin peuvent-ils remplacer un traitement ?', a: 'Un piège à phéromones retient des mâles et laisse les pontes déjà faites suivre leur cours. Il renseigne, sans vider la réserve. Nous en installons après le traitement, pour lire l’évolution pendant les semaines qui suivent.' },
    { q: 'Vos techniciens couvrent-ils aussi les mites à Santeny ou à Villecresnes ?', a: 'Oui. Voyez [mites à Santeny](/mites/santeny), [mites à Villecresnes](/mites/villecresnes), [mites à Boissy-Saint-Léger](/mites/boissy-saint-leger) et [mites à Sucy-en-Brie](/mites/sucy-en-brie). Notre méthode complète est décrite dans [le service mites](/services/mites).' },
    { q: 'Travaillez-vous le samedi à Marolles-en-Brie ?', a: 'Oui, et le dimanche aussi, au même tarif. Le week-end convient bien aux maisons, car il laisse le temps de sortir le contenu d’un placard sans se presser. Précisez-nous le nombre de pièces à voir.' },
    { q: 'Que demander à un exterminateur de mites avant de l’engager ?', a: 'S’il détient le Certibiocide, s’il cherche le foyer avant de traiter, ce qu’il fait des textiles, et quel document il remet. Posez-nous ces questions au **07 68 07 72 19** : les réponses tiennent en une minute.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Marolles-en-Brie : sept points pour y voir clair',
      points: [
        '**Dégager** une petite surface vaut mieux que tout déplacer.',
        '**Identifier** l’espèce désigne le meuble à ouvrir en premier.',
        '**Sortir** les pièces une à une, jamais par brassées.',
        '**Nettoyer** le vide : rainures, taquets, plinthes, angles du plafond.',
        '**Budget** : à partir de 120 € TTC pour une pièce ([voir les tarifs](/tarifs/mites)).',
        '**Protection** : ni denrée, ni linge, ni matelas au contact d’un produit.',
        '**Disponibilité** : 7j/7, urgence sans majoration, garantie 1 an.',
      ],
    },
    barometre: 'Les durées de cycle, les tailles et les températures sont reprises de sources publiques listées en bas de page. Deux guides prolongent cette lecture : [se protéger des mites de cuisine](/blog/mites-alimentaires-cuisine) et [comprendre les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le tri a mis au jour un insecte inconnu ? Notre page [mettre un nom sur un nuisible](/identifier-nuisible) permet de comparer sa forme avant de nous envoyer un cliché.',
    methodes: {
      titre: 'Élimination des mites à Marolles : les outils, du plus simple au plus technique',
      intro: 'Nous montons d’un cran seulement si le précédent ne suffit pas. Un placard bien vidé permet de s’arrêter tôt.',
      items: [
        { t: 'Le tri encadré', x: 'Sans matériel, avec un œil exercé. Il retire la nourriture des larves et dessine la limite du foyer. Aucune autre technique ne le remplace.' },
        { t: 'L’aspiration de détail', x: 'Une buse plate suit la rainure, la charnière, l’envers de la moquette. Cocons et œufs partent dans un sac que l’on sort de la maison.' },
        { t: 'La vapeur sèche', x: 'Sa chaleur traite les surfaces résistantes, planches comme tissus d’ameublement. Elle ne laisse rien derrière elle, ni humidité durable ni résidu.' },
        { t: 'Le froid en sac clos', x: 'Lent, mais respectueux des fibres. On le réserve aux pièces de valeur et aux formes que le lavage déformerait.' },
        { t: 'Le traitement des fentes', x: 'Une application précise d’insecticide, par un technicien Certibiocide, là où le vide ne peut pas être fait : arrière de cloison, joint de parquet, fond de placard maçonné.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi une société de désinsectisation, quand on pourrait vider son placard seul ?',
      items: [
        { t: 'Un regard extérieur', x: 'On ne voit plus ce que l’on côtoie depuis vingt ans. Le technicien, lui, remarque le carton que vous contournez.' },
        { t: 'Un ordre de travail', x: 'Commencer par le mauvais meuble déplace le foyer. Nous fixons la séquence avant de toucher à quoi que ce soit.' },
        { t: 'Un prix lisible', x: 'La pièce, puis le devis si la surface augmente. Rien ne s’ajoute pour une venue tardive ou un dimanche.' },
        { t: 'Des gestes proportionnés', x: 'Pas de pulvérisation générale : le produit, quand il y en a, se limite à quelques fentes.' },
        { t: 'Une présence discrète', x: 'Camionnette banalisée si vous le souhaitez, et aucune allusion devant le voisinage.' },
        { t: 'Une suite écrite', x: 'Vous conservez une attestation et des consignes de remise en place, utiles si la maison change de mains.' },
      ],
    },
    attente: {
      titre: 'Avant le traitement des mites à Marolles : préparer sans tout retourner',
      faire: [
        'Libérer une **table** et l’accès au meuble suspect.',
        'Laisser le **contenu en place** jusqu’à l’inspection.',
        'Mettre une **lampe** et des sacs solides à portée de main.',
        'Photographier l’**intérieur** du placard tel qu’il est.',
        'Fermer la **porte** de la pièce concernée.',
      ],
      eviter: [
        'Descendre des **brassées de linge** à travers la maison.',
        'Empiler les cartons suspects dans le **garage**.',
        'Employer un **fumigène** du commerce dans un cellier.',
        'Jeter une **étoffe ancienne** avant un avis.',
        'Racheter des **réserves** pour remplacer celles qui partent.',
      ],
      note: 'Aucune soie, mais des peaux de larves hérissées dans la moquette ? Vous avez peut-être affaire à [l’anthrène](/blog/anthrenes-origine-traitement), qui apprécie les mêmes fibres.',
    },
    tarifsIntro: 'Dans une maison marollaise, le prix d’un traitement contre les mites dépend moins de la surface que du nombre de meubles à ouvrir. Un cellier et une chambre pleins demandent plus de temps qu’une penderie dégagée.',
    garantie: {
      titre: 'La clairière se referme ? Ce que couvre la garantie sur vos mites à Marolles',
      paras: [
        'Une émergence tardive reste possible : un cocon coincé dans un trou de cheville libère son papillon après notre départ. Isolé, il ne mérite qu’un coup d’aspirateur et une note sur le calendrier.',
        'Si une toile, une larve ou un trou récent apparaît dans l’année, prévenez-nous. La **garantie de 1 an** prévoit une nouvelle recherche et, si besoin, une reprise du traitement. Elle tient d’autant mieux que l’espace dégagé le reste : fond de placard visible, laine propre, denrées en boîtes closes.',
      ],
    },
    pros: {
      titre: 'Professionnels de Marolles-en-Brie : réserves, vestiaires et locaux à désencombrer',
      intro: 'Dans un local de travail, chaque mètre carré est occupé, et le fond de la réserve se voit rarement. Nous intervenons sur devis, à l’heure qui gêne le moins ([page réservée aux professionnels](/professionnels)).',
      items: [
        { t: 'Restauration et vente alimentaire', x: 'Rotation des sacs, dégagement des murs, traitement des fissures. Le règlement (CE) n° 852/2004 demande de lutter contre les organismes nuisibles partout où l’on manipule des denrées.' },
        { t: 'Clubs et activités sportives', x: 'Feutres, couvertures de laine et sacs de grain : nous séparons ce qui se mange de ce qui s’use, puis nous traitons les rangements.' },
        { t: 'Écoles et salles communales', x: 'Coin déguisements, tapis de lecture, placard à goûters : trois points de contrôle, une visite sans enfants présents.' },
        { t: 'Garde-meubles et brocante', x: 'Les objets arrivent chargés d’histoire et parfois de larves. Une zone de quarantaine et un examen des textiles protègent le stock.' },
      ],
    },
    prevention: {
      titre: 'Entretenir la clairière : cinq manières de tenir les mites à distance à Marolles',
      items: [
        { t: 'Voir le fond', x: 'Un placard dont on aperçoit le mur se contrôle en dix secondes. Une rangée de paquets, pas deux.' },
        { t: 'Une malle par saison', x: 'Plutôt qu’un grand débarras annuel, ouvrez une seule malle à la fois. Dépliez, aspirez, refermez avec du linge lavé.' },
        { t: 'Écouler les doubles', x: 'Avant de racheter, on termine. Les fins de paquets rejoignent un bocal unique, vidé puis lavé.' },
        { t: 'Décoller les meubles', x: 'Quelques centimètres entre l’armoire et le mur laissent passer l’embout de l’aspirateur, tapis et plinthes compris.' },
        { t: 'Décider du souvenir', x: 'Ce que l’on garde par attachement mérite un nettoyage, une boîte étanche et une étiquette. Le reste peut partir.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Marolles-en-Brie (94440) : un interlocuteur 7j/7',
      paras: [
        'Déménagement imminent, visite d’un acheteur, réserve d’un restaurant infestée : l’encombrement et le calendrier se rencontrent mal. Quand il y a **urgence**, nous désignons avec vous la première parcelle à traiter, celle qui débloque le reste.',
        'Le **07 68 07 72 19** répond aussi le soir et le week-end. Une photo du placard ouvert, envoyée sur WhatsApp, permet à notre équipe de vous donner un prix, puis de programmer le traitement.',
      ],
    },
    mairieNote: 'Des mites dans une maison particulière ne concernent pas la **mairie de Marolles-en-Brie**. Le **propriétaire** agit chez lui, le **syndic** dans les parties communes. Signalez en revanche à la commune un logement insalubre ou à l’abandon dont les insectes gagnent le voisinage.',
  },
}

export default fiche
