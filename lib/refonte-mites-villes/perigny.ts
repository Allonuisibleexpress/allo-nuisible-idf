// Mites à Périgny (25/12/2026). Angle : maison récente, maison ancienne. De 171 logements en 1968 à 1 134 en 2023 : l’âge des murs ne protège pas des mites, il change seulement l’endroit où on les cherche.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/perigny.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94056', 'Périgny')
const INSEE = { label: 'Insee, dossier complet, Périgny (94056) : logements, période d’achèvement et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94056' }
const WIKI_VILLE = wiki('Périgny (Val-de-Marne)', 'Yerres, plateau de Brie, anciens fiefs, habitat')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: '« Des mites, dans une maison aussi récente ? » Oui, et dans une vieille demeure de village également. À Périgny, où le nombre de logements a été multiplié par plus de six depuis 1968, l’âge des murs ne protège de rien : il change seulement les cachettes. Nous adaptons la recherche, puis le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Périgny (94520) : deux âges de maisons, deux espèces de mites',
    paras: [
      'Peu de communes ont changé de taille aussi vite. L’Insee recensait 171 logements à Périgny en 1968 ; il en compte **1 134 en 2023**, dont **76,1 % de maisons**. D’un côté, des pavillons aux placards intégrés, aux cuisines ouvertes, à la température égale. De l’autre, un village serré autour de son église, avec ses murs de pierre et ses puits. Une **société de désinsectisation** ne pose pas les mêmes questions des deux côtés de la rue.',
      'Les insectes, eux, ne lisent pas l’acte de vente. La **mite alimentaire** arrive dans un paquet et prospère partout où il fait une vingtaine de degrés. La **mite des vêtements** suit la laine, la plume, la soie, la fourrure, le feutre ou le cuir. La première s’accommode très bien d’une cuisine neuve, la seconde d’un dressing sur mesure. L’ancien ajoute des fentes, le moderne ajoute du confort ; les larves profitent des deux.',
      'Périgny se rejoint depuis notre base de Saint-Maurice, sept jours sur sept, au tarif habituel même un dimanche. Le technicien, certifié **Certibiocide**, commence par vérifier qu’il s’agit bien d’une mite. Une larve velue dans un tapis annonce plutôt un anthrène ([anthrènes à Périgny](/anthrenes/perigny)), une bête plate qui détale sous le lave-vaisselle un cafard ([cafards à Périgny](/cafards/perigny)).',
    ],
  },
  chiffres: [
    { valeur: '1 134', texte: 'logements à Périgny en 2023, contre 171 en 1968. L’essentiel des cuisines et des penderies de la commune a donc moins de soixante ans.', source: INSEE },
    { valeur: '6,6 %', texte: 'des résidences principales datent d’avant 1919 : quelques maisons anciennes, riches en parquets, en niches et en greniers.', source: INSEE },
    { valeur: '20 °C', texte: 'environ, c’est ce qu’il faut à la mite alimentaire pour donner un papillon. Une maison bien isolée les maintient sans effort toute l’année.', source: WIKI_PLODIA },
    { valeur: 'Laine, plume, cuir', texte: 'et aussi soie, feutre, fourrure : le menu des larves de la mite des vêtements reste identique, que le placard ait cinq ans ou deux siècles.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Périgny, du neuf à l’ancien : cinq adresses types et leurs cachettes',
    intro: 'La commune domine une boucle de l’Yerres et s’avance sur le plateau de Brie. En quelques minutes de marche, on change de siècle. Voici comment la recherche change avec lui.',
    zones: [
      {
        nom: 'Le Clos-de-la-Roseraie, côté maisons récentes',
        texte: 'Haies fleuries, façades nettes, pièces lumineuses. Dans une maison de ce type, la mite alimentaire se loge dans les détails de l’équipement : **trous de taquets, caisson du four encastré, plinthe clipsée** sous les meubles bas. Un grain de riz y tombe, puis dix, et personne ne démonte jamais la plinthe. Nous la déposons, nous aspirons, nous regardons. C’est un geste simple, que l’on remet à plus tard parce que la cuisine paraît irréprochable.',
        photo: photoVille('perigny', 'derat-allee-du-clos-de-la-roseraie.jpg', 'Maisons récentes et haies en fleurs dans l’allée du Clos-de-la-Roseraie', 'L’**allée du Clos-de-la-Roseraie** : dans une cuisine moderne, la plinthe sous les meubles bas cache des grains et des cocons.', 'Chabe01 (plaque floutée)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Clos_Roseraie_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La ruelle des Clos et son puits, côté village',
        texte: 'Un puits de pierre fermé par une porte de bois : la ruelle a gardé son échelle d’autrefois. À l’intérieur des maisons anciennes, la cachette change de nature. Ce sont les **lames de parquet disjointes**, le bas d’un lambris, le placard creusé dans l’épaisseur du mur. Une sous-couche de feutre ou un reste de tapis de laine, oublié là, peut nourrir des larves sans qu’aucun pull soit touché. L’aspirateur, muni d’un embout fin, y travaille plus longtemps que dans le neuf.',
        photo: photoVille('perigny', 'derat-puits-ruelle-des-clos.jpg', 'Vieux puits de pierre à porte de bois dans la ruelle des Clos', 'La **ruelle des Clos** : sous un vieux parquet, un reste de feutre ou de tapis peut nourrir des larves de mites.', 'Chabe01 (tag flouté)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Puits_Ruelle_Clos_-_P%C3%A9rigny_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Périgny-le-Petit, côté grandes dépendances',
        texte: 'Des trois anciens fiefs de Périgny, celui-ci a gardé un château et ses communs, dont la façade disparaît sous le lierre. Une grande toiture ancienne offre aux oiseaux de quoi nicher, et un **nid abandonné** laisse des plumes. Si votre propriété compte des combles non aménagés, faites-en le tour avant de soupçonner le dressing. Nous procédons du haut vers le bas : charpente, trappe, chambres mansardées, puis étage courant.',
        photo: photoVille('perigny', 'communs-perigny-le-petit.jpg', 'Bâtiment des communs de Périgny-le-Petit, façade noyée sous le lierre', 'Les **communs de Périgny-le-Petit** : sous une grande toiture, un nid délaissé peut entretenir des mites des vêtements.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Communs_du_ch%C3%A2teau_de_P%C3%A9rigny-le-Petit.JPG'),
      },
      {
        nom: 'Le Haut Chemin, côté plateau et garages',
        texte: 'Petite route entre talus et champs : on est déjà en Brie. Quand les commerces sont loin, on peut choisir de faire des provisions, et le **garage** devient une annexe du garde-manger. Riz, pâtes, croquettes, farine à pain y côtoient les outils. Le béton propre d’une construction récente rassure à tort. Contrôlez les paquets avant de les empiler, et préférez une armoire fermée garnie de boîtes rigides à une étagère ouverte.',
        photo: photoVille('perigny', 'le-haut-chemin.jpg', 'Le Haut Chemin, route étroite entre talus herbeux et champs', 'Le **Haut Chemin** : une réserve au garage demande les mêmes bocaux qu’une réserve en cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Haut_Chemin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La rue de la Fontaine, côté maisons remaniées',
        texte: 'Pavés, pente, mur couvert de vigne vierge : la ruelle conduit au lavoir du Moulin. Une maison ancienne peut avoir été refaite de fond en comble, et c’est alors un **mélange des deux mondes**. Derrière la cloison neuve subsiste un vide, sous le stratifié un vieux plancher, dans le dressing des manteaux hérités. L’inspection tient compte de cette double histoire : nous demandons ce qui a été doublé, recouvert ou condamné pendant les travaux.',
        photo: photoVille('perigny', 'rue-de-la-fontaine.jpg', 'Ruelle pavée en pente et vigne vierge, rue de la Fontaine', 'La **rue de la Fontaine** : dans une maison ancienne remise au goût du jour, d’anciennes fentes subsistent derrière le neuf.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Fontaine_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites de Périgny : quatre repères valables dans toutes les maisons',
    intro: 'L’insecte, lui, ne change pas avec la date de construction. Voici de quoi le nommer en une minute, avant de décider où chercher.',
    items: [
      {
        nom: 'Dans la cuisine, l’aile en deux parties',
        texte: 'Regardez-la posée : une zone **grisée**, puis une zone **rouge cuivre**, séparées par une ligne assez franche. La **mite alimentaire** se pose aussi bien sur une crédence neuve que sur une poutre. Sa larve a mangé des céréales, des fruits secs, du cacao ou des graines. L’adulte, lui, pond : jusqu’à 300 œufs, avec une éclosion dès le deuxième jour dans les meilleurs cas.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : la frontière entre gris et cuivre se voit à l’œil nu.' },
      },
      {
        nom: 'Dans un luminaire ou un placard, l’adulte mort',
        texte: 'Un spot encastré ou une vieille suspension recueille les papillons du soir. Un corps sec y raconte un passage, pas un point de départ. Descendez vers les étagères proches. Une **toile** au ras de la semoule, une chenille **blanche à rosée** d’un bon centimètre, des grains en paquets : l’un de ces signes suffit pour situer le foyer.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : son dessin bicolore permet encore de l’identifier.' },
      },
      {
        nom: 'Dans le dressing, le petit éclair doré',
        texte: 'De teinte unie, longue de **7 à 10 mm**, la **mite des vêtements** s’éclipse au premier rayon de lumière. Un éclairage automatique de placard la fait fuir avant que vous ne la voyiez. Fiez-vous donc aux textiles : ses larves crème, jusqu’à 1,3 cm, y laissent des étuis de soie et des trous. Le papillon, privé d’appétit, ne vit que pour pondre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un dressing éclairé ne l’empêche pas de vivre dans un ourlet.' },
      },
      {
        nom: 'Sur la laine, la preuve par le trou',
        texte: 'Le trou de mite n’a pas de forme nette. Autour, la fibre est rase, avec des **crottes assorties au tissu** et des lambeaux de soie. Un accroc de machine ou de fermeture éclair ne laisse rien de tout cela. Une étoffe percée, propre, parsemée de mues velues oriente vers l’anthrène. La différence compte, car les cachettes et le calendrier du traitement ne sont pas identiques.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué par des larves** : bords flous, grains sombres, fibre coupée.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une maison neuve de Périgny peut avoir des mites, et une vieille ne pas en avoir',
    paras: [
      'Commençons par le **confort**. Les logements isolés gardent une température stable, et la mite alimentaire en a besoin pour achever son développement. Dans une cuisine ouverte sur le séjour, chauffée de novembre à mars, elle enchaîne les générations sans pause hivernale. Une vieille cuisine fraîche ralentit le cycle, elle ne l’interrompt pas : il peut simplement s’étirer sur plusieurs mois.',
      'Viennent ensuite les **objets**. Une construction récente reçoit des meubles et des textiles qui, eux, peuvent avoir cinquante ans. Le kilim du salon, le manteau d’une aïeule, le fauteuil en laine du bureau n’ont pas l’âge du carrelage. La mite des vêtements ne vient pas avec les murs, elle vient avec les souvenirs. Voilà pourquoi nous demandons l’histoire des textiles avant celle du bâtiment.',
      'Puis les **habitudes de rangement**. Un dressing sur mesure invite à tout suspendre et à refermer la porte. Une armoire ancienne, trop petite, oblige à trier. La plus vulnérable des deux n’est pas celle que l’on croit. Les larves évitent le vêtement porté chaque semaine et s’installent sur celui que l’on a relégué au bout de la tringle, derrière la porte coulissante.',
      'Enfin les **finitions**. Dans l’ancien, les fentes se voient : on sait qu’il y en a. Dans le neuf, elles sont cachées sous un joint, un cache ou une plinthe, et l’on jure qu’il n’y en a pas. Une chenille de 12 à 14 mm s’y glisse sans peine pour filer son cocon. Le technicien, lui, commence par ces endroits que l’on n’imagine pas.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Périgny (94520) : quatre étapes réglées sur l’âge de la maison',
    etapes: [
      { t: 'Le questionnaire de départ', x: 'Année de la maison, travaux, tapis, animaux, réserves au garage : ces réponses, jointes à une photo, orientent la visite. Vous recevez un prix, **120 € TTC au minimum** pour une cuisine ou une penderie, un devis gratuit pour le reste ([les tarifs du traitement](/tarifs/mites)).' },
      { t: 'L’inspection sur mesure', x: 'Dans le récent, nous ouvrons plinthes, caissons et trappes. Dans l’ancien, nous sondons parquets, niches et greniers. Partout, nous vérifions les denrées et les textiles un par un, jusqu’à la source.' },
      { t: 'Le traitement selon le support', x: 'La **vapeur sèche** convient au stratifié, au carrelage, à la moquette solide ; un lambris peint demande plus de retenue. L’**aspiration** s’emploie partout, le **froid** se réserve aux étoffes délicates. Un **insecticide** peut compléter dans les fissures, sans toucher aliments, vêtements ni literie.' },
      { t: 'Le contrôle dans la durée', x: 'Un piège à phéromones relève les mâles encore actifs. Les captures doivent tendre vers zéro. La **garantie 1 an** s’applique au neuf comme à l’ancien, avec un retour du technicien si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Périgny (94520) : cinq maisons imaginées, cinq recherches différentes',
    cas: [
      { t: 'La cuisine posée il y a deux ans', x: 'Imaginons une cuisine blanche, sans une miette, et des papillons devant la hotte. Les paquets sont sains. Sous le meuble du four, derrière la plinthe, une poignée de quinoa est prise dans une toile. On aspire, on passe la vapeur, on repose la plinthe. Le foyer tenait dans une main.' },
      { t: 'Le dressing et le manteau de tante', x: 'Situation type : un dressing récent, un manteau en astrakan reçu en héritage, des trous dans les gilets voisins. Le manteau est la source. Il est isolé, évalué, confié au froid s’il le mérite. Les gilets passent au nettoyage, les rails et les fonds de placard sont aspirés et traités.' },
      { t: 'Le parquet d’une maison de village', x: 'Supposons des larves crème dans une chambre sans tapis ni lainage. Sous le plancher aux lames espacées, une ancienne bande de feutre les nourrit. Ce qui peut être retiré l’est, l’aspiration se fait lame après lame, puis un produit ciblé complète le travail dans les joints les plus profonds. La pièce reste fermée le temps indiqué.' },
      { t: 'Le garage organisé comme une épicerie', x: 'Dans ce scénario, des étagères métalliques portent trois mois de provisions. Une boîte de céréales entamée a donné le départ. Nous trions rayon par rayon, sortons ce qui est atteint, inspectons l’angle du plafond et recommandons une armoire fermée avec des boîtes à joint.' },
      { t: 'La maison ancienne refaite pour être louée', x: 'Cas imaginé : un bailleur a tout repeint avant l’arrivée des locataires, et des mites sortent d’un coffrage. Le vide derrière le doublage communique avec les combles, où gît un nid vide. Retrait, aspiration, traitement des jonctions, attestation : le bail peut démarrer sur de bonnes bases.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Périgny : acheteur, bailleur, locataire, qui supporte le coût ?',
    paras: [
      'Dans la commune, **76,9 %** des résidences principales sont habitées par leur propriétaire (Insee, 2023). Il fait venir l’entreprise de son choix et la règle. L’âge du bien n’y change rien : une infestation née de provisions ou de lainages n’est pas un défaut de construction.',
      'En **location**, l’ancienneté qui compte est celle de l’infestation. Si elle précède le bail, la loi du 6 juillet 1989, en son article 6, met le bailleur face à son obligation de fournir un logement décent, exempt de nuisibles et de parasites. Si elle est apparue ensuite, avec un achat ou un objet du locataire, c’est à lui de payer. Les critères de décence sont détaillés sur service-public.fr. Dans le doute, notre attestation décrit l’état des cocons et des denrées.',
      'Les logements sociaux forment **8,3 %** des résidences principales : le locataire y prévient d’abord son bailleur, qui dispose de ses propres procédures. Dans une copropriété, combles et locaux partagés relèvent du syndic, et leur désinsectisation entre dans les charges récupérables. Un article résume ces situations : [à qui de payer contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des mites dans un pavillon de Périgny ?', a: 'Comptez **dès 120 € TTC** si une seule pièce est atteinte. Un pavillon complet, avec garage et combles, relève d’un devis gratuit. L’âge de la maison n’entre pas dans le calcul, le nombre de foyers et de supports si ([voir les prix](/tarifs/mites)).' },
    { q: 'Ma maison a dix ans : comment des mites ont-elles pu y entrer ?', a: 'Avec vous, sans que vous le sachiez : un paquet de semoule, un tapis de famille, un manteau d’occasion. La construction n’est pas en cause. Cherchez ce qui a été apporté depuis quelques mois, ou ce que l’on n’a jamais déballé.' },
    { q: 'Où se cachent les mites dans une cuisine équipée ?', a: 'Derrière les plinthes amovibles, dans les trous qui portent les étagères, au-dessus des meubles hauts et autour des charnières. Le contenu des placards vient en premier, mais les cocons occupent ces recoins. L’article [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) les passe en revue.' },
    { q: 'J’ai un plancher ancien près de l’église de Périgny : faut-il le démonter ?', a: 'Dans un premier temps, non. Une aspiration minutieuse entre les lames, puis un traitement localisé des joints, règlent la situation quand le foyer est superficiel. Si un vide sous plancher communique avec une réserve de laine ou un nid, nous vous le montrons avant toute décision.' },
    { q: 'La proximité de l’Yerres favorise-t-elle les mites ?', a: 'Ni la rivière ni le lavoir ne les nourrissent. Les deux espèces dépendent de ce que contient la maison, denrées sèches ou fibres animales. Une dépendance du bas du village mérite tout de même un contrôle si des couvertures ou des tapis y dorment.' },
    { q: 'Je fais mes courses pour un mois et je stocke au garage : quel est le bon système ?', a: 'Un contrôle à l’arrivée, des boîtes rigides à joint et une armoire qui ferme. Rangez les achats récents derrière les anciens. Un paquet douteux ne rejoint jamais les autres. Et gardez les croquettes dans leur propre bidon.' },
    { q: 'Avant d’emménager dans une maison de Périgny, que vérifier ?', a: 'Les placards vides : fonds, plinthes, trous d’étagère, angles du plafond. Ajoutez la trappe des combles et la moquette sous les anciens meubles. Une photo datée d’un cocon vous sera utile face au vendeur ou au bailleur, et un traitement en maison vide est plus rapide.' },
    { q: 'Une maison bien isolée a-t-elle plus de mites qu’une maison froide ?', a: 'Elle ne les attire pas, elle leur convient. La mite alimentaire a besoin d’environ 20 °C pour devenir papillon, et la mite des vêtements progresse au mieux vers 28 °C. Une chaleur constante raccourcit donc le délai entre deux générations.' },
    { q: 'Faut-il jeter les céréales du petit déjeuner restées ouvertes ?', a: 'Versez-les sur un plateau. Un fil, un amas ou une larve : elles partent dans un sac fermé, dehors. Rien d’anormal : elles vont en bocal et vous les surveillez. La mite alimentaire apprécie autant le muesli que la farine.' },
    { q: 'Comment expliquer des trous dans un pull rangé sous plastique ?', a: 'La ponte avait sans doute eu lieu avant. L’emballage a protégé les larves autant que le pull. Un textile se range propre et sec, dans une housse étanche, après vérification des coutures et du col.' },
    { q: 'Vapeur ou insecticide : lequel choisissez-vous dans une maison récente ?', a: 'La vapeur sèche d’abord, car les surfaces lisses s’y prêtent bien. Un insecticide n’arrive qu’en complément, dans une fissure que l’on ne peut ni ouvrir ni aspirer. Le technicien vous explique le délai avant de réoccuper la pièce traitée.' },
    { q: 'Peut-on traiter à la vapeur une soierie ou un kilim ancien ?', a: 'Pas sans examen. Certaines teintures et certaines fibres ne supportent pas la chaleur. Le froid est alors préférable : deux semaines ou plus, de −18 à −20 °C, dans un emballage étanche, comme le conseille English Heritage.' },
    { q: 'Les mites peuvent-elles gagner la maison mitoyenne ?', a: 'La mite alimentaire vole et peut passer par une fenêtre ou une gaine. La mite des vêtements reste cachée près des textiles, mais un nid vide sous une toiture partagée concerne les deux maisons. Un mot au voisin suffit pour qu’il ouvre ses propres placards.' },
    { q: 'Est-ce dangereux pour un bébé ou une personne allergique ?', a: 'Ces insectes ne piquent pas et aucune maladie connue ne leur est imputée. La mite des vêtements peut en revanche provoquer des réactions allergiques. Signalez-nous la situation, nous privilégierons l’aspiration et la vapeur, et le choix du traitement en tiendra compte. En cas de symptôme, consultez un médecin.' },
    { q: 'Les plaquettes de cèdre livrées avec mon dressing servent-elles à quelque chose ?', a: 'N’en attendez pas une protection : l’université du Kentucky juge le cèdre rarement efficace. Une laine propre et une fermeture étanche comptent bien plus. Si des trous apparaissent malgré tout, c’est qu’un foyer existe déjà.' },
    { q: 'La vieille malle du grenier sent l’antimite : est-ce un problème ?', a: 'Peut-être. D’anciennes boules contiennent du paradichlorobenzène, que l’Union européenne n’autorise plus comme biocide depuis 2008. Laissez la malle dans un lieu aéré, ne portez pas les vêtements sans les laver et montrez-nous le contenu en photo.' },
    { q: 'Quand saurai-je que le traitement des mites a fonctionné ?', a: 'Quand les pièges restent vides, que les bocaux ne montrent aucun fil et qu’aucune larve ne circule. Un papillon tardif peut sortir d’un cocon entre-temps. Pour la laine, dont le cycle peut durer jusqu’à deux ans, un contrôle au changement de saison reste utile.' },
    { q: 'Assurez-vous aussi le traitement des mites à Mandres-les-Roses et à Brie-Comte-Robert ?', a: 'Oui, ce sont les deux villes voisines que nous présentons à part : [mites à Mandres-les-Roses](/mites/mandres-les-roses) et [mites à Brie-Comte-Robert](/mites/brie-comte-robert). Partout ailleurs en Île-de-France, reportez-vous à [notre page service](/services/mites).' },
    { q: 'Venez-vous à Périgny un dimanche ou un jour férié ?', a: 'Oui, sans majoration. Dites-nous si la maison se trouve dans une sente ou une ruelle du village, afin de prévoir où poser le matériel, et si les combles s’ouvrent par une trappe ou un escalier.' },
    { q: 'Quelles photos envoyer à l’exterminateur pour une maison neuve ?', a: 'L’insecte, le placard ouvert, la plinthe sous les meubles bas et le garage si vous y stockez des denrées. Pour une maison ancienne, ajoutez le plancher et la trappe. Tout passe par WhatsApp ou au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Périgny (94520) : sept constantes, quel que soit l’âge des murs',
      points: [
        '**Le neuf n’immunise pas** : l’insecte entre avec un paquet ou un textile.',
        '**L’ancien n’est pas condamné** : des fentes aspirées perdent leurs cocons.',
        '**Deux espèces** : cuivrée et grise en cuisine, dorée dans la laine.',
        '**Une source** : tant qu’elle reste en place, les papillons se renouvellent.',
        '**Un prix de départ** : 120 € TTC pour une pièce ([tarifs mites](/tarifs/mites)).',
        '**Un traitement réfléchi** : chaleur, froid ou produit ciblé, selon le support.',
        '**Une présence** : urgence prise 7j/7, soir compris, garantie 1 an.',
      ],
    },
    barometre: 'Nous n’avançons aucune donnée sans référence : les liens figurent sous la foire aux questions. En complément, [le comparatif des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [le guide de la mite des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Petite bête inconnue derrière une plinthe ou sous une lame de parquet ? [Notre page d’identification](/identifier-nuisible) vous aide à la nommer avant l’appel.',
    methodes: {
      titre: 'Quelle méthode contre les mites dans une maison récente, et laquelle dans une ancienne ?',
      intro: 'Le principe ne varie pas : retirer la source, puis traiter ce qui l’entoure. Le dosage des techniques, lui, dépend des matériaux.',
      items: [
        { t: 'Tri des denrées et des textiles', x: 'Identique partout. On ouvre, on observe, on sépare. Sans ce travail, la meilleure machine tourne à vide.' },
        { t: 'Aspiration', x: 'Rapide sur des plans lisses, patiente sur un parquet ou un lambris. Elle retire œufs, larves et cocons sans humidifier le bois.' },
        { t: 'Vapeur sèche', x: 'Alliée des cuisines équipées, des carrelages et des moquettes. Sur une peinture ancienne ou une cire, le technicien s’abstient ou teste avant.' },
        { t: 'Congélation', x: 'Seule compte l’étoffe, pas la maison : soie, fourrure, broderie. La pièce attend dans un sac étanche, à une température contrôlée.' },
        { t: 'Insecticide localisé', x: 'Joint de plancher, dos de coffrage, angle inaccessible : quelques points, posés par un professionnel certifié, en fin de parcours.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation pour une maison pérignonne',
      items: [
        { t: 'Nous démontons ce qui se démonte', x: 'Une plinthe clipsée ou une grille se retire et se remet. C’est derrière elles que le traitement avance.' },
        { t: 'Nous connaissons les bâtis mixtes', x: 'Doublage neuf sur mur ancien : le vide entre les deux peut servir de couloir aux insectes.' },
        { t: 'Nous chiffrons sans attendre', x: 'Vos réponses et vos photos donnent un prix de départ. Il reste le même un soir de semaine ou un dimanche.' },
        { t: 'Nous ménageons les surfaces', x: 'Laque, cire, stratifié : la méthode est choisie pour traiter l’insecte sans marquer le support.' },
        { t: 'Nous passons inaperçus', x: 'Dans un lotissement, chacun voit les allées et venues. Le véhicule banalisé est là pour cela.' },
        { t: 'Nous écrivons ce que nous faisons', x: 'Attestation, pièces visitées, conseils : un document à garder avec les papiers de la maison.' },
      ],
    },
    attente: {
      titre: 'Mites à Périgny : que faire chez soi avant l’intervention ?',
      faire: [
        'Noter la **date des travaux** et les zones doublées.',
        'Vérifier les **denrées du garage** comme celles de la cuisine.',
        'Emballer séparément le **textile percé**.',
        'Prendre en photo **plinthes, parquet et trappe**.',
        'Garder le **ticket ou le paquet** du produit suspect.',
      ],
      eviter: [
        'Accuser la **maison** et oublier le placard.',
        'Reboucher une **fente habitée** avant de l’avoir aspirée.',
        'Vider un **aérosol** dans un dressing fermé.',
        'Reporter les **lainages atteints** dans une chambre saine.',
        'Miser sur un **piège seul** pour assainir une cuisine.',
      ],
      note: 'La moquette s’effiloche et vous ramassez des dépouilles velues ? L’affaire concerne peut-être un coléoptère : lisez [anthrènes, comprendre et traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Périgny tient au nombre de pièces, aux matériaux et à l’accès : une cuisine moderne se parcourt plus vite qu’un étage de parquets anciens sous combles.',
    garantie: {
      titre: 'La même garantie contre les mites, pour le pavillon neuf et pour la maison de village',
      paras: [
        'Les premières semaines, tolérez un papillon égaré. Il sort d’un cocon formé avant la visite, peut-être derrière un caisson. Sans denrée accessible ni laine sale, sa descendance n’a rien à manger.',
        'Au-delà, tout signe de reprise nous intéresse : larve, soie fraîche, nouveau trou. La **garantie de douze mois** nous engage à revoir les zones moins accessibles et à compléter le traitement si besoin. Elle suppose de votre part des bocaux fermés, des lainages propres et un garage tenu comme la cuisine.',
      ],
    },
    pros: {
      titre: 'Artisans, commerces, écoles et gîtes de Périgny face aux mites',
      intro: 'Un local flambant neuf passe pour sûr, une grange réaménagée pour suspecte. Nous inspectons les deux avec la même grille, sur devis ([accès professionnels](/professionnels)).',
      items: [
        { t: 'Cuisines professionnelles', x: 'Caissons, supports d’étagère, réserve sèche : contrôle complet et traitement des interstices. Le règlement (CE) n° 852/2004 fait de la lutte contre les nuisibles une exigence d’hygiène.' },
        { t: 'Écoles et accueils d’enfants', x: 'Peluches, tapis de laine, placards à goûters : visite hors présence des élèves, avec une préférence pour les techniques sans produit.' },
        { t: 'Ateliers d’artistes et d’artisans', x: 'Feutre, cuir, laine à carder : les matières premières sont triées, puis les rayonnages aspirés et surveillés.' },
        { t: 'Gîtes et maisons d’hôtes', x: 'Tapis de laine, couettes en plumes, armoires d’autrefois : tout ce qui fait le charme peut nourrir des larves. Nous vérifions parquets, armoires et literies entre deux réservations.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des mites à Périgny : cinq gestes, une version pour chaque maison',
      items: [
        { t: 'Déposer la plinthe', x: 'Dans une cuisine moderne, un démontage par an suffit pour aspirer dessous et retrouver ce qui est tombé.' },
        { t: 'Passer entre les lames', x: 'Dans une pièce parquetée, l’embout fin suit les joints, surtout sous le lit et derrière l’armoire.' },
        { t: 'Filtrer les arrivées', x: 'Provisions, tapis, vêtements d’occasion : un regard dans le garage avant l’entrée dans la maison.' },
        { t: 'Alléger le bout de la tringle', x: 'Ce qui n’a pas été porté de l’année se lave, puis se met en housse étanche ou se donne une fois assaini.' },
        { t: 'Contrôler le toit', x: 'Neuf ou ancien, un toit peut abriter un nid. Une fois déserté, on l’enlève et l’on nettoie la place.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Périgny (94520) : un appel, une réponse, chaque jour',
      paras: [
        'Remise de clés prévue lundi, goûter d’école infesté, fourrure ancienne qui s’effrite : quand le temps manque, l’**urgence** passe avant l’enquête complète. Nous vous disons d’abord quoi mettre en sac et quelle porte fermer.',
        'Téléphone et WhatsApp : **07 68 07 72 19**. Votre **exterminateur de mites** étudie les images, donne un prix et organise le trajet vers Périgny, en semaine comme un jour férié.',
      ],
    },
    mairieNote: 'Pour des mites dans une habitation, la **mairie de Périgny** ne se substitue ni au **propriétaire** ni au **syndic**. Elle reste votre interlocutrice si un bâtiment vacant ou insalubre voisin est à l’origine d’une présence d’insectes dans le quartier.',
  },
}

export default fiche
