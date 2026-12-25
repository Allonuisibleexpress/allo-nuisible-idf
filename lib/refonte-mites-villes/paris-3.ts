// Mites à Paris 3e (25/12/2026). Angle : la répartition des rôles ; votre part, la nôtre, celle de l’immeuble, étape par étape.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-3.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75103', 'Paris 3e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Venir à bout des mites est un travail à plusieurs. Vous connaissez vos placards, nous connaissons les larves, et l’immeuble a parfois son mot à dire. Dans le 3e, entre le Temple et les Archives, nous mettons chacun à sa place pour que le traitement tienne, en cuisine comme dans la garde-robe.',
  societe: {
    titre: 'Société de désinsectisation à Paris 3e (75003) : contre les mites, qui fait quoi ?',
    paras: [
      'Certaines personnes nous attendent les bras croisés, d’autres ont tout récuré avant notre arrivée. Les deux attitudes compliquent la tâche. La première laisse aux larves le temps de manger, la seconde efface les pistes. Entre les deux, il existe un **partage raisonnable** : l’occupant isole, trie et lave ; la **société de désinsectisation** identifie, cherche le foyer et traite ; la copropriété s’occupe de ce qui se passe hors du logement. Cette page suit ce fil.',
      'Avant de distribuer les rôles, il faut nommer l’adversaire. S’il s’agit de la **mite alimentaire**, votre part se joue dans les provisions sèches, paquet après paquet. S’il s’agit de la **mite des vêtements**, elle se joue à la machine, au pressing et sous les tapis. La nôtre change aussi : on ne traite pas une étagère à farine comme une penderie. L’identification, sur simple photo, est donc la première tâche, et elle nous revient.',
      'Le 3e est petit et serré : **32 179 habitants** sur **1,17 km²** (Insee). Nos techniciens, tous **Certibiocide**, le rejoignent depuis Saint-Maurice du lundi au dimanche, sans majoration pour un soir ou un jour férié. Si vous aviez un doute avec un insecte coureur, brun et amateur d’éviers, la répartition des tâches est différente : elle est décrite sur [cafards à Paris 3e](/cafards/paris-3).',
    ],
  },
  chiffres: [
    { valeur: '27 515', texte: 'habitants au km² dans le 3e. À cette densité, le voisin de palier fait partie de l’équation, qu’on le veuille ou non.', source: GEO },
    { valeur: '1615', texte: 'l’année de création du marché des Enfants-Rouges. Faire ses courses dans le quartier est une vieille affaire ; bien les ranger relève de vous.', source: wiki('3e arrondissement de Paris', 'marché, Temple, Archives, Arts-et-Métiers') },
    { valeur: '50 jours', texte: 'le cycle typique de la mite alimentaire. Un tri bâclé aujourd’hui se paie donc en papillons un mois et demi plus tard.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au minimum entre −18 et −20 °C pour assainir un textile. C’est la seule étape où personne n’a rien à faire, sinon patienter.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Paris 3e : cinq lieux, et le partage des tâches dans chacun',
    intro: 'Arts-et-Métiers, Enfants-Rouges, Archives et Sainte-Avoie : tels sont les quatre quartiers officiels. Selon que l’on vit au-dessus d’un marché, dans un hôtel particulier divisé ou près d’un atelier, la liste des personnes à prévenir n’est pas la même.',
    zones: [
      {
        nom: 'Les Enfants-Rouges et la rue de Bretagne',
        texte: 'Un marché couvert, des stands de cuisine, des caves anciennes tout autour. **Votre part** : transvaser les denrées sèches dès le retour des courses. **Celle du commerçant** : tenir sa réserve et isoler un sac suspect. **La nôtre** : retrouver la source quand chacun assure que tout va bien chez lui. La mite alimentaire se glisse d’un local à un autre sans demander l’avis de personne, et l’inspection ne s’arrête donc pas à une porte.',
        photo: photoVille('paris-3', 'marche-des-enfants-rouges.jpg', 'Les allées du marché couvert des Enfants-Rouges', 'Le **marché des Enfants-Rouges** : au client les bocaux, au commerçant sa réserve, à nous la recherche des mites.', 'Popolon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_III-March%C3%A9_des_Enfants-Rouges.jpg'),
      },
      {
        nom: 'Le Carreau du Temple et ses ateliers',
        texte: 'Autour de la halle rénovée se mêlent logements, ateliers et rez-de-chaussée commerciaux. Quand on travaille le cuir, le feutre ou la laine, **l’inventaire vous appartient** : vous seul savez quelle chute traîne dans quel tiroir. Nous prenons la suite, étagère vide, pour aspirer les rainures et traiter les fentes. Un atelier dont les matières sont déjà regroupées se remet en service bien plus vite.',
        photo: photoVille('paris-3', 'carreau-du-temple.jpg', 'La halle métallique du Carreau du Temple', 'Le **Carreau du Temple** : dans un atelier voisin, l’artisan rassemble ses lainages et ses cuirs, le technicien traite les étagères vides.', 'Carreau du Temple', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Carreau_du_Temple,_Paris_9_April_2014.jpg'),
      },
      {
        nom: 'Les hôtels particuliers, des Archives au musée Picasso',
        texte: 'Ces demeures du Marais, quand elles ont été divisées en appartements, partagent toitures, escaliers et jardins. Un **nid d’oiseau abandonné** sous un comble peut alimenter des larves de mite des vêtements, puis des chambres situées dessous. Ici, le rôle décisif est celui de la **copropriété**, qui donne accès aux parties hautes. De votre côté, dites-nous dans quelle pièce les premiers trous sont apparus.',
        photo: photoVille('paris-3', 'jardin-hotel-sale.jpg', 'Un jardin d’hôtel particulier devant sa façade, près du musée Picasso', 'Le **jardin de l’hôtel Salé** : dans une demeure divisée, l’accès aux combles dépend de la copropriété.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_H%C3%B4tel_Sal%C3%A9_L%C3%A9onor_Fini_-_Paris_III_(FR75)_-_2024-05-22_-_1.jpg'),
      },
      {
        nom: 'Arts-et-Métiers et Sainte-Avoie, les rues étroites',
        texte: 'Près de l’église **Saint-Nicolas-des-Champs** et du Conservatoire, immeubles anciens, commerces de gros et restaurants se touchent. Des cartons arrivent, repartent, stationnent dans un couloir. Au commerçant de les vider vite, au syndic de tenir le local commun dégagé, à chaque foyer de **ne pas récupérer un emballage** pour y ranger ses pulls. Nous contrôlons ce qui reste, surtout ce qui n’a plus de propriétaire déclaré.',
        photo: photoVille('paris-3', 'saint-nicolas-des-champs.jpg', 'Le clocher carré et les toits de l’église Saint-Nicolas-des-Champs', 'L’église **Saint-Nicolas-des-Champs** : dans les rues voisines, un carton sans maître au fond d’un couloir peut abriter des mites.', 'Velvet', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_st_nicolas_des_champs.jpg'),
      },
      {
        nom: 'Le square du Temple et les immeubles qui l’entourent',
        texte: 'Face à la mairie de Paris Centre, le **square du Temple** et son plan d’eau appartiennent à la Ville. Les façades, elles, relèvent de chaque immeuble. Si vous nourrissez les oiseaux au balcon, la réserve de **graines** est de votre ressort : un bidon rigide et fermé, tenu loin du garde-manger. Quand elle est déjà tissée de soie, ne cherchez pas plus loin ; photographiez-la, sortez-la, et nous traitons le meuble.',
        photo: photoVille('paris-3', 'square-du-temple.jpg', 'Le plan d’eau et les massifs fleuris du square du Temple', 'Le **square du Temple** : au balcon, un sac de graines pour oiseaux mal fermé peut nourrir les mites de la cuisine.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_du_Temple_@_Paris_(34253102842).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Paris 3e : à vous la photo, à nous le nom de la mite',
    intro: 'Voici de quoi vous faire une première opinion. Nul besoin d’être certain : envoyez ce que vous avez, même flou, et laissez-nous conclure. C’est gratuit et cela conditionne tout le reste.',
    items: [
      {
        nom: 'Rôle principal en cuisine : la pyrale',
        texte: 'Observez un papillon posé contre un carreau. L’attache des ailes est **pâle, presque grise**, l’autre moitié tire sur le **cuivre**. C’est la mite alimentaire. Votre mission s’arrête à la photo et à la fermeture des paquets sains. Inutile de la poursuivre avec un torchon : sa disparition ne change rien au sort des larves, encore attablées.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : une photo de cette aile à deux tons suffit pour que nous la nommions.' },
      },
      {
        nom: 'Le figurant sec, sur l’étagère',
        texte: 'Un spécimen inerte vaut mieux que pas de spécimen. Déposez-le dans une petite boîte, sans l’aplatir, et montrez-le au technicien. Les écailles s’effacent un peu, **le contraste demeure**. Pendant ce temps, passez en revue les paquets alentour : une chenille claire de 12 à 14 mm dans la semoule en apprend plus long que dix papillons morts.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : à garder dans une boîte, elle sert encore à l’identification.' },
      },
      {
        nom: 'Rôle principal au dressing : la teigne dorée',
        texte: 'Plus courte qu’un ongle, **7 à 10 mm**, d’une blondeur unie, elle se dérobe dès que la porte s’ouvre. Mieux vaut avoir le téléphone prêt avant d’écarter les manteaux. C’est la mite des vêtements. L’adulte jeûne toute sa vie ; ce sont ses larves, issues de **40 à 50 œufs**, qui attaquent la laine, la soie ou la fourrure.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : préparez l’appareil avant d’ouvrir, elle ne pose pas longtemps.' },
      },
      {
        nom: 'La scène après le repas',
        texte: 'Le vêtement est percé, amaigri par endroits, semé de grains qui imitent sa couleur, avec un **fourreau de soie** resté accroché. À vous de ne rien brosser avant le cliché. À nous de dire si l’attaque continue. L’absence de soie et la présence de dépouilles poilues désigneraient un autre acteur, l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage après le passage des larves** : à photographier tel quel, avant tout nettoyage.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un traitement anti-mites échoue quand chacun agit seul dans le 3e',
    paras: [
      'Premier scénario, **l’occupant fait tout**. Il jette, il lave, il achète des bocaux. Le tri est bon, mais les larves déjà parties de la nourriture attendent dans une rainure ou au plafond. Quelques semaines plus tard, de nouveaux papillons pondent dans la première denrée mal fermée. Le travail n’était pas inutile, il était incomplet : il manquait le traitement de l’étagère, des fentes et des hauteurs.',
      'Deuxième scénario, **le professionnel fait tout**. Les plinthes sont impeccables, les étagères aussi, et le placard est regarni le soir avec le sac de riz ouvert depuis l’hiver. Aucune technique ne résiste à cela. L’université du Kentucky est formelle pour la cuisine : tant que l’aliment infesté reste, la destruction des adultes ne résout rien. Votre rôle est modeste en temps, mais personne ne peut le tenir à votre place.',
      'Troisième scénario, **l’immeuble est oublié**. Le 3e conserve des rues très anciennes, des caves voûtées et des cours en enfilade. Un comble avec un nid vide, un local où s’entassent des tapis, une réserve de restaurant sous une cuisine : ces foyers n’appartiennent à aucun appartement et renvoient régulièrement des insectes. Un mot au syndic, assorti d’une photo, change davantage la situation qu’un second traitement chez vous.',
      'Il y a enfin le facteur **temps**, que tout le monde partage. Un cycle de mite des vêtements peut s’étirer d’un mois à deux ans, celui de la mite alimentaire de 30 à 300 jours. Se relâcher après huit jours de calme est humain, et prématuré. Nous convenons donc avec vous d’un calendrier de surveillance simple, avec une personne désignée pour relever le piège.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 3e (75003) : quatre étapes et un partage clair',
    etapes: [
      { t: 'L’appel : vous montrez, nous nommons', x: 'Une photo de l’insecte ou du dégât, quelques mots sur la pièce, et vous avez une identification. Le prix suit : **à partir de 120 € TTC pour une pièce traitée**, devis gratuit pour un logement entier, un atelier ou un commerce ([les tarifs mites en détail](/tarifs/mites)).' },
      { t: 'La veille : vous préparez, nous guidons', x: 'Selon le cas, nous vous demandons de dégager le bas des placards, de réunir les lainages dans une même pièce ou d’obtenir la clé de la cave. Rien de plus. Un message récapitulatif vous évite de deviner, et surtout de trop nettoyer.' },
      { t: 'Le passage : nous cherchons et nous traitons', x: 'Le technicien localise la source, l’écarte, **aspire** cocons et larves, passe la **vapeur sèche** sur les supports compatibles et dépose si nécessaire un **insecticide** au creux des fentes, loin des denrées, des habits et du couchage. Les textiles fragiles partent vers le **froid** ou le pressing.' },
      { t: 'Après : vous rangez, nous restons joignables', x: 'Bocaux et lainages propres sont votre affaire. La **garantie d’un an** est la nôtre : un doute, une photo, et un nouveau passage si besoin. Le **piège à phéromones** laissé en place indique si des mâles circulent encore.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 3e (75003) : cinq situations types, rôle par rôle',
    cas: [
      { t: 'La colocation où personne n’a acheté la farine', x: 'Imaginons quatre étagères, quatre occupants et un paquet que nul ne revendique. **À la colocation** de vider les quatre le même jour, sinon le foyer saute de l’une à l’autre. **À nous** d’inspecter le meuble vide, d’aspirer les angles et de traiter. Un bac par personne, fermé, évite ensuite de rejouer la scène.' },
      { t: 'L’atelier de maroquinerie et ses chutes', x: 'Dans cette situation type, des larves blanc crème se trouvent dans une caisse de feutre et de cuir. L’artisan décide de ce qui mérite d’être sauvé. Nous séparons les matières touchées, traitons les casiers et le bas des murs après la journée de travail, puis indiquons quand remettre les stocks en place.' },
      { t: 'Le comble au-dessus de la chambre', x: 'Supposons des pulls percés au dernier niveau d’un vieil immeuble, alors que la penderie est saine. Le syndic ouvre l’accès au toit, un nid vide est repéré. Hors période de nidification, il peut être retiré. L’occupante fait nettoyer ses lainages pendant que nous traitons la chambre et le tour de la trappe.' },
      { t: 'Le stand de cuisine et son voisin', x: 'Un restaurateur découvre des larves dans un sac de pois chiches, son voisin affirme ne rien avoir. Dans un tel cas, une visite des deux réserves vaut mieux qu’un débat. Chacun ouvre ses sacs, nous examinons les jonctions entre les locaux. Le traitement est calé hors service, et chacun repart avec son propre compte rendu.' },
      { t: 'L’héritage de tapis dans un petit salon', x: 'Trois tapis roulés, venus d’une maison de famille, attendent une décision. L’occupant les photographie, recto et verso, sans les dérouler sur la moquette. Nous disons lequel est atteint. Le premier part chez un spécialiste du nettoyage, le deuxième reçoit aspiration et vapeur, le troisième, trop rongé, quitte les lieux emballé.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans un logement du 3e : la part de chacun dans la dépense',
    paras: [
      '**La part de l’occupant.** Un sachet de noix laissé ouvert, des lainages mis de côté sans lavage : l’origine est domestique, le traitement aussi. Locataire ou propriétaire occupant, vous réglez la facture. En colocation, elle se divise d’autant mieux que la cuisine est commune et que tout le monde a participé au tri.',
      '**La part du bailleur.** Il lui revient de remettre un logement décent et indemne de nuisibles et de parasites, comme le prévoit l’article 6 de la loi du 6 juillet 1989 et comme l’explique service-public.fr. Des larves observées dans des placards vides le jour de l’entrée, une moquette fournie et déjà attaquée relèvent de cette obligation. Encore faut-il l’avertir par écrit et sans tarder.',
      '**La part de l’immeuble.** Combles, caves et locaux communs sont gérés par le syndic, et la désinsectisation de ces espaces fait partie des charges que le propriétaire peut demander à son locataire. Nous établissons si nécessaire deux documents distincts, l’un pour l’appartement, l’autre pour les communs. Le sujet est traité pas à pas dans [nuisibles : locataire, propriétaire ou copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Que dois-je faire moi-même contre les mites avant votre venue à Paris 3e ?', a: 'Trois choses : photographier, isoler dans des sacs fermés ce qui est visiblement atteint, dégager l’accès aux placards concernés. Ne démontez rien, ne lessivez pas les étagères et n’appliquez aucun aérosol. Le reste, recherche du foyer et traitement, est notre travail.' },
    { q: 'Quel budget pour se débarrasser des mites dans un appartement du 3e ?', a: 'Pour une seule pièce, comptez à partir de **120 € TTC**. Si cuisine et chambre sont touchées, ou s’il s’agit d’un atelier, nous chiffrons sur devis, gratuitement. Le tri que vous faites en amont réduit le temps passé sur place ([voir les prix](/tarifs/mites)).' },
    { q: 'Mon voisin du 3e refuse de vérifier ses placards : mon traitement servira-t-il ?', a: 'Oui, il élimine le foyer qui est chez vous. Il ne peut pas empêcher un papillon d’entrer à nouveau. Gardez des bocaux fermés et un piège de surveillance, puis passez par le syndic ou le bailleur : notre attestation donne un argument plus solide qu’une remarque sur le palier.' },
    { q: 'Qui doit ouvrir les combles de mon immeuble du Marais ?', a: 'Le syndic ou le conseil syndical, car il s’agit en principe d’une partie commune. Demandez l’accès par écrit en joignant une photo des dégâts. Nous pouvons être présents ce jour-là pour repérer un nid vide, des plumes ou de vieux textiles, qui expliqueraient des mites aux derniers niveaux.' },
    { q: 'Je suis artisan près du Carreau du Temple : faut-il fermer l’atelier pendant le traitement ?', a: 'Pas nécessairement toute une journée. Aspiration et vapeur se font zone par zone. Si un insecticide est posé dans des fentes, le technicien fixe un délai avant la reprise du poste. Rassemblez vos chutes de laine, de cuir et de feutre avant le rendez-vous, le reste suivra.' },
    { q: 'Je tiens un stand de restauration rue de Bretagne : qui contrôle quoi ?', a: 'Vous vérifiez l’état des sacs à la réception et la fermeture des bacs. Nous contrôlons les fentes, les dessous d’étagères et les réserves, et nous fournissons un document daté. Le règlement (CE) n° 852/2004 vous rend responsable de la maîtrise des nuisibles dans votre local.' },
    { q: 'Dans une colocation du 3e, faut-il traiter toutes les étagères de la cuisine ?', a: 'Il faut toutes les **contrôler**, oui. La mite alimentaire ne respecte pas les prénoms écrits sur les paquets. Une seule réserve oubliée suffit à faire repartir l’infestation. Fixez une date commune pour vider le meuble, nous le traitons en une seule fois.' },
    { q: 'Où déposer mes lainages pendant que vous traitez la penderie ?', a: 'Dans des sacs fermés, à l’écart, idéalement dans la salle de bains ou une pièce sans tapis. Formez deux groupes, atteints et apparemment sains. Les premiers iront au lavage, au pressing ou au froid ; les seconds seront examinés avant de retrouver leur place.' },
    { q: 'Dois-je prévenir mon propriétaire si j’ai des mites ?', a: 'S’il s’agit de vos provisions ou de vos vêtements et que vous vivez là depuis longtemps, rien ne vous y oblige. S’il y a des traces plus anciennes que votre bail, une moquette fournie abîmée ou un problème dans l’immeuble, écrivez-lui dès la découverte, avec des images.' },
    { q: 'Est-ce à moi de vider le congélateur pour y mettre des vêtements ?', a: 'C’est une option pour quelques pièces : sac étanche, **deux semaines entières**, thermostat entre −18 et −20 °C. Laissez-les revenir à la température de la pièce avant d’ouvrir. Si vous n’avez pas la place, le pressing ou un lavage à chaud conforme à l’étiquette feront l’affaire.' },
    { q: 'Peut-on tuer toutes les mites en chassant les papillons ?', a: 'Non. L’adulte qui vole a peut-être déjà pondu, et les larves restent dans la denrée ou la laine. Chasser occupe une soirée, trouver le foyer clôt le dossier. Notez plutôt où se posent ces papillons, ces indications nous feront gagner du temps.' },
    { q: 'Les enfants et les animaux peuvent-ils rester pendant l’intervention ?', a: 'L’aspiration et la vapeur demandent seulement de laisser la pièce libre. En cas d’application d’insecticide, enfants, chats et chiens sont tenus à distance le temps indiqué par le technicien. Signalez-nous leur présence dès l’appel, le plan de traitement en tiendra compte.' },
    { q: 'Où chercher les larves de mites alimentaires ?', a: 'Dans les denrées sèches d’abord, puis en hauteur. La larve quitte sa nourriture quand elle a assez mangé et rejoint l’angle du mur et du plafond pour y faire son cocon. Charnières, trous d’étagère et dessus de meubles sont des étapes possibles. Vous les signalez, nous les aspirons.' },
    { q: 'La mite des vêtements s’attaque-t-elle aux livres ou au bois ?', a: 'Ce ne sont pas ses aliments. Elle vit de fibres animales, laine, soie, plumes, fourrure, feutre, et peut s’en prendre au cuir. Des trous ronds dans un meuble appellent un autre diagnostic. Pour un doute, notre outil [d’identification](/identifier-nuisible) aide à s’orienter.' },
    { q: 'Un placard antimite en cèdre remplace-t-il un traitement ?', a: 'L’université du Kentucky constate qu’il est rarement efficace. Il ne dispense ni du lavage avant rangement ni de l’élimination des larves déjà présentes. Ne ressortez pas non plus d’anciennes boules au paradichlorobenzène, proscrit comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'À quoi sert votre attestation après un traitement contre les mites ?', a: 'Elle prouve que vous avez agi, en précisant l’insecte, la date et les pièces. Vous la transmettez au bailleur, au syndic, à un acheteur ou à un contrôleur, selon votre situation. Demandez-la simplement au moment du rendez-vous.' },
    { q: 'J’ai des démangeaisons depuis que j’ai vu des mites : à qui m’adresser ?', a: 'À votre médecin. Ni l’une ni l’autre de ces mites ne pique, même si celle des vêtements peut provoquer des réactions allergiques. De notre côté, nous pouvons écarter la piste du matelas : consultez [punaises de lit à Paris 3e](/punaises-de-lit/paris-3).' },
    { q: 'Et si les mites viennent d’un logement de l’arrondissement voisin ?', a: 'Un immeuble en limite du 3e peut très bien toucher un autre arrondissement, et nous traitons des deux côtés : [mites à Paris 1er](/mites/paris-1), [mites à Paris 2e](/mites/paris-2), [mites à Paris 4e](/mites/paris-4), [mites à Paris 10e](/mites/paris-10), [mites à Paris 11e](/mites/paris-11). Ailleurs en Île-de-France, partez de la page [mites, notre service](/services/mites).' },
    { q: 'Combien de temps dois-je rester vigilant après le traitement ?', a: 'Plusieurs mois pour la cuisine, davantage pour les lainages, dont le cycle est plus lent. Rien d’accablant : un regard au piège, un coup d’œil aux bocaux, un contrôle des cols au changement de saison. Pendant un an, la garantie prend le relais au moindre signe nouveau.' },
    { q: 'Comment organiser un rendez-vous quand plusieurs personnes sont concernées ?', a: 'Désignez un interlocuteur, qui nous écrit sur WhatsApp ou appelle le **07 68 07 72 19**. Il transmet les photos, réunit les disponibilités et les clés. Nous lui envoyons le devis, gratuit, et la liste des préparatifs à partager avec les autres.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('3e arrondissement de Paris', 'marché, Temple, Archives, Arts-et-Métiers'),
    UKY_612,
    UKY_609,
    WIKI_EN_PLODIA,
    WIKI_PLODIA,
    WIKI_TINEOLA,
    EH_FROID,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    REG_852,
    WIKI_PDB,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 3e (75003) : le pense-bête des rôles',
      points: [
        '**Vous** : une photo, un sac fermé, un accès dégagé.',
        '**Nous** : le nom de l’insecte, la recherche du foyer, le traitement.',
        '**L’immeuble** : combles, caves et locaux communs.',
        '**Le pressing ou le congélateur** : les lainages, qui ne reçoivent jamais de produit.',
        '**Le budget** : dès 120 € TTC la pièce, sinon devis gratuit ([prix](/tarifs/mites)).',
        '**Le suivi** : un piège relevé par vous, une garantie d’un an portée par nous.',
        '**En cas d’urgence** : un seul numéro, tous les jours, sans supplément.',
      ],
    },
    barometre: 'Chacun peut vérifier nos données : elles proviennent des références publiques placées au bas de la page. Pour faire votre part en connaissance de cause, lisez [le tri d’une cuisine envahie par les mites](/blog/mites-alimentaires-cuisine) et [les différences entre mite de cuisine et mite de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Personne n’est d’accord sur l’insecte à la maison ? Mettez tout le monde devant [notre page d’identification en photos](/identifier-nuisible), puis envoyez-nous le vote.',
    methodes: {
      titre: 'Traitement contre les mites dans le 3e : qui s’occupe de quoi, outil par outil',
      intro: 'Cinq moyens d’élimination, du plus domestique au plus technique. Certains sont entre vos mains, d’autres demandent du matériel et une certification.',
      items: [
        { t: 'Le lavage et le pressing, par vous', x: 'Ils détruisent les larves dans les tissus qui les acceptent. L’étiquette commande : chaud si elle l’autorise, nettoyage à sec sinon. Rapportez le linge propre dans une pièce déjà traitée.' },
        { t: 'Le froid, à deux', x: 'Nous vous disons quels articles y envoyer et comment les emballer. Vous surveillez la durée. Laine fine, soie ou feutre en ressortent intacts, sans avoir été mouillés.' },
        { t: 'L’aspiration, par le technicien', x: 'Un appareil muni d’embouts fins atteint charnières, crémaillères, plinthes et lisières de tapis. Ce qu’il retire est ensaché et évacué avant la fin de la visite.' },
        { t: 'La vapeur sèche, par le technicien', x: 'Elle exige de connaître la résistance du support, ancien ou non. Sur un plancher ciré ou une tapisserie fragile, nous lui préférons une autre solution.' },
        { t: 'L’insecticide, réservé au Certibiocide', x: 'Un usage limité aux interstices, décidé après inspection et expliqué à l’occupant. Les pièges à phéromones, eux, ne traitent rien : ils servent à vérifier.' },
      ],
    },
    pourquoi: {
      titre: 'Contre les mites à Paris 3e : ce que nous prenons à notre charge',
      items: [
        { t: 'Le diagnostic', x: 'Vous n’avez pas à devenir entomologiste. Une image nous suffit pour écarter l’anthrène ou confirmer la mite.' },
        { t: 'La coordination', x: 'Voisin, gardien, syndic, bailleur : nous formulons par écrit ce que chacun doit ouvrir ou vider, et pour quelle raison.' },
        { t: 'Les endroits ingrats', x: 'Dessus d’armoires, caves voûtées, dessous d’évier, trappe de comble : le technicien s’y rend, lampe en main.' },
        { t: 'La clarté du prix', x: 'Il est communiqué avant la visite, à partir de 120 € TTC pour une pièce. Le week-end n’entraîne aucune majoration.' },
        { t: 'La confidentialité', x: 'Une cour du Marais a des fenêtres. Sur demande, notre véhicule ne porte aucune inscription.' },
        { t: 'La suite', x: 'Vous n’êtes pas laissé seul après le traitement : garantie d’un an, réponses sur photo, retour si besoin.' },
      ],
    },
    attente: {
      titre: 'D’ici au rendez-vous, dans le 3e : votre part contre les mites, sans excès',
      faire: [
        '**Désigner** la personne qui suivra le dossier de bout en bout.',
        '**Réunir** les denrées sèches sur une table pour un examen unique.',
        '**Ensacher** les lainages troués et étiqueter le sac.',
        '**Demander** la clé de la cave, du comble ou du local commun.',
        '**Prévenir** le logement mitoyen de ce que vous avez trouvé.',
      ],
      eviter: [
        '**Repeindre** ou reboucher un angle où se trouvent des cocons.',
        '**Transférer** un placard entier dans une autre pièce.',
        '**Acheter** une bombe en attendant : elle disperse sans régler.',
        '**Jeter** un tapis dans la cour, à portée des autres appartements.',
        '**Attendre** la fin du mois pour en parler au syndic.',
      ],
      note: 'Votre rôle porte plutôt sur la garde-robe ? Le dossier [mites des vêtements, du premier trou à la prévention](/blog/mites-vetements-origine-traitement-prevention) décrit le tri et le nettoyage à prévoir.',
    },
    tarifsIntro: 'Dans le 3e arrondissement, ce que nous facturons, c’est notre part du travail : recherche, traitement, suivi. Le nombre de pièces et l’étendue du foyer en fixent le niveau, communiqué dès réception des photos.',
    garantie: {
      titre: 'Retour des mites à Paris 3e : ce que couvre la garantie, ce qu’elle attend de vous',
      paras: [
        '**De notre côté**, un engagement d’une année sur les zones traitées. Des larves réapparaissent, le piège se garnit de nouveau, un lainage propre se troue : prévenez-nous, photo à l’appui. Nous reprenons la recherche et complétons le traitement si besoin, y compris dans une pièce voisine.',
        '**De votre côté**, deux habitudes : provisions sèches en récipients clos, lainages nettoyés avant leur mise au repos. Si l’origine se révèle extérieure à l’appartement, nous vous aidons à la faire constater. Quelques papillons attardés dans les premières semaines, nés de cocons antérieurs, ne remettent rien en cause.',
      ],
    },
    pros: {
      titre: 'Ateliers, stands et hôtels de Paris 3e : une équipe à chaque poste contre les mites',
      intro: 'Dans une entreprise, le partage des tâches doit être écrit. Nous établissons un devis gratuit et un compte rendu où figure la part de chacun ([nos services aux professionnels](/professionnels)).',
      items: [
        { t: 'Restaurants et stands de marché', x: 'Au personnel, la réception et le stockage ; à nous, les fentes, les faux plafonds et les pièges de suivi. Le traitement a lieu cuisine arrêtée.' },
        { t: 'Artisans du cuir, du feutre, du tissu', x: 'Vous triez vos matières, nous assainissons les casiers et le pied des murs. Une commande urgente peut être mise à l’abri dans un sac étanche avant l’intervention.' },
        { t: 'Musées, galeries, lieux d’exposition', x: 'Aucun objet n’est manipulé sans l’accord de son responsable. Nous nous chargeons des salles, des réserves et des moquettes, en lien avec lui.' },
        { t: 'Hôtels et appartements loués', x: 'L’équipe d’étage signale la première trace, nous contrôlons la chambre et ses voisines. Couvertures et tapis de laine sont suivis d’une rotation à l’autre.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination, qui surveille ? Cinq habitudes anti-mites pour le 3e',
      items: [
        { t: 'Celui qui fait les courses transvase', x: 'Farine, riz, noix et céréales changent de contenant avant d’entrer dans le placard. Le geste incombe à la personne qui a le sac en main.' },
        { t: 'Celui qui cuisine termine', x: 'Un fond de paquet se finit ou se jette. Il ne repart pas derrière les autres avec un élastique.' },
        { t: 'Celui qui range lave', x: 'Aucun lainage porté n’entre dans une housse sans nettoyage. La transpiration suffit à attirer les larves.' },
        { t: 'Celui qui passe l’aspirateur déplace', x: 'Un fauteuil, un coin de tapis, un bas d’armoire, à tour de rôle. Pas besoin de tout faire le même jour.' },
        { t: 'Celui qui voit quelque chose le dit', x: 'Un papillon signalé au bout d’un jour se traite mieux qu’un papillon évoqué à la fin de l’été.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 3e (75003) : un appel, et chacun sait quoi faire',
      paras: [
        'Un service à assurer le soir, un vernissage, un trousseau de bébé infesté : dans l’**urgence**, on veut agir vite et l’on se disperse. Appelez d’abord. En quelques phrases, vous saurez quoi enfermer, quoi laisser en l’état et qui avertir dans l’immeuble.',
        'Notre ligne est le **07 68 07 72 19**, avec WhatsApp pour les images. L’**exterminateur** arrive dans le 3e avec son matériel, son prix déjà annoncé et la suite du traitement organisée, soirs et dimanches compris.',
      ],
    },
    mairieNote: 'Et la mairie, quel est son rôle ? À peu près aucun pour des mites chez un particulier : **Paris Centre**, installée face au square du Temple, renverra vers le **propriétaire** ou le **syndic**. Son service d’hygiène peut être saisi quand un logement insalubre ou abandonné entretient l’infestation d’un immeuble.',
  },
}

export default fiche
