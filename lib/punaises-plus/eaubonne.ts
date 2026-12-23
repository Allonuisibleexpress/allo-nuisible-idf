import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95203',
  signes: {
    titre: 'Punaises de lit : le guide visuel pour les logements d’Eaubonne',
    intro: 'Mettez des chaussettes blanches et asseyez-vous par terre : à cette hauteur, on découvre une chambre que l’on ne connaît pas. Voici ce qu’il faut reconnaître, photo après photo.',
    items: [
      'Rousse et plate avant son repas, elle devient plus sombre et bombée ensuite. Dans un immeuble de la fin des années 1950, glissez une lampe entre la **plinthe en bois** et le parquet, du côté de l’oreiller.',
      'Une larve juste éclose mesure 1,5 mm. Sur un **lit à barreaux** qui a servi à plusieurs enfants, observez les rails de réglage du sommier : elle s’y tient à l’abri des lessives.',
      'La ponte ressemble à une poussière blanche qui refuse de partir. Passez l’ongle : la poussière roule, l’œuf reste collé.',
      'Ces pointes d’encre s’alignent le long d’un trajet, du lit vers une fissure. Dans une demeure aux murs moulurés, levez les yeux jusqu’à la **cimaise**, si elle passe derrière le lit.',
      'Le corps ne ment pas, mais il parle avec retard : la marque peut surgir quelques jours après la piqûre. Notez aussi où vous avez dormi la semaine passée.',
      'Un regroupement pareil n’a rien d’une visite de passage. Si vous le découvrez en vidant la maison d’un parent, arrêtez les cartons de cette pièce jusqu’à notre avis.',
    ],
  },
  chiffres: {
    titre: 'Le logement à Eaubonne en dix chiffres, vu sous l’angle des punaises de lit',
    intro: 'Des propriétaires fidèles à leur rue, des immeubles d’après-guerre, des appartements qui remplacent peu à peu des pavillons : le parc eaubonnais mélange les âges. Voici ce que nous en retenons avant de monter un escalier.',
    lignes: [
      { i: 'Achevés entre 1946 et 1970', v: '3 975, soit 37,6 %', x: 'Le premier groupe de la ville. Gaines verticales, vide-ordures, planchers sonores : ces immeubles relient les appartements par leurs réseaux.' },
      { i: 'Appartements', v: '7 252, contre 5 868 en 2012', x: 'Le gain est net en onze ans. Un contrôle de voisinage concerne donc plus de foyers qu’autrefois.' },
      { i: 'Maisons', v: '4 420, soit 37,7 %', x: 'Un nombre à peu près stable depuis 2012. Leur point sensible n’est pas le mur du voisin, c’est le grenier et ce que l’on y garde.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,1 ans', x: 'Le temps d’accumuler trois lits d’enfants, deux canapés et une malle dont on a perdu la clé.' },
      { i: 'Locataires du parc privé et social', v: '3 612 ménages, soit 33,2 %', x: 'Un ménage sur trois. Leur occupation dure 8,5 ans en moyenne, deux fois moins que celle des propriétaires.' },
      { i: 'Trois-pièces', v: '3 255, soit 30,0 %', x: 'Le format le plus courant. Deux chambres côte à côte partagent une cloison : on inspecte toujours les deux faces.' },
      { i: 'Enfants de moins de 15 ans', v: '5 177, soit 19,8 % des habitants', x: 'Berceaux, lits évolutifs, lits superposés : du mobilier qui passe d’une famille à l’autre plus que tout autre.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 495, soit 5,7 %', x: 'À cet âge, on signale moins ses démangeaisons. La visite d’un proche vaut une inspection si l’on pense à regarder le lit.' },
      { i: 'Logements vacants', v: '678, contre 432 en 2012', x: 'Successions, ventes, travaux : une maison peut rester close des mois sans que ses insectes disparaissent.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 48 chambres', x: 'Un seul, classé trois étoiles. Le visiteur eaubonnais dort surtout chez l’habitant, sur un couchage rarement examiné.' },
    ],
    note: 'Repères issus de l’Insee (recensement de 2023, tourisme au 1er janvier 2026). Ils renseignent sur les murs, les surfaces et les occupants. Le nombre de logements touchés par l’insecte n’y figure pas ; les études nationales sont résumées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Eaubonne : adapter le traitement des punaises de lit au toit que l’on a sur la tête',
    intro: 'Six habitations types, relevées dans les cinq quartiers de la ville. Le tableau dit par où nous commençons et ce que vous pouvez laisser tranquille.',
    lignes: [
      { l: 'Trois-pièces au Mont-d’Eaubonne', risque: 'Cloison entre les deux chambres, plinthes creuses, gaine de l’entrée', methode: 'Protocole **mixte**, les deux chambres le même jour', preparer: 'Prévenir le syndic ; laisser la cuisine en l’état' },
      { l: 'Pavillon d’un ancien parc loti', risque: 'Escalier de bois, grenier aménagé, lits d’enfants stockés', methode: '**Vapeur sèche** sur le bois, froid sur la literie', preparer: 'Rassembler au même endroit les lits démontés' },
      { l: 'Demeure divisée en appartements', risque: 'Portes condamnées, parquets communs, plafonds hauts', methode: 'Vapeur lente, inspection des pièces adossées', preparer: 'Indiquer les anciennes portes entre logements' },
      { l: 'Appartement récent près de la gare', risque: 'Lit coffre, banquette d’entrée, placards sur mesure', methode: '**Cryogénie** si la présence est récente', preparer: 'Vider le coffre du lit dans des sacs, sans les changer de pièce' },
      { l: 'Maison à vendre ou en succession', risque: 'Literie laissée sur place, armoires pleines, tapis', methode: 'Inspection d’abord, traitement des seules pièces atteintes', preparer: 'Suspendre le partage des meubles des chambres' },
      { l: 'Chambre d’un nouveau-né', risque: 'Berceau prêté, fauteuil d’allaitement, coussin', methode: 'Neige carbonique, sans insecticide dans la pièce', preparer: 'Laver le linge du bébé à 60 °C, l’enfermer propre' },
    ],
    fin: 'Vous pouvez nous envoyer une vidéo de trente secondes en faisant le tour de la chambre : elle vaut un long discours et permet d’établir un devis gratuit. Les facteurs de prix sont listés dans les [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Eaubonne : héritages, naissances, voisinages, un guide pour les étapes de la vie',
    intro: 'Une chambre change de fonction cinq ou six fois dans une vie. Bureau, nurserie, débarras, chambre d’étudiant, refuge d’un proche. Chaque changement déplace des meubles, et c’est là que tout se décide.',
    blocs: [
      { t: 'Vider la maison des parents : les meubles d’abord, les souvenirs ensuite', paras: [
        'Imaginons trois enfants, un samedi, une maison pleine. L’un prend l’armoire, l’autre le lit de noyer, la troisième les couvertures. À midi, le contenu d’une seule chambre est réparti entre trois adresses. Si cette chambre abritait des punaises, la famille vient d’en fonder trois colonies, avec les meilleures intentions du monde.',
        'Fixez une règle avant de charger la première voiture : rien ne quitte les chambres sans avoir été regardé. Les livres du salon, la vaisselle, les photos peuvent partir. Pour la literie et les meubles qui touchaient un lit, prenez une lampe, ouvrez, retournez, photographiez. Un matelas de quinze ans n’a aucune raison de voyager : **laissez-le sur place** jusqu’à l’enlèvement, sous une bâche.',
        'La maison est restée fermée depuis l’hiver ? Ne vous fiez pas au silence. Un adulte peut survivre plusieurs mois sans se nourrir, puis se réveiller au premier week-end de tri, quand quelqu’un dort là pour gagner du temps. Si vous trouvez des points noirs, faites confirmer leur nature avant le partage. Une inspection retarde le chantier d’une semaine. Un lit contaminé dans l’appartement de votre sœur le retarde de plusieurs mois, et abîme davantage que le parquet.',
      ] },
      { t: 'Le berceau qui a bercé toute la famille', paras: [
        'Il a servi à deux cousins, à une voisine, à la fille d’un collègue. Il arrive chez vous dans un sac de supermarché, avec ses vis dans une enveloppe. Rien n’est plus touchant, et peu d’objets ont eu une carrière aussi mobile. À Eaubonne, un habitant sur cinq ou presque a moins de quinze ans : les lits d’enfants y tournent sans relâche.',
        'Remontez-le dans l’entrée ou au garage, pas dans la future chambre. Avant chaque vis, un regard dans le perçage. Essuyez les barreaux avec un chiffon humide et clair, observez la couleur du chiffon. Le fond perforé, les rails de réglage et l’envers des roulettes demandent le plus d’attention. Offrez un **matelas neuf** au bébé, même si l’ancien paraît propre : on n’inspecte pas l’intérieur d’une mousse.',
        'Le tour de lit et le fauteuil d’allaitement suivent le même chemin. Lavez à 60 °C ce qui passe en machine, et gardez les peluches reçues dans un sac jusqu’à leur tour. Si vous découvrez un insecte après la naissance, ne vaporisez rien dans la pièce. Le froid suffit pour ce type de couchage. Nos recommandations pour les nourrissons sont rassemblées dans l’article [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
      ] },
      { t: 'Immeubles de la fin des années 1950 : écouter le bâtiment', paras: [
        'Vers les Bussys et le Mont-d’Eaubonne, les derniers terrains libres ont reçu des ensembles à l’architecture très reconnaissable. Dans ces logements, on entend le voisin tousser. C’est un indice précieux : là où le son passe, il y a un vide, et un insecte plat de quelques millimètres sait s’en servir.',
        'Faites l’exercice un soir. Repérez les murs qui laissent filtrer une conversation, puis cherchez pourquoi. Une ancienne trappe de vide-ordures, un tuyau de chauffage, une prise posée dos à dos avec celle de l’appartement voisin. Notez-les sur un plan. Vous venez de faire, sans le savoir, le travail préparatoire d’un technicien. **Ne calfeutrez pas tout de suite** : un joint posé trop tôt cache une piste.',
        'Une fois les deux passages réalisés, ces mêmes points peuvent être refermés. Rosace autour du tube, joint souple sous la plinthe, plaque de prise bien vissée : du petit bricolage, à faire en une matinée. Il rend service contre les courants d’air et contre le bruit, en plus de freiner les insectes. Le traitement des punaises de lit reste l’affaire du professionnel, l’étanchéité du logement est la vôtre.',
      ] },
      { t: 'Le retour du grand dans sa chambre d’adolescent', paras: [
        'Un contrat qui se termine, une séparation, un logement trop cher : à trente ans, on revient parfois chez ses parents pour quelques mois. Le studio parisien tient dans douze cartons, un matelas et une plante. Où mettre tout cela ? Dans la chambre, bien sûr, autour du lit d’une place, jusqu’au plafond.',
        'C’est la pire disposition possible. Des cartons serrés contre un couchage interdisent toute inspection pendant des mois. Prévoyez plutôt une zone tampon. Le garage, une cave sèche ou un coin de palier reçoit les cartons fermés et numérotés. Dans la chambre n’entrent que **le linge lavé et l’ordinateur**. Le matelas venu de Paris n’a pas besoin de monter : il y en a déjà un.',
        'Parlez franchement du logement quitté. A-t-il eu des punaises ? Les voisins en avaient-ils ? Cette question gêne, elle devrait pourtant être aussi banale que celle du chauffage. Si la réponse est oui, chaque carton de textile passe par la machine avant d’être ouvert à l’étage. Et si des boutons apparaissent chez les parents dans les semaines suivantes, personne n’aura à deviner. Pour la conduite à tenir, lisez [comment savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
      ] },
      { t: 'Échanger sa maison pour l’été', paras: [
        'Deux semaines à Bordeaux contre deux semaines près de la forêt de Montmorency : l’échange de maisons séduit les familles, et un pavillon eaubonnais avec jardin trouve preneur. Vous prêtez vos lits, vous dormez dans ceux d’inconnus. Il n’y a là rien d’inquiétant, à condition de traiter la literie comme on traite la chaudière : par écrit.',
        'Ajoutez une ligne à votre guide d’accueil. Où ranger les valises, quels draps utiliser, à qui signaler un souci. Photographiez l’état des matelas avant votre départ et proposez à l’autre famille de faire pareil. À l’arrivée chez eux, gardez les bagages dans l’entrée cinq minutes, le temps de soulever un drap. **Ce contrôle croisé n’a rien d’offensant**, il évite d’avoir à se demander, en septembre, qui a apporté quoi.',
        'Au retour, refaites vos lits vous-même. Défaire un drap, c’est l’inspecter. Pensez aussi au canapé et à la chambre des enfants, que vos hôtes ont peut-être utilisée autrement que vous. En cas de découverte, prévenez l’autre famille dès que vous en êtes certain, images à l’appui. Elle aussi doit vérifier ses valises et ses matelas.',
      ] },
      { t: 'Le tiroir aux remèdes : lavande, poudre blanche et ruban collant', paras: [
        'Avant de nous appeler, vous avez sans doute essayé quelque chose. Des sachets de lavande sous l’oreiller, une poudre conseillée sur un forum, du ruban double face autour des pieds du lit. Personne ne vous en voudra. Il est utile, en revanche, de savoir ce que chaque remède fait réellement et ce qu’il cache.',
        'Une odeur ne détruit pas une colonie. Un ruban collant attrape parfois un insecte, ce qui en fait un bon témoin et un mauvais remède. Les poudres, étalées en couche épaisse, se retrouvent dans l’air que vous respirez ; elles peuvent aussi gêner le technicien. **Notez ce que vous avez utilisé, où et quand**, puis cessez. Nous avons besoin de cette information avant d’employer la vapeur ou un insecticide.',
        'Les deux gestes maison qui comptent sont moins spectaculaires. Laver à 60 °C, d’abord. Placer les petits objets fragiles à −20 °C pendant au moins 72 heures, ensuite. Ajoutez-y une housse intégrale en bon état, qui supprime les cachettes du matelas et facilite la surveillance. Pour démêler le vrai du faux, consultez [notre avis sur les répulsifs](/blog/repulsif-punaises-de-lit) et [celui sur la terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit).',
      ] },
      { t: 'La demeure découpée en appartements', paras: [
        'Certaines grandes maisons des anciens domaines ont été partagées en plusieurs logements. Une double porte est devenue une cloison, un salon une chambre, un couloir une cuisine. Le parquet, lui, n’a pas toujours été coupé : il file sous le mur, d’un appartement à l’autre, avec ses vides et ses lambourdes.',
        'Regardez les anciennes ouvertures. Une porte condamnée, recouverte d’une plaque, laisse un volume creux de quelques centimètres. Si votre lit s’y adosse, vous dormez contre une boîte dont personne ne connaît le contenu. Signalez-la dans votre message, comme les cheminées murées et les placards mitoyens. Un plan ancien, même griffonné par un voisin, nous est d’un grand secours.',
        'Dans ces petites copropriétés sans gardien ni conseil structuré, une boucle de messages entre trois ou quatre occupants suffit. **Décidez ensemble d’une date**, ouvrez les pièces adossées, partagez le compte rendu. Le devis peut distinguer chaque logement, et chaque propriétaire garde sa facture et son attestation. Une affaire réglée entre voisins de palier, avec un café, prend rarement plus d’une soirée.',
      ] },
      { t: 'Convalescence et séjours loin de chez soi', paras: [
        'Après une opération, on passe parfois trois semaines dans un établissement de repos, puis quelques jours chez sa fille. La valise suit, avec la robe de chambre et l’oreiller personnel. Trois lits en un mois, et l’on rentre fatigué, sans la moindre envie d’ouvrir une couture de bagage.',
        'Confiez cette tâche au proche qui vous ramène. La valise s’ouvre dans la salle de bains, le linge part en machine, l’oreiller aussi si son étiquette l’autorise. Pendant que l’eau coule, il jette un œil au lit qui attend, resté fait depuis un mois. Une punaise n’a pas besoin de vous pour patienter, mais elle vous attendra. Ce contrôle dure dix minutes et vous permet de **vous coucher l’esprit tranquille**, ce dont un convalescent a besoin avant tout.',
        'Si des boutons apparaissent plus tard, reconstituez le trajet : l’établissement, la chambre d’amis chez votre fille, votre propre lit. Prévenez les trois adresses, avec des dates et sans accuser personne. Un établissement de santé a ses procédures et saura quoi faire de l’information. Chez vous, dites au technicien quels gestes vous sont interdits. Porter un sac de linge, se baisser, tirer un sommier : **rien de cela ne doit retarder la visite**, car nous adaptons la préparation à ce que vous pouvez faire. Un voisin pour la machine à laver, un fauteuil loin de la chambre, et le reste nous regarde.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Eaubonne : comment se déroule un traitement des punaises de lit, sur un exemple type',
    intro: 'Exemple type : un pavillon de quatre pièces près de la Cerisaie. Le fils aîné est revenu vivre chez ses parents il y a cinq semaines. La mère se gratte, le père non.',
    etapes: [
      { t: 'La conversation du dimanche', x: 'On pose la question du logement parisien. Le fils se souvient d’une voisine qui jetait son sommier. La piste est mince, elle mérite une lampe et une photo.' },
      { t: 'L’envoi des images', x: 'Trois clichés partent vers le 07 68 07 72 19 : le matelas d’une place, un carton de vêtements, le lit des parents. Deux montrent des taches fraîches.' },
      { t: 'L’offre écrite', x: 'Le devis distingue les pièces à traiter et celle que l’on inspecte. Il ne coûte rien, et le prix figure en bas de page avant tout rendez-vous.' },
      { t: 'La mise en ordre', x: 'Les cartons restent où ils sont. On lave, on ferme les sacs, on libère le tour des deux lits. La chatte du voisin, habituée du canapé, est priée d’attendre dehors.' },
      { t: 'Un matin de vapeur et de froid', x: 'Lits, cartons de textile, plinthes, fauteuil : le technicien suit le chemin probable de l’insecte, du bagage au lit des parents. Il laisse des consignes simples pour la suite.' },
      { t: 'La seconde visite, puis douze mois', x: 'Au bout de 10 à 15 jours, les mêmes endroits sont repris. Plus rien ne bouge ? L’attestation est signée. La garantie d’un an prend le relais.' },
    ],
  },
  choisir: {
    titre: 'Traitement des punaises de lit à Eaubonne : ce qu’il faut obtenir avant de dire oui',
    intro: 'Six documents ou réponses à réunir. Si l’un d’eux manque, demandez-le ; une société de désinsectisation sûre de son travail l’envoie sans discuter.',
    criteres: [
      { t: 'Un prix, pas une fourchette', x: 'La vôtre doit être une somme précise, connue avant la visite. À titre de repère, nos traitements débutent à **290 € TTC** pour un studio ou un T1.' },
      { t: 'Un calendrier', x: 'Deux dates, espacées de 10 à 15 jours, avec les deux passages compris dans le même devis. Sans la seconde, les éclosions tardives restent sans réponse.' },
      { t: 'Un nom sur un certificat', x: 'Celui de la personne qui se présentera chez vous. Le Certibiocide est exigé pour manier un insecticide professionnel ; un exterminateur en règle le montre sans gêne.' },
      { t: 'Une méthode par pièce', x: 'Nurserie au froid, parquet à la vapeur, traitement mixte si la colonie est ancienne. Demandez à lire cette répartition, elle doit tenir compte de vos enfants et de vos animaux.' },
      { t: 'Une réponse en cas d’urgence', x: 'Un bébé piqué un samedi soir ne peut pas attendre le lundi pour un conseil. Nous sommes joignables 7j/7, sans supplément pour le week-end.' },
      { t: 'Une garantie et une preuve', x: 'Un an, noir sur blanc, plus une attestation. Pour une vente ou une succession, ce papier sert autant que le traitement lui-même.' },
    ],
  },
  faq: [
    { q: 'Peut-on garder les meubles d’un parent décédé si sa chambre avait des punaises ?', a: 'Oui, après inspection et traitement. Une armoire, un chevet ou un cadre de lit se conservent très bien. Le matelas et le sommier garni posent davantage de questions. N’emportez rien avant l’avis d’un professionnel : traiter les meubles dans la chambre d’origine évite de contaminer votre propre logement pendant le partage.' },
    { q: 'La lavande éloigne-t-elle les punaises de lit ?', a: 'Elle parfume le linge, sans protéger le dormeur ni détruire les œufs. Une odeur forte peut même vous faire croire que le problème est réglé parce que vous ne regardez plus sous le matelas. Gardez vos sachets dans l’armoire si vous les aimez. Contre l’insecte, misez sur le contrôle, le lavage à 60 °C et un vrai traitement.' },
    { q: 'Les punaises traversent-elles les murs des immeubles des années 1960 ?', a: 'Elles ne percent rien, elles empruntent les passages existants : tuyaux, prises adossées, plinthes disjointes. Un mur plein et sain les arrête. Voilà pourquoi nous examinons les points de traversée plutôt que toute la surface. Après le second passage, vous pouvez les refermer avec des rosaces et un joint adapté.' },
    { q: 'Mon berceau d’occasion doit-il être repeint pour être sûr ?', a: 'Non, la peinture n’élimine pas des œufs logés dans un perçage. Démontez, inspectez, nettoyez, laissez sécher, puis remontez hors de la chambre. Si un doute persiste, envoyez-nous une photo des trous de vis et des rails. Un matelas neuf est préférable, quel que soit l’état du cadre en bois.' },
    { q: 'Mon fils revient vivre à la maison : dois-je traiter ses affaires d’office ?', a: 'Non, commencez par les contrôler. Un traitement sans trace ni signalement n’apporte rien. Lavez le linge à 60 °C, laissez les cartons à l’écart des lits et inspectez son matelas avant de le monter. S’il vient d’un immeuble touché, demandez un avis sur photo dès la première semaine, sans attendre des boutons.' },
    { q: 'Une housse de matelas suffit-elle à régler le problème ?', a: 'Pas à elle seule. Elle enferme ce qui se trouve dans le matelas et supprime ses coutures comme cachettes, ce qui aide au suivi. Les insectes du sommier, de la plinthe ou du chevet restent dehors, libres de vous piquer. Choisissez un modèle intégral à fermeture fine et lisez notre [guide des housses](/blog/housse-anti-punaises-de-lit).' },
  ],
}
export default plus
