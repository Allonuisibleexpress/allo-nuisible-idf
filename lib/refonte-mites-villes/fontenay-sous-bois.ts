// Mites à Fontenay-sous-Bois (25/12/2026) : mites alimentaires et mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/fontenay-sous-bois.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94033', 'Fontenay-sous-Bois')

const fiche: RefontePun = {
  maj: '2026-12-25',
accroche: 'Une tour des Larris, un pavillon du Plateau, un hôtel du Val de Fontenay, une maison en lisière du bois : les mites s’installent dans les quatre, jamais de la même façon. Nous partons de votre logement pour remonter jusqu’au paquet, au tapis ou à la réserve d’où tout est parti.',
  societe: {
    titre: 'Se débarrasser des mites à Fontenay-sous-Bois (94120) : à chaque logement sa piste',
    paras: [
      'Peu de communes ont des rues aussi dissemblables. Fontenay-sous-Bois rassemble **53 757 habitants** sur **5,56 km²** (Insee), avec **75,7 % d’appartements** et **23,5 % de maisons** en 2021, d’après Wikipédia. Une recherche de mites menée dans une tour n’a presque rien de commun avec celle d’un pavillon à garage. Voilà pourquoi nos premières questions portent sur votre logement plus que sur l’insecte : étage, cave, cellier, animaux, travaux récents.',
      'Deux espèces se partagent le terrain. La **mite alimentaire** pond dans le sec : semoule, muesli, noisettes, cacao, tisanes, croquettes. La **mite des vêtements** pond dans l’animal : laine, plume, feutre, cuir, soie. L’une se découvre en ouvrant un placard, l’autre en enfilant un gilet. Le traitement de la première se joue autour des denrées, celui de la seconde autour des textiles et des sols.',
      'Notre **société de désinsectisation**, basée à **Saint-Maurice**, se déplace à Fontenay tous les jours, soirées et week-ends inclus dans le même tarif. Les techniciens sont certifiés **Certibiocide**. Et parce que des insectes de cuisine peuvent en cacher d’autres, sachez que ceux qui filent sous l’évier la nuit sont traités ailleurs sur ce site : [cafards à Fontenay-sous-Bois](/cafards/fontenay-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '23,5 %', texte: 'de maisons à Fontenay-sous-Bois en 2021, le reste en appartements : garage et grenier d’un côté, gaines et paliers de l’autre.', source: wiki('Fontenay-sous-Bois', 'habitat et logement') },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire : un paquet acheté samedi peut être habité deux semaines plus tard.', source: WIKI_EN_PLODIA },
    { valeur: '4 jours', texte: 'à −18 °C : le temps conseillé pour assainir un petit sac de graines avant de le ranger.', source: UKY_612 },
    { valeur: '53 757', texte: 'habitants à Fontenay-sous-Bois, entre la lisière du bois et l’autoroute A86.', source: GEO },
  ],
  quartiers: {
    titre: 'Mites à Fontenay-sous-Bois : du marché Moreau-David aux hôtels du Val, cinq terrains différents',
    intro: 'Une colline au milieu, des quartiers posés tout autour : le Village, le Plateau, les Rigollots, Fontenay-Bois, les Larris, le Val. À chacun son foyer probable.',
    zones: [
      {
        nom: 'Le Village et le marché Moreau-David',
        texte: 'Autour de la mairie et du **marché Moreau-David**, on cuisine avec ce que l’on achète au poids : pois chiches, lentilles, raisins secs, farine de meule. Or l’université du Kentucky relève une préférence des larves pour les **farines grossières**, riches en éclats de grain. Le sachet kraft posé debout dans le placard, haut replié, leur est grand ouvert. Quand on nous appelle dans ce quartier, nous vidons d’abord l’étagère des produits en vrac, puis nous regardons la boîte à pain et le robot pâtissier, où la farine s’accumule.',
        photo: photoVille('fontenay-sous-bois', 'marche-moreau-david.jpg', 'Le marché Moreau-David dans le vieux Fontenay-sous-Bois', 'Le **marché Moreau-David** : les farines et légumes secs achetés au poids demandent un bocal, faute de quoi la mite alimentaire s’invite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Moreau_David_Fontenay_Bois_1.jpg'),
      },
      {
        nom: 'Les Larris, la ville verticale',
        texte: 'Le **grand ensemble des Larris** superpose des centaines de cuisines alignées sur les mêmes gaines. Un papillon passe sans effort d’un étage au suivant, et l’on finit par traiter chez soi l’infestation d’un autre. Nous conseillons de comparer les dates avec les voisins du dessus et du dessous avant toute intervention. Si trois logements de la même colonne sont touchés, un seul appel au **bailleur** vaut mieux que trois traitements dispersés dans l’année.',
        photo: photoVille('fontenay-sous-bois', 'quartier-des-larris.jpg', 'Les immeubles du quartier des Larris vus de l’avenue Victor-Hugo à Fontenay-sous-Bois', 'Le quartier des **Larris** : dans une colonne de cuisines superposées, les mites alimentaires se recherchent sur plusieurs étages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Larris_depuis_Avenue_Victor_Hugo_Fontenay_Bois_4.jpg'),
      },
      {
        nom: 'Le Val de Fontenay et les Alouettes',
        texte: 'Bureaux, centre commercial, hôtels, gares du **RER A** et du **RER E** : ici, la mite est aussi une affaire professionnelle. Distributeur de barres chocolatées, cuisine d’étage avec son paquet de biscuits collectif, couvertures de laine et tapis des chambres : les points faibles existent, mais personne n’en est responsable. Du côté des logements, on trouve un habitat collectif bâti à partir des années 1970, où un chauffage régulier convient à la mite alimentaire en toute saison.',
        photo: photoVille('fontenay-sous-bois', 'talus-des-grands-chemins.jpg', 'Le talus herbeux des Grands-Chemins et un immeuble à Fontenay-sous-Bois', 'Le talus des **Grands-Chemins** : dans les immeubles bien chauffés, la mite alimentaire n’attend pas l’été pour se reproduire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Talus_Grands_Chemins_Fontenay_Bois_1.jpg'),
      },
      {
        nom: 'Fontenay-Bois, en lisière',
        texte: 'Les maisons qui touchent le **bois de Vincennes** ont des volumes à surveiller : grenier, buanderie, chambre d’amis, cave à vin avec son vieux tapis. La **mite des vêtements** profite de chaque pièce où l’on n’entre qu’à Noël. Un nid abandonné sous un débord de toit fournit des plumes, un fauteuil de laine prend la suite. Nous établissons un plan des pièces, de la plus utilisée à la moins ouverte, et nous commençons par la fin de la liste.',
        photo: photoVille('fontenay-sous-bois', 'gare-fontenay-sous-bois.jpg', 'Les quais et les voies de la gare RER de Fontenay-sous-Bois', 'La gare de **Fontenay-sous-Bois** : dans les maisons proches du bois, la pièce que l’on n’ouvre jamais est la première à inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Fontenay_Bois_-_Fontenay-sous-Bois_(FR94)_-_2023-02-23_-_1.jpg'),
      },
      {
        nom: 'Le Plateau et les Rigollots',
        texte: 'Sur la colline, des sentiers passent encore entre deux murs. Imaginons une maison agrandie au fil des ans : l’extension a reçu la nouvelle cuisine, l’ancienne est devenue **arrière-cuisine**. C’est là que patientent les conserves, les paquets achetés en promotion et le sac du chien. Le papillon, lui, se montre dans la belle pièce, près de la lumière. Suivez-le à rebours : la porte du fond, puis l’étagère du bas.',
        photo: photoVille('fontenay-sous-bois', 'sentier-du-noyer-baril.jpg', 'Le sentier du Noyer-Baril, passage étroit entre deux murs à Fontenay-sous-Bois', 'Le sentier du **Noyer-Baril** : dans un pavillon agrandi, l’ancienne cuisine devenue réserve est la première piste à suivre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Noyer_Baril_-_Fontenay-sous-Bois_(FR94)_-_2025-01-26_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite de cuisine ou mite de laine ? Quatre images pour les Fontenaysiens',
    intro: 'Une photo floue nous convient, pourvu qu’elle montre l’aile. À défaut, une photo du paquet ou du tissu fait aussi bien l’affaire : chaque espèce laisse sa marque.',
    items: [
      {
        nom: 'Pyrale adulte, aile à deux tons',
        texte: 'Imaginez un petit toit replié, **gris perle** au faîte et **rouille** en bas : c’est la mite alimentaire au repos. Elle se tient sur les murs clairs, près des plafonniers, et s’envole mollement quand on approche. À ce moment-là, elle ne menace plus vos biscuits ; ses œufs, si.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos sur un support clair : le contraste des ailes saute aux yeux.' },
      },
      {
        nom: 'Pyrale morte, indice à ne pas jeter',
        texte: 'Plusieurs corps au même endroit, derrière un grille-pain ou sur le haut d’un réfrigérateur, indiquent un passage régulier. Remontez de là vers l’aliment. Une larve **blanchâtre ou rosée**, d’un peu plus d’un centimètre, ou un voile de soie sur les céréales confirme la piste en une minute.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** vue de près : comptez les cadavres et notez leur emplacement avant de nettoyer.' },
      },
      {
        nom: 'Teigne des vêtements, unie et furtive',
        texte: 'Pas de dessin, pas de contraste, juste un reflet **blé mûr** sur moins d’un centimètre. Elle fuit la lampe que l’autre recherche. Vous la croiserez dans un tiroir, au pied d’un rideau, sous un coussin. Si elle vole vers la lumière de la cuisine, relisez la première photo : ce n’est pas elle.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : aucune marque sur l’aile, un comportement discret, une préférence pour le noir.' },
      },
      {
        nom: 'Lainage rongé par les larves',
        texte: 'Les larves tissent en mangeant. Cherchez un **étui** de soie de la longueur d’un grain de riz, parfois couvert de fibres de la couleur du vêtement, ce qui le rend presque invisible. Autour, le tissu est aminci puis percé. Un trou parfaitement rond dans un tee-shirt en coton raconte une autre histoire.',
        photo: { ...PH_DEGATS, legende: 'Un tissu de laine **rongé** : l’amincissement précède le trou, et les crottes prennent la teinte de la fibre.' },
      },
    ],
  },
  local: {
    titre: 'Quatre erreurs qui laissent les mites s’installer à Fontenay-sous-Bois',
    paras: [
      '**Croire que la cuisine s’arrête à la cuisine.** Dans une maison du Plateau, les réserves occupent aussi le garage, l’abri, le dessous de l’escalier. Dans un appartement, elles débordent sur le balcon ou dans un meuble d’entrée. L’université du Kentucky cite les croquettes et les graines pour oiseaux parmi les aliments infestés : deux produits que personne ne range avec la farine. Dressez la liste de tous les endroits où il y a quelque chose à manger, animaux compris.',
      '**Oublier ce qui n’est pas fait pour être mangé.** Une couronne d’épis de blé, un bouquet séché, un collier de pâtes rapporté de l’école, un coussin garni de graines à réchauffer au micro-ondes : pour une larve, c’est un garde-manger. Ces objets traversent les tris sans être regardés, puisqu’ils ne sont pas dans le placard. Ils expliquent des infestations que l’on croyait venues de nulle part.',
      '**Attendre l’hiver pour qu’elles meurent.** Un logement chauffé ne connaît pas de trêve : il suffit d’environ **20 °C** pour que les papillons de cuisine sortent et s’accouplent. Quant à la mite des vêtements, elle peut étirer son développement jusqu’à deux ans quand les conditions sont médiocres. Le froid du dehors ne traverse pas les murs, et le calendrier travaille pour elles.',
      '**Traiter les vêtements et négliger le sol.** On lave dix pulls, on les replie, et les trous reviennent. Personne n’a regardé sous le tapis du bureau, derrière la commode, le long de la plinthe où s’amassent poils de chat et poussière de laine. Les larves y vivent aussi bien que dans un tiroir. Le vêtement n’est que l’endroit où l’on constate les dégâts ; le foyer peut se trouver à deux mètres.',
    ],
  },
  intervention: {
    titre: 'Comment se passe l’élimination des mites à Fontenay-sous-Bois',
    etapes: [
      { t: 'Un échange qui trie les pistes', x: 'Une photo de l’insecte, une autre de la pièce, et cinq questions sur votre logement. Nous vous rappelons avec un diagnostic probable et un tarif : **dès 120 € TTC** pour une pièce. Pavillon complet, immeuble ou société du Val de Fontenay : devis gratuit ([barème des traitements](/tarifs/mites)).' },
      { t: 'La remontée jusqu’au foyer', x: 'Le technicien suit les indices dans l’ordre inverse de l’insecte : papillon, cocon, chenille, aliment ou tissu. En maison, il ouvre le cellier, le garage et les combles accessibles. En immeuble, il contrôle les passages de tuyaux. Chaque foyer trouvé est photographié pour votre dossier.' },
      { t: 'Le traitement, en commençant par le mécanique', x: 'On retire avant de traiter : denrées infestées emballées, cocons aspirés, tapis retournés. La **vapeur sèche** passe ensuite sur les surfaces compatibles. L’insecticide professionnel n’arrive qu’en troisième, dans les joints et les vides où rien d’autre n’entre, à distance des aliments, des lits et des habits.' },
      { t: 'La vérification', x: 'Des pièges à phéromones datés mesurent ce qui reste en vol. Vous savez quoi relever et quand nous le dire. Compte rendu, attestation pour le bailleur ou l’employeur, **garantie d’un an** : si l’activité reprend, un nouveau passage est organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Fontenay-sous-Bois : tour, pavillon, bureau, cinq situations types',
    cas: [
      { t: 'La colonne de cuisines', x: 'Situation type aux Larris : trois locataires en voient, le quatrième n’ose pas le dire. Une visite groupée, organisée avec le gestionnaire, révèle le foyer chez celui qui n’avait rien signalé, dans un sac de riz de grande taille. Personne n’est montré du doigt : chaque logement reçoit sa propre fiche.' },
      { t: 'Le chien, le sac et le garage', x: 'Situation type en pavillon : les papillons sont dans la cuisine, mais la porte du garage reste entrouverte. Dix kilos de croquettes y sont ouverts depuis deux mois. Le sac part, le garage est aspiré et traité, puis la cuisine. L’ordre compte : dans l’autre sens, tout recommence.' },
      { t: 'L’open space aux tiroirs garnis', x: 'Situation type au Val de Fontenay : amandes, biscuits et soupes lyophilisées dorment dans vingt tiroirs. Une chenille tombe d’un faux plafond pendant une réunion. Nous venons le soir, bureau par bureau, avec l’accord du responsable du site, et nous laissons une consigne simple aux équipes.' },
      { t: 'La chambre de l’aîné, partie intacte et revenue trouée', x: 'Situation type en maison : l’enfant étudie ailleurs, sa chambre ferme de septembre à juin. Couette en plumes, tapis, blouson à col de fourrure. Au retour, tout est à revoir. Nous traitons la pièce entière, plinthes et sommier inclus, et les textiles suivent leur propre circuit de nettoyage.' },
      { t: 'Le stand de fruits secs', x: 'Situation type d’un commerçant : la marchandise voyage entre un véhicule, une réserve et l’étal. Le foyer peut être à n’importe laquelle des trois étapes. Nous inspectons la chaîne entière, isolons les caisses suspectes et organisons le traitement entre deux jours de vente.' },
    ],
  },
  quiPaie: {
    titre: 'Qui doit payer le traitement des mites à Fontenay-sous-Bois ? Tour, maison ou bureau',
    paras: [
      '**En habitat collectif.** Chez vous, pour vos denrées et vos habits, la dépense est la vôtre. Si plusieurs étages sont atteints ou si l’origine est dans une gaine, un local ou des combles, alertez le **bailleur** ou le **syndic** avec la liste des appartements. Le traitement des parties communes fait partie des charges qu’un propriétaire peut ensuite répercuter sur ses locataires.',
      '**En maison.** Le propriétaire qui occupe son pavillon règle la note, du garage au grenier. S’il le loue, il doit l’avoir remis exempt de nuisibles et de parasites, selon la loi du 6 juillet 1989 ; **service-public.fr** range cette exigence dans la définition du logement décent. Des combles pleins de plumes ou une moquette infestée avant l’arrivée du locataire lui reviennent donc.',
      '**Au travail.** Dans un bureau ou un hôtel, l’exploitant s’en occupe ; le contrat de bail commercial précise ce qui revient au propriétaire des murs. Conservez nos comptes rendus, ils servent à répartir les frais. Pour un logement, le raisonnement complet est dans notre dossier [locataire, propriétaire, syndic : à qui la facture ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’habite aux Larris et j’ai des mites alimentaires : dois-je prévenir le bailleur ?', a: 'Oui, si des voisins en ont aussi ou si vous n’avez trouvé aucun paquet infesté chez vous. Joignez les dates et les étages concernés. Si votre tri a révélé un foyer dans votre placard, commencez par faire traiter votre cuisine, puis surveillez pendant un mois.' },
    { q: 'Quel budget prévoir pour un pavillon fontenaysien avec garage et grenier ?', a: 'Une seule pièce débute à **120 € TTC**. Dès que le garage, la cuisine et les combles entrent en jeu, nous préférons un devis gratuit après photos : vous évitez de payer pour une surface qui n’a pas besoin de traitement. Le [détail des prix](/tarifs/mites) est en ligne.' },
    { q: 'Les mites aiment-elles les caves humides de Fontenay ?', a: 'Ce n’est pas l’humidité qui les fait venir, c’est ce que vous y laissez. Une cave vide n’intéresse aucune des deux espèces. La même cave avec un vieux tapis de laine, un sac de graines ou des manteaux sous plastique devient un foyer discret, à inspecter en priorité.' },
    { q: 'Que faire d’un sac de lentilles acheté au marché où quelque chose bouge ?', a: 'Fermez-le dans un second sac, sortez-le et vérifiez ses voisins d’étagère. Tout ce qui bouge n’est pas une mite : un petit coléoptère au museau allongé est un charançon. Photographiez-le avant de jeter, l’outil [identifier un nuisible](/identifier-nuisible) vous aidera.' },
    { q: 'Traitez-vous les bureaux du Val de Fontenay en dehors des heures de travail ?', a: 'Oui, le soir ou le week-end, sans majoration. Nous fixons avec vous les étages, les badges et les salles à neutraliser. Un compte rendu est remis au responsable du site, avec les consignes à afficher près des machines et des cuisines partagées.' },
    { q: 'Un hôtel peut-il faire inspecter seulement quelques chambres ?', a: 'C’est même la bonne façon de commencer : la chambre signalée, ses deux voisines, celles du dessus et du dessous, puis la lingerie. Le résultat dit s’il faut élargir. Les couvertures en laine et les tapis sont contrôlés avant la literie.' },
    { q: 'Mes combles de Fontenay-Bois abritaient un nid : combien de temps les mites peuvent-elles en vivre ?', a: 'Tant qu’il reste des plumes et des débris, donc longtemps. Une fois les oiseaux partis pour de bon, le nid doit être retiré et l’endroit aspiré. Nous regardons si des larves ont déjà gagné la laine d’isolation, un tapis stocké ou les pièces du dessous.' },
    { q: 'Le coussin de noyaux ou de blé que je chauffe au micro-ondes peut-il être infesté ?', a: 'Oui pour le blé et les graines, si la housse a un accroc ou s’il n’a pas servi depuis des mois. Secouez-le près de votre oreille et regardez les coutures : de la poudre ou des fils sont mauvais signe. Dans le doute, emballez-le et mettez-le au congélateur avec vos graines suspectes.' },
    { q: 'Pourquoi les papillons de ma cuisine apparaissent-ils toujours en fin de journée ?', a: 'La mite alimentaire est plus active quand la lumière baisse, et votre plafonnier fait le reste. C’est pratique : observez d’où ils partent, porte du placard fermée puis ouverte. Une vidéo de quelques secondes nous aide autant qu’une photo.' },
    { q: 'Combien de générations peut-il y avoir en un an ?', a: 'Comptez vous-même : un cycle peut tenir en **25 jours** quand tout est favorable, il est plus couramment d’une cinquantaine de jours, et il s’allonge jusqu’à 300 dans le froid. Dans une cuisine chauffée, plusieurs générations se succèdent donc entre deux grands ménages.' },
    { q: 'J’ai mis tous mes aliments en bocaux et je vois encore des chenilles : pourquoi ?', a: 'Parce que l’une d’elles mangeait ailleurs, ou parce qu’un bocal contient déjà des œufs. Regardez chaque pot à la lumière : fils sous le couvercle, farine collée au verre. Ensuite seulement, cherchez hors cuisine : bouquet séché, gamelle, sac de randonnée.' },
    { q: 'Les mites attaquent-elles les vêtements en coton ou en synthétique ?', a: 'Leurs larves ne digèrent que des fibres d’origine animale. Un mélange laine et acrylique peut être entamé pour sa part de laine, et un coton taché de sueur parfois abîmé au passage. Un jean ou un maillot de sport troué oriente vers l’usure, le tambour du lave-linge ou un autre insecte.' },
    { q: 'Faut-il laver tout le linge de la maison ?', a: 'Non, seulement la laine, la soie, la plume et le cuir qui se trouvaient près du foyer, plus ce qui était sale. Le linge de coton porté chaque semaine peut rester en place. Commencez par les pièces oubliées, pas par celles que vous mettez tous les jours.' },
    { q: 'À quelle température laver un pull contaminé ?', a: 'Aussi chaud que l’étiquette le permet, et le sèche-linge aide si la matière le tolère. Une laine fine rétrécit ; pour elle, il reste le nettoyage à sec ou le froid prolongé. Une housse étanche accueille ensuite le vêtement propre, le temps que la penderie soit traitée.' },
    { q: 'Y a-t-il un moment de l’année où le traitement marche mieux ?', a: 'Le meilleur moment est celui où vous les voyez. Attendre l’été ou l’hiver ne change rien dans un logement chauffé. Pour une penderie, un rendez-vous au changement de garde-robe est commode, car les tiroirs sont déjà vidés et les textiles triés.' },
    { q: 'L’insecticide risque-t-il de toucher mon chat ou mon poisson ?', a: 'Prévenez-nous dès l’appel. Les animaux restent dans une autre pièce pendant l’application, l’aquarium est couvert, puis on aère. Si vous préférez éviter tout produit, nous étudions une solution par aspiration, vapeur et froid.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'Aucune transmission n’est connue, ni pour l’espèce des placards ni pour celle des penderies, et aucune ne pique. Des réactions allergiques sont possibles avec la mite des vêtements. Si vous toussez ou si votre peau réagit, parlez-en à un médecin plutôt qu’à nous.' },
    { q: 'Quelles villes autour de Fontenay-sous-Bois couvrez-vous contre les mites ?', a: 'Celles qui la bordent : [Vincennes](/mites/vincennes), [Montreuil](/mites/montreuil), [Rosny-sous-Bois](/mites/rosny-sous-bois), [Neuilly-Plaisance](/mites/neuilly-plaisance), [Le Perreux-sur-Marne](/mites/le-perreux-sur-marne) et [Nogent-sur-Marne](/mites/nogent-sur-marne). La page [traitement des mites](/services/mites) présente notre méthode pour toute l’Île-de-France.' },
    { q: 'Pouvez-vous me conseiller au téléphone avant de venir ?', a: 'Oui, et c’est gratuit. Au **07 68 07 72 19**, un professionnel vous dit quel insecte vous avez probablement, ce qu’il faut mettre de côté et si une visite se justifie. S’il ne s’agit pas de mites, vous le saurez avant d’avoir dépensé quoi que ce soit.' },
    { q: 'Que se passe-t-il si vous ne trouvez pas le foyer du premier coup ?', a: 'Nous vous le disons, et nous plaçons des pièges pour resserrer la zone. Les captures montrent la pièce la plus active, ce qui oriente l’étape suivante. Une infestation dont on ne voit pas la source se règle par élimination, comme une panne : pièce après pièce.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Fontenay-sous-Bois', 'quartiers, habitat et logement, Val de Fontenay, RER'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites à Fontenay-sous-Bois (94120) : les 7 réponses que l’on cherche en premier',
      points: [
        '**Laquelle ?** Papillon bicolore en cuisine, papillon doré près de la laine.',
        '**D’où ?** D’un aliment sec, d’un sac de croquettes, d’un tapis ou d’un nid abandonné.',
        '**Combien ?** Dès 120 € TTC pour une pièce, devis gratuit au-delà ([prix détaillés](/tarifs/mites)).',
        '**Comment ?** Retrait du foyer, aspiration, vapeur sèche, froid, insecticide en dernier.',
        '**Quand ?** Tous les jours, soir et week-end au même tarif, urgences comprises.',
        '**Et si elles reviennent ?** La garantie d’un an s’applique.',
        '**Un traitement pour qui ?** Locataires, propriétaires, bailleurs, commerces, hôtels et bureaux.',
      ],
    },
    barometre: 'Chaque durée et chaque taille indiquée ici peut être vérifiée dans les sources en fin de page. Pour creuser un seul sujet, choisissez [la mite alimentaire, de l’achat au cocon](/blog/mites-alimentaires-cuisine) ou [les mites des vêtements expliquées](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez capturé la bête mais vous hésitez toujours ? Confrontez-la à [nos deux portraits comparés](/blog/mites-alimentaires-ou-mites-des-vetements-difference), puis envoyez-nous votre conclusion : nous la confirmons ou nous la corrigeons.',
    methodes: {
      titre: 'Vapeur, aspiration, froid ou insecticide : quel traitement pour quel logement fontenaysien ?',
      intro: 'La surface, le chauffage et les matériaux varient du simple au triple entre un studio des Larris et une maison de Fontenay-Bois. L’ordre des opérations, lui, reste le même.',
      items: [
        { t: 'Première étape : retirer', x: 'Un foyer sorti du logement ne produit plus rien. Sacs fermés sur place, transport direct vers le conteneur, étagère passée à l’aspirateur jusque dans les trous de taquets. C’est la partie la moins spectaculaire et la plus rentable.' },
        { t: 'Deuxième étape : chauffer', x: 'La vapeur sèche convient aux cuisines stratifiées, au carrelage, aux canapés et aux tapis qui supportent la chaleur. Elle agit au contact, pas à distance : la buse doit parcourir chaque joint.' },
        { t: 'Troisième étape : atteindre les vides', x: 'Double cloison, dessous d’escalier, arrière de cuisine : quand un cocon est hors de portée, un technicien Certibiocide applique un insecticide en quantité limitée, dans la cavité et nulle part ailleurs.' },
        { t: 'Le cas à part des étoffes', x: 'Un lainage ne se pulvérise pas. Selon l’étiquette : machine, pressing, ou congélateur pendant au moins deux semaines entre −18 et −20 °C, sac parfaitement clos.' },
        { t: 'Dernière étape : compter', x: 'Les pièges à phéromones donnent un nombre par semaine. S’il descend à zéro et y reste, l’affaire est close. Ils n’attrapent que des mâles : utiles pour savoir, inutiles pour éradiquer.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui connaît les contrastes de Fontenay-sous-Bois',
      items: [
        { t: 'De la tour au pavillon', x: 'Le même technicien sait lire une colonne d’immeuble et un plan de maison. La méthode s’ajuste, le prix aussi.' },
        { t: 'Un tarif posé avant la visite', x: 'Vos photos, nos questions, un montant. Rien ne s’ajoute en arrivant devant votre porte.' },
        { t: 'Des créneaux larges', x: 'Avant le bureau, après le dîner, un dimanche de marché : le planning est ouvert toute la semaine, au même prix.' },
        { t: 'Des interlocuteurs multiples', x: 'Gardien, bailleur, directeur d’hôtel, responsable de site : nous transmettons à chacun le document qui le concerne.' },
        { t: 'Le produit en dernier recours', x: 'Retirer, aspirer, chauffer, refroidir : l’insecticide n’intervient que là où ces gestes n’arrivent pas.' },
        { t: 'Un an derrière nous', x: 'La garantie vous permet de rappeler sans négocier, et la voiture peut rester anonyme si vous tenez à la discrétion.' },
      ],
    },
    attente: {
      titre: 'Mites repérées à Fontenay-sous-Bois : préparer la visite sans effacer les traces',
      faire: [
        'Tracer un petit **plan du logement** avec une croix par papillon vu.',
        'Sortir les **croquettes et graines** du garage pour les examiner dehors.',
        'Fermer la porte de la **pièce la moins utilisée**.',
        'Garder l’**emballage** de l’aliment infesté, vidé et photographié.',
        'Interroger les **voisins** de la même colonne d’immeuble.',
      ],
      eviter: [
        'Nettoyer à grande eau les **étagères en aggloméré**, qui gonflent et se fendent.',
        'Donner un paquet douteux aux **oiseaux du jardin**.',
        'Déplacer un tapis infesté d’une **pièce à l’autre**.',
        'Acheter des **pièges** en pensant qu’ils arrêteront la ponte.',
        'Boucher une fente où vous avez vu entrer une **larve**.',
      ],
      note: 'De petits coléoptères ronds près des fenêtres au printemps, des larves à poils sous le lit ? Vous êtes sur la mauvaise page : direction [anthrènes à Fontenay-sous-Bois](/anthrenes/fontenay-sous-bois).',
    },
    tarifsIntro: 'Studio, maison sur trois niveaux ou étage de bureaux : à Fontenay-sous-Bois, le prix suit la surface à traiter et le nombre de foyers. La base est la même pour tous, le reste se décide sur photos et vous est écrit noir sur blanc.',
    garantie: {
      titre: 'Garantie d’un an sur le traitement anti-mites à Fontenay-sous-Bois : comment ça marche',
      paras: [
        'La première quinzaine est trompeuse. Des adultes sortis de cocons invisibles continuent d’apparaître alors que plus rien ne se nourrit. Le bon indicateur, ce sont les **chenilles** : aucune nouvelle larve, aucun nouveau fil dans les denrées, et vous êtes sur la bonne pente.',
        'Si l’inverse se produit, un message suffit. Dans les **douze mois**, nous revenons examiner ce qui a pu nous échapper, étage voisin ou garage compris, et nous refaisons un traitement si besoin. Un nouvel achat contaminé n’est pas un échec du premier passage, mais nous vous aidons aussi à le repérer.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels, commerces de Fontenay-sous-Bois : des mites qui coûtent cher',
      intro: 'Le Val de Fontenay est présenté par Wikipédia comme le premier pôle tertiaire de l’Est parisien. On y mange, on y dort, on y travaille : une infestation s’y remarque vite.',
      items: [
        { t: 'Hôtels', x: 'Une cliente trouve un trou dans son gilet, un avis paraît le lendemain. Nous inspectons par grappes de chambres, traitons entre deux occupations et gardons un historique par numéro.' },
        { t: 'Restaurants d’entreprise et cuisines', x: 'Contrôle des réserves sèches et des monte-charges. Le règlement (CE) n° 852/2004 demande des procédures adaptées contre les nuisibles : notre fiche de passage s’ajoute à votre classeur d’hygiène.' },
        { t: 'Sièges et plateaux de bureaux', x: 'Distributeurs, tiroirs, moquettes, fauteuils en feutre de laine : tournée en soirée, zones balisées, consignes affichables le lendemain matin.' },
        { t: 'Commerçants du marché et du centre', x: 'Semences, épices, farines, textiles : nous suivons la marchandise, du véhicule à la réserve, sur devis ([notre offre professionnelle](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes contre les mites, adaptées aux logements fontenaysiens',
      items: [
        { t: 'En tour : poser une moustiquaire à la cuisine', x: 'Elle coupe la route aux papillons des étages voisins pendant les mois où tout le monde ouvre. Vérifiez aussi le joint autour des tuyaux.' },
        { t: 'En pavillon : un seul lieu de réserve', x: 'Regroupez croquettes, graines et stocks dans des bacs à couvercle, au même endroit. Trois réserves éparpillées, ce sont trois foyers possibles.' },
        { t: 'Dans les chambres fermées : y entrer', x: 'Une fois par mois, on ouvre les volets, on secoue la couette, on passe l’aspirateur au bord des murs. La larve ne supporte pas le dérangement.' },
        { t: 'Au bureau : une boîte à nom', x: 'Un tiroir à biscuits devient une boîte rigide, étiquetée, vidée le vendredi. Le geste prend trente secondes et protège tout l’étage.' },
        { t: 'Partout : dater ses paquets', x: 'Un feutre près du placard, une date d’ouverture sur le sachet. Passé trois mois, on le finit ou on le jette.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Fontenay-sous-Bois : particuliers et entreprises, même ligne',
      paras: [
        'Une chenille dans une assiette servie, un groupe attendu à l’hôtel, une penderie entière menacée la veille d’un départ : dites-nous ce qui presse, nous réorganisons la tournée en fonction. L’**urgence** se traite sept jours sur sept et le tarif du week-end est celui de la semaine.',
        'Composez le **07 68 07 72 19** ou ouvrez WhatsApp. L’**exterminateur** qui vous répond vous donne les premiers gestes, confirme le prix et note votre adresse, votre étage et le code de l’entrée.',
      ],
    },
    mairieNote: 'Inutile d’attendre un traitement de la **mairie de Fontenay-sous-Bois** pour des mites dans un logement : c’est une affaire entre l’occupant, le **bailleur** et le **syndic**. Signalez-lui en revanche un immeuble laissé sans entretien ou un local plein de déchets qui attire les insectes.',
  },
}

export default fiche
