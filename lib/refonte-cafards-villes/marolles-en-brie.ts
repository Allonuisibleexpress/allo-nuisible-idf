// Cafards à Marolles-en-Brie (94440), page écrite le 23/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94048), Insee RP 2023 (logements depuis 1968, construction, statut, ménages), article
// Wikipédia de la commune (Grosbois, forêt de Notre-Dame, Réveillon, RN 19, rue Pierre-Bezançon) et descriptions des photos Wikimedia.
// Écartés par prudence : anecdotes historiques sur les demeures, centre équestre (exploitant nommé), modification du territoire.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94048', 'Marolles-en-Brie')
const WIKI_MAROLLES = wiki('Marolles-en-Brie (Val-de-Marne)', 'domaine de Grosbois, forêt de Notre-Dame, Réveillon, RN 19, rue Pierre-Bezançon, patrimoine')
const INSEE = { label: 'Insee, dossier complet, Marolles-en-Brie (94048) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94048' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Marolles-en-Brie, sept logements sur huit sont des maisons, bâties pour une large part à la même époque. Leurs points faibles se ressemblent : arrivée d’eau de la cuisine, bonde du garage, joints fatigués. Nous connaissons la marche à suivre, reste à trouver où vos cafards se sont installés.',
  societe: {
    titre: 'Société de désinsectisation à Marolles-en-Brie (94440) : quinze ans qui ont tout changé',
    paras: [
      'Marolles comptait **252 logements en 1975** et **1 572 en 1990** (Insee) : le bourg rural est devenu une commune résidentielle en une quinzaine d’années. Aujourd’hui, **4 781 habitants** y vivent sur **4,60 km²**, entre le domaine de Grosbois et la forêt de Notre-Dame. Cette construction groupée a une conséquence pour nous : d’une rue à la suivante, les cuisines, les garages et les évacuations ont à peu près le même âge.',
      'Un joint de siphon posé dans les années 1980 a pu durcir, un tablier de baignoire n’a peut-être jamais été ouvert, un trou de perçage a pu rester ouvert derrière le lave-linge. La **blatte germanique**, petite et brun clair, profite des cachettes chaudes de la cuisine ; la **blatte orientale**, grande et sombre, emprunte les passages du bas. Notre **société de désinsectisation** inspecte ces endroits un par un avant de parler de produit.',
      'L’équipe vient de **Saint-Maurice**, tous les jours de la semaine, en soirée aussi, sans supplément. Dans la commune, nous traitons d’autres nuisibles de la maison et du jardin : [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie), [souris à Marolles-en-Brie](/souris/marolles-en-brie), [fourmis à Marolles-en-Brie](/fourmis/marolles-en-brie), [punaises de lit à Marolles-en-Brie](/punaises-de-lit/marolles-en-brie) et [nid de guêpes à Marolles-en-Brie](/destruction-nid-guepes/marolles-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '69,1 %', texte: 'des résidences principales de Marolles ont été achevées entre 1971 et 1990 (1 242 logements). Des maisons du même âge se contrôlent aux mêmes endroits, dans le même ordre.', source: INSEE },
    { valeur: '87,5 %', texte: 'des logements de la commune sont des maisons (1 636 sur 1 871 en 2023). Le propriétaire peut donc agir seul et tôt, sans passer par une assemblée de copropriété.', source: INSEE },
    { valeur: '30 000', texte: 'descendants et plus en un an : le potentiel d’une seule femelle de blatte germanique, d’après l’université de Californie. Attendre « pour voir » joue toujours en faveur de l’insecte.', source: UC_IPM },
    { valeur: '3 mm', texte: 'environ, c’est la taille d’une blatte germanique qui vient d’éclore. À cette échelle, un joint décollé est une porte, et une miette un repas.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Marolles-en-Brie : du vieux village aux squares, cinq lieux, cinq contrôles',
    intro: 'La partie bâtie tient dans une clairière : **Grosbois** à l’ouest, la **forêt de Notre-Dame** au nord et à l’est, le **Réveillon** au sud. À l’intérieur, le contraste est net entre une rue de fermes et de demeures anciennes et des squares de maisons plus jeunes.',
    zones: [
      {
        nom: 'La rue Pierre-Bezançon et le vieux village',
        texte: 'Presbytère de 1771, ferme de Combault, puits, prieuré voisin de l’église : la rue aligne le Marolles d’avant les lotissements. Seules **44 résidences principales** de la commune sont antérieures à 1919 (Insee). Moellons, sols anciens, conduits repris par morceaux : dans ces murs, on traque la **blatte orientale** au ras du dallage, près des évacuations et des pièces fraîches. L’appât se place aux endroits où elle passe, jamais au milieu d’un mur de pierre où il sécherait pour rien.',
        photo: photoVille('marolles-en-brie', 'ferme-de-combault.jpg', 'Maison de moellons de la ferme de Combault à Marolles-en-Brie, chevrons apparents et jardinières', 'La **ferme de Combault** : dans une maison de moellons, les blattes sombres se cherchent au niveau du sol, près de l’eau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Combault_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_2.jpg'),
      },
      {
        nom: 'Le square du Héron-Cendré et les maisons de ville',
        texte: 'Ici, les maisons entourent une cour plantée. Lorsque deux habitations se touchent, le mur commun peut être traversé par une gaine ou longé par la même évacuation. Un foyer de **blattes germaniques** ne s’arrête pas à la cloison. Avant de poser le gel, le technicien vérifie donc le côté mitoyen de la cuisine et vous conseille d’en parler au voisin concerné. Deux maisons contrôlées la même semaine valent mieux que deux traitements à six mois d’intervalle.',
        photo: photoVille('marolles-en-brie', 'square-du-heron-cendre.jpg', 'Cour entre maisons de ville avec bac de brique planté à Marolles-en-Brie', 'Le **square du Héron-Cendré** : entre maisons accolées, le mur mitoyen de la cuisine fait partie de l’inspection.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_H%C3%A9ron_Cendr%C3%A9_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le square Lucien-Toulouse et les pavillons',
        texte: 'Un pavillon entouré de haies n’a pas de voisin de palier, et c’est une chance : la colonie est chez vous ou elle n’y est pas. Deux tiers des résidences principales de Marolles, **67,1 %** exactement, disposent de cinq pièces ou plus. Nous réduisons la surface à examiner grâce à un ordre simple, celui des sources de chaleur humide : cuisine, buanderie, chaufferie. Les chambres et le salon ne sont contrôlés qu’en présence d’un signe, comme un insecte mort derrière un meuble ou quelques grains noirs.',
        photo: photoVille('marolles-en-brie', 'derat-square-lucien-toulouse.jpg', 'Pavillon, haies et terrain d’un square pavillonnaire à Marolles-en-Brie', 'Le **square Lucien-Toulouse** : dans un pavillon, on commence par la cuisine, la buanderie et la chaufferie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Lucien_Toulouse_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La Belle Image et le côté de Grosbois',
        texte: 'Rue du Pressoir, la **Belle Image** dresse ses lucarnes derrière un vieux mur, à l’ouest de la commune, vers le **domaine de Grosbois**. Les grandes demeures ont parfois un point commun : des pièces d’eau que l’on n’ouvre presque plus. Toilettes du personnel, arrière-cuisine, douche d’appoint, chacune possède un siphon qui s’assèche en silence. Le premier geste ne coûte rien, il consiste à remettre de l’eau partout. Le second revient au technicien : examiner ces pièces oubliées avant la cuisine principale.',
        photo: photoVille('marolles-en-brie', 'belle-image.jpg', 'La Belle Image à Marolles-en-Brie : logis à lucarnes, toit pentu, vieux mur de pierre et portail', 'La **Belle Image**, rue du Pressoir : dans une grande demeure, les pièces d’eau peu utilisées passent en tête de liste.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Belle_Image_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le Réveillon, le pont et la RN 19',
        texte: 'Au sud, la **RN 19** franchit le Réveillon sur un vieux pont. La route dessert toute la commune et apporte colis, meubles et livraisons ; la rivière, elle, ne transporte pas de cafards. Dans une habitation de ce secteur, nous séparons les deux sujets. Une cave humide se ventile et se surveille, car la blatte orientale aime cette fraîcheur. Un colis se déballe dehors ou dans l’entrée, puis le carton part au tri, car la blatte germanique voyage dans ses plis.',
        photo: photoVille('marolles-en-brie', 'derat-pont-de-brie-reveillon.jpg', 'Le Réveillon sous le pont de la RN 19 à Marolles-en-Brie', 'Le **Réveillon** sous la RN 19 : la cave se surveille pour la blatte orientale, les colis pour la blatte germanique.', 'VVVCFFrance (tags floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_de_Brie_du_18%C3%A8_si%C3%A8cle_de_la_RN_19_sur_le_R%C3%A9veillon.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Votre insecte est-il un cafard ? Le test en 4 images pour Marolles-en-Brie',
    intro: 'Entre une clairière de forêt et des jardins plantés, on croise ici toutes sortes d’insectes bruns. Avant de vous inquiéter, passez par ces quatre images. Couleur, longueur, lieu de découverte : trois réponses, et vous saurez si un appel s’impose.',
    items: [
      {
        nom: 'La blatte germanique : brun clair, deux bandes',
        texte: 'Elle tient sur un ongle : **13 à 16 mm**. Les **deux bandes foncées** derrière la tête la distinguent de tout ce qui vient du jardin. Vous ne la verrez pas sur la terrasse, car elle passe sa vie dans les bâtiments. À Marolles, regardez sous le meuble évier, derrière le four et dans la buanderie. Elle réagit très bien au **gel appât** bien placé.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique**, brun clair et rayée de deux bandes : c’est elle que vise le gel appât.' },
      },
      {
        nom: 'La blatte orientale : noire, large, lente',
        texte: 'Avec ses **18 à 29 mm**, elle dépasse nettement l’autre. Son corps marron foncé à noir brille sous la lampe, et elle ne décolle jamais du sol. On l’associe aux caves, aux égouts et aux canalisations. Dans un pavillon, la surprendre au garage ou près d’un lavabo de service oriente tout de suite vers une évacuation ([cafard noir : que faire](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : large et foncée, elle désigne presque à coup sûr une cave, un regard ou une évacuation.' },
      },
      {
        nom: 'L’oothèque : un étui grand comme un grain de riz',
        texte: 'Six millimètres environ, une teinte brune, une forme allongée : voilà l’étui de la blatte germanique, garni en moyenne d’**une trentaine d’œufs**. Vide, il prouve une éclosion passée ; plein, une éclosion prochaine. Passez l’aspirateur, puis jetez le sac fermé dans la poubelle extérieure ([reconnaître les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : elle la porte jusqu’à l’approche de l’éclosion, à l’abri dans une fente.' },
      },
      {
        nom: 'Le jeune cafard : sombre, sans ailes, très petit',
        texte: 'Plus foncé que ses parents, long de quelques millimètres, il grandit en changeant de peau. Ces peaux vides, fines et beiges, s’accumulent près de l’abri. Les trouver derrière un tiroir vous renseigne mieux que l’insecte lui-même : le foyer est là, et il est actif. Laissez-les en place pour que le technicien les voie ([bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : les mues qu’elles abandonnent aident à retrouver leur cachette.' },
      },
    ],
  },
  local: {
    titre: 'Marolles-en-Brie : une maison des années 1980 face aux cafards',
    paras: [
      'Prenons la cuisine d’origine d’un pavillon marollais. Le meuble évier repose sur un socle, l’arrivée d’eau sort du mur par un trou plus large qu’elle, et le lave-vaisselle est venu plus tard, avec son propre perçage. Cela fait trois vides derrière un même alignement. Une cuisine remplacée depuis ne change pas toujours l’arrière-plan. Notre technicien passe donc un miroir sous le socle : l’inspection prend quelques minutes et répond déjà à bien des questions.',
      '**61,9 %** des ménages de la commune vivent dans leur logement depuis dix ans ou plus (Insee, 2023), et 3,7 % seulement depuis moins de deux ans. Peu d’emménagements, donc peu d’occasions de tout déplacer. Une fois par an, tirez le réfrigérateur et le four, aspirez, regardez. Ce rituel rend un double service : il retire la nourriture perdue et il révèle les premières traces, tant que le foyer tient dans un seul appareil.',
      'Le chauffage joue aussi. La blatte germanique a besoin de chaleur, et sous **15 °C** ses jeunes ne deviennent plus adultes, d’après l’université Rutgers. Un garage sans radiateur la freine, une **chaufferie** l’accueille. Si votre chaudière, votre ballon d’eau chaude ou votre sèche-linge partagent une petite pièce fermée, posez-y un piège collant en automne. Il vous dira en quelques nuits si cette pièce est habitée ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'Marolles compte également **232 appartements** (Insee, 2023). Leurs occupants ont d’autres priorités : la gaine, les logements voisins, le local des bacs. Si vous vivez dans l’un d’eux, traitez votre cuisine mais demandez aussi au gestionnaire où en sont les autres. Sans cette réponse, impossible de savoir si le traitement tiendra ([cafards en appartement](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Marolles-en-Brie (94440) : les quatre moments du chantier',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Une photo de l’insecte, une autre de la pièce, votre numéro : nous rappelons avec un premier avis. Pour une maison, un devis gratuit est établi ; un T1 ou un T2 se traite **dès 120 € TTC** ([nos tarifs cafards](/tarifs/cafards)). Si l’insecte n’est pas une blatte, l’histoire s’arrête là.' },
      { t: 'Le tour des points sensibles', x: 'Socle de cuisine, trappe de baignoire, chaufferie, bonde du garage, regard extérieur : le technicien coche chaque point et vous montre ce qu’il trouve. Les pièces sans trace restent telles quelles, inutile d’y déposer un produit.' },
      { t: 'La pose du traitement', x: 'Du **gel appât** au plus près du refuge, en petites touches. Pour un foyer dense ou une cave, une pulvérisation d’**insecticide professionnel** limitée aux fentes, confiée à un technicien **Certibiocide**. Et de la **vapeur sèche** pour les endroits où vous ne voulez aucun produit.' },
      { t: 'La fermeture et la surveillance', x: 'Nous colmatons ce qui peut l’être et listons le reste. Des pièges témoins restent en place. Selon le devis, un contrôle est programmé une fois les dernières éclosions passées. La **garantie d’un an** démarre avec l’attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Marolles-en-Brie (94440) : cinq exemples types de maison',
    cas: [
      { t: 'Situation type : le socle de cuisine habité', x: 'Des insectes clairs filent sous les meubles dès que la lampe s’allume. En retirant la plinthe, on découvre des mues, des grains noirs et un trou autour du tuyau. Appât dans le socle, aspiration des débris, puis mousse ou mastic autour du passage lors du contrôle.' },
      { t: 'Situation type : la chaufferie transformée en buanderie', x: 'Chaudière, machine, sèche-linge et panier de linge dans quatre mètres carrés. La chaleur est là, l’eau aussi. On traite l’arrière des machines, on répare le raccord qui goutte et l’on garde un piège derrière le ballon pour confirmer la fin de l’épisode.' },
      { t: 'Situation type : le gros cafard noir au garage', x: 'Il sort le soir le long de la porte ou près de la bonde. On remplit le siphon, on inspecte le regard et l’on traite le bas des murs. Côté rangement, on surélève les sacs de graines et l’on supprime les cartons posés au sol ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'Situation type : deux maisons accolées', x: 'Chacun croit que les blattes viennent de l’autre. Peu importe : on inspecte les deux cuisines, on repère le passage commun et l’on traite dans la même période. Chaque foyer reçoit sa propre attestation et ses propres conseils.' },
      { t: 'Situation type : l’enfant étudiant de retour avec ses cartons', x: 'Le studio est rendu, le micro-ondes et la vaisselle reviennent à la maison. Une oothèque a fait le voyage dans un pli. On isole les cartons au garage, on les ouvre un par un, on contrôle le micro-ondes et l’on pose deux pièges dans la cuisine.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Marolles-en-Brie : maison, location, résidence, qui paie quoi ?',
    paras: [
      'Avec **80,6 %** de résidences principales occupées par leur propriétaire (Insee, 2023), Marolles règle la question assez vite : celui qui habite décide et paie. Avant de signer un devis, demandez-nous ce qui est compris, notamment le contrôle et le colmatage. Comparer deux offres n’a de sens que si elles couvrent le même travail.',
      'Une partie des maisons est louée. Le bailleur doit remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**, dit l’article 6 de la loi du 6 juillet 1989. Locataire, écrivez-lui sans tarder : date de découverte, pièces touchées, photos. Attendez son accord sur la suite plutôt que d’agir seul. En cas de blocage, l’**ADIL** du département explique vos droits, et un **conciliateur de justice** peut réunir les deux parties, mais il ne décide pas à leur place.',
      'Dans une petite résidence, le **syndic** prend en main les espaces partagés. Si les cafards circulent par la gaine ou le local des bacs, traiter une seule cuisine ne suffit pas. Selon service-public.fr, la désinsectisation des parties communes entre dans les charges récupérables auprès des locataires. Parlez-en avant l’assemblée générale : une infestation n’attend pas l’ordre du jour ([qui paie, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des cafards dans un pavillon de Marolles-en-Brie ?', a: 'Un pavillon fait l’objet d’un devis gratuit, car tout dépend du nombre de pièces réellement touchées. Pour situer, le traitement d’un T1 ou d’un T2 démarre à **120 € TTC**. Envoyez vos photos : le montant est fixé par écrit avant le déplacement ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Ma maison date des années 1980 : quels endroits vérifier en premier ?', a: 'Le trou de l’arrivée d’eau derrière le meuble évier, le dessous du lave-vaisselle, la trappe de la baignoire et la bonde du garage. Ce sont des endroits que l’on ouvre peu. Munissez-vous d’une lampe et cherchez des grains noirs, des peaux vides ou un étui brun.' },
    { q: 'Entre Grosbois et la forêt de Notre-Dame, les cafards viennent-ils des bois ?', a: 'Non pour la blatte germanique : elle ne vit que dans les bâtiments. Les bois envoient en revanche d’autres insectes bruns vers les fenêtres éclairées. Notre article sur [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) aide à trier, et une photo sur WhatsApp règle les derniers doutes.' },
    { q: 'Les bûches rangées contre la maison peuvent-elles abriter des blattes ?', a: 'Elles abritent surtout des insectes de plein air. Pour garder une façade facile à surveiller, éloignez le tas du mur et rentrez le bois au fur et à mesure. Si un insecte tombe d’une bûche dans le salon, photographiez-le avant de conclure à une infestation.' },
    { q: 'J’ai une maison mitoyenne près d’un square : dois-je prévenir mes voisins ?', a: 'Oui, c’est utile, et cela se dit simplement : « nous avons vu des blattes, avez-vous vérifié votre cuisine ? ». Si leur maison est saine, vous serez rassuré sur la source. Si elle ne l’est pas, un traitement rapproché des deux habitations évite les allers et retours d’insectes.' },
    { q: 'Un gros cafard est sorti de la bonde de mon garage : que faire ce soir ?', a: 'Versez un litre d’eau dans la bonde pour refaire le bouchon du siphon, puis posez dessus un objet lourd et plat. Capturez l’insecte dans un bocal si vous le pouvez. Demain, contrôlez le regard extérieur et envoyez-nous la photo : c’est sans doute une blatte orientale.' },
    { q: 'Des cafards dans la cuisine, est-ce un problème pour la santé des enfants ?', a: 'Oui, il ne faut pas laisser durer. Les blattes passent des déchets aux plans de travail et y laissent des salissures ; leurs débris contiennent des allergènes susceptibles d’aggraver l’asthme. Essuyez les surfaces avant de cuisiner, gardez les ustensiles dans un tiroir sain et faites poser un traitement dès les premiers insectes.' },
    { q: 'Je vis dans un appartement de Marolles : votre visite concerne-t-elle les voisins ?', a: 'Nous traitons le logement pour lequel nous sommes appelés. Pour entrer chez les voisins ou dans la gaine, il faut l’accord des occupants et du gestionnaire. Notre compte rendu décrit ce qui doit être vérifié, vous n’avez plus qu’à le transmettre.' },
    { q: 'Pouvez-vous traiter un restaurant ou un commerce de la commune ?', a: 'Oui, avec un planning calé sur vos fermetures. Nous fournissons un plan de surveillance, un registre et une attestation après chaque passage. Le règlement (CE) n° 852/2004 demande à tout exploitant alimentaire d’avoir ces procédures ([guide pour les restaurateurs](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Quand vous appeler en urgence plutôt que d’attendre un rendez-vous classique ?', a: 'Dès que vous voyez des blattes de jour ou dans plusieurs pièces, signes d’une colonie déjà installée, ou si un nourrisson vit dans le logement. Appelez le **07 68 07 72 19**, même un dimanche : nous adaptons l’ordre des visites à la gravité de la situation.' },
    { q: 'Le gel appât est-il efficace dans une grande maison ?', a: 'Oui, à condition d’être posé près du foyer. La taille de la maison ne compte pas, seule compte la distance entre l’appât et l’abri. C’est pour cette raison que l’inspection dure plus longtemps que la pose. L’effet se voit après **7 jours ou plus** (université de Californie).' },
    { q: 'Dois-je couper le chauffage pour les faire partir ?', a: 'Non. Vous auriez froid avant elles, et les blattes se regrouperaient autour des appareils qui chauffent encore. Le froid ralentit leur développement sans vider une maison de ses insectes. Gardez vos habitudes : une colonie qui se nourrit normalement trouve plus vite l’appât.' },
    { q: 'Puis-je faire le ménage après le passage du technicien ?', a: 'Oui, partout sauf sur les points de gel et le long des plinthes traitées. Lavez les plans de travail, le centre des sols et la vaisselle comme d’habitude. Pour les zones pulvérisées, attendez le délai indiqué sur vos consignes avant de passer une serpillière.' },
    { q: 'Une bombe insecticide est-elle utile entre deux visites ?', a: 'Non, elle ferait l’inverse de l’effet voulu : insectes dispersés, appât souillé. Si une blatte traverse la cuisine, écrasez-la avec un papier que vous jetez aussitôt, et notez l’heure et le lieu. Cette note nous aide davantage qu’un aérosol ([fumigène et cafards](/blog/fumigene-anti-cafard)).' },
    { q: 'Pourquoi mon gel du commerce n’a-t-il rien donné ?', a: 'Il était peut-être trop loin, trop vieux ou posé en un seul gros paquet. Les blattes mangent près de leur abri et en petite quantité. Des points minuscules répartis autour du refuge fonctionnent mieux qu’un cordon le long du mur ([gel anti-cafard sans effet](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Que signifie un cafard trouvé dans une chambre à l’étage ?', a: 'Deux explications possibles. Il a été transporté, dans un sac ou un carton, et il est seul. Ou bien la colonie de la cuisine s’étend et suit un tuyau. Un piège collant au pied du lit et un autre dans la salle d’eau départagent les deux en une semaine ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    { q: 'Dans quel cas la vapeur sèche suffit-elle ?', a: 'Quand le foyer est petit et que la buse l’atteint : un joint de plan de travail, un pied de meuble, une grille de ventilation. Elle détruit alors insectes et œufs sans produit. Si les blattes sont derrière un doublage ou dans un moteur fermé, nous ajoutons un appât.' },
    { q: 'Comment faire jouer la garantie d’un an ?', a: 'Un appel ou un message avec la date de l’intervention et une photo récente. Nous convenons d’une visite, nous vérifions les pièces traitées et nous complétons le traitement si les cafards sont revenus. Gardez l’attestation : elle indique ce qui a été fait, et où.' },
    { q: 'Quelles communes voisines de Marolles-en-Brie desservez-vous contre les cafards ?', a: 'Les quatre communes qui la touchent : [Boissy-Saint-Léger](/cafards/boissy-saint-leger), [Santeny](/cafards/santeny), [Sucy-en-Brie](/cafards/sucy-en-brie) et [Villecresnes](/cafards/villecresnes). Au-delà, nous nous déplaçons dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment se passe la prise de rendez-vous ?', a: 'Vous appelez le **07 68 07 72 19** ou vous écrivez sur WhatsApp. Nous posons quatre ou cinq questions, nous envoyons un devis gratuit, vous l’acceptez ou non. Une fois la date fixée, vous recevez la courte liste de ce qu’il faut dégager.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_MAROLLES,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Marolles-en-Brie (94440) : le résumé en 7 points',
      points: [
        '**Maison** : devis gratuit sur photo. **T1 ou T2** : dès 120 € TTC ([tarifs cafards](/tarifs/cafards)).',
        '**Trois pièces d’abord** : cuisine, buanderie, chaufferie. Le reste seulement s’il y a des traces.',
        '**Bonde du garage** : un litre d’eau de temps en temps bloque le passage des gros cafards noirs.',
        '**Maisons accolées** : on vérifie le mur commun, et le voisin est invité à regarder chez lui.',
        '**Gel, vapeur sèche ou pulvérisation ciblée**, selon le refuge, puis colmatage.',
        '**Attestation et garantie 1 an** après chaque traitement.',
        '**Tous les jours, soir compris**, sans supplément, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Les données de l’Insee servent ici à décrire les maisons et les appartements de Marolles, rien de plus : elles ne disent pas combien abritent des cafards. Pour la biologie de l’insecte, nos sources sont des universités et Wikipédia. Le dossier complet se lit sur [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Des photos de cuisine prises par des clients après un traitement figurent plus loin. Vous avez vu un petit insecte brun clair et rien d’autre ? Commencez par [le petit cafard marron clair](/blog/petit-cafard-marron-clair).',
    methodes: {
      titre: 'Quel traitement contre les cafards dans une maison de Marolles-en-Brie ?',
      intro: 'Une maison laisse plus de liberté qu’un immeuble : on peut ouvrir, déplacer, fermer une pièce. Nous en profitons pour utiliser moins de produit et mieux le placer.',
      items: [
        { t: 'Gel appât : la base', x: 'Quelques touches dans le socle de cuisine, les charnières et l’arrière des appareils. Les insectes le consomment et rapportent la matière active à l’abri. L’université de Californie place les appâts devant les pulvérisations pour l’efficacité.' },
        { t: 'Aspiration : le préalable', x: 'Avant l’appât, on retire miettes, mues et insectes visibles. Moins de nourriture concurrente, donc un gel plus attirant. Le sac de l’aspirateur sort de la maison juste après.' },
        { t: 'Vapeur sèche : la précision', x: 'Très chaude, peu humide, elle convient aux joints de crédence, aux rails de tiroir et aux grilles. Pas de résidu sur le plan de travail, mais une portée courte : elle complète, elle ne remplace pas toujours.' },
        { t: 'Insecticide professionnel : le renfort', x: 'Réservé aux colonies denses, aux caves et aux garages. Un technicien **Certibiocide** l’applique dans les fissures, puis la pièce est aérée. Nous vous disons quand rentrer, et ce qu’il ne faut pas laver.' },
        { t: 'Colmatage : la dernière étape', x: 'Une rosace autour d’un tuyau, un joint neuf, un couvercle de regard qui ferme. Dans une maison des années 1980, trois ou quatre petites réparations de ce genre changent la donne pour longtemps.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos cafards à notre société de désinsectisation à Marolles-en-Brie ?',
      items: [
        { t: 'Une liste de contrôle', x: 'Le technicien ne se fie pas à son intuition : il suit les points d’eau, de chaleur et de passage dans un ordre précis.' },
        { t: 'Moins de produit', x: 'Nous traitons des refuges, pas des mètres carrés. Une chambre sans trace ne reçoit aucun traitement.' },
        { t: 'Des explications simples', x: 'Vous saurez dire à votre famille ce qui a été posé, où, et combien de temps il faut le laisser.' },
        { t: 'Des compétences vérifiables', x: 'Le **Certibiocide** est un certificat individuel. Demandez à le voir, c’est normal.' },
        { t: 'Un écrit pour vos dossiers', x: 'Vente, location, assurance, copropriété : l’attestation datée évite les discussions de mémoire.' },
        { t: 'Un suivi pendant un an', x: 'La garantie couvre les pièces traitées. Un doute au sixième mois se règle par une photo, puis par une visite si besoin.' },
      ],
    },
    attente: {
      titre: 'Marolles-en-Brie : cinq gestes avant le traitement, cinq erreurs à ne pas faire',
      faire: [
        'Déclipser la **plinthe de cuisine** si elle s’enlève sans outil.',
        'Remettre de l’eau dans la **bonde du garage** et le lavabo de service.',
        'Ranger **pain, fruits et céréales** au réfrigérateur ou dans des bocaux.',
        'Regrouper vos **photos** dans un seul message, avec la pièce indiquée.',
        'Libérer un passage vers la **chaudière**, le ballon et le tableau de la buanderie.',
      ],
      eviter: [
        'Remplir les trous de **mousse expansive** avant que le foyer soit traité.',
        'Passer un **insecticide en aérosol** sur les futurs emplacements du gel.',
        'Emporter des **cartons du garage** chez un proche ou en résidence secondaire.',
        'Brancher à la cuisine un **micro-ondes** revenu d’un studio sans l’avoir ouvert et regardé.',
        'Compter sur le **chat** pour faire le travail à notre place.',
      ],
      note: 'Tenté par une solution de grand-mère ? Lisez d’abord [acide borique, bicarbonate et autres remèdes contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate).',
    },
    tarifsIntro: 'À Marolles-en-Brie, le devis d’une maison repose sur ce que montrent vos photos et sur l’accès : une plinthe qui se déclipse fait gagner du temps, une baignoire maçonnée en demande. Le montant est annoncé avant la visite.',
    garantie: {
      titre: 'Un an de garantie contre les cafards à Marolles-en-Brie : le détail',
      paras: [
        'Une maison isolée a un avantage : si le foyer est éteint et les passages fermés, rien ne vient de chez le voisin. Un retour signale alors une nouvelle introduction ou un abri que nous n’avions pas vu. Nous reprenons la liste des points contrôlés, et nous y ajoutons ce qui est entré dans la maison depuis.',
        'La **garantie de 12 mois** porte sur les pièces mentionnées dans l’attestation. Nous revenons, nous identifions la cause et nous complétons le traitement. Pour les maisons accolées et les appartements, nous indiquons en plus si la source probable se trouve de l’autre côté du mur, afin que chacun fasse sa part.',
      ],
    },
    pros: {
      titre: 'Professionnels et gestionnaires à Marolles-en-Brie : prévenir plutôt que fermer',
      intro: 'Une petite commune, des clients qui se connaissent : pour un commerce, un cafard dans la salle se raconte vite. Mieux vaut un suivi discret et régulier qu’une intervention dans la précipitation.',
      items: [
        { t: 'Cuisines de restaurant', x: 'Contrôle des siphons de sol, des moteurs et des joints de chambre froide. Registre tenu à jour et consignes affichées pour l’équipe de fermeture.' },
        { t: 'Commerces alimentaires', x: 'Un seul lieu de déballage, des étagères décollées du mur, des pièges datés. Les relevés montrent si une livraison pose problème.' },
        { t: 'Bureaux et locaux d’activité', x: 'Coin repas, distributeur, local d’entretien : trois points à inspecter, une visite courte, en dehors des heures de travail si vous le souhaitez.' },
        { t: 'Résidences, foyers et Ehpad', x: 'Repérage des logements ou chambres reliés, calendrier convenu avec la direction, information claire des occupants avant chaque passage.' },
      ],
    },
    prevention: {
      titre: 'Après les cafards, entretenir sa maison à Marolles-en-Brie',
      items: [
        { t: 'Une révision annuelle', x: 'Choisissez une date fixe, à la rentrée par exemple : réfrigérateur tiré, four sorti, plinthe retirée, un coup de lampe partout.' },
        { t: 'Des joints en bon état', x: 'Évier, baignoire, douche : un joint noirci ou décollé se refait en une heure et supprime à la fois l’eau et l’abri.' },
        { t: 'Une buanderie sèche', x: 'Réparez le raccord qui goutte, ouvrez la porte entre deux lessives, ne laissez pas de linge humide au sol.' },
        { t: 'Des colis vite déballés', x: 'Le contenu entre, le carton repart. Un emballage qui dort au garage pendant l’hiver est une cachette offerte.' },
        { t: 'Deux pièges toute l’année', x: 'L’un sous l’évier, l’autre près du ballon d’eau chaude. Changez-les à chaque saison et gardez une photo des captures.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Marolles-en-Brie (94440) : appelez, nous organisons la suite',
      paras: [
        'Une **urgence** n’est pas une question de nombre, mais de situation : un nouveau-né, une personne asthmatique, une vente à signer, un commerce qui rouvre. Dites-le d’emblée, nous en tenons compte pour fixer l’heure.',
        'Au **07 68 07 72 19**, sept jours sur sept, vous parlez de votre maison et nous parlons de la marche à suivre. L’**exterminateur** se présente avec son matériel complet et peut lancer le traitement lors de cette même visite, une fois le devis accepté.',
      ],
    },
    mairieNote: 'Pour des cafards dans une maison de Marolles-en-Brie, la mairie n’est pas l’interlocuteur : c’est à l’occupant ou au propriétaire d’agir. Dans une résidence, saisissez le **syndic** ou le bailleur. La commune peut être alertée par écrit si l’hygiène d’un immeuble se dégrade et que personne ne réagit.',
  },
}

export default fiche
