// Cafards aux Mureaux (78130) : page refondue le 23/12/2026, écrite pour la ville.
// Faits : geo.api.gouv.fr (78440), Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/les-mureaux.txt).
// Écartés par prudence : entreprises nommées, personnalités, bilan chiffré de la rénovation, date du RER E.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78440', 'Les Mureaux')
const INSEE = { label: 'Insee, dossier complet, Les Mureaux (78440) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78440' }
const WIKI_MUREAUX = wiki('Les Mureaux', 'Seine, ru d’Orgeval, zone inondable, quartiers, RD 43, aérodrome')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Aux Mureaux, l’eau est partout sur la carte : la Seine sur cinq kilomètres, un ru rendu au jour, un étang en limite de commune. Dans une maison aussi, c’est l’eau qui trahit le cafard, sous un évier qui goutte ou au fond d’un sous-sol qui ne sèche pas. Voici comment nous la suivons, de la berge jusqu’à votre cuisine.',
  societe: {
    titre: 'Société de désinsectisation aux Mureaux (78130) : suivre l’eau pour trouver le cafard',
    paras: [
      'Pour une blatte, un point d’eau compte autant qu’une miette. Nos techniciens commencent donc par une question banale : où y a-t-il de l’eau la nuit, quand tout est éteint ? Une condensation derrière le réfrigérateur, une soucoupe de plante, un siphon qui suinte. Dans une commune de **34 632 habitants** et de **12 371 logements** (Insee, 2023), la réponse change d’une rue à l’autre, mais la question reste bonne.',
      'Elle départage aussi les deux espèces dont il est question ici. La **blatte germanique** se contente de l’humidité d’une cuisine chauffée. La **blatte orientale** préfère la fraîcheur d’une cave ou d’une canalisation. Aux Mureaux, où une partie des quartiers riverains est classée en zone inondable d’après Wikipédia, une **société de désinsectisation** doit savoir lire un sous-sol autant qu’une cuisine équipée.',
      'Nous partons de **Saint-Maurice** et rejoignons la ville par l’A86 puis l’A13, tous les jours de la semaine ; le dimanche soir coûte le prix du lundi matin. Pour d’autres visiteurs, consultez nos pages [dératisation aux Mureaux](/deratisation/les-mureaux), [souris aux Mureaux](/souris/les-mureaux), [punaises de lit aux Mureaux](/punaises-de-lit/les-mureaux), [puces aux Mureaux](/puces/les-mureaux) et [fourmis aux Mureaux](/fourmis/les-mureaux).',
    ],
  },
  chiffres: [
    { valeur: '4 121', texte: 'maisons aux Mureaux en 2023, à côté de 8 077 appartements : un logement sur trois possède donc son propre rez-de-chaussée, et parfois son propre sous-sol à surveiller.', source: INSEE },
    { valeur: '51,4 %', texte: 'des résidences principales comptent quatre pièces ou plus : 3 273 de quatre pièces et 2 718 de cinq pièces ou davantage, sur 11 667. Plus de pièces, plus de points d’eau à vérifier.', source: INSEE },
    { valeur: '15 °C', texte: 'environ : en dessous, les jeunes blattes germaniques ne deviennent plus adultes. Un local froid les freine, une cuisine chauffée leur convient toute l’année.', source: RUTGERS_1322 },
    { valeur: '12 à 18 œufs', texte: 'par étui chez la blatte orientale, qui le laisse près d’une source de nourriture. Un sous-sol qui sert de garde-manger lui rend bien service.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'De la berge aux hauteurs : cinq haltes aux Mureaux sur la piste des cafards',
    intro: 'Le terrain monte doucement depuis le fleuve vers l’A13. Nous le parcourons dans ce sens, du point le plus bas au plus haut, en notant à chaque halte ce que l’eau y fait et ce que nous contrôlons chez l’habitant.',
    zones: [
      {
        nom: 'Première halte, le quai et les péniches amarrées',
        texte: 'Des platanes taillés, la voie verte, des coques à l’amarre : le bord de Seine a ses logements à lui. Une péniche habitée chauffe sa cuisine comme un appartement, avec une cale en plus. Nous y cherchons des blattes autour de la pompe, du réfrigérateur et des passages de tuyaux sous le plancher. Le gel y a sa place ; un produit liquide, bien moins, et jamais près de l’eau du fleuve.',
        photo: photoVille('les-mureaux', 'platanes-quai.jpg', 'Allée le long de la Seine sous des platanes taillés, avec des péniches amarrées, aux Mureaux', 'Les **bords de Seine** : à bord d’une péniche habitée, l’inspection inclut les passages de tuyaux sous le plancher.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_Robert_Arnaud_1_km_en_aval_du_pont_Rhin-et-Danube.jpg'),
      },
      {
        nom: 'Deuxième halte, le centre et l’église Saint-Pierre-Saint-Paul',
        texte: 'Le clocher ferme la perspective d’une rue de façades basses et de commerces. Dans ce type de rue, une réserve et un logement peuvent se toucher sans que personne n’y pense. Nous demandons ce qui se trouve derrière chaque mur de la cuisine, puis nous vérifions si l’évacuation de l’un passe chez l’autre. La cave, lorsqu’il y en a une, se visite en dernier, lampe basse, au ras du sol.',
        photo: photoVille('les-mureaux', 'eglise-clocher.jpg', 'Le clocher néogothique de l’église Saint-Pierre-Saint-Paul des Mureaux au bout d’une rue du centre', 'Le **centre des Mureaux** : avant de traiter une cuisine, on se demande ce qu’il y a de l’autre côté du mur.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_%C3%89glise01.jpg'),
      },
      {
        nom: 'Troisième halte, la gare et ses immeubles hauts',
        texte: 'Autour de la place où s’arrêtent les bus, des immeubles de huit à dix étages regardent les voies de la ligne J. Ici, l’eau descend par des colonnes communes, et la fuite d’un étage humidifie le plafond du suivant. Une auréole brune sous l’évier du dessus nous intéresse autant qu’un insecte : elle peut entretenir un refuge que votre ménage n’atteindra jamais.',
        photo: photoVille('les-mureaux', 'immeubles-gare.jpg', 'Immeubles blancs de huit à dix étages autour d’une place avec abris de bus, aux Mureaux', 'La **place de la gare** : dans un immeuble haut, une fuite discrète peut nourrir une colonie sur deux niveaux.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Place_de_la_gare01.jpg'),
      },
      {
        nom: 'Quatrième halte, le ru d’Orgeval et le quartier Molière',
        texte: 'Enterré lors de l’urbanisation des années 1950 et 1960, le ru a retrouvé la lumière dans le parc Molière. La Vigne Blanche, toute proche, a changé de visage avec la rénovation. Un ruisseau à ciel ouvert n’apporte pas de cafards chez vous : c’est le logement qui compte. Après une réhabilitation, nous regardons si les traversées de tuyaux ont bien été refermées, derrière la baignoire et sous l’évier.',
        photo: photoVille('les-mureaux', 'parc-moliere.jpg', 'Le ru d’Orgeval à ciel ouvert dans le parc Molière des Mureaux, bordé de salicaires et de plantes aquatiques', 'Le **ru d’Orgeval** au parc Molière : l’eau du parc est innocente, celle qui goutte sous l’évier l’est moins.', 'Mureaux', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Parc_Moli%C3%A8re.jpg'),
      },
      {
        nom: 'Dernière halte, Bècheville et les maisons à jardin',
        texte: 'Un château reconstruit au XIXe siècle, une vaste pelouse, de grands arbres : l’eau vient ici du ciel et du tuyau d’arrosage. Pour les maisons, nous inspectons le garage, la buanderie et le regard où aboutissent les gouttières. Une bête brune sous un pot de fleurs a toutes les chances d’être un insecte de jardin. Photographiez-la avant de traiter la terrasse, vous éviterez une dépense inutile.',
        photo: photoVille('les-mureaux', 'parc-becheville.jpg', 'La vaste pelouse du parc de Bècheville bordée de grands arbres, vue derrière une grille en fonte', 'Le **parc de Bècheville** : côté jardin, on identifie d’abord l’insecte, car tous les bruns ne sont pas des blattes.', 'PHILDIC', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Becheville_-_3_%28Les_Mureaux%29.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Côté cuisine ou côté cave : les cafards que l’on croise aux Mureaux',
    intro: 'Deux espèces, deux rapports à l’eau et à la chaleur. Regardez les photos, puis pensez à la pièce : si la réponse des deux concorde, l’identification est presque faite.',
    items: [
      {
        nom: 'Celle qui boit à l’évier : la blatte germanique',
        texte: 'Un insecte plat et blond de **13 à 16 mm**, rayé de **deux bandes sombres** sur le bouclier qui couvre l’avant du corps. Elle vit en groupe à quelques pas d’un point d’eau, dans le moteur d’un lave-vaisselle ou derrière un chauffe-eau. Dans un appartement, c’est à elle que l’on pense d’abord quand plusieurs individus s’enfuient ensemble.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : jamais loin d’un tuyau, jamais loin d’une source de chaleur.' },
      },
      {
        nom: 'Celle qui monte des canalisations : la blatte orientale',
        texte: 'Massive, très foncée, vernie, de **18 à 29 mm**, elle marche sans se presser et n’a pas l’usage du vol. Égouts, caves et conduites sont ses lieux habituels. La trouver dans une baignoire ne veut pas dire qu’elle y vit : elle a pu y tomber et ne plus réussir à remonter la paroi lisse ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : si elle est dans la baignoire, regardez l’état du siphon et de la bonde.' },
      },
      {
        nom: 'Le bagage de la femelle : l’oothèque',
        texte: 'Chez la germanique, cet étui de **6 mm** contient de 18 à 50 œufs, et la mère le transporte jusqu’à la veille de l’éclosion, une trentaine de jours durant. L’orientale, elle, le dépose et s’en va. Un étui abandonné dans une cave et un étui collé derrière un tiroir n’annoncent donc pas la même espèce.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** encore attachée à la femelle : un signe propre à la blatte germanique.' },
      },
      {
        nom: 'Les petits, dans les gouttes du matin',
        texte: 'Longs de **3 mm** à la naissance, foncés et dépourvus d’ailes, ils viennent boire sur l’égouttoir ou autour de la bonde. On les confond avec des miettes jusqu’à ce qu’ils bougent. Un essuyage le soir et un piège posé à cet endroit suffisent à savoir s’il s’agit d’un cas isolé ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes** : le bord d’un évier mouillé est un bon endroit pour les surprendre.' },
      },
    ],
  },
  local: {
    titre: 'Fleuve, sous-sols, grandes familles : le portrait des Mureaux vu par un chasseur de cafards',
    paras: [
      'Commençons par ce que la Seine fait vraiment. Elle n’amène pas de blattes sur ses rives, mais une crue ou une nappe haute peut laisser un sous-sol humide pendant des semaines. Des cartons mouillés, un mur qui ne sèche plus, un siphon de sol débordé : la **blatte orientale** apprécie ce décor. Dans un quartier riverain, un contrôle utile a lieu une fois l’eau retirée et la cave débarrassée, pas au milieu de la boue.',
      'Vient ensuite la taille des ménages. L’Insee dénombre **33 862 personnes** dans **11 667 résidences principales**, et 4 508 ménages sont des couples avec enfants. Les cuisines servent pour de vrai, avec des repas à des heures différentes et un évier rarement sec. Nous ne demandons pas l’impossible. Un seul relais suffit : la dernière personne couchée vide l’égouttoir et passe l’éponge autour de la bonde.',
      'Les années 1971 à 1990 ont livré **4 369 résidences principales**, soit 37,7 % du parc daté, et la période 1946 à 1970 en avait déjà apporté 3 374. Ces logements approchent ou dépassent le demi-siècle pour les plus anciens. Leur plomberie a pu être reprise plusieurs fois, et chaque reprise est une occasion de laisser un trou. Nous cherchons surtout le raccord récent sur le tuyau ancien : c’est là que le mur a été ouvert.',
      'Enfin, on s’attache à son logement : **5 939 ménages** occupent le leur depuis dix ans ou plus, soit un sur deux (Insee, 50,9 %). Une si longue présence laisse derrière les meubles de cuisine des miettes et une poussière grasse que personne n’a jamais vues. Ce n’est pas un défaut de propreté, c’est un meuble fixé au mur. Déposer une simple plinthe pour nettoyer ce couloir change parfois plus de choses qu’une deuxième couche de produit.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards aux Mureaux (78130) : de la première goutte au dernier contrôle',
    etapes: [
      { t: 'Vous repérez l’eau', x: 'Avant de nous écrire, regardez sous l’évier, derrière le réfrigérateur et autour des toilettes : y a-t-il une trace humide ? Joignez-la à la photo de l’insecte. Notre devis est gratuit, avec un départ à **120 € TTC pour les T1 et les T2**, et un chiffrage particulier pour les maisons et les locaux ([prix d’un traitement cafards](/tarifs/cafards)).' },
      { t: 'Nous cherchons la source', x: 'Lampe, miroir, pièges : le technicien descend du plan de travail vers le sol, puis du sol vers la cave s’il y en a une. Il distingue la fuite à réparer, qui relève du plombier, et le refuge à traiter, qui relève de nous. Vous repartez avec les deux informations.' },
      { t: 'Nous asséchons la colonie', x: 'Le **gel appât** est placé entre le refuge et le point d’eau, sur le trajet que les blattes font chaque nuit. Contre un foyer étendu ou une cave habitée, un technicien **Certibiocide** pulvérise un **insecticide professionnel** dans les fissures. La **vapeur sèche** complète le traitement sur les joints et les charnières.' },
      { t: 'Nous coupons le retour', x: 'Une bonde retrouve son bouchon, un tuyau sa rosace, un regard son couvercle. Si votre devis comporte un contrôle, nous relevons les pièges à cette occasion. Vous gardez l’attestation, et les pièces traitées sont couvertes par la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards aux Mureaux (78130) : cinq exemples types, à terre et à bord',
    cas: [
      { t: 'Exemple : la cale tiède d’une péniche habitée', x: 'Imaginons des blattes blondes dans la cuisine du bord et rien dans les cabines. La pompe et le chauffe-eau partagent un même réduit sous le plancher : chaud, sombre, un peu humide. Du gel en gouttes suffit, posé sur les parois sèches. Aucun produit liquide n’est employé au-dessus du fleuve.' },
      { t: 'Exemple : le sous-sol après la montée des eaux', x: 'L’eau est partie, l’odeur est restée, et des insectes noirs longent le mur. On commence par évacuer cartons et tapis trempés, puis on ventile. Le traitement au pied des murs vient ensuite, quand les surfaces sont sèches, car un produit posé sur un mur ruisselant ne tient pas.' },
      { t: 'Exemple : la grande cuisine d’un cinq-pièces', x: 'Six personnes, trois services par soir, deux réfrigérateurs. Les blattes occupent seulement le plus ancien des deux appareils. Nous le traitons sans le déménager, puis nous décalons les pièges d’un mètre chaque semaine pour vérifier que rien n’a gagné le second.' },
      { t: 'Exemple : l’auréole au plafond de la salle de bains', x: 'Une fuite lente chez le voisin du dessus, un coffre humide, des nymphes au réveil. Tant que le tuyau goutte, l’appât a un concurrent. Le bailleur est averti des deux problèmes dans le même courrier : le plombier d’abord, le traitement aussitôt après, et un contrôle du coffre.' },
      { t: 'Exemple : la réserve d’un commerce du centre', x: 'Un bac à condensats déborde sous une vitrine réfrigérée, et des blattes s’abreuvent dessous. La vitrine est avancée après la fermeture, le bac vidé, le gel posé contre le moteur. Le commerçant reçoit un relevé daté et une habitude à prendre : vider ce bac chaque soir.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards aux Mureaux : bailleur, syndic ou propriétaire, trouver le bon interlocuteur',
    paras: [
      'Partons des logements réels. Sur **11 667 résidences principales**, **6 724** sont louées et **4 745** habitées par leur propriétaire (Insee, 2023). Si vous êtes locataire, votre appui est l’article 6 de la loi du 6 juillet 1989 : le logement que l’on vous confie doit être **exempt de toute infestation d’espèces nuisibles et parasites**. Prévenez le bailleur par écrit, avec la date de la première blatte, une photo de l’insecte et, s’il y en a une, une photo de la fuite.',
      'Il arrive que le bailleur et le locataire ne s’accordent pas sur l’origine du problème. Avant que le ton ne monte, demandez conseil à l’**ADIL**, dont les juristes répondent gratuitement, ou saisissez un **conciliateur de justice** : il cherche un accord avec vous, sans rendre de jugement. Dans l’intervalle, le loyer se paie normalement et l’on garde une copie de tout.',
      'Pour une maison, le propriétaire occupant règle lui-même la dépense, cave et regard privé compris. En copropriété, la gaine, le couloir des caves et le local à poubelles se traitent sur commande du **syndic**. La désinsectisation de ces parties communes compte parmi les charges que le propriétaire bailleur peut récupérer (service-public.fr). Notre attestation précise si le foyer était privé ou commun, un détail qui raccourcit les discussions ([qui paie en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les cafards aux Mureaux ?', a: 'Il démarre à **120 € TTC** pour un T1 ou un T2. Deux photos et la surface nous suffisent pour chiffrer : au-delà de deux pièces, pour une maison, une péniche ou un commerce, nous préparons un devis gratuit et vous décidez ensuite.' },
    { q: 'J’habite près de la Seine : ai-je plus de risques d’avoir des cafards ?', a: 'Pas du fait du fleuve lui-même. C’est l’état de votre sous-sol qui compte. S’il reste humide, s’il communique avec un regard abîmé ou s’il sert de réserve alimentaire, la blatte orientale peut s’y plaire. Une cave sèche à cent mètres de l’eau est un mauvais abri pour elle.' },
    { q: 'Ma cave a pris l’eau : quand faire venir quelqu’un pour les blattes ?', a: 'Une fois l’eau évacuée, les cartons sortis et le sol à peu près sec. Traiter trop tôt gâche le produit. En attendant, posez des pièges collants en hauteur sur une planche, et notez ce qu’ils attrapent. Si des insectes montent déjà vers la cuisine, appelez sans patienter.' },
    { q: 'Intervenez-vous sur une péniche habitée amarrée aux Mureaux ?', a: 'Oui, les péniches qui servent de logement font partie de nos interventions. Indiquez le mode d’accès, la longueur de la partie habitée et l’emplacement de la cuisine. Nous privilégions le gel et la vapeur sèche. Les bateaux de plaisance, eux, ne relèvent pas de notre service.' },
    { q: 'Depuis que le ru d’Orgeval coule à l’air libre, y a-t-il plus d’insectes chez nous ?', a: 'Peut-être des insectes de milieu humide près des fenêtres, mais pas des blattes de cuisine. Celles-ci se reproduisent à l’intérieur, au chaud. Si vous trouvez un petit insecte blond à deux rayures, le parc n’y est pour rien ; cherchez du côté du réfrigérateur.' },
    { q: 'Mon logement de la Vigne Blanche a été réhabilité : comment des cafards ont-ils pu entrer ?', a: 'Par les mêmes chemins que partout : un appareil d’occasion, un carton, un logement voisin, un passage de tuyau resté ouvert. Des murs refaits n’empêchent pas une arrivée. L’avantage est qu’un foyer récent, dans un logement rénové, se localise plus vite.' },
    { q: 'Aux Musiciens, une odeur de cave remonte dans ma salle de bains : est-ce lié aux cafards ?', a: 'Pas forcément, mais les deux ont parfois la même cause, un siphon vide. Faites couler l’eau une minute dans chaque bonde, puis attendez deux jours. Si l’odeur persiste, parlez-en au gestionnaire. Si de gros insectes sombres apparaissent, envoyez-nous la photo ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
    { q: 'Traitez-vous une maison avec sous-sol total aux Mureaux ?', a: 'Oui. Nous partons du bas : chaudière, buanderie, évacuation au sol, porte de garage. Nous remontons ensuite vers la cuisine par le même chemin que les tuyaux. Le devis sépare les deux niveaux, pour que vous ne payiez pas un étage où rien n’a été trouvé.' },
    { q: 'Un robinet qui goutte peut-il vraiment entretenir une colonie ?', a: 'Oui. Quelques gouttes par nuit suffisent à abreuver des insectes de cette taille. Réparer la fuite ne les fera pas disparaître du jour au lendemain, mais cela rend le gel plus attirant et le refuge moins confortable. C’est le premier geste gratuit que nous conseillons.' },
    { q: 'Pourquoi vois-je des cafards dans ma baignoire le matin ?', a: 'Parce qu’ils viennent y boire et glissent sur l’émail. Une petite blatte claire peut habiter le tablier de la baignoire. Une grosse noire peut être remontée par l’évacuation. Bouchez la bonde le soir pendant trois nuits : si vous en trouvez encore, elles arrivent d’un autre côté.' },
    { q: 'Verser de l’eau bouillante dans l’évier tue-t-il les cafards ?', a: 'Seulement ceux qui se trouvent là à cet instant, c’est-à-dire très peu. Le refuge est à côté du tuyau, pas dedans. L’eau bouillante peut en plus abîmer certains joints. Un bouchon la nuit et un appât sous le meuble sont bien plus utiles.' },
    { q: 'Fermer un logement un mois suffit-il à éliminer les cafards ?', a: 'Non, ne comptez pas sur la soif pour en venir à bout : un logement inoccupé garde de l’eau dans les toilettes, un siphon ou une condensation. Une absence ne remplace donc pas un traitement. À votre retour, vous risqueriez de retrouver la génération suivante.' },
    { q: 'Le gel appât craint-il l’humidité ?', a: 'Oui, il se dégrade s’il est mouillé ou essuyé. Le technicien le place donc à côté des points d’eau, jamais dessous. Si vous devez laver un meuble, contournez les petits points et dites-nous si l’un d’eux a disparu, nous le remettrons au contrôle prévu.' },
    { q: 'Peut-on traiter chez une assistante maternelle ?', a: 'Oui, avec une organisation particulière. Le passage se cale en dehors de l’accueil, le gel est posé en hauteur ou dans des fentes inaccessibles, et la vapeur sèche remplace la pulvérisation quand c’est possible. Nous vous indiquons par écrit quand la pièce peut resservir.' },
    { q: 'Les remèdes maison, bicarbonate ou acide borique, sont-ils utiles ?', a: 'Rarement seuls. Le bicarbonate a peu d’effet démontré, et l’acide borique est un produit chimique à tenir loin des enfants et des aliments. Une poudre mouillée perd en plus son intérêt. Nous avons détaillé ces recettes dans [cafards et remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
    { q: 'Avez-vous une solution d’urgence un dimanche soir aux Mureaux ?', a: 'Oui, notre téléphone répond aussi le dimanche soir, au **07 68 07 72 19**. Selon les tournées, nous proposons un passage rapide ou, à défaut, la première heure du lendemain. Pour une **urgence** touchant un bébé ou un commerce, dites-le dès le début de l’appel.' },
    { q: 'Au bout de combien de jours saurai-je si le traitement a marché ?', a: 'Une première tendance apparaît après **une semaine ou plus**. Le vrai verdict arrive vers un mois, quand les œufs portés le jour du traitement ont éclos. Comptez les captures plutôt que les apparitions : un piège vide trois semaines de suite est un bon résultat.' },
    { q: 'Un cafard mort au milieu de la pièce : faut-il s’en réjouir ?', a: 'Oui, si le traitement date de quelques jours : le gel fait son œuvre. Ramassez-le avec un papier et jetez-le dans un sac fermé. S’il s’agit d’une femelle avec son étui, jetez l’ensemble. Sans traitement en cours, un mort peut signaler que d’autres vivent tout près : posez un piège.' },
    { q: 'Quelles sont vos autres villes proches des Mureaux pour les cafards ?', a: 'Aucune commune limitrophe n’a encore sa page, mais nous nous déplaçons à Verneuil-sur-Seine, à Flins-sur-Seine ou à Meulan-en-Yvelines. Plus loin dans la vallée, voyez [Mantes-la-Jolie](/cafards/mantes-la-jolie) à l’ouest et [Poissy](/cafards/poissy) à l’est, ou la page [cafards dans les Yvelines](/cafards/yvelines).' },
    { q: 'Que dois-je vous envoyer pour recevoir un devis ?', a: 'Trois images sur WhatsApp au **07 68 07 72 19** : l’insecte, l’endroit où il se trouvait, et le dessous de votre évier. Ajoutez le nombre de pièces et l’étage, ou la présence d’un sous-sol. Nous répondons par un devis écrit, que vous êtes libre de refuser.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_MUREAUX,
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
      titre: 'Cafards aux Mureaux (78130) : sept repères à garder sous la main',
      points: [
        '**Cherchez l’eau** : une fuite, une condensation, un siphon vide, puis regardez à trente centimètres autour.',
        '**Prix de départ** : 120 € TTC pour un T1 ou un T2, sur devis pour les grandes surfaces ([voir les tarifs](/tarifs/cafards)).',
        '**Cuisine** : gel appât et vapeur sèche, le logement reste habitable.',
        '**Sous-sol** : on sèche, on vide, puis on applique le traitement.',
        '**Péniche habitée** : gel de préférence, rien de liquide au-dessus de l’eau.',
        '**Location** : signalement écrit au bailleur, avec la photo de la fuite s’il y en a une.',
        '**En cas de retour** : garantie d’un an sur les pièces traitées, sur simple message.',
      ],
    },
    barometre: 'Nos chiffres viennent de trois familles de sources : l’Insee pour les logements des Mureaux, Wikipédia pour la géographie de la commune, des universités pour l’insecte. Personne ne tient de comptage public des blattes par ville. Si l’on vous en présente un, demandez d’où il sort.',
    interventionNote: 'Des photos de chantier sont visibles plus bas : elles proviennent de nos propres interventions en Île-de-France, et non d’une banque d’images. Vous pouvez aussi lire notre dossier général sur [les blattes et leur traitement](/services/cafards-blattes) avant de nous écrire.',
    methodes: {
      titre: 'Sec, humide ou inondé : adapter le traitement anti-cafards aux Mureaux',
      intro: 'Le meilleur produit échoue sur un mauvais support. Nous choisissons donc d’après l’état de la pièce, de la plus sèche à la plus humide.',
      items: [
        { t: 'Sur un support sec : le gel appât', x: 'Placards, charnières, socles d’appareils : la goutte y reste attirante plusieurs semaines. L’université de Californie juge ces appâts plus efficaces que les pulvérisations. C’est notre premier choix dans une cuisine occupée.' },
        { t: 'Sur un joint encrassé : la vapeur sèche', x: 'Sa chaleur décolle la graisse et tue ce qu’elle touche, œufs compris. Malgré son nom, elle dépose un peu d’humidité : nous l’utilisons donc avant le gel, le temps que la surface sèche.' },
        { t: 'Au pied d’un mur de cave : la pulvérisation ciblée', x: 'Sur une maçonnerie sèche ou à peine fraîche, un insecticide professionnel forme une bande étroite que la blatte orientale doit franchir. Application par un technicien **Certibiocide**, pièce fermée puis aérée.' },
        { t: 'Autour des tuyaux : le rebouchage', x: 'Mortier, mastic ou collerette, selon que le tuyau bouge ou non. En zone humide, on choisit un matériau qui ne craint pas l’eau, sinon le passage se rouvre dès le premier hiver.' },
        { t: 'Dans l’eau : rien', x: 'On ne traite ni une cave inondée, ni un regard en charge, ni la coque d’un bateau côté fleuve. On attend, on pompe, on ventile. Tout produit déversé à ce moment-là serait perdu et polluerait.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi demander notre aide contre les cafards aux Mureaux ?',
      items: [
        { t: 'Nous parlons aussi plomberie', x: 'Nous ne réparons pas les fuites, mais nous vous montrons celles qui abreuvent les insectes.' },
        { t: 'Nous connaissons les logements à bord', x: 'Une péniche habitée ne se traite pas comme un studio : accès, aération et eau du fleuve entrent dans la préparation.' },
        { t: 'Nous comptons les pièces utiles', x: 'Dans un cinq-pièces, trois pièces peuvent n’avoir aucune trace. Elles n’apparaissent pas sur le devis.' },
        { t: 'Nous avons les certificats requis', x: 'Les insecticides de la gamme professionnelle sont maniés par des titulaires du **Certibiocide**, comme la réglementation l’exige.' },
        { t: 'Nous écrivons ce que nous voyons', x: 'Fuite, trou, regard cassé, espèce : le compte rendu sert au bailleur, au plombier et au syndic.' },
        { t: 'Nous gardons un tarif unique', x: 'Il n’existe pas de supplément pour un samedi, un soir ou un dimanche.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée aux Mureaux : assécher la cuisine, laisser les indices',
      faire: [
        'Vider l’**égouttoir** et essuyer l’évier au moment du coucher.',
        'Mettre un **bouchon** sur les bondes pendant la nuit.',
        'Vider la **soucoupe des plantes** posées près de la cuisine.',
        'Photographier toute **trace d’eau** au plafond ou sous un meuble.',
        'Dégager l’escalier de la **cave** et vérifier que l’ampoule fonctionne.',
      ],
      eviter: [
        'Rincer la **cave à grande eau** : l’humidité ajoutée prolonge le problème.',
        'Déplacer le vieux **réfrigérateur** d’une pièce à l’autre.',
        'Vider un **aérosol** sous l’évier la veille du rendez-vous.',
        'Boucher un **siphon** avec du mastic au lieu de le remettre en eau.',
        'Jeter les **insectes morts** sans en garder un pour l’identification.',
      ],
      note: 'Vous hésitez encore sur l’espèce ? Comparez avec [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) avant d’acheter quoi que ce soit.',
    },
    tarifsIntro: 'Une cuisine sèche au quatrième étage et un sous-sol qui a pris l’eau ne demandent pas la même visite. Le devis tient compte du nombre de pièces réellement touchées, de l’accès et de l’état des surfaces. Il est gratuit, et la date ne se fixe qu’après votre réponse.',
    garantie: {
      titre: 'Cafards de retour aux Mureaux dans l’année : ce que nous vérifions en premier',
      paras: [
        'L’eau, encore elle. Une fuite réapparue, un siphon asséché pendant les vacances, une cave de nouveau humide : trois causes ordinaires d’un retour. Vous nous écrivez avec une photo, nous vous demandons ce qui a changé depuis la visite, et nous passons contrôler les pièces déjà traitées.',
        'La garantie dure **un an** à compter du traitement. Elle comprend la reprise du gel ou du produit si le foyer est toujours là. Elle ne remplace pas la réparation d’un tuyau, qu’il faut faire de votre côté, sans quoi le même coin redeviendra accueillant.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtel, bureaux et foyers des Mureaux : surveiller les cafards là où l’eau stagne',
      intro: 'La ville compte **un hôtel de 41 chambres** (Insee), des commerces dans le centre et des zones d’activité proches de l’A13. Le règlement (CE) 852/2004 réclame aux exploitants alimentaires des procédures contre les nuisibles. Quatre endroits humides méritent d’y figurer.',
      items: [
        { t: 'Cuisines professionnelles', x: 'Siphon de sol, bac à graisse, dessous de plonge : contrôle avant le service, gel près des moteurs, fiche datée ([le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtellerie', x: 'Locaux de ménage, machines à glaçons, salles d’eau : une chambre témoin par étage permet de suivre l’ensemble sans tout immobiliser.' },
        { t: 'Bureaux et ateliers', x: 'Fontaine à eau, vestiaire, coin café : les points de rencontre des salariés sont aussi ceux des insectes.' },
        { t: 'Foyers et Ehpad', x: 'Offices, laveries et salles de bains communes, avec un passage préparé avec l’encadrement et des appâts hors de portée des résidents.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement sec et sans cafards aux Mureaux : cinq petites routines',
      items: [
        { t: 'Le test du papier', x: 'Une feuille d’essuie-tout posée une nuit sous le siphon : si elle est tachée le matin, il y a une fuite.' },
        { t: 'La grille du réfrigérateur', x: 'Deux fois par an, aspirez l’arrière et videz le bac d’évaporation. Peu de gens savent qu’il existe.' },
        { t: 'La cave surélevée', x: 'Rangez sur des étagères en métal, à vingt centimètres du sol et du mur : l’air passe et les traces se voient.' },
        { t: 'Le retour de vacances', x: 'Avant de défaire les valises, faites couler l’eau partout, même dans les toilettes du sous-sol.' },
        { t: 'L’œil sur le compteur', x: 'Un compteur qui tourne robinets fermés signale une fuite cachée. L’insecte et la facture ont alors la même origine.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards aux Mureaux (78130) : le bon réflexe dans l’heure',
      paras: [
        'Elles grouillent sous l’évier, elles sont dans la chambre du petit, ou votre cuisine professionnelle ouvre demain. Dans ces cas d’**urgence**, faites deux choses : fermez l’arrivée d’eau qui fuit s’il y en a une, puis mettez vaisselle propre et aliments sous couvercle. Ne lavez pas les placards à grande eau.',
        'Joignez-nous au **07 68 07 72 19**, y compris en soirée et le week-end. Un **exterminateur** prépare le matériel d’après vos réponses : gel et vapeur pour un appartement, pulvérisateur en plus pour un sous-sol sec. Le traitement débute par la zone la plus active, le reste est planifié ensuite.',
      ],
    },
    mairieNote: 'La commune des Mureaux ne traite pas les cafards à l’intérieur des logements. Chez vous, c’est le propriétaire ou le **bailleur** ; dans la cage d’escalier, le **syndic**. Pour une cave inondée par un réseau public ou un immeuble dégradé, les services de la ville peuvent vous dire à qui vous adresser.',
  },
}

export default fiche
