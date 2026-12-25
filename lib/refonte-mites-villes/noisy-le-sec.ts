// Mites à Noisy-le-Sec (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/noisy-le-sec.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93053', 'Noisy-le-Sec')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un papillon isolé au-dessus de l’évier, une étagère entière à vider, ou trois pièces touchées : ce n’est pas la même affaire, et ce ne doit pas être la même réponse. À Noisy-le-Sec, nous mesurons d’abord l’ampleur des mites, puis nous réglons le traitement à ce niveau, ni plus ni moins.',
  societe: {
    titre: 'Mites à Noisy-le-Sec (93130) : une société de désinsectisation qui mesure avant d’agir',
    paras: [
      'Trop peu, et les mites reviennent. Trop, et l’on pulvérise un appartement pour un seul sachet de noisettes. Entre les deux, il y a la bonne dose, que notre **société de désinsectisation** détermine avec une échelle à trois niveaux : le **signal** (quelques insectes, aucun foyer visible), le **foyer** (un placard, une penderie, un tapis) et la **dispersion** (plusieurs pièces, ou des annexes). Elle vaut pour la mite alimentaire comme pour la mite des vêtements.',
      'Le logement pèse dans cette évaluation. Noisy-le-Sec réunit **45 510 habitants** sur **5,04 km²** (Insee), des rues en pente sur le versant du **plateau de Romainville** jusqu’au terrain plat du **canal de l’Ourcq**. La ville, presque entièrement détruite par un bombardement de la Seconde Guerre mondiale, a été rebâtie pendant plusieurs décennies (Wikipédia). Pavillons, résidences et petites maisons d’après-guerre : trois tailles de logement, trois façons pour une infestation de s’étendre.',
      'Nos techniciens, certifiés **Certibiocide**, sont basés à **Saint-Maurice** et se déplacent tous les jours, sans majoration pour un soir ou un dimanche. Avant de compter vos mites, ils s’assurent que c’en sont. Si vous comptez surtout des piqûres, voyez [punaises de lit à Noisy-le-Sec](/punaises-de-lit/noisy-le-sec) ; si un essaim bourdonne sous les tuiles, [nid de guêpes à Noisy-le-Sec](/destruction-nid-guepes/noisy-le-sec).',
    ],
  },
  chiffres: [
    { valeur: '45 510', texte: 'habitants à Noisy-le-Sec, soit 9 023 par km² : du studio à la maison avec cave, une infestation n’a pas la même place pour s’étendre.', source: GEO },
    { valeur: '3 niveaux', texte: 'd’ampleur dans notre lecture, fondée sur ce repère universitaire : plus on voit d’insectes, plus l’infestation est ancienne.', source: UKY_612 },
    { valeur: '300 œufs', texte: 'au maximum pour une femelle de mite alimentaire, 100 au minimum : un simple signal mérite donc une vérification.', source: WIKI_EN_PLODIA },
    { valeur: '50 jours', texte: 'la durée typique d’un cycle de mite alimentaire : le délai dans lequel un foyer négligé peut donner une génération de plus.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Du canal aux pentes : jusqu’où les mites peuvent s’étendre dans un logement de Noisy-le-Sec',
    intro: 'Neuf quartiers composent la commune. Pour cinq d’entre eux, voici ce qui peut faire passer une infestation d’un niveau au suivant, et l’endroit où nous posons la limite de notre recherche.',
    zones: [
      {
        nom: 'Les rives du canal de l’Ourcq : contenir un signal',
        texte: 'Au nord, des résidences récentes ont pris place près du **canal**, ouvert à la navigation en 1813. Dans un appartement sans cave ni grenier, le nombre de lieux à vérifier reste court : une cuisine, une penderie, un tapis, parfois un balcon où dorment des **graines pour oiseaux**. C’est la configuration la plus favorable. Quelques papillons, un paquet identifié à temps, et l’affaire peut rester au niveau du signal, à condition de contrôler tous les produits secs dans la foulée.',
        photo: photoVille('noisy-le-sec', 'canal-ourcq.jpg', 'Berge pavée du canal de l’Ourcq et alignement de peupliers à Noisy-le-Sec', 'Le **canal de l’Ourcq** : dans une résidence voisine, un foyer de mites repéré tôt peut rester limité à un placard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_-_Noisy-le-Sec_(FR93)_-_2024-06-15_-_1.jpg'),
      },
      {
        nom: 'Le centre, entre la gare et la mairie : délimiter le foyer',
        texte: 'Autour de l’**église Saint-Étienne** et de l’**hôtel de ville**, immeubles récents et petites maisons anciennes se touchent. Un foyer y tient en général dans un meuble, mais ce meuble communique avec d’autres : tiroir voisin, cellier, réserve d’un commerce au rez-de-chaussée. Nous traçons un périmètre autour du paquet ou du vêtement atteint, puis nous l’élargissons étagère après étagère. On s’arrête quand deux emplacements consécutifs ne montrent plus rien.',
        photo: photoVille('noisy-le-sec', 'eglise-saint-etienne.jpg', 'Murs blancs, fenêtres cintrées et petit porche de l’église Saint-Étienne', 'L’église **Saint-Étienne** : dans les logements du centre, on trace un périmètre autour du placard atteint par les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_%C3%89tienne_-_Noisy-le-Sec_(FR93)_-_2025-01-25_-_1.jpg'),
      },
      {
        nom: 'La cité de Merlan : une petite maison, vite parcourue',
        texte: 'Après 1945, une cinquantaine de **maisons prototypes** en bois, en métal ou en béton ont été montées à **Merlan** ; elles sont inscrites aux monuments historiques. Une maison compacte se parcourt en peu de pas, pour vous comme pour un papillon. Les cloisons assemblées par panneaux offrent des joints où une larve peut filer son cocon. Le support impose aussi sa prudence : la vapeur ou un produit ne s’emploient pas sur un matériau ancien sans l’avoir examiné.',
        photo: photoVille('noisy-le-sec', 'cite-experimentale.jpg', 'Maison en bois de la cité expérimentale de Merlan, avec un arbre et une pelouse', 'Une **maison expérimentale de Merlan** : les joints entre panneaux font partie des points à contrôler contre les mites.', 'Yves Maurin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_de_la_cit%C3%A9_exp%C3%A9rimentale_de_Merlan_%C3%A0_Noisy-le-sec_(Seine-Saint-Denis,_France).jpg'),
      },
      {
        nom: 'Le Haut-Goulet et les rues en pente : surveiller la dispersion',
        texte: 'Sur le versant du plateau, le **Haut-Goulet** aligne des maisons avec jardin. Cave, garage, étage, combles : une infestation y dispose de plusieurs lieux à la fois, et l’on n’en voit qu’un. Des papillons dans la cuisine peuvent venir d’un sac de croquettes au sous-sol ; des trous dans une chambre, d’un **nid d’oiseau abandonné** sous la toiture. Une maison se classe donc rarement au premier niveau sans avoir ouvert toutes ses portes.',
        photo: photoVille('noisy-le-sec', 'rue-du-parc-pavillons.jpg', 'La rue du Parc en montée, un mur de pierre, des arbres et des pavillons', 'La **rue du Parc** et ses pavillons : cave, garage et combles multiplient les lieux où les mites peuvent s’étendre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Parc_Noisy_Sec_5.jpg'),
      },
      {
        nom: 'Le Londeau et la Boissière : un logement ou plusieurs ?',
        texte: 'Dans les tours et les immeubles, une question s’ajoute : l’ampleur s’arrête-t-elle à votre porte ? Une **mite alimentaire** peut voler jusqu’à une fenêtre ou un palier. Nous évaluons d’abord votre logement en entier. Si aucun aliment, aucun cocon, aucun lainage n’explique ce que vous voyez, le constat devient collectif et nous l’écrivons pour le bailleur ou le syndic. Un quartier dense ne signifie pas pour autant que toute la cage d’escalier soit touchée.',
        photo: photoVille('noisy-le-sec', 'chapelle-du-londeau.jpg', 'Chapelle moderne aux toits sombres et portes rouges, au pied d’une tour du Londeau', 'Le quartier du **Londeau** : en immeuble, on mesure d’abord l’ampleur des mites dans un seul logement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chapelle_Saint_Esprit_Londeau_-_Noisy-le-Sec_(FR93)_-_2021-04-16_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Une mite, dix mites, zéro mite : que montre votre photo ?',
    intro: 'Le nombre ne sert à rien si l’on se trompe d’espèce. Associez votre observation à l’une de ces images, et vous saurez déjà quelle pièce évaluer.',
    items: [
      {
        nom: 'Un adulte bicolore : niveau à préciser en cuisine',
        texte: 'Aile **gris clair** à l’attache, **cuivrée** ensuite : voici la mite alimentaire. Une seule peut être entrée par la fenêtre ou annoncer un premier cocon ouvert. Ne concluez pas dans un sens ni dans l’autre. Contrôlez les produits secs dans les deux jours, car les œufs peuvent éclore dès le deuxième, et notez si d’autres adultes se montrent.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** seule est un signal : il faut contrôler les provisions pour connaître le niveau réel.' },
      },
      {
        nom: 'Des adultes morts en nombre : infestation installée',
        texte: 'Plusieurs insectes secs dans un luminaire, sur un rebord ou derrière les boîtes signifient que des générations ont pu se suivre. Ce constat fait passer au moins au niveau du **foyer**. Cherchez alors l’aliment garni de fils, et les larves de **12 à 14 mm**, blanc sale ou rosées, sur le chemin entre l’étagère et le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : retrouvée en plusieurs exemplaires, elle signe un foyer ancien.' },
      },
      {
        nom: 'Un petit papillon doré : facile à sous-estimer',
        texte: 'La mite des vêtements ne dépasse pas **10 mm** et **évite la lumière**. En voir une compte donc davantage que d’apercevoir un papillon de cuisine : d’autres peuvent se tenir dans les plis. Elle ne se nourrit pas à l’âge adulte. Chaque femelle dépose **40 à 50 œufs**, sur la laine, la soie, la plume ou la fourrure.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** se cache : une seule visible justifie d’inspecter toute la penderie.' },
      },
      {
        nom: 'Des trous sans insecte : le dégât donne la mesure',
        texte: 'Comptez les pièces abîmées et non les trous. Un seul pull, c’est un foyer peut-être localisé ; un pull, un tapis et un bonnet dans trois rangements, c’est une dispersion. Cherchez les **crottes** teintées comme le tissu et les tubes de soie. Des mues velues, sans soie, changent le dossier : consultez [l’article sur l’anthrène](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de larves de mites** : le nombre de textiles touchés renseigne sur l’étendue.' },
      },
    ],
  },
  local: {
    titre: 'Signal, foyer, dispersion : évaluer soi-même les mites dans un logement noiséen',
    paras: [
      '**Niveau 1, le signal.** Un à trois papillons en quelques jours, ou un trou isolé, et rien d’autre malgré une recherche honnête. Ouvrez chaque aliment sec, regardez l’envers des tapis, les cols et les coutures. Si tout est sain, surveillez. Si un paquet contient des fils, vous n’êtes plus au niveau 1, même si vous n’avez vu qu’une mite. Ce premier palier est le seul où l’on puisse raisonnablement patienter, et pas plus de quelques semaines.',
      '**Niveau 2, le foyer.** La source est là, visible et groupée : un sac de semoule plein de toile, une étagère de lainages, le bord d’un tapis. Le périmètre est clair, la source unique. Retirer ce qui est atteint reste indispensable, mais des larves de mite alimentaire ont pu quitter le paquet pour se loger dans un perçage ou l’angle du plafond. Le **traitement** professionnel vise justement cette partie que le tri laisse en place.',
      '**Niveau 3, la dispersion.** Plusieurs pièces, plusieurs meubles, ou un logement et sa cave. On y arrive par le temps, par le déplacement d’objets atteints ou parce que deux espèces cohabitent. Une maison du Haut-Goulet avec garage et grenier y est plus exposée qu’un studio, faute d’être inspectée partout. À ce stade, un traitement limité à la cuisine laisse des sources actives : nous établissons un devis d’ensemble et un ordre de passage.',
      '**Et si le niveau change ?** Il peut monter, par exemple quand le cycle de la mite alimentaire se referme en moins d’un mois dans une cuisine chaude, comme le signale l’université du Kentucky. Il peut descendre, une fois le foyer détruit. Tenez un relevé simple : date, pièce, nombre. Trois lignes par semaine nous en apprennent plus qu’un long récit, et vous verrez vous-même si la courbe s’inverse après notre passage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Noisy-le-Sec (93130) : une réponse réglée sur l’ampleur',
    etapes: [
      { t: 'Classer votre situation', x: 'Avec une photo et trois chiffres (insectes vus, pièces concernées, semaines écoulées), nous situons le niveau et annonçons un prix. Une pièce : **dès 120 € TTC**. Plusieurs pièces, une maison ou un commerce : devis gratuit. Les repères sont sur la page [prix d’un traitement contre les mites](/tarifs/mites).' },
      { t: 'Vérifier le périmètre', x: 'Le technicien confirme ou corrige ce classement. Il part du point atteint et avance par cercles : meuble, pièce, puis annexes. C’est sur place que se découvre parfois un second foyer que personne n’avait relié au premier.' },
      { t: 'Doser les moyens', x: 'Foyer unique : aspiration, puis **vapeur sèche** ou **froid** selon le support. Dispersion : les mêmes gestes, étendus, avec un **insecticide ciblé** dans les fentes et le long des plinthes. Jamais d’application sur les aliments, les vêtements ou la literie.' },
      { t: 'Mesurer à nouveau', x: 'Des **pièges à phéromones** servent de compteur, pour les mâles uniquement. Votre relevé continue quelques semaines. Si la baisse ne vient pas, la **garantie d’un an** permet un nouveau passage si besoin, et l’attestation est disponible pour un bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Noisy-le-Sec (93130) : cinq situations types, classées par gravité',
    cas: [
      { t: 'Deux papillons dans une cuisine de résidence', x: 'Imaginons un appartement près du canal, tenu en ordre, sans aucune toile dans les paquets. Nous conseillons un contrôle complet des produits secs, un relevé et une photo de chaque nouvel insecte. Si le relevé s’allonge, l’inspection se justifie.' },
      { t: 'Un tiroir d’épices plein de fils', x: 'Situation type de niveau 2. Le foyer est trouvé, il est petit, et les bocaux voisins sont intacts. Le contenu atteint est jeté, le meuble aspiré et passé à la vapeur, les perçages traités. La cuisine se range de nouveau une fois sèche.' },
      { t: 'Trois pulls et un bord de tapis', x: 'Les dégâts semblent séparés, mais tout se trouve dans la même chambre. Nous examinons la penderie, le dessous du lit et le tapis comme un seul ensemble. Les lainages partent au nettoyage ou au froid, le sol et les plinthes sont traités.' },
      { t: 'Une maison touchée de la cave au grenier', x: 'Dans ce scénario de dispersion, des croquettes infestées au sous-sol et un vieux nid sous les tuiles alimentent deux espèces différentes. Il faut deux traitements menés en parallèle, un devis global, et un calendrier de contrôle pour chaque étage.' },
      { t: 'Une réserve de restaurant sous surveillance', x: 'Un commerçant du centre-gare verrait un papillon par jour. Même à ce rythme modeste, chaque sac de farine compte. Nous inspectons les lots, écartons ceux qui portent de la soie, traitons les fentes hors service et laissons des pièges de surveillance après le traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Un placard, une pièce, un immeuble : qui paie contre les mites à Noisy-le-Sec ?',
    paras: [
      'L’étendue éclaire la réponse. Un foyer **limité à vos affaires**, dans un placard ou une armoire, est à la charge de celui qui occupe les lieux. Il en est ainsi pour un locataire comme pour un propriétaire qui habite son pavillon.',
      'Une infestation **déjà étendue le jour de l’entrée** ne peut pas venir de vous. L’obligation du bailleur de fournir un logement sans nuisibles ni parasites figure à l’article 6 de la loi du 6 juillet 1989, et service-public.fr l’intègre aux critères de décence. Envoyez vos relevés et vos photos sans tarder, par un courrier dont vous gardez le double.',
      'Si l’ampleur **dépasse votre porte**, le bon interlocuteur est le syndic ou le bailleur social, pour les gaines, combles et locaux partagés. La désinsectisation de ces espaces est une charge récupérable auprès des occupants. Notre article [qui règle la facture des nuisibles](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque configuration.',
    ],
  },
  faq: [
    { q: 'J’ai vu une seule mite dans ma cuisine à Noisy-le-Sec : dois-je m’inquiéter ?', a: 'Pas encore, mais vérifiez. Ouvrez les farines, les fruits secs, le chocolat, les croquettes et les graines à la recherche de fils ou de larves. Si vous ne trouvez rien, notez la date. Un deuxième, puis un troisième papillon changent la donne.' },
    { q: 'À partir de combien de mites faut-il appeler un professionnel ?', a: 'Le nombre compte moins que la source. Appelez dès qu’un aliment contient de la toile, qu’un lainage est troué ou que des papillons reviennent après un tri complet. Appelez aussi si vous en voyez dans deux pièces différentes.' },
    { q: 'Quel est le coût d’un traitement anti-mites à Noisy-le-Sec selon l’ampleur ?', a: 'Une seule pièce : **dès 120 € TTC**. Plusieurs pièces, une maison des pentes avec annexes ou un local professionnel : devis gratuit, à partir de vos photos et de vos réponses ([voir la page tarifs](/tarifs/mites)).' },
    { q: 'Ma maison du Haut-Goulet a une cave et un grenier : comment en évaluer l’état ?', a: 'Contrôlez un niveau par jour. Au sous-sol, croquettes, graines et tapis ; dans les pièces de vie, placards et penderies ; sous le toit, couvertures et nid éventuel. Reportez vos trouvailles sur un plan rapide, il nous servira.' },
    { q: 'Une maison de Merlan peut-elle être traitée sans abîmer ses matériaux ?', a: 'Nous examinons d’abord le bois, le métal ou les panneaux, puis nous choisissons. L’aspiration convient partout. La vapeur sèche et le produit ciblé ne s’emploient que là où le support le permet, après accord avec vous.' },
    { q: 'J’habite une tour du Londeau et ma cuisine est propre : d’où viennent ces papillons ?', a: 'Soit d’un aliment auquel vous n’avez pas pensé, thé, épices ou cacao par exemple, soit de l’extérieur du logement. Les larves n’ont pas besoin de saleté, seulement de nourriture. Une inspection complète permet de trancher.' },
    { q: 'Des graines pour oiseaux sur mon balcon près du canal posent-elles problème ?', a: 'Elles font partie des aliments que la mite alimentaire recherche. Gardez-les dans une boîte étanche et regardez-les avant chaque remplissage. Un petit sac douteux peut passer **quatre jours à −18 °C**.' },
    { q: 'Le commerce au rez-de-chaussée de mon immeuble du centre peut-il aggraver mon problème ?', a: 'Seulement s’il abrite lui-même un foyer, ce qui se vérifie et ne se suppose pas. Commencez par vos placards. Si rien n’explique les papillons, prévenez le syndic, qui peut organiser un contrôle des locaux concernés.' },
    { q: 'Comment savoir si l’infestation est récente ou ancienne ?', a: 'Regardez ce qui s’accumule : insectes morts, toiles poussiéreuses, plusieurs textiles atteints. Plus il y a d’insectes visibles, plus l’infestation est ancienne, selon l’université du Kentucky. Un seul paquet touché, sans cocon alentour, évoque un début.' },
    { q: 'Quelle différence de traitement entre une penderie et trois chambres ?', a: 'La recherche s’élargit et les fentes à traiter se multiplient. Dans une penderie, nettoyage des textiles, aspiration et vapeur peuvent répondre. Pour trois chambres, l’insecticide ciblé devient plus utile, avec un contrôle pièce par pièce.' },
    { q: 'Un tapis infesté contamine-t-il toute la pièce ?', a: 'Il peut servir de réserve à d’autres lainages proches. Les larves se tiennent sur ses bords, sous les meubles, là où l’on ne passe pas. Traitez-le comme un foyer, sans le déplacer dans une autre chambre.' },
    { q: 'Faut-il vider toute la cuisine pour un foyer limité ?', a: 'Il faut tout ouvrir, pas tout jeter. Les conserves et les bocaux bien clos restent. Les produits atteints sortent en sac noué. Les placards voisins se contrôlent aussi, puisque des larves ont pu y chercher un angle pour leur cocon.' },
    { q: 'Peut-on avoir les deux sortes de mites en même temps ?', a: 'Oui, sans que l’une provoque l’autre. La première dépend de vos provisions, la seconde de vos lainages. Nous les évaluons séparément, et chacune reçoit son propre traitement, lors d’une même visite si c’est possible.' },
    { q: 'Quel est le délai normal pour ne plus voir de mites ?', a: 'Le nombre doit baisser au fil des semaines. Des adultes tardifs restent possibles, car certains cocons étaient formés avant le passage. Votre relevé est le meilleur juge : une remontée nette ou une larve neuve justifie de nous rappeler.' },
    { q: 'Puis-je utiliser un piège du commerce pour compter les mites ?', a: 'Il vous dira qu’il y a des mâles d’une espèce, rien sur les femelles, les œufs ou les larves. Un piège vide ne prouve donc pas que tout va bien, et un piège plein ne résout rien. L’**élimination** commence par le foyer.' },
    { q: 'Une grande infestation de mites présente-t-elle un risque pour la santé ?', a: 'Les mites ne piquent pas et aucune maladie ne leur est attribuée. La mite des vêtements peut provoquer des réactions allergiques. Les aliments souillés sont à jeter. Si quelqu’un tousse ou réagit, demandez un avis médical.' },
    { q: 'Peut-on traiter un petit foyer sans aucun produit ?', a: 'Oui, quand le périmètre est net et que le support s’y prête : tri, aspiration, vapeur sèche, froid pour les textiles. Nous réservons l’insecticide aux fentes d’une infestation plus large. Vous connaissez notre choix avant le début.' },
    { q: 'Que mettre au congélateur, et combien de temps ?', a: 'Un lainage qui ne supporte ni l’eau chaude ni le séchage : **deux semaines au moins, de −18 à −20 °C**, dans un sac étanche. Pour une armoire entière, le congélateur familial ne suffit plus, et il faut combiner plusieurs méthodes.' },
    { q: 'Vos techniciens couvrent-ils les villes autour de Noisy-le-Sec pour les mites ?', a: 'Oui, les cinq communes limitrophes : [Bobigny](/mites/bobigny), [Bondy](/mites/bondy), [Montreuil](/mites/montreuil), [Romainville](/mites/romainville) et [Rosny-sous-Bois](/mites/rosny-sous-bois). La page [mites en Île-de-France](/services/mites) explique la méthode.' },
    { q: 'Que dire au téléphone pour obtenir un devis juste ?', a: 'Combien d’insectes, dans quelles pièces, depuis quand, et si vous avez une cave, un garage ou un grenier. Joignez une photo sur WhatsApp ou appelez le **07 68 07 72 19**. Le devis est gratuit, soir et week-end compris.' },
  ],
  faqComplete: true,
  sources: [GEO, wiki('Noisy-le-Sec', 'quartiers, relief, canal de l’Ourcq, reconstruction'), UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Noisy-le-Sec (93130) : sept repères pour juger de l’ampleur',
      points: [
        '**Un papillon isolé** : contrôler toutes les provisions, noter la date.',
        '**De la soie dans un aliment** : le foyer est là, il faut l’enlever et traiter autour.',
        '**Plusieurs pièces** : devis d’ensemble, une recherche dans les annexes.',
        '**Une mite dorée** compte double : elle se cache, d’autres peuvent la suivre.',
        '**Prix** : dès 120 € TTC pour une pièce ([tarifs des mites](/tarifs/mites)).',
        '**Moyens** : aspiration, vapeur sèche, froid, insecticide ciblé, pièges pour compter.',
        '**Urgence** : 7j/7 au même tarif, garantie d’un an sur le logement traité.',
      ],
    },
    barometre: 'Nos trois niveaux sont une grille de lecture maison ; les durées, tailles et nombres d’œufs, eux, viennent des sources publiques citées plus bas. Côté cuisine, l’article [reconnaître et traiter les mites alimentaires](/blog/mites-alimentaires-cuisine) complète cette page.',
    interventionNote: 'Vous comptez des insectes sans être sûr de leur nom ? La page [identifier un nuisible](/identifier-nuisible) vous aide à poser le bon diagnostic avant d’en mesurer l’étendue.',
    methodes: {
      titre: 'Petite ou grande infestation de mites : quel traitement à quel niveau ?',
      intro: 'Aucune méthode n’est réservée à un seul niveau. C’est leur combinaison et leur étendue qui changent, selon ce que l’inspection révèle.',
      items: [
        { t: 'Aspiration : à tous les niveaux', x: 'Une étagère ou une maison entière, tout traitement commence par là. Elle retire larves, cocons et débris, et rend visibles les fentes à traiter ensuite.' },
        { t: 'Vapeur sèche : foyer délimité', x: 'Efficace au contact, sur une surface que l’on peut couvrir sans rien oublier : un meuble, un tapis, un fauteuil. La nature du support décide.' },
        { t: 'Froid : quelques textiles', x: 'Une solution pour les pièces fragiles en petit nombre, sur deux semaines ou plus. Pour des volumes importants, le nettoyage à sec prend le relais.' },
        { t: 'Insecticide ciblé : dispersion', x: 'Quand les larves occupent plusieurs endroits, le technicien Certibiocide traite interstices, plinthes et arrières de meubles, en laissant de côté denrées, habits et couchages.' },
        { t: 'Pièges à phéromones : avant et après', x: 'Un même piège, relevé à intervalles réguliers, dit si les captures de mâles montent ou baissent. C’est une mesure, pas une élimination.' },
      ],
    },
    pourquoi: {
      titre: 'La juste mesure contre les mites : six atouts de notre société de désinsectisation à Noisy-le-Sec',
      items: [
        { t: 'Pas de traitement surdimensionné', x: 'Un sachet infesté n’appelle pas trois pièces pulvérisées. Nous vous proposons ce que l’inspection justifie.' },
        { t: 'Pas de foyer laissé derrière', x: 'La recherche s’étend aux annexes quand les indices y conduisent, de la cave aux combles.' },
        { t: 'Un devis qui suit l’ampleur', x: 'À partir de 120 € TTC pour une pièce, chiffré avant l’intervention, sans supplément de week-end.' },
        { t: 'Des supports respectés', x: 'Bois, panneaux anciens, laine ou carrelage : la méthode s’adapte, avec des techniciens Certibiocide.' },
        { t: 'Un résultat que l’on vérifie', x: 'Relevé, pièges et garantie d’un an donnent des repères concrets après notre départ.' },
        { t: 'De la réserve', x: 'Nous pouvons venir en véhicule banalisé et remettre une attestation à qui de droit.' },
      ],
    },
    attente: {
      titre: 'Mites à Noisy-le-Sec : comment empêcher l’infestation de changer de niveau avant notre passage',
      faire: [
        'Tenir un **relevé** : date, pièce, nombre d’insectes.',
        'Fermer dans un sac l’**aliment** ou le **textile** atteint.',
        'Contrôler les **placards voisins** le même soir.',
        'Garder la **porte** de la pièce touchée fermée.',
        'Photographier l’**étagère entière**, puis le détail.',
      ],
      eviter: [
        'Transporter un lainage troué d’une **chambre à l’autre**.',
        'Conclure trop vite parce que le **piège est vide**.',
        'Pulvériser une **bombe** dans toutes les pièces par précaution.',
        'Reporter la recherche parce qu’il n’y a eu **qu’une mite**.',
        'Entreposer le sac suspect **au sous-sol** en attendant.',
      ],
      note: 'Vos dégâts concernent la garde-robe ? Lisez [mites des vêtements : comprendre et traiter](/blog/mites-vetements-origine-traitement-prevention) pour savoir quelles pièces examiner en premier.',
    },
    tarifsIntro: 'À Noisy-le-Sec, un signal, un foyer et une dispersion ne coûtent pas la même chose. Le prix du traitement contre les mites dépend du nombre de pièces et des annexes ; vous le connaissez avant notre venue.',
    garantie: {
      titre: 'Un nouveau comptage qui remonte ? La garantie d’un an contre les mites à Noisy-le-Sec',
      paras: [
        'Notez ce que vous voyez après le traitement comme vous le faisiez avant. Deux papillons la première semaine, un la suivante, puis plus rien : c’est une fin d’infestation, avec les derniers cocons qui s’ouvrent.',
        'Une courbe qui repart, une toile fraîche, un second lainage troué : là, il faut nous prévenir. La **garantie** vaut douze mois. Nous réévaluons l’étendue, cherchons le point manqué et organisons un nouveau passage si besoin. Vos bocaux fermés et vos lainages lavés font partie du dispositif.',
      ],
    },
    pros: {
      titre: 'Commerces, cantines et hébergements noiséens : un seuil de tolérance zéro pour les mites',
      intro: 'Chez un professionnel, le premier niveau d’alerte suffit pour agir : un seul papillon peut mettre un stock en question. Nous intervenons sur devis, comme le précise notre page [entreprises et professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et fournils', x: 'Contrôle des lots, traitement des fentes loin des denrées, pièges de surveillance. Le règlement (CE) n° 852/2004 demande de prévenir la présence d’organismes nuisibles.' },
        { t: 'Cantines et associations', x: 'Les stocks de pâtes, de semoule et de légumineuses se vérifient par lot et par date. Les fentes des rayonnages sont traitées en l’absence du public.' },
        { t: 'Hôtels et résidences', x: 'Une chambre signalée est évaluée avec ses voisines et la lingerie. La vapeur sèche convient aux moquettes et rideaux qui la supportent.' },
        { t: 'Bailleurs et syndics', x: 'Nous chiffrons l’étendue réelle, logement par logement, et remettons une attestation pour chaque intervention.' },
      ],
    },
    prevention: {
      titre: 'Rester au niveau zéro : cinq habitudes anti-mites pour les Noiséens',
      items: [
        { t: 'Une réserve à taille humaine', x: 'Achetez ce que vous consommez. Un paquet terminé vite n’a pas le temps de nourrir un cycle complet.' },
        { t: 'Des compartiments étanches', x: 'Un bocal par produit : si l’un d’eux est infesté, les autres ne le sont pas pour autant.' },
        { t: 'Un tour rapide des points sensibles', x: 'Angle du plafond, fond du placard, bord du tapis. Quelques regards réguliers valent mieux qu’un grand contrôle tous les deux ans.' },
        { t: 'Des lainages propres et remués', x: 'Lavés avant le repos, dépliés de temps en temps. Les larves préfèrent ce qui reste immobile et garde des traces de transpiration.' },
        { t: 'Des annexes qui comptent aussi', x: 'Cave, garage et combles figurent dans la tournée. C’est là qu’un signal devient une dispersion sans que personne ne le remarque.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Noisy-le-Sec (93130) : quand passer directement au niveau supérieur',
      paras: [
        'Des larves dans l’alimentation d’un enfant, une collection de lainages attaquée, un stock professionnel douteux : ne perdez pas de temps à compter. Une **urgence** se signale par téléphone, sept jours sur sept, sans majoration.',
        'Joignez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp. Votre **exterminateur** évalue l’étendue avec vous, vous dit quoi isoler et propose un créneau de traitement à Noisy-le-Sec.',
      ],
    },
    mairieNote: 'Un foyer de mites dans un logement noiséen se règle avec l’occupant, le **bailleur** ou le **syndic**, pas avec la **mairie**. Le service d’hygiène a un rôle lorsque l’insalubrité d’un local touche plusieurs logements.',
  },
}

export default fiche
