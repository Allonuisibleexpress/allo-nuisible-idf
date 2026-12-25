// Mites à Sartrouville (25/12/2026). Angle : le tailleur. Un texte de 1137 écrit « Sartoris villa », et sartor veut dire tailleur en latin (l’étymologie n’est plus retenue) : on prend les mesures, on trace un patron, on coupe, on essaie, on finit l’ourlet. La laine d’abord, le grain ensuite.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sartrouville.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78586', 'Sartrouville')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'En 1137, un texte nomme la ville « Sartoris villa », et sartor, en latin, c’est le tailleur. Les spécialistes n’y voient plus l’origine du nom, mais l’idée nous plaît : à Sartrouville, nous traitons les mites sur mesure. On mesure l’étendue, on trace le patron, on coupe la source, puis on vérifie les coutures.',
  societe: {
    titre: 'Société de désinsectisation à Sartrouville (78500) : un traitement des mites coupé à vos mesures',
    paras: [
      'Un tailleur ne sort pas ses ciseaux avant d’avoir passé le mètre autour des épaules. Notre **société de désinsectisation** suit la même règle. Combien de pièces, quelles matières, un étage ou trois, une réserve au garage ? Tant que ces mesures manquent, parler de produit n’a pas de sens. Une penderie de studio et le sous-sol d’un pavillon des **Dix-Arpents** ne se taillent pas dans le même tissu.',
      'Deux clientes se présentent à l’atelier. La **mite des vêtements** s’en prend à l’étoffe : laine, soie, fourrure, plumes, feutre, cuir. La **mite alimentaire** se moque de votre garde-robe et vise la farine, les noix, le chocolat ou les croquettes. Elles portent le même nom et n’ont pas une couture en commun. La ville compte **52 763 habitants** (Insee) et, d’après Wikipédia, le plus important ensemble pavillonnaire des Yvelines : de la place pour ranger, donc de la place pour oublier.',
      'Nous venons de Saint-Maurice avec des techniciens **Certibiocide**, en semaine comme le week-end, sans supplément. S’il apparaît que vos démangeaisons viennent du lit et non de l’armoire, la bonne page est celle des [punaises de lit à Sartrouville](/punaises-de-lit/sartrouville). Et si la poussière vous fait éternuer plus que les trous ne vous désolent, regardez du côté des [acariens à Sartrouville](/acariens/sartrouville).',
    ],
  },
  chiffres: [
    { valeur: '52 763', texte: 'habitants à Sartrouville, deuxième commune des Yvelines par sa population, derrière Versailles.', source: GEO },
    { valeur: '1,3 cm', texte: 'la longueur que peut atteindre la larve de la mite des vêtements : plus grande que l’adulte, et seule à manger.', source: UKY_609 },
    { valeur: '2 semaines', texte: 'de congélation au minimum pour un lainage infesté, entre −18 et −20 °C, dans un emballage étanche.', source: EH_FROID },
    { valeur: '12 à 14 mm', texte: 'la taille de la larve de mite alimentaire quand elle quitte le paquet pour grimper vers le plafond.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Sartrouville : cinq coupes de logement, cinq prises de mesures',
    intro: 'La ville touche la Seine sur trois kilomètres et ne ressemble pas à un uni : pavillons au sud et à l’ouest, immeubles sur le Plateau, centre moderne près des trains, vieux village autour de quelques rangs de vigne. À chaque coupe sa façon de cacher un foyer.',
    zones: [
      {
        nom: 'Le Vieux-Pays, l’étoffe ancienne',
        texte: 'Le quartier du **Vieux-Pays** fut le centre du village, avant que le chemin de fer n’attire la vie locale vers la gare. Une maison ancienne se mesure en épaisseurs : cave, planchers, placards sous escalier, soupente. Entre deux lames de parquet, la poussière et les poils font une doublure dont la larve de mite des vêtements s’accommode. Nous sondons ces épaisseurs une par une avant de parler de la penderie, où l’on ne voit que le résultat.',
        photo: photoVille('sartrouville', 'vignes.jpg', 'Les rangs de vigne de Sartrouville', 'Les **rangs de vigne** du vieux Sartrouville : autour, les maisons anciennes superposent des épaisseurs où une larve peut rester à couvert.', 'Bendk97', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:VignesSartrouville.jpg'),
      },
      {
        nom: 'Les Dix-Arpents, la Plaine et la Vaudoire',
        texte: 'Dans ce vaste tissu pavillonnaire, la maison est taillée large. Garage, buanderie, chambre d’amis, abri au fond du jardin : voilà bien des poches, et une poche, cela se retourne. La **mite alimentaire** peut naître dans un sac de croquettes au garage et ne se montrer qu’à la cuisine. La laine, elle, patiente dans la chambre où personne ne dort. Notre prise de mesures commence donc par la liste des pièces où vous n’êtes pas entré depuis un mois.',
        photo: photoVille('sartrouville', 'haie-pavillons.jpg', 'Rue de pavillons blancs bordée d’une haie épaisse débordant sur le trottoir, à Sartrouville', 'Une **rue de pavillons** à Sartrouville : garage, abri et chambre d’amis sont les poches à retourner quand on cherche des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Colonel_Fabien_-_Sartrouville_(FR78)_-_2025-07-14_-_2.jpg'),
      },
      {
        nom: 'Le Plateau, des Indes aux Trembleaux',
        texte: 'Les quartiers du **Plateau**, dont la **Cité des Indes**, mêlent des groupes d’immeubles et des pavillons, avec un vaste programme de rénovation urbaine. Un relogement, des travaux, un échange d’appartement : à chaque fois, des cartons se ferment et des meubles changent de murs. Un paquet de semoule ou une couverture infestés voyagent alors avec le reste. Ouvrir, regarder, puis seulement ranger : c’est le premier point de couture à ne pas sauter.',
        photo: photoVille('sartrouville', 'pavillons-murets.jpg', 'Rue large bordée de pavillons récents derrière des murets crépis et des grilles grises, à Sartrouville', 'Des **pavillons récents** à Sartrouville : sur le Plateau, maisons et immeubles se côtoient, et chaque déménagement mérite un contrôle des cartons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Colonel_Fabien_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La gare, l’avenue Maurice-Berteaux et le centre moderne',
        texte: 'Autour de la **gare** du RER A et de la ligne L, des immeubles neufs bordent l’avenue. Dans un appartement où les rangements montent jusqu’au plafond, c’est tout en haut que s’arrêtent les larves de la cuisine, lorsqu’elles cherchent un angle pour filer leur cocon. Un dessus de meuble haut, invisible depuis le sol, peut ainsi porter toute une génération. Le technicien monte sur l’escabeau avant de se mettre à genoux.',
        photo: photoVille('sartrouville', 'gare.jpg', 'Le bâtiment de la gare de Sartrouville', 'La **gare de Sartrouville** : dans les immeubles récents qui l’entourent, le dessus des meubles hauts est l’endroit à mesurer d’abord.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sartrouville_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les bords de Seine, de l’Union aux Richebourgs',
        texte: 'Le long du **quai de Seine**, une bande de terrain est concernée par le risque de crue. Si vous montez vos affaires à l’étage par précaution, vous déplacez aussi ce qu’elles contiennent : tapis, valises, couvertures vont rejoindre une pièce plus chaude, où les larves se développent mieux. Avant de monter un textile de laine, passez-le en revue. Un étage est un bon abri contre l’eau, pas contre les mites.',
        photo: photoVille('sartrouville', 'quai-rue-seine.jpg', 'Le quai de Seine à Sartrouville à l’angle de la rue de Seine, allée sablée, banc et arbres en alignement', 'Le **quai de Seine** : un tapis monté à l’étage pour le protéger de l’eau doit être inspecté avant, sinon les mites montent avec lui.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quai_de_Seine_%C3%A0_Sartrouville_%C3%A0_l%27angle_de_la_rue_de_Seine_vers_Parisii_%C3%A0_Cormeilles.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Sartrouville : quatre échantillons à comparer',
    intro: 'Un tailleur reconnaît une étoffe entre deux doigts. Pour un insecte, l’œil suffit : la teinte de l’aile, la taille du corps, la forme de la trace. Voici nos quatre échantillons.',
    items: [
      {
        nom: 'L’échantillon bicolore : la mite alimentaire',
        texte: 'Sur ses ailes, deux coupons cousus bout à bout : l’un gris clair, l’autre **cuivré**. Elle se pose sur un mur, une porte de placard, un pot. Ce papillon ne grignotera rien chez vous, il a une seule affaire en tête, pondre. De **100 à 300 œufs** peuvent sortir d’une seule femelle, et les aliments secs, farine grossière en tête, serviront de berceau.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : deux teintes nettes sur l’aile, comme deux coupons assemblés par une couture.' },
      },
      {
        nom: 'Le même, froissé par le temps',
        texte: 'Vous tombez sur un insecte sec dans une rainure de tiroir. Les écailles sont usées, l’aile garde pourtant son **changement de couleur** à mi-longueur. Glissez-le dans un petit sachet et photographiez-le. Puis cherchez du fil, au sens propre : la larve, blanchâtre ou un peu rose, en laisse dans la semoule, qui se met alors à tenir en paquets.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale des fruits secs** retrouvée sans vie : même défraîchie, elle se laisse identifier sur une photo nette.' },
      },
      {
        nom: 'L’échantillon doré : la mite des vêtements',
        texte: 'Une seule couleur, un **doré** satiné, sur un centimètre au plus. Elle préfère courir dans un repli plutôt que voler vers votre lampe. Si vous en croisez une, ce n’est pas elle la coupable, puisqu’elle ne se nourrit pas ; ce sont ses petits, une **quarantaine à une cinquantaine d’œufs** par femelle, glissés dans le lainage.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un petit coupon doré qui fuit le jour et disparaît sous un revers.' },
      },
      {
        nom: 'La pièce abîmée : reconnaître la coupe',
        texte: 'Un accroc a des bords francs. Une attaque de larves, elle, **amincit** l’étoffe avant de la percer, sous un col, le long d’une couture, dans un revers de manche. Passez le doigt : vous sentirez un voile, un petit tube de soie, des grains de la teinte de la laine. Pas de fil du tout, mais des mues poilues ? Le dossier change de nom et devient celui de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine entamé** : ici, la trame est rasée avant d’être trouée, ce qu’aucun accroc ne sait faire.' },
      },
    ],
  },
  local: {
    titre: 'Mites à Sartrouville : ce que l’on mesure dans un logement infesté',
    paras: [
      '**La longueur**, d’abord : depuis quand ? Chez la mite des vêtements, une génération prend d’un mois à deux ans. Des trous découverts à l’automne peuvent donc venir d’une ponte de l’année précédente. Chez la mite alimentaire, tout va plus vite, et le cycle peut se boucler en vingt-cinq jours. Une date approximative nous aide davantage qu’un long récit : dites-nous quand vous avez vu la première trace, et ce qui était entré dans la maison à ce moment-là.',
      '**La largeur**, ensuite : combien d’endroits ? Un pavillon permet d’étaler ses affaires, et l’infestation s’étale avec elles. Un pull atteint dans la chambre, un tapis au salon, une malle au sous-sol forment trois foyers possibles. Nous les relions, ou nous montrons qu’ils n’ont rien à voir. Sans cette étape, on traite la pièce où l’on a eu peur plutôt que celle où vivent les larves.',
      '**La profondeur**, enfin : jusqu’où sont-elles entrées ? Les larves de la penderie aiment ce qui est recouvert, doublure, dessous de tapis, pli serré. Celles de la cuisine finissent leur croissance puis s’éloignent de l’aliment, dans une fente ou au plafond. Une étagère propre en surface peut donc rester habitée en dessous. C’est la mesure que l’on oublie le plus facilement, et celle qui explique un retour des papillons après un grand ménage.',
      'Reste la **matière**, que tout tailleur demande avant d’accepter une retouche. Un manteau de laine, une couette en plumes, un feutre et une nappe en coton n’intéressent pas les larves de la même façon : les fibres animales passent d’abord. Côté cuisine, un riz en bocal est à l’abri, un riz en carton entamé attend son tour. Classer par matière permet de concentrer le traitement au lieu de retourner toute la maison.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Sartrouville (78500) : de la prise de mesures aux finitions',
    etapes: [
      { t: 'Les mesures', x: 'Une photo par WhatsApp, quelques questions sur les pièces et les matières, et vous savez à quoi vous attendre : **120 € TTC au départ** pour une cuisine ou une penderie, un devis pour une maison entière ou un local professionnel ([grille des prix mites](/tarifs/mites)).' },
      { t: 'Le patron', x: 'Au logement, le technicien dessine le contour de l’infestation. Il soulève, dévisse un cache s’il le faut, éclaire les dessous, ouvre les réserves du garage. Le patron est prêt quand on sait où se trouve la source et jusqu’où les larves sont allées.' },
      { t: 'La coupe', x: 'La source est retirée, puis viennent l’**aspiration** des plis et des fentes, la **vapeur sèche** là où la matière l’accepte, le **froid** pour les étoffes délicates. Un **insecticide** professionnel intervient dans les interstices seulement quand la coupe le demande, sans jamais toucher denrées, vêtements ou matelas.' },
      { t: 'L’essayage et l’ourlet', x: 'Des **pièges à phéromones** contrôlent la tenue du travail au fil des semaines. Vous gardez une fiche de rangement, une attestation si on vous la réclame, et une **garantie d’un an** pour reprendre une couture qui lâcherait.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Sartrouville (78500) : cinq retouches types',
    cas: [
      { t: 'La malle du sous-sol, ouverte pour un déguisement', x: 'Situation type dans un pavillon : la malle contient des lainages anciens, qui partent en miettes dès qu’on les soulève. Il faudrait la refermer, l’emballer entière et ne pas la vider dans la chambre des enfants. Le traitement commencerait par un tri au calme, entre ce qui part au froid et ce qui est perdu.' },
      { t: 'Une cuisine ouverte, des papillons devant l’écran', x: 'Imaginons un appartement proche de la gare : cuisine et salon ne font qu’un, et l’on croit que tout vient du canapé. L’aile à deux couleurs ramène l’enquête vers les meubles hauts. Le traitement porterait sur le dessus des caissons et les rails des tiroirs, pas sur les coussins.' },
      { t: 'Le costume des grandes occasions', x: 'Une veste de laine, portée un soir puis suspendue telle quelle. Au col et sous les bras, la transpiration sert d’appât. Dans ce cas de figure, une seule veste touchée justifie de vérifier toutes ses voisines, puis de faire nettoyer à sec celles qui le tolèrent et de traiter l’armoire vide.' },
      { t: 'Le retour de brocante', x: 'Un fauteuil habillé de laine, acheté pour être retapissé, attend dans le garage d’une maison de l’Union. S’il apporte des larves, elles ne resteront pas sagement dans leur coin. Nous recommanderions de l’isoler sous housse, de l’aspirer coutures comprises, puis de choisir entre vapeur sèche et dépose de la garniture.' },
      { t: 'Le local d’une association', x: 'Supposons un placard commun où l’on range à la fois des costumes de scène et des biscuits pour les goûters. Les deux mites peuvent s’y croiser. Il faudrait séparer les stocks, traiter les deux côtés pendant la même visite, sur devis, puis poser un piège pour chaque espèce surveillée.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Sartrouville : qui paie la retouche, l’occupant, le bailleur ou la copropriété ?',
    paras: [
      'À Sartrouville, **58 % des ménages** sont propriétaires de leur logement. Pour eux, la réponse est vite cousue : la dépense leur revient, sauf si la cause vient d’une partie commune. Un locataire paie en général ce qui découle de sa façon d’occuper les lieux, un paquet mal fermé ou un lainage rangé sale.',
      'Un défaut présent **avant l’entrée** change la donne. Le bailleur doit remettre un logement indemne d’espèces nuisibles et de parasites, selon l’article 6 de la loi du 6 juillet 1989, et les critères de décence publiés par service-public.fr vont dans le même sens. Un état des lieux qui mentionne « fils de soie dans les placards » vaut mieux que tous les souvenirs.',
      'Dans une résidence, les parties communes passent par le **syndic** ou le gestionnaire. Leur désinsectisation peut figurer parmi les charges récupérables auprès des locataires. Notre attestation dit quelle mite, dans quelle pièce et avec quelle méthode, ce qui évite les discussions sans fin ([locataire, bailleur ou syndic : la règle](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement contre les mites à Sartrouville ?', a: '**120 € TTC** est le point de départ, pour une cuisine ou une penderie. Un pavillon complet, un sous-sol encombré ou une boutique se chiffrent sur devis gratuit, une fois les mesures prises. Consultez aussi nos [tarifs pour les mites](/tarifs/mites).' },
    { q: 'Dans un pavillon des Dix-Arpents, par quelle pièce commencer la recherche ?', a: 'Par celle où l’on ne va plus. Une chambre d’amis, une buanderie, un coin de garage gardent des couvertures ou des sacs de croquettes loin des regards. La cuisine et la penderie viennent juste après, avec leurs dessous et leurs dessus.' },
    { q: 'J’habite près du quai de Seine et je monte mes affaires en cas de crue : quel est le risque ?', a: 'Celui de monter aussi des larves. Vérifiez plis et envers des tapis, lavez ce qui passe en machine et enfermez le reste. Une fois l’alerte terminée, ne laissez pas ces textiles s’installer à l’étage sans les revoir.' },
    { q: 'Je déménage dans le cadre des travaux du Plateau : comment ne pas emporter de mites ?', a: 'Emballez les denrées dans des boîtes à joint, jetez les restes de paquets et lavez les lainages avant de les mettre en carton. À l’arrivée, déballez la cuisine et la laine en premier. Un carton que l’on remet à plus tard devient une cachette idéale.' },
    { q: 'Ma maison du Vieux-Pays a un parquet disjoint : des larves peuvent-elles y vivre ?', a: 'Oui, si des poils, des plumes ou des fibres de laine s’y accumulent. Aspirez les joints avec l’embout plat, meuble déplacé. Lorsque des larves blanches réapparaissent entre les lames, un traitement ciblé des fentes devient utile.' },
    { q: 'J’ai un poulailler et des sacs de grain au jardin : faut-il s’en méfier ?', a: 'Le grain est au menu de la mite alimentaire. Conservez-le dans un fût à couvercle, au sec, et n’en rapportez pas dans la cuisine. Si des fils apparaissent sur la surface, le sac entier est à éliminer. Pour les plumes, balayez : elles nourrissent l’autre mite.' },
    { q: 'Nos meubles de cuisine montent jusqu’au plafond : comment savoir ce qui se passe au-dessus ?', a: 'Passez le téléphone, flash allumé, au-dessus du caisson et prenez une vue. De petits fuseaux blancs collés dans l’angle sont des cocons. Envoyez l’image : elle nous dit si le traitement doit inclure le haut des meubles.' },
    { q: 'Mon atelier de couture est à la maison : comment protéger mes coupons ?', a: 'Séparez les coupons de laine et de soie des cotons, et glissez-les dans des boîtes closes. Un coupon neuf reste à l’écart le temps d’être examiné des deux côtés. Les chutes de feutre et de fourrure ne se gardent pas au fond d’un panier.' },
    { q: 'Pourquoi un tissu mélangé peut-il être attaqué ?', a: 'Parce qu’il contient des fibres animales. La larve digère la laine, la soie ou le poil, et abîme le reste au passage. Lisez l’étiquette de composition : dès qu’une part de laine y figure, le vêtement se range propre et enfermé.' },
    { q: 'Peut-on sauver un pull troué par les mites ?', a: 'Le trou se reprise, à condition que le pull soit d’abord débarrassé de ses larves. Lavage à chaud si l’étiquette l’autorise, nettoyage à sec, ou bien deux semaines de froid. Raccommoder avant tout traitement, c’est enfermer l’insecte dans l’ouvrage.' },
    { q: 'Une larve peut-elle survivre dans la machine à laver ?', a: 'Un cycle tiède est moins sûr qu’un lavage à chaud. L’université du Kentucky cite aussi le nettoyage à sec et le sèche-linge. Quand la laine ne supporte ni l’un ni l’autre, le froid prolongé est la voie la plus douce.' },
    { q: 'Comment les mites alimentaires entrent-elles dans un paquet neuf ?', a: 'Il pouvait en contenir avant l’achat, ou une jeune larve s’est faufilée par un pli mal collé. C’est la raison pour laquelle un paquet jamais ouvert n’est pas une preuve de propreté. Regardez-le par transparence, puis versez-le dans un bocal.' },
    { q: 'Doit-on jeter le chocolat et les épices ?', a: 'Seulement s’ils portent des fils, des larves ou des grains de crottes. Ces denrées font partie de celles que la mite alimentaire accepte, comme le cacao, le thé ou le café. Les tablettes intactes et les flacons vissés peuvent rester après un coup d’œil.' },
    { q: 'Les mites peuvent-elles rendre malade ou piquer ?', a: 'Aucune des deux ne pique et on ne leur connaît pas de maladie transmise. La mite des vêtements peut cependant déclencher des réactions allergiques chez certaines personnes. En cas de gêne, voyez un médecin ; pour des piqûres groupées, pensez aux [puces](/puces/sartrouville).' },
    { q: 'Un piège acheté en magasin peut-il régler le problème ?', a: 'Non. Il attire des mâles et laisse les femelles pondre. Sa seule vertu est d’indiquer une présence, et encore faut-il que la phéromone corresponde à l’espèce. Nous nous en servons comme d’un essayage, après la coupe, jamais à sa place.' },
    { q: 'Que valent les anciennes boules blanches retrouvées dans un manteau ?', a: 'Rien de bon. Certaines contenaient du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Ne les remettez pas dans l’armoire. Aérez le manteau, faites-le nettoyer, et confiez l’armoire à un technicien si des larves y vivent encore.' },
    { q: 'Faut-il quitter le logement pendant l’intervention ?', a: 'Cela dépend de la méthode. Aspiration et vapeur sèche ne demandent que de libérer la pièce. Si un insecticide est appliqué dans des fentes, le technicien vous donne un délai avant de revenir et les consignes pour les enfants et les animaux.' },
    { q: 'Je vois encore un papillon après le passage : que dois-je en penser ?', a: 'Un cocon déjà formé peut s’ouvrir après coup. Notez-le, laissez le piège en place et regardez si les suivants se font rares. Si vous trouvez au contraire des larves actives, appelez : la garantie d’un an est là pour reprendre l’ouvrage.' },
    { q: 'Travaillez-vous aussi dans les communes voisines de Sartrouville ?', a: 'Oui, nous traitons les mites à [Houilles](/mites/houilles), [Bezons](/mites/bezons), [Argenteuil](/mites/argenteuil), [Cormeilles-en-Parisis](/mites/cormeilles-en-parisis) et, de l’autre côté du pont, à [Maisons-Laffitte](/mites/maisons-laffitte). Le déroulé général est sur la page [mites, notre service](/services/mites).' },
    { q: 'Quelles photos vous envoyer pour un devis ?', a: 'Trois suffisent : l’insecte ou la trace de près, l’objet entier, puis la pièce. Ajoutez la matière du textile ou le nom de l’aliment. Écrivez sur WhatsApp ou appelez le **07 68 07 72 19** ; un **exterminateur** vous répond et le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Sartrouville', 'quartiers, ensemble pavillonnaire, Plateau, Vieux-Pays, vigne, formes anciennes du nom'),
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
      titre: 'Se débarrasser des mites à Sartrouville (78500) : la fiche de mesures en 7 lignes',
      points: [
        '**Longueur** : depuis quand ? Un mois à deux ans pour une génération de mites des vêtements.',
        '**Largeur** : combien de pièces, de sacs et de malles sont concernés ?',
        '**Profondeur** : plis, dessous de tapis, dessus de meubles, trous d’étagère.',
        '**Matière** : fibres animales d’un côté, denrées sèches de l’autre.',
        '**Prix** : 120 € TTC au départ pour une pièce, devis au-delà ([tous les prix](/tarifs/mites)).',
        '**Coupe** : aspiration, vapeur sèche, froid, insecticide dans les fentes si nécessaire.',
        '**Urgence** : réponse 7j/7, sans majoration le samedi ni le dimanche, garantie un an.',
      ],
    },
    barometre: 'Nos mesures ont un étalon : chaque taille, chaque durée et chaque température provient d’une source publique citée plus bas. Vous pouvez prolonger avec [l’origine et le traitement des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) ou [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Votre échantillon ne ressemble à aucun des nôtres ? La page [reconnaître un nuisible en photo](/identifier-nuisible) élargit la comparaison à d’autres insectes de la maison.',
    methodes: {
      titre: 'Vapeur, froid, aspiration, insecticide : à chaque matière son traitement anti-mites',
      intro: 'On ne repasse pas la soie comme la toile. Avant de choisir, nous lisons l’étiquette du textile et nous touchons le support ; l’outil vient ensuite.',
      items: [
        { t: 'L’aspiration, le bâti de l’ouvrage', x: 'Elle prépare et elle assemble tout le reste. L’embout longe les coutures d’un fauteuil, les plis d’un tapis, le fond des rails, le haut des caissons. Ce qui est aspiré sort immédiatement de la maison.' },
        { t: 'La vapeur sèche, notre fer', x: 'Elle chauffe vite et mouille peu. Tapis, sièges, plinthes et tablettes la supportent en général, une étoffe fragile non. Un essai dans un coin caché précède toujours le passage sur l’ensemble.' },
        { t: 'Le froid, pour les tissus fins', x: 'Une laine légère, une soie ou une fourrure y gagnent : pas de chaleur, pas de frottement. Il faut un sac bien clos et deux semaines de patience, après quoi la pièce rejoint une armoire déjà traitée.' },
        { t: 'L’insecticide, au point de croix', x: 'Un geste précis et limité : la fente, le dos du meuble, le bas de la plinthe. Seul un technicien certifié l’applique, et seulement quand aspiration et vapeur ne peuvent pas atteindre les larves.' },
        { t: 'Les phéromones, pour l’essayage', x: 'Un carton collant et une odeur qui trompe les mâles. La courbe des captures nous dit si le traitement tombe bien ou s’il fait encore un pli quelque part.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos mites à une société de désinsectisation qui travaille sur mesure',
      items: [
        { t: 'On mesure avant de couper', x: 'L’intervention est décidée après examen des pièces, des matières et de l’ancienneté du problème.' },
        { t: 'Le prix est épinglé d’avance', x: 'Vous l’avez par écrit ou au téléphone avant le rendez-vous, et il reste identique un dimanche.' },
        { t: 'La maison entière est regardée', x: 'Pavillon ou appartement, les annexes accessibles sont comprises dans l’inspection.' },
        { t: 'Les étoffes sont respectées', x: 'Aucun produit sur la garde-robe : nettoyage, vapeur ou froid, selon la composition.' },
        { t: 'Le voisinage n’en sait rien', x: 'Un véhicule sans marque peut être demandé au moment de fixer la visite.' },
        { t: 'L’ouvrage est signé', x: 'Attestation nominative et garantie d’un an, utiles face à un bailleur, un syndic ou un contrôle.' },
      ],
    },
    attente: {
      titre: 'Mites à Sartrouville, en attendant le technicien : ce qui aide, ce qui complique',
      faire: [
        'Étaler les lainages **un par un** sur un drap clair pour voir tomber larves et crottes.',
        'Mettre les pièces trouées dans un **sac étanche**, avec une étiquette.',
        'Lire les **étiquettes d’entretien** pour nous dire ce qui supporte la chaleur.',
        'Sortir du logement les **denrées filées**, dans un sac noué.',
        'Dresser la liste des **poches oubliées** : garage, malle, chambre d’amis, abri.',
      ],
      eviter: [
        '**Recoudre** ou repriser un lainage qui n’a pas encore été débarrassé de ses larves.',
        '**Brosser** un tapis atteint dans une pièce qui ne l’est pas.',
        'Pulvériser quoi que ce soit sur un **vêtement** ou un **matelas**.',
        'Ranger tout le linge propre dans l’armoire **avant** le traitement.',
        'Faire confiance au **parfum** d’un sachet ou d’un bois odorant.',
      ],
      note: 'Fils de soie ou mues velues ? La nuance change tout, et nous l’expliquons dans l’article consacré à [l’anthrène des tapis et des lainages](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Sartrouville, le devis se construit comme un vêtement : nombre de pièces, matières à protéger, accès aux dessous et aux annexes. Vos photos suffisent à donner un premier ordre de grandeur, avant tout déplacement.',
    garantie: {
      titre: 'Une couture lâche ? Ce que prévoit la garantie contre le retour des mites',
      paras: [
        'Nous distinguons le fil qui dépasse et la couture qui lâche. Un papillon seul, peu après le traitement, est un fil : il vient d’un cocon ancien et n’annonce rien. Des larves dans un sac propre, un nouveau tapis rongé, des captures qui remontent, voilà une couture à reprendre.',
        'La garantie court pendant **un an**. Nous revenons si besoin, avec le patron de la première visite, pour voir ce qui nous a échappé ou ce qui est arrivé depuis. Elle repose sur deux habitudes de votre côté : des denrées en boîtes closes, des lainages lavés avant d’être rangés.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Sartrouville : commerces, ateliers, entrepôts',
      intro: 'Des commerces de l’avenue Maurice-Berteaux aux zones d’activité du Prunay, des Perriers et des Trembleaux, les locaux n’ont ni la même taille ni les mêmes matières. Tout se fait sur devis ; notre page [professionnels](/professionnels) en décrit le cadre.',
      items: [
        { t: 'Pressings, retoucheries, merceries', x: 'Le lainage d’un client peut contaminer le portant entier. Nous inspectons la réception, isolons avec vous les pièces suspectes et traitons l’atelier hors ouverture.' },
        { t: 'Boulangeries et restaurants', x: 'Farine, graines, chocolat : la réserve sèche est passée en revue lot par lot. Le règlement (CE) n° 852/2004 demande de maîtriser les nuisibles, et notre attestation en garde la trace.' },
        { t: 'Entrepôts et réserves', x: 'Palettes de denrées ou de textiles : nous cherchons le premier lot atteint, traitons les rayonnages et installons des pièges de surveillance aux points de passage.' },
        { t: 'Écoles, théâtres, associations', x: 'Costumes, tapis de jeu, rideaux de feutre et placards à goûters demandent deux recherches en une, programmées quand les salles sont vides.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement bien coupé : prévenir les mites à Sartrouville',
      items: [
        { t: 'Faire le tour des poches', x: 'Au changement de saison, ouvrez garage, malles et chambre d’amis. Une poche visitée n’a pas le temps de devenir un nid.' },
        { t: 'Ne ranger que du propre', x: 'Un lavage avant l’armoire, un séchage complet, une housse fermée : les larves perdent l’odeur de peau qui les attirait.' },
        { t: 'Transvaser les denrées', x: 'Le carton et le film mince ne sont pas des barrières. Le verre et la boîte à joint en sont une.' },
        { t: 'Examiner ce qui arrive', x: 'Tapis de brocante, coupon, sac de grain : un regard dans les plis à la porte coûte moins qu’un traitement.' },
        { t: 'Retirer les vieux nids', x: 'Hors période de nidification, un nid vide sous une rive de toit s’enlève, car ses plumes font un repas tout prêt.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Sartrouville (78500) : une retouche qui ne peut pas attendre',
      paras: [
        'Un tailleur de costumes, une vente de tissus le week-end, un bébé dont la couverture de laine est attaquée, un goûter à annuler : certaines infestations se traitent en **urgence**. Nous décrochons tous les jours, le soir aussi, et le tarif ne bouge pas.',
        'Au **07 68 07 72 19**, ou par WhatsApp avec une image, un **exterminateur de mites** vous fait prendre deux ou trois mesures par téléphone. Vous savez alors quoi mettre sous sac, quel traitement est envisagé et quand nous pouvons passer.',
      ],
    },
    mairieNote: 'À Sartrouville, l’hôtel de ville occupe le château de la Vaudoire, mais il ne traite pas les mites d’un logement privé. Le service d’hygiène de la **mairie** peut être alerté en cas d’habitat insalubre ; pour le reste, voyez votre **propriétaire** ou votre **syndic**.',
  },
}

export default fiche
