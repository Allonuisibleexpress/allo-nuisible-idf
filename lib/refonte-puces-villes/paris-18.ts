// Puces à Paris 18e (75018) : page refondue le 24/12/2026. Angle : petites copropriétés de la butte, logements en étage, cours
// et chats du voisinage. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-18.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75118', 'Paris 18e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 18e Arrondissement (75118) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75118' }
const WIKI_P18 = wiki('18e arrondissement de Paris', 'quartiers administratifs, limites, anciennes communes de Montmartre et de la Chapelle, squares, transports')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Il est roux, il est à tout le monde et à personne. Il traverse la cour vers dix-huit heures, dort sur le paillasson du deuxième et connaît la fenêtre de la cuisine. Le jour où des puces apparaissent dans l’immeuble, chacun pense à lui. A-t-on raison ? Dans le 18e, notre enquête part de la cour, monte l’escalier et s’arrête là où se trouvent vraiment les larves.',
  societe: {
    titre: 'Société de désinsectisation à Paris 18e (75018) : huit voisins, une cour et une décision à prendre ensemble',
    paras: [
      'Sur la butte et dans les rues qui l’entourent, une copropriété peut tenir en quelques boîtes aux lettres. Pas de gardien, un syndic que l’on croise dans l’escalier parce qu’il habite au premier, une cour où sèchent des draps. Cette échelle a un avantage : en deux conversations, tout le monde est au courant. Elle a aussi un défaut : tout le monde a une opinion. Notre **société de désinsectisation** apporte ce qui manque à ces discussions, une inspection et des indices que l’on peut montrer.',
      'Nous séparons trois lieux qui se confondent vite dans le récit : la cour, les circulations, les logements. Un chat peut dormir dans la première sans que les puces atteignent le deuxième étage. À l’inverse, un studio sous les toits peut être infesté par le petit chien d’un ami, sans que l’animal du voisinage y soit pour rien. Chaque lieu a son responsable, son traitement et sa priorité. L’élimination commence là où l’insecte se reproduit, pas là où l’on en parle le plus.',
      'Nos techniciens, titulaires du **Certibiocide**, viennent de **Saint-Maurice** tous les jours de la semaine, soir et week-end compris. Une rue en escaliers, un passage fermé, un digicode capricieux ? Prévenez-nous, le matériel se porte à la main. Pour d’autres hôtes de l’immeuble, l’arrondissement dispose de pages consacrées aux [rats et souris](/deratisation/paris-18), aux [cafards](/cafards/paris-18) et aux [punaises de lit](/punaises-de-lit/paris-18).',
    ],
  },
  chiffres: [
    { valeur: '35 147', texte: 'résidences principales du 18e ont été achevées avant 1919, soit 34,8 % de celles construites avant 2021. Escaliers de bois, planchers anciens, caves : des surfaces à lire avec soin avant tout traitement.', source: INSEE },
    { valeur: '62,2 %', texte: 'des résidences principales comptent une ou deux pièces. Un chat du voisinage qui s’invite dans un studio en occupe aussitôt tout l’espace.', source: INSEE },
    { valeur: '25 œufs', texte: 'par jour environ : la ponte d’une femelle de puce du chat. Ils glissent du pelage et restent là où l’animal s’est couché.', source: WIKI_FELIS },
    { valeur: '50 / 35 / 10 / 5', texte: 'œufs, larves, cocons, adultes, en pourcentage : la répartition d’une population de puces. Le chat aperçu dans la cour ne porte donc qu’une petite part de l’histoire.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Paris 18e : suivre le chat, de la butte Montmartre à la Chapelle',
    intro: 'Les Grandes-Carrières, Clignancourt, la Goutte-d’Or et la Chapelle n’ont ni le même relief ni les mêmes immeubles. Un animal errant ne s’y déplace donc pas de la même façon. Voici cinq terrains, et ce que nous y cherchons.',
    zones: [
      {
        nom: 'Le haut de Montmartre : jardinets, haies et murs mitoyens',
        texte: 'Sur le haut de la butte, quelques maisons gardent un jardin derrière une haie. L’Insee dénombre 742 maisons dans tout l’arrondissement : peu, mais chacune possède des recoins qu’un appartement ignore. Un chat passe par le mur, choisit un abri à l’ombre, y revient. Nous regardons l’appentis, le dessous d’un escalier extérieur, un coussin oublié sur une chaise. La haie elle-même n’est pas la cible : on ne pulvérise pas un jardin à l’aveugle. On retire le couchage, on ferme l’abri une fois l’animal sorti, puis on inspecte l’intérieur.',
        photo: photoVille('paris-18', 'allee-des-brouillards.jpg', 'Une maison blanche à lucarnes et toit d’ardoise derrière une haie et des arbres, allée des Brouillards', 'Derrière la haie de l’**allée des Brouillards** : dans un jardin, un abri sec et sombre intéresse davantage un chat qu’une pelouse.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1260938_Paris_XVIII_allee_des_Brouillards_rwk.jpg'),
      },
      {
        nom: 'Le versant de la vigne : immeubles en pente et courettes en contrebas',
        texte: 'La pente joue des tours. Un appartement peut être au troisième étage côté rue et presque de plain-pied à l’arrière. Un chat entre alors par une fenêtre que l’on croyait hors de portée. Avant de conclure qu’il n’y a « aucun accès », nous faisons le tour du bâtiment. Quelle fenêtre reste entrouverte ? Donne-t-elle sur un toit, un muret, une terrasse voisine ? Des poils sur l’appui répondent mieux qu’une supposition. Une moustiquaire solide ou une ouverture limitée règle ce passage sans fâcher personne.',
        photo: photoVille('paris-18', 'vigne-de-montmartre.jpg', 'Des rangs de vigne en pente devant des maisons et des immeubles de Montmartre', 'La **vigne de Montmartre** et sa pente : ici, un troisième étage peut avoir une fenêtre à portée de moustaches.', 'Shadowgate', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Vigne_de_Montmartre,_Paris_9_September_2013.jpg'),
      },
      {
        nom: 'Grandes-Carrières : l’étage élevé et le chien qui descend quatre fois par jour',
        texte: 'Vers Lamarck, Carpeaux et Guy-Môquet, l’animal suspect porte une laisse. Il descend au square, remonte par l’escalier, s’arrête chez une voisine pour une caresse. Au cinquième, on se croit loin du sol ; lui fait la liaison plusieurs fois dans la journée. L’entrée du logement devient le premier lieu à contrôler : paillasson, tapis de couloir, panier près du radiateur. Dans l’escalier, un sol dur balayé régulièrement est peu favorable aux larves, tandis qu’un vieux tapis bloqué sous des barres leur convient mieux.',
        photo: photoVille('paris-18', 'square-carpeaux.jpg', 'Le kiosque à musique du square Carpeaux sous les grands arbres', 'Le kiosque du **square Carpeaux** : au retour de promenade, l’entrée de l’appartement se contrôle avant le salon.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1340591_Paris_XVIII_square_Carpeaux_kiosque_rwk.jpg'),
      },
      {
        nom: 'La Goutte-d’Or : commerces au pied, familles au-dessus, chats au milieu',
        texte: 'Une réserve alimentaire attire des souris, les souris attirent un chat, le chat dort sur des cartons. La chaîne est logique et chaque maillon demande une réponse différente. Dans ces rues commerçantes, nous vérifions s’il y a des rongeurs avant de nous concentrer sur les puces. Le commerçant range et ferme sa réserve, le syndic s’occupe de la cour, les habitants signalent les piqûres avec leur étage. Personne n’a tort, à condition que tout le monde agisse dans la même période.',
        photo: photoVille('paris-18', 'rue-de-la-goutte-d-or.jpg', 'Une rue pavée de la Goutte-d’Or bordée d’immeubles anciens', 'La **rue de la Goutte-d’Or** : entre une boutique et les étages, on cherche le chemin des souris avant celui des puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Goutte_Or_-_Paris_XVIII_(FR75)_-_2025-02-01_-_3.jpg'),
      },
      {
        nom: 'La Chapelle : résidences et rez-de-jardin près des voies',
        texte: 'À l’est, les voies ferrées des gares du Nord et de l’Est isolent le quartier de la Chapelle du reste de l’arrondissement. On y trouve des résidences, avec parfois des locaux de plain-pied. Un gardien peut y connaître les animaux par leur nom, ce qui nous aide. Les points à examiner sont le dessous d’une rampe, un local technique mal fermé, une cave accessible depuis le parking. Si un logement en rez-de-jardin est touché, nous partons de sa porte-fenêtre et nous avançons vers l’intérieur.',
        photo: photoVille('paris-18', 'jardins-d-eole.jpg', 'Les pelouses et la promenade des jardins d’Éole devant des immeubles', 'Les **jardins d’Éole** en plein soleil : une pelouse sèche et lumineuse attire peu les puces, un local sombre leur convient mieux.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1060192_Paris_XVIII_jardins_d%27Eole_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Innocenter ou accuser le chat du quartier : les quatre pièces du dossier',
    intro: 'Un animal qui se gratte n’est pas un verdict. Il peut avoir une allergie, une dermatose ou simplement très chaud. Pour parler de puces, il faut au moins un de ces éléments, trouvé chez vous ou dans la cour.',
    items: [
      {
        nom: 'Pièce n° 1 : l’adulte, vu de près',
        texte: 'Elle mesure au plus **3 millimètres**, n’a pas d’ailes et court entre les poils avant de sauter. Son corps étroit et brun la distingue d’un moucheron ou d’un petit coléoptère de placard. L’espèce dominante, baptisée puce du chat, constitue plus de **90 %** de celles que l’on relève sur les chiens et les chats. Un voisin qui n’a qu’un teckel peut donc en héberger. Le nom de l’insecte ne vaut pas aveu pour le félin.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : un nom trompeur, puisqu’elle voyage aussi bien sur le chien de l’étage du dessus.' },
      },
      {
        nom: 'Pièce n° 2 : la larve, là où l’animal a dormi',
        texte: 'Si une larve est présente sur le tapis de cour ou au fond d’une caisse, alors oui, l’abri du chat est un lieu de développement. Elle est blanchâtre, sans pattes, plus proche d’un fil que d’un insecte. Elle ne monte pas dans les étages par ses propres moyens. Sa découverte limite le périmètre au lieu de l’agrandir : on évacue le couchage, on traite l’endroit, on vérifie les pièces voisines.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un carton ou sous un plaid de cour, elle montre où l’animal passe ses nuits.' },
      },
      {
        nom: 'Pièce n° 3 : le cocon, témoin d’un passage ancien',
        texte: 'Le chat a disparu depuis l’automne et les piqûres commencent au printemps ? Le cocon explique ce décalage. L’insecte formé peut patienter jusqu’à **douze mois** au frais. On le découvre contre une plinthe d’entrée, sous une marche, au fond d’un placard à balais. Il a l’aspect d’un grain de poussière feutré. Avant de reprocher sa présence au nouvel animal du troisième, regardez ce que l’ancien a laissé.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** au pied d’un mur : le visiteur est parti depuis longtemps, les puces attendent encore.' },
      },
      {
        nom: 'Pièce n° 4 : les boutons, à dater et à situer',
        texte: 'Plusieurs habitants comparent leurs chevilles dans l’escalier : la scène est classique, la preuve reste faible. Une puce atteint 18 centimètres de hauteur en sautant, ce qui rend le bas des jambes accessible. Un moustique y pique aussi. Demandez à chacun s’il a été atteint dans la cour, sur le palier ou chez lui. La réponse vaut mieux que la comparaison des rougeurs, qui relèvent du médecin ou du pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres groupées** : le lieu où elles apparaissent fait avancer l’enquête, pas leur nombre.' },
      },
    ],
  },
  local: {
    titre: 'Le chat qui n’est à personne : quatre décisions pour une petite copropriété du 18e',
    paras: [
      '**Décider de ce que l’on fait du chat, d’abord.** Est-il vraiment sans maître ? Une affichette avec sa photo dans le hall et chez les commerçants du coin de la rue apporte parfois la réponse en deux jours. S’il porte un collier ou une identification, son propriétaire doit savoir qu’il héberge des puces et consulter un vétérinaire. S’il n’a personne, une association de protection animale ou la Ville peut vous orienter. Ni le déplacer de force, ni lui appliquer un produit : c’est dangereux pour lui et cela ne traite pas votre couloir.',
      '**Décider de l’endroit où il ne dormira plus.** Une cour comporte rarement plus de trois ou quatre bons abris : un local à vélos, une descente de cave, un renfoncement sous l’escalier, une vieille caisse. On les visite à la lampe. Les textiles souillés sont mis dans un sac fermé et jetés. On balaie, on inspecte, on ferme, après s’être assuré qu’aucun animal ne reste derrière la porte. Une gamelle déplacée chaque soir par une voisine attentionnée peut entretenir l’habitude ; parlez-en avec elle, avec douceur.',
      '**Décider qui appelle et qui paie.** Dans une petite copropriété, le syndic peut être un copropriétaire sans bureau ni secrétariat. Aidez-le : un seul message, les photos, la liste des étages concernés, l’accord des occupants à inspecter. La cour et la cave relèvent de la copropriété, votre deux-pièces non. Un voisin qui refuse de participer n’empêche pas les autres de traiter leur logement. Conservez les échanges par écrit, même quand on se tutoie depuis quinze ans : la bonne entente y gagne.',
      '**Décider de ce que l’on surveille ensuite.** Le traitement passé, chacun garde un œil sur un seul endroit : la gardienne de fait du rez-de-chaussée regarde le local à vélos, le deuxième étage la fenêtre du palier, le syndic la porte de la cave. Une paire de chaussettes claires suffit pour le contrôle. Si une puce se montre dans la cour mais plus chez personne, l’appartement n’est pas à refaire. Si elle réapparaît dans un logement, c’est à lui que l’on revient. Cette répartition évite les alertes générales.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 18e (75018) : du fond de la cour au dernier étage',
    etapes: [
      { t: 'Raconter l’animal', x: 'Qui est-il, d’où vient-il, où dort-il, qui le nourrit ? Vous décrivez aussi votre logement et vos propres compagnons. Une photo sur WhatsApp ou un appel permet d’établir le devis, gratuit. Un appartement se traite **dès 120 € TTC** ; une cour, une cave ou une maison sont évaluées sur devis. Tous les repères figurent dans notre [page tarifs puces](/tarifs/puces).' },
      { t: 'Inspecter à rebours', x: 'Nous commençons par votre logement, puisque c’est là que vous vivez. Puis, avec les autorisations nécessaires, nous redescendons : palier, escalier, cave, cour. À chaque niveau, la même question : y a-t-il seulement un passage, ou aussi des larves et des cocons ? La réponse trace la limite du traitement.' },
      { t: 'Traiter les bons mètres carrés', x: 'Sols, plinthes, joints et tapis retenus reçoivent un **insecticide professionnel** avec un **régulateur de croissance**, qui bloque le développement des jeunes stades. La vapeur sèche est utilisée sur les textiles du logement qui la tolèrent. Le chat domestique sort en même temps que vous et revient à l’heure indiquée.' },
      { t: 'Refermer la boucle', x: 'Votre vétérinaire prend en charge l’animal, vous passez l’aspirateur chaque jour ou un jour sur deux, la copropriété ferme les abris. Des puces tardives restent possibles pendant environ deux semaines. **Si besoin**, un autre passage complète le premier. L’attestation et la **garantie d’un an** vous sont remises.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 18e (75018) : cinq histoires types de cour et d’escalier',
    cas: [
      { t: 'Imaginons un paillasson au deuxième', x: 'Un chat du voisinage y passe ses après-midi. L’occupante du logement n’a pas d’animal mais se fait piquer dans l’entrée. Le paillasson et le tapis du couloir concentrent les larves, la chambre est saine. L’un est jeté dans un sac, l’autre traité avec le sol. La porte du hall, qui ne fermait plus, est signalée au syndic.' },
      { t: 'Imaginons un studio au sixième', x: 'Pas de balcon, pas de chat, pas de souris. Le locataire jure n’avoir reçu personne. Puis il se souvient du pouf ramassé dans la rue un soir de juin. L’objet est emballé et évacué, la pièce traitée en entier parce qu’elle ne compte que quelques mètres carrés. La cour, soupçonnée par tout l’immeuble, n’avait aucun rôle.' },
      { t: 'Imaginons une portée dans la cave', x: 'Une chatte a mis bas derrière des planches. Rien n’est pulvérisé tant que les petits s’y trouvent. Une association prend le relais, les copropriétaires libèrent l’allée, le couchage est retiré. L’inspection puis le traitement interviennent ensuite, dans une cave vide d’animaux. L’ordre des opérations compte ici plus que leur rapidité.' },
      { t: 'Imaginons deux voisines qui ne se parlent plus', x: 'L’une accuse le chat de l’autre. L’inspection montre que les deux logements sont touchés, chacun autour d’un canapé. Le même baby-sitter, avec son petit chien, travaille chez les deux. Les traitements ont lieu dans la même période. Nous ne servons pas d’arbitre, mais un fait partagé calme mieux qu’un courrier.' },
      { t: 'Imaginons un atelier au fond de la cour', x: 'Un artisan y stocke des tissus et laisse entrer le matou du quartier, qui chasse les souris. Des clients se plaignent de démangeaisons. Le devis professionnel tient compte du sol, des étoffes en rouleaux et de la mezzanine. Si des rongeurs sont confirmés, la [dératisation du 18e](/deratisation/paris-18) accompagne le travail sur les puces.' },
    ],
  },
  quiPaie: {
    titre: 'Cour, palier ou studio : qui règle le traitement des puces dans un petit immeuble du 18e ?',
    paras: [
      'Personne n’est propriétaire du chat, alors personne ne paie ? Le raisonnement est tentant, il ne tient pas. Ce qui compte est le lieu à traiter. Dans une cour, une cave commune ou une cage d’escalier, la décision appartient à la copropriété, représentée par son **syndic**, qu’il soit professionnel ou qu’il habite au premier. La désinsectisation de ces parties communes fait partie des dépenses récupérables ; un locataire peut donc en retrouver une part dans ses charges.',
      'À l’intérieur d’un logement loué, on revient à l’origine. Le 18e compte **64,9 %** de ménages locataires. Si des puces vous accueillent à la remise des clés, écrivez au bailleur : la loi du 6 juillet 1989 prévoit un logement exempt d’infestation d’espèces nuisibles et parasites. Si votre propre chat les a ramenées de la cour, la dépense vous revient en principe. Pour un animal étranger à l’immeuble, la réponse dépend des circonstances, et un conseil extérieur vaut mieux qu’une dispute.',
      'Ce conseil existe : l’ADIL de Paris explique les règles aux locataires, aux bailleurs et aux copropriétaires, et un conciliateur de justice peut rapprocher deux voisins. Avant d’aller jusque-là, posez sur la table les photos, les dates et le devis. Un petit immeuble règle vite ce qui est clair. Notre article sur [le partage des frais de nuisibles](/blog/nuisibles-location-copropriete-qui-paie) peut servir de base à la discussion.',
    ],
  },
  faq: [
    { q: 'Un chat errant dort dans notre cour à Montmartre : faut-il traiter toute la cour ?', a: 'Pas d’emblée. Cherchez d’abord où il se couche, car c’est là que tombent les œufs. Un sol pavé, sec et exposé n’est guère accueillant pour les larves. Un appentis rempli de couvertures l’est bien davantage. L’inspection permet de limiter le travail à cet endroit, avec l’accord du syndic.' },
    { q: 'Comment empêcher le chat du quartier d’entrer par ma fenêtre ?', a: 'Installez une moustiquaire rigide ou un entrebâilleur, et surveillez la fenêtre qui donne sur un toit ou un muret. Retirez le coussin posé sur l’appui, qui l’invite. Évitez de le nourrir à l’intérieur. Ces gestes ne lui font aucun mal et réduisent le risque qu’il sème des œufs dans votre cuisine.' },
    { q: 'Notre immeuble de huit lots n’a pas de syndic professionnel : qui peut signer le devis ?', a: 'La personne qui exerce légalement la fonction de syndic, même si c’est un voisin. Elle engage la copropriété pour la cour, la cave ou l’escalier. Pour votre appartement, votre signature suffit. En cas de doute sur ses pouvoirs ou sur l’absence de syndic, demandez l’avis de l’ADIL de Paris.' },
    { q: 'Je suis au sixième sans ascenseur : cela pose-t-il un problème pour intervenir ?', a: 'Non, il faut seulement le signaler. Indiquez aussi si la rue est piétonne ou coupée par des escaliers, comme il en existe sur la butte. Pour ce qui doit partir, préparez des sacs solides et peu remplis, bien fermés. Descendre un canapé infesté sans l’envelopper reviendrait à semer des œufs sur chaque marche.' },
    { q: 'Quel est le tarif d’un traitement anti-puces dans le 18e ?', a: 'Un appartement est pris en charge **dès 120 € TTC**. Pour une cour, une cave, un commerce ou une maison, le prix est établi sur devis. L’estimation ne coûte rien : une photo, le nombre de pièces et l’étage suffisent pour commencer.' },
    { q: 'Les pigeons de ma fenêtre peuvent-ils apporter des puces ?', a: 'Ils ont leurs propres parasites, différents des puces du chat, et un nid proche d’une ouverture peut entraîner des piqûres. Avant de nettoyer, envoyez-nous une photo du nid et de l’insecte. La méthode dépendra de ce qui est identifié. Ne retirez pas un nid occupé sans vous renseigner sur les règles applicables.' },
    { q: 'Mon chat descend dans la cour tous les jours : dois-je l’enfermer ?', a: 'La décision vous revient, avec l’avis du vétérinaire. L’essentiel est une protection antiparasitaire suivie. Pendant les semaines qui entourent le traitement, limitez ses visites chez les voisins et dans la cave. Lavez son couchage à 60 °C quand l’étiquette le permet, sinon remplacez-le.' },
    { q: 'La voisine nourrit des chats sur le palier : que puis-je faire ?', a: 'Commencez par une conversation. Proposez un autre endroit, propre et facile à laver, ou l’aide d’une association. Si les sols communs sont salis ou si des puces sont établies, écrivez au syndic avec des photos. Un ton calme obtient davantage qu’une affiche rageuse.' },
    { q: 'Combien de temps vivent des puces dans une cave quand le chat n’y vient plus ?', a: 'Il n’existe pas de durée unique. Une puce adulte a besoin de se nourrir, mais celle qui reste enfermée dans son cocon peut patienter plusieurs mois, jusqu’à un an au frais. Ne considérez donc pas la cave comme saine parce qu’elle est calme. Une vérification avant d’y descendre du mobilier est prudente.' },
    { q: 'Puis-je appeler en urgence un samedi soir depuis Barbès ou Jules-Joffrin ?', a: 'Oui, tout le 18e est desservi, week-end et soirées inclus. Composez le **07 68 07 72 19**. Dites si le problème est dans votre logement ou dans l’escalier, car nous ne pouvons pas traiter une partie commune sans l’accord de la personne habilitée. Une photo de l’insecte accélère l’échange.' },
    { q: 'Faut-il traiter l’escalier si deux appartements ont des puces ?', a: 'Seulement si l’inspection y trouve des indices. Deux logements touchés peuvent être reliés par un animal ou un visiteur, sans que les marches soient infestées. Un tapis d’escalier, un recoin sous la première volée ou un placard à poussettes méritent toutefois un examen attentif avant que l’on tranche.' },
    { q: 'J’ai un petit jardin en pente : le soleil tue-t-il les puces ?', a: 'La lumière directe et la sécheresse font du tort aux jeunes stades. Une pelouse bien exposée est donc défavorable. En revanche, l’ombre d’une haie, le dessous d’une terrasse ou un cabanon gardent la fraîcheur. Coupez, ramassez, aérez ces coins, et rentrez laver les coussins où l’animal s’installe.' },
    { q: 'Que faire du vieux fauteuil sur lequel dormait le chat ?', a: 'S’il est à vous et qu’il en vaut la peine, isolez-le et montrez-le au technicien. S’il n’a plus de valeur, emballez-le entièrement avant de le sortir et demandez un enlèvement. Collez un mot pour qu’un passant ne l’adopte pas à son tour. Un meuble abandonné trouve vite preneur dans une rue animée.' },
    { q: 'Ma fille asthmatique vit avec nous : que prévoir avant le passage ?', a: 'Parlez-en à son médecin et dites-le-nous avant le rendez-vous. Elle ne doit pas être présente pendant l’application, ni rentrer avant l’heure donnée et l’aération des pièces. Gardez son oreiller, ses médicaments et des vêtements propres dans un sac clos. Nous adaptons l’organisation, pas les conseils médicaux.' },
    { q: 'Les puces du chat vont-elles se cacher dans mes cheveux ?', a: 'Elles ne s’y installent pas comme des poux. Elles piquent puis repartent, et leurs œufs se retrouvent dans l’habitat. Une puce peut se perdre quelques secondes dans des vêtements ou une chevelure. Une douche et un change suffisent. Si des insectes restent sur le cuir chevelu, demandez conseil au pharmacien.' },
    { q: 'Mon logement donne sur le cimetière de Montmartre : y a-t-il plus de puces à cet endroit ?', a: 'Aucune donnée ne permet de le dire. Un espace planté peut abriter des chats, sans que cela infeste les appartements d’en face. Regardez les accès concrets : une fenêtre basse, une cour ouverte, un local mal clos. Si rien n’entre, la cause se trouve plutôt dans un animal ou un objet connu de vous.' },
    { q: 'Faut-il se débarrasser des puces avant de faire poncer le parquet ?', a: 'Oui, c’est préférable. Le ponçage soulève la poussière contenue dans les joints et peut réveiller des cocons sans les éliminer tous. Faites inspecter la pièce, traitez si besoin, respectez le délai indiqué, puis lancez les travaux. Prévenez l’artisan : il aspirera les bords et travaillera jambes couvertes.' },
    { q: 'Le chat adopté dans un refuge peut-il encore avoir des puces ?', a: 'Demandez son carnet et la date de son dernier antiparasitaire, puis prenez rendez-vous chez votre vétérinaire. Un animal suivi peut croiser un parasite pendant un trajet ou dans un couchage prêté. Commencez par une seule pièce et un panier lavable. Cela limite la surface à surveiller pendant les premières semaines.' },
    { q: 'La puce transmet-elle des vers au chat ?', a: 'Oui, en particulier un ténia, **Dipylidium caninum**, lorsque l’animal avale une puce en se léchant. L’enfant peut être concerné, plus rarement. De petits segments ressemblant à des grains de riz sous la queue doivent conduire chez le vétérinaire. Réduire le nombre de puces dans la maison diminue ces occasions.' },
    { q: 'Allez-vous aussi dans les secteurs qui bordent le 18e ?', a: 'Oui, dans le [17e](/puces/paris-17) à l’ouest, le [19e](/puces/paris-19) à l’est et le [10e](/puces/paris-10) au sud. Au nord, vers Saint-Ouen, Saint-Denis et Aubervilliers, reportez-vous à notre page [puces en Seine-Saint-Denis](/puces/seine-saint-denis). Les autres arrondissements sont présentés sur [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P18, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, NPIC_PUCES, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 18e (75018) : le résumé à lire dans l’escalier',
      points: [
        '**Le chat de la cour** peut être une source, jamais une preuve à lui seul.',
        '**Le bon endroit à fouiller** : là où il dort, pas là où il passe.',
        '**Votre logement d’abord** : il peut être traité sans attendre une décision collective.',
        '**Cour, cave, escalier** : accord du syndic, même s’il s’agit d’un voisin.',
        '**Tarif** : dès 120 € TTC pour un appartement, devis gratuit ([grille des prix](/tarifs/puces)).',
        '**Animal domestique** : vétérinaire. Animal sans maître : association ou Ville.',
        '**Résultat protégé** : garantie d’un an et attestation.',
      ],
    },
    barometre: 'Personne ne compte les puces du 18e, ni ses chats de cour. Les chiffres de l’arrondissement portent sur ses logements et ses ménages, ceux de l’insecte sur sa biologie. Nous les présentons séparément pour cette raison. Vous hésitez entre plusieurs animaux ? L’article [tout savoir sur les puces](/blog/puces-tout-savoir) passe leurs hôtes en revue.',
    interventionNote: 'Pas de chat, pas de chien, pas de cour ? Le dossier [des puces dans une maison sans animal](/blog/puces-maison-sans-animal) ouvre d’autres pistes. La démarche commune à toutes nos visites est décrite sur [le service puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces dans le 18e : ce que l’on fait dehors, ce que l’on fait dedans',
      intro: 'Un même insecte, deux milieux. Dehors, on supprime les abris. Dedans, on traite les surfaces. Confondre les deux gaspille du produit et de l’énergie.',
      items: [
        { t: 'Dedans : l’aspiration appuyée', x: 'Tapis d’entrée, joints du parquet, dessous du canapé. L’appareil retire les œufs et une partie des larves ; il prépare la surface et entretient le résultat.' },
        { t: 'Dedans : l’association de deux actions', x: 'Un insecticide pour les adultes, un régulateur de croissance pour la suite. Les deux sont appliqués par un technicien certifié sur les sols et les textiles retenus.' },
        { t: 'Dedans : la chaleur de la vapeur', x: 'Sur le canapé, le matelas ou les coussins qui la supportent. Elle n’atteint pas le fond des planchers, d’où son rôle de complément.' },
        { t: 'Dehors : le grand tri', x: 'Couvertures, cartons, mousses et tapis de cour partent dans des sacs. Un abri nu et balayé perd l’essentiel de son intérêt pour les larves.' },
        { t: 'Entre les deux : les ouvertures', x: 'Porte de hall, soupirail, fenêtre d’escalier. On répare ou on pose une grille après avoir vérifié qu’aucun animal n’est enfermé.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos puces à notre société de désinsectisation dans le 18e',
      items: [
        { t: 'Nous montons les étages', x: 'Le matériel est porté jusqu’au logement. Il suffit de nous prévenir des accès compliqués avant le jour du rendez-vous.' },
        { t: 'Nous respectons l’animal', x: 'Aucun produit n’est appliqué sur lui, ni dans un abri qu’il occupe. Sa santé regarde le vétérinaire.' },
        { t: 'Nous parlons de faits', x: 'Une larve, un lieu, une photo. Cela apaise les échanges entre voisins mieux qu’une théorie.' },
        { t: 'Nous annonçons le prix', x: 'Le devis est gratuit et remis avant les travaux, que l’on traite un studio ou une cave.' },
        { t: 'Nous restons discrets', x: 'Un véhicule banalisé est possible, à demander lors de la prise de rendez-vous.' },
        { t: 'Nous assumons la suite', x: 'La garantie couvre un an. L’attestation indique que le logement a été traité, un document que l’on peut remettre au bailleur.' },
      ],
    },
    attente: {
      titre: 'Avant le traitement dans le 18e : la liste de l’appartement et celle de la cour',
      faire: [
        '**Chez vous** : ramasser ce qui traîne au sol et aspirer jusque sous les meubles bas.',
        '**Chez vous** : laver plaids et coussins d’animal, à 60 °C si leur étiquette l’accepte.',
        '**Dans la cour** : repérer les couchages, les photographier, ne pas les secouer.',
        '**Avec les voisins** : noter qui possède un animal et qui a été piqué, sans commentaire.',
        '**Avec le syndic** : obtenir la clé de la cave et l’autorisation d’y intervenir.',
      ],
      eviter: [
        'Asperger un **chat inconnu** avec un produit, même vendu pour les animaux.',
        'Murer un **soupirail** le jour où l’on découvre qu’un animal y passe.',
        'Laisser un **matelas** dans la cour avec la mention « à donner ».',
        'Vaporiser une **bombe** dans l’escalier, au nez des autres habitants.',
        'Interdire à tous de **rentrer chez eux** alors qu’un seul logement est concerné.',
      ],
      note: 'La bête qui pique n’a pas encore été vue ? Comparez les indices grâce à l’article [puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
    },
    tarifsIntro: 'Un deux-pièces au quatrième, une cour encombrée, un commerce avec sa réserve : trois lieux, trois façons de travailler. Dites-nous lequel vous préoccupe et ce que vous avez le droit d’ouvrir. Le devis est gratuit et ne vous engage pas.',
    garantie: {
      titre: 'Garantie anti-puces à Paris 18e : et si le chat revient ?',
      paras: [
        'Il reviendra peut-être, et ce n’est pas un échec. Un animal qui traverse une cour n’infeste pas un appartement fermé. Après le traitement, observez votre sol et non le muret d’en face. Quelques puces isolées pendant les deux premières semaines correspondent aux derniers cocons. L’aspirateur, passé quotidiennement ou un jour sur deux, les fait sortir vers les surfaces traitées.',
        'La **garantie d’un an** entre en jeu si l’infestation persiste dans le logement. L’université du Kentucky fixe à quatre semaines le moment où l’on peut envisager un nouveau traitement. Nous revenons alors aux faits : une fenêtre rouverte, un panier rapporté, un voisin non prévenu. Ce qui se passe dans une partie commune jamais traitée doit être examiné avec le syndic.',
      ],
    },
    pros: {
      titre: 'Restaurants, ateliers, hôtels et gérances du 18e : un traitement contre les puces réglé sur votre activité',
      intro: 'La butte vit aussi de ses visiteurs. Un commerce ne peut pas afficher ses soucis en vitrine, ni attendre la fin de la saison. Les interventions professionnelles sont étudiées sur devis, à des heures compatibles avec l’accueil du public.',
      items: [
        { t: 'Restaurateurs', x: 'Le chat qui garde la réserve n’est pas une solution contre les souris. Banquettes, vestiaire et sous-sol sont inspectés portes closes, et la question des rongeurs est traitée en même temps.' },
        { t: 'Hôtels', x: 'Avec 65 établissements recensés par l’Insee dans l’arrondissement, l’accueil des animaux varie. Tenez une liste des chambres qui les reçoivent : elle fait gagner une étape.' },
        { t: 'Ateliers et commerces', x: 'Tissus, tapis, fripes : ce qui est stocké au sol doit pouvoir être déplacé. Un vêtement d’occasion se contrôle avant d’entrer en rayon.' },
        { t: 'Gérances d’immeubles', x: 'Pour plusieurs petits bâtiments, transmettez par adresse la cour, la cave, les contacts et les signalements. Le devis repose ainsi sur des faits, pas sur une estimation à l’aveugle.' },
      ],
    },
    prevention: {
      titre: 'Vivre avec les chats du quartier, sans les puces : cinq accords entre voisins',
      items: [
        { t: 'L’accord sur la gamelle', x: 'Un seul lieu, propre, éloigné des portes. Ou pas de gamelle du tout, si l’immeuble en décide ainsi.' },
        { t: 'L’accord sur les cartons', x: 'Rien ne séjourne au sol dans la cour. Un carton oublié devient un lit avant la fin de la semaine.' },
        { t: 'L’accord sur la porte', x: 'On la referme, on signale quand elle coince. Une réparation de serrure protège aussi des rongeurs.' },
        { t: 'L’accord sur les animaux', x: 'Chaque maître consulte son vétérinaire et garde la date du dernier soin. Un message commun au printemps sert de rappel.' },
        { t: 'L’accord sur la parole', x: 'Celui qui a des puces le dit. Celui qui l’apprend ne ricane pas. C’est la mesure la moins chère de la liste.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 18e (75018) : votre porte se ferme, votre cour attendra',
      paras: [
        'Dans l’immédiat, coupez le lien. Fermez la fenêtre par laquelle un animal pourrait entrer, retirez le paillasson, isolez les coussins. Choisissez une pièce, aspirez-la et gardez-la pour dormir. Pour une **urgence**, appelez le **07 68 07 72 19** du lundi au dimanche, en journée comme en soirée, ou transmettez une photo par WhatsApp.',
        'La réunion de copropriété viendra après. Un **exterminateur** peut traiter votre appartement avec votre seul accord, pendant que le syndic organise le reste. Une personne qui gonfle, respire mal ou fait un malaise a besoin des secours, pas d’un insecticide. Pour des démangeaisons ordinaires, le pharmacien saura vous conseiller.',
      ],
    },
    mairieNote: 'Les squares, les escaliers publics et les rues du 18e dépendent de la Ville de Paris, que l’on alerte avec DansMaRue. Elle peut aussi vous orienter pour un animal sans maître. La cour d’un immeuble, même ouverte sur la rue, reste privée : c’est au syndic de décider d’un traitement.',
  },
}

export default fiche
