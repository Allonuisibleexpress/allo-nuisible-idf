// Mites à Moissy-Cramayel (25/12/2026). Angle : glaner. Le nom de la ville viendrait de la moisson : après le grand tri, on repasse derrière, épi par épi, pour ramasser ce que le premier passage a laissé.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/moissy-cramayel.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77296', 'Moissy-Cramayel')
const INSEE = { label: 'Insee, dossier complet, Moissy-Cramayel (77296) : logements par type, nombre de pièces, époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77296' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le grand tri est fait, les placards sont propres, et un papillon traverse encore la cuisine. À Moissy-Cramayel, dont le nom viendrait de la moisson, on connaît le geste qui manque : glaner, c’est-à-dire repasser derrière et ramasser ce qui est resté au sol. Pour les mites, ce second passage est notre métier.',
  societe: {
    titre: 'Société de désinsectisation à Moissy-Cramayel (77550) : contre les mites, le second passage compte plus que le premier',
    paras: [
      'L’étymologie de Moissy conduirait au latin « messis », la moisson. Or une moisson n’emporte jamais tout : des grains tombent entre les chaumes, et il faut se baisser pour les reprendre. Un tri de cuisine fonctionne pareil. On jette le paquet de semoule qui grouille, on lave l’étagère, on respire. Dix grammes de farine sous un rail de tiroir, trois cocons dans l’angle du plafond, une poignée de croquettes derrière le frigo : voilà ce qui relance les **mites** quelques semaines après.',
      'Notre **société de désinsectisation** se présente donc rarement devant un placard en désordre. Elle arrive après vous, là où le ménage a déjà été fait, et cherche les restes. La même logique vaut dans la penderie : le manteau troué est parti au pressing, mais l’écharpe oubliée au fond d’un sac nourrit encore des larves. Les **18 511 habitants** de la commune (Insee) ont chacun leur façon de ranger ; les oublis, eux, se ressemblent.',
      'Titulaires du **Certibiocide**, nos techniciens partent de Saint-Maurice et rejoignent Sénart par la Francilienne, 7j/7. Si ce que vous ramassez n’est ni un papillon ni une larve, d’autres pages vous attendent : des crottes noires et des sachets rongés mènent à la [dératisation à Moissy-Cramayel](/deratisation/moissy-cramayel), des boutons au réveil aux [punaises de lit à Moissy-Cramayel](/punaises-de-lit/moissy-cramayel).',
    ],
  },
  chiffres: [
    { valeur: '47,3 %', texte: 'des ménages de Moissy-Cramayel occupent leur logement depuis dix ans ou plus. En dix ans, une étagère que l’on n’a jamais démontée peut retenir bien des miettes.', source: INSEE },
    { valeur: '31,7 %', texte: 'des résidences principales ont cinq pièces ou davantage : plus il y a de pièces, plus il y a d’endroits où une réserve se fait oublier.', source: INSEE },
    { valeur: '50 jours', texte: 'représentent un cycle typique de la mite alimentaire. C’est à peu près le temps qu’il faut pour s’apercevoir qu’un tri était incomplet.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'au plus pour la larve de la mite des vêtements, blanc crème, qui échappe à un regard rapide sur une couverture claire.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Moissy-Cramayel : ce qu’un premier tri laisse derrière lui, secteur par secteur',
    intro: 'La commune a gardé un cœur ancien, entouré de quartiers nés avec la **ville nouvelle de Sénart** à partir des années 1970, puis de champs. Chaque type de maison ou d’immeuble a ses oublis favoris.',
    zones: [
      {
        nom: 'Le bourg et les jardins de la mairie',
        texte: 'Autour du vieux **puits**, le bourg conserve des maisons de village. Leur défaut, pour qui cherche des mites, tient aux ajouts successifs : un placard posé devant une niche, un lambris cloué sur un mur irrégulier, un plancher repris. Derrière chaque ajout, un vide. Un grain y tombe, une larve s’y glisse. Si vous avez vidé le buffet deux fois sans résultat, nous regardons derrière le buffet, puis sous lui, avant d’envisager un traitement des fentes.',
        photo: photoVille('moissy-cramayel', 'jardins-mairie.jpg', 'Le vieux puits de pierre dans les jardins de la mairie de Moissy-Cramayel', 'Le **puits des jardins de la mairie** : dans les maisons du bourg, des mites peuvent vivre derrière un placard ajouté après coup.', 'François GOGLINS', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moissy-Cramayel-FR-77-jardins_de_la_mairie-puits-01.jpg'),
      },
      {
        nom: 'Lugny, les Marronniers et les résidences',
        texte: 'Dans ces quartiers d’appartements, une cuisine compacte se vide vite et se nettoie bien. L’oubli peut se trouver ailleurs, sur le balcon fermé, dans la cave ou au-dessus de l’armoire de l’entrée. Un sac de riz entamé que l’on a posé là « en attendant » n’a pas participé au grand ménage. Nous demandons la liste des endroits où vous rangez quelque chose, puis nous les visitons tous, même ceux qui vous semblent hors sujet.',
      },
      {
        nom: 'Les pavillons de Sénart',
        texte: 'Près d’un logement sur deux de la commune est une maison (**45,3 %**, Insee, 2023). Un garage attenant, un cellier, des combles aménagés : le tri de la cuisine n’est alors qu’une partie du travail. Les croquettes du chien, le mélange pour les mésanges et le stock de gâteaux de l’anniversaire passé forment trois champs à glaner. Côté laine, on ajoute la couette de plumes de la chambre d’amis et le tapis de la mezzanine.',
      },
      {
        nom: 'Autour de la gare de Lieusaint-Moissy',
        texte: 'La **gare du RER D** se dresse juste de l’autre côté de la limite communale. Si vous partez tôt et rentrez tard, le tri se fait par morceaux, un tiroir un soir, un autre la semaine suivante. Entre les deux, les papillons ont le temps de changer de tiroir. Mieux vaut une séance unique, même courte, qu’une suite d’efforts. Nous venons aussi le soir et le dimanche, sans supplément, pour que cette séance soit la bonne.',
        photo: photoVille('moissy-cramayel', 'gare.jpg', 'Le bâtiment de la gare de Lieusaint-Moissy, sur le RER D', 'La **gare de Lieusaint-Moissy** : quand on trie ses placards par petits bouts, les mites passent d’un tiroir à l’autre.', 'poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Lieusaint-Moissy_aIMG_9814.JPG'),
      },
      {
        nom: 'L’obélisque et la plaine',
        texte: 'Au milieu des terres cultivées, l’**obélisque de Cramayel**, inscrit aux monuments historiques, regarde les champs. Les terres arables occupaient encore 48,3 % de la commune en 2018, d’après Wikipédia. N’accusez pas pour autant la plaine : la mite de cuisine se développe dans les denrées stockées, pas dans un champ. Ce qui compte, c’est le bouquet d’épis secs posé sur la cheminée ou le sac de graines du poulailler. L’épi rapporté à la maison, lui, peut nourrir des larves.',
        photo: photoVille('moissy-cramayel', 'obelisque.jpg', 'L’obélisque de Moissy-Cramayel dressé au milieu des champs', 'L’**obélisque dans la plaine** : le champ n’envoie pas de mites chez vous, mais un bouquet d’épis séchés peut en nourrir.', 'Parisette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ob%C3%A9lisque,_Moissy-Cramayel_(77).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre choses à ramasser après le premier tri, pour savoir quelles mites restent',
    intro: 'Prenez une lampe, un ruban adhésif clair et une feuille blanche. Ce que vous ramassez au sol, sous l’étagère ou dans l’ourlet nous en dit davantage que ce que vous avez déjà jeté.',
    items: [
      {
        nom: 'Le papillon à deux tons',
        texte: 'Posé sur le mur de la cuisine, il montre une moitié pâle, vers la tête, et une moitié cuivrée, vers la pointe. C’est la **mite alimentaire**, que les entomologistes nomment pyrale des fruits secs. S’il vole encore trois semaines après votre tri, il est né depuis : un aliment ou un cocon a donc échappé au sac-poubelle.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vivante : aperçue après un grand tri, elle indique qu’il reste quelque chose à trouver.' },
      },
      {
        nom: 'Le papillon sec, coincé dans un rail',
        texte: 'En tirant le tiroir jusqu’au bout, on trouve parfois un insecte aplati, terne, où la limite des deux couleurs se lit encore. Il ne prouve pas que le problème est actuel. Regardez ce qui l’accompagne : une farine agglomérée par des fils, une larve **rosée de 12 à 14 mm** ou une coque de soie vide racontent une histoire récente.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : le reste du tiroir dira si elle appartient au passé ou à l’infestation du moment.' },
      },
      {
        nom: 'L’éclat doré qui file sous le pull',
        texte: 'Vous soulevez une pile, quelque chose de brillant court vers l’ombre. Avec ses **7 à 10 mm** et sa teinte uniforme, la **mite des vêtements** se fait vite prendre pour une poussière. Elle ne mange plus rien à l’âge adulte. Avant de disparaître, une femelle laisse quarante à cinquante œufs dans les fibres : c’est ce semis-là que le second passage doit retrouver.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète et dorée, elle s’échappe au moment où l’on soulève la pile.' },
      },
      {
        nom: 'Le lainage rongé par plaques',
        texte: 'Un trou se remarque, une zone amincie passe inaperçue. Promenez le doigt sur les coutures et sous le revers : la laine y devient rase, un fourreau de soie y reste collé, des **grains de la couleur du tissu** tombent sur la feuille. Des peaux brunes et poilues, sans aucun fil, orientent vers une larve d’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué par des larves de mites** : on cherche les zones rases autant que les trous.' },
      },
    ],
  },
  local: {
    titre: 'Glaner après la moisson : les quatre oublis qui font revenir les mites à Moissy-Cramayel',
    paras: [
      '**Le grain tombé.** Une étagère de cuisine repose sur des taquets, et chaque taquet a son trou. Versez un paquet de farine un peu vite, le trou se remplit. La mite alimentaire n’a pas besoin d’un kilo : ses larves s’attaquent aux farines grossières, aux noix, au cacao, au thé, aux épices, aux légumes secs, même en petite quantité. L’éponge passe dessus et tasse la poudre. L’embout fin d’un aspirateur, lui, la retire. C’est la première chose que nous faisons, avant tout produit.',
      '**La gerbe mise à part.** Les fêtes, les travaux et les anniversaires laissent parfois des stocks que l’on range loin de la cuisine. Amandes, chocolats, lait en poudre pour un bébé qui marche désormais : le carton est au cellier, personne n’y pense le jour du ménage. Or une larve nourrie quitte son repas et peut monter très haut pour tisser son cocon, à l’angle du mur et du plafond. On la croise dans le couloir et on cherche au mauvais endroit.',
      '**La laine que l’on n’a pas comptée.** Demandez à quelqu’un ce qu’il a en laine, il citera ses pulls. Il oubliera le feutre sous les pieds de chaise, le bonnet du sac de sport, le coussin de plumes, le tapis roulé, l’intérieur d’un étui en cuir. L’université du Kentucky parle justement de l’écharpe ou du chapeau oublié parmi les points de départ d’une infestation. Notre technicien arrive avec cette liste en tête et vous la soumet, pièce par pièce.',
      '**Ce qui a été déplacé pendant le tri.** Un sac de vêtements suspects descendu au garage, un paquet douteux gardé « pour les oiseaux », une valise poussée sous un autre lit : le champ est propre, la grange ne l’est plus. Si vous avez déjà trié, racontez-nous d’abord ce qui est sorti de la pièce et où c’est allé. La réponse nous fait gagner plus de temps que la description du placard vide.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Moissy-Cramayel (77550) : comment nous repassons derrière vous',
    etapes: [
      { t: 'Votre récit du premier tri', x: 'Qu’avez-vous jeté, lavé, gardé ? À quelle date ? Quelques photos envoyées avec ces réponses identifient l’espèce et nous permettent d’annoncer un prix : **à partir de 120 € TTC** si une seule pièce est touchée, cuisine ou penderie. Au-delà, un devis gratuit est établi ([voir les tarifs mites](/tarifs/mites)).' },
      { t: 'Le glanage, à la lampe', x: 'Nous démontons ce qui se démonte sans outil lourd : étagères, tiroirs, plinthes de meuble. Lumière rasante, main gantée, feuille blanche. Le technicien suit la larve plus que le papillon, du paquet jusqu’au plafond, puis visite les réserves annexes et les textiles rangés ailleurs.' },
      { t: 'Le traitement de ce qui ne se ramasse pas', x: 'Une fois le visible aspiré, restent les œufs et les cocons enfoncés. La **vapeur sèche** les atteint sur les supports qui l’acceptent, le **froid** s’occupe des lainages fragiles, l’**insecticide professionnel** ne va que dans les fentes. Il ne touche ni les denrées, ni le linge, ni le lit.' },
      { t: 'La preuve par l’attente', x: 'Des **pièges à phéromones** restent en place et retiennent les mâles encore présents. Leur rôle est de nous renseigner. Vous gardez une attestation, une liste de consignes et une **garantie d’un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Moissy-Cramayel (77550) : cinq seconds passages, à titre d’exemple',
    cas: [
      { t: 'Trois ménages, toujours des papillons', x: 'Situation type d’un pavillon : la cuisine a été vidée trois fois. Les papillons sortent en réalité d’un plafonnier où des larves ont tissé leurs cocons, et d’un sachet de noix glissé dans la boîte à biscuits. Nous ôtons les deux, nous aspirons l’angle des murs, puis le traitement porte sur les trous de taquet.' },
      { t: 'La penderie propre et le sac de sport', x: 'Imaginons une penderie refaite à neuf, housses comprises, et un pull qui se troue à nouveau. Dans le bas du placard dort un sac avec un bonnet et des chaussettes de laine portés une fois. La transpiration attire les larves. Le sac se vide, son contenu se lave à chaud si l’étiquette le permet, le fond du placard reçoit le traitement.' },
      { t: 'Le poulailler et la buanderie', x: 'Cas de figure possible en lisière de plaine : le grain des poules est stocké à côté du sèche-linge, au chaud. La cuisine n’a rien, le couloir voit passer des papillons. Nous faisons sortir le sac, nous vérifions le bidon neuf et le traitement se limite aux plinthes de la buanderie.' },
      { t: 'Le salon aux chaises feutrées', x: 'Supposons un parquet jonché de petits fils et aucun vêtement abîmé. Les larves vivent dans les patins de feutre et sous la frange du tapis. Les patins se jettent et se remplacent, le tapis s’aspire sur ses deux faces, puis reçoit la vapeur si le tissage la tolère.' },
      { t: 'La réserve d’une association', x: 'Une salle garde des paquets de gâteaux, du café et des costumes d’un spectacle à l’autre. Les deux mites peuvent y cohabiter. Dans une telle situation, nous séparons d’abord les denrées des tissus, nous examinons chaque caisse, puis nous établissons un devis pour le traitement du local entier.' },
    ],
  },
  quiPaie: {
    titre: 'Le premier tri n’a pas suffi : qui prend en charge les mites à Moissy-Cramayel ?',
    paras: [
      '**Vous habitez la maison ou l’appartement depuis longtemps.** L’origine probable est un achat ou un textile qui vous appartient ; le traitement est alors à votre charge, que vous soyez propriétaire ou locataire. Un bailleur n’a pas à répondre du contenu d’un placard à provisions.',
      '**Vous venez d’arriver.** Le propriétaire doit remettre un logement sans infestation d’espèces nuisibles et parasites, en vertu de l’article 6 de la **loi du 6 juillet 1989**. Un logement décent ne présente pas non plus d’animaux nuisibles, rappelle Service-public.fr. Des cocons sous une étagère le jour de la remise des clés méritent une photo et un courrier, avant tout nettoyage.',
      '**La source est dans les communs.** Local à vélos encombré de tapis, comble accessible où des oiseaux ont niché : c’est au bailleur ou au syndic d’agir. En location, une partie de cette dépense peut ensuite figurer dans les charges, puisque la désinsectisation des parties communes en fait partie. Pour d’autres exemples, lisez [qui paie contre les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai déjà tout trié dans ma cuisine de Moissy : faut-il recommencer avant votre venue ?', a: 'Non, notre traitement ne l’exige pas. Notez plutôt ce que vous avez jeté et ce que vous avez conservé. Nous repartirons de cette liste pour chercher ce qui n’y figure pas, et un placard à moitié vide se contrôle très bien.' },
    { q: 'Combien coûte le traitement d’une cuisine ou d’une penderie à Moissy-Cramayel ?', a: 'À partir de **120 € TTC** pour une pièce. Quand le garage, le cellier et la cuisine sont touchés ensemble, nous préparons un devis gratuit, sur photos ou après un échange téléphonique.' },
    { q: 'Le nom de Moissy vient de la moisson : la plaine nous apporte-t-elle des mites ?', a: 'Rien ne permet de l’affirmer. La pyrale qui vole dans une cuisine s’est développée dans une denrée rangée : farine, graines, fruits secs, croquettes. Regardez du côté du cellier avant de regarder vers les champs.' },
    { q: 'J’ai un bouquet d’épis de blé dans l’entrée : dois-je m’en séparer ?', a: 'S’il perd de la poudre ou montre des fils, oui. Les décorations en épis ou en fleurs séchées comptent parmi les cachettes de la mite alimentaire. Intact, il peut rester, à condition de le secouer dehors de temps en temps et de regarder ce qui en tombe.' },
    { q: 'Mon pavillon de Sénart a un garage attenant : par quoi commencer ?', a: 'Par ce qui se mange dans ce garage : croquettes, graines pour oiseaux, stock de gâteaux. Regardez ensuite les textiles, vieux tapis ou couverture du chien. La cuisine vient en troisième, même si c’est là que vous voyez les papillons.' },
    { q: 'Je loue dans une résidence de Lugny : les mites peuvent-elles venir de la cave ?', a: 'Oui, si un tapis de laine, des plumes ou des denrées y dorment. Descendez avec une lampe, sans rien remonter. Prévenez le bailleur si la source semble être chez un voisin ou dans un couloir commun.' },
    { q: 'Que faire d’un achat du « Troc et puces » avant de le rentrer ?', a: 'Regardez les coutures, l’envers et les poches au grand jour. Un lainage lavable va directement à la machine, à la température permise. Un tapis s’aspire des deux côtés avant d’entrer dans une chambre. La ville a son troc ; votre maison garde le droit de contrôler l’entrée.' },
    { q: 'Pourquoi des papillons ressortent-ils un mois et demi après le ménage ?', a: 'Parce que le cycle de la mite alimentaire dure typiquement une cinquantaine de jours. Des œufs ou des larves passés à travers le tri donnent des adultes à peu près à ce moment-là. Ce retard trompe : on croit à une nouvelle arrivée, c’est l’ancienne qui continue.' },
    { q: 'Les larves peuvent-elles vivre dans un reste de farine sous un tiroir ?', a: 'Oui. Quelques grammes nourrissent plusieurs larves. Sortez le tiroir, aspirez les rails et le fond du caisson, puis passez un chiffon à peine humide et laissez sécher avant de remettre quoi que ce soit.' },
    { q: 'Faut-il jeter les boîtes en plastique qui étaient à côté du paquet infesté ?', a: 'Non. Videz-les, regardez le contenu sur une assiette claire, lavez le bac et surtout le joint du couvercle, où des larves aiment se loger. Ce sont les sachets pincés et les cartons qu’il faut remplacer.' },
    { q: 'Comment savoir si un pull rangé en pile est atteint sans tout déplier ?', a: 'Il faut déplier, hélas. Les dégâts se cachent dans les plis, les aisselles et sous le col. Travaillez au-dessus d’un drap blanc, pièce par pièce, et mettez à part ce qui laisse tomber des grains ou des fils.' },
    { q: 'Mes enfants ont mangé des céréales où il y avait des vers : faut-il s’inquiéter ?', a: 'La mite alimentaire n’est pas connue pour transmettre une maladie, et elle ne pique pas. Jetez le paquet. Si un enfant se sent mal ou est allergique, demandez conseil à un médecin ou à un pharmacien.' },
    { q: 'Une seule bombe insecticide dans le placard peut-elle finir le travail ?', a: 'Non. Elle touche ce qui vole et laisse les œufs, les cocons et la nourriture infestée. Elle dépose en outre un produit là où vous rangez vos aliments. Un traitement anti-mites est une affaire de recherche, pas de brouillard.' },
    { q: 'Combien de temps laisser un lainage au congélateur ?', a: 'Quatorze jours au minimum, à une température de −18 à −20 °C, dans un sac bien fermé, d’après les recommandations d’English Heritage. Sortez le sac et attendez qu’il soit revenu à la température de la pièce avant de l’ouvrir.' },
    { q: 'Les pastilles antimites retrouvées dans le grenier sont-elles encore utilisables ?', a: 'N’y touchez pas. Certaines anciennes boules contiennent du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Elles ne retrouvent pas un cocon derrière une plinthe, de toute façon.' },
    { q: 'La vapeur sèche abîme-t-elle les meubles de cuisine ?', a: 'Nous la réservons aux surfaces qui la supportent, après un essai discret. Sur un chant décollé ou un panneau gonflé, le technicien préfère l’aspiration et un produit placé dans la fente. Il vous dit ce qu’il fait avant de le faire.' },
    { q: 'Je n’ai vu qu’un papillon doré, rien d’abîmé : dois-je appeler ?', a: 'Envoyez au moins la photo. La mite des vêtements fuit la lumière, on la voit donc peu, et ses dégâts apparaissent après coup. Une inspection de la penderie et du dessous des tapis dit si un traitement s’impose, avant que les trous ne le fassent.' },
    { q: 'Avez-vous besoin que je sois présent pendant le passage ?', a: 'Votre présence au début est utile, pour ouvrir les réserves et raconter ce qui a été trié. Ensuite, le technicien vous indique les pièces à laisser libres pendant le traitement. S’il emploie un insecticide, il précise le délai avant de revenir.' },
    { q: 'Intervenez-vous dans les communes qui touchent Moissy-Cramayel ?', a: 'Oui, tous les jours. Trois voisines ont leur page : [mites à Combs-la-Ville](/mites/combs-la-ville), [mites à Lieusaint](/mites/lieusaint) et [mites à Savigny-le-Temple](/mites/savigny-le-temple). Pour les autres, voyez notre [service mites](/services/mites).' },
    { q: 'Comment vous joindre pour un devis ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, avec la photo de ce que vous avez ramassé. Dites-nous depuis quand vous avez trié. Le devis ne coûte rien et ne vous oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Moissy-Cramayel', 'étymologie, ville nouvelle de Sénart, obélisque, plaine agricole, gare, manifestations'),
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
      titre: 'Se débarrasser des mites à Moissy-Cramayel (77550) : 7 choses à savoir après un premier tri',
      points: [
        '**Un papillon qui revient** ne signifie pas un mauvais ménage, mais un reste non trouvé.',
        '**Les trous de taquet et les rails** se vident à l’aspirateur, jamais à l’éponge seule.',
        '**Cocons en hauteur** : l’angle du plafond fait partie de la cuisine.',
        '**Laine cachée** : feutre, plumes, cuir et bonnets comptent autant que les pulls.',
        '**Tarif** : une pièce traitée dès 120 € TTC, plusieurs sur devis ([le détail](/tarifs/mites)).',
        '**Aucun produit** sur les aliments, les habits ou la literie.',
        '**Tous les jours de la semaine**, soir compris, en cas d’urgence ; un an de garantie.',
      ],
    },
    barometre: 'Cycle, nombre d’œufs, tailles et durées de congélation viennent d’universités, d’organismes publics ou d’encyclopédies, tous cités plus bas. Pour préparer votre second passage, notre article sur [l’origine des mites alimentaires](/blog/mites-alimentaires-cuisine) passe en revue les denrées à contrôler.',
    interventionNote: 'Vous avez ramassé quelque chose sans savoir ce que c’est ? Comparez avec les images de notre page [quel est ce nuisible ?](/identifier-nuisible), puis avec notre article sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Élimination des mites : cinq façons de ramasser ce que le ménage a laissé',
      intro: 'Glaner demande plusieurs gestes. Certains retirent, d’autres tuent sur place, le dernier contrôle. Le technicien les combine selon la pièce, les matières et l’ampleur de ce qu’il trouve.',
      items: [
        { t: 'Aspirer le tombé', x: 'Miettes, œufs, peaux et cocons partent ensemble dans le sac, que l’on ferme et que l’on sort de la maison. Taquets, charnières, fentes de parquet : c’est lent, et c’est ce qui change le plus le résultat.' },
        { t: 'Chauffer le resté collé', x: 'La vapeur sèche pénètre un joint ou une trame de tapis et tue au contact. Son effet s’arrête avec le jet. Il faut donc passer partout où des traces ont été relevées, sans sauter un angle.' },
        { t: 'Refroidir le précieux', x: 'Une étole de soie, un feutre ou une fourrure ne passent ni à la machine ni à la vapeur. Le froid prolongé règle leur cas, à l’abri d’un sac étanche.' },
        { t: 'Traiter l’inaccessible', x: 'Derrière un meuble fixé ou au fond d’une plinthe, un insecticide appliqué au point près prend le relais. Seul un technicien certifié le manipule chez vous, pièce vidée des denrées et des textiles.' },
        { t: 'Contrôler le traitement', x: 'Le piège à phéromones attire les mâles d’une espèce donnée. Quelques captures puis plus rien : le résultat va dans le bon sens. Des captures qui durent : un épi a été oublié, et nous reprenons la recherche.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi faire venir notre société de désinsectisation à Moissy-Cramayel après avoir trié soi-même',
      items: [
        { t: 'Un regard neuf', x: 'Vous connaissez trop bien votre cuisine pour en voir les angles morts. Nous arrivons sans habitudes.' },
        { t: 'Une liste complète', x: 'Garage, combles, balcon, voiture même : la recherche couvre tout ce qui abrite un aliment ou une fibre animale.' },
        { t: 'Un tarif dit d’avance', x: 'Il est donné sur photo et reste le même le soir, le samedi ou un jour férié.' },
        { t: 'Un traitement sans gâchis', x: 'Un bocal sain se garde, un tapis récupérable se soigne. Nous vous le disons franchement.' },
        { t: 'Une arrivée discrète', x: 'Sur demande, nous venons traiter avec un véhicule banalisé.' },
        { t: 'Une suite prévue', x: 'Garantie d’un an, pièges de contrôle et attestation à transmettre à qui la demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre second passage à Moissy-Cramayel : ce qui aide, ce qui gêne',
      faire: [
        'Garder dans une boîte fermée **un insecte ou une larve**, pour l’identification.',
        'Écrire **la date du grand tri** et ce qui a été jeté.',
        'Rassembler au même endroit **toutes les denrées sèches** restantes.',
        'Noter les **objets sortis de la pièce** et leur nouvelle place.',
        'Dégager le **bas des placards** et l’accès aux plinthes.',
      ],
      eviter: [
        'Boucher les trous d’étagère au **mastic** avant l’inspection.',
        'Garder un sachet douteux **pour les oiseaux** du jardin.',
        'Rincer les rails à **grande eau**, ce qui pousse la farine plus loin.',
        'Empiler les lainages triés avec **ceux qui ne le sont pas**.',
        'Refaire vos provisions **avant** la fin du traitement.',
      ],
      note: 'Des trous, des peaux velues et pas un fil de soie ? Vous glanez peut-être derrière un autre insecte : voyez [d’où viennent les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Un second passage coûte ce que demande la recherche : une cuisine compacte se contrôle plus vite qu’un pavillon avec garage et combles. À Moissy-Cramayel, le prix part de l’espèce, du nombre de pièces et de ce que vous avez déjà fait.',
    garantie: {
      titre: 'Un papillon après nous ? Comment joue la garantie à Moissy-Cramayel',
      paras: [
        'Il arrive qu’un adulte sorte encore d’un cocon posé avant notre venue. Seul, il n’annonce rien. Relevez le piège, notez le nombre et laissez passer quelques jours avant de conclure.',
        'Si les captures continuent ou si une larve réapparaît, vous appelez et nous reprenons la recherche là où elle s’était arrêtée, avec les notes du premier passage. La garantie court **un an**. Un nouveau passage est organisé si besoin, pour retrouver l’épi manquant.',
      ],
    },
    pros: {
      titre: 'Professionnels de Moissy-Cramayel : réserves, entrepôts et locaux à glaner contre les mites',
      intro: 'Arvigny, Chanteloup, les Chevrons, l’Ecopôle : la commune compte plusieurs parcs d’activités. Un grand local se balaie, mais ses pieds de rayonnage gardent les restes.',
      items: [
        { t: 'Entrepôts et logistique', x: 'Palettes de denrées sèches, d’aliments pour animaux ou de textiles : nous inspectons le bas des racks, les retours et les colis ouverts, et nous vous remettons un écrit.' },
        { t: 'Boulangeries et restauration', x: 'Farines, semoules, épices et chocolat passent au crible. Le règlement européen n° 852/2004 sur l’hygiène des denrées demande de maîtriser les nuisibles ; l’attestation montre ce qui a été fait.' },
        { t: 'Écoles et salles de spectacle', x: 'Réserve de goûters d’un côté, vestiaire ou malle de costumes de l’autre : nous intervenons hors présence du public, à l’horaire qui vous convient.' },
        { t: 'Gardiens et syndics', x: 'Une cave commune ou un local de tri se traite sur devis, avec une attestation que vous pouvez afficher. Tous nos métiers sont décrits sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : cinq habitudes pour ne plus rien laisser au sol',
      items: [
        { t: 'Verser au-dessus d’un plateau', x: 'La farine qui tombe se voit et se jette. Celle qui glisse derrière le tiroir attend la prochaine mite.' },
        { t: 'Un contenant fermé par denrée', x: 'Verre ou boîte rigide à joint, étiquetée. Une larve enfermée dans un bocal n’en sort pas pour visiter le reste.' },
        { t: 'Faire le tour des annexes', x: 'À chaque grand ménage, ajoutez à la liste le garage, le cellier et la boîte à chaussures du haut de l’armoire.' },
        { t: 'Porter ou protéger', x: 'Un lainage que l’on met régulièrement est rarement atteint. Celui que l’on range se lave d’abord, puis se glisse dans une housse hermétique.' },
        { t: 'Soulever deux bords de tapis', x: 'Un coup d’œil sous la bordure et sous le canapé à chaque changement de saison, l’aspirateur juste derrière.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Moissy-Cramayel (77550) : quand il n’est plus temps de glaner seul',
      paras: [
        'Un stock de denrées à livrer, un appartement à rendre, une robe de cérémonie en soie rongée au bustier : dans ces cas, l’**urgence** est réelle. Nous répondons 7 jours sur 7, soirées et jours fériés au même tarif que les autres.',
        'Faites le **07 68 07 72 19** ou écrivez-nous sur WhatsApp. Votre **exterminateur de mites** vous demande une image, vous indique ce qu’il faut enfermer sans attendre et vous donne un prix, puis nous prenons la route de Sénart.',
      ],
    },
    mairieNote: 'La **mairie** de Moissy-Cramayel n’intervient pas dans les placards des particuliers : adressez-vous au **bailleur**, au **syndic** ou à un professionnel. Signalez-lui en revanche un logement abandonné ou un dépôt de déchets qui attirerait des insectes chez plusieurs voisins.',
  },
}

export default fiche
