// Mites à Corbeil-Essonnes (25/12/2026). Angle : le tamis. Dans la ville des Grands Moulins, on passe le logement au crible : maille large (la pièce, l’espèce), maille moyenne (le paquet, l’étoffe), maille fine (la fente, l’œuf).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/corbeil-essonnes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91174', 'Corbeil-Essonnes')
const INSEE = { label: 'Insee, dossier complet, Corbeil-Essonnes (91174) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91174' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un tamis ne retient pas tout du premier coup : on commence par la grosse maille, on finit par la plus fine. À Corbeil-Essonnes, la ville des Grands Moulins, nous cherchons les mites de cette manière. D’abord la pièce, puis le paquet ou le lainage, enfin la fente où l’insecte s’est enfermé. À chaque maille, il en reste moins.',
  societe: {
    titre: 'Société de désinsectisation à Corbeil-Essonnes (91100) : vos mites passées au crible',
    paras: [
      'Une poignée de farine contient des grumeaux que l’œil ne voit pas ; un logement aussi. Le papillon qui tourne sous la lampe est le gros morceau, celui que tout le monde remarque. Restent les larves, les cocons et les œufs, de plus en plus petits, de mieux en mieux cachés. Notre **société de désinsectisation** resserre la maille à chaque étape, jusqu’à ce que le dernier tamis revienne vide.',
      'La ville réunit deux anciennes communes, **Corbeil** sur la Seine et **Essonnes** dans la plaine, mariées en 1951. Elle rassemble aujourd’hui **54 471 habitants** sur **11,02 km²** (Insee), répartis entre dix-neuf quartiers d’après Wikipédia. Côté logement, le mélange est complet : **21,1 %** de maisons, **77 %** d’appartements, des murs d’avant 1919 et un quart de résidences principales achevées entre 2006 et 2020. Un seul réglage de tamis ne conviendrait pas à tout cela.',
      'Pour venir de Saint-Maurice, nous prenons la N7 ou l’A6. Les techniciens, tous titulaires du **Certibiocide**, travaillent aussi le soir et le week-end. Et si le crible retient autre chose qu’une mite, nous le disons : des grains noirs allongés près d’un sac rongé renvoient à la page [souris à Corbeil-Essonnes](/souris/corbeil-essonnes), des insectes sans ailes en file à celle des [fourmis à Corbeil-Essonnes](/fourmis/corbeil-essonnes).',
    ],
  },
  chiffres: [
    { valeur: '54 471', texte: 'habitants entre la Seine et l’Essonne, soit 4 941 par km² : des penderies et des garde-manger de toutes les époques.', source: GEO },
    { valeur: '39,1 %', texte: 'des ménages de Corbeil-Essonnes comptent une seule personne : un kilo de farine peut y mettre longtemps à se finir, et une larve a besoin de temps.', source: INSEE },
    { valeur: '50 jours', texte: 'environ pour un cycle typique de mite alimentaire ; selon la chaleur et l’aliment, il va de 30 à 300 jours.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50', texte: 'œufs pondus par une femelle de mite des vêtements : la plus fine des mailles, celle que l’œil nu manque.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Corbeil-Essonnes : quel tamis pour quel quartier ?',
    intro: 'La N7, la voie ferrée et les deux cours d’eau découpent la commune. Nous adaptons la recherche au bâti de chaque morceau, du plus ancien au plus récent.',
    zones: [
      {
        nom: 'Le centre-ville, à l’ombre des Grands Moulins',
        texte: 'La tour de brique des **Grands Moulins** rappelle que le blé de la Beauce est longtemps arrivé ici par le fleuve. Rassurez-vous : rien ne permet de relier ce passé meunier aux papillons de votre cuisine. Le vôtre vient plus simplement d’un paquet. Dans les immeubles anciens du centre, la difficulté peut venir du bâti : placards muraux, tablettes en bois disjointes, planchers à larges rainures. Il faut la maille fine dès la première visite.',
        photo: photoVille('corbeil-essonnes', 'grands-moulins-tour.jpg', 'La tour élévatrice de brique des Grands Moulins de Corbeil-Essonnes', 'La tour des **Grands Moulins** : dans les cuisines du centre, la mite alimentaire se cherche dans un paquet, pas dans le passé industriel.', 'P.Charpiat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil3.JPG'),
      },
      {
        nom: 'Essonnes et les bords de la rivière',
        texte: 'Maisons de meulière, tourelles, jardins au ras de l’**Essonne** : une maison de l’ancien bourg peut avoir gardé un grenier et des dépendances. La grosse maille trie les volumes : habité, chauffé, visité d’un côté ; fermé, sombre, oublié de l’autre. C’est dans le second lot que peuvent se trouver les édredons, les tapis et les nids vides dont vivent les larves mangeuses de laine. Nous demandons à voir ce qui n’a pas été ouvert depuis un an.',
        photo: photoVille('corbeil-essonnes', 'tour-bord-essonne.jpg', 'Tourelle de brique claire à frise rouge et maison de meulière au bord de l’Essonne, à Corbeil-Essonnes', 'Au bord de l’**Essonne** : dans une maison à grenier, les mites des vêtements se cherchent d’abord dans les pièces que l’on n’ouvre plus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bâtiment_près_Rivière_Essonne_-_Corbeil-Essonnes_(FR91)_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Les Tarterêts et les grands ensembles',
        texte: 'Au nord de la voie ferrée, les immeubles des **Tarterêts** ont été élevés après la Seconde Guerre mondiale. En habitat collectif, le premier tamis se passe à l’échelle de la cage d’escalier : qui voit des papillons, qui voit des larves ? Seul le deuxième groupe nous intéresse vraiment. Le résultat se transmet au bailleur, et l’on évite de déranger dix foyers pour un sac de semoule contaminé dans un seul.',
        photo: photoVille('corbeil-essonnes', 'tarterets.jpg', 'Les tours du quartier des Tarterêts à Corbeil-Essonnes', 'Les **Tarterêts** : en immeuble, trier les logements où l’on voit des larves évite de traiter des cuisines saines.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Les_Tarter%C3%AAts.JPG'),
      },
      {
        nom: 'Moulin-Galant et la Nacelle',
        texte: 'Autour de la petite **gare de Moulin-Galant**, un pavillon peut avoir garage, cave et abri de jardin. Sac de croquettes, réserve de noix, graines pour les mésanges : à chaque annexe son grain. Vider la cuisine avant d’avoir ouvert ces portes revient à tamiser le mauvais sac. Nous faisons l’inverse, de l’extérieur vers l’évier, et le foyer se révèle parfois avant même d’entrer dans la maison.',
        photo: photoVille('corbeil-essonnes', 'gare-moulin-galant.jpg', 'Le bâtiment de la gare de Moulin-Galant à Corbeil-Essonnes', 'La **gare de Moulin-Galant** : dans les pavillons proches, garage et cave se contrôlent avant les placards de la cuisine.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Moulin-Galant_-_20131111_134705.jpg'),
      },
      {
        nom: 'La Seine, du Bas-Coudray à Montconseil',
        texte: 'La rive gauche suit la boucle du fleuve, et l’âge du logement y change d’une adresse à l’autre. Dans un logement neuf, la maille moyenne suffit parfois : peu de fentes, des meubles lisses, un plafond net. Le risque entre avec les affaires, **tapis de famille**, fauteuil chiné, carton de lainages jamais déballé. Un objet ancien mérite d’être examiné dehors ou dans l’entrée, avant de rejoindre une chambre qui ne contenait rien.',
        photo: photoVille('corbeil-essonnes', 'chemin-bas-vignons.jpg', 'Route longeant une pelouse et un banc face à la Seine et à des péniches, chemin des Bas Vignons à Corbeil-Essonnes', 'Le **chemin des Bas Vignons**, face à la Seine : même dans une résidence récente, un vieux tapis peut apporter des mites.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_des_Bas_Vignons_(Corbeil-Essonnes).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Corbeil-Essonnes : le premier tri se fait à l’œil',
    intro: 'Quatre images, quatre mailles. À la fin, il ne reste qu’une espèce possible et vous savez quel meuble ouvrir.',
    items: [
      {
        nom: 'Première maille : deux couleurs ou une seule ?',
        texte: 'Aile **claire à l’attache, cuivrée à l’extrémité** : c’est la mite alimentaire, et la penderie sort du jeu. L’insecte se tient posé sur un mur ou un placard, les ailes repliées. La femelle est capable de laisser **100 à 300 œufs** dans un paquet mal fermé, d’où l’intérêt de réagir au premier exemplaire.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une aile en deux teintes, et la recherche se limite aux produits secs.' },
      },
      {
        nom: 'Deuxième maille : le mort parle encore',
        texte: 'Même terni, un cadavre reste lisible grâce à sa **moitié foncée**. Trouvé dans un sachet, il condamne le sachet ; trouvé sur un rebord de fenêtre, il ne condamne rien. Prenez-le en photo de près, puis examinez ce qui se trouve à portée.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, vue de près : la zone sombre de l’aile suffit à la reconnaître.' },
      },
      {
        nom: 'Troisième maille : l’or uni',
        texte: 'Aucun dessin, une teinte de **paille dorée**, moins d’un centimètre : la mite des vêtements glisse entre deux plis dès que la porte s’ouvre. Elle ne mord dans rien, elle n’en a plus l’usage à l’âge adulte. Votre cuisine est hors de cause. Dirigez la lampe vers le bas de la penderie et le dessous du tapis.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un petit papillon uni, doré, que la lumière fait fuir.' },
      },
      {
        nom: 'Dernière maille : ce qui reste sur la laine',
        texte: 'Secouez l’étoffe au-dessus d’une feuille blanche. Des **grains de la teinte du tissu** et des lambeaux de soie : la larve de mite est passée. De petites dépouilles **velues**, sans aucune soie : c’est l’anthrène. Le même trou peut avoir deux auteurs, et le choix du traitement en dépend.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine** rongé : les petits grains sombres dans la trame signent le passage des larves.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui passe à travers les mailles dans un logement corbeil-essonnois',
    paras: [
      '**La taille des paquets.** À Corbeil-Essonnes, 39,1 % des ménages sont des personnes seules (Insee), et un conditionnement familial peut dépasser leurs besoins. Si le kilo de farine sert à trois gâteaux et la semoule à deux couscous, le reste attend. Or un cycle complet de mite alimentaire peut tenir en **25 jours** quand il fait chaud. Un paquet ouvert depuis l’été a donc laissé à l’insecte le temps de naître, de grandir et de recommencer.',
      '**La grosseur du grain.** L’université du Kentucky signale une préférence pour les farines grossières. Cela range la semoule, le son, le maïs concassé ou les flocons parmi les premiers paquets à ouvrir. Une farine très blanche n’est pas épargnée pour autant : versez-en un peu sur une assiette sombre et cherchez des **fils**, des petits amas qui se tiennent, une larve pâle. Un produit atteint se jette ; on ne le tamise pas pour le garder.',
      '**Le va-et-vient des logements.** Ici, quatre ménages sur dix ont emménagé depuis moins de cinq ans (Insee). Chaque départ laisse des miettes dans les rainures et parfois des cocons dans les perçages ; chaque arrivée apporte des cartons où dorment des couvertures. Le jour où le logement est vide est le seul où tout est accessible. Un traitement ou un simple coup d’aspirateur ce jour-là évite de tout vider plus tard.',
      '**L’étoffe que l’on croit propre.** Un gilet mis deux fois, replié sans lavage, garde des traces de sueur invisibles. Les larves, elles, les trouvent. Elles attaquent le col et les coutures, et peuvent laisser le milieu du dos intact, si bien que le vêtement paraît sain sur son cintre. La maille fine, dans une penderie, consiste à **retourner les cols** et à passer le doigt le long des ourlets.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Corbeil-Essonnes (91100) : quatre tamis, du plus large au plus fin',
    etapes: [
      { t: 'Maille large : l’espèce et la pièce', x: 'Elle se passe à distance, d’après vos clichés. Nous écartons les autres insectes, désignons la pièce la plus probable et fixons le tarif. Une cuisine ou une penderie : **à partir de 120 € TTC**. Un logement entier ou un local commercial : devis ([prix du traitement des mites](/tarifs/mites)).' },
      { t: 'Maille moyenne : le contenu', x: 'Chaque boîte est ouverte, chaque lainage retourné. Trois tas se forment : sain, douteux, perdu. Le perdu quitte le logement dans un sac noué. Le douteux attend au froid ou en bocal fermé. Le sain ne revient en place qu’après le **traitement**.' },
      { t: 'Maille fine : le contenant', x: 'Meubles vides, plinthes, dessous de tapis : l’**aspirateur** retire cocons et débris, la **vapeur sèche** suit sur les supports solides, un **insecticide professionnel** ferme les fissures qui restent. Il n’approche ni la nourriture, ni les vêtements, ni la literie.' },
      { t: 'Le contrôle : le tamis revient vide', x: 'Un **piège à phéromones** retient les mâles qui auraient échappé au tri. S’il se remplit, nous resserrons encore : la **garantie d’un an** prévoit une nouvelle visite si besoin. Une attestation est établie pour le bailleur, le syndic ou un contrôle.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Corbeil-Essonnes (91100) : cinq cas imaginés, cinq mailles',
    cas: [
      { t: 'Une étagère de pâtissier amateur', x: 'Imaginons six farines différentes, des graines, du chocolat, de la poudre d’amande. Impossible de savoir au premier coup d’œil laquelle est touchée. Nous les ouvrons une par une, de la plus grossière à la plus fine, puis traitons l’étagère vide. Les produits sains repartent en bocaux.' },
      { t: 'Un vestiaire de salle de sport', x: 'Situation type : des bonnets et des écharpes oubliés s’accumulent dans une caisse, et des trous apparaissent sur les manteaux accrochés au-dessus. La caisse est la source. Elle est vidée, les textiles récupérables sont lavés à chaud, le mur et la plinthe sont traités après la fermeture.' },
      { t: 'Le grenier d’une maison d’Essonnes', x: 'Supposons des malles de linge ancien, un manteau de fourrure, un nid vide près d’une tuile. Trois sources possibles, donc trois tamis. Nous examinons chaque malle à part, retirons le nid s’il n’est plus occupé, et proposons le froid pour la fourrure.' },
      { t: 'Le colocataire qui ne range pas pareil', x: 'Dans ce scénario, quatre personnes, quatre étagères et une seule infestée. Tout le monde voit quand même des papillons. Le tri se fait devant les intéressés, sans procès : la source est écartée, les quatre rangements sont aspirés, et chacun reçoit la même consigne de bocaux.' },
      { t: 'Une boulangerie qui veut vérifier', x: 'Un professionnel imaginaire voit deux papillons près des sacs de farine. Nous contrôlons les lots, le dessous des palettes, le pétrin côté mur, les gaines. Si rien d’autre n’apparaît, des pièges de suivi suffisent à surveiller ; sinon, les fentes sont traitées en dehors des heures de production.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie contre les mites à Corbeil-Essonnes ? Trois cas à séparer',
    paras: [
      '**Ce qui vient de vous.** Une denrée achetée, un tapis hérité, un lainage rangé sale : l’occupant prend le traitement à sa charge, qu’il soit locataire ou propriétaire. Les mites s’installent dans des objets personnels, le bâtiment n’y est pour rien.',
      '**Ce qui était là avant.** Le propriétaire remet un logement exempt d’infestation d’espèces nuisibles et parasites : c’est écrit à l’article 6 de la loi du 6 juillet 1989, et service-public.fr compte l’absence d’animaux nuisibles parmi les critères de décence. Pour en profiter, il faut une preuve simple, un état des lieux annoté ou une photo prise avant vos premiers cartons. **60,7 %** des ménages de la ville sont locataires (Insee) : l’habitude vaut la peine d’être prise.',
      '**Ce qui n’est à personne en particulier.** Gaine, local à poubelles, comble commun : le **syndic** ou l’organisme bailleur organise l’intervention, dont le coût peut figurer dans les charges récupérables au titre de la désinsectisation des parties communes. Notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque situation.',
    ],
  },
  faq: [
    { q: 'Combien faut-il payer pour éliminer des mites à Corbeil-Essonnes ?', a: 'Une pièce traitée, cuisine ou penderie, est facturée **à partir de 120 € TTC**. Pour une maison avec annexes, un logement entier ou un commerce, nous préparons un devis gratuit. Les repères de prix sont sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Les Grands Moulins attirent-ils des mites dans le centre de Corbeil ?', a: 'Rien ne permet de l’affirmer. Une mite alimentaire entre dans une cuisine avec un aliment sec contaminé ou par une ouverture, depuis un logement proche. Commencez par vos propres paquets : c’est là que la réponse se trouve d’ordinaire.' },
    { q: 'Puis-je tamiser une farine infestée et la garder ?', a: 'Non. Le tamis retient peut-être les larves et les amas de soie, mais ni les œufs ni les souillures ne se voient. L’aliment atteint se jette dans un sac fermé, hors du logement. La farine voisine, si elle est intacte, passe dans un bocal.' },
    { q: 'J’habite aux Tarterêts : dois-je prévenir le bailleur pour des mites ?', a: 'Oui si plusieurs logements en voient, si vous en aviez dès votre arrivée ou si la source semble venir d’un local commun. Pour un paquet contaminé chez vous, un tri et un traitement de la cuisine relèvent de l’occupant. En cas de doute, l’attestation du technicien fait la part des choses.' },
    { q: 'Ma cave près de la Seine est humide : cela attire-t-il les mites ?', a: 'Ce qui les attire, c’est ce que vous y laissez. Un tapis de laine, un sac de plumes ou un paquet de riz y seront trouvés, avec ou sans humidité. Une cave ne devrait contenir ni lainage, ni denrée sèche en carton.' },
    { q: 'Les péniches et les logements au bord du fleuve sont-ils plus touchés ?', a: 'La Seine n’a aucun rôle connu dans l’affaire. La taille des rangements compte davantage : dans un petit volume, provisions et lainages se côtoient. Séparez-les, fermez les uns en boîtes, les autres en housses.' },
    { q: 'Je viens d’emménager à Montconseil dans un immeuble récent : suis-je à l’abri ?', a: 'Pas complètement. Les murs neufs offrent peu de cachettes, mais un fauteuil ou un tapis ancien peut arriver avec ses larves. Inspectez-les le jour du déménagement, surtout les bords et le dessous.' },
    { q: 'Ma maison de Moulin-Galant a un garage plein de croquettes : que vérifier ?', a: 'Le bas du sac, les plis, le sol autour, puis le mur jusqu’au plafond. Des fils, des larves blanches ou des cocons trahissent la mite alimentaire. Passez le reste dans un bac fermé s’il est sain, jetez-le sinon.' },
    { q: 'Mite alimentaire, mite des vêtements : peut-on avoir les deux ?', a: 'Oui, et chacune a sa propre source. L’une ne se transforme pas en l’autre, et traiter la cuisine ne changera rien à la penderie. Nos repères pour les séparer : [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'À quoi ressemble un paquet infesté ?', a: 'Une toile fine relie les grains, des boulettes collent au sachet, une chenille blanchâtre ou rosée bouge parfois au fond. En cas d’hésitation, une photo de l’intérieur nous suffit.' },
    { q: 'Comment les larves passent-elles d’un placard à un autre ?', a: 'En rampant. Une fois nourries, elles abandonnent l’aliment et gagnent un angle, une charnière, le haut d’un mur. Un placard sans nourriture peut donc contenir des cocons ; il se nettoie comme les autres.' },
    { q: 'Quels textiles faut-il contrôler en priorité ?', a: 'Laine, soie, fourrure, feutre, cuir et tout ce qui contient des plumes. Commencez par les pièces que personne n’a portées depuis longtemps. Les synthétiques et le coton propre viennent en dernier : ils ne nourrissent pas les larves.' },
    { q: 'Les lainages troués doivent-ils finir à la poubelle ?', a: 'Pas forcément. Après lavage à chaud, nettoyage à sec, sèche-linge ou congélation d’au moins deux semaines entre −18 et −20 °C, un tricot est débarrassé de ses occupants. La décision tient alors à la taille des trous et à la valeur que vous lui donnez.' },
    { q: 'Le congélateur marche-t-il aussi pour les aliments ?', a: 'Pour un petit sac de graines, l’université du Kentucky indique −18 °C durant quatre jours. C’est une mesure pour un produit douteux. Un paquet manifestement infesté ne mérite pas ce détour : il se jette.' },
    { q: 'Les pièges collants vendus en magasin peuvent-ils régler le problème ?', a: 'Non. Ils attirent les mâles d’une espèce donnée, et rien d’autre. Les femelles déjà fécondées et les larves passent à travers. Nous nous en servons comme d’un compteur, une fois le foyer supprimé.' },
    { q: 'Mes mites peuvent-elles me piquer ou contaminer mes repas ?', a: 'Elles ne piquent pas et ne transmettent pas de maladie connue. Un aliment envahi de soie et de déjections se jette quand même. Des démangeaisons ont une autre origine : comparez avec [les punaises de lit à Corbeil-Essonnes](/punaises-de-lit/corbeil-essonnes).' },
    { q: 'Traitez-vous un appartement où vit un bébé ou un chat ?', a: 'Oui. Signalez-le au moment du devis : l’aspiration, la vapeur sèche et le froid couvrent une bonne partie du travail sans aucun produit. Si une fissure demande un insecticide, le technicien explique où il est posé et quand la pièce peut resservir.' },
    { q: 'Dois-je vider mes placards avant le rendez-vous ?', a: 'Seulement si nous vous le demandons. Voir les paquets à leur place aide à comprendre par où les larves sont passées. Jetez ce qui grouille, enfermez le reste sans le changer de pièce, et laissez la penderie telle quelle.' },
    { q: 'Quelles communes proches de Corbeil-Essonnes desservez-vous pour les mites ?', a: 'La ville d’à côté pour commencer, avec les [mites à Évry-Courcouronnes](/mites/evry-courcouronnes). Ailleurs dans l’Essonne et en Île-de-France, notre [service de traitement des mites](/services/mites) indique la marche à suivre.' },
    { q: 'Comment réserver un passage à Corbeil-Essonnes ?', a: 'Envoyez une image sur WhatsApp ou appelez le **07 68 07 72 19**. Dites-nous si c’est la cuisine ou la penderie, depuis quand, et si vous êtes locataire. Le devis est gratuit, le créneau se choisit avec vous, week-end compris.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Corbeil-Essonnes', 'quartiers, histoire, Seine et Essonne'),
    UKY_612,
    WIKI_EN_PLODIA,
    WIKI_PLODIA,
    UKY_609,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Corbeil-Essonnes (91100) : le tri en 7 lignes',
      points: [
        '**La couleur des ailes** sépare l’espèce de la cuisine et celle de la penderie.',
        '**Le paquet le plus ancien** s’ouvre en premier, la semoule avant la farine.',
        '**Un aliment touché se jette**, il ne se tamise pas.',
        '**Une étoffe touchée se soigne** : lavage à chaud, nettoyage à sec ou deux semaines de froid.',
        '**Le traitement des fentes** vient après le tri, jamais avant.',
        '**Prix d’appel** : 120 € TTC la pièce, devis au-delà ([barème](/tarifs/mites)).',
        '**Urgence** : sept jours sur sept, soir et week-end sans supplément, garantie un an.',
      ],
    },
    barometre: 'Les nombres cités plus haut viennent de l’Insee, d’universités et d’encyclopédies, avec un lien pour chacun. À lire ensuite : [les mites alimentaires, de l’achat au traitement](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, origine et solutions](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le tri à l’œil ne donne rien ? L’outil [identifier un nuisible](/identifier-nuisible) vous propose d’autres candidats, photo par photo.',
    methodes: {
      titre: 'Élimination des mites : cinq moyens, chacun avec sa finesse',
      intro: 'Aucun outil ne retient tout. Nous les enchaînons, et le support traité décide de l’ordre et de l’intensité.',
      items: [
        { t: 'Les mains et la lampe', x: 'Ouvrir, retourner, comparer. Ce premier tri enlève à lui seul une grande part des larves, puisqu’elles vivent dans ce qu’elles mangent.' },
        { t: 'L’aspirateur à embout plat', x: 'Il suit les rainures, les crémaillères, le pli du tapis. Tout ce qui est décollé est emporté avec le sac, jeté hors du logement.' },
        { t: 'La vapeur sèche', x: 'Elle va là où l’aspiration a libéré la place : mélaminé, carrelage, moquette, tissu d’ameublement qui la tolère. Un bois ciré ou une soie n’y passent pas.' },
        { t: 'Le froid prolongé', x: 'Réservé aux belles matières. Sac étanche, température d’au plus −18 °C, deux semaines au minimum : la patience remplace la chaleur.' },
        { t: 'L’insecticide, en dernière maille', x: 'Déposé dans une fissure, le long d’une plinthe, derrière un caisson fixe. C’est un complément de **traitement anti-mites**, pas un point de départ.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier le crible de votre logement',
      items: [
        { t: 'Nous trions avec vous', x: 'Rien ne part à la poubelle sans votre accord, et vous comprenez pourquoi tel paquet est gardé.' },
        { t: 'Nous nommons l’insecte', x: 'Mite de cuisine, mite de laine, anthrène ou autre : le nom vient avant le devis.' },
        { t: 'Nous annonçons le prix', x: 'Dès 120 € TTC pour une pièce, sur la foi de vos images, sans variation selon l’heure ou le jour.' },
        { t: 'Nous possédons tous les outils', x: 'Aspiration, vapeur, froid, insecticide certifié : le choix se fait sur place, pas selon le matériel du jour.' },
        { t: 'Nous restons discrets', x: 'Sur simple demande, le véhicule qui se gare devant chez vous ne porte aucune inscription.' },
        { t: 'Nous laissons une trace', x: 'Une attestation indique l’espèce, les pièces et la date. Elle accompagne une garantie de douze mois.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Corbeil-Essonnes : un premier tri sans rien gâcher',
      faire: [
        'Verser une cuillerée de chaque farine sur une **assiette sombre**.',
        'Regrouper les produits secs **douteux** dans une boîte à joint.',
        'Retourner les **cols et les revers** des lainages peu portés.',
        'Aspirer le tour des **étagères** et jeter le sac dehors.',
        'Écrire la **date d’ouverture** retrouvée sur les plus vieux paquets.',
      ],
      eviter: [
        'Garder une farine **tamisée** après y avoir vu des larves.',
        'Vaporiser un insecticide près des **aliments** ou de la vaisselle.',
        'Mélanger **lainages sains et troués** dans la même housse.',
        'Laisser le sac d’ordures infesté **dans la cuisine** toute la nuit.',
        'Accuser l’escalier avant d’avoir regardé **ses propres placards**.',
      ],
      note: 'Votre lainage est troué, sans soie ni papillon ? Lisez notre article sur [l’anthrène et son traitement](/blog/anthrenes-origine-traitement) : les dégâts se ressemblent, l’insecte non.',
    },
    tarifsIntro: 'Trois éléments pèsent sur un devis à Corbeil-Essonnes : l’espèce, le volume à trier et le nombre de recoins à traiter. Une kitchenette et un pavillon à grenier ne demandent pas le même temps, et vous savez à quoi vous en tenir avant notre départ.',
    garantie: {
      titre: 'Et si une mite passe à travers les mailles ? La garantie à Corbeil-Essonnes',
      paras: [
        'Un œuf se loge dans une couture, un cocon derrière un meuble scellé : aucun tri sérieux ne prétend tout voir en une fois. C’est pour cette raison que la garantie dure **un an** entier. Elle démarre le jour du traitement et vaut pour la cuisine comme pour la penderie.',
        'Un signe nouveau, papillon répété ou larve fraîche, et vous nous écrivez. Nous relisons les photos, vérifions le piège avec vous, puis revenons si besoin pour un nouveau traitement, avec une maille plus serrée. Le passage reprend au point où le précédent s’était arrêté, sans recommencer l’enquête à zéro.',
      ],
    },
    pros: {
      titre: 'Métiers de Corbeil-Essonnes : trier les stocks avant que la mite ne s’en charge',
      intro: 'Zones d’activités, commerces du centre, établissements scolaires : un stock est un garde-manger ou une penderie à grande échelle. Chaque traitement se fait sur devis, avec un compte rendu.',
      items: [
        { t: 'Boulangers, pizzaïolos, traiteurs', x: 'Lot par lot, nous séparons le sain du suspect, puis traitons rayonnages et fissures sans approcher les denrées. La maîtrise des nuisibles y est exigée par le règlement (CE) n° 852/2004.' },
        { t: 'Épiceries', x: 'Un sachet de fruits secs percé contamine ses voisins de rayon. Le contrôle porte sur l’arrière des étagères, les invendus et le local de réserve.' },
        { t: 'Animaleries et jardineries', x: 'Croquettes et graines pour oiseaux sont au goût de la mite alimentaire. Nous examinons les palettes ouvertes et le sol sous les gondoles.' },
        { t: 'Loueurs de costumes et couturiers', x: 'Feutre, laine et plume s’inspectent pièce par pièce. Le traitement passe par le froid ou la vapeur, selon la fragilité de l’article.' },
      ],
    },
    prevention: {
      titre: 'Garder un tamis en place : cinq réflexes contre le retour des mites',
      items: [
        { t: 'Acheter à sa mesure', x: 'Un petit paquet terminé vaut mieux qu’un grand paquet oublié, surtout quand on vit seul.' },
        { t: 'Transvaser le jour des courses', x: 'Le produit sec quitte son carton pour un bocal. S’il est contaminé, le problème reste derrière le verre et se voit.' },
        { t: 'Finir avant d’ouvrir', x: 'Un seul paquet entamé par produit. Le suivant attend, fermé, derrière lui.' },
        { t: 'Nettoyer, puis enfermer', x: 'Aucun lainage ne rejoint son rangement d’été sans lavage ou nettoyage à sec, puis housse close.' },
        { t: 'Repasser au crible', x: 'À chaque changement de saison, ouvrez la valise, déroulez le tapis, regardez derrière le tiroir. Ces trois gestes évitent de longues enquêtes.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Corbeil-Essonnes (91100) : un appel, un premier tri',
      paras: [
        'Un rayon d’épicerie envahi, la réserve d’une cantine en cause, une tenue de cérémonie à sauver : l’**urgence** se juge à ce que l’on risque de perdre. Nous prenons ces demandes tous les jours, fériés compris, et le tarif reste celui de la semaine.',
        'Au **07 68 07 72 19** ou par WhatsApp, un **exterminateur de mites** vous aide à séparer tout de suite ce qui se garde de ce qui se jette. Le reste, la recherche fine et le traitement, se fait chez vous, au moment convenu.',
      ],
    },
    mairieNote: 'Pour un placard ou une penderie, la **mairie de Corbeil-Essonnes** n’a pas à intervenir : tournez-vous vers votre **propriétaire**, votre **syndic** ou directement vers nous. Signalez-lui en revanche un logement insalubre ou un local abandonné qui gêne tout un immeuble.',
  },
}

export default fiche
