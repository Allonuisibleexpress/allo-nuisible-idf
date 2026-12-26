// Mites à Ris-Orangis (25/12/2026). Angle : l’écoute. Un ru de la ville s’appelle l’Écoute-s’il-Pleut : les mites ne font aucun bruit, alors on écoute l’habitant. Chaque phrase type (« j’ai tout jeté », « ça revient tous les hivers ») est traduite en piste de recherche.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ris-orangis.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91521', 'Ris-Orangis')
const INSEE = { label: 'Insee, dossier complet, Ris-Orangis (91521) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91521' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'À Ris-Orangis coule un ruisseau au nom charmant : l’Écoute-s’il-Pleut. Tendre l’oreille ne sert à rien contre des mites, elles sont muettes. C’est donc vous que nous écoutons. « J’en vois un chaque soir », « j’ai pourtant tout jeté », « seul le col est mangé » : chaque phrase contient une adresse, celle du foyer à traiter.',
  societe: {
    titre: 'Société de désinsectisation à Ris-Orangis (91130) : ce que vous dites, ce que nous entendons',
    paras: [
      'Une infestation se raconte avant de se traiter. L’heure du vol, la pièce, le dernier grand ménage, le vêtement que l’on n’avait pas ressorti : le récit d’un habitant vaut une première inspection. Notre **société de désinsectisation** pose donc peu de questions et laisse parler. Au bout de quelques phrases, on sait en général si l’on cherche une **mite alimentaire** dans un paquet ou une **mite des vêtements** dans un lainage.',
      'Il faut aussi connaître le décor. Ris-Orangis rassemble **31 189 habitants** sur **8,36 km²** (Insee), de la rive de la Seine au plateau. **73,1 %** des logements sont des appartements et plus de la moitié des résidences principales, **52,4 %**, ont été bâties entre 1946 et 1970. Un placard mural de ces années-là a connu plusieurs locataires, plusieurs peintures et plusieurs jeux d’étagères. Ses perçages, eux, sont restés.',
      'Les techniciens **Certibiocide** viennent de Saint-Maurice par l’A86 et l’A6, y compris le samedi soir, sans majoration. Parfois, ce que nous entendons ne correspond pas à des mites. « Ça gratte derrière le mur » nous oriente vers les [souris à Ris-Orangis](/souris/ris-orangis). « Je me réveille avec des boutons » fait penser aux [punaises de lit à Ris-Orangis](/punaises-de-lit/ris-orangis). Nous vous le disons franchement, avant tout déplacement.',
    ],
  },
  chiffres: [
    { valeur: '52,4 %', texte: 'des résidences principales de Ris-Orangis datent de 1946 à 1970. « Le placard est d’origine » est une phrase utile : elle annonce des fentes à contrôler.', source: INSEE },
    { valeur: '73,1 %', texte: 'des 12 465 logements sont des appartements. « J’en vois aussi sur le palier » prend alors tout son sens, la mite alimentaire volant d’une porte à l’autre.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire. « Il y a quinze jours, il n’y avait rien » n’a donc rien d’étonnant.', source: WIKI_EN_PLODIA },
    { valeur: '4 jours', texte: 'à −18 °C pour assainir un petit sac de graines. « Je l’ai mis une nuit au congélateur » ne suffit pas.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Ris-Orangis : les phrases types de cinq secteurs, et leur traduction',
    intro: 'Voici cinq débuts de conversation imaginés, un par type de logement. Aucun ne vient d’un dossier réel. Ils montrent comment une remarque banale conduit à un placard précis.',
    zones: [
      {
        nom: 'Les Docks de Ris et la gare',
        texte: '« Mon appartement est récent, je ne comprends pas. » Entre la **gare** du RER D et la Seine, le quartier des **Docks** occupe une ancienne zone industrielle. Un immeuble neuf écarte l’hypothèse du vieux plancher. Restent les courses et les cartons d’emménagement. Notre question suivante est toujours la même : quel paquet avez-vous apporté de l’ancien logement sans l’avoir ouvert depuis ?',
        photo: photoVille('ris-orangis', 'gare.jpg', 'Façade de la gare RER de Ris-Orangis, côté voyageurs', 'La **gare de Ris-Orangis** : dans un appartement récent, les mites arrivent avec un paquet ou un carton, pas avec les murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Ris_Orangis_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Le Parc de Fromont et les Hameaux de la Roche',
        texte: '« Ça vole au salon, pourtant je n’y mange jamais. » Au nord de l’ancienne nationale 7, des résidences et des maisons se sont installées près de l’ancien domaine de Fromont. Une pièce sans nourriture peut accueillir une **composition d’épis**, un pot de graines décoratives, un tapis de laine, un fauteuil garni de plumes. Nous demandons alors la couleur des ailes, puis nous cherchons du côté des objets qui décorent.',
        photo: photoVille('ris-orangis', 'hameaux-roche.jpg', 'Une rue sous la neige, de nuit, aux Hameaux de la Roche à Ris-Orangis', 'Les **Hameaux de la Roche** un soir de neige : au chaud derrière les fenêtres, une mite alimentaire se reproduit même en décembre.', 'Romu91', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Neige_Hameaux_de_la_Roche_-_18_décembre_2010_-_panoramio.jpg'),
      },
      {
        nom: 'Le centre et les rues du coteau',
        texte: '« J’ai trouvé un trou, un seul. » Sur la pente, des maisons plus anciennes ont une cave et un comble, et l’on peut y garder des affaires de plusieurs époques. Un accroc sur un gilet porté chaque semaine vient plutôt d’un ongle ou d’une fermeture : l’université du Kentucky note que les vêtements portés régulièrement sont **rarement atteints**. Le même trou sur un manteau de comble change la conversation.',
        photo: photoVille('ris-orangis', 'hdv-bassin.jpg', 'L’hôtel de ville de Ris-Orangis se reflète dans le bassin de son parc', 'Le **parc de l’hôtel de ville** : dans les rues du centre, la cave et le comble comptent autant que la chambre.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_IMG_5368.jpg'),
      },
      {
        nom: 'Le Plateau, l’Aunette et le château d’Orangis',
        texte: '« Des pigeons nichaient sur le rebord. » Sur les hauteurs, grands ensembles et pavillons entourent l’ancien domaine d’**Orangis**, dont le pigeonnier rappelle une vieille cohabitation. La plume intéresse la larve de la mite des vêtements, et un **nid abandonné** compte parmi ses points de départ. Un balcon encombré, un coffre de volet, une gaine : nous vérifions ces endroits quand la penderie est saine et que les trous continuent.',
        photo: photoVille('ris-orangis', 'domaine-orangis.jpg', 'Pigeonnier rond et anciens bâtiments de ferme au domaine d’Orangis', 'Le **pigeonnier d’Orangis** : un nid déserté et ses plumes peuvent nourrir des larves de mites des vêtements.', 'Parisette', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Domaine_d%27orangis_%283%29.JPG'),
      },
      {
        nom: 'Le Moulin à Vent, Grand Bourg et la limite d’Évry',
        texte: '« Mes voisins en ont aussi, je crois. » Le verbe croire mérite une vérification. Au **Moulin à Vent**, de grands immeubles ; à **Grand Bourg**, des pavillons et une gare que l’on partage avec Évry-Courcouronnes. En immeuble, un mot du gardien et trois photos valent mieux qu’une rumeur d’escalier. En pavillon mitoyen, le mur commun n’arrête pas toujours les papillons, mais chacun garde son propre paquet de farine.',
        photo: photoVille('ris-orangis', 'ecorne-boeuf.jpg', 'Vieux mur de meulière et palissade de part et d’autre d’un chemin de Ris-Orangis', 'Le chemin de l’**Écorne-Bœuf**, à la limite d’Évry-Courcouronnes : d’une clôture à l’autre, on compare les signes avant d’accuser le voisin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Écorne_Bœuf_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre descriptions de mites entendues au téléphone, quatre images pour trancher',
    intro: '« Un petit papillon marron » : la formule convient aux deux espèces, et à bien d’autres. Les photos ci-dessous évitent le malentendu. Envoyez la vôtre par WhatsApp si vos mots et nos images ne s’accordent pas.',
    items: [
      {
        nom: '« Il a l’air d’avoir deux couleurs »',
        texte: 'Bien vu. La base de l’aile est **gris clair**, l’extrémité **cuivrée** : c’est la **pyrale des fruits secs**, la mite de cuisine. Elle apparaît à partir de 20 °C environ, donc toute l’année dans un séjour chauffé. Vous pouvez préciser un détail : était-elle près d’un placard à provisions ? La femelle y dépose **100 à 300 œufs**, au plus près de la nourriture.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : « deux couleurs » est la meilleure description que l’on puisse nous en faire.' },
      },
      {
        nom: '« J’en ai trouvé un mort, il est tout abîmé »',
        texte: 'Même sec et incomplet, l’insecte parle encore si une aile est entière. Posez-le sur une feuille blanche, approchez le téléphone, éclairez de côté. Dites-nous aussi où il gisait : sur un luminaire, dans un paquet, au bord d’une fenêtre. Un cadavre à l’intérieur d’une **boîte de céréales** nous en apprend davantage que dix papillons au plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : une aile lisible suffit à la nommer.' },
      },
      {
        nom: '« Elle a filé dès que j’ai allumé »',
        texte: 'Un petit papillon de nuit qui fuit la lampe, long de **7 à 10 mm**, d’un **doré** uni : voilà la **mite des vêtements**. Elle ne mange plus, elle pond, à raison de 40 à 50 œufs. Notre question en retour : quel vêtement veniez-vous de déplacer ? La réponse désigne parfois la bonne étagère.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : « dorée » et « elle s’est cachée » suffisent à orienter la recherche.' },
      },
      {
        nom: '« On dirait que le tissu a été gratté »',
        texte: 'Les larves broutent la surface avant de percer. Vous sentez une zone rase sous le doigt, vous voyez des **fils de soie**, des grains de la même nuance que l’étoffe, surtout au col et aux coutures. Si vous nous dites « il y a de petites peaux velues, mais aucun fil », nous répondrons **anthrène**, un autre amateur de laine.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage gratté puis percé** : c’est l’œuvre des larves, et les grains sombres sont leurs crottes.' },
      },
    ],
  },
  local: {
    titre: 'Ces phrases qui cachent une source de mites dans un logement de Ris-Orangis',
    paras: [
      '**« J’ai tout jeté. »** Traduction : tout ce qui se mangeait. Les croquettes, les graines du canari et le bouquet d’épis ont survécu au tri. Or la mite alimentaire apprécie les deux premiers autant que votre semoule. **« Mon placard est vide depuis huit jours. »** La larve, une fois nourrie, a quitté l’étagère pour l’angle du plafond. Le vide prive les suivantes de repas, il n’empêche pas les cocons de s’ouvrir.',
      '**« Ça revient tous les hivers. »** Voilà qui met sur la piste d’un vêtement ou d’une couverture de saison. Une mite des vêtements boucle son cycle en **un mois à deux ans** ; si l’on traite le pull et pas la malle, l’année suivante ressemble à la précédente. **« Je n’ai rien en laine. »** Pensez au feutre, à la soie, à la plume, au cuir, à la doublure d’un chapeau, à la bordure d’un tapis reçu de quelqu’un.',
      '**« C’est propre chez moi. »** Nous n’en doutons pas, et cela ne protège pas d’un sachet déjà contaminé au moment de l’achat. Une cuisine nette aide surtout à repérer le problème tôt. **« Je les écrase tous. »** L’université du Kentucky est formelle : tuer les papillons ne règle rien, il faut trouver et détruire les aliments infestés. Le geste soulage, le foyer continue.',
      'À l’inverse, certaines phrases annoncent qu’un traitement sera léger, ou inutile. « Le paquet est dehors, tout le reste était en bocaux, je n’en ai pas revu depuis deux semaines » décrit une affaire en bonne voie. Nous vous conseillerons peut-être d’**attendre et d’observer** avant de commander quoi que ce soit. Écouter sert aussi à cela : ne pas vendre un traitement contre les mites à qui n’en a pas besoin.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Ris-Orangis (91130) : de votre récit à la dernière vérification',
    etapes: [
      { t: 'Vous racontez', x: 'Au téléphone ou par messages, avec des images si possible. Où, depuis quand, quoi de neuf dans la maison ? Nous proposons une identification et un prix, **dès 120 € TTC pour une cuisine ou une penderie**. Plusieurs pièces ou une activité professionnelle passent par un devis ([nos tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Nous vérifions', x: 'Le récit donne une hypothèse, la visite la confirme ou la corrige. Paquets, perçages d’étagère, dessus de meubles, dessous de tapis, cave ou comble : le technicien contrôle ce que vous avez cité, puis ce que vous n’avez pas pensé à citer.' },
      { t: 'Nous traitons', x: 'Selon le support : **aspiration** des larves et des soies, **vapeur sèche**, **froid** pour une étoffe délicate. L’**insecticide**, réservé aux fentes et aux plinthes, n’est jamais mis en contact avec une denrée, un vêtement ou un drap. Vous savez à chaque étape ce qui est fait et pour quelle raison.' },
      { t: 'Vous nous tenez au courant', x: 'Des **pièges à phéromones** complètent vos propres observations. Une phrase suffit pour rouvrir la discussion : « j’en ai revu trois cette semaine ». La **garantie d’un an** comprend ce suivi et une nouvelle visite si besoin. L’attestation est fournie à la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Ris-Orangis (91130) : cinq appels types, du premier mot au traitement',
    cas: [
      { t: '« Mon fils a trouvé un ver dans ses céréales »', x: 'Appel imaginaire, réaction réelle : on éloigne la boîte, on en garde une photo, on ouvre les voisines. Le ver est une larve de mite alimentaire, longue de 12 à 14 mm. Le placard est vidé, aspiré et passé à la vapeur. Quant à l’enfant, aucune maladie connue n’est attribuée à cet insecte.' },
      { t: '« Le costume du mariage est troué »', x: 'La cérémonie approche et la veste était en housse depuis des années. Dans un cas de ce genre, la veste part au nettoyage à sec, un retoucheur juge ce qui peut être repris, et notre traitement porte sur l’armoire. Les autres lainages sont examinés col après col avant de regagner leur cintre.' },
      { t: '« Je vois des papillons, mais je mange dehors tous les jours »', x: 'Peu de provisions, donc peu de paquets à contrôler : la recherche est courte. On regarde le thé, les biscuits entamés, la boîte de cacao, puis les parois. Si tout est sain, l’appartement voisin entre dans l’équation, et nous vous aidons à formuler le signalement au bailleur.' },
      { t: '« J’ai hérité d’un tapis, et depuis, ça vole »', x: 'La chronologie est parlante. On imagine un tapis noué, gardé longtemps dans une pièce close. Il est isolé, inspecté sur l’envers, puis soigné par aspiration, vapeur ou froid. Le sol qu’il recouvrait et les meubles proches reçoivent le même examen.' },
      { t: '« Un client m’a rapporté un paquet de farine »', x: 'Pour un commerçant, la phrase est désagréable et précieuse. Elle donne un lot, une date, une étagère. Nous proposons d’isoler ce lot, de contrôler ses voisins, de traiter les rayonnages vides et de poser des pièges. L’intervention, sur devis, se fait rideau baissé.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Ris-Orangis : la conversation à avoir avec son propriétaire ou son syndic',
    paras: [
      '« C’est à moi de payer ? » La question revient dans une ville où les propriétaires occupants, **50,1 %** des ménages (Insee), et les locataires se partagent les logements à parts égales. Première réponse : oui, en principe, lorsque les mites viennent de vos courses ou de vos vêtements. Le bailleur n’est pas tenu de financer ce qui s’est développé dans vos affaires.',
      '« Elles étaient là avant moi. » Seconde réponse, bien différente. Un bailleur doit fournir un logement décent, dépourvu de nuisibles et de parasites : c’est l’article 6 de la loi du 6 juillet 1989. Écrivez-lui sans attendre, en joignant des photos datées des cocons ou des larves trouvés dans les placards encore vides. Un message clair, envoyé la première semaine, évite des mois de discussion.',
      '« Ça vient de la cave commune. » Dans ce cas, le **syndic** ou le bailleur prend la main. La désinsectisation des parties communes fait partie des dépenses que l’on peut répercuter dans les charges. Demandez que l’espèce et l’origine figurent par écrit : notre attestation sert à cela. Notre article [nuisibles en location, qui règle ?](/blog/nuisibles-location-copropriete-qui-paie) donne des exemples.',
    ],
  },
  faq: [
    { q: '« Combien ça va me coûter ? » Le prix des mites à Ris-Orangis', a: 'Une pièce se traite **à partir de 120 € TTC**. Pour un appartement entier, une maison ou un local commercial, vous recevez un devis gratuit avant de vous décider. Rien ne s’ajoute le soir ni le dimanche. Le détail est sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Que dois-je dire au téléphone pour que vous identifiiez la mite ?', a: 'La couleur des ailes, la pièce, l’heure à laquelle vous la voyez, et ce qu’elle fait quand vous allumez. Ajoutez la dernière denrée ou le dernier vêtement entré chez vous. Avec une photo, l’identification est plus sûre encore.' },
    { q: 'Mon immeuble du Moulin à Vent date des années 1960 : est-ce un facteur de risque ?', a: 'L’âge ne fait pas venir l’insecte. Il offre plus de cachettes : perçages anciens, plinthes décollées, fonds de placard disjoints. Une larve s’y glisse pour tisser son cocon, à condition d’avoir trouvé de quoi manger tout près.' },
    { q: 'J’habite aux Docks de Ris, dans du récent : d’où viennent mes mites ?', a: 'D’un objet, selon toute vraisemblance. Farine, noix, graines, tapis ou manteau transporté lors de l’emménagement. Passez en revue ce qui est arrivé dans les trois derniers mois. Une porte palière ouverte est la seconde piste, pour la mite alimentaire.' },
    { q: 'Des pigeons ont niché sur mon balcon du Plateau : que dois-je vérifier ?', a: 'Les plumes et les débris restés sur place. Un nid vide peut nourrir des larves de la mite des vêtements. S’il est encore occupé, on n’y touche pas avant le départ des oiseaux. Regardez ensuite les lainages rangés dans la pièce voisine.' },
    { q: 'Je loue un pavillon à Grand Bourg avec un garage : qui doit le contrôler ?', a: 'Vous, pour ce que vous y entreposez : croquettes, graines, tapis, couvertures. Si des larves étaient déjà présentes à l’entrée dans les lieux, dans un placard ou un comble que vous n’avez pas utilisé, prévenez le propriétaire par écrit.' },
    { q: 'Mon commerce est près de la gare : pouvez-vous venir avant l’ouverture ?', a: 'Oui, tôt le matin, le soir ou le week-end, sans majoration. Dites-nous ce que contient la réserve et ce que vous avez observé. Les lots douteux se mettent de côté avant notre arrivée, les autres restent accessibles pour l’inspection.' },
    { q: 'Les mites font-elles du bruit la nuit ?', a: 'Non, on ne les entend pas. Un grattement dans une cloison ou un trottinement au plafond vient d’un autre animal. Les mites se repèrent à l’œil : papillon, fil de soie, grain, trou, larve. Si vous entendez quelque chose, dites-le-nous, la recherche ne sera pas la même.' },
    { q: 'Puis-je décrire un ver pour savoir si c’est une mite ?', a: 'Oui. Blanc sale ou un peu rosé, dans une denrée ou en train de grimper au mur : mite alimentaire. Blanc crème, dans un fourreau de soie accroché à un lainage : mite des vêtements. Velu et brunâtre : cherchez du côté de l’[anthrène](/blog/anthrenes-origine-traitement).' },
    { q: 'J’ai lavé mes pulls, est-ce que cela suffit ?', a: 'Pour les pulls, oui, si le lavage à chaud ou le sèche-linge leur convient. Pour le problème, non : œufs et larves peuvent se trouver dans l’armoire, sous le tapis ou dans une écharpe oubliée. Sans traitement du meuble, un vêtement propre remis au même endroit serait de nouveau exposé.' },
    { q: 'Pourquoi en vois-je encore après avoir vidé la cuisine ?', a: 'Des cocons formés plus tôt continuent d’éclore dans les angles, les charnières et les perçages. Cherchez aussi les réserves hors du placard : gamelle, sachet de tisane, décoration en épis. Si le nombre ne baisse pas, il reste une source, et un traitement professionnel s’impose.' },
    { q: 'Une amie m’a conseillé un piège : est-ce une bonne idée ?', a: 'Comme indicateur, oui. Le piège à phéromone attire les mâles de l’espèce visée et confirme une présence. Il n’arrête ni la ponte ni les larves. Nous l’installons en complément d’un traitement, pour en suivre les effets.' },
    { q: 'Faut-il que je sois présent pendant l’intervention ?', a: 'Au début du traitement, c’est préférable : vos explications font gagner du temps et vous nous ouvrez les placards. Ensuite, tout dépend du procédé retenu. Si un insecticide est appliqué, une absence de quelques heures peut être nécessaire, le technicien vous donne la durée.' },
    { q: 'Quels aliments nommer si vous me demandez « qu’avez-vous dans vos placards ? »', a: 'Tout ce qui est sec : farines, semoule, riz, pâtes, céréales, légumes secs, noix, fruits secs, chocolat, cacao, café, thé, épices, lait en poudre. Et ce que l’on oublie de citer : croquettes, graines pour oiseaux, fond d’un paquet de semoule rangé derrière les bocaux.' },
    { q: 'Le froid du balcon peut-il remplacer le congélateur ?', a: 'Non. Pour un textile, il faut au moins **deux semaines entre −18 et −20 °C**, sans remontée, dans un sac étanche. Une nuit de gel en Essonne ne s’en approche pas. Laissez ensuite le sac fermé jusqu’à ce qu’il ait repris la température de la pièce.' },
    { q: 'Je suis allergique : les mites peuvent-elles être en cause ?', a: 'Des réactions allergiques sont possibles avec la mite des vêtements. Nous ne pouvons pas poser de diagnostic : parlez-en à votre médecin. De notre côté, signalez-nous l’allergie, afin que nous privilégiions aspiration et vapeur, et que la pièce soit rendue bien dépoussiérée.' },
    { q: 'Faut-il prévenir ses voisins ?', a: 'Pour des mites alimentaires en immeuble, c’est utile. Une phrase neutre suffit : « j’ai eu des papillons de cuisine, regardez vos paquets de farine ». Pour des mites des vêtements, l’urgence est moindre, car elles restent près de la laine.' },
    { q: 'Au bout de combien de temps puis-je dire « c’est fini » ?', a: 'Pour la cuisine, quand plusieurs semaines passent sans papillon ni larve et que les pièges restent vides. Pour les lainages, soyez plus patient, à cause d’un cycle qui peut durer deux ans. Notre **garantie d’un an** couvre cette période d’observation.' },
    { q: 'Vous intervenez aussi dans les communes voisines de Ris-Orangis ?', a: 'Oui, avec une page pour les [mites à Évry-Courcouronnes](/mites/evry-courcouronnes), qui touche la ville au sud-est. Toutes nos zones d’Île-de-France sont présentées sur la page [service mites](/services/mites).' },
    { q: 'Je préfère écrire que téléphoner, est-ce possible ?', a: 'Bien sûr. Envoyez sur WhatsApp vos photos et trois lignes : la pièce, la date du premier insecte, ce que vous avez déjà fait. Un **exterminateur** vous lit et vous répond. Le **07 68 07 72 19** sert aux messages comme aux appels, et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Ris-Orangis', 'ru de l’Écoute-s’il-Pleut, quartiers, gares, morphologie urbaine'),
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
      titre: 'Se débarrasser des mites à Ris-Orangis (91130) : ce qu’il faut retenir de la conversation',
      points: [
        '**« Deux couleurs »** : mite alimentaire, on ouvre les paquets.',
        '**« Dorée, elle se cache »** : mite des vêtements, on déplie les lainages.',
        '**« Au plafond »** : ce sont des larves repues, le foyer est ailleurs.',
        '**« Combien ? »** : dès 120 € TTC la pièce, devis gratuit pour plusieurs ([prix](/tarifs/mites)).',
        '**« Avec quoi ? »** : aspiration, vapeur, froid, insecticide dans les fentes, pièges.',
        '**« Sur mes affaires ? »** : non, ni aliments, ni vêtements, ni literie.',
        '**« C’est une urgence ! »** : 7j/7, au même prix, avec un an de garantie.',
      ],
    },
    barometre: 'Quand un chiffre apparaît sur cette page, sa source est donnée en bas. Pour poursuivre la lecture : [d’où viennent les mites de cuisine](/blog/mites-alimentaires-cuisine) et [comment protéger la laine](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Les mots vous manquent pour décrire l’insecte ? L’outil [identifier un nuisible](/identifier-nuisible) procède par images et par questions simples.',
    methodes: {
      titre: '« Vous allez utiliser quoi ? » Les méthodes d’élimination des mites, expliquées',
      intro: 'La question est légitime, et vous avez droit à une réponse avant que la machine ne démarre. Voici ce que nous disons de chaque procédé, avec ses limites.',
      items: [
        { t: '« Un simple aspirateur ? »', x: 'Oui, pour commencer. Bien conduit, avec un embout étroit, il emporte larves, cocons et miettes. C’est la base de tout traitement anti-mites, et il ne laisse rien derrière lui.' },
        { t: '« La vapeur, ça mouille ? »', x: 'Très peu : elle est dite sèche. La chaleur agit au contact, dans une rainure ou au cœur d’un tapis. Certains bois cirés et certaines étoffes ne l’apprécient pas, nous faisons un essai discret.' },
        { t: '« Et pour ma fourrure ? »', x: 'Le froid. Sac étanche, température constante de congélateur, deux semaines au minimum. La fourrure ressort comme elle est entrée, sans ses occupantes.' },
        { t: '« Il y a un produit ? »', x: 'Seulement si nécessaire. Un insecticide professionnel, déposé dans les fentes par un technicien Certibiocide. On sort les denrées avant et l’on respecte un délai après.' },
        { t: '« À quoi sert ce carton collant ? »', x: 'À compter les mâles qui volent encore. C’est le témoin du traitement. S’il reste vide, bonne nouvelle ; s’il se garnit, vous nous le dites.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que nos clients de Ris-Orangis peuvent demander à une société de désinsectisation',
      items: [
        { t: '« Dites-moi d’abord ce que c’est »', x: 'L’identification est gratuite, sur photo. Elle précède le devis et le traitement, et elle peut conclure qu’il n’y a rien à faire.' },
        { t: '« Je veux connaître le prix avant »', x: 'Dès 120 € TTC, annoncé noir sur blanc. Nous ne découvrons pas de supplément une fois la porte franchie.' },
        { t: '« Parlez-moi normalement »', x: 'Pas de jargon : le technicien montre la larve, le cocon, la fente, et explique son choix en termes simples.' },
        { t: '« Faites attention à mes enfants et à mon chat »', x: 'Le traitement s’adapte aux occupants. Aspiration et vapeur passent en premier, le produit reste dans les fentes, et la gamelle est mise hors de la pièce.' },
        { t: '« Garez-vous un peu plus loin »', x: 'Un véhicule banalisé est possible, il suffit de le demander à la prise de rendez-vous. La discrétion fait partie du service.' },
        { t: '« Et si ça recommence ? »', x: 'Un an de garantie. Vous rappelez, vous décrivez, nous reprenons le dossier et repassons si besoin.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Ris-Orangis : préparez votre témoignage',
      faire: [
        'Écrire la **date du premier papillon**, même approximative.',
        'Lister ce que vous avez **déjà jeté, lavé ou déplacé**.',
        'Prendre une photo du **paquet fermé** puis de son contenu.',
        'Garder le **vêtement abîmé** dans un sac clos, sans le laver tout de suite.',
        'Demander aux **autres occupants** ce qu’ils ont vu, et où.',
      ],
      eviter: [
        'Tout nettoyer **la veille** au point qu’il ne reste aucun indice.',
        'Mélanger dans un même sac **denrées et textiles** suspects.',
        'Remplir la pièce d’un **nuage d’insecticide** acheté au magasin.',
        'Offrir un paquet ouvert à un **voisin** pour ne pas gâcher.',
        'Reprendre de vieilles **boules antimites** : le paradichlorobenzène, présent dans certaines, a été banni des biocides par l’Union européenne en 2008.',
      ],
      note: 'Vous avez les deux problèmes en même temps ? Racontez-les séparément. Notre guide [les 7 différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à ne pas les confondre.',
    },
    tarifsIntro: 'À Ris-Orangis, le devis se construit en parlant : quelle mite, combien de pièces, quels textiles, quelles annexes ? Vos réponses et deux ou trois photos suffisent pour fixer le prix du traitement.',
    garantie: {
      titre: '« J’en ai revu une » : comment fonctionne la garantie d’un an à Ris-Orangis',
      paras: [
        'Dites-le-nous, même si vous n’êtes pas sûr. Une mite isolée, deux semaines après le traitement, provient en général d’un cocon qui avait échappé à l’inspection. Nous vous demanderons si elle était seule, dans quelle pièce, et ce que montre le piège.',
        'Si votre réponse évoque une reprise, nous revenons. Pendant **douze mois**, la recherche du foyer et un traitement complémentaire, si besoin, font partie de l’engagement. Vous n’avez pas à recommencer toute l’histoire : elle est déjà dans nos notes.',
      ],
    },
    pros: {
      titre: 'Professionnels de Ris-Orangis : mieux vaut entendre parler des mites avant ses clients',
      intro: 'Un hôtel de 52 chambres selon l’Insee, des commerces, les zones d’activités du Bois de l’Épine et de l’Orme Pomponne : chaque activité a son signal d’alerte. Encore faut-il qu’il remonte jusqu’à la bonne personne.',
      items: [
        { t: 'Cuisines et cantines', x: 'Le commis qui signale un ver dans la semoule rend service. Nous inspectons la réserve sèche et traitons ses fentes. Le règlement européen n° 852/2004 fait de cette vigilance une obligation.' },
        { t: 'Hôtellerie', x: 'Une remarque de la gouvernante sur une moquette dégarnie sous un lit mérite un contrôle. Chambres, lingerie et réserve de couvertures sont visitées entre deux séjours.' },
        { t: 'Entrepôts et magasins', x: 'Un retour client, une palette poussiéreuse de soie : nous partons du lot désigné et élargissons rayon par rayon. Devis selon la surface.' },
        { t: 'Gestionnaires d’immeubles', x: 'Trois signalements dans une cage d’escalier justifient une visite commune. Déroulé et contacts sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Cinq phrases à garder en tête pour ne plus avoir de mites à Ris-Orangis',
      items: [
        { t: '« Je transvase en rentrant »', x: 'Un bocal à joint protège son contenu, et surtout protège les autres si ce contenu était atteint.' },
        { t: '« Je finis avant de racheter »', x: 'Le paquet entamé passe devant. Un stock qui tourne vite laisse peu de temps à une larve pour grandir.' },
        { t: '« Je lave, puis je range »', x: 'Pas l’inverse. La sueur attire les larves vers un col, et une housse fermée ne sert que si le vêtement est propre.' },
        { t: '« Je regarde dessous »', x: 'Tapis, canapé, commode : un passage d’aspirateur sur l’envers et les bordures, plusieurs fois par an.' },
        { t: '« Je le signale tôt »', x: 'À un proche, au gardien, à nous. Un papillon mentionné aujourd’hui évite un inventaire complet dans deux mois.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Ris-Orangis (91130) : dites-le en une phrase, nous prenons la suite',
      paras: [
        '« Il y a des vers dans la réserve et j’ouvre à midi. » « Le berceau est à côté du tapis infesté. » Certaines **urgences** se comprennent tout de suite. D’autres peuvent attendre deux jours sans dommage, et nous vous le dirons aussi, avec les gestes à faire d’ici là.',
        'Notre numéro, le **07 68 07 72 19**, est ouvert 7j/7, soirs et week-ends sans majoration. Vous parlez à un **exterminateur** qui connaît les deux espèces, qui fixe le prix du traitement et l’heure de passage, et qui prend ensuite la route depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'Des mites chez vous, faut-il en parler à la **mairie** de Ris-Orangis ? Non, si le logement est entretenu : occupant, bailleur ou syndic suffisent. Oui, si un appartement insalubre ou un local abandonné sert de réservoir à tout un immeuble et que personne ne répond à vos courriers.',
  },
}

export default fiche
