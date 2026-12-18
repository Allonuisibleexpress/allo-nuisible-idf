// Fourmis à Alfortville : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/alfortville.txt (extrait Wikipédia).
// Voisines (Wikipédia, Localisation) : Charenton-le-Pont (Marne, nord), Maisons-Alfort (voie ferrée, est),
// Choisy-le-Roi et Créteil (A86, sud), Vitry-sur-Seine et Ivry-sur-Seine (Seine, ouest).
// Photos choisies hors de celles des pages cafards, souris et puces d’Alfortville.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94002', 'Alfortville')
const WIKI_VILLE = wiki('Alfortville', 'confluent, limites communales, plaine basse, crues de 1876 et 1910, zone inondable, logement en 2020, propriétaires, anciens marais, quartiers prioritaires, commerces du centre, zone d’activités du sud, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'À Alfortville, plus de huit logements sur dix sont des appartements, serrés entre la Seine et la Marne. Fourmis noires montées d’une pelouse jusqu’à un rez-de-chaussée, ouvrières blondes dans un immeuble chauffé en plein hiver, grosses fourmis sombres dans le bois d’une pergola : nous mettons un nom sur l’espèce, remontons sa file, puis visons la reine avec un gel choisi pour elle.',
  societe: {
    titre: 'Société de désinsectisation à Alfortville (94140) : des fourmis sur une étroite bande de terre entre deux rivières',
    paras: [
      'L’Insee recense **45 531 habitants** à Alfortville pour **3,67 km²**, soit **12 401 habitants au km²** (geo.api.gouv.fr). D’après Wikipédia, la commune occupe une plaine basse et plate là où la Marne se jette dans la Seine. Elle est bornée de tous côtés par des lignes franches : une rivière au nord, le remblai du chemin de fer Paris-Lyon à l’est, l’autoroute A86 au sud, le fleuve à l’ouest. Pour une colonie de fourmis, cela donne une ville dense, aux immeubles rapprochés, ourlée de quais, de berges et de squares où la terre reste à nu.',
      'En 2020, toujours selon Wikipédia, **85,4 %** des logements étaient des appartements et **10,8 %** des maisons. Dans un immeuble, une fourmi n’arrive pas dans votre cuisine par hasard : elle longe une gaine, un passage de tuyau, une plinthe décollée, et peut venir de chez le voisin, d’une jardinière de balcon ou du gazon au pied de la façade. Notre **société de désinsectisation** se demande donc d’abord d’où elles viennent, avant de sortir le moindre produit.',
      'Nous partons de **Saint-Maurice**, toute proche, chaque jour de la semaine, le soir et le dimanche aussi. Dans la commune, nous intervenons également contre les [cafards](/cafards/alfortville), les [punaises de lit](/punaises-de-lit/alfortville), les [puces](/puces/alfortville), les [souris](/souris/alfortville) et les [nids de guêpes](/destruction-nid-guepes/alfortville), ainsi que pour la [dératisation à Alfortville](/deratisation/alfortville).',
    ],
  },
  chiffres: [
    { valeur: '85,4 %', texte: 'des logements étaient des appartements en 2020 d’après Wikipédia. Dans ce bâti, la pharaon des immeubles chauffés et la fourmi noire montée du gazon réclament deux traitements distincts.', source: WIKI_VILLE },
    { valeur: '12 401 hab/km²', texte: 'à Alfortville selon l’Insee : une colonie installée au pied d’une résidence a plusieurs logements à portée de piste, par les joints, les gaines et les fenêtres basses.', source: GEO },
    { valeur: '15 000', texte: 'fourmis au plus dans une colonie de fourmi noire des jardins, et 5 000 au moins selon la saison. Celles qui traversent votre évier ne sont qu’une poignée d’éclaireuses : le gros de la troupe reste caché, autour de la reine.', source: WIKI_LASIUS },
    { valeur: '2,5 mm', texte: 'au maximum pour une ouvrière de pharaon, qui descend jusqu’à 1,5 mm. Jaune pâle, elle se fond dans un carrelage clair et ne quitte pas les bâtiments chauffés : une file qui tient bon en hiver, en étage, doit la faire soupçonner.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Alfortville : quai pavé, pergola, cimetière, résidences de brique et immeubles à balcons',
    intro: 'Inutile de connaître le nom du quartier pour deviner l’espèce : il suffit de regarder le sol, le bois et l’étage où l’on vit. Les cinq lieux photographiés ci-dessous, tous à Alfortville, illustrent chacun une situation que nous savons lire.',
    zones: [
      {
        nom: 'Le quai pavé de la Seine, face à Vitry et Ivry',
        texte: 'À l’ouest, le fleuve sépare Alfortville de Vitry-sur-Seine et d’Ivry-sur-Seine ; la RD 38 le longe à partir du pont d’Ivry (Wikipédia). Sur les quais, pavés, bordures et pieds d’arbres offrent à la fourmi des gazons des milliers de joints où creuser : de petits cônes de sable fin entre deux pavés trahissent une colonie. Là, elle ne gêne personne. Elle devient un sujet quand une maison ou un logement de plain-pied ouvre directement sur le trottoir, avec un bas de porte qui ne joint plus.',
        photo: photoVille('alfortville', 'seine-quai-pierre-cosmi.jpg', 'La Seine et un pont vus depuis le quai pavé d’Alfortville', 'Le **quai pavé** au bord de la Seine : sous les joints, la fourmi des gazons creuse et remonte un sable fin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Seine_pr%C3%A8s_Quai_Pierre_Cosmi_Alfortville_1.jpg'),
      },
      {
        nom: 'Une pergola de bois au square Camélinat',
        texte: 'Au **square Camélinat**, une pergola en bois disparaît sous les plantes grimpantes. Un bois d’extérieur qui reste à l’ombre et garde l’humidité vieillit plus vite, et c’est exactement ce que guette la fourmi charpentière : sans s’en nourrir, elle y taille ses loges quand il est mouillé ou déjà abîmé (université du Kentucky). Chez vous, la même logique vaut pour une tonnelle, un claustra, un abri de jardin ou un poteau de clôture planté dans la terre. Une sciure fine au pied du bois, avec de grosses fourmis sombres qui vont et viennent, appelle une photo.',
        photo: photoVille('alfortville', 'square-camelinat.jpg', 'Une pergola en bois couverte de plantes grimpantes au square Camélinat à Alfortville', 'La **pergola du square Camélinat** : un bois d’extérieur ombragé et humide, le décor où guetter la charpentière.', 'Citoyennedu94', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Cam%C3%A9linat_-_Alfortville_-_France.jpg'),
      },
      {
        nom: 'Le cimetière : allées, rocaille et haies taillées',
        texte: 'Le **cimetière d’Alfortville** aligne allées, haies taillées et rocailles, avec des résidences en arrière-plan. Sous une pierre posée sur la terre, la fourmi noire des jardins trouve un abri tiède et humide où loger son couvain. Ici, rien à faire : les fourmis brassent la terre et font disparaître les débris, rappelle l’université du Kentucky. Chez un particulier, en revanche, une rocaille, une bordure de pierres ou un bac posé contre un mur peut abriter le nid d’où part la file qui traverse la cuisine.',
        photo: photoVille('alfortville', 'rocaille-cimetiere.jpg', 'Une allée, une rocaille et des haies taillées dans le cimetière d’Alfortville, des résidences au fond', 'Allées et **rocaille du cimetière** : sous une pierre posée sur la terre, une colonie de fourmis noires trouve de quoi s’abriter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_Alfortville_4.jpg'),
      },
      {
        nom: 'Brique et meulière : la résidence du square Véron',
        texte: 'Au **square Véron**, une résidence de brique et de meulière s’ouvre sur une pelouse bordée d’une haie. C’est le cas type du rez-de-chaussée sur gazon : la colonie vit dehors, dans la pelouse ou sous un dallage, et ses éclaireuses trouvent la fenêtre basse, la grille d’aération ou le joint fatigué d’un seuil. Au printemps, la file s’allonge vers les placards. Un traitement de toute la pelouse ne servirait à rien : le gel se pose sur le passage et au seuil, puis l’ouverture se calfeutre.',
        photo: photoVille('alfortville', 'residence-square-veron.jpg', 'La résidence de brique et de meulière du square Véron, avec sa haie et sa pelouse, à Alfortville', 'La **résidence du square Véron**, brique, meulière et pelouse : au rez-de-chaussée, la fourmi noire entre depuis le gazon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_V%C3%A9ron_-_Alfortville_(FR94)_-_2021-03-23_-_1.jpg'),
      },
      {
        nom: 'L’allée Michel-Ange et ses immeubles à balcons',
        texte: 'Le long de l’**allée Michel-Ange**, les façades alignent leurs balcons. Deux scénarios s’y croisent. Une file de fourmis noires au quatrième étage part en général d’une jardinière ou d’un bac, où une petite colonie a pu s’installer dans la terre. Des ouvrières minuscules et blondes, elles, ne viennent pas de dehors : la pharaon s’installe à demeure dans les immeubles chauffés, se cache dans les cloisons et voyage de palier en palier. La première se règle chez vous ; la seconde demande en général une action coordonnée à l’échelle de l’immeuble.',
        photo: photoVille('alfortville', 'allee-michel-ange.jpg', 'L’allée Michel-Ange entre des immeubles à balcons à Alfortville', 'Les **balcons de l’allée Michel-Ange** : en étage, une fourmi noire vient d’une jardinière, une fourmi blonde vient du bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Michel_Ange_-_Alfortville_(FR94)_-_2021-03-09_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à reconnaître à Alfortville, du quai au dernier étage',
    intro: 'Les fourmis que l’on croise à Alfortville n’ont ni le même nid ni le même menu, et un gel qui plaît à l’une peut laisser l’autre indifférente. Posez-en une près d’une règle, regardez sa teinte et le lieu de son passage : ces trois indices nous suffisent en général.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Sombre, longue de **3 à 5 mm**. Selon la saison, une colonie rassemble entre **5 000 et 15 000** fourmis, et sa reine tient **une vingtaine d’années** (28 ans et 8 mois pour la doyenne connue, en laboratoire). Elle loge sous terre : gazon de pied d’immeuble, massif, bac, dessous d’une dalle ou d’une pierre. Au printemps, ses colonnes régulières filent vers le sucre, le miel, les fruits. C’est la fourmi des rez-de-chaussée et des maisons avec cour.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des pelouses de résidence, des cours et des rez-de-chaussée alfortvillais.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Une ouvrière blonde, entre **1,5 et 2,5 mm**, que l’on prend pour une poussière. Elle ne connaît pas l’hiver : on la trouve dans les **bâtiments chauffés** (immeubles, résidences, hôpitaux), cachée dans les cloisons, les gaines techniques, près des arrivées d’eau. Dans une ville d’appartements comme Alfortville, c’est l’espèce à envisager dès qu’une piste persiste en décembre dans les étages. Un aérosol ne touche pas son nid ; un gel adapté, déposé dans chaque logement concerné, y parvient.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : minuscule et blonde, elle suit les gaines des immeubles chauffés, jamais les pelouses.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrière de **7 à 15 mm**, reine proche de **19 mm** : on ne la confond avec aucune autre. Elle évide un **bois mouillé ou déjà dégradé** pour y loger sa colonie et laisse tomber une sciure fine. Ses ailés s’envolent surtout en **mai et juin**, quelquefois jusqu’en août. Dans une ville que les crues ont marquée, nous la cherchons dans les boiseries basses des maisons anciennes, les vérandas, les pergolas et les abris de jardin.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : à Alfortville, elle désigne un bois resté mouillé, pergola, plancher bas ou appui de fenêtre.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite, **brun foncé**, elle vit sous les pelouses, les **dalles** et les **pavés**. Ses galeries courent entre les joints et sous les surfaces tassées, d’où les monticules de sable fin sur les allées. Quais, cours pavées et terrasses dallées lui conviennent. Elle ne nous concerne que lorsqu’elle se glisse sous une porte-fenêtre ou une porte de plain-pied.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : elle creuse sous les pavés des quais et des cours, et ne gêne qu’au seuil des logements.' },
      },
    ],
  },
  local: {
    titre: 'Alfortville côté fourmis : anciens marais, crues, locataires et commerces de quartier',
    paras: [
      'Avant d’être une commune, raconte Wikipédia, ce coin n’offrait que des friches noyées à chaque montée des eaux, et son extrémité sud était faite de broussailles et de marécages. Entre les deux guerres, des familles arméniennes réfugiées ont aidé à drainer les rives du fleuve, puis y ont construit. Il en reste un bâti très mêlé : maisons anciennes, cités ouvrières de brique, immeubles de toutes les époques. Une vieille maison n’attire pas les fourmis en soi ; ce sont ses bois exposés, ses seuils usés et ses fissures qui leur ouvrent la porte.',
      'Après les inondations de 1876 est venue la grande crue de 1910, la plus importante. Lors d’une crue hors norme, l’eau pourrait couvrir **98 %** du sol communal, et les plans de prévention adoptés dans les années 2010 rangent toute la ville en zone inondable (Wikipédia). Pour les fourmis, l’eau compte par ce qu’elle laisse : un plancher bas, une poutre de cave, un pied de véranda ou un dormant de porte déjà trempé reste un bois fragile, le terrain de la charpentière. Dans une maison, nous sondons ces bois et disons ce qu’il faut assécher ou changer.',
      'Wikipédia indique aussi que **30,6 %** des Alfortvillais possédaient leur logement en 2020, quand la moyenne du département atteignait 44,8 %. La question « qui paie ? » arrive donc vite dans la conversation. Notre attestation nomme l’espèce, liste les pièces traitées et les ouvertures repérées : de quoi écrire à un propriétaire, une agence ou un syndic ([qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
      'Côté commerces, le centre-ville réunit boulangeries, boucheries, poissonnier, chocolatiers et charcuterie : sucre, gras et protéines attirent toutes les espèces, et le règlement (CE) 852/2004 oblige ces exploitants à tenir les nuisibles à distance. Un commerce de bouche qui voit une piste derrière son comptoir gagne à agir avant le contrôle d’hygiène. Quant au climat, Météo-France le dit océanique altéré, à l’hiver froid : dehors, les colonies s’engourdissent ; dans un logement chauffé, rien ne s’arrête.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Alfortville (94140) : quatre temps, de la photo à la garantie',
    etapes: [
      { t: 'Une photo pour nommer l’espèce', x: 'Photographiez une fourmi à côté d’une pièce ou d’une règle, avec l’endroit où elle passe. Nous reconnaissons la fourmi noire, la pharaon, la charpentière ou la fourmi des gazons et annonçons le tarif : à partir de **120 € TTC** en appartement, sur devis ailleurs ([tarifs du traitement anti-fourmis](/tarifs/fourmis)).' },
      { t: 'Remonter la file', x: 'Chez vous, le technicien suit la colonne à l’envers jusqu’à sa brèche : joint de carrelage, plinthe décollée, canalisation, boîtier électrique, bas de fenêtre. En rez-de-chaussée, il continue dehors jusqu’au massif, au gazon ou à la dalle qui cache le nid ; en étage, il inspecte balcons, gaines et paliers.' },
      { t: 'Le gel qui remonte jusqu’à la reine', x: 'Un **gel appât professionnel adapté à l’espèce** est déposé en gouttelettes le long du passage. Les fourmis l’emportent et le distribuent au nid, reine comprise. Un nid accessible, sous une dalle, dans un bac ou dans une boiserie, reçoit en plus un traitement localisé. Nos techniciens sont certifiés **Certibiocide**.' },
      { t: 'Fermer, vérifier, garantir', x: 'Chaque brèche est bouchée ou signalée pour réparation. Le résultat apparaît en général sous **48 h**, même si la colonie entière met parfois plusieurs semaines à disparaître. Contrôle, second passage si besoin, **garantie 1 an** et attestation pour bailleur, syndic ou service d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Alfortville (94140) : cinq appels types et nos réponses',
    cas: [
      { t: 'Une file noire au rez-de-chaussée, côté pelouse', x: 'Chaque après-midi, des fourmis franchissent la porte-fenêtre et filent vers la poubelle. Le nid est dans le gazon. Gel sur leur trajet et au seuil, joint refait, et nous vous montrons le massif ou le bac qui sert de relais.' },
      { t: 'Des fourmis blondes au sixième étage, en plein hiver', x: 'Elles sortent autour de l’évier, d’un radiateur ou d’une prise, et reviennent malgré deux aérosols. C’est le profil de la pharaon. Traitement au gel seulement, aucun spray, et une note pour le syndic si les voisins en voient aussi : un appartement traité isolément ne suffit pas toujours.' },
      { t: 'Un comptoir de boulangerie envahi avant l’ouverture', x: 'Une colonne longe le plan de travail jusqu’à la réserve de sucre. Notre exterminateur passe avant l’ouverture, en véhicule banalisé sur demande, place les appâts loin des denrées et remet une attestation qui répond au règlement (CE) 852/2004.' },
      { t: 'De la sciure sous la pergola ou la véranda', x: 'Un petit tas de copeaux au pied d’un poteau, de grosses fourmis sombres qui y entrent : la charpentière a trouvé un bois trempé. Traitement de la boiserie, puis recherche de l’origine de l’eau (gouttière, grimpantes, bois en contact avec la terre) : sans cela, elle reviendra.' },
      { t: 'Des fourmis dans un entrepôt de la zone d’activités du sud', x: 'Wikipédia décrit, à l’extrême sud de la ville, une vaste zone vouée aux entreprises : centre de tri, entrepôts, résidence hôtelière. Sur un quai de chargement ou dans une salle de pause, une piste suit les miettes et les boissons sucrées. Identification, passage hors activité, compte rendu écrit.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Alfortville : qui règle le traitement, du locataire au syndic ?',
    paras: [
      'Un bailleur doit fournir un logement **décent** : c’est l’article 6 de la loi de 1989 sur les rapports locatifs, et service-public.fr range dans ce critère l’absence d’animaux nuisibles et de parasites. Fourmis déjà présentes à votre arrivée, ou entrées par un défaut du bâti (bois pourri, joints ouverts, seuil disjoint) : la facture revient en principe au **propriétaire**. Prévenez-le par courrier ou par courriel, photos datées à l’appui.',
      'Une invasion née pendant le bail, cantonnée à votre cuisine et liée à l’usage du logement, se rattache plutôt à l’entretien courant, à votre charge. Si plusieurs appartements d’une même résidence sont touchés, comme cela arrive avec la pharaon, ou si la colonne part d’un hall ou d’une gaine, l’intervention d’ensemble incombe au **syndic** ou au **bailleur**, et la désinsectisation des parties communes peut être refacturée dans les charges.',
      'À Chantereine et au Grand Ensemble, les deux quartiers prioritaires de la ville selon Wikipédia, comme dans toute grande résidence, signalez le problème par écrit au gestionnaire et demandez un passage coordonné. Propriétaire d’une maison, vous décidez seul. Commerçant, vous devez pouvoir justifier vos mesures contre les nuisibles : notre attestation y aide.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un traitement anti-fourmis dans un appartement à Alfortville ?', a: '**120 € TTC** au minimum. Maison, cour, commerce ou copropriété : devis gratuit sur photos, envoyé avant tout déplacement ([le détail de nos tarifs](/tarifs/fourmis)).' },
    { q: 'Au sixième étage d’un immeuble à balcons, d’où peuvent venir mes fourmis ?', a: 'Noires et longues de 3 à 5 mm, elles sortent sans doute d’une jardinière, chez vous ou à l’étage du dessous. Minuscules et blondes, elles appartiennent au bâtiment : la pharaon habite les immeubles chauffés et voyage par les gaines. Une photo nous permet de trancher.' },
    { q: 'Je suis en rez-de-chaussée sur pelouse dans une résidence de brique : faut-il traiter la pelouse ?', a: 'Non. La colonie vit dans le gazon ou sous un dallage, et c’est son passage vers votre logement qui pose problème. Le gel est posé sur ce trajet et au seuil, pour être emporté au nid, puis l’ouverture est calfeutrée.' },
    { q: 'Ma maison près des quais a connu des inondations : dois-je craindre la fourmi charpentière ?', a: 'Il faut y penser : elle ne s’installe que dans un bois humide ou dégradé, et une solive de cave ou un pied de porte déjà trempé en fait partie. Le signe : une sciure fine au pied des boiseries et de grosses fourmis sombres de plus d’un demi-centimètre. Envoyez-nous une photo.' },
    { q: 'Locataire à Alfortville, dois-je payer moi-même le traitement des fourmis ?', a: 'Question légitime ici, où moins d’un habitant sur trois possède son logement (Wikipédia). Fourmis déjà là à l’emménagement ou entrées par un défaut du bâtiment : en principe au propriétaire. Apparues ensuite et limitées à chez vous : plutôt à vous. Écrivez au bailleur, photos jointes.' },
    { q: 'Plusieurs voisins de ma résidence à Chantereine ont des fourmis : qui doit organiser le traitement ?', a: 'Le bailleur ou le gestionnaire, prévenu par écrit, idéalement par plusieurs locataires. Quand une colonie circule dans les gaines, traiter un seul logement la déplace à côté. Nous passons appartement par appartement, puis dans les parties communes, avec une attestation pour chacun.' },
    { q: 'Je tiens une boulangerie ou une boucherie dans le centre-ville : intervenez-vous hors des heures d’ouverture ?', a: 'Oui, au petit matin, le soir ou le jour de fermeture. Appâts dans des fentes ou des boîtiers, loin des denrées, et attestation remise : le règlement (CE) 852/2004 exige des commerces alimentaires qu’ils maîtrisent les nuisibles.' },
    { q: 'Du sable fin s’accumule entre les pavés de ma cour : est-ce une colonie de fourmis ?', a: 'Très probablement : fourmi des gazons ou fourmi noire, la colonie évacue ainsi la terre de ses galeries. Dehors, un coup de balai suffit. Si la file passe sous la porte, nous posons le gel au seuil et vous conseillons sur l’étanchéité du bas de porte.' },
    { q: 'Une pergola comme celle du square Camélinat peut-elle attirer des fourmis dans mon jardin ?', a: 'Oui, si son bois reste humide : la charpentière l’évide sans le manger. Grimpantes, ombre permanente et contact avec la terre retardent le séchage. Surveillez la sciure au pied des poteaux ; un bois sec et sain ne l’intéresse pas.' },
    { q: 'J’ai un entrepôt ou des bureaux dans la zone d’activités au sud d’Alfortville : traitez-vous les locaux professionnels ?', a: 'Oui : entrepôts, quais de chargement, salles de pause, bureaux. Passage hors horaires d’activité, véhicule banalisé si besoin, compte rendu écrit à chaque visite, prix sur devis gratuit.' },
    { q: 'Des fourmis en plein mois de janvier dans mon appartement : est-ce normal ?', a: 'Dehors, les colonies ralentissent l’hiver ; dans un logement chauffé, elles restent actives. Une file en janvier, en étage, oriente vers une espèce qui vit dans le bâtiment, la pharaon en tête, plutôt que vers les fourmis du square. Ne pulvérisez rien et envoyez une photo.' },
    { q: 'J’ai déjà vidé une bombe sur la piste : est-ce un problème pour votre intervention ?', a: 'Un peu. L’aérosol tue les ouvrières touchées sans atteindre le nid (université de Californie), et un fumigène ne pénètre pas là où les insectes se cachent (université du Kentucky). Pire, le produit peut détourner les fourmis du gel. Arrêtez, aérez et prévenez le technicien.' },
    { q: 'Combien de jours faut-il pour ne plus voir de fourmis ?', a: 'Le résultat se voit en général sous **48 h**. L’université de Californie observe un net recul en 5 à 10 jours avec un appât, la colonie entière pouvant mettre plusieurs semaines à s’éteindre. Des fourmis groupées sur le gel au début, c’est bon signe.' },
    { q: 'Que faut-il éviter dans la cuisine pendant que le gel agit ?', a: 'Ne lessivez pas leur trajet, ne touchez pas aux gouttes de gel, ne vaporisez rien. Enfermez sucre, confiture, fruits mûrs et croquettes : l’appât doit rester la nourriture la plus facile à trouver.' },
    { q: 'Mon enfant ou mon chat risque-t-il de toucher le gel ?', a: 'Il est déposé en quantités infimes, dans des fentes, sous les meubles, derrière l’électroménager ou dans des boîtiers fermés. Signalez dès l’appel un bébé, un chat ou un chien : le technicien adapte les emplacements et vous les montre avant de partir.' },
    { q: 'Des fourmis ailées sortent d’une plinthe en mai : le nid est-il dans le mur ?', a: 'Probablement dans la maison : sous un plancher, derrière un doublage ou dans un encadrement. Des ailés devant la fenêtre peuvent venir d’ailleurs ; s’ils émergent de l’intérieur plusieurs jours de suite, le nid est chez vous. Capturez-en deux ou trois dans un bocal.' },
    { q: 'Fourmi ou jeune cafard : comment faire la différence dans une cuisine ?', a: 'Regardez la silhouette : la fourmi est étranglée au milieu, ses antennes font un coude et elle marche en colonne. Le jeune cafard, plat et d’une seule pièce, fuit dès que la lumière s’allume. Pour lui, la méthode change : voyez notre page [cafards à Alfortville](/cafards/alfortville).' },
    { q: 'Que couvre la garantie d’un an après un traitement anti-fourmis ?', a: 'Si la même fourmi réapparaît dans une pièce traitée au cours de l’année, nous repassons pour terminer le traitement. À condition de ne pas avoir vaporisé d’insecticide sur les appâts et de nous appeler dès les premières ouvrières.' },
    { q: 'Intervenez-vous dans les communes qui bordent Alfortville ?', a: 'Oui, dans les six : [Charenton-le-Pont](/fourmis/charenton-le-pont), sur l’autre rive de la Marne ; [Maisons-Alfort](/fourmis/maisons-alfort), derrière le remblai ferroviaire ; [Créteil](/fourmis/creteil) et [Choisy-le-Roi](/fourmis/choisy-le-roi), passé l’A86 ; [Vitry-sur-Seine](/fourmis/vitry-sur-seine) et [Ivry-sur-Seine](/fourmis/ivry-sur-seine), en face, côté Seine.' },
    { q: 'Comment demander un devis pour des fourmis à Alfortville, y compris en urgence ?', a: 'Une photo par WhatsApp de la fourmi et de son passage, ou un appel au **07 68 07 72 19**, sept jours sur sept. Nous identifions l’espèce, jaugeons la colonie et répondons par un prix écrit, gratuit et sans engagement. Cuisine de restaurant ou chambre d’enfant envahie : priorité.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des fourmis à Alfortville (94140) : sept repères avant d’agir',
      points: [
        '**Tarif** : à partir de 120 € TTC en appartement ; maison, cour, commerce et entrepôt sur devis ([tarifs](/tarifs/fourmis)).',
        '**Une ville d’appartements** : en étage, une fourmi blonde vient du bâtiment, une fourmi noire d’une jardinière.',
        '**Quatre espèces** possibles, qui n’ont ni le même nid ni le même appât.',
        '**On suit la file** jusqu’à sa brèche avant de poser quoi que ce soit.',
        '**La reine comme cible**, grâce au gel que les ouvrières transportent au nid.',
        '**Aucun aérosol** avant notre visite : le nid survit et l’appât perd de son attrait.',
        '**Garantie 1 an**, attestation écrite, intervention 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Taille des ouvrières, longévité des reines, délai d’action des appâts : ces repères proviennent d’universités et d’encyclopédies listées en bas de page, les données sur Alfortville de l’Insee et de Wikipédia. Pour comparer les espèces en photos : [les espèces de fourmis](/fourmis).',
    interventionNote: 'Un doute entre fourmi, cafard ou autre petit insecte ? Notre [outil d’identification](/identifier-nuisible) vous guide ; notre page [traitement des fourmis](/services/fourmis) détaille chaque geste.',
    methodes: {
      titre: 'Gel, nid, joints et abords : notre traitement anti-fourmis à Alfortville',
      intro: 'Une même semaine peut amener une pharaon dans un immeuble chauffé, une colonie de fourmis noires sous la pelouse d’une résidence et une charpentière dans la véranda d’une maison ancienne. La réponse change à chaque fois.',
      items: [
        { t: 'Un gel qui correspond à l’espèce', x: 'Certaines colonies réclament du sucré, d’autres des protéines ou du gras, et cela varie avec les saisons. Nous choisissons la formule en conséquence et la déposons en gouttes discrètes, que les ouvrières partagent jusqu’au couvain.' },
        { t: 'Le nid, quand on peut l’atteindre', x: 'Sous une dalle, dans un bac, dans une boiserie : un nid accessible est traité directement par le technicien **Certibiocide**. Chez la charpentière, on vise le bois creusé.' },
        { t: 'Les brèches refermées', x: 'Une fois la colonne suivie, on bouche ses accès, du seuil au fourreau de câble, comme le préconise l’université du Kentucky. Chaque point repéré vous est montré.' },
        { t: 'Une façade dégagée', x: 'Paillage, bacs et grimpantes collés au mur font office de pont, et l’université de Californie conseille de les reculer. Nous signalons aussi fuites et bois humides.' },
        { t: 'Ce que nous écartons', x: 'Ni spray sur les pistes pendant que le gel agit, ni fumigène : quelques ouvrières meurent, le nid survit, la colonie revient ailleurs.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos fourmis à notre société de désinsectisation à Alfortville',
      items: [
        { t: 'Un tarif annoncé', x: 'À partir de 120 € TTC en appartement, devis gratuit sur photo pour tout le reste.' },
        { t: 'Une espèce, une méthode', x: 'Nous identifions la fourmi avant de choisir le gel : une pharaon ne se traite pas comme une fourmi noire.' },
        { t: 'Un objectif clair', x: 'L’élimination de la colonie, reine comprise, et non un plan de travail propre pendant deux jours.' },
        { t: 'Un personnel qualifié', x: 'Certificat Certibiocide, produits pros autorisés, doses minimes hors de portée.' },
        { t: 'Des explications sur le bâti', x: 'Joint usé, seuil disjoint, bois mouillé : vous repartez en sachant pourquoi les fourmis sont entrées.' },
        { t: 'Une base proche', x: 'De Saint-Maurice, nous revenons facilement contrôler à Alfortville, du confluent jusqu’au Port-à-l’Anglais.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Alfortville : les bons et les mauvais gestes',
      faire: [
        'Enfermer **sucre, miel, céréales** et gâteaux.',
        'Ramasser la **gamelle** de l’animal sitôt le repas fini.',
        'Repérer l’**heure** et le **chemin** des fourmis.',
        'Photographier une ouvrière avec une **règle**.',
        'Signaler **sciure** ou fourmis ailées.',
      ],
      eviter: [
        'Vaporiser un **insecticide** sur la file.',
        'Déclencher un **fumigène** dans l’appartement.',
        'Lessiver la piste à la **javel** juste avant notre venue.',
        'Semer des **boîtes appâts** achetées en magasin un peu partout.',
        'Boucher la brèche trop tôt : elles en perceraient une autre.',
      ],
      note: 'Tout pour la cuisine : [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Espèce, nombre de pièces, cour, jardin ou local : à Alfortville, ces éléments fixent le prix de votre traitement anti-fourmis, que nous annonçons sur photo, avant de venir.',
    garantie: {
      titre: 'Fourmis revenues à Alfortville : ce que couvre la garantie d’un an',
      paras: [
        'Un retour de fourmis a une explication : une colonie voisine qui a trouvé un autre accès (pelouse, bac, logement d’à côté), un bois resté trempé pour la charpentière, ou un spray passé sur la piste, qui a tué les porteuses avant qu’elles livrent le gel au nid.',
        'Durant **douze mois**, si la même fourmi reparaît là où nous avons traité, nous repassons et terminons le traitement. Quand la source est une gaine commune, un hall ou un voisin, notre constat écrit soutient votre démarche auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, entrepôts, résidences : un plan contre les fourmis pour les professionnels d’Alfortville',
      intro: 'Entre les commerces de bouche du centre, les grandes résidences et les entrepôts du sud, une piste peut gagner un local entier : nous adaptons l’intervention et laissons un document à chaque passage.',
      items: [
        { t: 'Boulangeries, boucheries, chocolatiers', x: 'Passage hors ouverture, gel tenu à l’écart des denrées, attestation utile lors d’un contrôle d’hygiène.' },
        { t: 'Bailleurs et syndics', x: 'Appartements concernés un par un, puis parties communes, indispensable face à la pharaon, avec un rapport par logement.' },
        { t: 'Entrepôts et zone d’activités', x: 'Quais, réserves, salles de pause : identification, gel dans les fentes, horaires adaptés et compte rendu écrit.' },
        { t: 'Établissements recevant du public', x: 'Écoles, salles de sport, centres de santé : gel discret hors des heures d’accueil, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement à Alfortville : garder les fourmis dehors',
      items: [
        { t: 'Les seuils', x: 'Refaites les joints de seuil et de bas de porte, surtout en rez-de-chaussée sur cour ou sur gazon.' },
        { t: 'Les canalisations', x: 'Mastiquez le tour des tuyaux sous l’évier et derrière la machine à laver.' },
        { t: 'Le balcon', x: 'Surveillez la terre des jardinières : une petite colonie peut s’y loger et trouver la cuisine.' },
        { t: 'Le bois', x: 'Asséchez ou changez une boiserie mouillée, réparez gouttières et fuites : sans bois humide, pas de charpentière.' },
        { t: 'La cuisine', x: 'Pas de miettes la nuit, fruits mûrs au frais, poubelle fermée et descendue chaque soir.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Alfortville (94140) : une intervention rapide, 7 jours sur 7',
      paras: [
        'Restaurant à quelques heures d’un contrôle, chambre de nourrisson traversée par une file, ailés qui jaillissent d’une plinthe : ces **urgences** passent devant, le soir et le dimanche compris.',
        'Envoyez une photo par WhatsApp ou composez le **07 68 07 72 19** : vous recevez un prix et un créneau. L’**exterminateur** arrive de Saint-Maurice avec des gels pour chacune des quatre espèces rencontrées à Alfortville.',
      ],
    },
    mairieNote: 'À Alfortville, une colonie sortie des parties communes concerne d’abord le syndic ou le bailleur : adressez-leur photos et dates. Faute de réaction, et si l’hygiène de l’immeuble est compromise, vous pouvez alerter la mairie.',
  },
}

export default fiche
