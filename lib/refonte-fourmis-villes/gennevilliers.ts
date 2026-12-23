// Fourmis à Gennevilliers (92230) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : le bon message à la bonne personne. Trois ménages sur quatre sont locataires, plus d’un sur deux en HLM, et le port réunit
// environ 275 entreprises : gardien, bailleur, chef d’équipe, placier ou voisin, qui prévenir, avec quels mots, et que faire en attendant ?
// Faits sur la ville : geo.api.gouv.fr (92036 : 50 979 habitants, 11,63 km², 4 384 hab/km²) ; Insee RP 2023 (types, construction, statut,
// emménagement, hôtels, âges) ; Wikipédia (port, environ 275 entreprises, premier port fluvial français, plaine sablonneuse et plate, cinq
// grands quartiers, pas de véritable centre-ville, Village, cité-jardin de 1923-1934, Chandon-République 2013-2016, tramway T1, climat, voisines).
// Écartés par prudence : crues de 1740 et 1910, carrières et remblais, oléoducs, nombre d’habitants du Luth, société bailleresse, architectes,
// chaînes de télévision, part de logements sociaux de 2021 (définition différente de celle de l’Insee), quartier exact du marché couvert.
// Page département fourmis absente : aucun lien. Villeneuve-la-Garenne, Argenteuil, L’Île-Saint-Denis, Saint-Ouen : pas de page, sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92036', 'Gennevilliers')
const WIKI_GEN = wiki('Gennevilliers', 'port et entreprises, plaine sablonneuse, grands quartiers, Village, cité-jardin, Chandon-République, transports, climat, communes limitrophes')
const INSEE_GEN = { label: 'Insee, dossier complet, Gennevilliers (92036) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92036' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: '« Il y a des fourmis. » Le message part, mais à qui ? Au gardien, au bailleur, au chef d’équipe, au voisin de pavillon ? À Gennevilliers, trois ménages sur quatre sont locataires et le port réunit environ 275 entreprises. Un signalement bien adressé, avec les bons mots, épargne des semaines d’attente. Nous vous aidons à l’écrire, puis nous nous occupons de la colonie.',
  societe: {
    titre: 'Société de désinsectisation à Gennevilliers (92230) : des fourmis signalées tôt, traitées au bon endroit',
    paras: [
      'Installée dans une boucle de la Seine, sur une plaine sablonneuse et plate, Gennevilliers compte **50 979 habitants** pour **11,63 km²** (geo.api.gouv.fr). La commune ne possède pas de véritable centre-ville, note Wikipédia. Elle vit par morceaux : le Luth, les Agnettes, les Grésillons, le Fossé de l’Aumône, le Village et Chandon, sans oublier le premier port fluvial français. À chacun son interlocuteur lorsque des fourmis apparaissent.',
      'Une **société de désinsectisation** reçoit deux sortes d’appels. Les premiers viennent de quelqu’un qui peut décider : propriétaire, gérant, syndic, responsable de site. Les seconds viennent de celui qui voit la file sans avoir le pouvoir de commander un traitement. Les deux nous intéressent. Au second, nous donnons de quoi convaincre le premier : une espèce probable, une question précise à poser, un devis à transmettre.',
      'Notre équipe rejoint Gennevilliers depuis **Saint-Maurice**, sept jours sur sept, soirées incluses. Selon ce que vous avez aperçu, elle intervient aussi contre les [punaises de lit](/punaises-de-lit/gennevilliers), les [nids de guêpes](/destruction-nid-guepes/gennevilliers) et les [nids de frelons](/destruction-nid-frelon/gennevilliers). Pour un entrepôt ou une cave où des rongeurs circulent, la page [dératisation à Gennevilliers](/deratisation/gennevilliers) indique la marche à suivre.',
    ],
  },
  chiffres: [
    { valeur: '10 461 ménages', texte: 'gennevillois occupent un logement HLM loué vide en 2023, soit 52,4 % des résidences principales. Pour eux, le premier message s’adresse au gardien ou à l’agence du bailleur, pas au rayon insecticides.', source: INSEE_GEN },
    { valeur: '49,5 %', texte: 'des ménages vivent au même endroit depuis dix ans ou plus. Ces voisins de longue date se rappellent où la file sortait la dernière fois : leur témoignage a sa place dans le signalement.', source: INSEE_GEN },
    { valeur: '275 entreprises', texte: 'environ sont installées dans la zone industrielle du port. Dans un entrepôt ou un atelier, une fourmi signalée au mauvais service peut se promener d’un courriel à l’autre pendant tout un printemps.', source: WIKI_GEN },
    { valeur: '5 000 à 15 000', texte: 'individus peuplent une colonie de fourmis noires selon la saison. « J’en ai vu trois » et « j’en ai vu une file » ne décrivent donc pas la même situation : précisez toujours.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Gennevilliers : cinq lieux, cinq personnes à prévenir',
    intro: 'Un port, une halle, un vieux village, de grands immeubles, une avenue où tout se mélange : la ville offre un exemple pour chaque cas de figure. Nous ne prétendons pas que ces endroits abritent des fourmis. Ils servent à répondre à une question toute simple : si vous en voyiez une ici, à qui le diriez-vous ?',
    zones: [
      {
        nom: 'Le port : le responsable de site',
        texte: 'Vues du ciel, des darses s’enfoncent entre des rangées de hangars, des cuves et des piles de conteneurs. Sur une telle surface, « il y en a dans le dépôt » ne veut rien dire. Donnez un numéro de quai ou d’allée, l’équipe concernée et ce que la file traverse : local de pause, bureau, marchandise emballée. Le **responsable de site** transmet au service chargé de l’hygiène, et le traitement se cale entre deux rotations de personnel.',
        photo: photoVille('gennevilliers', 'port.jpg', 'Vue aérienne des darses, des entrepôts, des cuves et des conteneurs du port de Gennevilliers, avec des immeubles à l’arrière-plan', 'Le **port de Gennevilliers** : à cette échelle, un signalement utile donne une allée, un local et une heure.', 'David.Monniaux', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Port_de_Gennevilliers_P1190109.jpg'),
      },
      {
        nom: 'La halle du marché : le gestionnaire et le commerçant',
        texte: 'Briques à losanges, grandes verrières, portes rouges, et les rails du tramway au ras du trottoir : la halle a de l’allure. Sous un toit partagé, chaque étal a son exploitant et le bâtiment a son gestionnaire. Le commerçant protège ses denrées et note l’endroit ; le **gestionnaire du marché** regarde le sol, les murs et les portes. Si l’un prévient sans l’autre, on traite un comptoir pendant que la file passe derrière.',
        photo: photoVille('gennevilliers', 'marche-couvert.jpg', 'Halle de marché en briques à losanges avec verrières cintrées et portes rouges, le long des rails du tramway à Gennevilliers', 'Le **marché couvert** : l’étal concerne le commerçant, le bâtiment concerne le gestionnaire. Prévenez les deux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Couvert_-_Gennevilliers_(FR92)_-_2026-10-13_-_1.jpg'),
      },
      {
        nom: 'La rue Félicie : le propriétaire, puis le voisin',
        texte: 'Toit de tuiles, volets bleus et bruns, vaste portail de bois donnant sur des pavés : cette maison basse touche directement la suivante. Dans une bâtisse de ce type, on pense aux bois exposés à la pluie et au bas des grandes portes. L’Insee ne recense que **1 582 maisons** à Gennevilliers. Propriétaire occupant, vous décidez seul ; mais un mot au **voisin mitoyen** permet de savoir si la file continue de son côté.',
        photo: photoVille('gennevilliers', 'maison-rue-felicie.jpg', 'Maison basse à toit de tuiles rouges, volets bleus et bruns et haut portail de bois, rue Félicie à Gennevilliers', 'La **rue Félicie** : un portail de bois, un mur mitoyen, et un voisin qui a peut-être vu la même file.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_26_Rue_F%C3%A9licie_-_Gennevilliers_(FR92)_-_2026-10-13_-_1.jpg'),
      },
      {
        nom: 'La cité rouge : le gardien ou l’agence du bailleur',
        texte: 'Des coursives superposées, des panneaux brun-rouge, une allée bordée d’arbustes : la photo montre un très grand immeuble au moment de sa transformation. Dans une résidence de cette ampleur, le **gardien** ou l’agence du bailleur centralise les messages. Bâtiment, escalier, étage, pièce : quatre mots suffisent à placer votre logement sur leur plan. Si trois personnes du même escalier les donnent, le bailleur voit aussitôt quelle partie de l’immeuble il faut faire examiner, et le technicien sait par où commencer.',
        photo: photoVille('gennevilliers', 'cite-rouge-renovation.jpg', 'Grand immeuble à coursives et panneaux brun-rouge, au bout d’une allée bordée d’arbustes, cité rouge à Gennevilliers', 'La **cité rouge** en transformation : dans un grand immeuble, bâtiment, escalier et étage valent mieux qu’un long récit.', 'Basile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:D%C3%A9molition_partielle_de_la_cit%C3%A9_rouge_-_HLM_de_Gennevilliers.JPG'),
      },
      {
        nom: 'L’avenue Chandon : le syndic',
        texte: 'Une laverie, des immeubles de brique, un pavillon derrière sa clôture verte, une haute tour au fond : l’avenue Chandon résume la ville en un coup d’œil. Au rez-de-chaussée d’une copropriété, le commerce est chez lui, mais le mur ne lui appartient pas. Quand la file longe un trottoir puis entre par un soubassement, c’est au **syndic** de regarder la façade, et au commerçant de surveiller sa réserve. Chacun écrit à l’autre, et l’on gagne du temps.',
        photo: photoVille('gennevilliers', 'avenue-chandon.jpg', 'Laverie, immeubles de brique, pavillon à clôture verte et haute tour le long de l’avenue Chandon à Gennevilliers', 'L’**avenue Chandon** : boutiques, copropriétés et pavillons s’y côtoient, et chacun relève d’un interlocuteur différent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Chandon_-_Gennevilliers_(FR92)_-_2024-04-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Gennevilliers : quels mots employer pour décrire les quatre espèces ?',
    intro: 'Votre interlocuteur n’a pas l’insecte sous les yeux. Une taille, une couleur et un lieu lui suffisent pour savoir s’il doit appeler un menuisier, réunir les voisins ou simplement ajouter un joint.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**À écrire : « brun-noir, 3 à 5 mm, en file depuis la fenêtre ».** Ces quelques mots orientent vers l’extérieur, où niche habituellement sa colonie, autour d’une reine qui peut vivre une vingtaine d’années. Précisez ce qu’il y a derrière la fenêtre : pelouse, jardinière, cour. Le destinataire comprendra que l’on cherche un passage à fermer plutôt qu’un nid sous l’évier.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un signalement gennevillois, indiquez toujours ce qui se trouve derrière la fenêtre.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**À écrire : « jaune pâle, à peine visible, salle de bains, même en hiver ».** Un gestionnaire averti réagira aussitôt : cette fourmi de 1,5 à 2,5 mm vit dans les immeubles, les résidences et les hôpitaux chauffés. Elle concerne l’étage, parfois davantage. Ajoutez les noms des voisins qui en ont vu, avec leur accord, et rappelez que personne ne doit pulvériser en attendant.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence gennevilloise chauffée, un signalement isolé ne suffit pas, il faut interroger l’étage.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**À écrire : « grande, sombre, plus de 7 mm, sciure sous le bois ».** Le mot **sciure** fait toute la différence. Il indique un bois humide ou abîmé que l’insecte creuse, donc une réparation à prévoir en plus du traitement. Parlez aussi de l’eau : gouttière, infiltration, peinture qui cloque. Le bailleur préviendra ainsi le bon corps de métier dès le départ.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sur un vieux portail gennevillois, le mot à ne pas oublier dans le message est « sciure ».' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**À écrire, si elle entre : « petite, brun foncé, sable entre les dalles, seuil de l’entrée ».** Sous les pelouses, les pavés et les dalles, elle est chez elle, et nul n’a besoin d’en être averti. Dès qu’elle franchit une porte, décrivez le sol plutôt que l’insecte : dalle qui bouge, joint absent, barre de seuil descellée. C’est là que se trouve la solution.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : tant qu’elle vit sous les pavés d’une cour gennevilloise, aucun message à envoyer.' },
      },
    ],
  },
  local: {
    titre: 'Signaler des fourmis à Gennevilliers : le bon message, au bon moment, à la bonne personne',
    paras: [
      '**Le bon message tient en cinq lignes.** Où : bâtiment, étage, pièce. Quoi : taille, couleur, présence d’ailes ou de sciure. Depuis quand. Ce qui a été fait, y compris les produits utilisés. Ce que vous demandez : une visite, une identification, un traitement. Laissez de côté la colère et les suppositions sur le ménage du voisin ; elles rallongent la lecture et ne disent rien de la fourmi. Une photo jointe remplace avantageusement les adjectifs, surtout si une pièce de monnaie y figure.',
      '**Le bon moment, c’est la file, pas la fourmi.** Une ouvrière seule n’appelle pas de courrier. Quand une colonne se reforme deux jours de suite au même endroit, écrivez. L’université du Kentucky recommande de remonter la piste jusqu’à l’entrée : indiquez ce point si vous l’avez trouvé. Dans un logement que l’on occupe depuis longtemps, l’habitude émousse le regard, et la file de mars finit par sembler ordinaire. Mieux vaut un message en avril qu’un soupir en juillet.',
      '**La bonne personne dépend du mur.** Un évier mal joint, un placard : c’est votre logement. Une gaine, un palier, un local à poubelles : c’est l’immeuble. Une pelouse au pied du bâtiment : c’est le gestionnaire des abords, et seulement si les fourmis entrent. L’université du Kentucky rappelle en effet qu’au jardin elles aèrent le sol et recyclent les débris. Une carte des responsabilités vaut parfois mieux qu’une bombe.',
      '**Et la réponse ?** Gardez une trace de chaque envoi. Relancez avec le même objet, en ajoutant ce qui a changé : une deuxième pièce touchée, un voisin concerné, une sciure apparue sous une plinthe. Si votre interlocuteur propose de déposer un aérosol dans chaque logement, transmettez-lui la remarque de l’université de Californie : ces produits tuent les ouvrières visibles sans atteindre le nid. Pour le convaincre avec de meilleurs arguments, faites-lui lire notre article sur [la vie des fourmis et leur reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Gennevilliers (92230) : du signalement à la réponse',
    etapes: [
      { t: 'Votre message devient un devis', x: 'Envoyez vos cinq lignes et une photo par WhatsApp. Si vous décidez, vous recevez un devis gratuit ; si vous n’êtes pas décideur, vous pouvez le transmettre tel quel. Le prix débute à **120 € TTC** pour un appartement. Maison, entrepôt, commerce ou immeuble : tout est chiffré sur devis ([consulter les tarifs](/tarifs/fourmis)).' },
      { t: 'Le terrain confirme', x: 'Le technicien se présente à la personne qui a vu les fourmis, pas seulement à celle qui a signé. Il lui fait montrer la file, identifie l’espèce et cherche le nid. Les autres logements ou locaux cités dans le signalement sont examinés avec l’accord de leurs occupants.' },
      { t: 'La colonie reçoit l’appât', x: 'Un **gel professionnel** adapté est posé discrètement sur le passage des ouvrières. Elles le partagent dans la fourmilière, reine comprise. Un nid accessible, dans un bois ou sous une bordure, est traité directement. Seul un technicien titulaire du **Certibiocide** s’en charge.' },
      { t: 'Chacun est informé', x: 'Occupant et décideur savent ce qui a été posé, où, et quoi éviter. L’effet se constate en général sous **48 h** ; il faut parfois plusieurs semaines pour la colonie entière. Contrôle, second passage si besoin, colmatage des accès repérés, attestation, et **un an** de garantie sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Gennevilliers (92230) : cinq messages types et la réponse à leur donner',
    cas: [
      { t: '« Elles sont revenues, faites quelque chose »', x: 'Message type d’un locataire à son gardien, écrit pour l’exemple. Il manque l’étage, la pièce et la couleur. Reformulé, il devient : « Escalier B, 4e, cuisine, file brun-noir depuis la fenêtre depuis lundi. » L’exterminateur sait alors quoi apporter et où commencer.' },
      { t: '« Fourmis au local de pause, équipe du matin »', x: 'Message type d’un chef d’équipe. Il est presque parfait. Ajoutez ce que la file atteint : distributeur, micro-ondes, poubelle. Le traitement est programmé entre deux équipes, et l’affichette « ne rien pulvériser » reste au mur jusqu’au contrôle.' },
      { t: '« Bonjour, en avez-vous aussi ? »', x: 'Message type glissé dans la boîte du pavillon mitoyen. C’est le plus court et l’un des plus utiles. Si le voisin répond oui et désigne la même bordure, une visite commune évite deux recherches séparées.' },
      { t: '« Trois étages concernés, voir liste »', x: 'Message type d’un conseil syndical à son syndic. Une liste avec les pièces et la couleur des insectes oriente vers la pharaon si tout concorde. Le traitement s’organise alors par colonne, avec une date annoncée à chaque occupant.' },
      { t: '« Le bois du portail s’effrite »', x: 'Message type d’un propriétaire de maison ancienne, qui n’a pas encore vu l’insecte. Nous lui demandons de regarder le soir, puis de chercher de la sciure. S’il s’agit de charpentières, nous traitons les galeries avant l’intervention du menuisier.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en HLM ou en location à Gennevilliers : qui doit répondre, qui doit payer ?',
    paras: [
      'Le bailleur, privé ou social, doit remettre un logement décent : c’est l’article 6 de la loi du 6 juillet 1989, et service-public.fr cite l’absence de nuisibles parmi les critères. L’occupant assure de son côté l’entretien ordinaire. Entre les deux, tout se joue sur les faits : une fenêtre qui ne ferme plus, une gaine ouverte, un bois pourri doivent figurer dans votre message.',
      'Pour les parties communes, la désinsectisation entre dans les charges récupérables. Le décideur reste le syndic ou le bailleur. Un locataire qui fait venir un technicien de sa propre initiative risque de garder la note : mieux vaut obtenir une réponse écrite avant de commander. Nous pouvons établir le devis au nom de la personne qui validera.',
      'Votre message reste sans suite ? Renvoyez-le par un moyen qui laisse une preuve, puis demandez conseil à l’**ADIL**, dont l’information est gratuite. Une association de locataires peut aussi regrouper les signalements, et un conciliateur de justice aider à renouer le dialogue. Notre article [nuisibles : qui paie, bailleur, locataire ou copropriété ?](/blog/nuisibles-location-copropriete-qui-paie) donne d’autres exemples.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour traiter des fourmis à Gennevilliers ?', a: 'Un appartement se traite à partir de **120 € TTC**. Une maison, un commerce, un entrepôt ou plusieurs logements reçoivent un devis gratuit. Dites-nous à quel nom l’établir : le vôtre, celui du bailleur, du syndic ou de votre employeur.' },
    { q: 'J’habite en HLM à Gennevilliers : par qui commencer ?', a: 'Par le gardien ou l’agence de votre bailleur. Donnez le bâtiment, l’escalier, l’étage et la pièce, puis la couleur et la taille des fourmis. Demandez comment suivre votre demande. Si l’on vous interroge sur l’espèce, envoyez-nous une photo : nous pourrons vous aider à la nommer.' },
    { q: 'Mon gardien me dit que je suis le seul à en avoir : que répondre ?', a: 'Que cela arrive, et que l’espèce aidera à comprendre pourquoi. Une fourmi noire venue d’une jardinière ne touche parfois qu’un logement. Si les insectes sont jaune pâle, demandez-lui de poser la question aux voisins du dessus, du dessous et de palier, car certains n’osent pas en parler.' },
    { q: 'Je travaille au port et je vois des fourmis dans les vestiaires : à qui le dire ?', a: 'À votre responsable direct, puis au service chargé de l’hygiène ou de l’entretien du site. Indiquez le local, l’heure et ce qui les attire. Évitez de rapporter une bombe de chez vous : sur un lieu de travail, le choix des produits revient à l’employeur.' },
    { q: 'Des palettes ou des cartons peuvent-ils transporter des fourmis ?', a: 'C’est une hypothèse à vérifier, pas une certitude. Si vous voyez des ouvrières sur un emballage, isolez-le, photographiez l’étiquette et l’insecte, puis cherchez une file au sol. Prévenez aussi la personne qui réceptionne, afin qu’elle regarde l’arrivage suivant. Une colonne qui part du mur indique plutôt un passage dans le bâtiment.' },
    { q: 'Le sol sablonneux de Gennevilliers rend-il les fourmis plus présentes ?', a: 'Le sable seul ne permet pas de l’affirmer. La plaine est sablonneuse et plate, c’est exact, mais une fourmi n’entre pas chez vous pour cette raison. Pour votre logement, ce sont les joints, les seuils, les bois humides et la nourriture accessible qui comptent. Un peu de sable rejeté entre deux dalles signale un nid, rien de plus.' },
    { q: 'J’habite un pavillon de la cité-jardin : suis-je libre de traiter mon jardin ?', a: 'Vérifiez d’abord si vous êtes propriétaire ou locataire, puis si le traitement est utile. Au jardin, une colonie peut être laissée en paix. Si elle entre, visez le seuil ou le mur concerné. Locataire, prévenez le bailleur avant toute intervention sur le terrain ou la façade.' },
    { q: 'Mon logement de Chandon-République est récent : dois-je écrire au promoteur ?', a: 'Oui, si vous constatez un défaut, comme un vide autour d’un tuyau ou un joint absent. Les immeubles de ce quartier datent des années 2013 à 2016 : la démarche dépend donc de votre situation, et l’ADIL peut vous renseigner. Pour l’insecte lui-même, commencez par le syndic ou le bailleur.' },
    { q: 'Je tiens un étal au marché : comment protéger mes produits en attendant ?', a: 'Surélevez les caisses, fermez les bacs et nettoyez sous le comptoir après la vente. Signalez la file au gestionnaire de la halle, avec son point de départ. Ne posez aucun insecticide près des denrées, et retirez de la vente ce que les fourmis ont visité. Notre passage se programme en dehors des heures d’ouverture.' },
    { q: 'Mon message au bailleur doit-il mentionner la loi ?', a: 'Ce n’est pas indispensable la première fois. Des faits clairs obtiennent en général une réponse. Si vous devez relancer, vous pouvez rappeler l’obligation de remettre un logement décent, prévue par l’article 6 de la loi du 6 juillet 1989, et demander une date de visite.' },
    { q: 'Mes parents parlent peu français : comment peuvent-ils signaler des fourmis ?', a: 'Avec une photo et trois informations : l’adresse, l’étage, la pièce. Cela suffit pour être compris. Un proche peut écrire à leur place ou nous appeler avec eux. Notez sur une feuille, près de l’évier, qu’il ne faut ni laver la piste ni pulvériser avant la visite.' },
    { q: 'Intervenez-vous sur une péniche habitée ?', a: 'Oui, les péniches habitées font partie des logements que nous traitons. Donnez-nous l’emplacement exact, les conditions d’accès au quai et la présence éventuelle d’animaux. À bord, le bois et l’humidité peuvent se côtoyer : signalez toute sciure, qui peut faire penser à la fourmi charpentière.' },
    { q: 'Une affiche dans le hall est-elle une bonne idée ?', a: 'Oui, si elle reste neutre. Demandez l’accord du gardien ou du syndic, décrivez l’insecte et indiquez à qui répondre, sans citer d’appartement. Ajoutez une consigne : ne pas vaporiser. L’affiche sert à compter les logements touchés, pas à désigner un coupable. Retirez-la une fois le traitement contrôlé, pour que la prochaine soit lue.' },
    { q: 'Que répondre à un voisin qui veut traiter tout l’étage à la bombe ?', a: 'Que cela risque de retarder tout le monde. L’aérosol tue les ouvrières visibles, le nid demeure, et les pistes sont brouillées au moment de poser l’appât. Proposez-lui plutôt d’ajouter son nom au signalement. Deux logements qui parlent d’une seule voix obtiennent plus vite un diagnostic.' },
    { q: 'Combien de jours faut-il pour savoir si le traitement fonctionne ?', a: 'Deux jours environ pour un premier signe, puisque l’effet est en général visible sous **48 h**. Avec un appât, l’université de Californie parle d’un net recul en 5 à 10 jours et de plusieurs semaines pour une colonie entière. Faites part de ce délai à ceux qui attendent un sol vide dès le lendemain.' },
    { q: 'Mes enfants jouent par terre : que faut-il signaler avant votre venue ?', a: 'Leur âge et les pièces où ils passent du temps. Le technicien choisit alors des emplacements hors de leur portée, dans des fentes ou derrière des éléments fixes, et vous les montre avant de partir. À Gennevilliers, 22,4 % des habitants ont moins de quinze ans : c’est donc une précision que nous demandons d’emblée.' },
    { q: 'Les fourmis volantes doivent-elles être signalées tout de suite ?', a: 'Oui, si elles sortent d’un mur ou d’un plancher à l’intérieur. Précisez la pièce et le point de sortie. Dehors, un vol au-dessus d’une pelouse ne demande rien. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) vous aide à faire la différence avant d’alerter l’immeuble.' },
    { q: 'Peut-on vous appeler en urgence sans l’accord du propriétaire ?', a: 'Oui, pour décrire la situation et recevoir un premier conseil au **07 68 07 72 19**, soir et week-end compris. Pour une intervention, celui qui commande est en règle générale celui qui paie. Essayez donc de joindre le bailleur ou le syndic en parallèle, et gardez la trace de cet essai.' },
    { q: 'À qui signaler un retour pendant l’année de garantie ?', a: 'À nous et à la personne qui a commandé le traitement. Rappelez la date de l’intervention, la pièce et joignez une photo. La garantie d’un an porte sur les zones traitées : si la file y réapparaît, nous revenons contrôler et compléter.' },
    { q: 'Quelles communes voisines de Gennevilliers desservez-vous pour les fourmis ?', a: 'Toutes celles qui l’entourent. [Asnières-sur-Seine](/fourmis/asnieres-sur-seine) et [Colombes](/fourmis/colombes) la touchent par la terre, [Épinay-sur-Seine](/fourmis/epinay-sur-seine) lui fait face de l’autre côté du fleuve. Nous allons aussi à Villeneuve-la-Garenne, Argenteuil, L’Île-Saint-Denis et Saint-Ouen-sur-Seine.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_GEN,
    WIKI_GEN,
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
      titre: 'Se débarrasser des fourmis à Gennevilliers (92230) : le carnet d’adresses en 7 lignes',
      points: [
        '**Chez vous, propriétaire** : vous décidez, une photo suffit pour un devis.',
        '**Chez vous, locataire** : le bailleur ou son agence, par écrit.',
        '**Sur le palier ou à la cave** : le gardien, le syndic ou le bailleur social.',
        '**Au travail** : le responsable de site, puis le service d’hygiène.',
        '**Chez le voisin mitoyen** : un mot poli, une question, une date.',
        '**Chez nous** : 07 68 07 72 19, appartement dès 120 € TTC, le reste sur devis ([tarifs fourmis](/tarifs/fourmis)).',
        '**Dans vos papiers** : attestation d’intervention et garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Un argument pèse plus lourd avec sa référence. Logements et ménages : Insee. Port et quartiers : encyclopédie. Appât, calfeutrage et fumigènes : universités américaines. Vous pouvez reprendre ces liens, réunis après les questions, dans votre propre courrier.',
    interventionNote: 'Vous ne savez pas nommer l’insecte ? L’outil [identifier un nuisible](/identifier-nuisible) vous donne les mots à reprendre dans votre message. Pour connaître notre façon de travailler, lisez la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Gennevilliers : ce que vous pouvez annoncer à vos voisins',
      intro: 'Un traitement réussit mieux quand chacun sait ce qui va se passer. Voici cinq phrases simples à faire circuler avant notre venue.',
      items: [
        { t: '« On pose un gel, pas un gaz »', x: 'De petits points d’appât adaptés à l’espèce, glissés sur la piste. Les ouvrières les rapportent à la reine : c’est ce qui permet l’élimination de la colonie.' },
        { t: '« On traite le nid s’il se laisse atteindre »', x: 'Bordure, jardinière, pièce de bois : le technicien intervient directement sur la fourmilière lorsque l’accès existe, sans casser de mur.' },
        { t: '« On ne lave pas la piste »', x: 'Le reste de la pièce s’entretient normalement. Seule la bande indiquée par le technicien doit rester telle quelle pendant que l’appât agit.' },
        { t: '« On garde les bombes au placard »', x: 'Aérosols et fumigènes n’atteignent pas les insectes cachés. Un seul logement qui pulvérise peut gêner le travail fait chez les autres.' },
        { t: '« On rebouche à la fin »', x: 'Tuyaux, câbles, seuils : les accès repérés sont colmatés quand la circulation a cessé. Le reste est noté pour le bailleur ou le syndic.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Gennevilliers : une société de désinsectisation qui parle à chacun',
      items: [
        { t: 'À celui qui voit', x: 'Son récit guide la recherche : l’heure, le trajet, la pièce, les essais déjà faits.' },
        { t: 'À celui qui décide', x: 'Un devis gratuit, lisible, avec l’espèce présumée et les zones prévues.' },
        { t: 'À celui qui travaille', x: 'Des passages en soirée ou le week-end, pour ne pas bloquer une équipe ou un commerce.' },
        { t: 'À celui qui s’inquiète', x: 'Des emplacements montrés un par un, et des consignes simples pour les enfants et les animaux.' },
        { t: 'À celui qui contrôle', x: 'Une attestation remise après intervention, à classer avec les documents d’hygiène ou de gestion.' },
        { t: 'Aux curieux, rien', x: 'Un véhicule banalisé, sur demande, garde l’affaire entre vous et nous.' },
      ],
    },
    attente: {
      titre: 'Message envoyé, et après ? Les bons réflexes à Gennevilliers avant le technicien',
      faire: [
        'Conserver une **copie** du signalement et de la réponse.',
        'Demander aux **voisins directs** ce qu’ils ont vu.',
        'Fermer hermétiquement **riz, sucre et gâteaux**.',
        'Libérer l’accès au **point de sortie** des fourmis.',
        'Prévenir le technicien d’un **digicode** ou d’un badge.',
      ],
      eviter: [
        'Accuser un **appartement** sans avoir suivi la file.',
        'Envoyer **dix messages** différents au lieu d’un seul, complété.',
        'Déplacer le **distributeur** ou l’électroménager seul.',
        'Laver la zone à la **javel** la veille du rendez-vous.',
        'Boucher la **gaine commune** avec du papier ou du plastique.',
      ],
      note: 'Une file dans la cuisine en attendant la réponse ? Les gestes utiles sont dans notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Le prix se discute avec celui qui commande, sur des éléments vérifiables : espèce, nombre de pièces ou de logements, accès au nid. En appartement, comptez dès 120 € TTC. Pour une maison, un entrepôt ou une résidence, le devis est gratuit.',
    garantie: {
      titre: 'Garantie fourmis à Gennevilliers : un an, et un signalement pour la faire jouer',
      paras: [
        'Rangez l’attestation là où tout le monde la trouvera : dossier du logement, classeur du gardien, bureau du responsable. Elle porte la date du traitement. Durant les douze mois suivants, une file qui revient dans une zone traitée nous ramène sur place, pour comprendre puis compléter.',
        'Précisez dans votre message s’il s’agit du même endroit et de la même couleur de fourmi. Une nouvelle pièce ou une autre espèce demande un examen à part. Un joint absent, un bois mouillé ou une porte qui ferme mal se signalent, eux, au propriétaire du mur, car aucune garantie contre les fourmis ne remplace une réparation.',
      ],
    },
    pros: {
      titre: 'Port, hôtels, commerces, résidences de Gennevilliers : organiser la remontée d’information',
      intro: 'L’Insee recense dans la commune **11 hôtels** et 1 135 chambres, et le port regroupe environ 275 entreprises. Dans ces lieux de passage, la première fourmi est vue par quelqu’un qui n’a pas le carnet de commandes.',
      items: [
        { t: 'Entrepôts et ateliers', x: 'Désignez un référent par équipe et un plan où cocher l’endroit. Locaux de pause, bureaux et réserves sont traités entre deux postes de travail.' },
        { t: 'Hôtels', x: 'Une fiche à la lingerie, avec le numéro de chambre et la pièce. Le personnel d’étage la remplit, la réception bloque la chambre, nous examinons aussi celles d’à côté.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Celui qui ouvre note, celui qui ferme vérifie. L’attestation complète les preuves attendues au titre du règlement (CE) 852/2004.' },
        { t: 'Bailleurs, foyers et copropriétés', x: 'Un tableau unique par escalier, sans nom affiché, rend visible une colonne touchée. Le traitement des logements et des communs suit le même calendrier.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Gennevilliers : cinq petites demandes à faire avant le printemps',
      items: [
        { t: 'Au bailleur : les joints', x: 'Demandez la reprise des fenêtres et des tuyaux qui laissent un jour. L’université du Kentucky conseille justement de les calfeutrer.' },
        { t: 'Au jardinier : une bande nue', x: 'Paillage et arbustes à distance des façades, selon le conseil de l’université de Californie.' },
        { t: 'À la famille : le couvercle', x: 'Une boîte fermée par aliment sucré, et la gamelle du chat relevée après le repas.' },
        { t: 'À l’équipe : la dernière poubelle', x: 'Celle du local de pause sort chaque soir, même un vendredi, même presque vide.' },
        { t: 'À vous-même : un rappel', x: 'Un tour des seuils et du dessous d’évier noté au calendrier, à la fin de l’hiver.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Gennevilliers (92230) : quand appeler avant d’écrire',
      paras: [
        'Des ailés dans une chambre, une colonne sur des denrées, un nourrisson dans la pièce : ici, on téléphone d’abord. Le **07 68 07 72 19** répond tous les jours, soirées comprises. Dites en une phrase où vous êtes, ce que vous voyez et qui peut décider. L’**urgence** ne vous dispense pas de prévenir le bailleur ou l’employeur, mais ce message peut suivre l’appel.',
        'En attendant, éloignez les personnes fragiles et les aliments, puis laissez la piste visible. Un **exterminateur** qui trouve la file en place n’a pas besoin d’un long rapport : elle lui parle directement.',
      ],
    },
    mairieNote: 'La mairie de Gennevilliers n’est pas le premier destinataire pour des fourmis dans un logement : écrivez d’abord au bailleur ou au syndic. Elle peut en revanche vous orienter si l’habitat se dégrade et que vos relances écrites restent sans réponse.',
  },
}

export default fiche
