// Puces à Saint-Maurice : refonte des pages puces par ville (18/12/2026). Ville où se trouve la base de l’entreprise.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-maurice.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94069', 'Saint-Maurice')
const WIKI_SM = wiki('Saint-Maurice (Val-de-Marne)', 'Marne et chemin de halage, bras de Gravelle, A4, plateau, quartiers, Panoramis, passerelles')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Saint-Maurice est notre ville : notre base y est installée. Chien promené sur le chemin de halage, maison du Val d’Osne au vieux parquet, appartement du quai de la République rouvert après les congés, jardin du plateau en lisière du bois : nous connaissons ces lieux et les chemins qu’y prennent les puces. Nous cherchons d’abord l’origine, puis nous traitons le logement entier.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Maurice (94410) : contre les puces, nous intervenons dans notre propre ville',
    paras: [
      'Allo Nuisible IDF est installé à **Saint-Maurice**. Quand vous nous appelez pour des puces, le technicien ne traverse pas le département : il part de la commune, connaît la Marne, l’A4, le plateau de Gravelle et le bois. Pour vous : un trajet court, 7 jours sur 7, soirs et week-ends compris.',
      'Sur les puces, une idée reçue coûte cher : croire que tout se règle sur l’animal. Environ **5 %** seulement des puces d’un foyer infesté se trouvent sur le chien ou le chat ; les **95 %** restants, à l’état d’œufs, de larves et de cocons, vivent dans le logement (Wikipédia, puce du chat). Notre **société de désinsectisation** traite donc les sols, les textiles et le couchage, et laisse le soin de l’animal au vétérinaire.',
      'Avec ses **14 506 habitants** répartis sur **1,45 km²** selon l’Insee, Saint-Maurice est une petite commune très habitée, étirée le long de la rivière. Nous y traitons aussi les rongeurs qui amènent parfois les puces ([dératisation à Saint-Maurice](/deratisation/saint-maurice), [souris à Saint-Maurice](/souris/saint-maurice)), et les [punaises de lit à Saint-Maurice](/punaises-de-lit/saint-maurice) quand les boutons du matin laissent un doute sur l’insecte en cause.',
    ],
  },
  chiffres: [
    { valeur: '10 019 hab/km²', texte: 'à Saint-Maurice, soit 14 506 habitants sur 1,45 km² : à cette densité, logements, caves et cours se touchent, et une source de puces dans un sous-sol peut concerner plusieurs foyers.', source: GEO },
    { valeur: '3 km', texte: 'de berges : d’après Wikipédia, la commune longe la Marne sur plus de 3 km, avec le chemin du Moulin des Corbeaux bordé d’arbres, promenade quotidienne des chiens du quartier.', source: WIKI_SM },
    { valeur: '50 %', texte: 'd’une population de puces est faite d’œufs, 35 % de larves, 10 % de cocons et 5 % seulement d’adultes : les puces que l’on voit sauter ne sont qu’une petite partie du problème.', source: WIKI_FLEA },
    { valeur: '1 000 à 2 000', texte: 'œufs pondus au cours de sa vie par une femelle de puce du chat, à raison d’environ 25 par jour : une poignée de puces suffit pour peupler un salon.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Saint-Maurice : de la Marne au plateau, cinq terrains bien différents',
    intro: 'Sept quartiers se partagent la commune : **Gravelle** et le **Plateau** en haut, l’**Écluse** au bord de l’eau, le **Centre**, le **Val d’Osne**, l’**Ancienne gendarmerie** et le **Panoramis**. Entre la rivière en bas et le bois en haut, avec l’autoroute au milieu, chaque secteur a ses cachettes et ses sources de puces : animal de la maison, rongeurs des caves, chats du voisinage, logement qui change de mains.',
    zones: [
      {
        nom: 'Le chemin du Moulin des Corbeaux et les berges de la Marne',
        texte: 'Plus de **3 km** de chemin de halage suivent la Marne jusqu’à Charenton, sous les arbres et, par endroits, sous les ponts de l’**A4**. Les jeunes puces supportent mal le soleil, qui les dessèche ; elles survivent mieux dans les coins **ombragés et humides** (NPIC), comme le pied des talus et les fourrés des berges. Un chien qui fouille sous les buissons peut rentrer avec quelques puces adultes, qui pondront ensuite dans son panier et sur le tapis du salon.',
        photo: photoVille('saint-maurice', 'allee-du-moulin-des-corbeaux.jpg', 'Le chemin de halage du Moulin des Corbeaux bordé d’arbres à Saint-Maurice', 'Le **chemin de halage**, sous les arbres : à l’ombre des berges, un chien promené peut ramasser des puces et les rapporter au salon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Moulin_Corbeaux_-_Saint-Maurice_(FR94)_-_2020-08-24_-_2.jpg'),
      },
      {
        nom: 'L’Écluse, le bras de Gravelle et la rue du Maréchal-Leclerc',
        texte: 'Entre l’A4 et la rue du Maréchal-Leclerc coule un bras secondaire, le **bras de Gravelle** ; côté Marne, l’**écluse** et l’**île des Corbeaux** complètent ce paysage d’eau. Maisons et immeubles bas y ont des **caves** proches de l’eau, où les rongeurs des berges peuvent s’installer. Or souris et rats portent des puces (NPIC), qui finissent par gagner le rez-de-chaussée. Quand on se fait piquer sans animal dans le quartier de l’Écluse, nous descendons d’abord au sous-sol, pour savoir s’il faut une [dératisation à Saint-Maurice](/deratisation/saint-maurice) en plus du traitement du logement.',
        photo: photoVille('saint-maurice', 'bras-de-gravelle.jpg', 'Le bras de Gravelle entre deux rives couvertes de végétation à Saint-Maurice', 'Le **bras de Gravelle** et ses rives touffues : près de l’eau, les rongeurs qui gagnent les caves sont une source de puces à vérifier.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bras_de_Gravelle_vu_de_la_passerelle_de_Saint-Maurice_vers_l%27amont.jpg'),
      },
      {
        nom: 'Le Plateau et Gravelle, en lisière du bois de Vincennes',
        texte: 'Tout en haut, sur le calcaire du **plateau de Gravelle**, les rues surplombent la vallée et s’arrêtent au **bois de Vincennes**, qui dépend de Paris. Les souris et les rats du bois s’approchent des abris de jardin, et les rongeurs comme les animaux sauvages peuvent apporter des puces (NPIC). Ici, nous traitons l’intérieur et nous inspectons aussi garage, cave et abri.',
        photo: photoVille('saint-maurice', 'avenue-de-gravelle.jpg', 'Maisons jumelées en brique à toit d’ardoise et lucarnes avenue de Gravelle à Saint-Maurice', 'Des **maisons jumelées avenue de Gravelle**, face au bois : un chat qui chasse au jardin peut rentrer avec des puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Jumel%C3%A9es_118-119_Avenue_Gravelle_-_Saint-Maurice_(FR94)_-_2021-02-16_-_1.jpg'),
      },
      {
        nom: 'Le Val d’Osne et ses maisons anciennes',
        texte: 'Le quartier du **Val d’Osne** doit son nom à une communauté de bénédictines arrivée à la fin du XVIIe siècle, sur le terrain de l’ancien temple. On y trouve aujourd’hui des **maisons** à bow-window en bois et des **parquets** dont les lames ont pris du jeu. Œufs et larves de puces tombent dans ces fentes et s’y développent à l’abri, là où la brosse de l’aspirateur ne passe pas. Nous traitons en priorité ces joints, le pied des plinthes et l’endroit où dort l’animal.',
        photo: photoVille('saint-maurice', 'rue-du-val-d-osne.jpg', 'Maison d’angle avec bow-window en bois, lucarnes et avant-toits rue du Val-d’Osne à Saint-Maurice', 'Une **maison d’angle rue du Val-d’Osne** : dans un parquet ancien, larves et cocons de puces se glissent entre les lames.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_53_Rue_Val_Osne_-_Saint-Maurice_(FR94)_-_2021-01-30_-_1.jpg'),
      },
      {
        nom: 'Le Centre, le quai de la République et le Panoramis',
        texte: 'Le long du **quai de la République** et dans le centre, des immeubles anciens et récents bordent la rivière et l’autoroute ; au nord-est, le **Panoramis** a vu, à partir de 2017, des pavillons et des bureaux remplacés par de nouveaux immeubles. La question y tient surtout aux **déménagements**. Un ancien occupant qui avait un chat peut laisser des cocons dans la moquette, et ces puces attendent parfois l’arrivée des suivants pour sortir (université du Kentucky).',
        photo: photoVille('saint-maurice', 'quai-de-la-republique.jpg', 'Le quai de la République à Saint-Maurice', 'Le **quai de la République** : dans un appartement repris, les cocons laissés par l’animal d’un ancien locataire peuvent éclore à l’arrivée des nouveaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_R%C3%A9publique_-_Saint-Maurice_(FR94)_-_2021-01-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Saint-Maurice : ce que vous trouvez, en quatre photos',
    intro: 'Sur le pelage, au fond du panier, sur un drap clair ou sur vos chevilles : chaque stade de la puce laisse un indice différent. Comparez avec ces photos, puis faites-nous parvenir votre propre cliché par WhatsApp : nous identifions gratuitement.',
    items: [
      {
        nom: 'La puce adulte : brune, plate et sans ailes',
        texte: 'Elle mesure de **1 à 3 mm**, avec un corps **aplati sur les côtés** qui glisse entre les poils. Elle saute jusqu’à **18 cm** de hauteur et **33 cm** en longueur. Sur un chien ou un chat, il s’agit dans plus de **90 %** des cas de la **puce du chat**, quel que soit l’animal. Elle ne représente que **5 %** de la population : en voir dix, c’est en supposer bien d’autres au sol.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : chez un chien du plateau comme chez un chat du centre, c’est elle que l’on retrouve.' },
      },
      {
        nom: 'La larve : un petit ver blanc au ras du sol',
        texte: 'Sans pattes, blanchâtre et allongée, la larve ne monte jamais sur l’animal. Elle vit dans la moquette, au fond du panier, sous les meubles et dans les joints du parquet. Les larves pèsent **35 %** de la population. L’aspirateur en retire mal : environ **15 à 27 %** seulement d’une moquette, contre **90 %** des œufs. C’est pourquoi notre traitement vise les sols avec un régulateur de croissance.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une maison du Val d’Osne, elle se cache entre les lames du parquet, loin du chat.' },
      },
      {
        nom: 'Le cocon : discret et patient',
        texte: 'Pour se transformer, la larve s’enferme dans un **cocon** discret, qui passe inaperçu le long des plinthes, dans les angles et sous les meubles. Au frais, la puce formée peut y rester **jusqu’à 12 mois** (université de Californie). D’où les piqûres au retour d’une longue absence, et les puces encore visibles environ **deux semaines** après notre passage.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** au bas d’une plinthe : dans un appartement du quai de la République fermé tout l’été, ils attendent les occupants.' },
      },
      {
        nom: 'Les piqûres : en grappe, sur le bas des jambes',
        texte: 'Petits boutons rouges qui grattent, regroupés sur les chevilles et le bas des mollets : la puce attaque depuis le sol, et la hauteur de son saut décide de la zone touchée. Plus haut sur le corps, pensez aussi à d’autres insectes ([puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference)). En cas de réaction forte ou de bouton qui s’infecte, un pharmacien ou un médecin vous conseillera.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** regroupées sur la cheville : à Saint-Maurice comme ailleurs, la puce saute du sol vers les jambes.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Maurice au quotidien : entre la Marne, l’autoroute et le bois, d’où viennent les puces',
    paras: [
      'Depuis 1974-1975, l’**A4** traverse la commune là où passait autrefois un canal, remblayé dans les années 1950. Au sud, la rivière et le chemin de halage ; au nord, la rue du Maréchal-Leclerc, le coteau puis le plateau. Les **passerelles** de Saint-Maurice et du Charentonneau enjambent l’autoroute puis la Marne vers Maisons-Alfort : on promène le chien d’une rive à l’autre, et les puces ramassées sur une berge rentrent avec lui.',
      'Deuxième source : les rongeurs et les chats sans maître. Près de l’eau, les caves des immeubles et des maisons basses peuvent accueillir des souris ou des rats, et ces animaux portent des puces (NPIC). Si l’on vous pique au rez-de-chaussée sans que vous ayez d’animal, pensez aux sous-sols : nous traitons votre appartement, nous signalons au syndic ou au propriétaire ce qui relève des parties communes, et nous prévoyons une intervention contre les [souris à Saint-Maurice](/souris/saint-maurice) si des traces sont relevées.',
      'Troisième cas : le logement qui change de mains. Entre les nouveaux immeubles du Panoramis, les appartements du centre et les maisons qui se vendent sur le plateau, les emménagements ne manquent pas. Un logement resté vide après le départ d’un occupant qui avait un chat peut garder des puces au cocon, et leur sortie est parfois retardée jusqu’à l’arrivée des nouveaux habitants (université du Kentucky). Gardez l’état des lieux et prévenez le propriétaire par écrit dès les premières piqûres.',
      'La saison compte moins qu’on le croit. Le cycle complet de la puce va de **12 à 174 jours** selon la chaleur et l’humidité. Mais un appartement chauffé reste tiède tout l’hiver, et le cycle continue sous le canapé. Une infestation repérée en novembre se traite donc tout de suite, sans attendre le printemps ([le cycle de vie de la puce](/blog/cycle-de-vie-puce)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Saint-Maurice (94410) : notre passage, étape par étape',
    etapes: [
      { t: 'L’appel : votre histoire avant le devis', x: 'Un animal vit-il chez vous ? Avez-vous emménagé récemment ? Rentrez-vous de vacances ? Avez-vous rapporté un fauteuil d’occasion ? Avec une photo d’une puce ou des piqûres, nous confirmons l’insecte et annonçons le tarif : à partir de **120 € TTC** pour un appartement ; maison ou local professionnel, sur devis ([tarifs du traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection, du panier à la cave', x: 'Premier arrêt : le panier. Ensuite, le technicien refait le parcours de l’animal : canapé, tapis, chambre, dessous des meubles, joints du parquet, plinthes. Sur le plateau ou au Val d’Osne, il ouvre aussi cave, garage et combles ; dans un immeuble des quais, il cherche des signes de rongeurs. Quand il n’y a pas d’animal, c’est cette visite qui donne la source.' },
      { t: 'Produit et vapeur, sols et tissus', x: 'Nous pulvérisons un **insecticide professionnel avec régulateur de croissance** au sol, sur les plinthes et sur les tissus d’ameublement : il tue les adultes et bloque le développement des œufs et des larves. La **vapeur sèche** complète sur le canapé, les coussins et le couchage. Votre animal est traité par le vétérinaire, pas par nous : nous fixons notre passage autour de son rendez-vous, pour agir des deux côtés en même temps.' },
      { t: 'Après le passage : aspirer et patienter', x: 'Pendant environ **deux semaines**, des puces sortent encore des cocons formés avant le traitement. Aspirez chaque jour, ou à défaut un jour sur deux, sac jeté à l’extérieur, sans serpillière mouillée. Si les piqûres continuent **plus de 4 semaines**, une nouvelle application peut s’imposer : nous revenons **si besoin**, sous **garantie 1 an**. Vous recevez une attestation pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Saint-Maurice (94410) : les situations qui reviennent chez nous',
    cas: [
      { t: 'Le chien qui revient des bords de Marne en se grattant', x: 'Promenade quotidienne sur le chemin de halage, antiparasitaire un peu ancien, et quelque temps plus tard le salon pique. Le vétérinaire renouvelle le traitement du chien ; nous traitons le panier, le tapis, le canapé et les sols de chaque pièce où il passe. Sans ce double traitement, les puces restées au sol poursuivent leur cycle et reviennent sur lui.' },
      { t: 'Des piqûres au rez-de-chaussée, sans animal, près de l’Écluse', x: 'Aucun chat, aucun chien, et malgré tout des boutons aux chevilles. Dans un immeuble ou une maison proche de l’eau, nous cherchons d’abord les rongeurs dans la cave et les passages vers le logement. Nous traitons l’appartement, nous signalons les traces au propriétaire ou au syndic, et la dératisation du sous-sol règle la source.' },
      { t: 'Le chat du plateau qui chasse au fond du jardin', x: 'En lisière du bois, le chat rapporte parfois une souris, et avec elle des puces. Le vétérinaire s’occupe de lui ; nous traitons la maison, son couchage, le garage où il dort l’hiver et les recoins où il se couche.' },
      { t: 'Le logement du Panoramis repris après un locataire qui avait un chat', x: 'Les cartons à peine ouverts, les chevilles se couvrent de boutons. L’occupant précédent avait un animal, et ses puces patientaient au cocon dans la moquette. Nous traitons sols et textiles, nous remettons une attestation, et le nouveau locataire peut s’appuyer sur l’obligation du bailleur, qui devait livrer un logement exempt de parasites.' },
      { t: 'La maison ancienne du Val d’Osne rouverte après l’été', x: 'Partis deux mois avec le chien, les propriétaires rentrent : le premier soir, piqûres dans l’entrée et au salon. Les cocons formés avant le départ attendaient leur retour. Nous traitons toutes les pièces où vivait l’animal, parquet et plinthes en priorité.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Saint-Maurice : locataire, propriétaire ou syndic, qui prend le traitement en charge ?',
    paras: [
      'Le bailleur doit remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites** (loi du 6 juillet 1989, article 6), et un logement décent ne doit pas abriter d’animaux nuisibles (service-public.fr). Des puces qui se manifestent dès l’emménagement, dans un appartement du centre ou un logement resté vide, relèvent donc en principe du **propriétaire**. Écrivez-lui sans attendre, photos à l’appui.',
      'Si les puces arrivent avec votre propre chien ou votre chat, au cours du bail, le traitement anti-puces est en règle générale à votre charge. La situation change si la source est commune : souris ou rats dans les caves proches de la Marne, chats installés dans une cour ou un local. Le **syndic** ou le **bailleur** doit alors faire traiter les parties communes, et cette désinsectisation fait partie des **charges récupérables** sur les locataires.',
      'Propriétaire d’une maison sur le plateau ou au Val d’Osne, vous traitez votre maison à vos frais ; si des rongeurs viennent d’un terrain voisin, parlez-en au voisin, et à la mairie pour la voie publique et les berges. L’attestation que nous laissons liste les pièces traitées et précise d’où venaient, selon nous, les puces ([nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Vous êtes basés à Saint-Maurice : pouvez-vous venir vite pour des puces ?', a: 'Oui, notre base est dans la commune, ce qui raccourcit le trajet. Nous venons tous les jours, y compris le soir et le week-end. Une photo ou un appel au **07 68 07 72 19** : un créneau vous est proposé dès le premier contact.' },
    { q: 'Quel est le prix d’un traitement anti-puces à Saint-Maurice ?', a: 'Dès **120 € TTC** pour un appartement. Une maison du plateau ou du Val d’Osne, une infestation importante ou un local professionnel se chiffrent sur devis, gratuit et établi avant de venir ([prix du traitement contre les puces](/tarifs/puces)).' },
    { q: 'Mon chien se promène sur le chemin du Moulin des Corbeaux : peut-il y attraper des puces ?', a: 'C’est possible. Les puces supportent mal le soleil, mais les talus ombragés et humides des berges leur conviennent mieux, et d’autres animaux y passent. Un antiparasitaire prescrit par votre vétérinaire, renouvelé à temps, reste la protection la plus sûre ; si le salon pique déjà, il faut aussi traiter le logement.' },
    { q: 'J’habite près de l’Écluse et je me fais piquer sans avoir d’animal : pourquoi ?', a: 'Près de l’eau, pensez aux rongeurs des caves : souris et rats portent des puces, qui peuvent rejoindre les logements du bas. Nous inspectons le logement et la cave, puis nous orientons, si besoin, vers une [dératisation à Saint-Maurice](/deratisation/saint-maurice).' },
    { q: 'Le bois de Vincennes fait-il venir des puces dans les jardins du plateau ?', a: 'Le bois abrite des rongeurs qui s’approchent des jardins en lisière, et les rongeurs comme les animaux sauvages peuvent apporter des puces (NPIC). Le chat qui chasse est le premier exposé.' },
    { q: 'Notre maison du Val d’Osne a un parquet ancien : faut-il un traitement particulier ?', a: 'Le produit est le même, l’application change : nous insistons sur les joints entre les lames, le pied des plinthes et les seuils, où se logent larves et cocons. Ensuite, glissez le suceur plat de l’aspirateur entre les lames.' },
    { q: 'Je viens d’emménager au Panoramis, dans un immeuble neuf : des puces sont-elles possibles ?', a: 'Un logement neuf n’a pas d’ancien occupant, donc pas de cocons hérités. Si vous êtes piqué, cherchez du côté de votre propre animal, d’un meuble d’occasion, de cartons restés longtemps dans une cave, ou d’un animal du voisinage.' },
    { q: 'Des puces dans la cave d’un immeuble du quai de la République : qui s’en occupe ?', a: 'Le syndic ou le bailleur : la cave fait partie des parties communes, comme la cour ou le local à vélos. Signalez-le par écrit, photos à l’appui, et demandez qu’on cherche ce qui les entretient (rongeurs, chat installé). Si elles ont gagné votre appartement, il fera l’objet d’un traitement séparé.' },
    { q: 'Nous rentrons de vacances avec le chat, et le salon pique : que s’est-il passé ?', a: 'Avant votre départ, des puces avaient déjà pondu ; pendant l’absence, les puces formées sont restées dans leurs cocons, où elles peuvent attendre jusqu’à 12 mois au frais (université de Californie). Votre retour les a fait sortir. Dès le premier jour, aspirez chaque pièce ; si les piqûres persistent, appelez-nous.' },
    { q: 'J’ai récupéré un fauteuil d’occasion : peut-il amener des puces ?', a: 'Oui, si l’ancien propriétaire avait un animal infesté : œufs, larves ou cocons peuvent rester dans le rembourrage et les coutures. Aspirez-le à fond et passez-le à la vapeur avant de l’installer au salon ; si des piqûres apparaissent, nous le traitons avec le reste du logement.' },
    { q: 'Dans une maison du plateau, faut-il traiter le garage et l’abri de jardin ?', a: 'Si votre chat ou votre chien y dort, oui : un garage ou un abri fermé garde la fraîcheur, et les puces au cocon peuvent y attendre longtemps. Nous l’incluons dans l’inspection et, si des puces s’y trouvent, dans le traitement.' },
    { q: 'Un chat du voisinage dort chaque nuit sur notre terrasse : faut-il s’inquiéter ?', a: 'Il peut y laisser des œufs, qui donneront des larves dans les coussins du salon de jardin, le paillasson ou les recoins abrités. Rentrez les coussins, nettoyez le dessous de la terrasse et surveillez votre propre animal ; si des piqûres apparaissent à l’intérieur, traitez vite, avant que les puces ne gagnent le parquet.' },
    { q: 'Avec un bébé à la maison, quelles précautions pendant le traitement ?', a: 'Sortez avec lui pendant le passage et ne revenez qu’à l’heure indiquée par le technicien, une fois les sols secs. Lavez ensuite jouets et tapis d’éveil.' },
    { q: 'Un enfant ou un animal qui avale une puce peut-il attraper un ver ?', a: 'Oui : c’est ainsi que se transmet le ténia **Dipylidium caninum**, surtout aux chiens et aux chats, plus rarement aux enfants. De votre côté, l’élimination des puces du logement supprime l’origine du problème.' },
    { q: 'Combien de fois faut-il passer l’aspirateur après le traitement, et où ?', a: 'Tous les jours ou tous les deux jours pendant environ deux semaines (université de Californie) : sols, plinthes, dessous des lits, canapé, panier. Sur une moquette, l’aspirateur enlève à peu près 90 % des œufs, mais peu de larves, d’où l’intérêt du produit déposé au sol.' },
    { q: 'Mes piqûres sont sur les bras et le dos : est-ce bien des puces ?', a: 'C’est moins probable : la puce saute depuis le sol, jusqu’à 18 cm de haut, et pique surtout les chevilles et les mollets, sauf si l’animal dort dans votre lit. Des boutons sur le haut du corps au réveil doivent aussi faire penser aux [punaises de lit à Saint-Maurice](/punaises-de-lit/saint-maurice). Une photo nous permet de trancher.' },
    { q: 'Faut-il attendre le printemps pour s’occuper d’une maison avec jardin sur le plateau ?', a: 'Non. L’intérieur chauffé laisse le cycle continuer tout l’hiver, et c’est là que se fait l’essentiel du traitement. Dehors, le plus utile est de rendre le jardin moins accueillant : dégager les coins d’ombre et d’humidité, et tenir à jour le traitement de l’animal.' },
    { q: 'Comment obtenir un devis sans vous faire déplacer ?', a: 'Envoyez sur WhatsApp une photo de l’insecte si vous en attrapez un (un morceau de ruban adhésif aide), des piqûres et de l’endroit où dort l’animal, avec la surface et le type de sol. Le devis est gratuit, et notre **exterminateur** sait ainsi quel traitement prévoir avant de venir.' },
    { q: 'Un dimanche, des piqûres partout sur un enfant : est-ce une urgence ?', a: 'Nous la traitons comme telle. Appelez-nous, 7 jours sur 7, soirs et week-ends compris : nous trouvons un créneau rapproché et nous vous donnons les gestes à faire en attendant (aspiration, lavage du linge à 60 °C, avis d’un pharmacien ou d’un médecin si un bouton s’infecte).' },
    { q: 'Intervenez-vous contre les puces dans les villes voisines de Saint-Maurice ?', a: 'Oui, dans les communes qui touchent Saint-Maurice : [Charenton-le-Pont](/puces/charenton-le-pont), [Joinville-le-Pont](/puces/joinville-le-pont), [Maisons-Alfort](/puces/maisons-alfort), sur l’autre rive, ainsi que [Paris 12e](/puces/paris-12), dont fait partie le bois. Toutes nos villes : [puces dans le Val-de-Marne](/puces/val-de-marne).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SM,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Saint-Maurice (94410) : les 7 points à retenir',
      points: [
        '**Tarif** : dès 120 € TTC pour un appartement ; maison ou local sur devis gratuit ([prix](/tarifs/puces)).',
        '**Une équipe sur place** : notre base est à Saint-Maurice, 7j/7, soirs et week-ends compris.',
        '**Le sol avant le pelage** : 95 % des puces d’un foyer sont dans le logement, 5 % sur l’animal.',
        '**L’origine cherchée** : promenades au bord de la Marne, rongeurs des caves, chat du jardin, logement repris.',
        '**Insecticide avec régulateur de croissance** sur sols et textiles, vapeur sèche sur le couchage et le canapé.',
        '**Le vétérinaire pour l’animal**, nous pour le logement, au même moment.',
        '**Urgence** ou non : aspiration quotidienne ensuite, second passage si besoin, garantie 1 an.',
      ],
    },
    barometre: 'Saut, ponte, durée du cycle, part des puces cachées dans les sols : les chiffres de cette page sont tous sourcés en bas. Pour comprendre chaque stade, consultez l’article [cycle de vie de la puce](/blog/cycle-de-vie-puce), et pour la méthode complète, notre page [traitement contre les puces](/services/puces).',
    interventionNote: 'Piqué sans animal ? Commencez par lire [pourquoi des puces sans animal à la maison](/blog/puces-maison-sans-animal). Un doute sur l’insecte : l’outil [identifier un nuisible](/identifier-nuisible) vous oriente en quelques clics.',
    methodes: {
      titre: 'Élimination des puces à Saint-Maurice : quel outil pour quel stade',
      intro: 'Les œufs tombent au sol, les larves se glissent dans les fentes, les cocons résistent : un seul outil ne peut pas tout faire, d’où une combinaison pensée stade par stade.',
      items: [
        { t: 'Insecticide professionnel et régulateur de croissance', x: 'Le cœur du traitement : appliqué par un technicien Certibiocide sur sols, plinthes et textiles, il tue les adultes et empêche les jeunes stades de se transformer.' },
        { t: 'Vapeur sèche', x: 'Une vapeur très chaude et peu mouillante pour le canapé, les coussins et le couchage du chien ou du chat, sans produit.' },
        { t: 'Aspirateur', x: 'Avant notre passage pour retirer les œufs (environ 90 % d’une moquette), après pour ramasser les puces qui sortent des cocons ; jamais seul, car il retire peu de larves (15 à 27 %).' },
        { t: 'Machine à 60 °C', x: 'Paniers, plaids, draps, housses lavables : un cycle à 60 °C avant notre venue, la vapeur sèche pour ce qui ne passe pas en machine.' },
        { t: 'À laisser de côté : les fumigènes', x: 'L’université du Kentucky ne les recommande pas contre les puces ; mieux vaut viser précisément les sols et les textiles, là où vivent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos puces à une société de désinsectisation installée à Saint-Maurice',
      items: [
        { t: 'Nous sommes d’ici', x: 'Notre base est dans la commune : rendez-vous plus faciles à caler, retour simple si besoin pendant la garantie.' },
        { t: 'Un prix annoncé', x: 'Dès 120 € TTC pour un appartement ; pour le reste, un devis gratuit sur photo, avant tout déplacement.' },
        { t: 'La cause avant le produit', x: 'Promenade, rongeurs, chat du voisinage, logement repris, meuble d’occasion : nous cherchons pourquoi les puces sont là, pour qu’elles ne reviennent pas.' },
        { t: 'Le logement entier', x: 'Nous ne nous limitons pas à la chambre où vous êtes piqué : chaque pièce où va l’animal y passe, avec ses tissus.' },
        { t: 'Des techniciens Certibiocide', x: 'Chaque technicien détient le Certibiocide, la certification exigée pour employer nos insecticides professionnels, et vous explique quoi faire avec les enfants et les animaux.' },
        { t: 'Discrétion et papiers en règle', x: 'Une voiture sans inscription si vous le souhaitez, un document écrit pour votre bailleur ou votre syndic, et un an de garantie.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Saint-Maurice : la liste pour préparer le logement',
      faire: [
        '**Aspirer** tous les sols, les plinthes, le canapé et le dessous des lits, puis jeter le **sac fermé dehors**.',
        'Passer à **60 °C** le panier, les plaids, les draps et les housses.',
        'Caler le rendez-vous du **vétérinaire** pour l’animal au plus près de notre venue.',
        'Libérer le **sol** : chaussures, jouets, cartons, linge.',
        'Prévoir l’**accès** à la cave, au garage ou à l’abri si l’animal y va.',
      ],
      eviter: [
        'Les **bombes** et **fumigènes** vendus en magasin.',
        'Le lavage des sols à **grande eau** juste avant notre arrivée.',
        'Changer le panier de **pièce**, ce qui étend la zone touchée.',
        'Oublier le **traitement de l’animal**, même s’il ne sort jamais.',
        'Entasser les textiles dans la **cave** ou le **garage** : les puces y patienteront.',
      ],
      note: 'Rentré de vacances et piqué dès le premier soir ? Lisez [les puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide) avant de nous envoyer une photo.',
    },
    tarifsIntro: 'Pour un traitement anti-puces à Saint-Maurice, trois éléments fixent le montant : la taille du logement, les pièces où circule l’animal, et ce qu’il faut ajouter (cave, garage, abri). Une photo ou un appel suffit pour le connaître avant toute visite.',
    garantie: {
      titre: 'Des puces encore là après le traitement à Saint-Maurice : ce que prévoit la garantie',
      paras: [
        'Une puce qui saute dix jours après notre visite ne signifie pas un échec. Les cocons tissés avant le traitement relâchent leurs adultes sur une quinzaine de jours, et d’après l’université du Kentucky, quelques individus isolés peuvent encore se montrer plusieurs semaines. Gardez l’aspirateur à portée de main.',
        'Après un mois, des puces toujours actives peuvent réclamer une nouvelle application. Notre **garantie d’un an** le prévoit : nous revenons de notre base toute proche, nous cherchons ce qui a relancé le cycle (chien pas encore soigné, souris en cave, chat d’à côté, pièce restée fermée), puis nous retraitons si nécessaire.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels de Saint-Maurice : traiter les puces au-delà d’un logement',
      intro: 'Une colonie de souris en cave ou un chat installé dans un local peuvent infester plusieurs logements d’un coup : il faut alors raisonner à l’échelle du bâtiment. Après chaque visite, un compte rendu écrit et une attestation.',
      items: [
        { t: 'Syndics et bailleurs', x: 'Des immeubles des quais aux résidences du Panoramis : nous trouvons ce qui amène les puces en sous-sol, traitons les appartements piqués et les espaces communs, et dératisons quand des rongeurs sont en cause.' },
        { t: 'Propriétaires bailleurs', x: 'Entre deux locations, si le sortant vivait avec un chien ou un chat, un traitement du logement vide évite au nouvel arrivant d’hériter des cocons ; l’attestation rejoint votre dossier.' },
        { t: 'Métiers de l’animal', x: 'Salon de toilettage, garde à domicile, pension : un suivi périodique des sols et des tissus, chiffré sur devis.' },
        { t: 'Lieux qui accueillent du public', x: 'Salle d’attente, foyer, accueil : nous passons quand les portes sont fermées, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement à Saint-Maurice : garder le logement sans puces',
      items: [
        { t: 'L’antiparasitaire de l’animal', x: 'Choisi et renouvelé avec le vétérinaire, il protège le chien des berges comme le chat du jardin, et donc toute la maison.' },
        { t: 'L’aspirateur', x: 'Un passage chaque semaine sur le parquet, le long des murs et sur le canapé ramasse les œufs tombés du pelage, avant leur éclosion.' },
        { t: 'Le panier', x: 'Coussin et couverture de l’animal à la machine, à 60 °C, de façon régulière.' },
        { t: 'Le jardin du plateau', x: 'Taillez, désencombrez, laissez le soleil atteindre le dessous de la terrasse et le pied des haies : la lumière dessèche les jeunes puces.' },
        { t: 'Les caves près de l’eau', x: 'Crottes, bruits, sac éventré : prévenez tout de suite le syndic ou le propriétaire, car les rongeurs des sous-sols transportent des puces vers les logements.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Saint-Maurice (94410) : votre société de désinsectisation est dans la commune',
      paras: [
        'Des boutons sur tout le corps d’un tout-petit, des cartons qui arrivent demain dans un appartement infesté, un parent âgé qui passe ses nuits à se gratter : nous considérons ces cas comme des **urgences** et les plaçons en tête du planning, y compris le soir et le week-end.',
        'Un appel au **07 68 07 72 19**, ou une photo sur WhatsApp, et le tarif comme l’horaire vous sont donnés. Comme notre base est dans la ville, notre **exterminateur de puces** arrive avec son matériel (pulvérisateur, appareil à vapeur sèche) sans long trajet, et traite tout le logement.',
      ],
    },
    mairieNote: 'Rongeurs ou chats installés dans une cave ou une cour d’immeuble : à Saint-Maurice, adressez-vous en premier au **syndic** ou au **bailleur**. Des rats sur les berges ou dans la rue relèvent de la **mairie** ; le bois de Vincennes, lui, dépend de la Ville de Paris.',
  },
}

export default fiche
