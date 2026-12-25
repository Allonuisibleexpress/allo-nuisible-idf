// Mites à Ivry-sur-Seine (25/12/2026). Angle : ce qui entre dans le logement (cartons, meubles, paquets) et ce qui y reste.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ivry-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94041', 'Ivry-sur-Seine')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un carton de déménagement, un tapis récupéré, un sachet de noix entamé : les mites arrivent à Ivry-sur-Seine dans nos affaires, bien avant qu’on les voie voler. Cuisine ou penderie, nous remontons jusqu’à l’objet qui les a fait entrer, puis nous traitons la pièce.',
  societe: {
    titre: 'Mites à Ivry-sur-Seine (94200) : une société de désinsectisation qui remonte à la source',
    paras: [
      'Chez les Ivryens, **87,9 % des logements sont des appartements** (Wikipédia). On y emménage, on en repart, on y monte des courses et des meubles de famille. C’est ce mouvement qui nous intéresse, car une mite s’installe rarement par hasard : quelque chose l’a transportée. Notre **société de désinsectisation** commence donc par une question simple, « qu’est-ce qui est entré chez vous récemment ? », et la réponse fait gagner un temps précieux au **traitement**, qui vise alors le bon meuble.',
      'Si l’objet suspect se mange, nous pensons à la **mite alimentaire**, dont les chenilles grandissent dans la semoule, les amandes, le chocolat ou la nourriture du chat. S’il est en laine, en soie, en cuir ou en plumes, la piste mène à la **mite des vêtements**. Les deux papillons se ressemblent de loin, mais ils ne partagent rien : ni le menu, ni la cachette, ni la façon de s’en débarrasser.',
      'Notre base de **Saint-Maurice** se trouve de l’autre côté de la Seine. Un technicien **Certibiocide** peut passer en semaine, le soir ou le dimanche, au même tarif. Il vérifie aussi que vous n’avez pas affaire à un autre amateur de lainages, traité sur notre page [anthrènes à Ivry-sur-Seine](/anthrenes/ivry-sur-seine), ni à des insectes qui courent la nuit sur le carrelage, décrits sur la page [cafards à Ivry-sur-Seine](/cafards/ivry-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '10 641 hab./km²', texte: 'c’est la densité d’Ivry-sur-Seine, avec 65 064 habitants sur 6,11 km² : ici, la cuisine du voisin commence derrière la cloison.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'la longueur de la chenille de mite alimentaire quand elle abandonne le paquet pour grimper vers le plafond.', source: WIKI_PLODIA },
    { valeur: '−18 °C, 4 jours', texte: 'le séjour au congélateur conseillé par l’université du Kentucky pour un petit sac de graines douteux.', source: UKY_612 },
    { valeur: '40 à 50 œufs', texte: 'déposés par une mite des vêtements sur un lainage : une seule écharpe oubliée peut nourrir toute la génération suivante.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Des terrasses de Renaudie aux quais de Seine : par où les mites entrent à Ivry',
    intro: 'Six quartiers composent la ville, du **Petit-Ivry** à **Ivry-Port**. Chacun a sa manière de loger les gens, donc sa manière de loger les mites. Voici les pistes que nous suivons en premier, adresse par adresse.',
    zones: [
      {
        nom: 'Le centre-ville et ses immeubles en étoile',
        texte: 'Les logements dessinés dans les années 1970 par Jean Renaudie et Renée Gailhoustet ont des angles aigus, des recoins et des **terrasses plantées**. Un placard d’angle est un endroit où un paquet glisse et disparaît. Une terrasse donne envie de nourrir les mésanges, et le sac de **graines** hiverne dans la cuisine : c’est l’un des mets préférés de la mite alimentaire. Nous sondons ces recoins à la lampe avant de toucher au reste.',
        photo: photoVille('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'La mairie d’Ivry-sur-Seine devant les immeubles anguleux du centre rénové', 'Le **centre-ville d’Ivry** : dans un appartement plein d’angles, un paquet tombé derrière un meuble peut nourrir des mites pendant des mois.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'Ivry Confluences, le quartier où l’on emménage',
        texte: 'Entre les voies ferrées et le fleuve, le projet lancé en **2008** fait sortir de terre des immeubles neufs autour de la **place Gambetta**. Un appartement neuf n’a pas de mites. Les cartons qui y arrivent, si : le tapis de l’ancien logement, les bocaux mal vissés, le manteau resté deux ans sous housse. Quand des papillons apparaissent dans une résidence récente, nous ouvrons donc d’abord ce qui n’a jamais été déballé.',
        photo: photoVille('ivry-sur-seine', 'ivry-confluences.jpg', 'Façades neuves d’Ivry Confluences aux abords de la place Gambetta', '**Ivry Confluences** : dans un immeuble récent, ce sont les affaires du déménagement qui apportent les mites, pas les murs.', 'Guillaume70', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ivry_Confluences_Fabien_Gambetta.jpg'),
      },
      {
        nom: 'Les immeubles de brique de l’Insurrection, à Ivry-Port',
        texte: 'Les **habitations à bon marché** de l’Insurrection rappellent un Ivry plus ancien, avec des parquets, des plinthes et des placards qui ont vécu. Le bois a du jeu, et une chenille de mite alimentaire prête à tisser son cocon se glisse dans la moindre rainure. Laver l’étagère ne l’atteint pas. Dans ce bâti, l’aspiration des joints et la vapeur sèche comptent davantage que le chiffon.',
        photo: photoVille('ivry-sur-seine', 'hbm-insurrection.jpg', 'Grille d’entrée entre deux immeubles de brique des habitations de l’Insurrection', 'Les **habitations de l’Insurrection** : dans les boiseries anciennes, les cocons de mites se logent là où l’éponge ne passe pas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_Insurrection_-_Ivry-sur-Seine_(FR94)_-_2021-01-17_-_9.jpg'),
      },
      {
        nom: 'Les sentiers pavillonnaires',
        texte: 'La maison individuelle est l’exception à Ivry : **6,4 % des logements**. On la trouve au bord de sentiers comme celui des **Herbeuses** ou des **Œillets**. Elle a ce que l’appartement n’a pas, un toit à soi et parfois un nid abandonné sous les tuiles. Or les plumes nourrissent les chenilles de la mite des vêtements. Des trous dans les pulls de la chambre du haut ? Nous regardons au-dessus du plafond, pas seulement dans l’armoire.',
        photo: photoVille('ivry-sur-seine', 'sentier-des-herbeuses.jpg', 'Pavés, murs et pavillons le long du sentier des Herbeuses à Ivry-sur-Seine', 'Le **sentier des Herbeuses** : sous le toit d’un pavillon, un vieux nid peut entretenir des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Herbeuses_-_Ivry-sur-Seine_(FR94)_-_2021-03-09_-_1.jpg'),
      },
      {
        nom: 'Le plateau, le fort et les caves profondes',
        texte: 'Vers Villejuif et le Kremlin-Bicêtre, le sous-sol garde la mémoire des **carrières de calcaire** exploitées jusqu’au début du XXe siècle, et les caves servent de débarras. Un tapis descendu « en attendant » y reste dans le noir, sans que personne le secoue. C’est exactement ce que cherche la mite des vêtements. Autour du **fort d’Ivry**, nous demandons la clé de la cave avant de conclure sur une penderie.',
        photo: photoVille('ivry-sur-seine', 'promenade-du-fort.jpg', 'Pelouse inclinée, bancs et grands arbres sur la promenade du Fort à Ivry', 'La **promenade du Fort** : sur le plateau, les tapis descendus à la cave sont la première piste contre les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Fort_-_Ivry-sur-Seine_(FR94)_-_2021-03-09_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelles mites avez-vous ramenées à Ivry-sur-Seine ? Les reconnaître en images',
    intro: 'Deux espèces, quatre images. Comparez avec ce que vous avez sous les yeux, sans vous fier à la taille seule : les deux papillons tiennent sur l’ongle du petit doigt.',
    items: [
      {
        nom: 'Le papillon du garde-manger',
        texte: 'Les entomologistes l’appellent **Plodia interpunctella**. Son dos semble trempé dans deux pots de peinture : **gris pâle près de la tête**, **cuivre vers la queue**. Il ne touche pas à vos biscuits, mais sa ponte, si : jusqu’à **300 œufs** laissés sur la nourriture ou tout près. Il lui faut environ **20 °C** pour sortir du cocon, une température que nos cuisines offrent en toute saison.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : la frontière entre gris et cuivre se voit à l’œil nu.' },
      },
      {
        nom: 'Le cadavre qui parle encore',
        texte: 'Une mite morte dans un plafonnier ou au bord d’une fenêtre n’est pas une bonne nouvelle, c’est un indice. Même poussiéreuses, ses ailes gardent leurs **deux teintes**. Relevez l’endroit, puis cherchez autour des grains **agglutinés par de la soie** et de petites chenilles pâles, parfois teintées de rose. Plus les insectes sont abondants, rappelle l’université du Kentucky, plus l’infestation est ancienne.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : l’endroit où on la ramasse oriente la recherche du paquet infesté.' },
      },
      {
        nom: 'La discrète de l’armoire',
        texte: 'Couleur paille, **7 à 10 mm**, elle **déteste la lumière**. Allumez la chambre et elle file dans un pli au lieu de tourner autour de l’ampoule. Comme elle ne mange plus une fois adulte, l’écraser ne protège aucun pull. Ce qu’il faut trouver, c’est le lainage tranquille où ses petits se nourrissent, à l’écart des vêtements que vous portez chaque semaine.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet doré, aucune tache, et la fuite vers l’ombre.' },
      },
      {
        nom: 'La trace sur le tissu',
        texte: 'Le col, le revers, la couture d’une poche : les larves s’attaquent d’abord aux zones qui gardent un peu de **transpiration**. Elles y laissent des creux irréguliers, des **fourreaux ou des plaques de soie** et des grains de la même teinte que l’étoffe. Si vous trouvez à la place des peaux vides et poilues, sans un fil de soie, ce n’est plus une mite mais un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine rongée** : les petits grains sombres sont les crottes des larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Déménagement, cave, récupération : comment les mites voyagent jusqu’à Ivry',
    paras: [
      'Prenons un appartement de deux pièces, près du métro **Mairie d’Ivry**. Les occupants arrivent avec quinze cartons, en ouvrent dix et rangent les autres au fond du placard de l’entrée. Dans l’un d’eux, une couverture de laine et un bonnet. Rien ne se passe pendant des mois, parce que la mite des vêtements prend son temps : son cycle va d’**un mois à deux ans**. Le jour où un pull du salon est troué, personne ne pense plus au carton. Nous, si.',
      'La **récupération** est l’autre grande porte d’entrée. Un fauteuil en laine, un kilim, un coussin de plumes donnés par un proche peuvent abriter des œufs que l’on ne distingue pas. Il ne s’agit pas de renoncer à la seconde main : un tapis se contrôle sur l’envers, un vêtement passe au **lavage à chaud** ou au **nettoyage à sec** avant de rejoindre les autres. Le mal vient de ce qu’on installe d’abord et qu’on regarde ensuite.',
      'Côté cuisine, le voyage est plus court. Il va du magasin au placard, et le paquet peut être touché avant même d’être en rayon. Les **farines grossières**, les fruits secs, les légumineuses, le thé, le cacao et les pâtes sont tous concernés. Une petite cuisine oblige à empiler, et ce qui est au fond n’est plus jamais inspecté. Passer ses réserves en **bocaux** n’efface pas une infestation en cours, mais cela empêche un sachet malade de contaminer tous les autres.',
      'Enfin, le papillon voyage par ses propres moyens. Dans une ville de plus de **10 000 habitants au km²**, une fenêtre ouverte, une porte palière ou un conduit suffisent à le faire passer d’un foyer à l’autre. C’est pour cette raison qu’une cuisine irréprochable peut avoir des mites, et qu’il n’y a aucune honte à en parler à ses voisins. Deux logements examinés ensemble donnent une réponse que deux logements séparés cherchent longtemps.',
    ],
  },
  intervention: {
    titre: 'Se débarrasser des mites à Ivry-sur-Seine (94200) : le déroulé de notre traitement',
    etapes: [
      { t: 'Vous racontez, nous identifions', x: 'Une photo sur WhatsApp et quelques mots : quelle pièce, depuis quand, quel objet est arrivé récemment. Nous nommons l’insecte et nous vous donnons un prix, **dès 120 € TTC pour une pièce**. Le logement entier et les locaux professionnels font l’objet d’un devis gratuit ([détail des tarifs](/tarifs/mites)).' },
      { t: 'Nous refaisons le trajet de la mite', x: 'Le technicien part du papillon ou du trou et recule : paquets ouverts, tiroirs du bas, meuble chiné, carton jamais déballé, cave. Il écarte les pièces saines pour ne pas traiter un appartement entier quand un seul placard est en cause.' },
      { t: 'Nous traitons le foyer, puis ses abords', x: 'Les rainures et les charnières passent à l’**aspirateur**, puis à la **vapeur sèche** si le support l’accepte. Les textiles délicats sont orientés vers le **froid**. Si des larves se sont dispersées, un **insecticide** est déposé dans les fentes, en quantité mesurée, loin des denrées, du linge et de la literie.' },
      { t: 'Nous vérifions que rien ne revient', x: 'Un **piège à phéromones** reste en place comme témoin. Il attire les mâles d’une espèce donnée et renseigne sur l’activité qui subsiste. Notre **garantie d’un an** prévoit un autre passage si besoin, et une attestation peut être remise à votre bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Ivry-sur-Seine (94200) : cinq histoires types, de l’origine au traitement',
    cas: [
      { t: 'Le carton que personne n’avait ouvert', x: 'Situation type après un emménagement : des papillons dorés dans l’entrée, aucun trou dans la penderie. La source est une caisse de linge ancien posée au sol. Le contenu est trié, lavé à chaud ou envoyé au pressing, puis nous aspirons et traitons le placard où elle attendait.' },
      { t: 'Le tapis reçu en cadeau', x: 'Posé dans le salon, il perd ses fibres le long du mur, là où le canapé le recouvre. Imaginons qu’il ait une vraie valeur : nous contrôlons l’envers, nous traitons par la vapeur ou par le froid selon la teinture, et nous inspectons le parquet en dessous.' },
      { t: 'Les graines des mésanges', x: 'Une terrasse du centre, une mangeoire, un sac de cinq kilos au pied du réfrigérateur. Les papillons viennent de là, alors que tous les placards ont été vidés. On évacue le sac, on aspire autour et on range la réserve suivante dans un seau fermé, hors de la cuisine.' },
      { t: 'Une cuisine impeccable, une gaine partagée', x: 'Imaginons deux appartements qui partagent une gaine. L’un a tout mis en bocaux, l’autre stocke en gros. Nous proposons d’examiner les deux le même jour, avec l’accord de chacun, et de prévenir le gestionnaire si la gaine sert de passage.' },
      { t: 'La cuisine collective ou le commerce de quartier', x: 'Un lot de riz infesté dans une réserve oblige à tout contrôler. Nous aidons à isoler les sacs, traitons les rayonnages vides et les angles, posons des pièges témoins et rédigeons un compte rendu pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire ou bailleur à Ivry : à qui revient la note du traitement anti-mites ?',
    paras: [
      'À Ivry-sur-Seine, **30,6 % des habitants sont propriétaires** de leur logement (Wikipédia, 2019). La question du payeur se pose donc à une grande partie de la ville. La règle de bon sens : des mites arrivées avec vos paquets ou vos affaires sont à votre charge, au même titre que l’entretien de votre logement.',
      'Il en va autrement quand le locataire découvre l’infestation **en entrant dans les lieux**. L’article 6 de la loi du 6 juillet 1989 exige un logement remis sans espèces nuisibles ni parasites, et les critères de décence publiés par service-public.fr vont dans le même sens. Faites inscrire le constat à l’état des lieux, joignez des photos et envoyez un courrier au bailleur, y compris s’il s’agit d’un organisme HLM.',
      'Quand la source est **commune**, nid sous la toiture ou local où traînent des denrées, c’est au syndic ou au bailleur de mandater le traitement. La dépense de désinsectisation de ces espaces peut ensuite figurer dans les charges récupérables. Notre article explique [qui paie quoi en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je viens d’emménager à Ivry Confluences et je vois déjà des mites : l’immeuble est-il en cause ?', a: 'C’est peu probable dans un bâtiment neuf. Commencez par vos cartons, surtout ceux qui contiennent de la laine, des provisions sèches ou un tapis. Si des papillons sortent d’un placard livré avec le logement, photographiez-le et prévenez le bailleur ou le promoteur.' },
    { q: 'Peut-on acheter un tapis d’occasion sans ramener des mites ?', a: 'Oui, en le regardant avant de le poser. Retournez-le, suivez les bords, cherchez des zones pelées, des fils de soie ou des grains de la couleur du poil. En cas de doute, laissez-le emballé et envoyez-nous une photo : il vaut mieux attendre deux jours que traiter un salon.' },
    { q: 'Quel est le prix d’une intervention contre les mites à Ivry-sur-Seine ?', a: '**120 € TTC au départ**, pour une cuisine ou une penderie. Un appartement complet, une maison ou une réserve professionnelle demandent un devis, gratuit et établi sur photos. Tout est expliqué sur la page [prix du traitement contre les mites](/tarifs/mites).' },
    { q: 'Les terrasses plantées du centre-ville attirent-elles les mites ?', a: 'Les plantes elles-mêmes, non : ni la mite alimentaire ni celle des vêtements ne s’y nourrissent. Ce sont les à-côtés qu’il faut surveiller, sac de graines pour oiseaux, vieux coussins de laine laissés dehors, nid déserté sous une avancée de béton.' },
    { q: 'Ma cave est creusée profond, sur le plateau : les lainages y sont-ils protégés par la fraîcheur ?', a: 'Non. Le frais ralentit l’insecte, il ne l’élimine pas ; il faut au moins deux semaines entre −18 et −20 °C pour traiter un textile par le froid. Une cave offre en plus l’obscurité et la tranquillité. Remontez la laine, ou enfermez-la propre dans un sac étanche.' },
    { q: 'Une mite des vêtements peut-elle manger du coton ou du polyester ?', a: 'Ses larves digèrent des matières animales : laine, soie, plumes, fourrure, feutre, cuir. Un trou dans un tee-shirt en coton a presque à coup sûr une autre cause. Un tissu mélangé avec de la laine, lui, peut être attaqué.' },
    { q: 'J’ai jeté toute ma farine et des papillons volent encore : pourquoi ?', a: 'Parce que les chenilles avaient déjà quitté le paquet. Elles tissent leur cocon plus haut, à la jonction du mur et du plafond, ou dans une fente du meuble. Cherchez aussi un aliment auquel on ne pense pas : tisane, chocolat à cuire, croquettes.' },
    { q: 'Les habitants d’un immeuble HLM d’Ivry doivent-ils prévenir leur bailleur ?', a: 'Oui, dès que plusieurs logements sont touchés ou que les insectes semblent venir d’une partie commune. Un écrit daté avec photos suffit. Pour un paquet de céréales infesté dans une seule cuisine, l’occupant agit de son côté.' },
    { q: 'Comment distinguer une chenille de mite alimentaire d’un asticot ?', a: 'La chenille est blanc cassé, tirant parfois sur le rose, longue de 12 à 14 mm, et elle laisse des fils de soie dans la nourriture. On la voit grimper le long d’un mur quand elle cherche où se transformer. Une photo nette nous suffit pour vous répondre, avant de parler traitement.' },
    { q: 'Les mites sont-elles dangereuses pour la santé ?', a: 'Elles ne piquent pas et aucune maladie transmise n’est connue. La mite des vêtements peut toutefois provoquer des réactions allergiques chez certaines personnes. Un aliment envahi de soie et de crottes se jette, et une question de santé se pose à un médecin ou à un pharmacien.' },
    { q: 'Une bombe insecticide du commerce peut-elle régler le problème ?', a: 'Non. Elle abat les papillons visibles, pas les œufs dans un paquet ni les larves sous un tapis, et elle n’a rien à faire près de la nourriture ou du linge. Le foyer reste actif. Mieux vaut fermer le placard, isoler l’objet suspect et nous appeler.' },
    { q: 'Que valent les boules et les blocs de cèdre dans une armoire ?', a: 'Le cèdre est rarement efficace, selon les entomologistes de l’université du Kentucky. Les vieilles boules au paradichlorobenzène, elles, contiennent une substance écartée des biocides européens en 2008. Aucun de ces produits ne remplace la recherche du lainage infesté.' },
    { q: 'Dois-je vider mes placards avant votre passage ?', a: 'Ne videz pas tout à l’avance : la position des insectes nous guide. Sortez seulement ce qui est manifestement atteint, dans un sac noué. Le technicien vous dira ce qu’il faut dégager pour traiter, étagère par étagère.' },
    { q: 'Peut-on rester dans l’appartement pendant le traitement ?', a: 'Avec l’aspiration et la vapeur, oui, en laissant simplement la pièce libre. Si un insecticide est nécessaire dans les fentes, le technicien vous indique le délai à respecter avant de revenir dans la pièce et de regarnir les étagères.' },
    { q: 'Mon chat vit en appartement : que faire de ses croquettes ?', a: 'Versez-les dans une boîte rigide à joint et ne remplissez jamais sur un ancien fond. Le sac d’origine, même roulé, laisse passer les larves. Si des fils collent les croquettes entre elles, jetez le tout et nettoyez la boîte avant de la réutiliser.' },
    { q: 'Travaillez-vous le soir ou le dimanche à Ivry-sur-Seine ?', a: 'Oui, sept jours sur sept, et le tarif ne change pas. Précisez l’étage, l’accès et la possibilité de stationner. Un véhicule sans inscription peut être demandé si vous préférez la discrétion.' },
    { q: 'Combien de temps une infestation peut-elle passer inaperçue ?', a: 'Longtemps. Pour la mite alimentaire, un cycle typique dure une cinquantaine de jours, et il peut s’étirer sur près d’une année. Pour celle des vêtements, l’écart va d’un mois à deux ans. Voir des papillons signifie donc que la première ponte est loin derrière vous.' },
    { q: 'Quelle différence entre les mites et les anthrènes ?', a: 'La mite est un papillon dont les larves tissent de la soie. L’anthrène est un petit coléoptère rond dont la larve, velue, laisse des peaux vides. Les deux trouent la laine, mais la recherche ne se fait pas aux mêmes endroits. Notre article sur [l’origine des anthrènes](/blog/anthrenes-origine-traitement) vous aide à trancher.' },
    { q: 'Vous déplacez-vous aussi dans les communes qui touchent Ivry ?', a: 'Oui : [Vitry-sur-Seine](/mites/vitry-sur-seine) au sud, [Villejuif](/mites/villejuif) et [Le Kremlin-Bicêtre](/mites/le-kremlin-bicetre) à l’ouest, [Alfortville](/mites/alfortville) et [Charenton-le-Pont](/mites/charenton-le-pont) sur l’autre rive, [Paris 13e](/mites/paris-13) au nord. Notre [service mites](/services/mites) couvre toute la région.' },
    { q: 'Que mettre dans mon message pour obtenir un devis ?', a: 'Une photo de l’insecte ou du dégât, une autre de la pièce, et l’histoire en deux lignes : date des premiers papillons, objet arrivé peu avant, ce que vous avez jeté. Envoyez le tout sur WhatsApp ou téléphonez au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Ivry-sur-Seine', 'quartiers, habitat, Ivry Confluences, carrières'),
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
      titre: 'Mites à Ivry-sur-Seine (94200) : 7 réponses avant de lire la suite',
      points: [
        '**Qui ?** La mite alimentaire en cuisine, la mite des vêtements près des lainages.',
        '**Comment sont-elles entrées ?** Dans un paquet, un carton, un tapis, plus rarement par la fenêtre.',
        '**Qui abîme ?** Les larves ; le papillon ne fait que pondre.',
        '**Combien ?** Dès 120 € TTC pour une pièce, devis gratuit au-delà ([tarifs mites](/tarifs/mites)).',
        '**Avec quoi ?** Aspirateur, vapeur sèche, froid, insecticide dans les fentes si nécessaire.',
        '**Et mes affaires ?** Aucun produit sur la nourriture, le linge ou la literie.',
        '**Quand ?** Tous les jours, **urgence** comprise, sans supplément, avec un an de garantie.',
      ],
    },
    barometre: 'Tous les chiffres sur les mites cités ici viennent d’universités, d’organismes publics ou d’encyclopédies, listés en bas de page. Pour comparer les deux espèces point par point, lisez [mites alimentaires ou mites des vêtements : les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Pas de photo nette, juste un doute ? Passez par notre page [identifier un nuisible](/identifier-nuisible) : quelques images suffisent à écarter les fausses pistes avant de nous écrire.',
    methodes: {
      titre: 'Traitement anti-mites : à chaque objet sa méthode',
      intro: 'Un paquet de riz, un kilim et une étagère vissée au mur n’appellent pas la même réponse. Voici comment nous choisissons, une fois l’origine trouvée.',
      items: [
        { t: 'Pour les rainures : l’aspiration', x: 'Le suceur plat longe les plinthes, les tasseaux et les coulisses de tiroir. Il emporte cocons, œufs et miettes. Nous fermons le sac et le sortons de l’immeuble dans la foulée.' },
        { t: 'Pour les meubles et les tapis solides : la vapeur sèche', x: 'Elle chauffe les joints et l’envers d’un tapis sans détremper. Aucun produit n’est déposé, donc aucune protection ne reste : il faut couvrir toute la surface atteinte.' },
        { t: 'Pour la soie, le cachemire et la fourrure : le froid', x: 'Deux semaines au minimum entre −18 et −20 °C, sous emballage étanche, d’après English Heritage. Nous vous guidons pour l’emballage et pour la durée à tenir.' },
        { t: 'Pour les fentes inaccessibles : l’insecticide', x: 'Application professionnelle et localisée, uniquement si les larves ont gagné les plinthes ou le dos des meubles. L’assiette, le pull et l’oreiller n’en voient jamais une goutte.' },
        { t: 'Pour savoir où l’on en est : le piège', x: 'Son appât imite l’odeur de la femelle et ne trompe que les mâles. Une plaque qui se vide de semaine en semaine nous dit que la source a disparu.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier l’élimination de vos mites à Ivry-sur-Seine',
      items: [
        { t: 'Nous cherchons l’origine', x: 'Sans elle, tout traitement est à refaire. Nous passons plus de temps à enquêter qu’à appliquer.' },
        { t: 'Nous venons d’à côté', x: 'Notre base de Saint-Maurice est à environ quatre kilomètres, sur l’autre rive de la Seine.' },
        { t: 'Nous annonçons le prix avant', x: 'Une photo, une description, un montant. Le week-end n’ajoute rien à la facture.' },
        { t: 'Nous sauvons ce qui peut l’être', x: 'Un tapis de famille mérite mieux que la benne. Nous vous disons quelles pièces se récupèrent et lesquelles sont perdues.' },
        { t: 'Nous sommes certifiés', x: 'Chaque technicien détient le Certibiocide, obligatoire pour utiliser les insecticides professionnels.' },
        { t: 'Nous laissons une trace écrite', x: 'Attestation pour le bailleur, le syndic ou le contrôle d’hygiène, et garantie d’un an sur le traitement.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Ivry : protéger le reste de vos affaires',
      faire: [
        'Laisser **emballé** tout carton ou tapis arrivé récemment.',
        'Isoler l’aliment suspect dans un sac bien **noué**, puis le descendre aux ordures.',
        'Garder **un papillon** ou une larve dans un petit pot fermé.',
        'Laver à chaud ou porter au **pressing** les lainages rangés à côté du vêtement troué.',
        'Faire la **liste** des objets entrés depuis quelques mois.',
      ],
      eviter: [
        'Déplacer un tapis atteint d’une **pièce à l’autre**.',
        'Donner ou déposer sur le trottoir un **fauteuil infesté**.',
        'Pulvériser un aérosol sur les **paquets** ou les pulls.',
        'Refaire des **réserves** avant que le placard soit traité.',
        'Se contenter d’**écraser** les papillons soir après soir.',
      ],
      note: 'Les provisions vous inquiètent plus que la penderie ? Notre dossier sur [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) passe en revue les aliments à contrôler.',
    },
    tarifsIntro: 'Le tarif d’un traitement anti-mites à Ivry-sur-Seine tient à trois choses : l’espèce, la surface à traiter et ce qu’il y a dedans. Une penderie d’un studio et la réserve d’un traiteur ne demandent pas le même travail, et vous connaissez le montant avant de donner votre accord.',
    garantie: {
      titre: 'Et si les mites reviennent à Ivry après notre passage ?',
      paras: [
        'Deux cas se présentent. Soit quelques adultes sortent de cocons déjà formés, et leur nombre décroît : c’est la fin normale de l’histoire. Soit de jeunes larves apparaissent, ce qui veut dire qu’une source nous a échappé ou qu’une nouvelle est entrée avec un achat.',
        'Dans le second cas, notre **garantie d’un an** joue : nous rouvrons l’enquête, nous regardons ce qui a changé et nous reprenons le traitement si besoin. En échange, nous vous demandons de garder les provisions sous couvercle et de nous signaler tout textile ancien arrivé entre-temps.',
      ],
    },
    pros: {
      titre: 'Commerces, hôpital, ateliers : les mites chez les professionnels d’Ivry-sur-Seine',
      intro: 'Entre l’**hôpital Charles-Foix**, les commerces du centre et les activités d’Ivry-Port, les locaux à protéger n’ont rien en commun, sauf l’obligation d’agir vite et de le prouver. Voir aussi notre page [professionnels](/professionnels).',
      items: [
        { t: 'Restauration collective', x: 'Farine, semoule, fruits secs stockés en volume : contrôle des lots, traitement des rayonnages vides et suivi par pièges, dans l’esprit du règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Épiceries et traiteurs', x: 'Nous repérons le lot d’origine, ce qui évite de détruire tout le stock, et nous traitons en dehors des heures de vente.' },
        { t: 'Garde-meubles et entrepôts', x: 'Tapis, feutre, meubles rembourrés : les textiles immobiles sont les plus exposés. Inspection par zone et devis selon la surface.' },
        { t: 'Ateliers de costumes et friperies', x: 'Une pièce infestée contamine le portant. Nous contrôlons les arrivages, les réserves et les moquettes, puis nous fixons une surveillance.' },
      ],
    },
    prevention: {
      titre: 'Garder les mites dehors à Ivry : un sas pour tout ce qui entre',
      items: [
        { t: 'Regarder avant de ranger', x: 'Un paquet percé, un voile de soie collé au plastique, des grains agglutinés : ce produit ne doit pas rejoindre le placard.' },
        { t: 'Transvaser aussitôt', x: 'Riz, farine, noix et thé quittent leur emballage pour un bocal vissé. Ce qui est isolé ne contamine rien.' },
        { t: 'Ouvrir tous les cartons', x: 'Une caisse fermée depuis le déménagement est une boîte noire. Videz-la, lavez les lainages, jetez le carton.' },
        { t: 'Soulever les tapis', x: 'L’aspirateur doit passer sur l’envers et le long des bords, surtout sous les meubles que l’on ne bouge pas.' },
        { t: 'Ranger la laine propre', x: 'Lavée ou nettoyée à sec, puis enfermée dans une housse étanche. Sans trace de sueur, elle attire moins les larves.' },
      ],
    },
    urgence: {
      titre: 'Mites en urgence à Ivry-sur-Seine (94200) : qui appeler, que dire ?',
      paras: [
        'Une chenille dans le petit-déjeuner, un costume troué avant une cérémonie, un stock bloqué la veille d’une livraison : dites-nous simplement ce qui ne peut pas attendre. Nous traitons ces demandes en **urgence**, jours fériés compris.',
        'Un seul numéro, le **07 68 07 72 19**, ou un message WhatsApp avec photo. L’**exterminateur** vous indique d’abord ce qu’il faut isoler, puis il fixe avec vous le créneau et le prix du **traitement**.',
      ],
    },
    mairieNote: 'La **mairie d’Ivry-sur-Seine** n’intervient pas pour des mites dans une cuisine ou une armoire. Son service d’hygiène peut en revanche être alerté si un logement ou un local très dégradé entretient des insectes dans l’immeuble et que le **bailleur** ne réagit pas à vos courriers.',
  },
}

export default fiche
