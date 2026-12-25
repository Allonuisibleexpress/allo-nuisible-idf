// Mites à Pantin (25/12/2026). Angle : la matière (farine, graine, laine, plume), dans la ville des Grands Moulins et des maisons de brique.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/pantin.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93055', 'Pantin')
const WIKI_VILLE = wiki('Pantin', 'quartiers, grands ensembles, habitat et logement, canal de l’Ourcq')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Farine complète, amandes, cacao d’un côté. Laine, soie, plume, feutre de l’autre. Dans la ville des Grands Moulins, une mite se combat en regardant d’abord ce qu’elle mange. Montrez-nous l’insecte ou le dégât : nous identifions la matière en cause, nous retirons la source, puis le traitement s’adapte à la pièce.',
  societe: {
    titre: 'Société de désinsectisation à Pantin (93500) : dites-nous ce qui est mangé, nous trouverons la mite',
    paras: [
      'Oubliez un instant le papillon. La bonne question est : **qu’est-ce qui disparaît ?** Si c’est de la farine, des noix ou des croquettes, vous hébergez la **mite alimentaire**. Si c’est un pull, un tapis ou un coussin de plumes, il s’agit de la **mite des vêtements**, ou de l’anthrène. Les adultes des deux espèces ne grignotent rien de tout cela, seules les larves ont faim. Notre **société de désinsectisation** suit donc la nourriture, et le choix du traitement en découle.',
      'À Pantin, **61 929 habitants** se partagent **5 km²** (Insee), et Wikipédia compte **94,4 % d’appartements** pour **3,9 % de maisons** en 2019. Les silhouettes à toits pointus des **Grands Moulins**, au bord du **canal de l’Ourcq**, rappellent que la farine a eu ici ses usines. Le bâtiment a changé de vie. Dans les cuisines, en revanche, un kilo de farine ouvert reste le mets préféré d’une larve patiente.',
      'Nous venons de **Saint-Maurice** par le périphérique, sept jours sur sept. Le technicien, certifié **Certibiocide**, sait reconnaître les faux coupables. De minuscules insectes sans ailes qui défilent vers le sucre, par exemple, ne sont pas des larves de mites : voyez alors [fourmis à Pantin](/fourmis/pantin), le traitement n’a rien de commun.',
    ],
  },
  chiffres: [
    { valeur: '94,4 %', texte: 'des logements pantinois étaient des appartements en 2019 : la réserve de cuisine tient dans deux ou trois placards, tous à contrôler.', source: WIKI_VILLE },
    { valeur: '12 375', texte: 'habitants au km² sur une commune de 5 km² : entre deux logements, une cloison sépare parfois deux réserves de nourriture.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'la longueur d’une larve de mite alimentaire prête à quitter la farine, d’un blanc sale tirant parfois sur le rose.', source: WIKI_PLODIA },
    { valeur: '28 °C', texte: 'la température à laquelle les larves de la mite des vêtements se portent le mieux : un lainage près d’un radiateur les gâte.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Pantin : une matière à surveiller dans chaque quartier',
    intro: 'Pour rendre la recherche concrète, nous associons ici chaque secteur à une matière. Ce n’est pas une statistique, seulement une manière de vous montrer comment raisonne un technicien quand il découvre un logement.',
    zones: [
      {
        nom: 'Les Grands Moulins et le canal : la farine',
        texte: 'Derrière les tours des **Grands Moulins**, les quais du **canal de l’Ourcq** se bordent de résidences récentes. Le nom du lieu invite à parler farine. L’université du Kentucky note la préférence de la mite alimentaire pour les **moutures grossières** : si vous faites votre pain, un sac de farine complète mérite un bac étanche plutôt qu’un pli et une pince. Au contrôle, nous versons un échantillon sur une feuille : un grumeau qui se tient, un fil qui s’étire, et le diagnostic est posé.',
        photo: photoVille('pantin', 'grands-moulins-facade.jpg', 'Les Grands Moulins de Pantin, leurs tours à toits pointus et une verrière moderne', 'Les **Grands Moulins de Pantin** : dans votre cuisine, une farine complète mal refermée attire la mite alimentaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grands_Moulins_Pantin_2.jpg'),
      },
      {
        nom: 'Le quartier de l’Église et le Haut-Pantin : la laine',
        texte: 'Autour de **Saint-Germain**, l’ancien côtoie les grands ensembles ; plus haut se trouvent les cités des **Pommiers** et des **Auteurs**. Prenons la laine : manteau, plaid, tapis, bonnet. Elle attire les larves quand elle est **rangée, tachée et tranquille**. Nous ne sortons pas tout au hasard, nous commençons par les pièces que vous ne portez plus. Le revers du col et la doublure parlent avant le reste. Si le premier lainage est sain et le second troué, le foyer se trouve entre les deux.',
        photo: photoVille('pantin', 'saint-germain.jpg', 'L’église Saint-Germain de Pantin, son toit de tuiles et son clocher d’ardoise', 'L’**église Saint-Germain** : dans les logements du quartier, un manteau de laine oublié se contrôle au col et à la doublure.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Germain_-_Pantin_(FR93)_-_2023-08-04_-_7.jpg'),
      },
      {
        nom: 'Les Quatre-Chemins : le grain et l’épice',
        texte: 'Aux **Quatre-Chemins**, à la limite d’Aubervilliers, la **ligne 7** dessert un quartier d’immeubles et de commerces. Si vous cuisinez avec du riz, des lentilles, du piment ou du cumin en grande quantité, retenez qu’un sac de toile **respire** et laisse donc passer un insecte. Mieux vaut plusieurs récipients moyens qu’une seule réserve ouverte chaque jour. Pour un commerce, nous examinons le dessous des palettes et les coutures des sacs, deux points où la soie se remarque en premier.',
        photo: photoVille('pantin', 'sainte-marthe.jpg', 'L’église Sainte-Marthe des Quatre-Chemins à Pantin, son portail et son clocher', '**Sainte-Marthe des Quatre-Chemins** : riz, lentilles et épices se gardent mieux en récipients fermés qu’en sac de toile.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sainte_Marthe_Quatre_Chemins_-_Pantin_(FR93)_-_2021-04-25_-_1.jpg'),
      },
      {
        nom: 'Les maisons de brique : la plume',
        texte: 'Il reste à Pantin des rues de petites maisons, comme les façades de **brique rouge et jaune** de la rue Théophile-Leducq. Qui dit toit dit parfois **nid**. Un nid déserté contient des plumes et des débris dont se nourrissent les larves de la mite des vêtements, avant de descendre vers les armoires de l’étage. L’édredon et l’oreiller garnis de plumes complètent le menu. Nous demandons à voir les combles, le dessus des volets et le coffre à couvertures, dans cet ordre.',
        photo: photoVille('pantin', 'maisons-rue-leducq.jpg', 'Façades de maisons en brique rouge et jaune, rue Théophile-Leducq à Pantin', 'La **rue Théophile-Leducq** : sous le toit d’une maison, les plumes d’un ancien nid peuvent nourrir des larves de mites.', 'Artvill', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_4,_6,_8,_10_Rue_Th%C3%A9ophile_Leducq,_Pantin_juin_2020_1.jpg'),
      },
      {
        nom: 'Courtillières et tours : les croquettes',
        texte: 'Aux **Courtillières**, à **Bleu-Diderot** ou dans les tours de la rue du **Pont-de-Pierre**, l’appartement n’a pas de garage où poser un sac de dix kilos. S’il y a un chien ou un chat chez vous, la réserve finit peut-être sur le balcon fermé ou au pied du lave-linge. Or les **croquettes** plaisent à la mite alimentaire. Le sac se vide lentement, les larves ont le temps. Nous vérifions le fond de l’emballage, la gamelle automatique, puis la plinthe située derrière.',
        photo: photoVille('pantin', 'rue-du-pont-de-pierre.jpg', 'Des tours d’habitation aux façades ocre de la rue du Pont-de-Pierre à Pantin', 'Les tours de la **rue du Pont-de-Pierre** : en appartement, le sac de croquettes est un foyer de mites que l’on oublie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Immeubles_Rue_Pont_Pierre_-_Pantin_(FR93)_-_2023-03-28_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mangeuse de farine ou mangeuse de laine ? Le test en photos à Pantin',
    intro: 'La nourriture trahit l’espèce mieux que la couleur du papillon. Regardez l’image, puis cherchez autour de l’insecte ce qu’il a pu manger quand il était larve. Une photo sur WhatsApp suffit pour que nous confirmions.',
    items: [
      {
        nom: 'La pyrale, née dans le garde-manger',
        texte: 'Ailes à deux zones, **gris perle puis cuivre** : cette mite a grandi dans un aliment sec. La femelle peut laisser **jusqu’à 300 œufs** à proximité d’une nouvelle réserve. Une farine, un muesli, du lait en poudre, une tablette de chocolat conviennent aussi bien. L’attraper soulage, sans rien changer à ce qui se passe dans le paquet.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : la mite de la farine, des noix et du chocolat.' },
      },
      {
        nom: 'La pyrale en fin de vie, un indice à garder',
        texte: 'On la ramasse derrière un pot ou dans la rainure d’une porte coulissante. Avant de la jeter, notez **l’étagère**. Inspectez ce qui se trouvait au même niveau, puis au-dessus, car les larves repues montent. Une **chenille rosée** sur le mur ou des boulettes de semoule tenues par un fil compléteront le tableau et désigneront la denrée.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** : son emplacement aide à retrouver la denrée où elle s’est développée.' },
      },
      {
        nom: 'La teigne dorée, née dans la fibre',
        texte: 'Plus petite, **couleur paille**, sans dessin sur l’aile, la mite des vêtements a passé sa jeunesse dans un poil, une plume ou un cuir. Adulte, elle **ne se nourrit pas** et garde ses distances avec la lampe. Vous la verrez trottiner sur un lainage plutôt que voltiger dans la cuisine. Repérez la matière animale la plus proche.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : la laine, la soie et la plume ont nourri sa larve.' },
      },
      {
        nom: 'La laine après le repas des larves',
        texte: 'Fil coupé net, surface pelée, **petits grains** qui prennent la teinte du tricot : c’est un menu terminé, ou en cours. Écartez délicatement la couture, un **fourreau de soie** peut encore contenir une larve. Si l’étoffe mêle laine et fibre synthétique, seule la première disparaît, et le tissu semble râpé plutôt que troué.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine entamée** : les larves ont mangé la fibre et laissé leurs déjections.' },
      },
    ],
  },
  local: {
    titre: 'Le menu des mites à Pantin : ce qu’elles mangent, ce qu’elles laissent',
    paras: [
      '**Ce qu’elles aiment dans la cuisine.** La farine peu raffinée arrive en tête, suivie des fruits secs, du chocolat, des légumineuses, du lait en poudre, de la nourriture pour animaux. Wikipédia ajoute le café, le thé, les pâtes et les épices. La liste surprend : on trie les céréales et l’on oublie la tisane. Notre règle est simple, **tout ce qui est sec et ouvert** passe à la lumière.',
      '**Ce qu’elles aiment dans l’armoire.** Laine, soie, fourrure, plume, feutre et cuir. Une tache de sueur relève le plat. Un gilet que l’on met deux fois par semaine ne risque guère, alors qu’un châle gardé en souvenir se fait dévorer. Les tapis comptent aussi, par leurs lisières et leur envers, là où l’aspirateur ne va pas.',
      '**Ce qu’elles laissent.** Les conserves, le bocal à joint, le coton propre, le nylon. Cette liste a son utilité : elle évite de vider l’appartement entier. À Pantin, où presque tous les logements sont des appartements, conserver ce qui est sain et ne sortir que l’atteint rend la préparation du **traitement** supportable, même dans un deux-pièces.',
      '**Ce qu’elles font après le repas.** La larve de cuisine s’éloigne de la nourriture et grimpe vers un angle. Celle de la penderie peut rester des mois dans son étui de soie. Voilà pourquoi jeter l’aliment ou laver le pull ne termine pas toujours l’affaire. Un traitement complet s’occupe aussi du **bâti** : trous de tablette, moulures, plinthes, dessous de commode. C’est la part du travail qu’un particulier voit le moins.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Pantin (93500) : retirer le menu, puis soigner la pièce',
    etapes: [
      { t: 'Nommer la matière', x: 'Vous photographiez ce qui est abîmé et, si possible, l’insecte. Nous vous répondons avec l’espèce la plus probable et un prix : **120 € TTC au départ** pour une cuisine ou une penderie, devis pour plusieurs pièces ou une activité ([combien coûte un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Suivre la nourriture', x: 'À votre domicile, le technicien inspecte toutes les matières qui conviennent à cette espèce, même loin du premier indice : croquettes à la buanderie, guirlande d’épis au salon, plumes sous le toit, feutre dans l’entrée.' },
      { t: 'Vider, nettoyer, traiter', x: 'La source quitte les lieux ou part au froid. Les étagères et les tapis sont aspirés, puis passés à la **vapeur sèche** si leur matière le permet. Un **insecticide** peut être appliqué dans les fentes où des larves se sont réfugiées, jamais sur ce qui se mange ou se porte.' },
      { t: 'Confirmer que la table est vide', x: 'Un **piège à phéromones** propre à l’espèce reste sur place. Des captures qui cessent signifient que plus rien ne se développe. La **garantie 1 an** couvre la suite, avec un nouveau passage si besoin, et l’attestation est disponible.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Pantin (93500) : cinq aliments, cinq textiles, cinq scénarios',
    cas: [
      { t: 'La farine de la machine à pain', x: 'Imaginons un foyer du bord du canal qui fait son pain. Le sac de cinq kilos est posé au sol, à peine plié. Des larves grimpent derrière le réfrigérateur. Nous évacuons le sac, contrôlons les graines et la levure rangées à côté, puis le traitement porte sur la niche de l’appareil.' },
      { t: 'La boîte de chocolats de l’an dernier', x: 'Situation type d’un salon sans aucune denrée visible. Une boîte offerte pendant les fêtes a glissé derrière des livres. Les papillons sortent de la bibliothèque et l’on soupçonne le papier. Une fois la boîte retirée, l’aspiration des tablettes et des angles suffit à fermer le dossier, avec un piège de contrôle.' },
      { t: 'Le tapis sous le piano', x: 'Dans ce scénario, un tapis de laine n’a pas bougé depuis l’emménagement. Le dessus est superbe, l’envers est mangé sur trente centimètres. Le meuble est déplacé avec vous, les deux faces sont traitées selon la teinture, le parquet et la plinthe reçoivent un traitement à part. L’étendue des dégâts décide s’il faut le conserver.' },
      { t: 'L’édredon de la maison de brique', x: 'Un édredon de plumes gardé dans un coffre perd du duvet et des papillons blonds s’en échappent. Nous l’enfermons, inspectons le coffre et les combles, et vous orientons vers le nettoyage ou le remplacement. La literie ne reçoit pas d’insecticide, le bois du coffre et les fentes du sol peuvent être traités.' },
      { t: 'Le rayon vrac d’un commerce', x: 'Un silo de noix a quelques fils sous le couvercle. L’urgence consiste à arrêter la vente de ce lot, à isoler ses voisins et à vider les goulottes. Nous traitons le meuble hors ouverture, posons des pièges et reprenons avec l’équipe la façon de nettoyer un bac avant de le remplir.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Pantin : votre farine, votre laine, ou l’immeuble ?',
    paras: [
      'La matière mangée aide aussi à savoir qui paie. **Votre farine, vos pulls, votre tapis** : la source vous appartient, le traitement aussi. Le propriétaire n’est pas responsable d’un paquet acheté par son locataire. C’est vrai pour un appartement comme pour une maison.',
      '**Un placard livré avec ses larves**, une moquette de laine déjà rongée à l’entrée dans les lieux : l’article 6 de la **loi du 6 juillet 1989** s’applique, le bailleur devant fournir un logement sans infestation. L’absence de nuisibles fait partie des critères de décence listés par service-public.fr. Une réclamation écrite, appuyée d’images prises le premier jour, pèse plus qu’un appel.',
      '**Un nid sous la toiture commune, un tapis d’escalier** : la matière est celle de l’immeuble. Le **syndic** ou l’organisme bailleur organise la désinsectisation, et la dépense pour ces parties communes peut se retrouver dans les charges récupérables. Notre guide sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend les démarches.',
    ],
  },
  faq: [
    { q: 'Je fais mon pain à Pantin : quelle farine attire le plus les mites ?', a: 'Les moutures grossières, donc plutôt les farines complètes, d’après l’université du Kentucky. Une farine blanche n’est pas épargnée. Achetez ce que vous utiliserez en quelques semaines, versez-la dans un bac à joint et lavez le bac avant de le remplir de nouveau.' },
    { q: 'Les Grands Moulins peuvent-ils être à l’origine de mites dans le quartier ?', a: 'Rien ne permet de le penser : le site a été reconverti et n’est plus un moulin en activité. Les mites de votre cuisine sont venues avec un aliment sec ou depuis un logement proche. Cherchez dans vos placards avant de regarder par la fenêtre.' },
    { q: 'Mon appartement donne sur le canal de l’Ourcq : ces papillons viennent-ils de l’eau ?', a: 'Non. Les deux mites domestiques vivent dans des matières sèches, pas sur les berges. Un papillon entré par la fenêtre un soir d’été peut appartenir à une autre espèce, sans conséquence pour vos placards. Une photo de l’aile posée permet de vérifier.' },
    { q: 'J’ai une maison de brique avec un nid sous les tuiles : dois-je l’enlever ?', a: 'Pas s’il est occupé. Attendez que les oiseaux soient partis, puis faites retirer le nid et nettoyer l’endroit. Les plumes et débris laissés sur place peuvent nourrir des larves de mites. Nous en profitons pour contrôler les pièces situées juste en dessous.' },
    { q: 'Aux Courtillières, je garde les croquettes sur le balcon fermé : est-ce une bonne idée ?', a: 'L’emplacement importe moins que l’emballage. Une larve peut vivre dans le fond d’un sac, balcon ou pas, et l’été il y fait chaud. Transvasez dans un seau à couvercle étanche. Si vous voyez déjà des fils, jetez le sac et contrôlez la pièce voisine.' },
    { q: 'Je suis restaurateur aux Quatre-Chemins : que vérifiez-vous dans ma réserve ?', a: 'Coutures des sacs, dessous de palettes, bacs entamés, angles hauts, joints des étagères. Nous vous signalons ce qui doit être isolé, puis nous traitons les fentes sans produit près des denrées. L’attestation est remise à la fin et le rendez-vous se cale hors service.' },
    { q: 'Je loue un meublé près de la mairie : la moquette est mangée, qui remplace ?', a: 'Tout dépend de ce que dit l’état des lieux. Si le dégât y figure ou se révèle dès l’arrivée, adressez-vous au propriétaire. S’il est apparu longtemps après, la discussion porte sur l’entretien. Notre attestation décrit l’insecte et l’étendue, sans trancher à votre place.' },
    { q: 'Quel est le tarif d’un exterminateur de mites à Pantin ?', a: 'Le traitement d’une pièce commence à **120 € TTC**. Nous établissons un devis pour un logement complet, une maison avec combles ou un local professionnel. Le samedi, le dimanche et le soir sont au même tarif ([page tarifs mites](/tarifs/mites)).' },
    { q: 'Le café et le thé peuvent-ils être infestés ?', a: 'Oui, tous deux font partie des denrées citées pour la mite alimentaire, comme le cacao et les épices. Un paquet de café bien scellé court peu de risques. Vérifiez plutôt les sachets de thé en vrac et les tisanes ouvertes depuis un an au fond du tiroir.' },
    { q: 'Puis-je tamiser ma farine et la garder ?', a: 'Non, si vous y avez vu une larve ou de la soie. Le tamis retient une chenille, pas les œufs ni les souillures fines. Jetez le paquet dans un sac fermé. Pour un lot voisin d’apparence saine, isolez-le dans un bocal et observez-le quelques semaines.' },
    { q: 'Un pull en laine mélangée est-il menacé ?', a: 'Oui, dans la mesure de sa part de laine. Les larves mangent la fibre animale et laissent la fibre synthétique, ce qui donne un tricot clairsemé. Le lavage indiqué sur l’étiquette avant le rangement reste la meilleure protection. Un vêtement tout en acrylique ne les nourrit pas.' },
    { q: 'Le cuir et les chaussures risquent-ils quelque chose ?', a: 'Le cuir figure parmi les matières que consomment ces larves, avec la fourrure et le feutre. Pensez aux chaussons doublés de laine et aux gants. Une boîte en carton n’arrête pas un insecte. Aspirez le bas du placard à chaussures quand vous contrôlez la penderie.' },
    { q: 'Pourquoi ma larve est-elle rose ?', a: 'La teinte d’une larve de mite alimentaire varie du blanc sale au rosé. Elle mesure un peu plus d’un centimètre quand elle a fini de manger. Rose, verte ou crème, le conseil reste identique : trouvez l’aliment, sans vous contenter d’écraser celle qui traverse le mur.' },
    { q: 'Combien de jours au congélateur pour un sachet de noix ou de graines ?', a: 'L’université du Kentucky indique **quatre jours à −18 °C** pour un petit sac. Ce geste vaut en prévention sur un achat sain en apparence. Un sachet où l’on voit des fils se jette. Pour un lainage, la durée est bien plus longue : au moins deux semaines.' },
    { q: 'Quel traitement anti-mites pour un tapis de laine ancien ?', a: 'Nous regardons d’abord la teinture, l’usure et l’envers. Aspiration des deux faces, puis vapeur sèche après essai, ou froid si la pièce peut être emballée. Un tapis de valeur peut demander l’avis d’un restaurateur. Le sol et la plinthe sont soignés séparément.' },
    { q: 'La lavande dans l’armoire protège-t-elle mes lainages ?', a: 'Ne comptez pas dessus. Même le cèdre, pourtant réputé, est rarement efficace selon l’université du Kentucky. Quant aux boules contenant du paradichlorobenzène, l’Union européenne les interdit comme biocide depuis 2008. Propreté du lainage et housse étanche valent mieux qu’un parfum.' },
    { q: 'Mes enfants ont mangé des céréales infestées : que faire ?', a: 'Pas de panique : aucune maladie connue n’est associée à cet insecte, qui ne pique pas non plus. Jetez le paquet, contrôlez les autres. Appelez un médecin ou un pharmacien si un symptôme apparaît ou si l’enfant est allergique. Gardez l’emballage pour vous souvenir du lot.' },
    { q: 'Pouvez-vous traiter sans insecticide ?', a: 'Oui, lorsque le foyer est limité : tri, aspiration, vapeur sèche et froid font alors l’essentiel. Si des larves occupent les fentes de plusieurs pièces, un produit ciblé peut devenir nécessaire. Le technicien vous présente les deux options avant de commencer.' },
    { q: 'Venez-vous aux Lilas, au Pré-Saint-Gervais ou à Bobigny ?', a: 'Oui. Ces communes touchent Pantin et ont leur page : [mites aux Lilas](/mites/les-lilas), [mites au Pré-Saint-Gervais](/mites/le-pre-saint-gervais), [mites à Bobigny](/mites/bobigny), [mites à Aubervilliers](/mites/aubervilliers), [mites à Romainville](/mites/romainville) et [mites à Paris 19e](/mites/paris-19).' },
    { q: 'Que dois-je sortir des placards avant votre arrivée ?', a: 'Rien d’obligatoire. Si vous le souhaitez, posez les aliments secs sur la table sans les ouvrir et laissez la penderie telle quelle. Le technicien préfère voir l’état réel. Pour réserver, le **07 68 07 72 19** et WhatsApp fonctionnent chaque jour, devis gratuit.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Pantin (93500) : la recette en sept lignes',
      points: [
        '**Identifier la matière** mangée : sèche et comestible, ou fibre animale.',
        '**Retirer la source** : paquet, tapis, plumes, croquettes, décoration en épis.',
        '**Aspirer** les fentes où les larves se cachent après leur repas.',
        '**Traiter** par vapeur sèche, froid ou insecticide ciblé, selon le support.',
        '**Protéger** ensuite : bocaux à joint, lainages lavés, housses fermées.',
        '**Prix** : dès 120 € TTC la pièce, devis gratuit sur photo ([tarifs](/tarifs/mites)).',
        '**Horaires** : 7j/7, même tarif le soir et le week-end, garantie 1 an.',
      ],
    },
    barometre: 'Régime alimentaire, température, durée de congélation : ces données viennent de publications universitaires, d’English Heritage et d’encyclopédies ouvertes, citées en bas de page. Le blog raconte aussi [d’où viennent les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) et [comment vivent celles de la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Un petit coléoptère brun dans la farine n’est pas une mite, et il ne se traite pas de la même façon. L’outil [identifier un nuisible](/identifier-nuisible) aide à faire la part des choses.',
    methodes: {
      titre: 'Farine, bois, laine, plume : quelle méthode d’élimination des mites pour quelle matière ?',
      intro: 'On ne soigne pas un placard comme un cachemire. Chaque matière tolère certains procédés et en refuse d’autres, voici comment nous répartissons les rôles.',
      items: [
        { t: 'Pour les denrées : le tri', x: 'Aucun procédé ne rend consommable un aliment infesté. Nous séparons l’atteint du sain avec vous, et ce qui part quitte le logement dans un sac noué.' },
        { t: 'Pour les étagères : aspiration et vapeur sèche', x: 'Trous, rainures, charnières : l’aspiration retire les cocons, la chaleur traite ce qui reste collé. Le meuble sèche vite et peut être rangé ensuite.' },
        { t: 'Pour la laine, la soie, la fourrure : le froid', x: 'Une congélation longue en sac hermétique épargne la fibre. Les pièces lavables passent plutôt par l’eau chaude ou le sèche-linge.' },
        { t: 'Pour le bâti : l’insecticide localisé', x: 'Fissures, plinthes, dos de meuble. Ce traitement intervient en complément, manié par un technicien Certibiocide, une fois la pièce débarrassée des denrées et des vêtements.' },
        { t: 'Pour le suivi : les phéromones', x: 'Le leurre choisi correspond à l’espèce identifiée. Un piège pour pyrale ne dit rien de la mite des vêtements, et l’inverse est vrai aussi.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Pantin : six engagements face aux mites',
      items: [
        { t: 'Regarder avant de vaporiser', x: 'Pas de traitement à l’aveugle : la matière mangée est identifiée et la source montrée.' },
        { t: 'Sauver ce qui peut l’être', x: 'Tapis, manteau, édredon : nous donnons un avis honnête sur ce qui mérite un soin et sur ce qui est perdu.' },
        { t: 'Tenir le prix annoncé', x: 'Dès 120 € TTC, fixé sur photo ou par téléphone, sans supplément de soirée ni de dimanche.' },
        { t: 'Ne rien appliquer sur vos affaires', x: 'Ni denrées, ni vêtements, ni literie. Le produit, s’il en faut, reste dans les fentes.' },
        { t: 'Venir sans se faire remarquer', x: 'Il suffit de demander un véhicule banalisé au moment du rendez-vous.' },
        { t: 'Laisser une trace écrite', x: 'Attestation, conseils de rangement et un an de garantie, à montrer si besoin au bailleur ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Mites à Pantin : ce que vous pouvez faire dans la cuisine et l’armoire avant notre visite',
      faire: [
        'Verser un peu de chaque **farine** sur une feuille blanche.',
        'Vérifier les oubliés : **tisanes**, chocolat, fleurs séchées, graines.',
        'Glisser le lainage troué dans un **sac hermétique**.',
        'Repérer sur quelle **étagère** les papillons se posent.',
        'Garder un **spécimen** dans un petit sachet pour l’identification.',
      ],
      eviter: [
        'Mélanger une farine suspecte à une **farine neuve**.',
        'Donner les graines infestées aux **oiseaux** du balcon.',
        'Passer un tapis fragile au **nettoyeur vapeur** sans avis.',
        'Traiter soi-même un **oreiller** ou un édredon avec un aérosol.',
        'Laver l’armoire à grande eau en laissant les **lainages** dedans.',
      ],
      note: 'Le tissu est mangé, mais sans aucun fil de soie ? Lisez l’article consacré à [l’anthrène des tapis](/blog/anthrenes-origine-traitement), dont la larve partage le même régime.',
    },
    tarifsIntro: 'À Pantin, le prix du traitement tient compte de la matière touchée. Des étagères vides se soignent plus vite qu’un grand tapis ou qu’une maison avec combles. Envoyez une photo de chaque élément touché, le montant vous sera donné avant le rendez-vous.',
    garantie: {
      titre: 'Garantie anti-mites d’un an à Pantin : que se passe-t-il s’il reste une miette ?',
      paras: [
        'Une poignée de graines tombée derrière un meuble peut nourrir quelques larves. Si des papillons réapparaissent après le traitement, regardez d’abord le piège, puis les emballages arrivés depuis. Votre message nous permet de savoir si l’on assiste à la fin d’un cycle ou à un nouveau départ.',
        'Pendant **douze mois**, nous restons votre interlocuteur. Lorsque des larves fraîches prouvent qu’une source a échappé au premier passage, nous revenons si besoin la retirer et refaire le traitement de la zone. Vos bocaux fermés et vos lainages propres restent la meilleure manière de ne pas avoir à utiliser cette garantie.',
      ],
    },
    pros: {
      titre: 'Boulangeries, ateliers de mode, bureaux de Pantin : protéger la matière première des mites',
      intro: 'Un professionnel vit de sa matière : farine, tissu, cuir. Une larve dans un lot met en cause une commande entière. Nous travaillons sur devis, avec un suivi écrit et des horaires adaptés.',
      items: [
        { t: 'Boulangers et pâtissiers', x: 'Réserve à farine, silo, tour à pâtisserie : les poussières de mouture nourrissent les larves dans les coins. Nous les cherchons et traitons les fentes hors production.' },
        { t: 'Ateliers de couture et de maroquinerie', x: 'Laine, soie, feutre et cuir se contrôlent par rouleau et par peau. Les pièces douteuses sont isolées avant d’approcher l’atelier de coupe.' },
        { t: 'Vrac et torréfaction', x: 'Noix, thés, cafés, cacao : nous inspectons bacs et goulottes et vous aidons à répondre aux exigences du règlement (CE) n° 852/2004.' },
        { t: 'Bureaux et résidences', x: 'Coin cuisine partagé, distributeur, moquette de laine : une source modeste gêne tout un étage. Nous intervenons après le départ des équipes ([offre pour les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Garder sa farine et ses lainages pour soi : cinq habitudes à prendre à Pantin',
      items: [
        { t: 'Acheter à la mesure du bocal', x: 'Si le paquet ne rentre pas dans un récipient étanche, il restera ouvert. Choisissez le format qui tient.' },
        { t: 'Finir avant de remplir', x: 'Ne versez pas un sachet neuf sur un fond ancien : videz, lavez, séchez, puis remplissez.' },
        { t: 'Congeler les graines', x: 'Quatre jours à −18 °C pour un petit sac de graines, avant de le ranger avec les autres.' },
        { t: 'Ranger la laine propre', x: 'Lavage à chaud, nettoyage à sec ou sèche-linge selon l’étiquette, puis housse étanche. Un col taché attire les larves.' },
        { t: 'Déranger ce qui dort', x: 'Tapis, coussins de plumes, chapeaux de feutre : les manipuler et les aspirer de temps en temps suffit à repérer une attaque naissante.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Pantin (93500) : fournil, collection, layette, qui menacent-elles ?',
      paras: [
        'Un stock de farine avant le week-end, une série de manteaux à livrer, un placard de bébé plein de lait en poudre : quand la matière touchée compte, dites-le dès le premier message. Nous prenons les appels d’**urgence** tous les jours, sans changer le tarif.',
        'Téléphonez au **07 68 07 72 19** ou envoyez vos images sur WhatsApp. Un **exterminateur de mites** vous indique ce qu’il faut mettre à l’écart, vous communique le prix du traitement et réserve un passage à Pantin.',
      ],
    },
    mairieNote: 'La **mairie de Pantin** ne traite pas les mites chez les particuliers. Pour un logement loué, écrivez au **propriétaire** ; pour les parties communes, au **syndic**. Un signalement au service d’hygiène se justifie si un local ou un appartement insalubre attire durablement des insectes dans l’immeuble.',
  },
}

export default fiche
