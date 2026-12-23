// Cafards à Savigny-sur-Orge (91600) : page écrite pour la ville le 23/12/2026 (angle : ce que l’on fait soi-même, ce que l’on confie).
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/savigny-sur-orge.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, RUTGERS_1322, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91589', 'Savigny-sur-Orge')
const INSEE = { label: 'Insee, dossier complet, Savigny-sur-Orge (91589) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91589' }
const WIKI_VILLE = wiki('Savigny-sur-Orge', 'géographie, coteaux, quartiers, Orge et Yvette')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Quand on possède une maison à Savigny-sur-Orge, on a une caisse à outils, un double des clés et des habitudes. Face à un cafard, la tentation est grande de régler l’affaire seul. Une partie du travail est à votre portée, une autre non. Cette page trace la frontière, avec franchise : ce que vous pouvez faire samedi, et le moment où notre traitement prend le relais.',
  societe: {
    titre: 'Société de désinsectisation à Savigny-sur-Orge (91600) : des cafards, une maison, et la bonne répartition du travail',
    paras: [
      'Savigny-sur-Orge compte **37 601 habitants** sur un coteau tourné vers l’Orge et l’Yvette. La moitié des logements sont des maisons : **8 833** sur 17 656, d’après l’Insee. Les propriétaires de la commune occupent leur logement depuis **20,2 ans** en moyenne. Ils connaissent chaque vanne, chaque trappe, chaque marche qui grince. Cette connaissance vaut de l’or au moment de chercher une blatte.',
      'Elle a pourtant un revers : à force de vivre dans un lieu, on ne regarde plus le dessous de l’escalier ni l’arrière du congélateur. Le rôle d’une **société de désinsectisation** consiste alors à apporter un œil neuf, des produits réservés aux professionnels et une méthode de contrôle. Le vôtre, à ouvrir les bonnes portes et à entretenir ce qui aura été réparé.',
      'Nous faisons la route depuis **Saint-Maurice** par l’A86 et l’A6, tous les jours, au même tarif le week-end. Une maison avec jardin réserve d’autres surprises : nous traitons aussi les [souris à Savigny-sur-Orge](/souris/savigny-sur-orge), les [fourmis à Savigny-sur-Orge](/fourmis/savigny-sur-orge) et les [nids de guêpes à Savigny-sur-Orge](/destruction-nid-guepes/savigny-sur-orge).',
    ],
  },
  chiffres: [
    { valeur: '8 833', texte: 'maisons à Savigny-sur-Orge, soit 50,0 % des logements. Leurs occupants peuvent inspecter eux-mêmes la cave, le garage et l’extérieur, sans demander d’accès.', source: INSEE },
    { valeur: '51,4 %', texte: 'des ménages vivent dans leur logement depuis dix ans ou plus : 8 107 au total. On y connaît la maison par cœur, et l’on oublie parfois d’en regarder les recoins.', source: INSEE },
    { valeur: '15 °C', texte: 'la température sous laquelle les jeunes blattes germaniques ne deviennent pas adultes. Un garage froid les freine, une cuisine habitée ne les arrête pas.', source: RUTGERS_1322 },
    { valeur: '12 à 18', texte: 'œufs dans l’étui d’une blatte orientale, l’espèce des caves et des canalisations. Trouvé au sous-sol, il se montre au technicien avant tout nettoyage.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Coteaux, halle, Grand-Vaux, bords de l’Orge : que vérifier soi-même contre les cafards à Savigny-sur-Orge ?',
    intro: 'La commune monte de 33 mètres, à la confluence des deux rivières, jusqu’à 99 mètres sur le plateau. Dans chacun de ces cinq décors, voici une vérification que vous pouvez mener et une autre que nous prenons en charge.',
    zones: [
      {
        nom: 'Les coteaux et leurs maisons de meulière',
        texte: 'Le lotissement des pentes a suivi l’arrivée du chemin de fer, à la fin du XIXe siècle. **À vous** : faire le tour de la maison, repérer un soupirail sans grille, une descente d’eau fendue, un joint creusé. **À nous** : suivre les canalisations à l’intérieur, distinguer un simple trou d’un vrai passage et décider s’il faut traiter avant de reboucher. Une pierre irrégulière n’est pas un défaut tant qu’elle ne communique pas avec la cuisine.',
        photo: photoVille('savigny-sur-orge', 'maison-meuliere.jpg', 'Une maison de meulière derrière une grille et un jardin arboré à Savigny-sur-Orge', 'Une **maison de meulière** savinienne : le tour extérieur est à la portée du propriétaire, une lampe et vingt minutes suffisent.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_027.jpg'),
      },
      {
        nom: 'Le centre-ville et la halle du marché',
        texte: 'Trois fois par semaine, le marché s’installe sous la halle. **À vous**, client : vider les cageots dehors et ne pas les empiler près du congélateur. **À vous**, commerçant : décoller les réserves du mur et sécher le sol le soir. **À nous** : vérifier les moteurs, le comptoir et les évacuations, puis fournir un relevé écrit. Un étal bien tenu et un contrôle régulier n’ont rien de contradictoire.',
        photo: photoVille('savigny-sur-orge', 'marche-couvert.jpg', 'Le marché couvert de Savigny-sur-Orge et sa charpente métallique verte', 'Le **marché couvert** : un cageot vidé dehors ne devient pas un abri dans le garage.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_109.jpg'),
      },
      {
        nom: 'Grand-Vaux, barres et tours près de l’Yvette',
        texte: 'Bâti entre **1960 et 1966** dans une boucle de la rivière, ce quartier d’immeubles appelle une autre répartition. **À vous** : poser deux pièges, dater vos photos, prévenir le bailleur ou le gestionnaire. **À nous** : contrôler la cuisine, la gaine et les logements que l’on nous ouvre. Reboucher seul le passage de la colonne n’est pas une bonne idée, car il s’agit d’un équipement commun.',
        photo: photoVille('savigny-sur-orge', 'grand-vaux.jpg', 'Immeubles et tour du quartier de Grand-Vaux à Savigny-sur-Orge', '**Grand-Vaux** : le locataire pose les pièges et signale, le gestionnaire organise l’accès aux gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Paul_Gauguin_-_Savigny-sur-Orge_(FR91)_-_2024-04-17_-_2.jpg'),
      },
      {
        nom: 'Autour de l’église Sainte-Thérèse, les rues de pavillons',
        texte: 'Dans une rue calme bordée de maisons, l’ennemi tient parfois dans le garage : un réfrigérateur d’appoint, des bocaux, le sac de croquettes. **À vous** : débrancher, dégivrer, nettoyer la grille du moteur, mettre l’alimentation animale en boîte. **À nous** : inspecter la mousse isolante, le compresseur et la cloison qui sépare le garage de la cuisine, puis placer le gel là où il sera mangé.',
        photo: photoVille('savigny-sur-orge', 'eglise-sainte-therese.jpg', 'Le clocher et la façade de l’église Sainte-Thérèse à Savigny-sur-Orge', 'L’**église Sainte-Thérèse** : dans les pavillons voisins comme ailleurs, le réfrigérateur du garage mérite un coup d’œil.', 'Alexandre ORIOU', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_Eglise_Sainte-Therese2.JPG'),
      },
      {
        nom: 'Les bords de l’Orge et le bas de la ville',
        texte: 'La rivière longe la commune sur **3,3 kilomètres**. En bas du coteau, l’humidité d’un sous-sol se surveille de près. **À vous** : mesurer, aérer, remplir les siphons, jeter les cartons mous. **À nous** : identifier la grande blatte noire, chercher par où elle circule et traiter ce trajet. Un insecte trouvé sur la berge ou dans les herbes n’est pas, lui, un problème de désinsectisation.',
        photo: photoVille('savigny-sur-orge', 'orge.jpg', 'La rivière Orge à Savigny-sur-Orge entre deux berges fleuries, un viaduc en arrière-plan', 'L’**Orge** entre ses berges fleuries : au bas du coteau, on surveille le sous-sol plutôt que la rivière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Orge_-_Savigny-sur-Orge_%28FR91%29_-_2024-04-17_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafard, carabe ou grillon ? L’examen que vous pouvez faire seul à Savigny-sur-Orge',
    intro: 'Une loupe, un verre retourné, une règle : voilà votre laboratoire. Un jardin envoie toutes sortes d’insectes dans une maison, et quelques secondes d’examen évitent un traitement sans objet.',
    items: [
      {
        nom: 'Test de la règle et des deux bandes : blatte germanique',
        texte: 'Entre **13 et 16 mm** ? Brun clair ? Deux bandes sombres juste après la tête ? Trois oui désignent la blatte germanique, celle qui vit en intérieur, près de l’eau et des moteurs. Dans ce cas, inutile de fouiller le potager. Concentrez-vous sur la cuisine, la salle de bains et les appareils, garage compris.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : trois réponses positives, et l’enquête reste à l’intérieur de la maison.' },
      },
      {
        nom: 'Test de l’allure : blatte orientale',
        texte: 'Un gros insecte noir ne signifie pas toujours cafard. Le carabe, utile au jardin, porte une carapace dure et une taille marquée. La blatte orientale, de **18 à 29 mm**, est aplatie, luisante, avec de longues antennes, et se déplace lentement. Trouvée près d’une canalisation ou en cave, elle mérite que l’on nous appelle.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : aplatie et brillante, à ne pas confondre avec un carabe venu du jardin.' },
      },
      {
        nom: 'Test de la gousse : l’oothèque',
        texte: 'Vous balayez un petit objet brun, strié, régulier, d’environ **6 mm** ? Ne marchez pas dessus. Glissez-le dans un bocal fermé. S’il s’agit d’un étui de blatte germanique, il a pu contenir une trentaine d’œufs. Sa présence derrière un meuble indique un endroit où une femelle est passée : c’est là que nous commencerons.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** : le bocal à confiture vide fait un excellent récipient de transport.' },
      },
      {
        nom: 'Test du papier blanc : jeunes blattes',
        texte: 'Posez une feuille contre la plinthe et éclairez. Des points de **3 mm**, foncés, sans ailes, qui filent en tous sens, évoquent de jeunes blattes. Des fourmis suivraient une ligne. Des poissons d’argent auraient des reflets gris. Envoyez-nous la photo : ce diagnostic ne vous coûte rien et vous évite d’acheter le mauvais produit.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : sur une feuille blanche, leur dispersion les distingue d’une file de fourmis.' },
      },
    ],
  },
  local: {
    titre: 'À faire soi-même ou à confier : quatre chantiers contre les cafards dans une maison de Savigny-sur-Orge',
    paras: [
      '**Chercher : oui, vous pouvez.** Personne n’inspecte mieux qu’un habitant patient. Commencez par la cuisine, descendez au sous-sol si la maison en possède un, finissez par le garage. Dans la commune, **5 211** résidences principales, soit 33,0 %, ont cinq pièces ou davantage (Insee) : tracez un plan simple, sinon vous oublierez la buanderie. Quatre à six pièges, numérotés, suffisent pour une première semaine.',
      '**Nettoyer : oui, avec une limite.** Aspirer les miettes, dégraisser le côté du four, vider le bac du réfrigérateur : tout cela prive la colonie de ressources. En revanche, ne lavez pas à grande eau une gaine électrique et ne démontez pas une plaque encastrée. Conservez aussi quelques traces intactes. Un technicien lit une charnière tachée comme un garagiste lit une fuite d’huile.',
      '**Traiter : avec prudence.** Une boîte appât du commerce peut dépanner pour un insecte isolé. Une colonie dispersée dans plusieurs pièces demande autre chose. Le piège classique consiste à additionner les produits : une bombe ici, une poudre là, du gel par-dessus. Les blattes se déplacent, l’appât est souillé, et l’on ne sait plus ce qui agit. Choisissez une méthode, une seule, ou laissez-nous la main.',
      '**Reboucher : oui, mais après.** Le propriétaire bricoleur aime fermer les trous, et il a raison. Encore faut-il que l’insecte ne soit plus derrière. Dans la commune, **5 837** résidences principales ont été achevées entre 1946 et 1970 (38,0 %, Insee) : un tuyau a pu y être changé ou déplacé plusieurs fois. Nous vous montrons les passages prioritaires et vous donnons le feu vert lorsque les pièges se taisent.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Savigny-sur-Orge (91600) : votre part, notre part, étape après étape',
    etapes: [
      { t: 'Le repérage à deux', x: 'Vous envoyez un plan griffonné, trois photos et l’âge de la chaudière si vous le connaissez. Nous vous disons quels endroits compléter. Pour un **T1 ou un T2, le prix démarre à 120 € TTC** ; une maison reçoit un devis gratuit, établi selon ses niveaux et ses accès ([tarifs](/tarifs/cafards)).' },
      { t: 'La visite guidée', x: 'Vous ouvrez, nous éclairons. Cave, cuisine, buanderie, combles si un indice y conduit : le technicien suit l’eau, la chaleur et la nourriture. Il prend note de vos travaux passés, car un vieux passage de tuyau oublié se retrouve plus vite avec vous.' },
      { t: 'Le traitement professionnel', x: 'C’est notre domaine. **Gel appât** près des refuges, **vapeur sèche** sur les surfaces adaptées, pulvérisation localisée par un technicien **Certibiocide** quand la colonie le justifie. Vous n’avez rien à manipuler. Enfants et animaux sont pris en compte avant la pose.' },
      { t: 'La remise en main', x: 'Vous relevez les pièges, nous les interprétons au contrôle inscrit dans le devis. Puis vous recevez une liste de rebouchages classés par priorité, une attestation et une **garantie d’un an**. La maison est à nouveau entre vos mains.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Savigny-sur-Orge (91600) : cinq situations types où le bricoleur et le technicien se relaient',
    cas: [
      { t: 'Situation type : le congélateur du garage', x: 'Imaginons un propriétaire qui débranche un vieux congélateur et trouve de petites blattes sous la grille. Il fait bien de ne pas le traîner jusqu’à la cuisine. Nous traiterions l’appareil sur place, puis la cloison voisine. Lui s’occuperait ensuite de le faire évacuer, enveloppé et étiqueté.' },
      { t: 'Situation type : le joint refait trop tôt', x: 'Un samedi, tout le tour de l’évier est siliconé. Le mardi, les insectes sortent par le lave-vaisselle. Rien de grave : le passage a changé, pas la colonie. Nous rouvririons un accès discret, poserions l’appât et laisserions le joint définitif pour la fin.' },
      { t: 'Situation type : la chaufferie et la visiteuse noire', x: 'Une grande blatte se promène près d’une bouche au sol. Le propriétaire remet de l’eau dans le siphon et pose un piège, deux excellents réflexes. Notre visite vérifierait le regard, la conduite et le pied du mur, avec un traitement limité au bas de la maison.' },
      { t: 'Situation type : l’appartement de Grand-Vaux', x: 'Une locataire capture trois blattes en une semaine et transmet la photo au bailleur. Elle ne démonte rien. Le contrôle de la gaine et des logements ouverts se ferait avec le gestionnaire. Dans la cuisine, un dépôt de gel et le nettoyage du bandeau du four compléteraient l’action.' },
      { t: 'Situation type : la maison de famille à vider', x: 'Des héritiers trient quarante ans d’objets. Des étuis bruns apparaissent derrière un buffet. Avant de répartir les meubles entre trois foyers, on s’arrête. Un contrôle pièce par pièce, un traitement des meubles gardés et des cartons neufs éviteraient d’offrir des blattes en souvenir.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire occupant, bailleur ou copropriétaire à Savigny-sur-Orge : qui finance le traitement des cafards ?',
    paras: [
      '**Votre maison, votre décision.** Avec **9 845** ménages propriétaires, soit 62,4 % (Insee), le cas le plus répandu ici est aussi le plus simple. Vous choisissez l’entreprise et réglez l’intervention. Demandez un devis détaillé, comparez les garanties et vérifiez votre contrat d’assurance habitation : certains prévoient une assistance, d’autres non. Nous ne pouvons pas répondre à la place de l’assureur.',
      '**La maison que vous louez à quelqu’un.** Vous devenez bailleur, et la loi du 6 juillet 1989 (article 6) vous demande de fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Pour les **5 648** ménages locataires de la commune, le bon réflexe est le courrier daté avec photos. L’origine de l’infestation peut ensuite être discutée ; l’**ADIL** informe les deux parties, propriétaire comme locataire.',
      '**Le mur ou l’immeuble partagé.** Dans une copropriété, le **syndic** traite les caves, gaines et locaux communs, une dépense comprise dans les **charges récupérables** (service-public.fr). Entre maisons mitoyennes, rien ne remplace une discussion : proposez un contrôle le même jour des deux côtés. Un **conciliateur de justice** peut aider si l’échange se tend, sans pouvoir imposer une solution.',
    ],
  },
  faq: [
    { q: 'Puis-je me débarrasser seul des cafards dans ma maison de Savigny-sur-Orge ?', a: 'Parfois, si l’insecte est arrivé isolé avec un colis et que vos pièges restent vides ensuite. Dès que vous trouvez des jeunes, un étui ou des captures dans deux pièces, la colonie est installée. Un professionnel dispose alors de produits et d’une méthode de suivi que les rayons n’offrent pas.' },
    { q: 'Combien coûte le traitement des cafards dans une maison avec sous-sol ?', a: 'Le montant se fixe sur devis gratuit, car la surface ne dit pas tout : niveaux, points d’eau, dépendances et accès comptent. Le repère connu est celui des petits logements, **à partir de 120 € TTC** en T1 ou T2. Envoyez quelques photos et un plan rapide, puis lisez [notre page tarifs](/tarifs/cafards).' },
    { q: 'Ma maison de meulière a des murs irréguliers : est-ce un terrain favorable aux blattes ?', a: 'Pas en soi. La pierre extérieure n’intéresse guère une blatte de cuisine. Un joint creux peut servir d’abri s’il communique avec un espace tiède ou humide. Regardez surtout les endroits où un tuyau traverse le mur. Ne rejointoyez pas toute la façade pour un insecte vu près du four.' },
    { q: 'Comment inspecter mon vide sanitaire sans me mettre en difficulté ?', a: 'Restez à l’extérieur de la trappe et éclairez depuis l’ouverture. N’entrez pas seul dans un espace bas, humide ou encombré de câbles. Photographiez ce que vous voyez, posez un piège au bord et refermez. Nous déciderons ensemble si une inspection plus poussée est nécessaire et praticable.' },
    { q: 'Le marché de Savigny-sur-Orge peut-il ramener des cafards à la maison ?', a: 'Un cageot peut transporter un insecte, mais nous n’avons aucun indice visant ce marché. Adoptez la même règle pour toutes les courses : vider près de la porte, regarder les plis, sortir l’emballage. Un piège placé dans l’entrée ou le garage vous dira si cette précaution suffit.' },
    { q: 'L’Orge et l’Yvette expliquent-elles les blattes de mon sous-sol ?', a: 'Non, pas à elles seules. La blatte orientale est liée aux caves et aux canalisations, ce qui conduit à regarder vos évacuations et l’humidité intérieure. Une maison du plateau, loin des rivières, peut connaître la même situation. Remplissez les siphons et vérifiez les grilles avant d’accuser le cours d’eau.' },
    { q: 'À Grand-Vaux, puis-je demander un traitement sans attendre mon bailleur ?', a: 'Prévenez-le d’abord par écrit et demandez une intervention, puisqu’il doit vous fournir un logement sans nuisibles. Attendez sa réponse avant d’engager une dépense que vous pensez lui réclamer. L’ADIL peut vous conseiller gratuitement. En parallèle, vos pièges et vos photos continuent de documenter la situation.' },
    { q: 'Quel matériel acheter avant votre visite ?', a: 'Presque rien : des pièges collants neutres, une lampe, un rouleau de ruban et un stylo. Laissez les bombes en rayon. Le mastic peut attendre notre liste de passages à fermer. Si vous avez déjà des produits à la maison, gardez l’étiquette : elle nous indique ce qui a été appliqué.' },
    { q: 'Le bicarbonate, le laurier ou le marc de café servent-ils à quelque chose ?', a: 'Pas contre une colonie. Une odeur peut masquer une trace, une poudre peut salir l’appât, mais les œufs et les refuges demeurent. Gardez le bicarbonate pour le réfrigérateur. L’avis détaillé sur chaque recette figure dans [cafards et remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
    { q: 'Puis-je appliquer moi-même un insecticide professionnel ?', a: 'Non, les produits réservés aux professionnels exigent un Certibiocide et une formation. Méfiez-vous des flacons sans étiquette vendus en ligne. Un surdosage ne règle pas une mauvaise localisation et expose votre famille. Notre technicien inscrit le nom du produit utilisé et la zone traitée sur l’attestation.' },
    { q: 'Mes parents vivent seuls dans une grande maison : comment les aider ?', a: 'Passez un moment avec eux le soir, regardez sous l’évier et derrière le réfrigérateur, puis posez les pièges à leur place. Appelez-nous avec leur accord. Le technicien peut déplacer les objets légers et vous envoyer un compte rendu. Ils n’ont pas à vider leurs placards ni à monter sur un escabeau.' },
    { q: 'Le grenier peut-il abriter des cafards ?', a: 'Oui, mais c’est rarement là que nous commencerions. Un comble froid, sec et sans nourriture convient mal à une blatte de cuisine. Un conduit chaud ou une fuite peut changer cet équilibre. Si vous entendez courir ou trouvez des crottes en grain, pensez plutôt à un rongeur et envoyez-nous la photo.' },
    { q: 'Combien de temps mes travaux de cuisine doivent-ils attendre ?', a: 'Jusqu’au relevé qui confirme la fin de l’activité. Un gel demande sept jours ou davantage pour une baisse nette, et des œufs peuvent éclore après un mois environ. La dépose des anciens meubles peut toutefois se faire plus tôt, si le technicien peut traiter les passages mis au jour.' },
    { q: 'Faut-il jeter un appareil où vivaient des blattes ?', a: 'Pas forcément. Certains se nettoient et se traitent, d’autres sont trop atteints ou trop vieux pour mériter l’effort. Débranchez-le, enfermez-le dans un grand sac et attendez notre avis. S’il part en déchetterie, signalez l’infestation et ne l’abandonnez pas sur le trottoir, où quelqu’un pourrait le récupérer.' },
    { q: 'Les cafards peuvent-ils aggraver l’asthme d’une personne de la maison ?', a: 'Oui, leurs allergènes sont connus pour cela. Le médecin reste le bon interlocuteur pour la santé. De votre côté, passez un linge humide au lieu de balayer à sec et renoncez aux sprays. Indiquez-nous la chambre concernée afin que nous la contrôlions et placions les appâts à distance.' },
    { q: 'Je n’ai vu des blattes que dans le garage : dois-je traiter toute la maison ?', a: 'Non, à condition que la cuisine soit contrôlée. Placez un piège de chaque côté de la cloison. Si seul celui du garage capture, le traitement peut rester local. Si les deux se remplissent, il faut élargir. Cette comparaison simple évite de disperser des produits dans les chambres.' },
    { q: 'Un artisan ou un petit restaurant du centre peut-il assurer sa propre surveillance ?', a: 'Oui pour les relevés quotidiens, à condition de tenir un registre et de former une personne. Dans l’alimentaire, le règlement (CE) 852/2004 demande des procédures de lutte contre les nuisibles. Nous installons les points de contrôle, passons selon le contrat établi et intervenons lorsqu’un piège se remplit.' },
    { q: 'Quand faut-il arrêter de bricoler et appeler en urgence ?', a: 'Quand des insectes sortent en plein jour, quand plusieurs pièces sont touchées ou quand une personne fragile vit sur place. Arrêtez alors tout produit et composez le **07 68 07 72 19**. L’**urgence** se traite tous les jours, week-end compris, au tarif habituel, dès qu’un créneau est libre.' },
    { q: 'Vos techniciens vont-ils à Athis-Mons, Viry-Châtillon et Juvisy-sur-Orge ?', a: 'Oui. Deux de ces villes ont leur page : [cafards à Athis-Mons](/cafards/athis-mons) et [cafards à Viry-Châtillon](/cafards/viry-chatillon). Pour Juvisy-sur-Orge, Morsang-sur-Orge, Épinay-sur-Orge, Longjumeau ou Morangis, ouvrez [cafards en Essonne](/cafards/essonne). Donnez-nous l’adresse exacte et la facilité de stationnement.' },
    { q: 'Comment vérifier le sérieux d’une entreprise avant de lui ouvrir ma maison ?', a: 'Demandez un devis écrit, la preuve du Certibiocide, le nom des produits et les conditions de garantie. Une bonne équipe accepte que vous assistiez à l’inspection et répond à vos questions. Si quelqu’un refuse d’expliquer ce qu’il pose chez vous, ne signez pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VILLE,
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
      titre: 'Cafards à Savigny-sur-Orge (91600) : ce que vous faites, ce que nous faisons',
      points: [
        '**Vous** : photo, pièges numérotés, plan rapide de la maison.',
        '**Vous** : miettes aspirées, siphons remplis, cartons sortis.',
        '**Nous** : identification, recherche des refuges, traitement professionnel.',
        '**Nous** : devis gratuit, dès 120 € TTC pour un T1 ou un T2 ([tarifs](/tarifs/cafards)).',
        '**Ensemble** : relevé des pièges, puis choix des trous à reboucher.',
        '**À éviter** : fumigène, mélange de produits, mastic posé trop tôt.',
        '**Pour la suite** : attestation dans le dossier de la maison, un an de garantie.',
      ],
    },
    barometre: 'Maisons, propriétaires, durée d’occupation : ces données de l’Insee aident à comprendre Savigny-sur-Orge, sans rien dire du nombre de logements infestés. L’altitude, les rivières et l’histoire des quartiers sont tirées de Wikipédia. Les informations sur les blattes reposent sur des sources universitaires et encyclopédiques.',
    interventionNote: 'Voici à quoi ressemble la partie que nous prenons en charge : ces photos viennent de nos interventions franciliennes. Vous pouvez vous en inspirer pour votre propre repérage, sans démonter ce qui touche à l’électricité ou au gaz. Tout le protocole est sur la page [traitement cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Quel traitement contre les cafards d’une maison de Savigny-sur-Orge ? Nos outils et leurs limites',
      intro: 'Un bon outil mal employé déçoit toujours. Voici les nôtres, avec ce qu’ils savent faire et ce qu’il ne faut pas leur demander.',
      items: [
        { t: 'Le gel appât, l’outil de précision', x: 'Il attire l’insecte vers une dose minime posée près de son abri. L’université de Californie le place devant les pulvérisations pour les résultats. Il ne sert à rien au milieu d’un sol propre et perd son attrait sous la poussière d’un atelier.' },
        { t: 'La vapeur sèche, l’outil du contact', x: 'Sur un joint de réfrigérateur, un rail de tiroir ou un carrelage, elle agit tout de suite, sans insecticide. Elle n’aime ni les vieux bois cirés ni les prises. Nous testons la surface et vous évitons une mauvaise surprise.' },
        { t: 'La pulvérisation ciblée, l’outil des cas lourds', x: 'Fentes de cave, pied de cloison, vide derrière un meuble fixe : le technicien Certibiocide choisit la zone et le produit. La pièce est libérée puis aérée. Arroser toute une maison n’a pas d’intérêt.' },
        { t: 'Le piège collant, l’outil de mesure', x: 'C’est celui que nous partageons avec vous. Il compte et localise, mais n’élimine pas une colonie. Un numéro, une date, un trait sur le plan : voilà un relevé que l’on peut comparer.' },
        { t: 'Le mastic et la grille, les outils de la fin', x: 'Colmater, remplacer une grille, poser un bas de porte : ces finitions deviennent utiles une fois l’activité retombée. Nous vous disons lesquelles vous pouvez réaliser et lesquelles confier à un plombier ou à un maçon.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi ouvrir votre maison à notre société de désinsectisation, même quand on sait tout faire à Savigny-sur-Orge',
      items: [
        { t: 'Un regard extérieur', x: 'Vous passez chaque jour devant l’escalier de la cave. Nous le voyons pour la première fois, et cela change ce que l’on remarque.' },
        { t: 'Un accès aux produits encadrés', x: 'Le Certibiocide atteste d’une formation. Il permet d’utiliser un insecticide professionnel au bon endroit et à la bonne dose.' },
        { t: 'Un avis honnête sur vos essais', x: 'Votre gel était correct mais mal placé ? Nous le dirons, sans vous faire la leçon.' },
        { t: 'Un plan que vous conservez', x: 'Points d’appât, passages, pièges : le schéma reste dans le classeur de la maison, à côté des factures de chaudière.' },
        { t: 'Un partage des tâches équitable', x: 'Ce que vous pouvez réaliser vous-même n’apparaît pas comme une prestation indispensable sur notre devis.' },
        { t: 'Un contact après la visite', x: 'Une question sur un joint ou un insecte douteux ? Le même numéro répond, sept jours sur sept.' },
      ],
    },
    attente: {
      titre: 'Samedi matin, cafards à Savigny-sur-Orge : dix consignes pour un bricoleur bien inspiré',
      faire: [
        'Dessiner un **plan de la maison** avec les arrivées d’eau.',
        'Aspirer la **grille du réfrigérateur**, appareil débranché.',
        'Installer une **boîte fermée** pour les croquettes.',
        'Libérer la **trappe** et l’escalier du sous-sol.',
        'Garder l’**étiquette** de chaque produit déjà utilisé.',
      ],
      eviter: [
        'Couler du **mastic** sur un passage encore actif.',
        'Démonter seul une **plaque de cuisson** au gaz.',
        'Descendre dans un **vide sanitaire** sans prévenir personne.',
        'Entasser les meubles suspects dans la **chambre d’amis**.',
        'Traiter la maison et le jardin avec le **même aérosol**.',
      ],
      note: 'Votre appât n’a rien donné ? Avant d’en racheter, lisez [les raisons d’échec d’un gel anti-cafard](/blog/gel-anti-cafard-ne-marche-pas), puis comparez avec votre plan.',
    },
    tarifsIntro: 'Les petits formats existent aussi à Savigny-sur-Orge : **3 519** résidences principales ont une ou deux pièces et relèvent du prix de départ. Pour une maison, nous comptons les niveaux, les points d’eau et les dépendances plutôt que les mètres carrés seuls. Le devis est gratuit et distingue notre intervention des finitions que vous préférez réaliser.',
    garantie: {
      titre: 'Un an de garantie contre les cafards : ce qui reste couvert quand vous reprenez les travaux',
      paras: [
        'Changer un évier, percer une cloison, repeindre une buanderie : une maison bouge. La **garantie** couvre pendant douze mois les pièces que nous avons traitées. Si une blatte s’y montre, envoyez une photo avant de nettoyer. Nous revenons examiner la zone et reprenons le traitement lorsque la même colonie est en cause.',
        'Prévenez-nous d’un chantier important : nous vous dirons quels points d’appât retirer et quels passages surveiller. Un insecte introduit plus tard par un meuble ou un appareil constitue un nouvel apport, que nous étudierons avec vous. Le plan remis à la première visite permet de faire la différence en quelques minutes.',
      ],
    },
    pros: {
      titre: 'Commerces de la halle, restaurants, bureaux, Ehpad : un autocontrôle des cafards solide à Savigny-sur-Orge',
      intro: 'Un professionnel peut assurer une part de la surveillance, comme un propriétaire dans sa maison. L’important est d’écrire qui fait quoi, puis de s’y tenir, surtout lorsque l’on manipule des aliments.',
      items: [
        { t: 'Commerces de bouche', x: 'L’équipe vérifie chaque soir le sol, les siphons et les emballages. Nous contrôlons les moteurs et la réserve à la fréquence convenue. Le règlement (CE) 852/2004 sert de cadre à ce partage.' },
        { t: 'Restaurants', x: 'Un tableau près du vestiaire désigne la personne chargée des pièges. Notre rapport complète ses relevés ; le [plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) donne un modèle d’organisation.' },
        { t: 'Bureaux et locaux d’artisans', x: 'Un micro-ondes, un frigo, une réserve de café : le contrôle prend peu de temps. Le personnel nettoie, nous plaçons les appâts, le gérant garde le plan.' },
        { t: 'Ehpad et foyers', x: 'Aucun produit n’est laissé à la charge des équipes. Elles signalent, nous traitons, la direction valide les horaires et l’information donnée aux résidents.' },
      ],
    },
    prevention: {
      titre: 'L’entretien d’une maison sans cafards à Savigny-sur-Orge : cinq rendez-vous dans l’année',
      items: [
        { t: 'Au printemps, le tour extérieur', x: 'Grilles, seuils, descentes d’eau : notez ce qui s’est fendu pendant l’hiver. Réparez les petits défauts avant qu’ils ne deviennent des passages.' },
        { t: 'Avant les vacances, les siphons', x: 'Remplissez-les, videz la poubelle, fermez les paquets. Laissez un piège daté dans la cuisine : il racontera votre absence.' },
        { t: 'À la rentrée, le garage', x: 'Triez les cartons, contrôlez le second réfrigérateur, placez les réserves sur une étagère. Un sol visible se surveille en marchant.' },
        { t: 'Au premier froid, la chaufferie', x: 'L’air tiède d’une chaudière peut convenir à une blatte. Un coup de lampe derrière le ballon prend moins de temps que la purge d’un radiateur.' },
        { t: 'Après chaque achat, le sas', x: 'Meuble chiné, appareil offert, cageot du marché : tout attend une heure dehors ou dans l’entrée, le temps d’un examen attentif.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Savigny-sur-Orge (91600) : posez les outils, prenez le téléphone',
      paras: [
        'Il existe un moment où insister aggrave les choses : insectes dispersés par une bombe, captures dans trois pièces, bébé dans la chambre voisine. Traitez cela comme une **urgence**. Laissez les produits au garage, ouvrez une fenêtre et appelez le **07 68 07 72 19**, y compris un dimanche de travaux interrompus.',
        'Racontez-nous exactement ce qui a été fait, sans gêne : produit, date, pièce. L’**exterminateur** partira de ces informations pour remettre de l’ordre, protéger la cuisine et choisir un traitement compatible avec ce qui a déjà été appliqué. La première visite stabilise la situation, les relevés suivants disent si elle est réglée.',
      ],
    },
    mairieNote: 'Les services de Savigny-sur-Orge ne viennent pas traiter les cafards d’une maison privée. Vous êtes propriétaire : l’initiative vous appartient. Vous louez : écrivez au **bailleur**. Vous vivez en copropriété : prévenez le **syndic** pour les parties communes. En cas de logement loué très dégradé et de courriers sans suite, la mairie peut vous dire à quel service vous adresser.',
  },
}

export default fiche
