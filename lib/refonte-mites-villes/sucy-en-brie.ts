// Mites à Sucy-en-Brie (25/12/2026). Angle : lire les traces, comme sur un sentier (soie, crottes, cocons, mues), dans une ville de maisons au bord de la forêt.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sucy-en-brie.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94071', 'Sucy-en-Brie')
const WIKI_VILLE = wiki('Sucy-en-Brie', 'plateau de Brie, forêt de Notre-Dame, quartiers, logement en 2018, gare')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un voile dans la semoule, un grain coloré sur l’étagère, un petit tube pâle au revers d’un manteau : les mites laissent des traces bien avant de se montrer. À Sucy-en-Brie, nous les lisons comme on suit une piste en forêt, de l’indice au gîte, puis nous traitons le gîte.',
  societe: {
    titre: 'Pister les mites à Sucy-en-Brie (94370) : le métier de notre société de désinsectisation',
    paras: [
      'Le papillon est un mauvais guide. Il vole, il se pose ailleurs, et l’adulte de la mite des vêtements ne mange même pas. Les traces, elles, restent en place : fils de **soie**, **crottes**, cocons, fibres rasées, enveloppes vides. Chacune dit une espèce, un âge, une direction. Une **société de désinsectisation** se juge à ce qu’elle sait en tirer, plus qu’à la quantité de produit qu’elle emporte.',
      'Le terrain s’y prête : **27 764 habitants** sur **10,39 km²** (Insee), plus d’un tiers du territoire en espaces verts, une forêt domaniale à l’est et la vallée du Morbras au nord. Surtout, **51,5 % des logements** étaient des maisons en 2018. Une maison a des combles, un sous-sol, un garage, parfois les trois. La piste y est plus longue que dans un appartement, et l’on s’égare facilement en s’arrêtant au premier indice.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice**, en semaine comme le week-end. Ils savent lire aussi les pistes étrangères : des mues velues sans le moindre fil de soie désignent l’anthrène, dont nous parlons sur la page [anthrènes à Sucy-en-Brie](/anthrenes/sucy-en-brie), et non une mite.',
    ],
  },
  chiffres: [
    { valeur: '27 764', texte: 'habitants à Sucy-en-Brie pour 10,39 km², soit 2 672 par km² : de la place, des maisons, et bien des recoins à explorer.', source: GEO },
    { valeur: '51,5 %', texte: 'de maisons individuelles parmi les logements en 2018 : combles et sous-sol font partie de l’inspection.', source: WIKI_VILLE },
    { valeur: '12 à 14 mm', texte: 'la longueur d’une larve de mite alimentaire arrivée au bout de sa croissance : assez pour la voir grimper sur un mur clair.', source: WIKI_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille du papillon doré de la mite des vêtements : le chercher des yeux est moins efficace que chercher ses traces.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Sucy-en-Brie, de la lisière à la gare : cinq terrains, cinq façons de suivre les mites',
    intro: 'Du plateau boisé aux anciens marais du bas de la ville, le relief change et les habitations aussi. Pour chaque terrain, voici la trace que nous cherchons en premier.',
    zones: [
      {
        nom: 'Les Bruyères, au milieu de la forêt',
        texte: 'Ce quartier **pavillonnaire** est entouré par le bois Notre-Dame. Lorsqu’un papillon brun se pose sur une fenêtre éclairée, il peut venir des arbres : un papillon seul ne prouve rien. La trace qui compte se trouve à l’intérieur, un fil de soie dans un paquet ou une crotte sur une étagère. Si vous avez un nichoir ou un vieux **nid abandonné** sous l’avancée du toit, nous le notons aussi : ses plumes nourrissent la mite des vêtements.',
        photo: photoVille('sucy-en-brie', 'chemin-du-parc-aux-boeufs.jpg', 'Chemin sous les arbres en lisière de forêt, au Parc-aux-Bœufs', 'Le **chemin du Parc-aux-Bœufs** : près de la lisière, un papillon à la fenêtre ne suffit pas, il faut une trace dans la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Parc_B%C5%93ufs_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_2.jpg'),
      },
      {
        nom: 'Le bourg ancien, autour de Saint-Martin',
        texte: 'Le centre-ville correspond au **bourg historique**, restauré entre 2018 et 2021, avec ses vieilles rues et ses commerces. Dans une maison ancienne, le plancher a des joints ouverts et la penderie est parfois creusée dans le mur. Les crottes de larves tombent dans ces rainures et y restent. Nous passons une lampe rasante le long des plinthes : des grains rouges sous un placard annoncent un lainage rouge attaqué au-dessus.',
        photo: photoVille('sucy-en-brie', 'rue-des-remparts.jpg', 'Mur de moellons et maisons à toits de tuiles, rue des Remparts', 'La **rue des Remparts** : derrière les murs anciens, les rainures du plancher conservent les traces des larves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Remparts_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'La Fosse-Rouge, la Cité-Verte et les Monrois',
        texte: 'Ces quartiers, desservis par le centre commercial du **Rond d’Or**, sont surtout faits d’habitat locatif. Dans un appartement, la piste de la **mite alimentaire** est courte et verticale : le paquet, le bord de l’étagère, le mur, l’angle du plafond. Nous la remontons à l’envers, à partir du cocon le plus haut. S’il n’y a que des adultes et aucun cocon, le foyer peut se trouver chez quelqu’un d’autre.',
        photo: photoVille('sucy-en-brie', 'cite-de-la-fosse-rouge.jpg', 'Allée Rubens et immeubles de la cité de la Fosse-Rouge', 'L’**allée Rubens**, à la Fosse-Rouge : en appartement, on part du cocon au plafond et l’on redescend jusqu’au paquet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Rubens_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Le Grand-Val et la vallée du Morbras',
        texte: 'Le **Grand-Val** est formé principalement de pavillons, près du lac du même nom. Une maison avec garage et jardin peut loger un sac de croquettes, des graines pour oiseaux, un reste de semences. Ici, la trace est un **sac percé ou collé** : quand les grains s’agglutinent en petits paquets, des larves ont filé leur soie dedans. On pince, on soulève, et si une grappe reste suspendue, la source est trouvée.',
        photo: photoVille('sucy-en-brie', 'lac-du-grand-val.jpg', 'Le lac du Grand-Val, bordé d’arbres et de maisons', 'Le **lac du Grand-Val** et ses maisons : au garage, des graines collées en grappes signalent des larves de mite alimentaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Grand_Val_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Le Fort, le centre gare et les résidences',
        texte: 'Autour du **Fort**, collectifs et pavillons se côtoient ; en bas, le quartier de la gare **Sucy-Bonneuil** est bâti au pied du coteau, sur d’anciens terrains marécageux aujourd’hui asséchés. Une cave d’immeuble ou de maison peut y servir de débarras. Si un tapis de laine y dort, regardez le sol autour de lui : une auréole de fibres coupées et de crottes en dit plus que le tapis lui-même, que l’on hésite à dérouler.',
        photo: photoVille('sucy-en-brie', 'residence-du-parc-de-la-chenaie.jpg', 'Allée entre des immeubles de brique et des arbres, résidence du Parc-de-la-Chênaie', 'La **résidence du Parc-de-la-Chênaie** : au pied d’un tapis roulé, les fibres tombées au sol sont la première trace à photographier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Parc_Ch%C3%AAnaie_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Carnet de piste des mites sucyciennes : quatre indices en photos',
    intro: 'Avant tout traitement, on apprend à reconnaître l’animal. Voici les deux papillons, puis ce qu’ils laissent derrière eux. Gardez ces images en tête quand vous ouvrirez le placard.',
    items: [
      {
        nom: 'Premier indice : une aile en deux tons',
        texte: 'Sur un mur de cuisine, un papillon au repos dont l’aile est **gris clair à la base et cuivrée au bout** : c’est la **pyrale des fruits secs**. On la trouve aussi dans le café, le thé, les légumineuses, les fruits secs et les céréales. Notez la pièce et l’heure. L’adulte est le signe que des larves ont déjà mangé, quelque part, pendant des semaines.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : deux tons sur l’aile, et la certitude qu’un paquet a servi de nourrice.' },
      },
      {
        nom: 'Deuxième indice : un corps sec au bord du plan de travail',
        texte: 'Un insecte mort n’est pas un détail à balayer. Photographiez-le, puis explorez dans un rayon d’un mètre : rainure de tiroir, dessus de hotte, dos du grille-pain. Vous y trouverez peut-être un **cocon** ouvert, petite capsule de soie vide. Elle prouve que la métamorphose a eu lieu là, donc que des larves ont circulé dans la pièce.',
        photo: { ...PH_PLODIA, legende: 'Une **Plodia** sans vie : l’endroit de la découverte compte autant que l’insecte.' },
      },
      {
        nom: 'Troisième indice : une lueur dorée qui s’éteint',
        texte: 'Vous écartez deux manteaux, quelque chose de blond se faufile dans un pli : la **mite des vêtements** déteste la lumière. Ne perdez pas de temps à la poursuivre. Cherchez à la place un fourreau de soie accroché au tissu, ou une larve **blanc crème** d’un peu plus d’un centimètre au maximum, immobile dans une couture.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : on la croise en déplaçant, jamais en attendant.' },
      },
      {
        nom: 'Quatrième indice : la signature sur la laine',
        texte: 'Trois éléments forment une signature complète : le poil **rasé** ou percé, la **soie** en tube ou en plaque, les **crottes** de la teinte du fil. Si la soie manque et que vous ramassez de petites peaux velues, ce n’est pas la même bête. Si seule la zone du col est atteinte, la sueur a servi d’appât : le vêtement a été rangé porté.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves sur la laine** : fibre rongée et crottes, les deux preuves qui ne trompent pas.' },
      },
    ],
  },
  local: {
    titre: 'Comment remonter une piste de mites dans une maison de Sucy-en-Brie',
    paras: [
      '**Commencez par dater la trace.** Un voile de soie souple, un grain qui bouge, une larve : l’activité est en cours. Un cocon ouvert et poussiéreux, une crotte seule au fond d’une rainure : l’histoire est peut-être ancienne. Cette distinction évite un traitement inutile. Plus vous voyez d’insectes, plus l’infestation dure depuis longtemps, rappelle l’université du Kentucky ; un unique papillon laisse donc encore de la marge.',
      '**Suivez ensuite la direction.** Une larve de mite alimentaire rassasiée monte, vers l’angle du mur et du plafond. Le foyer est donc sous elle, parfois de l’autre côté de la pièce. Une larve de mite des vêtements avance dans l’obscurité, sous un bord, le long d’une couture. Son foyer est du côté le plus sombre et le plus calme. Deux espèces, deux façons de tenir la carte.',
      '**Pensez à tous les étages.** Une maison du Grand-Val ou des Bruyères peut superposer un garage, une cuisine et des combles. Des papillons dans la cuisine renvoient au sac de graines du bas ; des trous dans la penderie de l’étage renvoient à un nid vide sous le toit ou à une malle de couvertures. Nous demandons les clés de tout, y compris de l’appentis que personne n’a ouvert depuis l’été.',
      '**Vérifiez enfin que la piste s’arrête.** Trouver un paquet infesté fait plaisir, mais un second peut se cacher derrière. On ne conclut qu’après avoir contrôlé ce qui entoure la source : les denrées voisines, le meuble, la plinthe, le textile d’à côté. C’est ce contrôle qui sépare un ménage réussi d’une vraie **élimination** des mites.',
    ],
  },
  intervention: {
    titre: 'De l’indice au gîte : nos quatre étapes de traitement à Sucy-en-Brie (94370)',
    etapes: [
      { t: 'Relever les indices à distance', x: 'Vous photographiez la trace avec une pièce de monnaie à côté, pour l’échelle. Nous identifions l’espèce et nous vous donnons un prix : **120 € TTC pour une pièce**, premier tarif, ou un devis gratuit pour une maison à plusieurs niveaux ([tarif d’un traitement mites](/tarifs/mites)).' },
      { t: 'Remonter jusqu’au gîte', x: 'Lampe rasante, miroir, démontage des plinthes de cuisine quand elles se clipsent : le technicien part de l’indice le plus récent. Il inspecte aussi garage, cave et combles. Il vous montre ce qu’il trouve, pour que vous sachiez le reconnaître à l’avenir.' },
      { t: 'Neutraliser le foyer', x: 'La source est ensachée et évacuée, ou soignée si elle le mérite. Autour d’elle : aspiration, **vapeur sèche** sur les supports solides et les tapis adaptés, **froid** pour les lainages fragiles, **insecticide** déposé dans les fentes si des larves s’y sont réfugiées. Jamais sur un vêtement, un matelas ou une denrée.' },
      { t: 'Effacer les traces, puis guetter', x: 'Nettoyer les anciennes marques est indispensable : toute trace nouvelle devient alors une information. Un piège à phéromones complète le guet en capturant des mâles. La **garantie** court sur un an, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Sur les traces des mites avec un exterminateur à Sucy-en-Brie (94370) : cinq enquêtes imaginées',
    cas: [
      { t: 'La grappe de graines suspendue', x: 'Imaginons un garage du Grand-Val, un sac de tournesol ouvert, des papillons dans l’escalier qui mène à la cuisine. En soulevant une poignée de graines, elles restent accrochées les unes aux autres. Le sac est évacué, l’étagère du garage aspirée et traitée, la cuisine contrôlée. Le placard à farine n’avait rien.' },
      { t: 'Les grains bleus sous l’armoire', x: 'Situation type d’une chambre à parquet : de la poussière bleue, au même endroit, semaine après semaine. Ce sont les crottes de larves installées dans un manteau bleu marine, juste au-dessus. Le manteau part au nettoyage à sec, le reste de la penderie est vérifié, le bas de l’armoire et les rainures sont traités.' },
      { t: 'Le cocon dans le trou de l’étagère', x: 'Prenons une cuisine déjà nettoyée deux fois. Les trous qui servent à régler la hauteur des planches abritent des capsules de soie. L’éponge glisse dessus sans y entrer. L’embout fin et la vapeur les atteignent. Ce genre de détail explique bien des retours de papillons que l’on croyait mystérieux.' },
      { t: 'La malle du grenier', x: 'Exemple d’une maison familiale : couvertures de laine, layette tricotée, uniforme. Le couvercle soulevé, des plaques de soie relient les plis. Tout se trie sur place, pièce par pièce. Ce qui est sain est lavé, ce qui est atteint et précieux passe au froid, ce qui est perdu quitte la maison en sac. Le comble est ensuite aspiré et traité.' },
      { t: 'La farine d’un fournil', x: 'Supposons un artisan qui remarque un voile au bord d’un bac. Chez un professionnel, la trace doit être consignée avant d’être nettoyée. Nous datons, photographions, isolons les sacs concernés avec lui et traitons les joints et les plinthes hors production. Un relevé de pièges prend ensuite la suite de l’enquête.' },
    ],
  },
  quiPaie: {
    titre: 'À Sucy-en-Brie, les traces aident aussi à savoir qui paie contre les mites',
    paras: [
      'En 2018, **65,7 %** des habitants étaient propriétaires de leur logement : dans ce cas, pas de débat, le traitement de la maison est à leur charge. La question se pose en location, et ce sont alors les indices qui parlent. Des larves dans vos courses ou vos pulls désignent votre propre usage, donc votre budget.',
      'Des cocons anciens dans un meuble de cuisine fourni, relevés le jour de l’état des lieux, racontent autre chose : l’infestation vous précède. Le bailleur doit remettre un logement exempt d’espèces nuisibles et parasites, c’est l’**article 6 de la loi du 6 juillet 1989**, et le logement décent défini par service-public.fr exclut les animaux nuisibles. Conservez les photos et signalez sans tarder.',
      'Dans les résidences, un local commun ou un comble partagé se traite à la demande du **syndic** ou du bailleur, la désinsectisation des parties communes étant une charge récupérable. Nos attestations mentionnent les traces relevées et leur emplacement. D’autres situations sont expliquées dans [notre article sur les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À quoi ressemble la soie des mites dans un paquet ?', a: 'À une toile d’araignée très fine, collée au plastique ou mêlée aux grains, qui les tient ensemble en petites grappes. Une araignée n’a rien à faire dans un paquet de semoule fermé : si vous voyez ce voile, considérez que le contenu est infesté, même sans larve visible.' },
    { q: 'Combien coûte l’intervention contre les mites à Sucy-en-Brie ?', a: 'À partir de **120 € TTC** pour le traitement d’une pièce. Pour une maison où l’on doit suivre la piste du garage au grenier, le devis est établi gratuitement après examen de vos photos. Les cas de figure sont présentés sur la page des [tarifs](/tarifs/mites).' },
    { q: 'Les papillons de la forêt de Notre-Dame entrent-ils dans les maisons pour manger la laine ?', a: 'Un papillon des bois peut entrer par une fenêtre éclairée, mais cela n’en fait pas une mite. Celle qui abîme les lainages est petite, dorée, et fuit la lumière au lieu d’y tourner. Montrez-nous une photo nette de l’aile, c’est le plus sûr moyen de trancher.' },
    { q: 'Comment distinguer une crotte de mite d’un grain de sable ?', a: 'Par la couleur. Les crottes de larves de mites des vêtements prennent celle du tissu mangé : vertes sous un pull vert, beiges sous un tapis beige. Elles s’accumulent au même endroit, sous le vêtement ou au bord du tapis, et reviennent après l’aspirateur tant que le foyer est actif.' },
    { q: 'Ma maison des Bruyères a un nid vide sous le toit : dois-je l’enlever ?', a: 'S’il est bien abandonné, oui, car ses plumes peuvent entretenir des larves. S’il est occupé, on n’y touche pas. Signalez-le-nous si vos lainages de l’étage sont troués : nous vérifierons le comble situé juste dessous pendant l’inspection.' },
    { q: 'J’ai trouvé un cocon au plafond, un seul : est-ce la fin ou le début ?', a: 'Cela dépend de son état. Ouvert et sec, il a déjà libéré son papillon. Fermé, il en contient un. Dans les deux cas une larve est montée de quelque part : ouvrez les paquets de la pièce. Un cocon isolé, découvert tôt, est plutôt une chance.' },
    { q: 'Les larves laissent-elles des traces dans les croquettes du chien ?', a: 'Oui, les mêmes que dans la farine : fils, amas, petits vers clairs. Les croquettes font partie des aliments cités pour la mite alimentaire. Videz le bac plutôt que de le compléter, car le fond n’est jamais renouvelé, et gardez le nouveau sac fermé hermétiquement.' },
    { q: 'Faut-il démonter la cuisine pour trouver le foyer ?', a: 'Rarement. Plinthes clipsées, tiroirs et étagères mobiles se retirent sans dommage et donnent accès à l’essentiel. Nous ne descellons rien sans votre accord. Le plus long, avant le traitement, est de vider les placards ; si vous le faites avant, l’inspection va droit au but.' },
    { q: 'Quelles traces laisse un traitement réussi ?', a: 'Des traces qui n’apparaissent plus. Après un nettoyage complet, plus de grain neuf sous la penderie, plus de fil dans les bocaux, des pièges de moins en moins chargés. Quelques papillons tardifs sont possibles, issus de cocons formés avant notre passage.' },
    { q: 'Un tapis dans ma cave du quartier de la gare est couvert de poussière : est-ce suspect ?', a: 'La poussière seule, non. Penchez-vous sur les bords : fibres coupées, soie, grains de la couleur du tapis ? Si oui, emballez-le sur place avant de le remonter. Si non, aspirez-le des deux côtés et rangez-le propre, dans une housse étanche.' },
    { q: 'Mes pulls sont troués mais je n’ai jamais vu un seul papillon, comment est-ce possible ?', a: 'Rien d’étonnant. La mite des vêtements fuit la lumière et vit dans les plis ; ses larves peuvent se nourrir pendant des mois, jusqu’à deux ans dans certaines conditions. Le trou est la trace, le papillon n’est qu’un témoin facultatif. Une étoffe accrochée par une fermeture éclair est aussi une piste à écarter.' },
    { q: 'Puis-je suivre les mites avec un piège du commerce ?', a: 'Un piège à phéromones indique la présence de mâles d’une espèce, rien de plus. Il ne dit pas où sont les larves et ne les tue pas. Lisez-le comme un thermomètre : il mesure la fièvre, il ne soigne pas. La recherche du foyer reste à faire.' },
    { q: 'Dois-je nettoyer avant votre passage ?', a: 'Photographiez d’abord, nettoyez ensuite, et seulement si l’attente est longue. Une étagère lessivée nous prive des indices qui guident le traitement. Si une denrée est infestée, ensachez-la et sortez-la, mais laissez-nous voir l’endroit où elle se trouvait.' },
    { q: 'Les mites vont-elles hiberner dans ma maison ?', a: 'Dans une maison chauffée, la mite alimentaire n’a pas besoin de pause : à environ 20 °C, elle continue. Dans un garage froid, le développement s’étire et un cycle peut s’allonger jusqu’à 300 jours. La piste paraît alors morte en hiver, et se réveille au printemps.' },
    { q: 'Le froid du garage tue-t-il les larves en hiver ?', a: 'N’y comptez pas. Les durées connues concernent un vrai congélateur : quatre jours à −18 °C pour un petit sac de graines, deux semaines au moins entre −18 et −20 °C pour un textile. Une température d’hiver qui varie chaque nuit ne remplit pas ces conditions.' },
    { q: 'Peut-on manger une farine dont on a retiré les vers ?', a: 'Nous vous conseillons de la jeter : la soie, les œufs et les crottes ne se tamisent pas correctement. La mite alimentaire ne pique pas et aucune maladie connue ne lui est attribuée ; en cas d’ingestion suivie de symptômes, demandez conseil à un pharmacien ou à un médecin.' },
    { q: 'Traitez-vous mes vêtements chez moi ?', a: 'Nous vous disons quoi faire de chacun : lavage à chaud, sèche-linge, nettoyage à sec ou congélation. Nous n’y pulvérisons rien. Notre traitement anti-mites concerne le bâti et le mobilier : fond d’armoire, plinthes, tapis à la vapeur sèche, fentes du plancher.' },
    { q: 'Intervenez-vous aussi de l’autre côté du bois Notre-Dame ?', a: 'Oui, et dans toutes les communes qui touchent Sucy : [Boissy-Saint-Léger](/mites/boissy-saint-leger), [Bonneuil-sur-Marne](/mites/bonneuil-sur-marne), [Chennevières-sur-Marne](/mites/chennevieres-sur-marne), [Ormesson-sur-Marne](/mites/ormesson-sur-marne), [Noiseau](/mites/noiseau), [La Queue-en-Brie](/mites/la-queue-en-brie), [Marolles-en-Brie](/mites/marolles-en-brie), [Santeny](/mites/santeny) et [Saint-Maur-des-Fossés](/mites/saint-maur-des-fosses).' },
    { q: 'Les chenilles que je vois au jardin sont-elles des larves de mites ?', a: 'Non. Les larves de mites vivent dans une denrée ou une matière animale, à l’abri. Des chenilles qui se déplacent en file près d’un arbre appellent d’autres précautions : ne les touchez pas et lisez notre page [chenilles processionnaires à Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie).' },
    { q: 'Que faut-il envoyer pour obtenir un devis de traitement ?', a: 'La trace en gros plan, la pièce en vue large et une phrase sur ce que vous avez déjà fait. Par WhatsApp ou au **07 68 07 72 19**, nous répondons tous les jours. Le devis est gratuit et ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Sucy-en-Brie (94370) : la piste en sept repères',
      points: [
        '**La soie** : présente chez les deux mites, absente chez l’anthrène.',
        '**La crotte** : sa couleur dénonce le textile mangé.',
        '**Le cocon au plafond** : la source est plus bas, dans une denrée sèche.',
        '**La maison entière** : garage, cave et combles sont inspectés, pas seulement la pièce où l’on a vu voler.',
        '**Le prix** : à partir de 120 € TTC pour une pièce, devis gratuit pour une maison ([voir les tarifs](/tarifs/mites)).',
        '**La méthode** : retirer la source, aspirer, chauffer ou refroidir, traiter les fentes.',
        '**L’urgence** : joignables tous les jours, soir et week-end sans majoration.',
      ],
    },
    barometre: 'Les mesures et les durées qui servent ici à dater une piste sont publiques et référencées sous la page. À lire aussi : [mites de cuisine ou mites de penderie, comment trancher](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [l’histoire complète d’une infestation de lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Une trace vous laisse perplexe ? Notre page [identifier un nuisible](/identifier-nuisible) rassemble des photos d’insectes de maison. Si rien ne correspond, envoyez la vôtre : une crotte bien photographiée suffit parfois.',
    methodes: {
      titre: 'Le gîte est trouvé : par quel traitement chasser les mites de Sucy-en-Brie ?',
      intro: 'La méthode dépend de ce que la piste a révélé : un paquet isolé, un tapis, une colonie dispersée dans les fentes. Nous n’appliquons pas la même réponse aux trois.',
      items: [
        { t: 'Foyer dans une denrée : retirer et aspirer', x: 'Le paquet part, le placard est vidé, chaque trou est aspiré. Dans les cas simples, cette étape accomplit la plus grande partie du traitement. Elle demande de la rigueur, pas de produit.' },
        { t: 'Foyer dans un tapis ou un fauteuil : la vapeur sèche', x: 'Une chaleur vive, passée lentement, recto verso, sur une matière testée au préalable. Elle atteint les larves cachées au pied des fibres, là où l’aspirateur les frôle sans les prendre.' },
        { t: 'Foyer dans une pièce délicate : le grand froid', x: 'Fourrure, soie, tricot ancien : on emballe sans air et on garde entre −18 et −20 °C, deux semaines au minimum. Après quoi, la pièce revient lentement à température dans son sac.' },
        { t: 'Larves dispersées : l’insecticide dans les fentes', x: 'Quand les traces partent dans plusieurs directions, un technicien Certibiocide traite rainures, plinthes et arrières de meubles. Dose limitée, endroits choisis, délai de retour donné par oral et par écrit.' },
        { t: 'Piste refroidie : les pièges de contrôle', x: 'Si les indices sont anciens, il vaut parfois mieux observer avant d’agir. Quelques pièges à phéromones, relevés pendant plusieurs semaines, disent si des mâles volent encore.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous choisir pour suivre la trace des mites à Sucy-en-Brie',
      items: [
        { t: 'Nous montrons nos preuves', x: 'Vous voyez la soie, le cocon, la source. Un diagnostic que l’on peut constater vaut mieux qu’une affirmation.' },
        { t: 'Nous prenons la maison dans son ensemble', x: 'Du garage aux combles : la mite se moque de l’endroit où vous avez choisi de la chercher.' },
        { t: 'Nous disons quand il n’y a plus rien', x: 'Une trace ancienne ne réclame pas forcément un traitement, et nous préférons vous le dire.' },
        { t: 'Nous annonçons le prix d’avance', x: 'Devis gratuit, à partir de vos photos, et même tarif le dimanche.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans marquage est possible sur simple demande.' },
        { t: 'Nous garantissons un an', x: 'Si la piste reprend, nous la reprenons avec vous, et nous traitons à nouveau si besoin.' },
      ],
    },
    attente: {
      titre: 'Préserver la piste avant notre arrivée à Sucy-en-Brie : gestes utiles, gestes à proscrire',
      faire: [
        'Photographier les traces **avant** le chiffon, avec un objet pour l’échelle.',
        'Conserver un insecte ou une larve dans un **petit bocal** fermé.',
        'Marquer d’un ruban l’endroit où vous avez vu un **cocon**.',
        'Ensacher la denrée infestée et noter **sa date d’achat**.',
        'Dégager l’accès au **garage**, à la **cave** et à la **trappe du grenier**.',
      ],
      eviter: [
        'Lessiver toute la cuisine **la veille** de notre visite.',
        'Traquer les adultes au spray : le **foyer** continue sans eux.',
        'Dérouler dans le salon un **tapis de cave** douteux.',
        'Regrouper dans une malle des lainages **sains et atteints**.',
        'Toucher à un **nid occupé** sous le toit.',
      ],
      note: 'Les traces ne sont ni de la soie ni des crottes minuscules, mais des grains noirs en fuseau, plus gros, près d’un sac rongé ? Pensez aux [souris à Sucy-en-Brie](/souris/sucy-en-brie).',
    },
    tarifsIntro: 'À Sucy-en-Brie, le devis dépend de la longueur de la piste : un seul placard à traiter, ou bien un garage, une cuisine et des combles à reprendre. Vos photos nous donnent déjà une bonne idée de la distance à parcourir.',
    garantie: {
      titre: 'Garantie d’un an à Sucy-en-Brie : que faire d’une trace nouvelle ?',
      paras: [
        'Après notre passage, la maison est propre, donc lisible. Inspectez de temps en temps les mêmes points : bord du tapis, fond de la penderie, angle du plafond de la cuisine. Un papillon solitaire se note simplement sur un calendrier. Une crotte fraîche ou un fil de soie se photographie et nous est envoyé.',
        'Pendant **douze mois**, nous lisons ces images et nous revenons si besoin pour reprendre le traitement. Cette garantie n’inclut pas une infestation apportée plus tard par un objet non contrôlé. D’où ce conseil de pisteur : chaque lainage ancien, chaque sac de graines, se regarde avant de passer le seuil.',
      ],
    },
    pros: {
      titre: 'Commerces, selleries, hôtels de Sucy-en-Brie : tenir un registre des traces de mites',
      intro: 'Chez un professionnel, repérer ne suffit pas, il faut pouvoir prouver. Nos comptes rendus indiquent la trace, le lieu, la date et l’action menée.',
      items: [
        { t: 'Boulangers, épiciers, restaurateurs', x: 'Inspection des réserves sèches et des joints, retrait des lots marqués par la soie. Le règlement (CE) n° 852/2004 sur l’hygiène des denrées impose cette maîtrise des nuisibles.' },
        { t: 'Sellerie et centres équestres', x: 'Tapis de laine, feutres, cuirs, sacs d’aliments en grains : les deux mites peuvent s’y intéresser. Contrôle de la sellerie et du local à grains lors de la même visite.' },
        { t: 'Hébergements et salles de réception', x: 'Rideaux, moquettes, couvertures : relevé chambre par chambre et traitement sur les périodes creuses.' },
        { t: 'Zones d’activités de la Plaine', x: 'Stocks textiles ou alimentaires : plan de piégeage, traitement des rayonnages, devis sur visite ou sur photos ([services aux professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des mites à Sucy-en-Brie : cinq rondes à inscrire au calendrier',
      items: [
        { t: 'La ronde du garde-manger', x: 'On incline chaque bocal devant la lumière : rien ne doit coller à la paroi. On termine un paquet avant d’en ouvrir un autre.' },
        { t: 'La ronde du garage', x: 'Graines et croquettes en récipient étanche, posé au sec. Le vieux sac entamé de l’an passé ne se garde pas.' },
        { t: 'La ronde des lainages', x: 'Propres avant la housse, inspectés au col et aux coutures, sortis au moins une fois hors saison.' },
        { t: 'La ronde du sol', x: 'Aspirateur sous les meubles lourds et sur l’envers des tapis. Un sol net rend visible le premier grain.' },
        { t: 'La ronde du toit', x: 'Une fois par an, un regard dans les combles : nid abandonné à retirer, malle à rouvrir, couverture à redescendre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Sucy-en-Brie (94370) : quand la piste devient brûlante',
      paras: [
        'Des larves qui descendent du plafond pendant un repas, un fournil qui doit ouvrir demain, une collection de laines en train de disparaître : une **urgence** se traite en deux temps. D’abord contenir, en vous disant au téléphone ce qu’il faut ensacher. Ensuite venir, avec le bon matériel.',
        'Appelez le **07 68 07 72 19** ou envoyez vos images par WhatsApp. Un **exterminateur de mites** les examine, vous donne un prix et organise le déplacement vers Sucy-en-Brie, samedi et dimanche compris, au tarif habituel.',
      ],
    },
    mairieNote: 'La **mairie de Sucy-en-Brie** n’a pas à suivre la piste des mites dans une maison particulière. Adressez-vous à votre **bailleur** pour une infestation antérieure au bail, au **syndic** pour un comble ou un local commun. Ses services peuvent en revanche être saisis d’un logement insalubre qui affecte le voisinage.',
  },
}

export default fiche
