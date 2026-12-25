// Mites à Boissy-Saint-Léger (25/12/2026). Angle : l’entraînement. Une remise en état, puis une régularité tenue dans la durée ; laine, cuir, feutre et grain, dans la ville du centre d’entraînement de Grosbois.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/boissy-saint-leger.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94004', 'Boissy-Saint-Léger')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un grand ménage de printemps, puis plus rien pendant un an : c’est le rythme qui convient le mieux aux mites. À Boissy-Saint-Léger, où des chevaux s’entraînent chaque saison sur le domaine de Grosbois, nous défendons l’autre méthode : un traitement sérieux au départ, et de petits gestes réguliers ensuite.',
  societe: {
    titre: 'Société de désinsectisation à Boissy-Saint-Léger (94470) : contre les mites, la régularité gagne',
    paras: [
      'On ne prépare pas une course en une matinée, et l’on ne règle pas une infestation de mites avec un seul coup d’éponge, ni avec un traitement que rien ne prolonge. Il y a un temps fort, celui du **traitement**, où l’on supprime le foyer. Il y a ensuite un rythme à prendre : regarder, nettoyer, fermer, recommencer. Notre **société de désinsectisation** se charge du premier et vous transmet le second, sans jargon et sans liste impossible à suivre.',
      'Deux adversaires se présentent, avec des allures différentes. La **mite alimentaire** est rapide : dans une cuisine tiède, son cycle peut tenir en **25 jours**. La **mite des vêtements** est une coureuse de fond, capable d’étirer le sien d’**un mois à deux ans** au milieu des lainages. La première réclame une réaction prompte dans les placards, la seconde une surveillance patiente des penderies et des tapis.',
      'Boissy-Saint-Léger compte **17 325 habitants** sur **8,92 km²** (Insee), entre un vieux bourg, de grands ensembles des années 1960, des pavillons et un domaine de 450 hectares. Nos techniciens **Certibiocide** partent de **Saint-Maurice** et travaillent aussi le week-end. Deux voisins de placard à ne pas confondre avec les mites : l’anthrène, traité sur la page [anthrènes à Boissy-Saint-Léger](/anthrenes/boissy-saint-leger), et la blatte, décrite sur celle des [cafards à Boissy-Saint-Léger](/cafards/boissy-saint-leger).',
    ],
  },
  chiffres: [
    { valeur: '450 hectares', texte: 'la superficie du domaine de Grosbois, acheté en 1962 pour l’entraînement des chevaux de course : un univers de céréales, de cuir, de feutre et de laine, toutes matières qui intéressent une mite ou l’autre.', source: wiki('Château de Grosbois', 'domaine, centre d’entraînement, musée du trot') },
    { valeur: '17 325', texte: 'habitants à Boissy-Saint-Léger, pour 1 943 par km² : une ville aérée, où une maison peut disposer d’un garage, d’un abri et de combles.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'le délai d’éclosion des œufs de mite alimentaire : d’un contrôle à l’autre, une étagère peut changer d’aspect.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'la température autour de laquelle les larves de la mite des vêtements se développent le mieux : penderies chaudes et tapis près d’un radiateur se vérifient en premier.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Boissy-Saint-Léger : le parcours de contrôle, du bourg au domaine',
    intro: 'Chaque secteur a son terrain. Nous l’avons découpé en cinq étapes, avec pour chacune le point à contrôler en premier et l’habitude à prendre ensuite.',
    zones: [
      {
        nom: 'La Haie Griselle, des immeubles autour de la place des Érables',
        texte: 'Au nord de la gare, la **Haie Griselle** a été bâtie dans les années 1960, quand la population de la ville a triplé. L’appartement y concentre provisions et chaleur dans peu de surface. Le **point à contrôler** : le placard le plus proche du four, avec ses fonds de paquets de riz et de semoule. L’**habitude à prendre** : une étagère par semaine, vidée, regardée, essuyée, remise en ordre. En quelques semaines la cuisine entière est passée en revue, sans y consacrer un dimanche.',
        photo: photoVille('boissy-saint-leger', 'haie-griselle-place-des-erables.jpg', 'Immeubles autour de la place des Érables, à la Haie Griselle, à Boissy-Saint-Léger', 'La **place des Érables**, à la Haie Griselle : une étagère de cuisine contrôlée par semaine, et rien n’a le temps de s’installer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_%C3%89rables_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'La Hêtraie et les abords du plan d’eau',
        texte: 'Autre grand ensemble du nord, la **Hêtraie** partage avec sa voisine plus de **4 000 habitants**, des caves et des paliers communs. Le **point à contrôler** : ce qui est descendu en cave, tapis, manteaux, cartons de laine à tricoter. L’**habitude à prendre** : remonter ces affaires une par une, les secouer dehors, décider de leur sort. Une pièce de laine laissée au calme est un foyer possible pour la mite des vêtements ; la même, aérée et brossée, l’est bien moins.',
        photo: photoVille('boissy-saint-leger', 'lac-haie-griselle.jpg', 'Plan d’eau bordé de roseaux et immeubles au nord de Boissy-Saint-Léger', 'Le **plan d’eau** au nord de la ville : dans les immeubles proches, la cave mérite la même attention que la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Haie_Griselle_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Le vieux bourg, de l’église au Piple',
        texte: 'Autour de l’**église Saint-Léger** et du château du **Piple**, les maisons de pierre ont des caves, des soupiraux, et un placard pris dans le mur n’y surprendrait personne. Le **point à contrôler** : le bas de ce placard, où poussières de laine et débris peuvent s’accumuler. L’**habitude à prendre** : glisser l’embout fin de l’aspirateur le long du bois à chaque changement de saison. Pour une boutique du bourg, le même geste s’applique à la réserve et au dessous des rayonnages.',
        photo: photoVille('boissy-saint-leger', 'presbytere.jpg', 'Le presbytère en pierre du vieux bourg de Boissy-Saint-Léger', 'Le **presbytère** : dans les maisons de pierre du bourg, l’aspirateur doit atteindre le fond des placards muraux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Presbyt%C3%A8re_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Les quartiers de pavillons et leurs jardins',
        texte: 'Allée des Vignes, rue Stéphanie : des maisons, des haies, un jardin. Avec elles viennent le garage et l’abri. Le **point à contrôler** : le sac entamé, qu’il s’agisse de **croquettes**, de graines pour oiseaux ou de farine achetée en quantité. L’**habitude à prendre** : verser dans un bidon étanche dès l’ouverture, plutôt que de rouler le haut du sac. Dans les combles, ajoutez un regard par saison pour repérer un nid vide, dont les plumes font vivre la mite des vêtements.',
        photo: photoVille('boissy-saint-leger', 'allee-des-vignes.jpg', 'Pavillon à lucarne et clôture blanche allée des Vignes à Boissy-Saint-Léger', 'L’**allée des Vignes** : dans un pavillon, le sac ouvert du garage passe avant les placards de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Vignes_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Grosbois, ses pistes et les maisons en lisière',
        texte: 'Le **château de Grosbois** abrite un musée du trot, et son domaine un centre d’entraînement. Que vous soyez professionnel du cheval ou cavalier du dimanche, l’équipement réunit plusieurs matières que les larves mangent : couverture de **laine**, tapis de **feutre**, pièces de **cuir**. Le **point à contrôler** : le matériel qui ne sert pas. L’**habitude à prendre** : nettoyer avant de remiser, ranger en malle close, rouvrir de temps à autre. Les réserves de céréales, elles, intéressent la mite alimentaire.',
        photo: photoVille('boissy-saint-leger', 'hippodrome-grosbois.jpg', 'Les pistes d’entraînement du domaine de Grosbois à Boissy-Saint-Léger', 'Les **pistes de Grosbois** : laine, feutre et cuir d’équitation se nettoient avant d’être remisés.', 'Tupungato', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:013_Hippodrome_de_Grosbois_and_Domaine_de_Grosbois_-_racecourse_in_Boissy-Saint-L%C3%A9ger,_France.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelles mites avez-vous à Boissy-Saint-Léger ? Quatre portraits au ralenti',
    intro: 'Leur allure les distingue autant que leur robe. Avant d’attraper quoi que ce soit, observez : vole-t-elle franchement, court-elle, se laisse-t-elle tomber ? Puis comparez avec ces images, ou envoyez la vôtre sur WhatsApp.',
    items: [
      {
        nom: 'Celle qui traverse la cuisine',
        texte: 'Un vol hésitant entre le plan de travail et le plafonnier, puis une pose sur le mur : c’est l’attitude de la **pyrale des fruits secs**, notre mite alimentaire. Ses ailes changent de couleur en chemin, **grises et claires** près du corps, **cuivrées** jusqu’à la pointe. Elle ne vient pas voler votre repas. Elle s’accouple, cherche un produit sec et y laisse ses œufs, par centaines dans les meilleures conditions.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** à l’arrêt : profitez de la pause pour regarder ses deux couleurs.' },
      },
      {
        nom: 'Celle qui ne vole plus',
        texte: 'Sur un rebord de fenêtre ou derrière les conserves, on retrouve l’insecte sec, ailes entrouvertes. Il a terminé son parcours, pas ses descendants. Autour de lui, le contrôle porte sur trois choses : des fils dans un produit, des larves **blanc sale ou rosées**, un cocon dans la gorge d’une étagère. Si vous en ramassez plusieurs, l’élevage est lancé depuis un moment.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire** en fin de course : ses larves, elles, peuvent être en pleine croissance.' },
      },
      {
        nom: 'Celle qui court vers l’ombre',
        texte: 'Vous dépliez un plaid et quelque chose de **doré** file à pied dans un repli. La **mite des vêtements** adulte mesure entre 7 et 10 mm, évite la lumière et ne s’alimente plus. Elle a choisi cet endroit pour ses œufs, **40 à 50** par femelle. Les larves, crème, restent sur place et mangent sans bruit le poil, la plume, la soie ou le feutre qui les entoure.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une petite robe dorée qui préfère courir plutôt que s’exposer.' },
      },
      {
        nom: 'Celle que l’on ne voit pas, mais qui a mangé',
        texte: 'Aucun papillon, seulement un trou au coude d’un gilet ou une bande dégarnie au bord d’un tapis. Cherchez les preuves de son passage : **fourreaux de soie**, plaques tissées, grains de même teinte que la laine. Elles se concentrent dans les cols, les revers et les coutures. Si vous trouvez des dépouilles velues à la place, l’anthrène prend la tête des suspects.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu rongé** : ces traces attestent d’un travail de larves, même sans papillon en vue.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un grand ménage unique ne vient pas à bout des mites à Boissy',
    paras: [
      'Parce que les insectes ne sont pas tous au même stade. Le jour où vous videz le placard, il y a des œufs dans un paquet, des larves dans un autre, des **cocons** au plafond et quelques papillons dehors. Vous éliminez ce qui se voit. Les cocons éclosent plus tard et la ponte reprend, si un aliment ouvert l’attend. Un second regard, puis un troisième, coupent cette relance ; un traitement des fentes la prévient.',
      'Parce que la fatigue fait sauter des étapes. Après trois heures à trier la cuisine, qui ouvre encore la boîte de décorations en épis, le tiroir des tisanes ou le sac de graines de l’abri ? Ce sont pourtant ces fins de parcours qui conservent un foyer. Mieux vaut un petit périmètre examiné à fond qu’un grand balayé en surface : une séance pour les placards hauts, une autre pour les réserves extérieures.',
      'Parce que la laine se fait oublier. Entre les pavillons, le bourg et la lisière de la forêt, un logement boisséen peut compter plusieurs rangements éloignés de la chambre : combles, garage, cave. Un tapis de selle ou un manteau y attend la saison suivante. Or la mite des vêtements recherche exactement cela, une matière animale et **personne pour la déranger**. Un vêtement que l’on porte régulièrement est rarement atteint.',
      'Parce que l’hiver n’arrête rien. À l’extérieur, la ville refroidit ; dans la cuisine, il peut faire assez chaud toute l’année pour que la mite alimentaire passe du cocon au papillon, à partir de **20 °C** environ. Attendre les gelées pour voir le problème disparaître ne sert donc à rien dans un logement chauffé. L’effort se règle sur ce que vous observez, non sur le calendrier.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Boissy-Saint-Léger (94470) : l’échauffement, l’effort, la récupération',
    etapes: [
      { t: 'L’échauffement : trois questions et une photo', x: 'Quelle pièce, quelle matière, depuis quand ? Vos réponses et un cliché nous donnent l’espèce et l’ampleur. Le tarif d’une cuisine ou d’une penderie part de **120 € TTC** ; un pavillon entier ou une sellerie se voit sur devis ([détail des tarifs mites](/tarifs/mites)).' },
      { t: 'Le repérage du terrain', x: 'Le technicien suit la trace : du papillon vers le plafond, du plafond vers l’étagère, de l’étagère vers le paquet. Pour les textiles, il part du trou et élargit, cintre après cintre, puis tapis, fauteuils, malles et combles.' },
      { t: 'L’effort : supprimer le foyer', x: 'Évacuation des denrées atteintes, **aspiration** soigneuse des fentes, **vapeur sèche** sur les supports solides, passage au **froid** conseillé pour les pièces fragiles. Si nécessaire, une application d’insecticide professionnel, limitée aux fissures et aux plinthes.' },
      { t: 'La récupération : tenir le rythme', x: 'Vous recevez une feuille de route courte, pièce par pièce, et des **pièges à phéromones** à relever. Ils indiquent si des mâles circulent encore. La **garantie 1 an** couvre une reprise de l’infestation, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Boissy-Saint-Léger (94470) : cinq parcours types',
    cas: [
      { t: 'La cuisine nettoyée à fond, trois fois de suite', x: 'Scénario classique : tout brille et les papillons reviennent. Le nettoyage n’est pas en cause, le périmètre l’est. Dans ce cas type, nous quittons les étagères pour les trous de taquets, la hotte, les décorations sèches et la réserve du garage, puis nous traitons ce qui a été manqué.' },
      { t: 'Des couvertures de cheval remisées dans un abri', x: 'Imaginons plusieurs couvertures de laine empilées après l’hiver, encore chargées de sueur et de poils. À la réouverture, elles sont trouées par endroits. Les pièces récupérables passent au lavage ou au nettoyage, l’abri est aspiré et ses fentes traitées. Le reste part en sacs clos.' },
      { t: 'L’appartement de la Hêtraie où l’on tricote', x: 'Supposons une réserve de pelotes dans un panier, près d’un radiateur. Un fil casse, puis un autre : des larves ont mangé l’intérieur des pelotes. Nous isolons le panier, contrôlons le fauteuil et le tapis voisins, puis indiquons quelles pelotes confier au froid et lesquelles abandonner.' },
      { t: 'Le placard mural d’une maison du bourg', x: 'Au fond d’un placard ancien, des lambeaux de feutre et de la poussière de laine suffisent à nourrir quelques larves, bien après le départ des vêtements. Dans cette hypothèse, vider ne suffit pas : l’aspiration du plancher bas et la vapeur sèche font l’essentiel du travail.' },
      { t: 'Une épicerie proche de la gare', x: 'Cas imaginé : un rayon de fruits secs libère quelques papillons au moment de la mise en place. Nous recherchons les références concernées, inspectons la réserve et intervenons magasin fermé. Les lots sains restent en vente, les autres sont retirés, et des pièges témoins sont laissés en réserve.' },
    ],
  },
  quiPaie: {
    titre: 'Pavillon, cité ou copropriété à Boissy-Saint-Léger : qui assume le traitement des mites ?',
    paras: [
      'Dans un **pavillon** habité par son propriétaire, rien à partager : la décision et la dépense lui reviennent. Dans un logement loué, la cause fait foi. Des mites arrivées avec un sac de farine ou un manteau relèvent de l’**occupant** : le traitement est en principe à ses frais, au titre de l’entretien ordinaire.',
      'Le bailleur, lui, doit fournir un logement décent et sans infestation de nuisibles ou de parasites : la loi du 6 juillet 1989 le prévoit dans son article 6. Si vous découvrez des cocons en vous installant à la Haie Griselle, à la Hêtraie ou ailleurs, écrivez-lui dès la constatation. Un message suivi d’une relance datée vaut mieux qu’un appel sans trace.',
      'Entre les deux, les espaces partagés : cave collective, local vélos, gaine, combles d’immeuble. Le **syndic** ou le bailleur y commande la désinsectisation, dont le coût entre dans les charges récupérables. Si l’enquête révèle une origine commune à plusieurs logements, notre attestation permet d’en discuter sur des faits ([nuisibles et location, le partage des frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À partir de quel tarif traitez-vous les mites à Boissy-Saint-Léger ?', a: 'À partir de **120 € TTC**, pour une cuisine ou pour une penderie. Au-delà d’une pièce, le devis est gratuit et tient compte de la surface, des annexes et des textiles à protéger. Tout est résumé sur [les tarifs mites](/tarifs/mites).' },
    { q: 'Mes couvertures de cheval sont trouées : est-ce le travail des mites ?', a: 'C’est possible si elles contiennent de la **laine** ou du feutre. Une couverture synthétique ne les nourrit pas ; elle a pu s’accrocher ou être rongée par une [souris](/souris/boissy-saint-leger). Cherchez des tubes de soie et des grains de la couleur de la fibre, puis envoyez-nous une photo.' },
    { q: 'Le cuir d’une selle ou d’un harnais peut-il être attaqué ?', a: 'Le cuir figure parmi les matières que les larves de la mite des vêtements consomment. Le risque concerne surtout l’équipement laissé à l’ombre, sans entretien. Nettoyez-le, inspectez les coutures et les doublures, et rangez-le dans une housse ou une malle qui ferme.' },
    { q: 'J’entrepose de l’avoine pour mes animaux près de Grosbois : que surveiller ?', a: 'Des fils de soie en surface, des grains collés, de petites chenilles claires. Un contenant étanche, vidé et nettoyé avant chaque remplissage, limite les reprises. Si plusieurs sacs sont touchés, ne les déplacez pas d’un local à l’autre avant d’avoir trouvé jusqu’où va l’infestation.' },
    { q: 'La forêt voisine envoie-t-elle des mites dans les maisons ?', a: 'Des papillons du dehors peuvent entrer par une fenêtre éclairée, mais ils ne vivent pas de votre farine ni de vos pulls. Une vraie mite domestique se reconnaît à ses couleurs et au foyer qui l’accompagne. Envoyez la photo avant d’incriminer les arbres.' },
    { q: 'J’habite la Haie Griselle : faut-il traiter tout l’immeuble ?', a: 'Non, sauf si l’inspection montre plusieurs foyers. On commence par le logement où les insectes sont les plus présents, on interroge les voisins immédiats, et l’on prévient le bailleur si une partie commune est en cause. Traiter à l’aveugle vingt appartements n’aurait pas de sens.' },
    { q: 'Ma maison du bourg a de vieux placards muraux : comment les assainir ?', a: 'Videz-les entièrement, puis aspirez les angles, le plancher et l’arrière des étagères. Les poussières de laine y tiennent lieu de nourriture. Nous complétons à la vapeur sèche si l’enduit et le bois le permettent, ou par un traitement des fissures.' },
    { q: 'Vous déplacez-vous à Boissy le samedi ou en soirée ?', a: 'Oui, tous les jours, et sans supplément. C’est commode si vous rentrez tard par le RER A ou si votre commerce ne peut pas fermer en semaine. Précisez le créneau qui vous arrange dès le premier message.' },
    { q: 'À quel rythme faut-il inspecter ses placards après un traitement ?', a: 'Un coup d’œil hebdomadaire au début, puis plus espacé quand le piège reste vide. Regardez toujours les mêmes endroits : angles du plafond, dessous d’étagère, denrées ouvertes. La constance de l’observation compte davantage que sa durée.' },
    { q: 'Faut-il jeter un sac de croquettes si j’y vois un seul fil ?', a: 'Oui, par prudence. Un fil signale une larve, et une larve n’arrive pas seule. Fermez le sac, sortez-le du logement, nettoyez la gamelle et l’emplacement. Regardez aussi les friandises rangées à côté.' },
    { q: 'Pourquoi mes pulls d’hiver s’abîment-ils pendant l’été ?', a: 'Ils restent immobiles plusieurs mois, dans le noir et la chaleur. Si un col garde des traces de transpiration, les larves y trouvent leur compte. Lavez avant de ranger, fermez la housse, et ressortez la pile une fois au milieu de la saison.' },
    { q: 'Un lavage à la machine élimine-t-il les larves de la mite des vêtements ?', a: 'Un lavage à **température élevée** convient, à condition que la fibre le supporte. Le sèche-linge à chaud et le nettoyage à sec sont d’autres solutions. Pour une laine fine lavable seulement à l’eau tiède, préférez le froid prolongé, en sac étanche.' },
    { q: 'Quelle différence entre le froid pour la farine et le froid pour la laine ?', a: 'La durée. Un petit sachet de graines passe **quatre jours à −18 °C**, selon l’université du Kentucky. Pour les textiles, English Heritage recommande au moins **deux semaines entre −18 et −20 °C**. Ne transposez pas la première règle à un manteau.' },
    { q: 'La bombe insecticide peut-elle calmer une invasion en attendant ?', a: 'Elle abat des papillons et laisse intacts le paquet infesté, les larves et les cocons. Utilisée dans un placard à provisions, elle souille ce que vous mangez. Contentez-vous d’isoler et de fermer, puis laissez le technicien choisir le produit, s’il en faut un.' },
    { q: 'Je suis allergique : les mites peuvent-elles aggraver mes symptômes ?', a: 'Des réactions allergiques liées à la mite des vêtements sont décrites. Parlez-en à votre médecin, qui seul peut établir le lien. De notre côté, nous retirons débris, soies et poussières par aspiration, et nous adaptons la méthode si vous nous prévenez. Pour la literie, voyez la page [acariens](/acariens/boissy-saint-leger).' },
    { q: 'Comment savoir si ce sont des mites alimentaires ou de simples papillons de nuit ?', a: 'Regardez les ailes : l’avant gris et l’arrière cuivré signent la mite alimentaire. Regardez aussi la pièce, car elle réapparaît près des placards. Notre article sur les [différences entre les mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) donne d’autres repères.' },
    { q: 'Peut-on réutiliser ses bocaux après une infestation ?', a: 'Oui, une fois vidés et lavés à l’eau chaude, joint et filetage compris. Séchez-les, puis remplissez-les avec un produit contrôlé. Un couvercle qui ne serre plus se remplace : un bocal mal clos ne protège plus rien.' },
    { q: 'Est-ce que l’hiver tue les mites d’un garage ?', a: 'Ne comptez pas dessus. Une nuit froide n’équivaut pas à un congélateur maintenu à −18 °C, et un garage accolé à la maison garde de la douceur. Mieux vaut retirer la source, sac ou tapis, que d’attendre la météo.' },
    { q: 'Quelles communes autour de Boissy-Saint-Léger couvrez-vous contre les mites ?', a: 'Les voisines directes, [Sucy-en-Brie](/mites/sucy-en-brie), [Bonneuil-sur-Marne](/mites/bonneuil-sur-marne), [Limeil-Brévannes](/mites/limeil-brevannes), [Marolles-en-Brie](/mites/marolles-en-brie) et [Villecresnes](/mites/villecresnes), et toute l’Île-de-France. Voir aussi notre page [mites, le service complet](/services/mites).' },
    { q: 'Comment obtenir une réponse avant de commencer à tout vider ?', a: 'Envoyez une photo sur WhatsApp ou téléphonez au **07 68 07 72 19**. Un **exterminateur** vous dira par quel placard débuter, ce qu’il faut garder comme indice et combien coûterait le traitement. Vous éviterez ainsi de retourner la maison pour rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Boissy-Saint-Léger', 'grands ensembles, RER A, quartiers'),
    wiki('Château de Grosbois', 'domaine, centre d’entraînement, musée du trot'),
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
      titre: 'Se débarrasser des mites à Boissy-Saint-Léger (94470) : le programme en 7 lignes',
      points: [
        '**Identifier** : mite de la cuisine ou mite des lainages, photo à l’appui.',
        '**Chiffrer** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([tarifs](/tarifs/mites)).',
        '**Trouver** : le foyer d’abord, y compris au garage, à la cave ou dans l’abri.',
        '**Traiter** : aspiration, vapeur, froid, insecticide limité aux fentes.',
        '**Protéger** : aucun produit sur la nourriture, les habits et la literie.',
        '**Entretenir** : une étagère par semaine, un contrôle textile par saison.',
        '**Compter sur nous** : 7j/7, **urgence** comprise, garantie 1 an.',
      ],
    },
    barometre: 'Les durées et températures données sur cette page proviennent d’universités, d’organismes publics et d’encyclopédies, avec le lien en bas. Pour la cuisine, poursuivez avec [mites alimentaires : d’où viennent-elles](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Encore un doute sur l’espèce ? Faites un tour par notre page [identifier un nuisible](/identifier-nuisible) : elle réunit en images les insectes des denrées, des tissus et des lits.',
    methodes: {
      titre: 'Les disciplines du traitement : vapeur, froid, aspiration, insecticide, pièges',
      intro: 'Aucune ne gagne seule. Nous composons un traitement selon la surface, la fibre et la présence d’enfants ou d’animaux, et nous vous l’expliquons avant de sortir le matériel.',
      items: [
        { t: 'Aspirer : la base de l’élimination', x: 'Une buse étroite va chercher les cocons sous un taquet ou au creux d’une plinthe. Sur un tapis, elle insiste au bord et à l’envers. Rien d’autre ne démarre avant cette étape.' },
        { t: 'Chauffer : la vapeur sèche', x: 'Elle convient aux caissons, aux carrelages, aux tapis et aux sièges solides. Son effet s’arrête avec la chaleur : c’est une action immédiate, non une protection durable.' },
        { t: 'Refroidir : le congélateur pour les fibres fines', x: 'Cachemire, soie, plumes : on emballe hermétiquement, on descend entre −18 et −20 °C et l’on patiente deux semaines au moins. La lenteur est ici une qualité.' },
        { t: 'Appliquer : l’insecticide professionnel', x: 'Confié à un technicien Certibiocide, il va dans les fissures et derrière les plinthes, quand les larves sont éparpillées. Les denrées et les textiles sont retirés avant.' },
        { t: 'Chronométrer : les pièges à phéromones', x: 'Ils capturent des mâles et donnent la tendance. Une courbe qui baisse confirme le traitement ; une courbe qui remonte nous fait revenir.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons d’appeler notre société de désinsectisation à Boissy-Saint-Léger',
      items: [
        { t: 'Un programme à votre mesure', x: 'Studio près de la gare ou maison avec dépendances : la feuille de route n’a pas la même longueur, et nous le reconnaissons.' },
        { t: 'Un tarif annoncé au départ', x: 'Une photo, quelques réponses, un prix. Il ne change ni la nuit tombée ni le dimanche.' },
        { t: 'Des matières que nous prenons au sérieux', x: 'Laine, feutre, cuir, plume : chacune supporte ou non la chaleur. Nous regardons l’étiquette et l’état de la pièce avant de choisir.' },
        { t: 'Le Certibiocide', x: 'C’est la certification exigée pour employer des insecticides professionnels. Nos techniciens la détiennent et savent aussi s’en passer.' },
        { t: 'Un accompagnement après le passage', x: 'Consignes par écrit, relevé des pièges, garantie d’un an : le traitement ne s’arrête pas quand la porte se referme.' },
        { t: 'De la discrétion', x: 'Demandez un véhicule banalisé au moment du rendez-vous : c’est prévu, sans justification à donner.' },
      ],
    },
    attente: {
      titre: 'Dans l’attente du technicien à Boissy : les bons réflexes, dans l’ordre',
      faire: [
        'Commencer par une **photo** de l’insecte et du dégât.',
        'Fermer hermétiquement les **denrées atteintes** et les sortir.',
        'Mettre à part les **lainages douteux**, un sac par pièce.',
        'Ouvrir la **malle**, l’abri, la cave : noter ce qui contient de la laine ou du grain.',
        'Relever **chaque jour** le nombre de papillons vus.',
      ],
      eviter: [
        'Vouloir tout trier **en une seule soirée**.',
        'Mélanger au lavage un lainage atteint et du **linge propre**.',
        'Brosser une couverture infestée **dans la maison**.',
        'Ajouter un **parfum antimites** et refermer la porte du placard.',
        'Réapprovisionner la cuisine **avant** le contrôle des étagères.',
      ],
      note: 'Pas de soie, mais de petites larves velues au bord du tapis ? Dirigez-vous vers notre article [comment reconnaître et traiter l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Boissy-Saint-Léger dépend du terrain : une pièce, un pavillon avec dépendances ou un local professionnel. Décrivez-nous la situation, photos à l’appui, et vous saurez à quoi vous en tenir avant notre venue.',
    garantie: {
      titre: 'La garantie d’un an, ou comment tenir la distance contre les mites',
      paras: [
        'Les premiers temps, un papillon sorti d’un cocon oublié n’a rien d’anormal. Écrivez-le sur votre relevé, à côté de la date. C’est la série qui a du sens : de moins en moins, puis plus rien. Conservez le piège, même vide.',
        'Si la tendance s’inverse, si une larve se promène de nouveau sur un aliment ou si un lainage propre se perce, contactez-nous. Nous reprenons le parcours depuis le point d’alerte et traitons encore si besoin, durant **un an**. Votre part reste modeste : fermer les denrées, laver les lainages avant de les ranger, regarder de temps en temps.',
      ],
    },
    pros: {
      titre: 'Mites et professionnels à Boissy-Saint-Léger : selleries, commerces, résidences',
      intro: 'Du domaine de Grosbois aux boutiques proches de la gare, les activités locales manipulent du grain, du textile et des denrées. Chaque dossier fait l’objet d’un devis et d’un compte rendu ([toutes nos prestations pour les pros](/professionnels)).',
      items: [
        { t: 'Écuries et selleries', x: 'Couvertures de laine, tapis de feutre, cuirs et réserves de céréales : nous inspectons par matière et organisons le traitement du local en tenant compte des animaux présents.' },
        { t: 'Restauration et alimentation', x: 'Réserve sèche contrôlée sac par sac, fissures traitées, pièges de suivi. L’hygiène des denrées impose la maîtrise des nuisibles (règlement (CE) n° 852/2004).' },
        { t: 'Musées, salles et collections', x: 'Tissus anciens, tentures, uniformes : le froid et l’aspiration passent en priorité, avec votre accord pièce par pièce.' },
        { t: 'Gestionnaires d’immeubles', x: 'Logements vacants, caves, locaux communs : passage planifié avec le gardien et attestation remise au bailleur ou au syndic.' },
      ],
    },
    prevention: {
      titre: 'Cinq exercices réguliers pour tenir les mites à distance',
      items: [
        { t: 'L’étagère de la semaine', x: 'Une seule à la fois, mais complètement : on sort, on regarde, on essuie, on jette ce qui traîne. Le tour de la cuisine se fait sans y penser.' },
        { t: 'Le transvasement à l’ouverture', x: 'Farine, noix, riz, graines : le paquet ouvert devient un bocal fermé, sans délai. Le geste est court, son effet dure.' },
        { t: 'Le passage au propre avant la remise', x: 'Équipement, manteau, bonnet : la sueur attire la mite des vêtements. On lave ou l’on fait nettoyer, on sèche, on enferme.' },
        { t: 'Le tapis retourné', x: 'Une fois par saison, l’envers et les bords voient la lumière et l’aspirateur. Les larves recherchent le calme : ôtez-le-leur.' },
        { t: 'La visite des annexes', x: 'Garage, abri, combles, cave : un quart d’heure pour repérer un sac ouvert, une laine oubliée, un nid déserté.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Boissy-Saint-Léger (94470) : quand il faut accélérer',
      paras: [
        'Il arrive que le rythme tranquille ne convienne plus : une réserve de commerce envahie, un tapis de valeur en train d’être mangé, des larves dans l’alimentation d’un nourrisson. Dites « **urgence** » dès les premiers mots. Nous sommes joignables le soir, le week-end et les jours fériés, sans hausse de tarif.',
        'Un message au **07 68 07 72 19** suffit pour démarrer. L’**exterminateur** isole avec vous la zone à distance, donne son prix, puis fixe la visite à Boissy-Saint-Léger.',
      ],
    },
    mairieNote: 'Des mites chez soi ne sont pas du ressort de la **mairie de Boissy-Saint-Léger**. Locataire, écrivez à votre **bailleur** ; copropriétaire, au **syndic**. La commune peut en revanche être alertée d’un logement insalubre ou d’un local abandonné d’où sortent des insectes en nombre.',
  },
}

export default fiche
