// Mites à Éragny-sur-Oise (25/12/2026). Angle : les quatre limaçons. Le blason de la ville vient d’armes à quatre limaçons d’argent : la lenteur, l’abri, la trace, la coquille fermée. La larve de la mite des vêtements prend son temps, vit dans un tube de soie et laisse des marques ; on la suit au même pas.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/eragny-sur-oise.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95218', 'Éragny-sur-Oise')
const INSEE = { label: 'Insee, comparateur de territoires, Éragny-sur-Oise (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95218' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Quatre limaçons d’argent : voilà ce que portait le blason dont s’inspire celui d’Éragny-sur-Oise. L’animal va lentement, s’abrite et laisse une trace. Une larve de mite aussi. Jusqu’à deux ans pour grandir dans un manteau, un tube de soie pour refuge, des grains minuscules derrière elle. Nous suivons ce sillage jusqu’au foyer, puis nous le traitons.',
  societe: {
    titre: 'Société de désinsectisation à Éragny-sur-Oise (95610) : suivre la trace des mites, sans courir après les papillons',
    paras: [
      'On court après un papillon ; on ne court jamais après une larve. Elle est là, à quelques centimètres, dans l’ourlet ou au fond du sachet, et elle ne se presse pas. La **mite des vêtements** met entre un mois et deux ans à boucler son cycle. La **mite alimentaire** va plus vite, une cinquantaine de jours en règle générale, mais ses larves passent elles aussi l’essentiel de leur temps à couvert. Une **société de désinsectisation** sérieuse travaille donc à leur allure : lentement, et sans rien sauter.',
      'Éragny-sur-Oise se partage entre deux époques. En bas, le **Village** aligne ses anciennes fermes le long de la rivière. En haut, le **Plateau** a été bâti avec la ville nouvelle : **57,8 %** des résidences principales de la commune datent de 1971 à 1990 (Insee). Les **18 436 habitants** vivent sur **4,72 km²**, dans un parc de logements fait de **40,3 %** de maisons et de **59,4 %** d’appartements. Le trajet d’une larve n’y est pas le même, et notre visite non plus.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice**, tous les jours de la semaine. Ils savent aussi reconnaître une fausse piste. Des crottes noires dans la réserve ? Voyez [rats et souris à Éragny-sur-Oise](/deratisation/eragny-sur-oise). Des insectes qui ne sortent que la nuit et qui piquent ? Lisez [punaises de lit à Éragny-sur-Oise](/punaises-de-lit/eragny-sur-oise).',
    ],
  },
  chiffres: [
    { valeur: '2 ans', texte: 'c’est la durée que peut atteindre le développement de la mite des vêtements. Rien ne presse, sauf pour vos lainages.', source: UKY_609 },
    { valeur: '57,8 %', texte: 'des résidences principales d’Éragny ont été achevées entre 1971 et 1990 (Insee, 2023) : des cuisines équipées et des celliers qui ont eu le temps de se remplir.', source: INSEE },
    { valeur: '32,3 %', texte: 'comptent cinq pièces ou plus, avec parfois un garage en prime. Autant prévoir une visite qui prend son temps.', source: INSEE },
    { valeur: '1,3 cm', texte: 'environ pour la larve de la mite des vêtements à son plus grand. Elle disparaît sans peine dans la couture d’un gilet.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Éragny-sur-Oise : cinq sentiers à remonter, du Village au Plateau',
    intro: 'La ville descend vers l’Oise et ses maisons changent d’âge avec la pente. À chaque secteur, nous cherchons une trace différente.',
    zones: [
      {
        nom: 'Les anciennes fermes du Village',
        texte: 'Depuis le haut de la côte jusqu’au pont vers Cergy, d’**anciennes fermes** se suivent en longues lignes. Une grange convertie en pièce à vivre peut garder une poutre creuse, une niche, un plancher disjoint. La larve n’en demande pas plus pour s’abriter. Nous suivons les fentes dans le sens de la longueur, un mètre après l’autre, puis nous contrôlons ce qui se trouve au-dessous : tapis, coffre, panier de laine.',
        photo: photoVille('eragny-sur-oise', 'rue-2.jpg', 'Rue en pente bordée de maisons anciennes en pierre à Éragny-sur-Oise', 'Une **rue du Village** : dans une ancienne ferme transformée, un plancher disjoint peut abriter des larves de mites.', 'Chatsam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89ragny-sur-Oise_rue2.JPG'),
      },
      {
        nom: 'Le lavoir, ou l’art de laver avant de ranger',
        texte: 'Une source alimente toujours le **lavoir** couvert de la rue de la Fontaine. On y lavait le linge avant de le plier ; la leçon tient encore. Les larves de la mite des vêtements recherchent les étoffes marquées par la **transpiration**. Une écharpe portée puis rangée telle quelle leur trace un chemin. Si l’étiquette le permet, un lavage à chaud l’efface ; sinon, le nettoyage à sec. Le meuble, lui, se nettoie à part.',
        photo: photoVille('eragny-sur-oise', 'lavoir-3.jpg', 'Galerie couverte du lavoir d’Éragny-sur-Oise, poteaux de bois et bassin', 'Le **lavoir d’Éragny** : un lainage lavé avant d’être rangé attire bien moins les larves de mites.', 'Thomas Bresson', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:2016-02-24_09-53-29_eragny.jpg'),
      },
      {
        nom: 'Le Plateau, de la Challe aux Dix Arpents',
        texte: 'La **Challe**, les **Dix Arpents**, la **Butte**, le **Grillon**, les **Rayes** : ces quartiers sont sortis des champs à partir des années 1970. Dans une résidence, la larve de la mite alimentaire n’a que quelques pas à faire entre le paquet et le plafond, où elle file son cocon. Sa trace est courte, mais verticale. Nous regardons le haut des murs en premier, puis nous redescendons vers l’étagère responsable.',
        photo: photoVille('eragny-sur-oise', 'ligne-5.jpg', 'Immeubles et toits du Plateau d’Éragny-sur-Oise vus depuis la plaine', 'Le **Plateau** vu de la plaine : dans une cuisine d’appartement, le chemin des larves monte du placard au plafond.', 'Akiry', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cergy_-_Eragny_-_Avril_2013_-_Ligne_de_cergy_(5).JPG'),
      },
      {
        nom: 'Les maisons du coteau et leurs jardins',
        texte: 'Entre le haut et le bas, des maisons s’accrochent au **coteau boisé**, au-dessus d’anciennes carrières de calcaire. Avec un jardin en pente peuvent venir un abri, un chalet, un sac de graines pour les oiseaux. La mite alimentaire apprécie ce sac, l’université du Kentucky le confirme. Quand des papillons rejoignent la cuisine sans qu’aucun paquet soit atteint, nous partons vers l’abri avec une lampe.',
        photo: photoVille('eragny-sur-oise', 'carriere-pepin-08.jpg', 'Maisons à toits de tuiles au sommet du coteau boisé d’Éragny-sur-Oise', 'Le **coteau d’Éragny** : des graines pour oiseaux dans un abri de jardin peuvent nourrir les mites de la cuisine.', 'Chatsam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Carri%C3%A8re_%C3%A0_P%C3%A9pin_-_%C3%89ragny_08.jpg'),
      },
      {
        nom: 'Le quartier de la gare et l’ancienne papeterie',
        texte: 'Près de la gare d’**Éragny-Neuville**, une **papeterie** a longtemps fait travailler le quartier ; un théâtre occupe aujourd’hui une partie de ses murs. Le papier nous rappelle un point utile : un sachet de farine en est fait, et il se referme mal. Voyageurs pressés ou non, les habitants du secteur gagnent à transvaser leurs achats dès le retour. Une trace de farine sur l’étagère, un fil collé au paquet voisin, et la piste commence.',
        photo: photoVille('eragny-sur-oise', 'gare.jpg', 'Bâtiment et quais de la gare d’Éragny-Neuville', 'La **gare d’Éragny-Neuville** : au retour des courses, verser la farine dans un bocal coupe la route aux mites alimentaires.', 'Chatsam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89ragny-sur-Oise_gare_1.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Éragny-sur-Oise : à chaque espèce son allure et sa trace',
    intro: 'Avant de regarder l’insecte, regardez ce qu’il a laissé. Puis envoyez-nous une image, même imparfaite, sur WhatsApp : l’identification est offerte.',
    items: [
      {
        nom: 'La pressée : mite alimentaire en vol',
        texte: 'C’est elle qui vous fait lever la tête. Ailes **grises puis cuivrées**, vol hésitant, préférence pour la cuisine : la **pyrale des fruits secs** ne vit adulte que pour se reproduire. Dans les meilleures conditions, le cycle complet peut se réduire à **vingt-cinq jours**, d’après l’université du Kentucky. Plusieurs papillons le même soir signifient que l’infestation n’est pas née hier.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une aile bicolore, un cycle court, et un paquet infesté non loin.' },
      },
      {
        nom: 'L’immobile : la même, au bout du chemin',
        texte: 'Trouvée sans vie sur un rebord, elle indique une direction. Notez l’endroit, puis cherchez dans un rayon de quelques mètres une **toile dans la farine**, une larve **blanc sale à rosée**, une enveloppe de cocon dans un angle. Les deux couleurs de l’aile se lisent encore et confirment l’espèce sans hésitation.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire au terme de sa vie** : le bout d’une piste qui ramène à une étagère.' },
      },
      {
        nom: 'La lente : mite des vêtements',
        texte: 'Dorée, **7 à 10 mm**, elle se déplace dans les plis et fuit la lumière. L’adulte ne prend aucune nourriture. La femelle confie **40 à 50 œufs** à une matière animale : laine, soie, fourrure, plume, feutre, cuir. À partir de là, tout se joue sans bruit, pendant des semaines ou des saisons entières.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une teinte dorée, une vie à l’ombre, une descendance qui prend son temps.' },
      },
      {
        nom: 'Le sillage : soie, grains et fibres coupées',
        texte: 'Ce que laisse la larve vaut une signature. Des **tubes ou des plaques de soie** posés sur la laine, des **crottes** de la couleur du fil, une surface rasée qui suit une couture. L’escargot a sa bave ; elle a cela. Des mues poilues, isolées, sans soie, appartiennent à l’anthrène, dont le parcours se recherche autrement.',
        photo: { ...PH_DEGATS, legende: 'Un **sillage de larves** dans la laine : fibres rongées, petits grains sombres au creux du tissage.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une infestation de mites passe si longtemps inaperçue à Éragny-sur-Oise',
    paras: [
      '**Premier limaçon, la lenteur.** Un pull ne se troue pas en une nuit. Il s’amincit, perd ses poils, puis cède à l’endroit le plus usé, si bien que l’on peut croire à un accident de lavage. Comme le développement peut s’étaler sur deux ans, le vêtement mis en cause n’est pas toujours celui par lequel tout a commencé. Remontez aux lainages plus anciens, à ceux que vous n’avez plus portés depuis deux hivers.',
      '**Deuxième limaçon, l’abri.** Une larve ne se promène pas à découvert. Elle s’enveloppe de soie, se glisse sous un tapis, dans une rainure, derrière une plinthe. Dans un pavillon du Plateau, un cellier ou un garage peut lui offrir la même tranquillité qu’une grange du Village. Le calme importe davantage que l’âge du bâtiment.',
      '**Troisième limaçon, la trace.** Elle existe toujours, mais il faut une lampe pour la voir. Une étagère claire essuyée le dimanche et tachée de poudre le mercredi parle d’elle-même. Un fil tendu entre deux paquets aussi. Le ménage courant efface ces indices sans atteindre leur auteur ; mieux vaut donc les photographier avant de passer l’éponge.',
      '**Quatrième limaçon, la coquille.** Celle-là est pour vous. Un bocal à joint, une housse zippée, un bac étanche pour les croquettes : tout ce qui se ferme vraiment vous donne l’avantage. Le chauffage d’un logement permet aux mites alimentaires de se reproduire en toute saison ; une denrée hors d’atteinte leur retire l’unique chose dont elles ne peuvent se passer.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Éragny-sur-Oise (95610) : aller lentement pour ne pas revenir',
    etapes: [
      { t: 'La première trace', x: 'Une photo du trou, du fil ou du papillon, envoyée par WhatsApp. Nous en déduisons l’espèce et vous indiquons un prix : **dès 120 € TTC** pour une seule pièce, un devis gratuit pour un pavillon entier ou une activité professionnelle ([combien coûte un traitement contre les mites](/tarifs/mites)).' },
      { t: 'La piste', x: 'Le technicien suit les signes de proche en proche, d’un papillon à un cocon, d’un cocon à une fente, d’une fente à une source. Il examine aussi le garage, l’abri ou la cave si vous en disposez. Il s’arrête quand il tient l’objet, pas quand il est fatigué de chercher.' },
      { t: 'Le nettoyage du sillage', x: 'La source quitte la maison. On **aspire** la soie, les larves, les cocons ; la **vapeur sèche** suit la même ligne sur les surfaces résistantes ; les textiles fragiles sont confiés au **froid**. Dans les fissures profondes, un **insecticide professionnel** peut être nécessaire, à l’écart de tout ce qui se mange, se porte ou touche la peau.' },
      { t: 'La patience', x: 'Une larve lente peut avoir échappé au premier regard. Des **pièges à phéromones** gardent la zone sous surveillance, et la **garantie de 1 an** couvre largement les mois utiles, avec un nouveau passage si besoin. L’attestation de traitement vous est remise si votre bailleur l’attend.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Éragny-sur-Oise (95610) : cinq pistes types, du bocal au grenier',
    cas: [
      { t: 'La pièce née d’une ancienne grange', x: 'Imaginons une belle pièce sous charpente, un grand tapis, et des bords qui s’effilochent. La source pourrait être le tapis ; elle pourrait aussi être un nid vide au-dessus d’une poutre. Le technicien examine les deux. Selon ce qu’il trouve, il retire le nid, passe la vapeur sèche sur le tapis et traite les jours du plancher.' },
      { t: 'Le cellier du pavillon', x: 'Situation type sur le Plateau : le cellier accueille les packs d’eau, l’épicerie d’avance et le manteau de ski. Les deux mites peuvent y vivre côte à côte sans se gêner. Nous séparons les denrées des étoffes, traitons chaque groupe à sa manière, et conseillons de ne plus les ranger dans le même espace.' },
      { t: 'Le studio et ses placards d’angle', x: 'Supposons un petit logement où un papillon apparaît tous les dix jours, pas davantage. C’est peu, et c’est justement ce qui endort. Dans un placard d’angle, un paquet de lentilles a glissé derrière le plateau tournant. L’**exterminateur** dégage le meuble, aspire le fond, chauffe les joints : la piste était courte, mais personne ne l’avait suivie.' },
      { t: 'La cabane au bout du jardin', x: 'Une famille fictive nourrit les mésanges et range le sac dans une cabane fermée à clé. En novembre, des ailes cuivrées tournent dans la buanderie voisine. Le sac est jeté, la cabane vidée et assainie, puis la buanderie contrôlée et incluse dans le traitement. Le prochain sac tiendra dans un bidon à couvercle, ouvert et refermé à chaque fois.' },
      { t: 'La réserve du restaurant avant la réouverture', x: 'Prenons une petite cuisine professionnelle qui a fermé trois semaines : dix sortes de farine, des sacs entamés, une étagère que personne n’a regardée. Avant la reprise, nous inspectons la réserve, écartons les lots douteux avec le responsable et traitons les fentes hors des heures de service. Les denrées reviennent ensuite, en bacs fermés.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Éragny-sur-Oise : remonter la piste pour savoir qui règle',
    paras: [
      'La trace mène à un responsable, au sens pratique du terme. Si elle conduit à vos courses, à votre garde-robe ou à un tapis personnel, le traitement est **à votre charge**. Cela vaut pour les **61,6 %** de ménages propriétaires de la commune, et en général pour les locataires. La somme reste contenue lorsque l’on agit avant que d’autres pièces soient atteintes.',
      'Si elle conduit à un meuble fourni avec le logement, et que vous veniez d’arriver, tournez-vous vers le **propriétaire**. L’article 6 de la loi du 6 juillet 1989 lui impose de remettre un logement exempt de nuisibles et de parasites ; service-public.fr rappelle qu’un logement infesté n’est pas décent. La lenteur ne vous rend pas service ici : signalez les faits dès que vous les constatez.',
      'Si elle s’arrête devant une porte commune, local à vélos, sous-sol, gaine, prévenez le **syndic**. Il décide de la désinsectisation de ces espaces, dont le coût peut figurer parmi les charges récupérables. Pour préparer votre courrier, appuyez-vous sur [nuisibles en location : les règles de partage](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement contre les mites à Éragny-sur-Oise ?', a: 'Il débute à **120 € TTC** pour une cuisine ou une penderie, au Village comme sur le Plateau. Une maison avec cellier, garage et étage atteints reçoit un devis gratuit, calculé sur la base de vos photos ([page tarifs](/tarifs/mites)).' },
    { q: 'J’habite une ancienne ferme du Village : les poutres peuvent-elles nourrir des mites ?', a: 'Non, le bois n’entre dans le régime d’aucune des deux. Une poutre peut seulement leur servir d’**abri**, ou porter un nid d’oiseau dont les plumes, elles, sont mangées. Le traitement vise donc les fentes et le nid, pas la charpente elle-même.' },
    { q: 'Mon pavillon du Plateau a un cellier sans fenêtre : est-ce un problème ?', a: 'L’obscurité convient à la mite des vêtements, et l’absence de passage convient aux deux espèces. Le cellier n’est pas fautif, son contenu peut l’être. Rangez-y des denrées sous couvercle, déplacez les lainages ailleurs, et passez-y une lampe au moins une fois par saison.' },
    { q: 'Je vis près de l’Oise et je range des plaids dans un bateau ou un cabanon : que craindre ?', a: 'Un plaid en laine laissé plusieurs mois dans un lieu fermé peut accueillir des larves. Nettoyez-le avant de le remiser, glissez-le dans une housse étanche et sortez-le de temps en temps. S’il est déjà percé, gardez-le emballé jusqu’à notre avis, sans le rapporter dans une chambre.' },
    { q: 'L’hiver au bord de la rivière est froid : cela tue-t-il les mites de l’abri ?', a: 'On ne peut pas s’y fier. Pour des textiles, le froid n’agit qu’entre **−18 et −20 °C**, maintenu au moins deux semaines. Un abri de jardin n’offre ni cette température ni cette régularité. Un congélateur, si, à condition d’emballer correctement la pièce.' },
    { q: 'Nous quittons un appartement des Dix Arpents : comment ne pas emporter les mites ?', a: 'Contrôlez avant d’emballer, jamais après. Farines, graines et croquettes voyagent en boîtes fermées ; les lainages partent propres, en sacs étanches ; les tapis se roulent une fois les deux faces aspirées. Au moindre signe, appelez-nous : un traitement avant le départ vaut mieux que deux après l’arrivée.' },
    { q: 'Un papillon toutes les deux semaines, est-ce une infestation ?', a: 'C’en est peut-être le début, ou la queue. Dans les deux cas, un insecte régulier suppose une source active. Relevez les dates et ouvrez les paquets les moins utilisés. Attendre d’en voir davantage revient à laisser une génération de plus s’installer.' },
    { q: 'Pouvez-vous intervenir dans une copropriété de la Challe ou des Rayes ?', a: 'Oui, dans un appartement isolé ou dans plusieurs logements à la demande du syndic. Dites-nous comment accéder à la résidence et s’il existe des caves. L’attestation peut être établie par logement, ce qui simplifie les échanges avec le gestionnaire.' },
    { q: 'Combien de temps une larve de mite des vêtements peut-elle rester dans un manteau ?', a: 'Des semaines, des mois, et jusqu’à **deux ans** pour l’ensemble du cycle. C’est pourquoi un manteau remisé l’an dernier peut révéler une infestation bien plus vieille. Contrôlez aussi celui qui était pendu contre lui.' },
    { q: 'Et une larve de mite alimentaire dans un paquet ?', a: 'Sa croissance est plus courte. Un cycle typique tourne autour de **cinquante jours**, avec des extrêmes de trente à trois cents selon Wikipédia, et l’université du Kentucky donne vingt-cinq jours au plus rapide. Un paquet ouvert depuis deux mois a donc pu voir passer plusieurs générations.' },
    { q: 'Que faire d’un cocon trouvé dans un angle du plafond ?', a: 'Photographiez-le, aspirez-le, puis regardez les autres angles de la pièce. Un cocon signale qu’une larve a quitté sa nourriture à proximité. L’enlever est utile, mais ne remplace pas la recherche de l’aliment dont elle provient.' },
    { q: 'Les mites alimentaires vont-elles dans le café et le thé ?', a: 'Elles peuvent, comme dans le cacao et les épices. On y pense moins qu’à la farine, d’où leur intérêt pour l’enquête. Ouvrez la boîte de thé en vrac et le café moulu du fond, regardez sous le couvercle : un voile de soie s’y voit bien.' },
    { q: 'Dois-je laver tout le contenu de mon armoire ?', a: 'Commencez par ce qui est en matière animale, puis par ce qui la touchait. Le reste peut attendre d’être inspecté. Lavage à chaud, sèche-linge ou nettoyage à sec selon les étiquettes. Pendant ce temps, l’armoire vide est aspirée et traitée, sinon vos efforts seront vite perdus.' },
    { q: 'La vapeur sèche abîme-t-elle un tapis ancien ?', a: 'Elle le peut, si les teintures ou la colle sont fragiles. Le technicien fait donc un essai sur un coin caché. En cas de doute, il propose le **froid** ou renonce. Un tapis qui a traversé trois générations mérite dix minutes de prudence.' },
    { q: 'Utilisez-vous toujours un insecticide contre les mites ?', a: 'Non. Un foyer limité peut être réglé par le retrait de la source, l’aspiration et la chaleur. Le produit intervient quand des larves restent hors de portée, dans une fissure par exemple. Il n’est jamais appliqué sur la nourriture, les vêtements ou la literie.' },
    { q: 'À quoi servent les phéromones dans vos pièges ?', a: 'À tromper les mâles, attirés comme par une femelle, puis retenus par une surface collante. Les pontes déjà faites n’en sont pas affectées. Pour nous, c’est un outil de **suivi** : il dit si le traitement tient dans la durée.' },
    { q: 'Mon chat dort sur le tapis infesté : court-il un risque avec les mites ?', a: 'Elles ne piquent pas et on ne leur connaît pas de maladie transmissible. Signalez-nous tout de même sa présence avant l’intervention, ainsi que son panier s’il contient de la laine. Le traitement s’appuiera de préférence sur l’aspiration et la vapeur dans les pièces où il vit.' },
    { q: 'Comment faire la différence entre une mite et un anthrène quand il n’y a que des trous ?', a: 'Cherchez la soie. Sa présence désigne la mite des vêtements ; son absence, avec des peaux velues, oriente vers l’anthrène. Certains lainages portent les deux. Notre comparatif des [deux familles de mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) complète l’examen.' },
    { q: 'Quelles sont vos zones d’intervention contre les mites autour d’Éragny-sur-Oise ?', a: 'Nous venons aussi à [Cergy](/mites/cergy), [Pontoise](/mites/pontoise), [Saint-Ouen-l’Aumône](/mites/saint-ouen-l-aumone), [Conflans-Sainte-Honorine](/mites/conflans-sainte-honorine) et [Herblay-sur-Seine](/mites/herblay-sur-seine). Toute l’Île-de-France est couverte par notre [service contre les mites](/services/mites).' },
    { q: 'Quel est le meilleur moment pour vous appeler ?', a: 'Dès la première trace, avant le grand ménage qui l’effacera. Notre ligne, le **07 68 07 72 19**, répond aussi le soir et le week-end. Vous pouvez envoyer vos photos par WhatsApp et recevoir un devis gratuit sans vous déplacer.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Éragny-sur-Oise', 'blason, Village, Plateau, lavoir, ancienne papeterie, carrières, enseignement'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Éragny-sur-Oise (95610) : sept pas, sans se presser',
      points: [
        '**Regarder** : soie, grains, fibres coupées, poudre sur l’étagère.',
        '**Photographier** avant le ménage, qui efface la piste.',
        '**Remonter** du papillon au cocon, du cocon à la denrée ou au tissu.',
        '**Retirer** la source en sac noué, hors de la maison.',
        '**Traiter** le trajet entier : aspiration, vapeur sèche, froid, insecticide dans les fentes s’il le faut.',
        '**Prix** : à partir de 120 € TTC, devis offert, garantie d’un an ([voir le détail](/tarifs/mites)).',
        '**Urgence** : nous répondons chaque jour, soir et week-end, à tarif constant.',
      ],
    },
    barometre: 'Les durées de développement varient avec la température ; nous citons donc des fourchettes, et leurs auteurs en bas de page. Pour prolonger : [mites dans la cuisine, les causes](/blog/mites-alimentaires-cuisine) et [mites dans les vêtements, le guide](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'La trace ne vous dit rien ? D’autres insectes en laissent de semblables. Notre page [reconnaître un nuisible](/identifier-nuisible) les met en images les uns à côté des autres.',
    methodes: {
      titre: 'Élimination des mites à Éragny-sur-Oise : du geste le plus lent au plus ciblé',
      intro: 'La bonne vitesse dépend de la matière. Le traitement d’une étagère tient en une visite, celui d’une étole de soie réclame deux semaines de froid.',
      items: [
        { t: 'Très lent : le froid', x: 'Quatorze jours au congélateur, au minimum, entre −18 et −20 °C, dans un sac hermétique. C’est le traitement le plus long, mais la fibre n’est ni mouillée ni chauffée. Idéal pour ce que l’on ne porte pas tous les jours.' },
        { t: 'Lent : l’aspiration méthodique', x: 'Centimètre par centimètre, le long des plinthes, dans les perçages, sous les tapis. Ce travail ingrat retire une grande part de la population, œufs compris, et prépare la suite.' },
        { t: 'Rapide : la vapeur sèche', x: 'La chaleur traverse la surface et surprend les larves dans leur tube. Elle s’emploie sur les supports solides, après un essai, et demande de couvrir toute la zone sans laisser d’îlot.' },
        { t: 'Ciblé : l’insecticide', x: 'Une fissure, un dos de meuble fixe, un vide sous plancher. Le technicien Certibiocide dépose le produit là, et nulle part ailleurs. Il vous précise quand rouvrir la pièce.' },
        { t: 'Au long cours : les pièges', x: 'Ils restent en place après notre départ. Leur lecture, espacée de quelques semaines, montre si les mâles se raréfient. À eux seuls, ils ne viennent à bout d’aucune infestation.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que vous apporte notre société de désinsectisation à Éragny-sur-Oise',
      items: [
        { t: 'Du temps passé sur place', x: 'Nous ne traitons pas une pièce au hasard : la recherche fait partie de l’intervention, et c’est elle qui évite de recommencer.' },
        { t: 'Une lecture des traces', x: 'Tube, plaque, grain ou mue : ces détails désignent l’espèce et la zone active. Vous les verrez avec nous.' },
        { t: 'Un tarif lisible', x: 'La somme est donnée avant la visite, à partir de 120 € TTC, et ne dépend ni de l’heure ni du jour.' },
        { t: 'Des techniques sans produit', x: 'Chaleur, froid, aspiration : quand elles suffisent, nous n’allons pas plus loin.' },
        { t: 'Une expérience des deux bâtis', x: 'Murs de pierre en bas, cloisons légères en haut : l’ordre des vérifications change, l’exigence non.' },
        { t: 'Un engagement sur un an', x: 'La garantie laisse aux larves les plus lentes le temps de se trahir. Le traitement est jugé sur la durée.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Éragny-sur-Oise : garder la piste lisible',
      faire: [
        'Prendre en photo **chaque trace**, avec un objet pour donner l’échelle.',
        'Placer une **feuille blanche** sous un paquet suspect et regarder ce qui tombe.',
        'Emballer les lainages percés dans un sac **bien fermé**, étiqueté.',
        'Regarder le **haut des murs** de la cuisine, angle après angle.',
        'Vérifier les réserves de **l’abri**, du garage et du cellier.',
      ],
      eviter: [
        'Faire un **grand ménage** avant d’avoir noté où se trouvaient les insectes.',
        'Vider un aérosol dans la **penderie** ou sur le lit.',
        'Étendre un tapis infesté **sur un autre**.',
        'Réchauffer l’abri ou le garage **en pensant chasser** les larves.',
        'Baisser la garde après **quinze jours** sans papillon.',
      ],
      note: 'Si la trace consiste en petites peaux brunes et velues, changez de coupable : notre article [anthrènes, d’où viennent-ils et comment les traiter](/blog/anthrenes-origine-traitement) décrit leur passage.',
    },
    tarifsIntro: 'À Éragny-sur-Oise, le prix du traitement reflète la longueur de la piste : une étagère, une pièce, ou une maison avec dépendances. Nous l’estimons d’après vos photos, gratuitement, et nous vous le confirmons avant de venir.',
    garantie: {
      titre: 'Un an de garantie à Éragny-sur-Oise : à la mesure des mites les plus lentes',
      paras: [
        'Un cocon oublié peut s’ouvrir après notre passage. Un papillon seul, dans les semaines suivantes, n’a donc rien d’inquiétant. Ce que nous surveillons avec vous, c’est la suite : une nouvelle soie, une poudre fraîche, des prises qui repartent dans le piège.',
        'Si l’un de ces signes se manifeste dans **les douze mois**, écrivez-nous. Nous reprenons la piste depuis le dernier point contrôlé et nous appliquons un nouveau traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Éragny-sur-Oise : une trace dans la réserve, et tout le stock est en question',
      intro: 'Commerces, restaurants, hébergements : nous adaptons l’heure et la méthode à votre activité ([interventions pour les professionnels](/professionnels)).',
      items: [
        { t: 'Restauration et métiers de bouche', x: 'Un fil dans un sac de farine doit conduire à inspecter toute l’étagère. Le règlement (CE) n° 852/2004 attend de vous une maîtrise des nuisibles ; notre attestation en garde la preuve.' },
        { t: 'Hôtels', x: 'La ville en compte **deux, soit 129 chambres** (Insee). Moquettes, rideaux et couvertures y sont à surveiller ; la vapeur sèche permet de traiter une chambre sans immobiliser l’étage.' },
        { t: 'Théâtres et compagnies', x: 'Costumes en laine, marionnettes habillées, rideaux lourds : ces pièces dorment entre deux tournées. Nous inspectons les réserves et protégeons les matières fragiles par le froid.' },
        { t: 'Épiceries et supérettes', x: 'Le rayon des farines, des noix et des aliments pour animaux mérite un contrôle à réception. Les lots tissés sont retirés, les rails et les fonds de rayon assainis après la fermeture.' },
      ],
    },
    prevention: {
      titre: 'Rentrer dans sa coquille : cinq façons de fermer la porte aux mites',
      items: [
        { t: 'Un bidon pour les graines', x: 'Rigide, avec un couvercle qui se visse. Le sac d’origine, même roulé, reste une porte entrouverte.' },
        { t: 'Un passage au bassin', x: 'Comme au lavoir : on lave d’abord, on range ensuite. Le vêtement porté une fois compte aussi.' },
        { t: 'Deux rangements plutôt qu’un', x: 'D’un côté ce qui se mange, de l’autre ce qui se porte. En cas d’alerte, la recherche est deux fois plus courte.' },
        { t: 'Une lampe dans le cellier', x: 'On voit mieux, on y va davantage, et l’on repère la première poudre au lieu de la dixième.' },
        { t: 'Un tour de maison au changement d’heure', x: 'Deux dates faciles à retenir pour soulever les tapis, ouvrir les housses et relire les étiquettes des bocaux.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Éragny-sur-Oise (95610) : quand la lenteur n’est plus permise',
      paras: [
        'Stock d’un restaurant contaminé, costumes à sortir dans deux jours, larves au-dessus de la chaise haute : il arrive que tout s’accélère. Nos équipes prennent ces **urgences** le soir, le dimanche et les jours fériés, au même prix que le reste de la semaine.',
        'Le **07 68 07 72 19** est la ligne à composer, ou à enregistrer pour WhatsApp. Un **exterminateur de mites** vous guide sur les premiers gestes, annonce le tarif et organise sa venue à Éragny-sur-Oise.',
      ],
    },
    mairieNote: 'Un logement privé infesté de mites n’appelle pas l’intervention de la **mairie** d’Éragny-sur-Oise. Votre interlocuteur est le **propriétaire** si vous louez, le **syndic** pour les parties communes. Le service d’hygiène peut toutefois être saisi pour un logement insalubre qui dissémine des insectes autour de lui.',
  },
}

export default fiche
