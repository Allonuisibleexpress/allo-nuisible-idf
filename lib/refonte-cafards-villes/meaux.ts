// Cafards à Meaux (77100) : page écrite le 23/12/2026 pour la ville. Fil conducteur : l’emménagement, des cartons au premier anniversaire dans les murs.
// Faits : geo.api.gouv.fr (77284), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/meaux.txt).
// Écartés par prudence : caves voûtées du centre (non sourcées), parts de logement social antérieures à 2023, projets d’aménagement et de transport.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77284', 'Meaux')
const INSEE = { label: 'Insee, dossier complet, Meaux (77284) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77284' }
const WIKI_MEAUX = wiki('Meaux', 'quartiers, boucle de la Marne, rénovation de Beauval, gare')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un camion devant l’immeuble, des cartons dans l’entrée, un réfrigérateur qui monte au troisième : à Meaux, on s’installe tous les jours. Les cafards aussi profitent du voyage, ou attendent derrière le meuble que le locataire précédent a laissé. Avant les clés, le jour du déménagement ou un an plus tard, voici quoi regarder et comment nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Meaux (77100) : repartir d’une cuisine saine',
    paras: [
      'Meaux est la commune la plus peuplée de Seine-et-Marne : **56 905 habitants**, **26 235 logements**, dont **80,0 % d’appartements** (Insee, 2023). C’est aussi une ville où l’on change d’adresse. **9 208 ménages**, soit 38,1 % du total, occupent leur logement depuis moins de cinq ans. Chaque installation fait circuler des appareils, des meubles de cuisine et des provisions, c’est-à-dire tout ce qu’une blatte peut habiter.',
      'Le rôle de notre **société de désinsectisation** est de dater l’histoire autant que de la terminer. Les insectes étaient-ils là avant vous ? Sont-ils arrivés avec un achat ? Viennent-ils d’à côté ? Des traces anciennes sous une charnière, des étuis vides derrière le four ou, au contraire, un seul foyer tout neuf autour d’un appareil : ces indices n’appellent pas le même traitement ni le même courrier.',
      'Nos techniciens viennent de **Saint-Maurice**, en semaine comme le week-end, et la soirée ne coûte pas plus cher que la matinée. Un emménagement réserve parfois d’autres surprises : nous avons une page sur les [punaises de lit à Meaux](/punaises-de-lit/meaux), une sur les [puces à Meaux](/puces/meaux), qui peuvent attendre dans un logement vide, une sur les [souris à Meaux](/souris/meaux) et une sur la [dératisation à Meaux](/deratisation/meaux).',
    ],
  },
  chiffres: [
    { valeur: '9 208 ménages', texte: 'installés à Meaux depuis moins de cinq ans (3 094 depuis moins de deux ans, 6 114 depuis deux à quatre ans). Chacun a ouvert un jour des placards dont il ignorait le passé.', source: INSEE },
    { valeur: '5 710', texte: 'résidences principales achevées de 2006 à 2020, soit 23,9 % de celles construites avant 2021. Un immeuble récent a lui aussi des gaines, des moteurs tièdes et des colis : l’âge du mur n’est pas une protection.', source: INSEE },
    { valeur: '6 mm', texte: 'environ : la longueur d’une oothèque de blatte germanique, qui contient une trentaine d’œufs. Un rabat de carton ou un joint de réfrigérateur suffit à la cacher.', source: WIKI_GERMANIQUE },
    { valeur: '30 000', texte: 'descendants possibles, et davantage, en un an pour une seule femelle germanique, selon l’université de Californie. Le premier mois dans les murs est donc le bon moment pour agir.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'S’installer à Meaux sans les cafards : cinq adresses, cinq états des lieux',
    intro: 'La Marne dessine une boucle au milieu de la ville, le canal de l’Ourcq trace une deuxième ligne d’eau, et chaque quartier a son type de logement. Pour chacun, voici ce que nous demandons à voir avant de poser les meubles, ou juste après.',
    zones: [
      {
        nom: 'Le centre et la cathédrale, au-dessus des boutiques',
        texte: 'Mairie, cathédrale Saint-Étienne, promenades piétonnes, commerces : le cœur de Meaux se visite à pied et s’habite à l’étage. À Meaux, **1 309 résidences principales** ont été achevées avant 1919 (Insee). Dans un logement ancien, la cuisine a pu changer de place : nous cherchons l’ancienne arrivée d’eau, le trou resté ouvert derrière un placard, la conduite partagée avec le rez-de-chaussée. Une visite avant l’achat ou la signature laisse le temps de poser ces questions.',
        photo: photoVille('meaux', 'vieux-chapitre.jpg', 'Le vieux chapitre de Meaux, bâtiment de pierre à tourelles et maison à colombage accolée', 'Le **vieux chapitre**, près de la cathédrale : dans un logement ancien du centre, on cherche d’abord les tuyaux qui ne servent plus.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Meaux_%2877%29_Palais_%C3%89piscopal_Vieux_Chap%C3%AEtre_313.jpg'),
      },
      {
        nom: 'Le Marché, dans la boucle de la Marne',
        texte: 'Ce quartier entouré par la rivière abrite le **marché couvert**. On y rapporte des cageots, on y stocke des bouteilles, on y reçoit des livraisons. Pour l’habitant qui arrive, la règle est de garder les emballages du marché loin de la cuisine tant que les placards ne sont pas vérifiés. Pour le commerçant qui reprend un local, nous conseillons un contrôle **avant** l’arrivée du matériel : une chambre froide déjà branchée ne se déplace plus aussi facilement.',
        photo: photoVille('meaux', 'pont-marche-lanternes.jpg', 'Pont de pierre à arches sur la Marne, avec lanternes et suspensions fleuries, devant des immeubles du centre de Meaux', 'Le **pont du Marché** : côté marché couvert, un local se contrôle vide, avant que le matériel n’arrive.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_March%C3%A9_-_Meaux_(FR77)_-_2024-07-20_-_2.jpg'),
      },
      {
        nom: 'Beauval et Dunant, une ville qui se reconstruit',
        texte: '**Beauval**, quartier le plus peuplé de Meaux, et **Dunant**, l’ancienne Pierre-Collinet, sont faits en grande partie d’appartements. Beauval a vu disparaître plusieurs grandes tours et d’autres logements les remplacer, rappelle Wikipédia. Quand une famille est relogée, ses affaires partent avec elle. Contrôler l’électroménager **avant le départ** évite d’offrir aux blattes une adresse neuve. Dans un immeuble habité de longue date, nous demandons plutôt qui a déjà signalé des insectes, à quel étage et de quel côté du palier.',
        photo: photoVille('meaux', 'canal-beauval.jpg', 'Le chemin de halage du canal de l’Ourcq au sud du quartier de Beauval à Meaux', 'Le **canal de l’Ourcq** au sud de Beauval : lors d’un relogement, les appareils se vérifient avant de monter dans le camion.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_%C3%A0_Meaux_au_sud_du_quartier_de_Beauval.jpg'),
      },
      {
        nom: 'Grande-Île et Luxembourg, la première chambre d’étudiant',
        texte: 'La médiathèque du Luxembourg et l’IUT donnent à ce secteur son rythme de rentrée. Un premier logement se meuble vite, avec un micro-ondes récupéré chez un cousin et une étagère trouvée en ligne. Meaux compte **2 286 résidences principales d’une seule pièce** : là, l’appareil douteux dort à deux mètres de l’oreiller. Cinq minutes d’examen sur le palier, lampe à la main, valent mieux qu’une nuit blanche. Au bord de l’eau, nous regardons aussi le niveau bas de l’immeuble et l’étanchéité de ses regards.',
        photo: photoVille('meaux', 'marne-grande-ile-quai.jpg', 'La Marne vue depuis le quai de la Grande-Île à Meaux, avec un pont et des façades blanches', 'Le **quai de la Grande-Île** : dans un studio, le micro-ondes de récupération s’examine avant de passer la porte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marne_vue_depuis_quai_Grande_%C3%8Ele_Meaux_1.jpg'),
      },
      {
        nom: 'Les Hauts de Chantereine, la maison que l’on vient d’acheter',
        texte: 'Sur la route de Varreddes, près du Mémorial américain, ce quartier se compose entièrement de **pavillons**. La ville totalise **4 781 maisons**. À l’achat, on inspecte la toiture et la chaudière, rarement l’arrière du lave-linge. Faites-le : la buanderie, le dessous de l’évier et le bas de la porte de garage disent si une blatte circule. Un propriétaire a un avantage sur le locataire d’immeuble, il décide seul du traitement et peut fermer lui-même les passages.',
        photo: photoVille('meaux', 'monument-americain.jpg', 'Le monument américain de Meaux, grand groupe sculpté sur un socle de pierre, sous un ciel bleu', 'Le **monument américain**, voisin des pavillons des Hauts de Chantereine : à la visite d’une maison, on ouvre aussi la buanderie.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meaux_%2877%29%2C_monument_de_la_Libert%C3%A9_%C3%A9plor%C3%A9_%28m%C3%A9morial_am%C3%A9ricain%29_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un insecte entre deux cartons : est-ce bien un cafard, et lequel ?',
    intro: 'Un logement vide abrite toutes sortes de petites bêtes, et l’on s’alarme parfois pour un coléoptère égaré. Avant d’appeler le propriétaire, comparez votre photo à ces quatre images : elles donnent aussi un indice sur l’ancienneté du problème.',
    items: [
      {
        nom: 'La voyageuse : blatte germanique',
        texte: 'Elle mesure de **13 à 16 mm**, porte une robe brun clair et deux traits foncés derrière la tête. Elle vit à l’intérieur, près de l’eau et de la chaleur, y compris dans l’électroménager : c’est donc elle que l’on transporte sans le savoir. Si elle apparaît quelques jours après la livraison d’un appareil, isolez cet appareil et montrez-nous-le en premier ([tout sur le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : l’espèce des appareils et des cuisines, donc celle des déménagements.' },
      },
      {
        nom: 'La résidente du sous-sol : blatte orientale',
        texte: 'Plus grande, **18 à 29 mm**, elle est brun très foncé ou noire, avance sans hâte et ne vole pas. Caves, égouts et canalisations lui conviennent. On la relie plus au bâtiment qu’à un carton de vaisselle. Si vous la trouvez en entreposant vos affaires à la cave, remontez les cartons sur une étagère et prévenez le gestionnaire ([le cafard noir de la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : quand elle se montre à la cave, la recherche porte sur le bâtiment et non sur vos meubles.' },
      },
      {
        nom: 'L’étui oublié : oothèque',
        texte: 'Un petit fourreau brun, nervuré, long d’**environ 6 mm**. La femelle germanique le porte presque jusqu’à l’éclosion ; l’incubation dure une trentaine de jours. Une série d’étuis vides et poussiéreux au dos d’un meuble fixe parle d’une occupation ancienne. Photographiez-les en place, avant tout nettoyage : ce sont les pièces les plus parlantes d’un état des lieux ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle portant son **oothèque** : des étuis vides au dos d’un meuble racontent ce qui s’est passé avant vous.' },
      },
      {
        nom: 'La relève : jeunes blattes',
        texte: 'Longues de **3 mm** à la naissance, sombres, dépourvues d’ailes, elles se faufilent dans la rainure d’un tiroir. Un appareil livré le mois dernier autour duquel on ne voit que des jeunes fait penser à un étui éclos sur place. Le foyer est alors petit, et c’est une bonne nouvelle : traité tout de suite, il a moins de chances de gagner la pièce voisine.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : regroupées autour d’un seul appareil, elles désignent un foyer récent.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les cafards changent d’adresse à Meaux : appareils, trois-pièces, logements vides',
    paras: [
      'Commençons par ce qui roule. Un réfrigérateur, un four ou un lave-vaisselle contient un moteur tiède, une isolation, des dizaines de recoins. Débranché le matin et rebranché le soir, il n’a pas forcément perdu ses occupants. À Meaux, **3 094 ménages** ont emménagé depuis moins de deux ans : imaginez le nombre d’appareils qui ont changé de cuisine. La vigilance consiste à regarder, non à jeter. Un appareil contrôlé, aspiré et surveillé quelques jours peut très bien resservir.',
      'Vient ensuite ce qui reste. Le trois-pièces est le format le plus répandu à Meaux : **7 446** résidences principales, soit 30,8 %. Quand un occupant s’en va, la cuisine équipée ne le suit pas. Socle, colonne de four, tiroir sous la plaque : la colonie peut survivre un certain temps de miettes et de graisse. **1 793 logements** étaient vacants en 2023. Une remise de clés est le meilleur moment pour soulever les plinthes, puisque rien n’est encore rangé.',
      'Il y a aussi ce qui se partage. Meaux compte **20 979 appartements**, donc des milliers de cuisines qui ont un voisin de palier, du dessus ou du dessous. Une cloison refaite, une gaine, un passage de câble : la frontière entre deux logements n’est jamais tout à fait étanche. Un nouvel arrivant dont l’évier est propre peut hériter d’un problème né de l’autre côté. Avant d’accuser qui que ce soit, trois pièges numérotés montrent d’où viennent les captures.',
      'Reste l’eau, partout sur le plan de la ville : la Marne et sa boucle, le canal de l’Ourcq, celui de Chalifert, le canal Cornillon. Rien ne permet d’affirmer qu’habiter près d’une berge amène des cafards, et la blatte des cuisines n’en vient pas. En revanche, un sous-sol humide convient à l’espèce orientale. Dans un immeuble proche de la rivière, nous vérifions donc l’état des siphons et des tampons avant de regarder les étages.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Meaux (77100) : quatre rendez-vous, de la visite au premier bilan',
    etapes: [
      { t: 'Le tri à distance', x: 'Vous envoyez une photo de l’insecte et vous nous dites depuis quand vous vivez là. Cette date change nos questions. Vous recevez un prix : **dès 120 € TTC pour un T1 ou un T2**, devis gratuit pour un trois-pièces, une maison ou un local commercial ([tarifs du traitement anti-cafards](/tarifs/cafards)).' },
      { t: 'L’état des lieux des insectes', x: 'Le technicien ouvre ce qui ne l’est jamais, éclaire les fixations et sépare l’ancien du récent : traces sèches, mues, étuis, blattes vivantes. Il note ce qui vous appartient et ce qui était là. Vous gardez ces constatations par écrit.' },
      { t: 'La pose, meuble par meuble', x: 'Le **gel appât** est déposé dans les charnières, sous les socles et contre les moteurs. La **vapeur sèche** passe sur les surfaces qui supportent la chaleur. Une pulvérisation d’**insecticide professionnel**, faite par nos techniciens **Certibiocide**, vient en renfort si la colonie a quitté la cuisine.' },
      { t: 'Le bilan', x: 'Les pièges datés sont relus au contrôle prévu par votre devis. Une fois l’activité éteinte, nous rebouchons les passages repérés et remettons l’attestation. La **garantie court un an** : elle vous accompagne jusqu’à votre premier anniversaire dans les murs.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Meaux (77100) : cinq emménagements types, cinq scénarios',
    cas: [
      { t: 'Situation type : les clés datent d’hier', x: 'L’appartement est vide, propre, repeint. En posant la première assiette, la locataire voit filer une blatte sous le socle. Rien n’est encore déballé : c’est idéal. Plinthes déclipsées, appât posé, cartons gardés au salon sur une bâche. Elle signale l’insecte à l’agence avec des photos prises avant l’arrivée de ses meubles.' },
      { t: 'Situation type : le réfrigérateur d’occasion', x: 'Acheté le samedi, branché le dimanche ; dix jours après, de petites bêtes noires courent autour. Nous tirons l’appareil, traitons le compartiment moteur et entourons son emplacement de pièges. Les placards voisins restent vides de captures : le foyer n’a pas eu le temps de s’étendre.' },
      { t: 'Situation type : le relogement d’une famille', x: 'Le déménagement est fixé et l’ancienne cuisine a des cafards. On traite sur place d’abord, puis on trie : vaisselle lavée, provisions en boîtes, appareils contrôlés, vieux cartons jetés. Un piège attend déjà sous l’évier du nouveau logement, pour vérifier que personne n’a suivi.' },
      { t: 'Situation type : la reprise d’un snack', x: 'Le repreneur visite un local fermé depuis des semaines. Derrière la friteuse, des étuis vides ; sous le bac à plonge, des traces. Le traitement se fait rideau baissé, avant la mise en place du nouveau matériel. Le jour de l’ouverture, le registre a déjà sa première page.' },
      { t: 'Situation type : le voisin s’en va', x: 'Tout était calme, puis l’appartement mitoyen se vide et des blattes traversent. Privées de repas, elles cherchent ailleurs. Nous plaçons l’appât contre le mur commun et proposons au gestionnaire de traiter le logement libre avant la relocation, tant que les meubles n’y sont pas.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à l’entrée dans les lieux à Meaux : propriétaire, locataire ou syndic, qui prend en charge ?',
    paras: [
      'Meaux compte **14 768 ménages locataires**, soit 61,1 %, dont 7 312 en logement HLM loué vide (Insee, 2023). Pour eux, l’article 6 de la loi du 6 juillet 1989 est clair sur le principe : le logement remis doit être décent et **exempt de toute infestation d’espèces nuisibles et parasites**. Des cafards découverts la première semaine sont donc à signaler au bailleur sans attendre. S’il estime que l’occupant les a apportés, ce sont les constatations qui feront avancer la discussion.',
      'Le mot-clé est la **date**. Photographiez les placards vides le jour de la remise des clés, l’intérieur des charnières compris. Si vous trouvez des traces ensuite, demandez par écrit, sans tarder, que l’état des lieux soit complété. Décrivez, joignez les images, demandez un traitement. En cas de désaccord, l’**ADIL** renseigne gratuitement et le **conciliateur de justice** aide à trouver un accord ; il ne tranche pas à votre place.',
      'Vous venez d’acheter ? Le traitement de votre logement est à votre charge, et le syndic prend le relais pour les caves, les gaines et les locaux communs. La désinsectisation des parties communes figure parmi les **charges récupérables** auprès des locataires, d’après service-public.fr. Notre compte rendu distingue les deux périmètres, ce qui évite de longs échanges ([copropriété, location : qui paie](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'J’emménage à Meaux dans deux semaines, faut-il traiter avant d’apporter mes meubles ?', a: 'Seulement si des traces ou des insectes ont été trouvés. Posez trois pièges dans la cuisine vide dès que vous avez les clés et relevez-les après quelques nuits. S’ils capturent une blatte, un logement sans meubles est plus simple à traiter. S’ils restent vides, déballez tranquillement et gardez-en un sous l’évier.' },
    { q: 'Combien coûte un traitement contre les cafards à Meaux ?', a: 'Pour un T1 ou un T2, il commence à **120 € TTC**. Un trois-pièces, une maison ou un commerce fait l’objet d’un devis gratuit, établi d’après vos photos et la surface touchée. Vous connaissez le total avant la visite ([voir les tarifs](/tarifs/cafards)).' },
    { q: 'Mon logement de Meaux est neuf, comment peut-il y avoir des cafards ?', a: 'Un bâtiment récent ne les empêche pas d’entrer. Ils voyagent dans un appareil, un colis ou un meuble, puis profitent des gaines techniques. L’avantage du neuf est que la source se retrouve plus vite : peu de reprises, peu de vieux tuyaux, et des achats dont on connaît la date.' },
    { q: 'Comment contrôler un réfrigérateur d’occasion avant de le monter ?', a: 'Sur le palier, passez une lampe derrière la grille du moteur, sous le bac d’évaporation et dans les plis des joints. Cherchez des grains noirs, des mues, de petits étuis bruns. En cas de doute, laissez-le débranché hors de la cuisine, posé entre deux pièges, et envoyez-nous des photos.' },
    { q: 'Je quitte un appartement infesté de Beauval : comment ne pas emporter les cafards ?', a: 'Traitez avant de partir, pas après. Jetez les vieux cartons et les sacs en papier, lavez la vaisselle, enfermez les provisions dans des boîtes. Videz et inspectez chaque appareil. Emballez la cuisine en dernier et déballez-la en premier, pour repérer tout de suite un passager.' },
    { q: 'Le marché couvert de Meaux peut-il me faire rapporter des cafards ?', a: 'Un insecte peut se glisser dans n’importe quel cageot, mais nous n’avons aucun élément qui vise ce marché. Gardez un geste simple : transvasez fruits et légumes dans vos propres contenants et ne rangez pas la caisse sous l’évier. Cette précaution vaut pour tous les achats, livraisons comprises.' },
    { q: 'J’habite près de la Marne, les cafards viennent-ils de la rivière ?', a: 'Non, pas la petite blatte des cuisines, qui vit à l’intérieur des bâtiments. L’espèce orientale, elle, aime les caves, les égouts et les canalisations. Si vous trouvez de grands insectes noirs au sous-sol, faites vérifier les regards et les siphons plutôt que la berge.' },
    { q: 'Mon premier studio d’étudiant à la Grande-Île a des cafards : que dire à mes parents et au propriétaire ?', a: 'La même chose aux deux, avec des photos. Écrivez au propriétaire la date, la pièce et le nombre d’insectes vus, puis demandez une intervention. Vos parents peuvent nous transmettre les images si cela vous aide. Entre-temps, rangez la nourriture au réfrigérateur ou en boîte fermée.' },
    { q: 'Dans un pavillon des Hauts de Chantereine, faut-il traiter le jardin ?', a: 'Non, une pulvérisation dehors n’a pas d’intérêt contre la blatte germanique, qui vit dans la maison. Le traitement se concentre sur la cuisine, la buanderie et leurs canalisations. Pour des insectes noirs venus du garage, nous regardons le seuil de la porte, les évacuations et les objets posés au sol.' },
    { q: 'Je vis à l’hôtel en attendant mon logement : dois-je contrôler mes valises ?', a: 'Oui, c’est une bonne habitude partout. Gardez les valises fermées et surélevées, sans nourriture dedans. Au moment d’entrer chez vous, ouvrez-les dans la baignoire ou sur le carrelage et secouez les poches. L’Insee recense **4 hôtels et 221 chambres** à Meaux ; ce chiffre ne dit rien de leur état sanitaire.' },
    { q: 'Peut-on déballer les cartons pendant que le gel agit ?', a: 'Oui, dans les autres pièces sans difficulté. Dans la cuisine, attendez le feu vert du technicien pour les placards traités et ne frottez pas les points d’appât. Commencez par la vaisselle rangée en hauteur. Pliez chaque carton vidé et sortez-le avant la nuit : c’est un abri de moins.' },
    { q: 'Pourquoi le gel acheté en magasin n’a-t-il rien changé ?', a: 'Plusieurs raisons sont possibles : points mal placés, quantité trop faible, nourriture plus tentante juste à côté, ou bombe insecticide passée au même endroit. L’UC IPM compte d’ailleurs une semaine ou davantage avant une baisse nette. Notre article détaille [les causes d’échec du gel anti-cafard](/blog/gel-anti-cafard-ne-marche-pas).' },
    { q: 'L’ancien locataire avait des cafards, ses meubles de cuisine sont restés : faut-il les remplacer ?', a: 'Pas nécessairement. Un caisson sain, traité et refermé au bon endroit peut rester en place. Le remplacement se discute quand le panneau est gonflé par l’eau ou se défait. Attendez dans tous les cas la fin du traitement, sinon la colonie s’en va dans la pièce d’à côté pendant les travaux.' },
    { q: 'Le bruit et les vibrations d’un déménagement font-ils sortir les cafards ?', a: 'Déplacer un meuble les dérange et peut les faire courir en plein jour. Ce n’est pas le signe d’une aggravation soudaine : ils étaient dessous. Profitez-en pour photographier, passer l’aspirateur, puis jeter le sac fermé à l’extérieur. Ne vaporisez rien, vous les pousseriez dans les plinthes.' },
    { q: 'Mon bébé dort dans la pièce voisine de la cuisine : quelles précautions pour le traitement ?', a: 'Dites-le-nous à la prise de rendez-vous. Le gel se place dans des fentes fermées, loin des mains et des jouets, et nous vous montrons les emplacements. Si une pulvérisation devient nécessaire, toute la famille quitte le logement pendant la durée annoncée, puis vous aérez avant de le recoucher.' },
    { q: 'Les cafards ont-ils un effet sur la santé de ma famille ?', a: 'Oui, ils peuvent en avoir un : leurs débris contiennent des allergènes susceptibles d’aggraver l’asthme. Ils circulent aussi entre poubelle et plan de travail. Lavez les surfaces avant de cuisiner, protégez les aliments et consultez un médecin si une gêne respiratoire apparaît.' },
    { q: 'Est-ce une urgence si je vois un seul cafard le soir de mon arrivée ?', a: 'Pas forcément, mais ne l’oubliez pas. Gardez-le dans un bocal, posez des pièges et appelez-nous avec une photo. L’**urgence** est réelle si vous en voyez plusieurs en pleine lumière, si une personne fragile vit là ou si vous ouvrez un commerce alimentaire dans la semaine.' },
    { q: 'Que signifie la garantie d’un an si je déménage de nouveau ?', a: 'Elle concerne les pièces que nous avons traitées, à l’adresse inscrite sur l’attestation. Elle ne suit donc pas vos meubles. Prévenez-nous avant un nouveau départ : nous vous dirons quoi contrôler, et l’attestation pourra être remise au propriétaire avec les clés.' },
    { q: 'Venez-vous dans les communes autour de Meaux ?', a: 'Oui : Nanteuil-lès-Meaux, Villenoy, Crégy-lès-Meaux, Mareuil-lès-Meaux, Poincy ou Trilport, il suffit de nous appeler. Vers l’ouest, sans être voisines de Meaux, [Villeparisis](/cafards/villeparisis) et [Chelles](/cafards/chelles) ont leur page. Le reste du département est sur [cafards en Seine-et-Marne](/cafards/seine-et-marne).' },
    { q: 'Quels documents recevrai-je après l’intervention ?', a: 'Une attestation avec la date, l’adresse, les pièces traitées et les produits employés. Elle est utile pour un bailleur, un syndic, une agence ou un contrôle d’hygiène. Conservez-la avec l’état des lieux d’entrée : vous serez content de la retrouver à la sortie.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_MEAUX,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Meaux (77100) : la liste à garder avec vos clés',
      points: [
        '**Avant les meubles** : plinthes soulevées, charnières photographiées, trois pièges dans la cuisine vide.',
        '**Avant le camion** : appareils contrôlés, vieux cartons jetés, provisions en boîtes.',
        '**Prix de départ** : 120 € TTC pour un T1 ou un T2, devis gratuit au-delà ([tarifs](/tarifs/cafards)).',
        '**Locataire** : signalement écrit et daté au bailleur dès la première trace.',
        '**Immeuble récent** : il a aussi des gaines, ne l’écartez pas trop vite.',
        '**Patience** : comptez au moins sept jours avant une baisse nette avec le gel.',
        '**Contact** : 07 68 07 72 19, photo par WhatsApp, tous les jours. Garantie d’un an.',
      ],
    },
    barometre: 'Les chiffres sur les logements et les emménagements viennent de l’Insee ; ils ne comptent pas les cafards. Nous n’avons trouvé aucune mesure publique de l’infestation à Meaux et ne prétendons pas en avoir une. Pour comprendre pourquoi une colonie prend dans un immeuble, lisez [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    interventionNote: 'Les images de chantier présentées sur cette page ont été prises lors d’interventions réelles de notre équipe en Île-de-France. Pour connaître le détail des produits et des étapes, consultez notre service de [traitement des cafards et des blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Logement vide, meublé ou en plein déballage : quel traitement anti-cafards choisir à Meaux ?',
      intro: 'Une même blatte ne se traite pas de la même façon dans une cuisine nue et dans une cuisine en service. L’état du logement guide la méthode autant que l’espèce.',
      items: [
        { t: 'Cuisine en service : priorité au gel appât', x: 'Quelques points dans les zones abritées, et la vie continue. Les blattes viennent se nourrir puis retournent mourir au refuge. L’université de Californie obtient avec les appâts de meilleurs résultats qu’avec les pulvérisations.' },
        { t: 'Logement vide : la pulvérisation ciblée devient plus facile', x: 'Sans vaisselle ni enfant sur place, le technicien accède au dos des caissons et au bas des murs. L’insecticide professionnel se pose en bande étroite, là où des insectes ont été vus. Un délai est respecté avant d’apporter les meubles.' },
        { t: 'Appareil suspect : la vapeur, avec discernement', x: 'La chaleur agit au contact sur un joint, une grille, un pied métallique. Elle n’est pas dirigée vers un moteur ou une carte électronique. Pour ces parties, l’appât et les pièges prennent la suite.' },
        { t: 'Mur mitoyen : le piège avant tout produit', x: 'Un capteur collant de chaque côté du tuyau, une semaine d’observation, et l’on sait si l’insecte vient de chez vous. Ce petit délai évite de traiter la mauvaise cuisine.' },
        { t: 'Dernier jour : le colmatage', x: 'Joint, mortier, plaque autour des canalisations. C’est la seule étape qui reste après nous, et elle profitera à l’occupant suivant. Elle vient en fin de traitement, pour ne pas enfermer les insectes du mauvais côté.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous appeler pour des cafards à Meaux, avant ou après le déménagement',
      items: [
        { t: 'Nous lisons les traces', x: 'Sèches, fraîches, dispersées, groupées : elles aident à situer l’arrivée des insectes par rapport à la vôtre.' },
        { t: 'Nous tenons compte du camion', x: 'Une date de départ, une livraison de cuisine, une remise de clés : le calendrier du traitement se construit autour.' },
        { t: 'Nous écrivons ce que nous voyons', x: 'Le compte rendu décrit des faits, sans désigner de responsable. C’est ce qui le rend utilisable par un bailleur ou un syndic.' },
        { t: 'Nous n’imposons pas la benne', x: 'Un meuble ou un appareil récupérable est traité, pas condamné. Nous disons franchement quand il ne l’est plus.' },
        { t: 'Nous sommes certifiés', x: 'Chaque technicien qui manipule un insecticide professionnel possède le **Certibiocide**.' },
        { t: 'Nous restons joignables', x: 'Le soir, le dimanche, trois mois plus tard : même numéro, et une garantie d’un an sur les pièces traitées.' },
      ],
    },
    attente: {
      titre: 'Cartons ouverts et cafards en vue : que faire à Meaux avant notre passage ?',
      faire: [
        'Regrouper les **cartons** dans la pièce la plus éloignée de la cuisine.',
        'Écrire sur une feuille la **date d’arrivée** de chaque appareil.',
        'Conserver un **insecte** dans un flacon fermé.',
        'Glisser un **piège daté** derrière le réfrigérateur et un autre sous l’évier.',
        'Avertir l’**agence ou le bailleur** par un message que vous garderez.',
      ],
      eviter: [
        'Remplir les **placards** avant qu’ils n’aient été vus.',
        'Récurer les **charnières** : les indices partiraient avec la mousse.',
        'Déposer un **appareil suspect** dans le hall ou chez un ami.',
        'Vider une **bombe insecticide** sur le futur emplacement du gel.',
        'Démonter la **cuisine équipée** sans l’accord du propriétaire.',
      ],
      note: 'Vous avez trouvé un petit étui brun au fond d’un tiroir ? Notre article sur les [œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre) aide à savoir s’il est encore plein.',
    },
    tarifsIntro: 'À Meaux, **7 494** résidences principales ont une ou deux pièces, le format qui correspond à notre prix de départ. Pour les autres, le devis dépend du nombre de points d’eau, de l’étendue de la colonie et de l’accès aux meubles. Un logement encore vide se prépare plus vite : pensez à nous l’indiquer.',
    garantie: {
      titre: 'De l’emménagement au premier anniversaire : un an de garantie contre les cafards à Meaux',
      paras: [
        'L’attestation porte une date ; ajoutez douze mois, et vous avez la durée de la garantie. Une blatte aperçue dans une pièce traitée pendant cette période ? Envoyez-nous la photo et dites-nous ce qui a changé depuis : meuble acheté, voisin arrivé, plomberie refaite. Nous reprenons le dossier et organisons la suite du traitement.',
        'Nous distinguons la reprise d’un ancien foyer d’une introduction nouvelle, parce que le remède diffère. Dans le premier cas, l’appât est renouvelé au même endroit. Dans le second, nous cherchons l’objet ou le passage. Gardez un piège en service sous l’évier : c’est lui qui donnera l’alerte le plus tôt.',
      ],
    },
    pros: {
      titre: 'Reprendre un commerce, ouvrir un hôtel, accueillir des résidents à Meaux : les cafards se préviennent avant l’ouverture',
      intro: 'Le règlement (CE) 852/2004 attend des exploitants alimentaires des procédures contre les organismes nuisibles. Le plus simple est de les prévoir pendant les travaux, pas la veille d’un contrôle.',
      items: [
        { t: 'Restaurants et snacks', x: 'Visite du local nu, passages à fermer par l’artisan, emplacements des pièges choisis avec le plan de cuisine. Voir [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Commerçants du marché et du centre', x: 'Un contrôle de la réserve et du matériel d’occasion avant leur mise en service, puis un relevé régulier des pièges.' },
        { t: 'Hôtels', x: 'Les chambres se vérifient par groupes, avec l’office et la lingerie. Un signalement de client reçoit une réponse datée.' },
        { t: 'Foyers, Ehpad et bureaux', x: 'À chaque arrivée de résident ou d’équipe, un coup d’œil aux appareils apportés. Nous adaptons l’horaire et la méthode aux personnes présentes.' },
      ],
    },
    prevention: {
      titre: 'Un an à Meaux sans cafards : cinq rendez-vous à inscrire au calendrier',
      items: [
        { t: 'Le premier soir', x: 'Pièges posés, poubelle à couvercle, provisions regroupées dans une seule caisse fermée. Le reste peut attendre.' },
        { t: 'La première semaine', x: 'Tous les cartons vidés sont sortis. Gardez les papiers et la vaisselle ancienne dans des bacs en plastique plutôt que dans du carton ondulé.' },
        { t: 'Le premier mois', x: 'Un tour des robinets et des joints : une goutte régulière nourrit la soif d’une colonie. Le bailleur ou le plombier est prévenu si nécessaire.' },
        { t: 'Le changement de saison', x: 'On tire le réfrigérateur, on aspire la grille, on regarde le mur. L’opération prend moins de temps qu’un café.' },
        { t: 'Le premier anniversaire', x: 'Pièges remplacés, attestation relue, photos des placards mises à jour. Vous connaissez désormais votre cuisine mieux que personne.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Meaux (77100) : le camion attend, le bébé arrive, le rideau se lève',
      paras: [
        'Certaines dates ne se déplacent pas. Une remise de clés, un retour de maternité, une ouverture de commerce : appelez le **07 68 07 72 19** et commencez votre phrase par cette date. Nous vous dirons sincèrement ce qui peut être fini avant et ce qui se terminera après, car un appât a besoin de plusieurs jours.',
        'En **urgence**, l’**exterminateur** s’occupe d’abord de l’endroit où l’on prépare les repas et de celui où l’on dort. Il isole l’appareil en cause, retire les insectes visibles, pose le traitement et laisse une fiche avec les gestes du lendemain. La recherche des passages plus lointains se poursuit au rendez-vous de contrôle.',
      ],
    },
    mairieNote: 'La mairie de Meaux n’intervient pas chez un particulier pour des cafards. Le bon ordre est le suivant : le **bailleur** ou l’agence si vous louez, le **syndic** si les insectes occupent une cave ou une gaine. Si un logement devient insalubre et que vos courriers restent sans réponse, demandez en mairie quel service reçoit ce type de signalement.',
  },
}

export default fiche
