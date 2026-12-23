// Cafards à Villeparisis (77270) : page écrite le 23/12/2026 pour la ville. Fil conducteur : le circuit des provisions (marché, coffre, réserve, cuisine, poubelle).
// Faits : geo.api.gouv.fr (77514), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/villeparisis.txt).
// Écartés par prudence : cité au nom mal orthographié dans l’article, « un des plus grands marchés du secteur » (non mesuré), château de Morfondé (projet), communes limitrophes (liste absente du dossier).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77514', 'Villeparisis')
const INSEE = { label: 'Insee, dossier complet, Villeparisis (77514) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77514' }
const WIKI_VILLEPARISIS = wiki('Villeparisis', 'halle et place du Marché, quartiers, Vieux Pays, parcs d’activités, canal de l’Ourcq')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Mercredi, vendredi, dimanche : trois matins par semaine, Villeparisis remplit ses cabas sous la halle. Le reste du temps, ce sont les colis, les packs d’eau et les courses du samedi. Si un cafard s’est installé chez vous, il vit quelque part sur ce trajet, entre le coffre de la voiture et le fond de la poubelle. Refaisons le chemin ensemble, à l’envers s’il le faut.',
  societe: {
    titre: 'Société de désinsectisation à Villeparisis (77270) : remonter la piste de la nourriture',
    paras: [
      'Une blatte ne s’intéresse ni à votre décoration ni à la date de votre dernier grand ménage. Elle veut boire, manger et se cacher, dans cet ordre. À Villeparisis, **26 946 habitants** se partagent **11 674 logements** : 4 963 maisons, 6 367 appartements (Insee, 2023). Dans les unes comme dans les autres, les provisions suivent un parcours régulier, et c’est lui que notre visite reconstitue.',
      'Pour une **société de désinsectisation**, cette méthode a un mérite : elle évite de traiter au hasard. Où posez-vous les sacs en rentrant ? Où dorment les pommes de terre ? Qui descend le carton, et quand ? En trois réponses, le technicien sait déjà quel meuble ouvrir en premier. Il y cherche des grains noirs, des peaux abandonnées, des étuis, puis décide du traitement.',
      'La base de l’équipe est à **Saint-Maurice**. Nous venons à Villeparisis du lundi au dimanche, en soirée également, sans changer de tarif. Pour d’autres visiteurs de garde-manger ou de jardin, consultez [souris à Villeparisis](/souris/villeparisis), [fourmis à Villeparisis](/fourmis/villeparisis), [dératisation à Villeparisis](/deratisation/villeparisis) ou [punaises de lit à Villeparisis](/punaises-de-lit/villeparisis).',
    ],
  },
  chiffres: [
    { valeur: '4 963 maisons', texte: 'à Villeparisis, soit 42,5 % des logements. Qui dit maison dit réserve possible au garage ou à la cave : un deuxième garde-manger, que l’on regarde moins que le premier.', source: INSEE },
    { valeur: '3 535', texte: 'couples avec enfants, auxquels s’ajoutent 1 440 familles monoparentales. Ces chiffres comptent des foyers, pas des blattes ; ils rappellent qu’ici, on stocke pour plusieurs.', source: INSEE },
    { valeur: '18 à 50', texte: 'œufs dans un étui de blatte germanique, une trentaine en moyenne. Un seul étui collé au fond d’un cageot suffit à lancer une colonie dans un placard.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'ou plus avant une baisse nette avec un gel appât, selon l’université de Californie. À condition que l’appât soit le repas le plus facile de la pièce.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'De la halle au garage : cinq secteurs de Villeparisis où nous suivons les cafards à la trace',
    intro: 'La commune va des abords du RER B, au nord, jusqu’au canal de l’Ourcq. Pour chacun de ces cinq secteurs, nous avons retenu un moment du circuit des provisions, celui qui mérite le plus d’attention.',
    zones: [
      {
        nom: 'La place du Marché et le canal : l’achat',
        texte: 'La **halle couverte** et la place accueillent le marché les mercredis, vendredis et dimanches matin, à peu de distance du **canal de l’Ourcq**. Un étal n’est pas un nid à cafards, et l’eau du canal non plus. Le point à surveiller est l’emballage : cageot réutilisé, carton double fond, sac isotherme jamais secoué. Pour un exposant, nous contrôlons la réserve, puis les caisses empilées, une par une. Pour un habitant, une règle suffit : le cageot s’arrête à la porte.',
        photo: photoVille('villeparisis', 'ourcq-saules.jpg', 'Des saules pleureurs au bord du canal de l’Ourcq à Villeparisis', 'Le **canal de l’Ourcq**, non loin de la place du Marché : l’eau est innocente, le cageot rapporté à la maison mérite un coup d’œil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_-_Villeparisis_%28FR77%29_-_2023-10-29_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Pays : la livraison à l’étage',
        texte: 'Autour de l’église Saint-Martin, le quartier historique est en rénovation depuis 2005 et des logements neufs y ont été construits, indique Wikipédia. Dans un immeuble récent, on imagine mal un insecte de ce genre. Pourtant, un bâtiment tout neuf reçoit des appareils, des meubles et des sacs qui ont vécu ailleurs. Nous regardons donc ce qui est arrivé dans les derniers mois, puis le passage des tuyaux derrière les caissons, y compris quand la peinture sent encore le frais.',
        photo: photoVille('villeparisis', 'vieux-pays.jpg', 'Rue en courbe entre un bâtiment scolaire derrière un muret et une maison ancienne, dans le Vieux Pays de Villeparisis', 'Le **Vieux Pays** : ancien ou neuf, un logement se contrôle d’abord d’après ce qui y est entré récemment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_R%C3%A9publique_-_Villeparisis_(FR77)_-_2023-10-29_-_1.jpg'),
      },
      {
        nom: 'Le Boisparisis et le Bois Fleuri : la réserve',
        texte: 'Dans une maison, le stock quitte facilement la cuisine. Croquettes du chien, packs de lait, conserves, vieux réfrigérateur branché pour les boissons : le garage devient alors une annexe. Or personne n’y passe avec une éponge, et la blatte aime cette discrétion. Nous éclairons l’arrière du deuxième frigo, le bas des étagères et le seuil. **2 589 logements** villeparisiens ont cinq pièces ou plus ; dans un grand logement, une réserve oubliée peut nourrir une colonie pendant que la cuisine reste impeccable.',
        photo: photoVille('villeparisis', 'boisparisis-tilleuls.jpg', 'Rue bordée de tilleuls aux feuilles dorées devant des résidences à clocheton, quartier du Boisparisis à Villeparisis', 'Le **Boisparisis** en automne : la réserve du garage se vérifie aussi soigneusement que le placard de la cuisine.', 'Benjamin Smith', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villeparisis_-_Boisparisis_-_2.jpg'),
      },
      {
        nom: 'Le Parisis et Normandie-Niémen : le repas, puis le bac',
        texte: 'En habitat collectif, plusieurs dizaines de dîners se préparent à la même heure, et les restes prennent ensuite le même chemin. Nous nous intéressons à la fin du circuit : sac posé sur le palier pour la nuit, bac qui déborde, local mal fermé. Les **1 639 ménages** villeparisiens en logement HLM loué vide peuvent signaler ces points à leur bailleur en même temps que l’insecte. Un traitement d’appartement tient mieux quand la sortie des déchets est réglée aussi.',
        photo: photoVille('villeparisis', 'rue-arbre-taille.jpg', 'Arbre taillé en têtard devant un petit immeuble à balcons et un pavillon, à Villeparisis', 'Un **petit immeuble de Villeparisis** : du dîner au bac, c’est la fin du trajet qui entretient une colonie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Eug%C3%A8ne_Varlin_-_Villeparisis_(FR77)_-_2023-04-07_-_1.jpg'),
      },
      {
        nom: 'La gare, l’Ambrésis et Salengro : le repas pris dehors',
        texte: 'Au nord, la gare de **Villeparisis-Mitry-le-Neuf** voit passer les voyageurs du RER B. Dans les parcs d’activités de l’**Ambrésis**, de **Salengro** et de **Sud-Montzaigle**, on travaille, on achète, on déjeune sur place. Salle de pause, distributeur, réserve de restaurant : la nourriture circule sans que personne n’en soit vraiment responsable. Nous proposons d’attribuer chaque point à un nom, avec un piège daté. L’insecte se plaît là où tout le monde passe et où nul ne regarde.',
        photo: photoVille('villeparisis', 'gare.jpg', 'Le bâtiment de la gare de Villeparisis-Mitry-le-Neuf', 'La **gare de Villeparisis-Mitry-le-Neuf** : salles de pause et réserves alentour gagnent à avoir un responsable et un piège daté.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Villeparisis_-_Mitry-le-Neuf_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Au menu et au placard : quatre visages du cafard à reconnaître dans une cuisine de Villeparisis',
    intro: 'Un insecte trouvé dans les provisions n’est pas toujours une blatte. Mite alimentaire, petit coléoptère de la farine, cloporte tombé d’un cageot : on les confond aisément. Ces quatre portraits aident à faire la différence.',
    items: [
      {
        nom: 'La convive du soir : la blatte germanique',
        texte: 'Elle est fauve, longue de **13 à 16 mm**, avec deux raies brunes parallèles derrière la tête. Vous la verrez près du grille-pain, de la cafetière ou sous le couvercle de la poubelle, une fois la maison endormie. Elle vit exclusivement à l’intérieur. Une rencontre en plein jour, plusieurs jours de suite, signale que les cachettes commencent à manquer de place.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : elle passe à table quand vous en sortez, et repart par la fente la plus proche.' },
      },
      {
        nom: 'La visiteuse du cellier : la blatte orientale',
        texte: 'Noire, large, brillante, longue de **18 à 29 mm**, elle préfère la cave, le regard et la canalisation. Dans un pavillon, on peut la découvrir derrière un sac de croquettes posé à même le sol. Ses étuis contiennent **12 à 18 œufs** et sont déposés près de quelque chose à manger. Surélever le sac est donc un vrai geste de lutte ([à lire : cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : un sac de croquettes au sol, près d’une bonde, lui convient à merveille.' },
      },
      {
        nom: 'Le passager clandestin : l’étui à œufs',
        texte: 'Une gélule brune, striée, d’environ **6 mm**. Elle se coince dans l’ondulation d’un carton ou sous le rebord d’une caisse. Vous ne la verrez pas en vidant vos courses debout ; penchez l’emballage vers la lumière. Pour ne pas la prendre pour une graine, gardez sous la main notre page [reconnaître les œufs de cafard](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** accrochée à la femelle : c’est sous cette forme qu’une colonie peut voyager sans se faire remarquer.' },
      },
      {
        nom: 'La petite dernière : la nymphe',
        texte: 'Trois millimètres au départ, une teinte foncée, aucune aile. Elle s’éloigne peu de l’endroit où elle est née et se nourrit de miettes que vous ne distinguez même pas. Si vous en voyez dans le tiroir à couverts, inutile de fouiller l’autre bout du logement : soulevez le tiroir, regardez les rails, éclairez le caisson.',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes** : leur garde-manger est minuscule et leur lieu de naissance, tout proche.' },
      },
    ],
  },
  local: {
    titre: 'Une semaine de provisions à Villeparisis, vue par un cafard',
    paras: [
      '**Le retour du marché.** Le cabas atterrit sur une chaise, les légumes au frais, le cageot « au cas où » contre le mur du cellier. Cinq jours plus tard, il y est encore. C’est la première étape à supprimer : transvasez, secouez dehors, jetez l’emballage. Rien ne prouve que votre cageot transporte quoi que ce soit, mais un objet qui sort aussitôt n’a plus besoin d’être inspecté.',
      '**La réserve.** **4 985 résidences principales** de la commune ont quatre pièces ou plus, soit 46,3 % du total (Insee, 2023). Il y a de la place, donc on stocke. Le paquet du fond, acheté en promotion au printemps, est celui que l’on n’ouvre plus. Faites tourner les stocks comme un épicier : l’ancien devant, le neuf derrière, et un étage vide au ras du sol.',
      '**Le dîner et ses suites.** Une assiette dans l’évier, un fond d’huile dans la poêle, une gamelle pleine pour la nuit : tout cela concurrence l’appât. Bien des déceptions avec les gels du commerce viennent de là. Pendant la durée d’un traitement, la cuisine doit se coucher propre. Non pour punir l’occupant, simplement pour que la seule chose appétissante de la pièce soit la nôtre.',
      '**La sortie des déchets.** Dernier maillon, le moins aimé. Une poubelle à pédale dont le seau intérieur n’est jamais retiré, un bac jaune tapissé de canettes sucrées, un sac oublié sur le balcon. Chez les **3 695 personnes** qui vivent seules à Villeparisis, un petit sac met longtemps à se remplir. Mieux vaut le descendre à moitié vide. Le geste coûte un sac et prive l’insecte d’un buffet.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Villeparisis (77270) : affamer, appâter, vérifier, fermer',
    etapes: [
      { t: 'Le menu, avant la visite', x: 'Vous nous dites où vous mangez, où vous stockez, où vous jetez, et vous envoyez une photo de l’insecte. Nous annonçons un prix, **dès 120 € TTC pour un T1 ou un T2**, ou un devis gratuit pour une maison, un appartement plus grand ou un commerce ([page des tarifs](/tarifs/cafards)).' },
      { t: 'Le parcours, sur place', x: 'Entrée, cellier, plan de travail, évier, poubelle : le technicien suit l’ordre réel de vos gestes. Il relève les traces à chaque arrêt. À la fin, il désigne le refuge et le point de ravitaillement, qui ne sont pas toujours dans la même pièce.' },
      { t: 'Le traitement, au bon moment', x: 'Une fois les miettes retirées, le **gel appât** est posé contre les cachettes. La **vapeur sèche** traite rails, joints et charnières. Un **insecticide professionnel** peut compléter dans une fissure ou une gaine, appliqué de façon étroite par un technicien **Certibiocide**, loin des denrées.' },
      { t: 'La vérification, puis la fermeture', x: 'Selon le devis, nous relevons les pièges et regardons si l’appât est consommé. Quand les captures s’arrêtent, les trous autour des tuyaux sont bouchés. L’attestation est établie au nom demandé et la **garantie d’un an** débute.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Villeparisis (77270) : cinq scénarios imaginés, de l’étal à la poubelle',
    cas: [
      { t: 'Scénario : le cageot qui décore la cuisine', x: 'Transformé en étagère, il porte des épices et trois livres de recettes. Des nymphes apparaissent autour. On découvre un étui vide entre deux lattes et un refuge derrière le mur auquel il est adossé. Le cageot part, la plinthe est traitée au gel, les épices passent en bocaux.' },
      { t: 'Scénario : le réfrigérateur des boissons', x: 'Relégué au garage, il ronronne depuis des années. Personne n’a tiré sa grille arrière. La chaleur du compresseur et une flaque de condensation ont fait le reste. L’appareil est débranché, passé à la vapeur, puis entouré de pièges. La cuisine, contrôlée le même soir, ne montre aucune trace.' },
      { t: 'Scénario : le primeur et sa réserve', x: 'Un piège placé près des cartons capture deux insectes en une semaine, celui du fond de la réserve aucun. L’arrivage est donc en cause. Le commerçant vide désormais les cartons près de la porte de livraison, les plie et les sort avant midi. Le traitement ne concerne que l’angle touché.' },
      { t: 'Scénario : la gamelle du chat', x: 'Des blattes se montrent chaque nuit, toujours vers la même heure. La famille accuse le lave-vaisselle. Une photo prise à minuit révèle qu’elles dînent dans la gamelle. On la retire à vingt-deux heures, on pose l’appât dans la fente voisine, et la consommation démarre enfin.' },
      { t: 'Scénario : la salle de pause du parc d’activités', x: 'Quarante salariés, un micro-ondes, un tiroir à sachets de sucre. L’équipe d’entretien nettoie les tables, jamais l’intérieur du meuble. Le responsable choisit un créneau après la fermeture. Le meuble est vidé, traité, puis confié chaque vendredi à une personne désignée.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, propriétaire, commerçant de Villeparisis : qui prend en charge le traitement des cafards ?',
    paras: [
      'Commençons par la location : **4 719 ménages** villeparisiens sont locataires (Insee, 2023). Le bailleur doit leur remettre un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**, c’est l’article 6 de la loi du 6 juillet 1989. Le locataire, lui, assure l’entretien courant. Une discussion peut naître si le propriétaire estime que la situation vient d’un défaut d’entretien. D’où l’utilité d’alerter dès le premier insecte, avant que l’histoire ne se brouille.',
      'Comment alerter ? Par un écrit : la date, l’endroit, une photo, une demande d’intervention. Gardez une copie du courrier et de la réponse. Si l’échange s’enlise, l’**ADIL** vous éclaire gratuitement sur votre cas, puis un **conciliateur de justice** peut proposer une rencontre. Il recherche une solution commune sans trancher. Notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend les principales situations.',
      'Les **5 907 ménages propriétaires** de leur logement décident et règlent pour ce qui se trouve chez eux. Une gaine, un local à bacs ou un sous-sol commun dépendent du **syndic** ; la désinsectisation de ces espaces fait partie des charges récupérables auprès des locataires, selon service-public.fr. Un commerçant, enfin, relit son bail commercial pour les murs, et reste dans tous les cas responsable de l’hygiène de ce qu’il vend.',
    ],
  },
  faq: [
    { q: 'Le marché de Villeparisis peut-il me faire rapporter un cafard à la maison ?', a: 'C’est possible comme avec n’importe quel achat transporté dans un emballage, mais nous n’avons aucun élément indiquant que ce marché serait concerné. Le bon réflexe est général : transvaser les produits près de l’entrée, secouer le cabas dehors et ne pas conserver les cageots. Vos légumes, eux, ne posent aucun problème.' },
    { q: 'Je suis commerçant sous la halle : comment surveiller mes caisses ?', a: 'Placez un piège collant dans la réserve, un autre près des caisses vides, et notez les captures après chaque marché. Lavez et séchez les caisses avant de les empiler. Si un insecte est pris, gardez-le : l’espèce indique où chercher. Nous pouvons intervenir un jour sans marché pour ne pas gêner vos ventes.' },
    { q: 'J’habite au bord du canal de l’Ourcq : l’humidité favorise-t-elle les blattes ?', a: 'Ce n’est pas l’eau du canal qui compte, c’est celle de la maison. Un siphon qui goutte, une condensation derrière un frigo ou un linge toujours humide aident davantage une colonie. Réparez ces points, aérez la buanderie, puis surveillez avec deux pièges. La berge, vous pouvez la laisser aux promeneurs.' },
    { q: 'Mon logement du Vieux Pays est récent : comment des cafards ont-ils pu entrer ?', a: 'Par un objet, le plus probablement, ou par un passage de tuyau commun avec un logement voisin. Un bâtiment neuf n’a rien d’hermétique pour un insecte de quelques millimètres. Cherchez ce qui a changé dans les trois derniers mois : appareil, meuble, colis, arrivée d’un occupant sur le palier.' },
    { q: 'Quel budget prévoir pour des cafards dans un pavillon de Villeparisis ?', a: 'Un pavillon fait l’objet d’un devis gratuit, car une réserve au garage ou une buanderie s’ajoute à la cuisine. Pour donner un repère, l’intervention démarre **dès 120 € TTC pour un T1 ou un T2**. Les éléments pris en compte sont détaillés sur la page [prix du traitement des cafards](/tarifs/cafards).' },
    { q: 'Dois-je jeter toutes mes provisions si j’ai vu une blatte dans le placard ?', a: 'Non. Jetez les paquets ouverts, percés ou souillés de grains noirs. Les conserves, bocaux et sachets intacts se gardent après un nettoyage de l’extérieur. Rangez ensuite le tout dans des boîtes qui ferment vraiment. Avant de vider le meuble, prenez une photo : elle montre où se trouvent les traces.' },
    { q: 'Quels aliments attirent le plus les cafards ?', a: 'La blatte mange à peu près de tout : graisse, sucre, pain, croquettes, restes collés. L’accès compte davantage que la recette. Une plaque grasse sous les brûleurs vaut pour elle un repas complet. Pendant un traitement, retirez surtout ce qui traîne la nuit, afin que l’appât soit choisi en priorité.' },
    { q: 'Mon deuxième réfrigérateur est au garage, est-ce un problème ?', a: 'Pas en soi. Il le devient si personne ne passe derrière. Le compresseur chauffe, de l’eau peut s’accumuler, l’endroit est sombre. Nettoyez la grille deux fois par an, écartez l’appareil du mur de quelques centimètres et gardez un piège dessous. Une bête noire à cet endroit appelle un contrôle de la bonde.' },
    { q: 'Les cafards mangent-ils les croquettes de mon chien ?', a: 'Oui, et l’eau de sa gamelle leur sert aussi. Servez une ration, retirez ce qui reste le soir, versez le sac dans un bac à couvercle vissé et surélevez-le. Signalez l’animal au technicien : les appâts seront placés hors de sa portée, dans des fentes ou des boîtes fermées.' },
    { q: 'Mon restaurant de l’Ambrésis doit-il fermer pendant le traitement ?', a: 'Pas systématiquement. Un gel se pose après le service, sans arrêter l’activité du lendemain. Une pulvérisation demande de protéger ou de retirer les denrées et de respecter un délai avant de rouvrir la zone. Nous le précisons dans le devis, afin que vous choisissiez votre jour creux.' },
    { q: 'Les blattes viennent-elles du local à poubelles de mon immeuble ?', a: 'Peut-être, sans que l’on puisse l’affirmer de loin. Si les logements proches du local sont touchés et pas les autres, l’hypothèse prend du poids. Des pièges placés dans le local et sur le premier palier la confirment ou l’écartent. Le syndic ou le bailleur doit donner son accord pour cette partie.' },
    { q: 'Un insecte est tombé d’un paquet de farine : est-ce un bébé cafard ?', a: 'Rarement. Les insectes de la farine ont une carapace dure, de courtes antennes et se déplacent lentement. Une jeune blatte a de longues antennes fines et détale. Comparez avec notre galerie d’[insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards), ou envoyez une photo avant de jeter le paquet.' },
    { q: 'Le bicarbonate saupoudré dans les placards remplace-t-il un traitement ?', a: 'Non, nous ne le conseillons pas. Rien ne garantit que la colonie en consomme assez, et la poudre se mêle vite à vos aliments. Gardez le bicarbonate pour nettoyer l’évier. L’article sur les [remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate) explique ce que l’on peut en attendre.' },
    { q: 'Puis-je cuisiner normalement après la pose du gel ?', a: 'Oui. Les gouttes se trouvent dans des charnières, derrière des appareils ou sous des caissons, jamais sur le plan de travail. Essuyez les surfaces comme d’habitude, sans frotter les points indiqués. Évitez juste les produits parfumés près des appâts, ils peuvent en détourner les insectes.' },
    { q: 'Combien de temps un cafard tient-il sans manger ?', a: 'Assez longtemps pour que l’on ne puisse pas compter sur la faim seule. Priver la colonie de miettes ne la fait pas disparaître, cela la pousse vers l’appât. Le manque d’eau la gêne davantage : essuyez l’évier, réparez la fuite, videz la soucoupe des plantes pendant toute la durée du traitement.' },
    { q: 'Que faire en urgence si un client voit une blatte dans ma boutique ?', a: 'Restez calme, isolez le rayon, retirez les produits ouverts et conservez l’insecte dans un pot. Notez l’heure et l’endroit, puis appelez le **07 68 07 72 19** en précisant qu’il s’agit d’un commerce alimentaire. L’**urgence** se traite d’abord là où sont les denrées. L’attestation servira en cas de contrôle.' },
    { q: 'Mes voisins ne trient pas et laissent leurs sacs sur le palier : puis-je agir ?', a: 'Vous pouvez signaler la situation par écrit au bailleur ou au syndic, photo à l’appui, sans désigner de responsable de l’infestation. Un sac nourrit des insectes déjà présents, il ne prouve pas leur origine. Un mot aimable dans le hall donne parfois plus de résultats qu’une réclamation.' },
    { q: 'Travaillez-vous le dimanche après le marché ?', a: 'Oui, nous intervenons le dimanche et les soirs de semaine, au même prix. Le créneau disponible vous est donné au téléphone, selon les visites déjà prévues. Prévoyez un endroit pour poser vos courses du matin hors de la cuisine : le technicien aura besoin du plan de travail et des placards bas.' },
    { q: 'Vous déplacez-vous aussi autour de Villeparisis pour des cafards ?', a: 'Oui. Dans le nord de la Seine-et-Marne, deux pages existent déjà, [Chelles](/cafards/chelles) et [Meaux](/cafards/meaux), même si ces villes ne touchent pas la vôtre. Pour Claye-Souilly ou Mitry-Mory, téléphonez-nous. Toutes les communes traitées sont listées sur la page [cafards, Seine-et-Marne](/cafards/seine-et-marne).' },
    { q: 'Quelles photos faut-il envoyer pour un premier avis ?', a: 'Une de l’insecte, une du placard à provisions ouvert, une du dessous de l’évier. Si vous avez une réserve au garage, ajoutez-la. Écrivez en une ligne depuis quand cela dure et envoyez le tout au **07 68 07 72 19** par WhatsApp. L’avis et le devis ne vous coûtent rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VILLEPARISIS,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Villeparisis (77270) : sept réflexes, dans l’ordre du panier',
      points: [
        '**En rentrant** : transvaser, plier, sortir les emballages le soir même.',
        '**Dans la réserve** : rien au sol, l’ancien paquet devant le nouveau.',
        '**Dans la cuisine** : évier sec et gamelle retirée avant la nuit.',
        '**À la poubelle** : petit sac, descendu tôt, seau intérieur lavé.',
        '**Au premier insecte** : une photo, pas d’aérosol, un écrit au bailleur si vous louez.',
        '**Pour le budget** : dès 120 € TTC en T1 ou T2, devis gratuit ailleurs ([tarifs](/tarifs/cafards)).',
        '**Pour la suite** : une semaine au moins pour juger le gel, puis garantie d’un an.',
      ],
    },
    barometre: 'Les nombres cités sur cette page décrivent les maisons, les familles et les locataires de Villeparisis. Ils ne permettent pas de savoir combien de cuisines abritent des cafards, et aucune statistique communale ne le dit à notre connaissance. Nous préférons vous donner une méthode de vérification qu’un pourcentage sorti de nulle part.',
    interventionNote: 'Un fond de tiroir, une grille de compresseur, une goutte de gel à côté d’une charnière : voici, en images, des détails relevés chez d’autres clients d’Île-de-France. Les étapes sont expliquées plus longuement sur la page [service cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Près des aliments, quel traitement contre les cafards ? Nos choix pour les cuisines de Villeparisis',
      intro: 'Garde-manger, étal, réserve de restaurant : on ne travaille pas à côté d’un sac de farine comme dans une chaufferie. Voici nos cinq outils, classés selon leur distance aux denrées.',
      items: [
        { t: 'Au plus près : la vapeur', x: 'Pas de produit, juste une chaleur intense sur les rails, les joints, les coins de tiroirs. Elle agit sur l’insecte et sur ses œufs au point touché. Il faut sortir les aliments, essuyer ensuite, puis prévoir un appât pour les survivants cachés plus loin.' },
        { t: 'Dans les fentes : le gel', x: 'La goutte reste hors de vue et hors de portée des mains. L’université de Californie lui reconnaît de meilleurs résultats qu’aux pulvérisations. Elle doit seulement rester le mets le plus accessible : le ménage du soir fait partie du traitement.' },
        { t: 'Sous les meubles : le piège', x: 'Une plaque collante datée vous dit où passent les insectes, sans rien disperser. Trois suffisent dans une cuisine : évier, réfrigérateur, réserve. On les relève le jour des courses, c’est facile à retenir.' },
        { t: 'À l’écart : la pulvérisation', x: 'Fissure de garage, gaine, dessous d’escalier. L’insecticide professionnel y est appliqué en bande mince, après avoir éloigné toute nourriture. Le technicien indique le délai avant de remettre les provisions en place.' },
        { t: 'En dernier : le rebouchage', x: 'Joint d’évier, entrée de tuyau, bas de porte de cellier. Une fois la colonie éliminée, chaque trou fermé est un accès de moins au garde-manger. Le matériau dépend du support et de l’humidité.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi demander à notre équipe de traiter vos cafards à Villeparisis ?',
      items: [
        { t: 'Nous lisons vos habitudes sans les juger', x: 'Un cageot conservé ou une gamelle pleine sont des informations. Elles servent à placer l’appât, pas à faire la leçon.' },
        { t: 'Nous respectons les jours de marché', x: 'Commerçants et exposants choisissent un créneau qui n’interrompt ni la livraison ni la vente.' },
        { t: 'Nous protégeons les denrées', x: 'Rien n’est appliqué sur une surface de préparation. Les zones à vider vous sont précisées à l’avance.' },
        { t: 'Nous écrivons le prix d’abord', x: 'Le devis arrive avant le technicien, pour un pavillon comme pour une galerie commerciale.' },
        { t: 'Nous employons des personnes certifiées', x: 'Le **Certibiocide** de nos applicateurs couvre l’usage des insecticides professionnels.' },
        { t: 'Nous laissons une trace utile', x: 'Attestation, points traités, date du contrôle : un dossier lisible par un inspecteur comme par un propriétaire.' },
      ],
    },
    attente: {
      titre: 'Préparer la cuisine avant notre passage à Villeparisis sans nourrir les cafards',
      faire: [
        'Mettre les paquets entamés dans des **boîtes à couvercle**.',
        'Nettoyer la **graisse sous la plaque**, sans détergent parfumé.',
        'Noter où vous rangez la **réserve** et les croquettes.',
        'Laisser le **deuxième réfrigérateur** branché : on veut le voir comme il vit.',
        'Prévoir une **table libre** pour poser le contenu des placards bas.',
      ],
      eviter: [
        'Remplir le **congélateur** la veille de la visite.',
        'Saupoudrer les étagères de **farine ou de plâtre**.',
        'Transporter les paquets suspects dans la **chambre**.',
        'Vider un **insecticide de supermarché** sur les plinthes.',
        'Offrir vos **surplus** à un voisin avant de les avoir examinés.',
      ],
      note: 'Vous avez trouvé une gélule brune dans un emballage ? Avant de l’écraser, regardez [à quoi ressemble une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    },
    tarifsIntro: 'Le prix suit le nombre d’étapes à traiter. Une cuisine seule, une cuisine plus une réserve, une boutique avec arrière-salle : ce n’est pas le même temps ni la même quantité de travail. Nous détaillons chaque poste sur le devis gratuit, vous pouvez poser vos questions, puis vous décidez.',
    garantie: {
      titre: 'Garantie d’un an après un traitement anti-cafards à Villeparisis : que faire si une blatte revient au garde-manger',
      paras: [
        'Pendant **douze mois**, une réapparition dans une zone traitée déclenche un nouveau diagnostic. Une photo, une date, l’endroit précis, et nous reprenons le parcours depuis l’entrée. S’il reste un foyer issu de la colonie d’origine, la garantie s’applique et le traitement est repris. Vous n’avez pas à prouver que votre cuisine était rangée.',
        'De votre côté, gardez un piège daté dans la réserve et un autre sous l’évier. Remplacez-les quatre fois dans l’année. S’ils restent vides, tout va bien. Si l’un d’eux se garnit après l’arrivée d’un appareil ou d’un meuble, nous saurons que l’histoire a recommencé par ce côté-là, et nous vous dirons franchement ce qu’il en est.',
      ],
    },
    pros: {
      titre: 'Étals, restaurants, enseignes et entrepôts de Villeparisis : les cafards face à l’obligation d’hygiène',
      intro: 'Halle, galerie commerciale, trois parcs d’activités : la ville vend, stocke et sert à manger toute la semaine. Pour les exploitants alimentaires, le règlement (CE) 852/2004 exige des procédures de lutte contre les nuisibles. Nous les aidons à les tenir simplement.',
      items: [
        { t: 'Exposants et primeurs', x: 'Contrôle des caisses, des sacs de protection et de la réserve. Un relevé après chaque marché, tenu sur une seule page plastifiée.' },
        { t: 'Restaurants et boulangeries', x: 'Four, laboratoire, plonge, local à farine : traitement ajusté aux heures de production, et registre conforme à un vrai [plan de lutte contre les nuisibles](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Grandes surfaces et entrepôts', x: 'Quai, palettes filmées, zone de retour, salle de pause. Les pièges sont cartographiés pour repérer le lot ou l’allée concernée.' },
        { t: 'Hôtels, foyers et Ehpad', x: 'Office, cuisine relais, chariots de repas. Les horaires et les produits sont fixés avec la direction, en pensant d’abord aux résidents.' },
      ],
    },
    prevention: {
      titre: 'Cinq maillons à resserrer pour que les cafards ne trouvent plus rien à Villeparisis',
      items: [
        { t: 'Un sas à emballages', x: 'Un coin de l’entrée ou du garage où tout se déballe. Rien de cartonné ne passe la porte de la cuisine.' },
        { t: 'Une étagère décollée du sol', x: 'Quinze centimètres sous les croquettes et les packs : assez pour passer le balai et voir une trace.' },
        { t: 'Un inventaire par saison', x: 'On vide, on trie, on essuie. Un paquet périmé depuis l’an dernier nourrit peut-être quelqu’un.' },
        { t: 'Un évier sec', x: 'Un coup de chiffon après la dernière vaisselle. La soif gêne une blatte plus sûrement que la propreté du sol.' },
        { t: 'Un bac rincé', x: 'Le fond du seau, le couvercle, la pédale. Trois endroits où le sucre colle et où l’on ne regarde jamais.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Villeparisis (77270) : des denrées, des clients ou un bébé à protéger',
      paras: [
        'Des blattes dans le lait en poudre, dans un présentoir ou sur un plan de travail professionnel : dans ces cas, on ne remet pas à demain. Écartez les produits ouverts, jetez ce qui est souillé dans un sac noué, sortez-le aussitôt, puis téléphonez au **07 68 07 72 19** et commencez par le mot **urgence**.',
        'L’**exterminateur** isole d’abord les aliments de la zone infestée, pose l’appât, et passe à la vapeur ce qui doit resservir rapidement. Le reste du circuit, réserve, gaine, local à bacs, est étudié après. Le numéro fonctionne tous les jours, et le délai annoncé tient compte des interventions en cours.',
      ],
    },
    mairieNote: 'La mairie de Villeparisis s’occupe de l’espace public, pas de votre cuisine. Pour un cafard chez vous, adressez-vous au **bailleur**, au **syndic**, ou directement à un professionnel si vous êtes propriétaire. Un manquement à l’hygiène dans un immeuble, resté sans suite malgré vos courriers, peut lui être signalé.',
  },
}

export default fiche
