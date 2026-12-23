import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92019',
  signes: {
    titre: 'Châtenay-Malabry : ce que laissent les punaises de lit, du lit gigogne au placard de la cité-jardin',
    intro: 'Un même insecte écrit différemment selon le décor. Dans un appartement habité depuis vingt ans, il se perd parmi les objets ; dans un logement neuf, une seule tache saute aux yeux. Six images pour ne pas passer à côté.',
    items: [
      'Un corps ovale et aplati, brun acajou, sans ailes utilisables. À la **Butte-Rouge**, éclairez la jonction entre la plinthe et le vieux mur, à hauteur d’oreiller.',
      'Il y en a de cinq tailles, car la larve mue cinq fois avant l’âge adulte. Les plus petites, couleur paille, se tiennent dans la charnière d’un lit gigogne ou sous un tiroir-lit.',
      'Comparez avec un grain de semoule, posé de biais et collé. Dans l’**écoquartier LaVallée**, où les murs sont lisses, cherchez du côté des vis et des trous de montage du sommier.',
      'Une traînée de petits points sombres sur la toile claire du sommier, plus dense vers la tête. Elle reste visible même quand les insectes ont changé de cachette.',
      'Trois boutons à la file sur un avant-bras d’enfant font penser à elles, sans rien démontrer. Regardez si le frère ou la sœur de la même chambre en a aussi.',
      'Un creux de bois, une étiquette, un pli de housse où tout s’accumule : c’est le point de départ. **Refermez doucement**, prenez la photo, appelez.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Châtenay-Malabry : dix données de logement qui orientent une inspection',
    intro: 'La commune comptait 14 225 logements en 2012 et 16 792 en 2023. Des immeubles sortent de terre pendant que d’autres gardent les mêmes locataires depuis des années. Ces deux rythmes appellent deux façons de chercher.',
    lignes: [
      { i: 'Résidences bâties entre 2006 et 2020', v: '2 962, soit 19,7 %', x: 'Des murs jeunes, donc peu de fissures. L’insecte y entre par la porte, dans un meuble ou un carton, jamais par héritage.' },
      { i: 'Résidences bâties entre 1946 et 1970', v: '4 500, soit 30,0 %', x: 'La plus grosse part du parc. Colonnes d’eau et placards se répètent d’un étage à l’autre, et la recherche suit la même verticale.' },
      { i: 'Résidences bâties entre 1919 et 1945', v: '1 353, soit 9,0 %', x: 'Planchers, huisseries et cloisons de cette époque ont travaillé. Chaque jour dans le bois se contrôle à la lampe.' },
      { i: 'Appartements', v: '14 989, soit 89,3 %', x: 'Une chambre touche presque à coup sûr celle d’un autre foyer. On prévient, on compare, on agit la même semaine.' },
      { i: 'Logements HLM loués vides', v: '5 143, soit 33,2 %', x: 'Un ménage sur trois a le même type d’interlocuteur : un bailleur, qui peut regrouper les signalements d’une entrée.' },
      { i: 'Ancienneté moyenne dans ces HLM', v: '16,3 ans', x: 'Le temps de remplir chaque placard. Le tri préalable prend plus d’heures que le traitement lui-même.' },
      { i: 'Couples avec enfants', v: '4 371, soit 28,4 % des ménages', x: 'Lits superposés, tiroirs, matelas d’appoint : une chambre partagée multiplie les coutures à examiner.' },
      { i: 'Familles monoparentales', v: '1 800, soit 11,7 %', x: 'Un seul adulte pour les lessives, les sacs et le rendez-vous. La préparation doit être répartie sur plusieurs soirs.' },
      { i: 'Emménagés depuis moins de deux ans', v: '1 469, soit 9,5 %', x: 'Ils viennent d’apporter tous leurs meubles d’un coup. C’est la période où un contrôle rend le plus service.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 199 chambres', x: 'Des établissements de belle taille : la chambre voisine et celle du dessus se vérifient dès la première alerte.' },
    ],
    note: 'Lecture : recensement Insee de 2023 et parc hôtelier au 1er janvier 2026. Un chiffre de logement n’est pas un chiffre d’infestation ; il indique seulement par où commencer. Pour l’insecte lui-même, voyez son [cycle de vie](/blog/cycle-de-vie-punaise-de-lit).',
  },
  logements: {
    titre: 'Cité-jardin, écoquartier, pavillon : quel plan contre les punaises de lit à Châtenay-Malabry ?',
    intro: 'Six intérieurs que l’on rencontre entre Malabry et Aulnay. La méthode change avec les matériaux, l’âge des meubles et le nombre de dormeurs.',
    lignes: [
      { l: 'Trois-pièces de la Butte-Rouge, occupé de longue date', risque: 'Armoires pleines, plinthes disjointes, passages de tuyaux', methode: 'Protocole **mixte** : vapeur sur les bois, barrière dans les fentes', preparer: 'Trier une armoire par soir, prévenir le bailleur par écrit' },
      { l: 'Appartement récent à LaVallée', risque: 'Lit en kit, canapé livré, cartons', methode: '**Neige carbonique** sur le couchage et les assises', preparer: 'Ne plus déballer, laisser les cartons dans une seule pièce' },
      { l: 'Chambre de deux ou trois enfants', risque: 'Tiroir-lit, barreaux, tour de lit en tissu', methode: '**Froid** sur chaque matelas, vapeur sur les barreaux', preparer: 'Laver les textiles à 60 °C, isoler les peluches' },
      { l: 'Maison du Petit-Châtenay', risque: 'Chambre parentale, bureau avec canapé, palier', methode: 'Inspection complète, traitement des pièces touchées', preparer: 'Rouvrir les pièces fermées, dégager les dessous de lit' },
      { l: 'Petit immeuble du vieux Châtenay', risque: 'Enduits fissurés, seuils, encadrements de porte', methode: '**Vapeur sèche** lente, le long de chaque baguette', preparer: 'Décrocher les cadres au-dessus du lit' },
      { l: 'Meublé d’étudiant', risque: 'Matelas passé de locataire en locataire', methode: 'Cryogénie et contrôle des meubles fournis', preparer: 'Retrouver l’état des lieux d’entrée et ses photos' },
    ],
    fin: 'Deux lignes vous correspondent à la fois ? C’est courant dans une grande famille. Décrivez-nous chaque chambre, nous chiffrons gratuitement, et le [traitement des punaises de lit](/services/punaises-de-lit) est ajusté pièce par pièce.',
  },
  guide: {
    titre: 'Guide châtenaisien contre les punaises de lit : murs neufs, longues habitudes et chambres partagées',
    intro: 'Certains viennent d’arriver, d’autres n’ont pas changé d’adresse depuis l’école de leurs enfants. Chacun trouvera ici le chapitre qui le concerne.',
    blocs: [
      {
        t: 'Tout l’immeuble emménage le même mois : profiter du calendrier commun',
        paras: [
          'Dans une résidence neuve, les camions se succèdent. Ascenseur bâché, portes ouvertes, cartons sur les paliers : trente familles apportent en quelques semaines ce qu’elles ont mis des années à accumuler. Les murs sont vides de tout insecte. Les placards sentent le bois coupé. Le mobilier, lui, a déjà vécu ailleurs.',
          'Servez-vous de ce moment pour parler. Un groupe de messagerie d’immeuble naît en général pour les codes d’accès et les réserves de chantier ; ajoutez-y une ligne sur les punaises. « Si quelqu’un en trouve, il le dit ici, personne ne juge. » Cette phrase posée au début vaut mieux qu’une circulaire envoyée trop tard.',
          'Chez vous, gardez le hall d’entrée comme sas pendant la première semaine. Un meuble arrive, on le regarde sous toutes ses faces, puis il gagne sa pièce. Les lits se montent en premier, à la lumière du jour, vis après vis. Si vous repérez un point noir dans un perçage, arrêtez l’assemblage et photographiez. Un panneau isolé se traite sans peine ; un lit monté, garni et adopté demande un tout autre chantier. Avant d’acheter un canapé de seconde main pour meubler le salon, lisez [punaises et canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'Seize ans au même étage : trier sans déménager',
        paras: [
          'Dans le parc social châtenaisien, les locataires sont en place depuis 16,3 ans en moyenne. Seize ans de rentrées scolaires, de manteaux gardés pour le petit dernier, de vaisselle offerte. Ce trésor de famille devient un obstacle le jour où il faut examiner une plinthe cachée derrière trois rangées de boîtes.',
          'Ne cherchez pas à vider l’appartement. Travaillez par anneaux autour du lit : d’abord ce qui est dessous, ensuite ce qui touche la tête, puis ce qui se trouve à portée de bras. Un foyer récent se tient dans ce périmètre ; le reste de l’appartement peut attendre l’avis du technicien, et vous pouvez souffler.',
          'Prévoyez trois sacs de couleurs différentes : à laver, à congeler, à jeter. Le sac à jeter se ferme sur place et sort le soir de la collecte, étiqueté. Une demi-heure par jour pendant six jours suffit pour une chambre, et l’on évite le grand désordre qui décourage. Si une pièce est remplie au point que l’on ne peut plus y circuler, dites-le sans honte : ce cas existe, il se prépare autrement, et notre page sur le [nettoyage après syndrome de Diogène](/nettoyage-diogene/chatenay-malabry) décrit cette aide particulière.',
        ],
      },
      {
        t: 'Lit gigogne, lit à tiroir, lit superposé : la chambre qui dort sur plusieurs niveaux',
        paras: [
          'Quand deux ou trois enfants partagent la même pièce, le couchage se replie, coulisse ou s’empile. Astucieux pour gagner de la place, moins pour inspecter. Un tiroir-lit reste fermé toute la journée, à l’abri de la lumière, avec un dormeur juste au-dessus : pour une punaise, difficile de trouver mieux.',
          'Ouvrez-le entièrement, roulettes comprises. Regardez le chant du panneau, le dessous du matelas bas, puis la glissière. Sur un lit superposé, commencez par l’étage où l’on se gratte, pas par celui qui est le plus commode. L’échelle a des vis et des creux : elle compte comme un meuble à part entière. Le tour de lit en tissu, avec ses nœuds et ses doublures, se détache et passe en machine.',
          'Ne changez pas la répartition des lits. L’enfant piqué ne rejoint pas le canapé, l’autre ne prend pas sa place « pour voir ». Déplacer les dormeurs, c’est inviter la colonie à les suivre. Expliquez-leur les choses avec des mots simples : un petit insecte s’est trompé de maison, un monsieur ou une dame vient s’en occuper, les doudous partent dormir au froid. Pour les plus jeunes, le détail des précautions se trouve dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'La robe d’occasion, le colis, la bourse aux vêtements : ouvrir le bon paquet au bon endroit',
        paras: [
          'Acheter d’occasion n’a rien d’imprudent quand il s’agit de textile qui passe en machine. Un jean, un drap ou un pull de coton lavés à 60 °C ne posent plus de question. Le moment délicat se situe avant : entre l’arrivée du colis et le tambour, il y a parfois une nuit sur le pied du lit.',
          'Fixez un trajet invariable. Le colis s’ouvre dans la salle de bains, sur un sol clair. Le vêtement va directement au lave-linge. Le carton part dehors, aplati, le soir même. Tout ce qui ne supporte pas 60 °C, une veste doublée, un sac, une paire de chaussons, passe au congélateur à −20 °C pendant 72 heures au moins.',
          'Vous donnez à votre tour ? Le vide-dressing de fin de saison tente tout le monde. Lavez avant de donner, et abstenez-vous pendant un traitement. Une association ne peut pas inspecter chaque ourlet, et le vêtement que l’on croit généreux peut contaminer le vestiaire entier. Attendez la fin du second passage et quelques semaines tranquilles. Les étapes par matière sont rassemblées dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Deux générations d’immeubles, deux façons de se tromper',
        paras: [
          'Dans l’ancien, on accuse les murs. Un locataire voit une fente, y verse du plâtre, enduit, repeint, puis découvre que les piqûres continuent. Il a muré quelques insectes et laissé les autres dans le sommier. À la Butte-Rouge, où les plinthes ont l’âge des bâtiments, la tentation de l’enduit est grande. Reboucher est une bonne idée **après** le traitement des punaises de lit, pas à sa place.',
          'Dans le neuf, on refuse d’y croire. L’appartement sent encore la peinture, donc ce serait des moustiques, une allergie, le textile du canapé. Trois mois passent. Une date de livraison ne protège personne : l’insecte se moque de l’âge du béton, il vient pour le dormeur. Le bon réflexe est identique dans les deux cas : soulever le matelas avant de former une hypothèse.',
          'Une troisième erreur réunit tout le monde, celle du produit acheté dans l’**urgence** un dimanche soir. Vaporiser au hasard chasse une partie des insectes vers la pièce voisine et rend la recherche plus difficile. Posez la bombe, prenez la lampe. Une photo nette vous avancera davantage, et notre article [pourquoi éviter les fumigènes](/blog/fumigene-punaises-de-lit) explique ce qui se passe quand on s’obstine.',
        ],
      },
      {
        t: 'Un seul parent, trois soirs : préparer le passage sans s’épuiser',
        paras: [
          'Mille huit cents familles de la commune reposent sur un seul adulte. Pour elles, une liste de vingt consignes à suivre la veille n’est pas réaliste. Il faut hiérarchiser. Premier soir : les draps, les pyjamas et ce qui traîne sous les lits. Deuxième soir : les tiroirs du chevet et les vêtements portés dans la semaine. Troisième soir : écarter les lits du mur, vider le bas des placards. C’est tout.',
          'Faites participer les enfants sans les inquiéter. Le plus grand tient la lampe, le plus petit choisit la peluche qui partira la première au congélateur. Une tâche courte et concrète rassure mieux qu’un long discours sur les insectes. S’ils passent la moitié de la semaine chez l’autre parent, prévenez-le le premier soir : il aura le temps de regarder ses propres lits avant l’échange.',
          'Et si le travail empêche d’être là, parlons-en au téléphone. Nous venons aussi en soirée et le week-end, sans majoration. Un proche peut ouvrir à votre place, à condition de savoir où sont les lits touchés. Laissez-lui un mot avec l’âge des enfants, la présence d’un animal et le numéro où vous joindre. Le reste, c’est notre métier.',
        ],
      },
      {
        t: 'Les vacances approchent et le traitement n’est pas terminé : partir ou rester ?',
        paras: [
          'Partez, si les dates des deux passages le permettent. Le second doit intervenir dix à quinze jours après le premier : calez vos congés autour de lui, pas l’inverse. Une maison vide pendant une semaine n’efface pas le travail accompli, mais elle ne l’accélère pas non plus.',
          'Préparez la valise hors de la chambre, avec du linge sorti de la machine, et laissez à la maison l’oreiller préféré. Prévenez vos hôtes si vous dormez chez eux. Au retour, reprenez vos lits habituels et observez les draps durant quelques semaines : ce sont eux qui diront si tout est rentré dans l’ordre.',
          'Un mot sur la clé confiée à la voisine pour arroser les plantes. Dites-lui où en est le traitement et demandez-lui de ne pas s’asseoir sur les lits ni d’y poser son sac. Laissez aussi une lampe torche sur la table : si le technicien passe en votre absence, avec un proche pour lui ouvrir, chacun aura de quoi montrer ce qu’il voit.',
          'Pour les enfants qui partent en colonie pendant que les parents restent, glissez dans la valise un grand sac fermé réservé au linge porté. Il rentrera scellé et ira droit au tambour. C’est un détail de quelques grammes, et il vaut pour tous les voyages de l’année, même quand plus personne ne se gratte à la maison.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Châtenay-Malabry : les grandes dates d’un traitement type en cité-jardin',
    intro: 'Situation type : une famille de quatre dans un trois-pièces de la Butte-Rouge, chambre des enfants touchée, armoires bien remplies.',
    etapes: [
      { t: 'Jour du signalement', x: 'Les parents écrivent au bailleur, avec photos. Ils nous contactent dans la foulée pour connaître la marche à suivre et obtenir un avis sur l’insecte.' },
      { t: 'Le devis', x: 'Gratuit, écrit, détaillé par pièce. Il mentionne les deux passages compris et peut être remis tel quel à l’organisme propriétaire.' },
      { t: 'La semaine de tri', x: 'Un anneau après l’autre autour des lits. Les sacs propres sont fermés, les peluches prennent le froid du congélateur, rien ne part à la cave.' },
      { t: 'Première venue du technicien', x: 'Il commence par la chambre des enfants, ouvre le tiroir-lit, suit les plinthes, puis vérifie les autres couchages. Le procédé dépend de ce qu’il découvre.' },
      { t: 'Seconde venue', x: 'Dix à quinze jours plus tard. Les œufs épargnés ont éclos et les larves sont à découvert. Chaque point traité est repris.' },
      { t: 'La vie reprend', x: 'Attestation dans le dossier du bail, housse claire sur les matelas, garantie d’un an. Les parents rebouchent alors les fentes, au calme.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise contre les punaises de lit à Châtenay-Malabry : six signes de sérieux',
    intro: 'Que le bailleur commande ou que vous régliez vous-même, vous avez le droit de comprendre ce qui sera fait chez vous.',
    criteres: [
      { t: 'Elle demande qui dort où', x: 'Avant la surface, avant l’étage. Une société de désinsectisation qui ne pose pas cette question risque d’oublier un tiroir-lit.' },
      { t: 'Elle annonce son prix avant de se déplacer', x: 'Un studio ou un T1 est traité **dès 290 € TTC**. Pour une famille, le devis est établi gratuitement sur description et photos.' },
      { t: 'Elle tient compte de vos armoires', x: 'La liste de préparation doit être réaliste. Un exterminateur attentif vous dit aussi ce qu’il est inutile de déplacer.' },
      { t: 'Elle revient', x: 'Un œuf éclot en 7 à 15 jours. La visite de contrôle dans ce délai fait partie de tout traitement des punaises de lit, elle n’est pas une option.' },
      { t: 'Elle est certifiée', x: 'Demandez le **Certibiocide** du technicien, surtout si un insecticide est envisagé dans une chambre d’enfant.' },
      { t: 'Elle écrit ce qu’elle garantit', x: 'Durée, pièces, conditions. Chez nous : un an, sur les pièces traitées, avec une attestation que le bailleur peut classer.' },
    ],
  },
  faq: [
    { q: 'Faut-il reboucher les fentes avant ou après le traitement des punaises de lit ?', a: 'Après. Une fente ouverte permet à la vapeur ou au produit d’atteindre l’insecte ; une fente bouchée trop tôt protège ceux qui sont derrière. Attendez le second passage et quelques semaines sans trace nouvelle. Un joint acrylique le long des plinthes et autour des tuyaux rend ensuite les contrôles bien plus simples et réduit les abris disponibles.' },
    { q: 'Les vêtements achetés en ligne peuvent-ils apporter des punaises de lit ?', a: 'C’est possible, bien que le risque soit plus élevé avec un meuble ou une literie. Ouvrez le colis loin du lit, sur un sol clair, et mettez le vêtement directement en machine à 60 °C. Les pièces délicates passent au congélateur à −20 °C pendant 72 heures au moins. Jetez le carton le soir même, sans le garder pour un prochain envoi.' },
    { q: 'Mes deux enfants partagent une chambre et un seul est piqué : pourquoi ?', a: 'Leur peau ne réagit peut-être pas de la même façon, et l’insecte préfère le dormeur le plus proche de sa cachette. Un enfant sans bouton peut donc être piqué lui aussi. Inspectez les deux lits avec le même soin, tiroirs et échelle compris, et ne changez personne de place avant la visite du technicien.' },
    { q: 'Une résidence neuve peut-elle avoir des punaises dans les parties communes ?', a: 'Elles n’y vivent pas, faute de dormeur, mais elles peuvent y transiter dans un matelas transporté sans protection. Local à encombrants et ascenseur méritent donc un œil attentif pendant la période des emménagements. Demandez au gestionnaire de retirer rapidement tout meuble rembourré abandonné, et ne récupérez rien, même en apparence neuf.' },
    { q: 'Peut-on faire traiter une seule chambre dans un grand appartement ?', a: 'Oui, si l’inspection montre que les autres sont saines. Le technicien contrôle tous les endroits où l’on dort ou s’allonge, puis limite le travail aux pièces atteintes. Vous payez ce qui est nécessaire, d’après un devis écrit. Une infestation prise tôt reste en général cantonnée autour d’un lit, d’où l’intérêt d’une photo envoyée sans attendre.' },
    { q: 'Que mettre dans la lettre au bailleur pour signaler des punaises de lit ?', a: 'Votre nom, le numéro du logement, la date de la première trace, les pièces concernées et une demande d’intervention sous une forme claire. Joignez deux ou trois photos datées. Restez factuel et gardez un double. Si vos voisins constatent la même chose, chacun écrit de son côté : plusieurs courriers pour une entrée pèsent plus qu’une plainte collective vague.' },
  ],
}
export default plus
