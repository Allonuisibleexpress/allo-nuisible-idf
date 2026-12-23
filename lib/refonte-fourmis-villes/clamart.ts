// Fourmis à Clamart (92140) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : la photo. Les premières photographies aériennes au monde, en 1858, montraient le Petit-Bicêtre, actuel Petit-Clamart (Wikipédia) :
// comment photographier des fourmis, du plan large au gros plan, pour nommer l’espèce, suivre la piste et garder une preuve ?
// Faits sur la ville : geo.api.gouv.fr (92023 : 58 576 habitants, 8,76 km², 6 687 hab/km²) ; Insee RP 2023 (logements 2017 et 2023, types,
// pièces, emménagement, statut, hôtels, hébergements) ; Wikipédia (photographies de 1858, bois de Clamart entre Bas et Haut-Clamart, cinq
// grands quartiers, dix-sept squares, remontées de nappe, petits pois, sens du nom « grande prairie », climat, communes limitrophes).
// Écartés par prudence : nom du photographe et autres personnes, attentat de 1962, effondrement des carrières, guerres, part de logements
// sociaux de 2007, projet derrière la gare, essences d’arbres du bois.
// Page département fourmis absente : aucun lien. Le Plessis-Robinson, Bièvres, Vélizy-Villacoublay : pas de page fourmis, cités sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92023', 'Clamart')
const WIKI_CLA = wiki('Clamart', 'premières photographies aériennes de 1858, bois de Clamart, Bas et Haut-Clamart, grands quartiers, squares, remontées de nappe, culture des petits pois, toponymie, climat, communes limitrophes')
const INSEE_CLA = { label: 'Insee, dossier complet, Clamart (92023) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92023' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'En 1858, les premières photographies aériennes au monde sont prises d’un ballon, au-dessus de l’actuel Petit-Clamart. Prendre de la hauteur, puis s’approcher : la méthode vaut encore pour une file de fourmis. Une vue d’ensemble montre le trajet, un gros plan révèle l’espèce, et ces deux images aident déjà à savoir si le nid est au jardin, dans un bois mouillé ou derrière une cloison.',
  societe: {
    titre: 'Société de désinsectisation à Clamart (92140) : reconnaître vos fourmis à partir d’une photo',
    paras: [
      'Clamart rassemble **58 576 habitants** sur **8,76 km²** (geo.api.gouv.fr). Vue du ciel, la commune se lit en deux morceaux presque séparés par le bois : le **Bas-Clamart**, centre historique, et le **Haut-Clamart**, avec le Jardin-Parisien et le Petit-Clamart. L’Insee y compte 7 191 maisons et 20 670 appartements. Une même fourmi noire n’aura donc pas le même décor selon l’endroit où vous sortez votre téléphone.',
      'Pour une **société de désinsectisation**, votre image est un premier rendez-vous. Elle nous renseigne sur la couleur, l’échelle, le support : carrelage, terre, bois, bord de tuyau. Elle ne remplace pas l’examen sur place, car un nid se photographie rarement. Mais elle évite de partir sur une fausse piste, et permet de chiffrer l’intervention avant de vous déranger.',
      'Le technicien vient ensuite de **Saint-Maurice**, notre base, n’importe quel jour de la semaine, y compris en soirée. Votre photo montre autre chose qu’une fourmi ? Nous traitons aussi à Clamart les [punaises de lit](/punaises-de-lit/clamart), les [anthrènes](/anthrenes/clamart) et les [nids de guêpes](/destruction-nid-guepes/clamart). Et si le cliché montre une crotte ou un fil grignoté, passez à la page [dératisation à Clamart](/deratisation/clamart).',
    ],
  },
  chiffres: [
    { valeur: '28 150 logements', texte: 'à Clamart en 2023, contre 24 320 en 2017. Quand on prend possession d’une cuisine dont on ne connaît pas encore les petits défauts, une photo du dessous d’évier vide est un excellent point de départ.', source: INSEE_CLA },
    { valeur: '36,3 %', texte: 'des ménages clamartois se sont installés depuis moins de cinq ans. Pour eux, une image datée du premier jour a une vraie utilité : elle distingue ce qui était là de ce qui est apparu.', source: INSEE_CLA },
    { valeur: '3 à 5 mm', texte: 'c’est la taille d’une ouvrière de fourmi noire des jardins. Sur un cliché pris à un mètre, elle se réduit à un point sombre. Approchez-vous, ou posez une pièce à côté d’elle.', source: WIKI_LASIUS },
    { valeur: '19 mm environ', texte: 'mesure une reine de fourmi charpentière. Si un insecte de ce gabarit apparaît sur un rebord de bois, photographiez-le avant toute autre chose : c’est une information de premier ordre.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Clamart : cinq vues de la ville et le détail à photographier dans chacune',
    intro: 'Centre-ville, Percy, la Gare, Jardin-Parisien, Petit-Clamart : l’Insee découpe la commune en cinq grands quartiers, et Wikipédia y recense dix-sept squares. Regardez ces cinq vues comme le ferait un technicien. La question n’est pas de savoir si des fourmis s’y trouvent, mais où il cadrerait si elles étaient chez vous.',
    zones: [
      {
        nom: 'L’impasse des Vignes : meulière, pavés et palissade',
        texte: 'Tout y est : un pavillon de meulière, une allée de pavés autobloquants, un talus de feuilles, une palissade de bois et, au sol, une longue planche posée sur la terre. Un technicien prendrait trois photos dans un tel endroit. La première entre les pavés, à la recherche de petits cônes de sable. La deuxième au pied de la palissade. La dernière **sous la planche**, car un bois couché sur un sol frais finit par s’abîmer.',
        photo: photoVille('clamart', 'impasse-des-vignes.jpg', 'Allée de pavés entre un pavillon de meulière, des haies et une palissade, avec une planche et des sacs blancs posés sur la terre, impasse des Vignes à Clamart', 'L’**impasse des Vignes** : joints de pavés, pied de palissade, dessous de planche, trois détails à cadrer de près.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Vignes_-_Clamart_(FR92)_-_2023-08-20_-_1.jpg'),
      },
      {
        nom: 'Le Coteau-des-Vignes : bambous en bac et mur de parpaings',
        texte: 'Une façade rouge, un passage de béton coupé par un filet de pavés gris, des bambous dans de grands bacs collés au mur. Ce bac est le sujet de la photo. Montrez-en les quatre côtés, puis le dessous si l’on peut le soulever, et la façade à l’endroit où les feuilles la frôlent. L’université de Californie conseille d’éloigner la végétation des murs : un cliché avant, un cliché après suffisent à vérifier que c’est fait.',
        photo: photoVille('clamart', 'coteau-des-vignes.jpg', 'Passage étroit de béton entre une façade rouge, des bambous en bacs et un mur de parpaings, Coteau-des-Vignes à Clamart', 'Le **Coteau-des-Vignes** : un bac planté contre une façade se photographie de tous les côtés, dessous compris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coteau_Vignes_-_Clamart_(FR92)_-_2023-08-20_-_1.jpg'),
      },
      {
        nom: 'L’immeuble La Fourche : balcons ouvragés et lucarnes',
        texte: 'Pierre sculptée, garde-corps en fer forgé, persiennes closes et une rangée de lucarnes sur l’ardoise : ce bel immeuble d’angle attire l’objectif vers le haut. Pour des fourmis, visez plus modeste. Dans un appartement de cette allure, on cadre le bas d’une persienne, l’angle d’un parquet, le tuyau qui longe la cuisine. Si les insectes sont grands et sombres, ajoutez une vue de l’appui de fenêtre après la pluie : l’eau qui stagne se voit très bien en photo.',
        photo: photoVille('clamart', 'immeuble-la-fourche.jpg', 'Immeuble d’angle en pierre sculptée à balcons de fer forgé, persiennes blanches et lucarnes, La Fourche à Clamart', 'L’immeuble **La Fourche** : derrière une façade ancienne, le détail utile est un bas de persienne ou un angle de parquet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Immeuble_Fourche_-_Clamart_(FR92)_-_2023-08-20_-_1.jpg'),
      },
      {
        nom: 'Le lac du Panorama : résidences récentes et grues à l’horizon',
        texte: 'Un plan d’eau, un jet, des immeubles clairs à toits sombres et, derrière les arbres, plusieurs grues : la photo date de l’été 2023 et montre un quartier encore en construction. Lorsque l’on reçoit les clés d’un logement neuf, on photographie les rayures et les prises. Ajoutez à cet album le contour des tuyaux, le bas de la baie et le joint de la terrasse. Le jour où une file surgit, vous saurez si l’ouverture existait déjà.',
        photo: photoVille('clamart', 'lac-du-panorama.jpg', 'Plan d’eau avec jet central, rives plantées, immeubles récents à toits sombres et grues de chantier, lac du Panorama à Clamart', 'Le **lac du Panorama** : dans un logement récent, l’album de réception peut inclure tuyaux, baie et joint de terrasse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Panorama_-_Clamart_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'L’avenue du Petit-Clamart : pavillons, haies et portails',
        texte: 'Ici, au-dessus de l’ancien Petit-Bicêtre, un photographe s’élevait en ballon il y a plus d’un siècle et demi. Au ras du sol, on découvre aujourd’hui des pavillons serrés, des haies épaisses, des murets et des portails. Pour une maison de ce genre, commencez par reculer : une vue de toute la façade, haie comprise. Puis avancez jusqu’au seuil. En deux images, nous comprenons d’où la file pourrait arriver.',
        photo: photoVille('clamart', 'avenue-du-petit-clamart.jpg', 'Pavillons, haies, murets et portails le long de l’avenue du Petit-Clamart, avec un passage piéton au premier plan', 'L’**avenue du Petit-Clamart** : façade entière d’abord, seuil ensuite, la bonne série tient en deux clichés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Petit_Clamart_-_Clamart_(FR92)_-_2023-08-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi sur votre photo ? Le trombinoscope clamartois en quatre portraits',
    intro: 'Agrandissez votre image avec deux doigts, puis comparez. La couleur trompe sous une ampoule jaune ; la taille, elle, ne ment pas si un objet connu figure dans le cadre.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Sur l’image :** un corps brun-noir de 3 à 5 mm, en file, sur un support clair. **Hors champ :** une colonie de 5 000 à 15 000 ouvrières suivant la saison, installée le plus généralement en terre. Le cliché à nous envoyer est celui de l’endroit où la file disparaît. Une fente, un joint, un bas de porte : c’est là que l’appât prendra tout son sens.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : la plus simple à photographier dans une cuisine clamartoise, sur un plan de travail clair.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Sur l’image :** presque rien, un trait jaune pâle de 1,5 à 2,5 mm que l’appareil refuse de mettre au net. Placez une feuille sombre derrière elle. **Hors champ :** un immeuble, une résidence ou un hôpital chauffé, où elle vit douze mois sur douze. Joignez à votre envoi l’étage et la pièce : pour cette espèce, l’adresse exacte compte plus que le portrait.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble clamartois, un fond sombre et une lampe rasante aident à la voir.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Sur l’image :** une ouvrière massive, de 7 à 15 mm, nette même sans zoom. **Hors champ :** un bois humide ou abîmé, dans lequel elle creuse. Complétez la série avec la sciure au pied de la boiserie et la trace d’eau au-dessus. À trois, ces photos racontent toute l’histoire : l’insecte, le dégât, la cause.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : près d’une palissade ou d’une lucarne clamartoise, photographiez aussi la sciure et la trace d’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Sur l’image :** une petite ouvrière brun foncé entre deux pavés, au bord d’un minuscule volcan de sable. **Hors champ :** un nid sous la dalle ou la pelouse. À l’extérieur, l’album peut s’arrêter là. Si la photo suivante la montre sur le carrelage de l’entrée, envoyez-les toutes les deux.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sur une allée clamartoise, son cône de sable se repère mieux qu’elle.' },
      },
    ],
  },
  local: {
    titre: 'Photographier des fourmis à Clamart : du plan large au gros plan, la bonne série',
    paras: [
      '**Première image, le plan large.** Reculez jusqu’à voir toute la pièce, ou toute la terrasse. On doit y reconnaître la fenêtre, l’évier, le radiateur, la porte. Tracez au doigt, sur l’écran, une flèche dans le sens de la marche. Dans un pavillon du Haut-Clamart, sortez aussi : la même façade vue de dehors montre parfois une haie, une gouttière ou un pot juste derrière l’endroit où la file entre.',
      '**Deuxième image, le passage.** L’université du Kentucky recommande de suivre les ouvrières jusqu’à leur entrée. Votre photo doit montrer ce point précis, bien éclairé, avec un repère que l’on retrouvera : une prise, un joint, un clou. Un trou de deux millimètres n’a rien de spectaculaire. C’est pourtant l’image la plus précieuse de la série, celle qui fait gagner du temps au technicien le jour de sa visite.',
      '**Troisième image, le portrait.** Posez une pièce de monnaie à côté de la file, attendez que les ouvrières la contournent et déclenchez à dix centimètres. Si tout est flou, filmez cinq secondes : on choisira ensuite la bonne vue. Un insecte mort se photographie très bien sur une feuille blanche. Travaillez de préférence en fin de journée, quand la cuisine est calme et que vous pouvez allumer une lampe sur le côté : l’ombre portée de l’insecte aide à le détacher du fond. N’utilisez pas de bombe pour l’immobiliser ; l’université de Californie rappelle qu’elle tue les ouvrières visibles sans atteindre le nid.',
      '**Et après ?** Gardez la série. Clamart connaît des remontées de nappe sur la quasi-totalité de son territoire, signale Wikipédia : si un bas de boiserie fonce ou gonfle en sous-sol, une photo par mois montrera l’évolution mieux que la mémoire. Même intérêt pour l’efficacité du traitement, lorsque vous comparez le premier jour et le dixième. Pour savoir ce qui se passe entre les deux dans la fourmilière, voyez [comment vivent et se reproduisent les fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Clamart (92140) : de votre image au nid, en quatre temps',
    etapes: [
      { t: 'L’envoi', x: 'Vos photos arrivent sur WhatsApp, avec l’étage ou le type de maison et la date de la première apparition. Nous vous répondons par une hypothèse d’espèce et un devis gratuit. Un appartement se traite **dès 120 € TTC** ; pavillon, jardin et locaux professionnels sont établis sur devis ([nos tarifs](/tarifs/fourmis)).' },
      { t: 'La vérification', x: 'Sur place, le technicien commence par contrôler ce que l’image laissait supposer. Il regarde les fourmis vivantes, refait le trajet et explore ce que l’appareil n’a pas pu montrer : l’arrière d’un meuble, une gaine, l’envers d’une dalle.' },
      { t: 'L’appât', x: 'Un **gel professionnel** adapté à l’espèce confirmée est placé en petits points près de la piste. Les ouvrières le rapportent au nid, jusqu’à la reine. Si la fourmilière est accessible, au jardin ou dans une boiserie, un traitement ciblé la vise directement. Le technicien possède le **Certibiocide**.' },
      { t: 'L’image d’après', x: 'Le résultat se voit en général sous **48 h**, et plusieurs semaines peuvent être nécessaires pour toute la colonie. Une photo prise au même endroit permet de comparer. Nous contrôlons, repassons si besoin et colmatons les accès repérés. Garantie d’**un an** sur les zones traitées, attestation remise.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Clamart (92140) : cinq photos types et ce que nous y lisons',
    cas: [
      { t: 'La photo floue du plan de travail', x: 'Image type : une traînée sombre, un pot de miel, rien de net. Nous y lisons tout de même une file dense, un support clair et une source de sucre. Nous demandons deux vues de plus : une pièce posée à côté, puis l’endroit où la traînée s’arrête.' },
      { t: 'La palissade et son petit tas clair', x: 'Image type : au pied d’une planche, une poudre beige que l’on prend pour du sable. En agrandissant, on distingue des copeaux. L’exterminateur vient avec une hypothèse de charpentière, sonde le bois et cherche la source d’humidité avant de traiter les galeries.' },
      { t: 'Le bord de baignoire en pleine nuit', x: 'Image type : trois points jaune pâle sur l’émail, photo prise au flash. La taille et la couleur font penser à la pharaon. Nous demandons à l’occupant s’il connaît d’autres cas dans l’immeuble, puis nous l’orientons vers le bailleur ou le syndic.' },
      { t: 'L’allée du pavillon après une averse', x: 'Image type : des cônes de sable fin alignés entre les pavés. Aucune fourmi à l’intérieur. Notre réponse tient en une ligne : pas de traitement, mais une photo du seuil si l’une d’elles passe la porte.' },
      { t: 'L’aile sur le rebord de fenêtre', x: 'Image type : quatre ailes transparentes, sans insecte. Une seule photo ne suffit pas pour conclure. Nous demandons un spécimen entier, la pièce, l’heure, et une vue des plinthes : fourmi ailée ou autre insecte, la suite n’est pas la même.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en location à Clamart : à quoi sert une photo datée face au bailleur ou au syndic ?',
    paras: [
      'Une image prise au moment où l’on découvre la file permet de situer le début du problème. C’est utile, car l’article 6 de la loi du 6 juillet 1989 impose au bailleur de remettre un logement décent, et service-public.fr compte l’absence de nuisibles parmi les critères. Joignez vos clichés à un courriel ou à un courrier, en précisant la pièce et la date : une galerie dans un téléphone ne prévient personne.',
      'Une photo prouve une présence, pas toujours une cause. Si le bailleur estime que l’entretien est en jeu, montrez aussi le contexte : un joint absent, un bois mouillé, une gaine ouverte. L’**ADIL** peut vous dire, sans frais, ce que votre dossier permet de demander ; le conciliateur de justice intervient lorsque le dialogue s’est rompu.',
      'Pour un hall, une cave ou une gaine, le destinataire est le syndic ou le bailleur social. À Clamart, 5 898 ménages occupent un logement HLM loué vide, d’après l’Insee. La désinsectisation des parties communes fait partie des charges récupérables. Évitez de photographier un voisin, son courrier ou son nom sur la porte : l’insecte et le mur suffisent. L’article [qui paie pour les nuisibles](/blog/nuisibles-location-copropriete-qui-paie) complète ces repères.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les fourmis à Clamart ?', a: 'Le traitement d’un appartement commence à **120 € TTC**. Pour un pavillon, un commerce ou plusieurs logements, le prix est donné sur devis, sans frais. Avec trois photos, une vue large, l’entrée et l’insecte, nous pouvons le préparer avant de venir.' },
    { q: 'Mon téléphone n’arrive pas à faire le point sur une fourmi : comment faire ?', a: 'Reculez un peu, puis agrandissez l’image au lieu de coller l’objectif. Ajoutez de la lumière sur le côté et touchez l’écran à l’endroit de l’insecte. Une courte vidéo marche aussi. Pour une fourmi très claire, glissez une feuille foncée dessous.' },
    { q: 'Pouvez-vous donner l’espèce à coup sûr avec une seule photo ?', a: 'Non, pas toujours. Une image nette, avec une échelle, permet en général de départager les quatre profils de cette page. Un doute subsiste si la photo est floue ou l’insecte abîmé. C’est pourquoi le technicien vérifie l’espèce sur place avant de choisir l’appât.' },
    { q: 'J’habite en lisière du bois de Clamart : dois-je m’attendre à la fourmi charpentière ?', a: 'La proximité du bois ne suffit pas à la faire entrer. Elle s’intéresse à un bois humide ou abîmé, chez vous comme ailleurs. Photographiez vos volets, votre abri et vos poteaux par temps de pluie : les endroits qui restent sombres le lendemain sont à surveiller.' },
    { q: 'Mon sous-sol de Clamart est humide : quel rapport avec les fourmis ?', a: 'Le lien passe par le bois. Un escalier, une porte de cave ou une étagère qui prennent l’eau peuvent finir par intéresser la charpentière. La commune connaît des remontées de nappe. Surélevez ce qui peut l’être, aérez, et cherchez de la sciure avec une lampe rasante.' },
    { q: 'Je cultive des petits pois au Petit-Clamart : faut-il chasser les fourmis du potager ?', a: 'Non, laissez-les au potager. Selon l’université du Kentucky, elles aèrent la terre, recyclent les débris et l’on n’agit que si elles entrent dans la maison ou causent un dégât. Une photo du seuil le plus proche, prise de temps en temps, suffit à vérifier que la file ne change pas de direction. Aucun traitement du potager n’est nécessaire pour cela.' },
    { q: 'Mon appartement du Panorama est récent : est-il trop neuf pour avoir des fourmis ?', a: 'Aucun logement n’est trop neuf. Il suffit d’un passage de tuyau mal ajusté, d’une baie sans joint ou d’un bac de terrasse. Reprenez les photos de votre remise de clés et comparez : si le vide existait dès le départ, signalez-le au constructeur par écrit. S’il est apparu plus tard, montrez-le au technicien avant le traitement, puis faites-le reboucher.' },
    { q: 'Les squares de Clamart peuvent-ils envoyer des fourmis chez moi ?', a: 'Une colonie du dehors peut étendre ses pistes, mais celle qui vous rend visite niche en général plus près : pelouse de résidence, jardinière, bordure. Photographiez le trajet entre l’herbe et votre fenêtre. S’il est interrompu, cherchez plutôt du côté du bâtiment.' },
    { q: 'Je vis dans un immeuble du Jardin-Parisien : à qui envoyer mes photos en premier ?', a: 'Au bailleur ou au syndic, avec l’étage, la date et la pièce. Envoyez-les-nous ensuite si l’on vous demande un devis ou un avis sur l’espèce. Un voisin qui possède des clichés du même insecte a intérêt à faire la même démarche de son côté : deux signalements datés, à deux étages, pèsent plus lourd qu’une longue lettre.' },
    { q: 'Je loge pour quelques semaines dans une résidence de tourisme : que faire si je vois des fourmis ?', a: 'Montrez la photo à l’accueil sans attendre et notez le numéro du logement. La suite revient à l’exploitant, qui peut nous faire intervenir ou vous proposer un autre logement. Mettez vos provisions en boîte fermée, ne pulvérisez rien et vérifiez le sac à pain avant de repartir.' },
    { q: 'Une fourmi seule sur la photo, est-ce déjà un problème ?', a: 'Non, une ouvrière isolée peut être une simple exploratrice. Notez l’heure et regardez au même endroit pendant deux ou trois jours. Si une deuxième photo montre une file, il y a un trajet à suivre. Sinon, rangez ce qui l’a attirée et n’y pensez plus.' },
    { q: 'Est-il utile de photographier les fourmis mortes après le traitement ?', a: 'Oui, si elles sont regroupées à un endroit que vous ne connaissiez pas. Cela peut indiquer un passage oublié. Prenez surtout la piste elle-même, à heure fixe : une file qui maigrit de jour en jour est l’image que nous espérons recevoir.' },
    { q: 'Combien de temps faut-il pour que la file disparaisse de l’image ?', a: 'Un premier effet est en général visible sous **48 h**. L’université de Californie évoque 5 à 10 jours pour une baisse nette avec un appât, et plusieurs semaines pour une colonie entière. Une photo tous les deux jours, au même endroit, évite de juger à l’humeur.' },
    { q: 'Les points de gel se voient-ils sur les murs ?', a: 'Très peu : ils sont minuscules et glissés à couvert, dans une fente ou derrière un élément fixe. Photographiez leur emplacement avec le technicien. Vous saurez ainsi quoi contourner en faisant le ménage, et quoi montrer aux personnes qui gardent les enfants.' },
    { q: 'Puis-je écraser la fourmi pour mieux la photographier ?', a: 'Évitez, car une fourmi aplatie perd ses proportions. Recouvrez-la d’un petit verre transparent, laissez-la se calmer et prenez la photo de côté. Vous pouvez aussi ramasser une ouvrière déjà morte. L’essentiel est de voir la tête, le corps et une échelle.' },
    { q: 'Que vaut une identification automatique par une application de téléphone ?', a: 'Prenez-la comme une piste. Un résultat obtenu sur une image floue peut induire en erreur et vous faire acheter un produit inadapté. Comparez avec notre page [espèces de fourmis d’Île-de-France](/fourmis), puis faites confirmer l’espèce avant tout traitement.' },
    { q: 'Un samedi soir, puis-je vous envoyer une photo en urgence ?', a: 'Oui, envoyez-la, puis appelez le **07 68 07 72 19** si la situation presse : nous travaillons aussi le soir et le week-end. Précisez ce que l’image ne dit pas : chambre d’enfant, commerce ouvert le lendemain, insectes ailés. Nous conviendrons de la marche à suivre.' },
    { q: 'Que montrer en photo si les fourmis reviennent pendant l’année de garantie ?', a: 'Le même endroit, sous le même angle que la première fois. Si la file se trouve dans une zone traitée, la garantie d’un an s’applique et nous revenons. L’image nous aide à voir si l’espèce est identique et si un accès s’est rouvert.' },
    { q: 'Traitez-vous les fourmis dans les villes autour de Clamart ?', a: 'Oui, tout autour. Au nord et au nord-est, [Issy-les-Moulineaux](/fourmis/issy-les-moulineaux), [Vanves](/fourmis/vanves) et [Malakoff](/fourmis/malakoff) ; à l’est, [Châtillon](/fourmis/chatillon) et [Fontenay-aux-Roses](/fourmis/fontenay-aux-roses) ; au sud, [Châtenay-Malabry](/fourmis/chatenay-malabry) ; à l’ouest, [Meudon](/fourmis/meudon). Le Plessis-Robinson, Bièvres et Vélizy-Villacoublay sont également desservis.' },
    { q: 'Et si ma photo ne montre pas une fourmi ?', a: 'Alors elle aura quand même servi, ne serait-ce qu’à éviter un traitement inutile. Notre outil [identifier un nuisible](/identifier-nuisible) vous guide à partir de quelques questions, et nous regardons aussi les images d’autres insectes. Mieux vaut le savoir avant d’acheter un appât qui n’intéressera personne.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CLA,
    WIKI_CLA,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Clamart (92140) : l’album en 7 images',
      points: [
        '**La pièce entière**, pour comprendre d’où vient la file.',
        '**Le trou**, avec un repère facile à retrouver.',
        '**L’insecte**, une pièce de monnaie à ses côtés.',
        '**La sciure ou le sable**, si vous en voyez.',
        '**Le devis**, gratuit : dès 120 € TTC en appartement ([voir les prix](/tarifs/fourmis)).',
        '**Les points de gel**, posés pour que les ouvrières nourrissent la reine.',
        '**La plinthe déserte**, quelques semaines plus tard, et un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Une légende fausse gâche une bonne photo. Les nôtres s’appuient sur l’Insee et geo.api.gouv.fr pour Clamart, sur des universités et des encyclopédies pour les fourmis. La liste des références suit les questions.',
    interventionNote: 'Votre plus belle image vient de l’évier ? Lisez aussi [comment se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser). Ce que fait le technicien une fois chez vous est détaillé sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Clamart : ce que la photo décide, ce que le terrain corrige',
      intro: 'L’image oriente, la visite tranche. Voici comment nous passons de l’une à l’autre.',
      items: [
        { t: 'Une couleur, donc un appât', x: 'Jaune pâle ou brun-noir, l’espèce présumée guide le gel que nous préparons. Il n’est posé qu’après confirmation sur l’insecte vivant.' },
        { t: 'Un trajet, donc un emplacement', x: 'La flèche tracée sur votre vue large indique où chercher. Le gel se dépose là où les ouvrières passent réellement, à couvert.' },
        { t: 'Un support, donc un nid possible', x: 'Terre, bois, gaine : chaque fond raconte quelque chose. Quand la fourmilière est à portée, nous la traitons sur place pour hâter l’élimination de la colonie.' },
        { t: 'Un vide, donc un joint', x: 'Le passage photographié est colmaté une fois la circulation arrêtée. Seuils, fenêtres et tuyaux d’abord, ainsi que le recommande l’université du Kentucky.' },
        { t: 'Un brouillard, donc rien de bon', x: 'Fumigène ou aérosol troublent la scène et laissent le nid intact. Sur nos images, ils laissent surtout une piste effacée et une enquête à reprendre.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Clamart : ce que notre regard ajoute à votre photo',
      items: [
        { t: 'Un œil habitué', x: 'Nous cherchons la taille, le support et le sens de marche avant même la couleur.' },
        { t: 'Un devis sans déplacement', x: 'Trois images peuvent suffire pour établir un prix, que vous restez libre d’accepter ou non.' },
        { t: 'Un avis honnête', x: 'Si l’image montre des fourmis qui vivent leur vie dehors, nous vous dirons de les y laisser.' },
        { t: 'Une pose précise', x: 'Le technicien, titulaire du Certibiocide, dépose de petites quantités, au bon endroit.' },
        { t: 'Une venue discrète', x: 'Véhicule sans inscription sur demande : la photo de votre rue n’en gardera aucune trace.' },
        { t: 'Une pièce au dossier', x: 'L’attestation accompagne vos clichés auprès du bailleur, du syndic ou d’un contrôleur.' },
      ],
    },
    attente: {
      titre: 'Avant le technicien à Clamart : soigner la prise de vue, préserver la scène',
      faire: [
        'Nettoyer **l’objectif** du téléphone, puis la lampe.',
        'Prendre la file **au même endroit** matin et soir.',
        'Glisser une **pièce ou une règle** dans le cadre.',
        'Noter l’**étage**, l’orientation et la pièce voisine.',
        'Conserver un spécimen dans un **petit pot** fermé.',
      ],
      eviter: [
        'Effacer la piste **avant** de l’avoir photographiée.',
        'Appliquer un **filtre** qui change les couleurs.',
        'Déplacer le meuble en entier **pour la photo**.',
        'Envoyer un cliché où figurent **vos papiers** ou vos codes.',
        'Attirer les fourmis avec du **sirop** pour mieux les voir.',
      ],
      note: 'Pas de téléphone adapté ? Un dessin de la pièce avec une croix à l’endroit du trou fait très bien l’affaire. L’important est que deux personnes puissent désigner le même point.',
    },
    tarifsIntro: 'Vos photos nous permettent d’évaluer l’espèce probable, les pièces concernées et l’accès au nid. Un appartement clamartois se traite dès 120 € TTC. Un pavillon, un jardin ou un commerce reçoit un devis gratuit, ajusté à ce que montrent les images.',
    garantie: {
      titre: 'Fourmis de retour à Clamart : comparer deux photos, activer la garantie d’un an',
      paras: [
        'Pendant douze mois, les zones que nous avons traitées sont couvertes. Une file y reparaît ? Reprenez le cadre du premier jour et envoyez la nouvelle image. Même plinthe, même espèce : nous revenons, nous cherchons ce qui a échappé et nous complétons le traitement.',
        'Autre pièce, autre insecte, autre saison : la comparaison peut aussi montrer que l’histoire est différente. Nous vous l’expliquons, images à l’appui. Un bois encore mouillé ou un joint rouvert demandent une réparation, que la garantie ne remplace pas.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et résidences de Clamart : un registre photo contre les fourmis',
      intro: 'L’Insee recense à Clamart **cinq hôtels**, 296 chambres et deux résidences de tourisme offrant 560 places. Là où plusieurs équipes se relaient, une image légendée circule mieux qu’une consigne orale.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Une photo, un numéro de chambre, une date. Nous inspectons le logement concerné et ceux qui l’entourent entre deux occupations.' },
        { t: 'Restaurants et boulangeries', x: 'Cadrez le dessous des étagères et les arrivées d’eau. Le traitement a lieu hors service, et l’attestation rejoint les documents liés au règlement (CE) 852/2004.' },
        { t: 'Copropriétés et bailleurs', x: 'Un plan des étages, complété par les clichés des occupants, fait apparaître ce qu’aucun d’eux ne voyait seul. Le traitement suit cette carte.' },
        { t: 'Bureaux et foyers', x: 'Coin repas, plantes, passages de câbles : trois vues suffisent pour préparer la visite, programmée lorsque les pièces communes sont libres.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Clamart : cinq photos à refaire chaque printemps',
      items: [
        { t: 'Le dessous de l’évier', x: 'Vide et éclairé, il montre tout : une auréole, un jour autour du tuyau, une miette oubliée.' },
        { t: 'Le bas des portes et des baies', x: 'Photographiez de l’intérieur, en plein jour : un filet de lumière trahit un joint fatigué.' },
        { t: 'Le pied des façades', x: 'Paillis, lierre et pots doivent s’en écarter. L’image de l’an dernier rappelle à quelle vitesse ils reviennent.' },
        { t: 'Les bois du jardin', x: 'Palissade, cabanon, pergola : cherchez les zones sombres, molles ou farineuses, surtout au contact du sol.' },
        { t: 'Le placard à provisions', x: 'Boîtes closes et étagères propres. Si la photo donne envie de grignoter, une fourmi sera du même avis.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Clamart (92140) : une image, un appel, sept jours sur sept',
      paras: [
        'Nuée d’ailés dans un salon, berceau sur le trajet d’une file, vitrine de boulangerie touchée : quand l’**urgence** est là, une photo même ratée suffit pour commencer. Envoyez-la, puis composez le **07 68 07 72 19**, y compris un soir ou un dimanche.',
        'Mettez ensuite les enfants et les aliments à l’écart, sans rien vaporiser. Votre **exterminateur** préférera une scène intacte à une pièce impeccable. S’il manque un angle, il vous le demandera au téléphone. Aucun traitement improvisé ne remplacera ces quelques minutes de patience.',
      ],
    },
    mairieNote: 'Pour des fourmis à l’intérieur, vos photos s’adressent d’abord au propriétaire, au bailleur ou au syndic. Si le logement est dégradé et que rien ne bouge, la mairie de Clamart peut vous indiquer le service compétent. Les fourmis d’un square n’ont pas besoin d’être signalées.',
  },
}

export default fiche
