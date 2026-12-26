// Mites à Combs-la-Ville (25/12/2026). Angle : le creux. Le nom de la ville vient de la combe, la vallée : les mites aussi vivent dans les creux, creux du meuble, creux du tissu, creux de l’année où l’on n’ouvre rien, et creux trompeur où l’on ne voit plus de papillon.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/combs-la-ville.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77122', 'Combs-la-Ville')
const INSEE = { label: 'Insee, dossier complet, Combs-la-Ville (77122) : logements par type, nombre de pièces et époque de construction, statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77122' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une combe est un creux du relief, et Combs-la-Ville en tire son nom. Les mites ont le même goût : un pli de manteau, un perçage d’étagère, le fond d’un sac de farine, un placard que l’on n’ouvre plus en été. Nous identifions l’insecte, nous explorons ces creux un à un, puis nous traitons ceux qui sont habités.',
  societe: {
    titre: 'Mites à Combs-la-Ville (77380) : une société de désinsectisation qui fouille les creux',
    paras: [
      'Une surface plane, propre et éclairée n’héberge pas une larve bien longtemps. Il lui faut un repli. La **mite alimentaire** grandit au milieu d’une denrée sèche, puis se cale dans un angle pour filer son cocon. La **mite des vêtements** s’enfonce sous un revers, dans une couture, contre la trame d’un tapis. Deux espèces, deux nourritures, une même façon de disparaître.',
      'Le logement combs-la-villais ne manque pas de recoins. Sur les **23 350 habitants** (Insee), une bonne part vit en maison : **50,7 %** des logements sont des maisons, et près d’un tiers des résidences principales comptent cinq pièces ou plus. Plus il y a de volumes, plus il y a de creux oubliés. En face, notre **société de désinsectisation** oppose une méthode simple : aucun repli ne se déclare vide avant d’avoir été ouvert.',
      'Nous venons de Saint-Maurice, y compris le dimanche. Les intervenants, tous **Certibiocide**, savent reconnaître les autres amateurs de recoins. Des insectes plats qui se cachent près d’un sommier appellent la page [punaises de lit à Combs-la-Ville](/punaises-de-lit/combs-la-ville) ; un grattement derrière une cloison, la page [souris à Combs-la-Ville](/souris/combs-la-ville).',
    ],
  },
  chiffres: [
    { valeur: '32,4 %', texte: 'des résidences principales ont cinq pièces ou plus : un dressing, une chambre d’ami, un cellier, et chaque fois des replis à vérifier.', source: INSEE },
    { valeur: '44,1 %', texte: 'ont été bâties de 1971 à 1990. Les cuisines posées à cette époque ont des caissons, des joues et des vides derrière les plinthes.', source: INSEE },
    { valeur: '25 jours', texte: 'au plus court, entre l’œuf et le papillon chez la mite alimentaire. Un creux d’un mois sans signe ne prouve donc pas la fin de l’histoire.', source: UKY_612 },
    { valeur: '28 °C', texte: 'environ : la température préférée des larves de la mite des vêtements. Un renfoncement près d’un radiateur s’en approche.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Combs-la-Ville : cinq secteurs et le creux que nous y ouvrons d’abord',
    intro: 'Entre l’Yerres au nord, la forêt de Sénart à l’ouest et les champs du plateau, l’habitat change vite. À chaque type de bâti correspond un repli favori, que voici.',
    zones: [
      {
        nom: 'Le vieux bourg et ses murs épais',
        texte: 'Maisons de village, cours, caves : l’épaisseur des murs a permis d’y creuser niches et **placards muraux**. Le fond de ces placards est irrégulier, parfois en plâtre fissuré. Une larve de mite alimentaire en fin de croissance s’y glisse sans peine. Le premier geste consiste à sortir les étagères de leurs tasseaux, car le dessous et l’arrière cachent plus que le dessus. Le traitement suit le tracé des fissures.',
        photo: photoVille('combs-la-ville', 'ancienne-mairie.jpg', 'Le château des Marronniers, ancien hôtel de ville de Combs-la-Ville', 'Le **château des Marronniers**, près du vieux bourg : dans l’ancien, le fond d’un placard mural offre des creux aux cocons de mites.', 'Yulyan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_mairie_de_Combs-la-Ville.JPG'),
      },
      {
        nom: 'La Fresnaye et les lotissements',
        texte: 'Autour du château et de son parc, des rues de maisons avec garage et comble. Le creux typique est sous la **pente du toit** : on y pousse des cartons, et le dernier rang ne ressort plus. Couvertures, tapis, bonnets de laine y passent des années. Pour l’inspecter, il faut vider jusqu’au fond, à la frontale. Nous le faisons avec vous, et nous ne rentrons aucun textile dans la chambre avant de l’avoir déplié.',
        photo: photoVille('combs-la-ville', 'fresnaye-2024-1.jpg', 'La façade principale du château de la Fresnaye à Combs-la-Ville, avec ses lucarnes et son toit d’ardoise', 'Le **château de la Fresnaye** : dans les maisons voisines, le dernier rang de cartons sous la pente peut abriter des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Fresnaye_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'L’avenue de la République et les maisons bourgeoises',
        texte: 'Une villa ancienne a des parquets, des plinthes hautes, des moulures, peut-être une cheminée condamnée. La poussière et les fibres de laine s’amassent dans les **joints du parquet**, et une larve peut s’en contenter. Avant de sortir un produit, le technicien passe l’embout plat lame après lame. Ce travail lent retire du même coup la nourriture et l’insecte.',
        photo: photoVille('combs-la-ville', 'maison-rep-1.jpg', 'Une maison bourgeoise à l’enduit rosé de l’avenue de la République à Combs-la-Ville', 'Une **maison bourgeoise** de Combs-la-Ville : entre les lames du parquet, les fibres de laine nourrissent des larves de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_1_Avenue_R%C3%A9publique_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'Le quartier de la gare et le centre',
        texte: 'Vers la gare du **RER D** et les halles, l’appartement reprend le dessus. Dans une cuisine courte, les creux sont dans le meuble : perçages des taquets, rainure du fond, charnière, dessous du tiroir. Chacun mesure quelques millimètres, ce qui suffit à un cocon. Une étagère essuyée à l’éponge garde les siens ; un embout fin, trou par trou, les enlève.',
        photo: photoVille('combs-la-ville', 'halles-1.jpg', 'Les halles de Combs-la-Ville, leur pignon noir pointu et leurs panneaux cuivrés', 'Les **halles** de Combs-la-Ville : après les courses, une denrée sèche se met en bocal avant de rejoindre l’étagère.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'Les bords de l’Yerres et la lisière de Sénart',
        texte: 'Au nord, la rivière et ses prairies ; à l’ouest, la forêt. Une maison dotée d’un auvent, d’un abri à bois ou d’un grenier ouvert peut recevoir un **nid d’oiseau**. Une fois vide, ce creux garni de plumes nourrit les larves de la mite des vêtements. Nous le cherchons sous les tuiles de rive et derrière les volets toujours repliés, après avoir vérifié qu’il est abandonné.',
        photo: photoVille('combs-la-ville', 'yerres-1.jpg', 'La rivière Yerres à Combs-la-Ville, ses saules et la prairie de l’autre rive', 'L’**Yerres** à Combs-la-Ville : un nid vide sous une avancée de toit compte parmi les sources possibles de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Yerres_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Combs-la-Ville : les deux espèces, et la trace qu’elles laissent dans un creux',
    intro: 'L’adulte se montre, la larve se cache. Ces quatre photos vous aident à passer de l’un à l’autre sans vous tromper de pièce.',
    items: [
      {
        nom: 'Dans le creux d’un paquet : la mite alimentaire',
        texte: 'Au repos, elle ressemble à une écorce étroite, **claire devant, cuivrée derrière**. Le paquet d’où elle sort présente des amas soyeux dans un coin ou sous le rabat. Pliez le carton à plat : c’est dans la double épaisseur du fond que l’on trouve parfois les larves.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : ses larves vivent dans l’épaisseur d’un paquet, rabats compris.' },
      },
      {
        nom: 'Dans le creux d’un meuble : la même, desséchée',
        texte: 'Un adulte mort se loge au bas d’une vitre, derrière une boîte, dans un spot. L’éclat a disparu, la **séparation des deux teintes** se devine toujours. S’il y en a plusieurs dans un placard peu ouvert, le cycle s’y est déroulé en entier, sans témoin.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sèche** : retrouvée au fond d’un meuble, elle invite à sortir les étagères.' },
      },
      {
        nom: 'Dans le creux d’un pli : la mite des vêtements',
        texte: 'Un éclat doré, moins d’un centimètre, une fuite rapide vers l’ombre : vous venez de déranger la **mite des vêtements**. Elle ne se nourrit pas. Elle dépose 40 à 50 œufs là où le tissu est à l’abri, un revers, un ourlet, le dessous d’un col.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un repli sombre lui convient mieux qu’une penderie ouverte.' },
      },
      {
        nom: 'Dans le creux du tissu : la larve et son dégât',
        texte: 'Retournez le col, ouvrez les poches, écartez les coutures. Vous y verrez des **gaines de soie**, des grains couleur de laine et des trous sans forme précise. L’anthrène visite les mêmes endroits, mais il y laisse des mues velues et ne file rien.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites** dans un lainage : on les découvre d’abord sous le col et le long des coutures.' },
      },
    ],
  },
  local: {
    titre: 'Quatre creux qui entretiennent les mites dans une maison combs-la-villaise',
    paras: [
      '**Le creux du meuble.** Une cuisine équipée cache plus de vide qu’on ne l’imagine : derrière le bandeau, sous le four, entre deux caissons. La larve qui quitte sa nourriture marche, monte, et s’arrête au premier abri. Si l’on se borne à jeter le paquet, ces habitants-là poursuivent leur transformation et sortent sous forme de papillons.',
      '**Le creux du textile.** Le tissu tendu et porté se défend seul. Le tissu plié ménage des poches d’ombre. Une pile de dix pulls en compte des dizaines. Une housse fermée les met hors d’accès, à condition que le contenu soit propre et contrôlé avant la fermeture ; sinon elle protège surtout la larve.',
      '**Le creux du calendrier.** Si votre chambre d’ami ne sert qu’aux vacances, si le cellier n’est visité qu’en cas de panne de courses, personne ne regarde pendant des mois. Pendant ce temps, un foyer grandit tranquille. À **62 % de propriétaires** (Insee), la ville compte des ménages installés pour longtemps, donc des pièces dont on a cessé de remarquer le contenu.',
      '**Le creux trompeur de l’infestation.** Les papillons disparaissent, on se croit débarrassé. Or le cycle de la mite alimentaire peut s’étirer de 30 à 300 jours selon la chaleur et la nourriture ; entre deux vagues d’adultes, les larves mangent sans se montrer. C’est à ce moment-là que l’on remet des denrées neuves en place, et que l’on perd le bénéfice du tri.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Combs-la-Ville (77380) : ouvrir, vider, traiter, refermer',
    etapes: [
      { t: 'Ouvrir le dossier', x: 'Une photo de l’insecte ou du trou suffit pour commencer. Nous vous répondons avec un nom et un montant : **dès 120 € TTC** pour la pièce concernée, et un devis sans frais pour la maison entière ou une activité professionnelle ([détail des prix](/tarifs/mites)).' },
      { t: 'Vider les replis', x: 'Avant le traitement, les étagères quittent leurs supports, les tiroirs leurs glissières, les piles leur armoire. Le technicien inspecte chaque creux avec une lampe et marque ceux qui portent soie, larves ou cocons. Les denrées atteintes sortent de la maison en sac fermé.' },
      { t: 'Traiter en profondeur', x: 'Le traitement procède du plus doux au plus ciblé. D’abord l’**aspirateur** et son embout fin, puis la **vapeur sèche** dans les angles, sur le bois et les tapis qui la tolèrent. Les lainages délicats vont au **froid**. L’**insecticide** se limite aux fissures où rien d’autre n’entre, loin de la nourriture, du linge et des lits.' },
      { t: 'Refermer et observer', x: 'Une fois les surfaces prêtes, vous remettez en place des bocaux et des housses closes. Le **piège à phéromones** guette les mâles restants pendant la période où tout paraît calme. L’attestation est remise, la **garantie** court un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Combs-la-Ville (77380) : cinq creux, cinq situations types',
    cas: [
      { t: 'Le trou de taquet', x: 'Une famille a jeté toute sa farine, des papillons sortent encore. Situation type d’un traitement incomplet : les étagères reposent sur des taquets, et la moitié des trous restent libres. Dans plusieurs d’entre eux, un cocon. L’aspirateur les vide un par un, la vapeur sèche suit, puis le meuble retrouve ses bocaux.' },
      { t: 'La poche du manteau', x: 'Imaginons un caban de laine dont la doublure est intacte et la poche percée. Un mouchoir, quelques miettes, un reste de transpiration : la larve s’y est enfermée. Le caban est nettoyé, ses voisins contrôlés poche après poche, et le bas de l’armoire traité.' },
      { t: 'Le piano du salon', x: 'Dans ce scénario, une fine poussière laineuse tombe sous le clavier. L’instrument contient du feutre, matière que la larve consomme. Pas de vapeur ni de produit dans la mécanique : nous traitons la pièce, le tapis et les plinthes, et nous vous orientons vers un spécialiste pour l’instrument.' },
      { t: 'Le renfoncement sous l’escalier', x: 'Aspirateur, chaussures de cuir, sac de litière et vieux tapis y cohabitent. Les chaussures portent des sillons, le tapis des galeries. Dans cette situation imaginée, on sort tout, on trie sur une bâche, on traite le renfoncement vide, on ne remet que le sain.' },
      { t: 'Le fond de la réserve', x: 'Un restaurateur découvre des fils dans un sac de polenta, tout en bas d’une pile. Les sacs du dessus paraissent sains. Chaque lot est examiné, les palettes écartées du mur, la jonction du sol et de la cloison traitée. Un devis est dressé selon la taille du local.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Combs-la-Ville : qui règle le traitement, selon l’endroit où se trouve le creux',
    paras: [
      'Dans votre placard, dans votre armoire, dans votre garage : la dépense vous revient. Avec plus de six ménages sur dix propriétaires, la question s’arrête là pour une grande part des foyers. Le locataire qui a rapporté un paquet infesté se trouve dans la même position.',
      'Dans un placard qui n’a pas encore servi : si vous découvrez des cocons le jour où l’on vous confie le logement, tournez-vous vers le bailleur. La **loi du 6 juillet 1989** lui demande, à son article 6, de livrer un bien que ni nuisibles ni parasites n’infestent ; un logement décent se définit de la même manière. Un état des lieux qui mentionne ces traces pèse lourd.',
      'Dans un vide commun, comble, gaine ou local partagé, c’est l’affaire de la **copropriété**. Le syndic mandate l’entreprise ; la désinsectisation de ces parties compte parmi les charges que le propriétaire peut demander à son locataire. Pour les cas partagés, voyez [la règle du qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'D’où vient l’habitude des mites de se cacher dans les plis ?', a: 'Les larves fuient l’exposition et trouvent, dans un repli, de l’ombre, du calme et de la matière à manger. Celles des vêtements préfèrent les cols, revers et coutures. Celles de cuisine s’y réfugient surtout pour tisser leur cocon, une fois nourries.' },
    { q: 'Quel budget prévoir pour des mites à Combs-la-Ville ?', a: 'Pour une pièce, cuisine ou penderie, comptez **120 € TTC** au minimum. Si votre maison cumule plusieurs zones, garage et combles compris, le devis est gratuit et tient compte de l’ensemble. L’heure du rendez-vous n’a pas d’effet sur le prix.' },
    { q: 'Mes placards muraux du vieux bourg sont fissurés : faut-il refaire le plâtre ?', a: 'Reboucher les fissures aide à supprimer des abris, mais seulement après le traitement. Si vous fermez avant, des cocons peuvent rester derrière l’enduit encore frais. Aspirez, demandez un traitement, laissez le délai annoncé, puis rebouchez.' },
    { q: 'Notre maison de lotissement a un vide sous la pente du toit : que risque-t-on ?', a: 'Un foyer de mites des vêtements, si vous y gardez laine, plume ou cuir. L’éloignement joue contre vous, puisque personne ne remarque les premiers trous. Remplacez les cartons par des boîtes closes et laissez un passage pour atteindre le fond.' },
    { q: 'Mon parquet ancien peut-il nourrir des mites ?', a: 'Le bois non. Les fibres et la poussière de laine coincées entre les lames, si. Une larve peut y vivre près d’un tapis. Un aspirateur à embout plat, passé dans le sens des joints, retire l’essentiel ; le technicien complète là où c’est nécessaire.' },
    { q: 'Les champs de céréales autour de la ville envoient-ils des mites dans les cuisines ?', a: 'Rien ne permet de l’affirmer. La source habituelle est une denrée sèche déjà entrée dans la maison. Si vous stockez vous-même du grain pour des poules ou des oiseaux, gardez-le en bac étanche et contrôlez-le comme un paquet de farine.' },
    { q: 'J’ai trouvé un nid vide sous mon toit près de Sénart : puis-je l’enlever ?', a: 'Assurez-vous d’abord qu’il est abandonné : un nid occupé ne se touche pas. En cas de doute, attendez et envoyez-nous une photo. Nous intégrons l’emplacement au traitement, car des larves peuvent rester dans les débris de plumes.' },
    { q: 'Je ne vois plus aucun papillon depuis quinze jours : est-ce fini ?', a: 'Trop tôt pour le dire. Le cycle le plus court atteint déjà 25 jours, et un cycle courant une cinquantaine. Vérifiez les bocaux et les angles hauts, laissez un piège témoin en place, et reprenez votre surveillance à chaque changement de saison.' },
    { q: 'Comment retrouver un paquet infesté qui paraît fermé ?', a: 'Secouez-le doucement, dépliez les rabats, regardez à contre-jour. Un amas qui ne coule pas, un fil, un petit trou dans le film plastique : écartez-le. Un emballage souple n’est pas un obstacle sûr pour des larves.' },
    { q: 'Quels aliments contrôler en dehors de la farine ?', a: 'Riz, pâtes, semoule, céréales du matin, lentilles, pois chiches, noix, fruits secs, chocolat, cacao, café, thé, épices, lait en poudre, croquettes. Les farines grossières plaisent particulièrement. N’oubliez pas les guirlandes d’épis et les bouquets secs.' },
    { q: 'Pourquoi les larves grimpent-elles au plafond ?', a: 'Elles ont terminé leur repas et cherchent un angle pour leur cocon. La jonction du mur et du plafond leur convient bien. Aspirez-les, puis suivez la verticale vers le bas : les denrées situées sous ce coin méritent d’être ouvertes les premières.' },
    { q: 'Un costume troué peut-il encore servir ?', a: 'Il peut être sauvé si l’on élimine d’abord les larves, par un nettoyage à sec, un lavage adapté ou le froid. Une reprise faite avant ce soin enferme parfois l’insecte dans l’ourlet. Montrez-nous le dégât avant de confier la pièce à un retoucheur.' },
    { q: 'Quelle durée de congélation pour un gilet de laine ?', a: 'Pas moins de deux semaines, entre −18 et −20 °C, enfermé dans un sac qui ne laisse pas entrer l’air. C’est long, mais le gilet ne risque ni frottement ni chaleur. L’armoire demande un traitement séparé.' },
    { q: 'Les antimites en boule de ma grand-mère sont-ils encore utiles ?', a: 'Non, écartez-les de la penderie. Le paradichlorobenzène, présent dans d’anciens produits, est interdit comme biocide dans l’Union européenne depuis 2008. Quant au bois de cèdre, son efficacité est jugée rare par l’université du Kentucky.' },
    { q: 'Une mite peut-elle me piquer pendant la nuit ?', a: 'Non, ni l’une ni l’autre. Si vous vous réveillez avec des boutons, l’insecte en cause est différent. Des réactions allergiques liées à la mite des vêtements existent toutefois ; parlez-en à votre médecin si une gêne apparaît en ouvrant l’armoire.' },
    { q: 'Faut-il traiter toute la maison si une seule armoire est touchée ?', a: 'Pas d’office. Nous contrôlons les textiles proches et les autres réserves de laine, puis nous limitons le traitement à ce qui est atteint. Une maison de six pièces ne se traite en entier que si l’inspection le justifie.' },
    { q: 'Vos pièges peuvent-ils rester en place après la visite ?', a: 'Oui, c’est leur utilité. Ils attirent les mâles d’une espèce et montrent une activité que l’œil ne voit pas. Un piège vide ne garantit rien à lui seul, mais, ajouté à des bocaux propres et à des lainages intacts, il rassure.' },
    { q: 'Le technicien démonte-t-il les meubles de cuisine ?', a: 'Il retire ce qui se retire sans outil lourd : étagères, tiroirs, plinthes clipsées. Un caisson vissé au mur reste en place ; la fente qui l’entoure est aspirée et, au besoin, traitée. Signalez-nous un accès difficile quand vous appelez.' },
    { q: 'Quelles villes proches de Combs-la-Ville couvrez-vous ?', a: 'Parmi les communes limitrophes : [Brie-Comte-Robert](/mites/brie-comte-robert), [Lieusaint](/mites/lieusaint) et [Moissy-Cramayel](/mites/moissy-cramayel), qui ont chacune leur page. Le reste de la région figure sur la page [traiter les mites](/services/mites).' },
    { q: 'Que dois-je dire au téléphone ?', a: 'Où vous avez vu la première trace, ce que contient la pièce, et quels volumes vous n’avez pas ouverts depuis longtemps. Ces oublis nous intéressent plus que le reste. Le **07 68 07 72 19** prend les appels et les photos WhatsApp ; le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Combs-la-Ville', 'toponymie (combe), quartiers, Yerres, forêt de Sénart, terres céréalières, gare du RER D'),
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
      titre: 'Se débarrasser des mites à Combs-la-Ville (77380) : l’essentiel, creux après creux',
      points: [
        '**Où elles vivent** : dans un paquet, un pli, un joint, un perçage, jamais au grand jour.',
        '**Deux régimes** : denrées sèches pour l’une, matières animales pour l’autre.',
        '**Un silence ne prouve rien** : entre deux générations, tout paraît réglé.',
        '**Le bon ordre** : vider, aspirer, traiter à la vapeur ou au froid, cibler les fissures, refermer.',
        '**Les interdits** : pas de produit sur la nourriture, le linge ou la literie.',
        '**Le coût** : une pièce dès 120 € TTC, une maison sur devis ([barème mites](/tarifs/mites)).',
        '**L’urgence** : un interlocuteur 7j/7, le même tarif à toute heure, un an de garantie.',
      ],
    },
    barometre: 'Durées de cycle, tailles et températures sont accompagnées de leur source, en fin de page. Pour comprendre ce qui se passe au fond d’un paquet, lisez [d’où sortent les mites de cuisine](/blog/mites-alimentaires-cuisine) ; au fond d’une penderie, [l’origine des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte trouvé dans un pli n’est pas toujours une mite. Le comparateur [identifier un nuisible](/identifier-nuisible) vous aide à éliminer les autres possibilités.',
    methodes: {
      titre: 'Élimination des mites : quel outil entre dans quel creux ?',
      intro: 'Le choix du traitement dépend de la largeur du repli et de ce qui l’entoure. Voici comment nous raisonnons, du plus large au plus étroit.',
      items: [
        { t: 'Un repli que l’on peut ouvrir : la main et le tri', x: 'Tiroir, housse, sac, pile. On déplie, on regarde, on écarte ce qui est atteint. Rien ne remplace ce contrôle direct.' },
        { t: 'Un repli de quelques millimètres : l’embout fin', x: 'Perçages, glissières, joints de parquet. L’aspiration retire l’insecte à tous ses stades visibles, sans rien ajouter.' },
        { t: 'Un repli de tissu épais : la vapeur sèche', x: 'Capitonnage, tapis, ourlet de tenture. La chaleur pénètre la fibre, si la matière l’accepte ; un essai discret précède toujours.' },
        { t: 'Un repli de matière délicate : le froid', x: 'Soie, angora, fourrure. Emballée sans air, la pièce y séjourne deux semaines ou davantage.' },
        { t: 'Un repli hors d’atteinte : l’insecticide', x: 'Fissure profonde, arrière d’un caisson fixe. L’application est faite par un technicien certifié, en quantité mesurée. Un piège à phéromones contrôle ensuite les environs.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Combs-la-Ville : six points qui comptent',
      items: [
        { t: 'De la patience', x: 'Un parquet se passe lame par lame, une armoire pile par pile. La recherche dure ce qu’elle doit durer.' },
        { t: 'De la clarté', x: 'Le nom de l’insecte, la méthode et le prix vous sont communiqués avant la venue.' },
        { t: 'De l’équipement', x: 'Pour chaque traitement, embouts, vapeur, froid, produits professionnels, pièges : nous choisissons sur place ce qui entre dans le creux.' },
        { t: 'De la mesure', x: 'Une armoire atteinte ne justifie pas un traitement de six pièces. Nous vous disons aussi ce qu’il est inutile de faire.' },
        { t: 'De la souplesse', x: 'Matin, soir, samedi, dimanche : le montant reste celui du devis. Une voiture sans logo est possible.' },
        { t: 'De l’écrit', x: 'Vous recevez une attestation d’intervention, valable auprès d’un bailleur, d’un syndic ou d’un inspecteur de l’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous à Combs-la-Ville : repérer les creux, sans tout bouleverser',
      faire: [
        'Lister les **placards non ouverts** depuis plus de six mois.',
        'Garder une **larve** ou un papillon dans un petit pot fermé, pour l’identifier.',
        'Mettre en sac noué les **denrées tissées de fils** et les sortir.',
        'Regarder dans les **poches**, sous les cols, au fond des sacs.',
        'Passer l’**aspirateur** le long des plinthes et jeter le sac dehors.',
      ],
      eviter: [
        'Boucher une **fissure** avant qu’elle soit traitée.',
        'Tasser les lainages atteints au **fond d’un coffre**.',
        'Arroser de produit un **placard à vivres**.',
        'Remettre les bocaux sur une étagère dont les **trous** n’ont pas été aspirés.',
        'Prendre l’**absence de papillons** pour une preuve.',
      ],
      note: 'Dans le pli, des peaux velues à la place de la soie ? Vous avez sans doute affaire à un autre mangeur de laine, présenté dans [notre article sur les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Combs-la-Ville, une cuisine d’appartement et une maison avec combles ne contiennent pas le même nombre de recoins, et le prix du traitement en tient compte. Décrivez-nous les lieux, montrez-nous les traces : vous recevez un montant avant toute visite.',
    garantie: {
      titre: 'Après le calme, un nouveau papillon ? La garantie expliquée aux Combs-la-Villais',
      paras: [
        'Un adulte isolé peut s’extraire d’un cocon ancien, bien après que nous avons rangé le matériel. Attrapez-le ou photographiez-le, inscrivez le jour, et poursuivez la surveillance.',
        'Un second paquet tissé, une nouvelle série de trous ou des captures en hausse montrent qu’un creux nous a échappé. Vous avez **un an de garantie** : contactez-nous, nous revenons l’ouvrir et compléter le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, hébergements de Combs-la-Ville : les creux d’un local professionnel',
      intro: 'Derrière une rangée de rayonnages, sous une chambre d’hôtel, au fond d’une réserve : les locaux de travail ont leurs angles morts. Nous les inspectons en dehors de votre activité, sur devis gratuit.',
      items: [
        { t: 'Cuisines professionnelles', x: 'Pieds de meubles, dessous d’étagères, arrière des congélateurs : le contrôle porte sur chaque jonction. Maîtriser les nuisibles y est une obligation, selon le règlement (CE) n° 852/2004.' },
        { t: 'Alimentation et boulangerie', x: 'Un sac de grain ou de farine se décolle du mur et du sol. Nous examinons les lots un à un et aspirons les angles avant de traiter.' },
        { t: 'Hôtels et chambres meublées', x: 'Têtes de lit capitonnées, doubles rideaux, moquettes sous plinthe : ces replis de laine se vérifient entre deux occupations.' },
        { t: 'Friperies, pressings et retouches', x: 'Le vêtement qui entre peut porter une larve dans son ourlet. Un sas de contrôle et un traitement des cabines protègent les pièces déjà prêtes.' },
      ],
    },
    prevention: {
      titre: 'Supprimer les creux où reviennent les mites : cinq habitudes combs-la-villaises',
      items: [
        { t: 'Aspirer les perçages', x: 'Une fois le traitement terminé, gardez l’habitude : l’embout fin passe dans les trous de taquets à chaque grand rangement.' },
        { t: 'Laisser respirer les piles', x: 'Trois pulls par pile plutôt que dix : on les déplace plus facilement, et l’on voit le bas.' },
        { t: 'Vider les poches avant de laver', x: 'Miettes et mouchoirs partent, la machine ou le pressing fait le reste, et la housse se ferme sur du propre.' },
        { t: 'Mettre un rappel dans le calendrier', x: 'Au passage à l’heure d’été puis à l’heure d’hiver, ouvrez la chambre d’ami, le cellier et les combles.' },
        { t: 'Choisir des contenants rigides', x: 'Un bocal n’a ni rabat ni double fond. Farine, semoule et noix y sont visibles d’un coup d’œil.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Combs-la-Ville (77380) : un appel, même en creux de semaine',
      paras: [
        'Un sac infesté dans une cuisine qui ouvre le soir, une chambre à rendre aux locataires suivants, des larves découvertes dans le lait en poudre : pour ces **urgences**, nous répondons sept jours sur sept, tard le soir également, au prix normal.',
        'Appelez le **07 68 07 72 19** ou passez par WhatsApp, photos à l’appui. Notre **exterminateur** vous dit quel repli fermer en attendant et quel **traitement** prévoir. Il vous propose ensuite une date à Combs-la-Ville. En cas d’**urgence**, dites-le d’emblée.',
      ],
    },
    mairieNote: 'Une armoire mitée ne regarde pas la **mairie de Combs-la-Ville**. Votre interlocuteur est votre **propriétaire** si vous louez, ou le **syndic** si la source est commune. La municipalité s’occupe des cas d’insalubrité, par exemple un bâtiment vide qui gênerait tout un voisinage.',
  },
}

export default fiche
