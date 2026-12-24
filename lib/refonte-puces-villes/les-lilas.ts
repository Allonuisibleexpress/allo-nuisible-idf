// Puces aux Lilas : refonte des pages puces par ville (24/12/2026). Angle : la surveillance après le traitement, savoir si c’est fini.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/les-lilas.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('93045', 'Les Lilas')
const WIKI_L = wiki('Les Lilas', 'lotissement en étoile, bois de Romainville, théâtre du Garde-Chasse, métro et rue de Paris')
const INSEE = { label: 'Insee, dossier complet, Les Lilas (93045) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93045' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Le traitement est fait, l’appartement a retrouvé son calme, et pourtant vous regardez vos chevilles à chaque passage dans le couloir. Est-ce vraiment terminé ? Aux Lilas, nous traitons les puces, puis nous vous apprenons à lire les semaines qui suivent : quoi compter, avec quoi, et à quel moment nous rappeler.',
  societe: {
    titre: 'Société de désinsectisation aux Lilas (93260) : éliminer les puces, puis vérifier qu’elles sont bien parties',
    paras: [
      'Une infestation de puces ne s’arrête pas comme une fuite d’eau que l’on referme. Elle s’éteint. Des insectes déjà formés sortent encore de leur cocon après l’intervention, rencontrent le produit et disparaissent. Pendant cette période, deux erreurs se valent : crier à l’échec devant la première puce, ou baisser la garde après trois jours paisibles.',
      'Notre **société de désinsectisation** vous laisse donc une méthode simple, faisable dans un deux-pièces de la rue de Paris comme dans une maison au fond d’un passage. Un parcours en chaussettes blanches, un piège à eau, un tableau sur le réfrigérateur : rien à acheter dans un rayon insecticide, puisque ces outils **mesurent** et ne soignent pas. Le traitement, lui, appartient aux professionnels.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice et arrivent par le périphérique, à la porte des Lilas. Ils se déplacent tous les jours, soirs et week-ends compris. Si votre surveillance attrape un autre insecte, cela arrive aussi, nous l’identifions : des larves poilues dans un tapis de laine orientent par exemple vers les [anthrènes aux Lilas](/anthrenes/les-lilas) et non vers des puces.',
    ],
  },
  chiffres: [
    { valeur: '89,2 %', texte: 'des logements lilasiens sont des appartements. La surveillance y est rapide : quelques pièces, un seul niveau en général, un parcours de cinq minutes.', source: INSEE },
    { valeur: '4 775', texte: 'ménages se composent d’une personne seule. Quand on est seul à vivre dans les lieux, on est aussi seul à être piqué, et les pièges deviennent un second avis.', source: INSEE },
    { valeur: '2 semaines', texte: 'environ : la durée pendant laquelle des puces continuent d’émerger après un traitement avec régulateur de croissance.', source: UC_IPM_PUCES },
    { valeur: '10 %', texte: 'd’une population de puces attend sous forme de cocon. C’est cette petite part, protégée du produit, que vous observez dans les jours qui suivent.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces aux Lilas : où poser les pièges et marcher en chaussettes, de la rue de Paris aux passages',
    intro: 'Sur **1,26 km²**, la commune réunit de vieux immeubles, des maisons, d’anciens ateliers et de grandes résidences. Le matériel de contrôle est le même partout ; l’endroit où l’installer change avec le bâti.',
    zones: [
      {
        nom: 'La rue de Paris et les abords du Garde-Chasse',
        texte: 'L’axe principal prolonge la rue de Belleville et rassemble des commerces au pied d’immeubles anciens. Dans un appartement de ce type, placez votre premier **point de contrôle à l’entrée**, car le palier est partagé, et la cave parfois aussi ; le second près du couchage de l’animal ou du canapé. Marchez ensuite le long des plinthes, côté cour puis côté rue. Un parquet ancien se surveille lame par lame dans les coins, pas au centre de la pièce où l’on passe sans cesse.',
        photo: photoVille('les-lilas', 'theatre-garde-chasse-facade.jpg', 'La façade en pierre du théâtre du Garde-Chasse aux Lilas, ses grandes baies cintrées et son perron', 'Le **théâtre du Garde-Chasse** : dans les immeubles voisins, le contrôle commence au seuil et suit les plinthes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Garde_Chasse_Lilas_5.jpg'),
      },
      {
        nom: 'La place du Général-de-Gaulle et son étoile d’avenues',
        texte: 'Le lotissement d’origine a été tracé dans un ancien bois, autour d’un rond-point (Wikipédia). Des maisons y demeurent, avec parfois un sous-sol et un bout de jardin. Il faut alors **deux relevés séparés**, dedans et dehors, sinon les résultats se mélangent. À l’intérieur, contrôlez le bas de l’escalier et la pièce où dort le chien. À l’extérieur, contentez-vous d’inspecter l’ombre d’un abri ou d’une terrasse : une assiette posée sur la pelouse n’apprendrait rien.',
        photo: photoVille('les-lilas', 'place-charles-de-gaulle.jpg', 'Le rond-point planté de la place du Général-de-Gaulle aux Lilas, un lampadaire ancien et des maisons à toit mansardé', 'La **place du Général-de-Gaulle** : dans une maison à plusieurs niveaux, chaque étage a sa ligne dans le tableau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Charles_Gaulle_-_Les_Lilas_(FR93)_-_2020-10-14_-_2.jpg'),
      },
      {
        nom: 'Les villas et les passages en cœur d’îlot',
        texte: 'Villa des Bruyères, passage des Panoramas, sente de l’Aigle : des chemins étroits longent des murs et des maisons. Quand une porte donne presque sur le passage, un chat peut s’arrêter sur le seuil. Après le traitement, ajoutez **la bande d’un mètre derrière la porte** à votre parcours quotidien, et notez les jours où l’animal d’un voisin est entré. Une puce isolée près du paillasson n’a pas la même signification que trois puces dans la chambre.',
        photo: photoVille('les-lilas', 'villa-des-bruyeres.jpg', 'Ruelle pavée de dalles hexagonales entre deux murs crépis, soubassement orange et grille verte, villa des Bruyères aux Lilas', 'La **villa des Bruyères** : quand la porte donne presque sur le passage, le paillasson entre dans la zone à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Bruy%C3%A8res_-_Les_Lilas_(FR93)_-_2021-05-01_-_1.jpg'),
      },
      {
        nom: 'Les anciens ateliers transformés',
        texte: 'La ville garde des locaux d’artisans, comme cette ancienne fabrique de boutons. Un grand volume avec peu de cloisons trompe facilement : on croit avoir contrôlé « la pièce » alors qu’on en a parcouru un tiers. Divisez le sol en **carrés de quatre pas**, donnez-leur un numéro, marchez une minute dans chacun. Regardez à part la mezzanine, la verrière basse et l’angle où s’entassent les tissus. Un dessin au crayon remplace très bien un plan d’architecte.',
        photo: photoVille('les-lilas', 'fabrique-boutons.jpg', 'L’ancienne fabrique de boutons des Lilas, petit bâtiment rose à verrière et toit de tuiles sur la rue', 'L’**ancienne fabrique de boutons** : si un atelier est devenu un seul grand volume, on le contrôle par zones numérotées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fabrique_Boutons_Lilas_-_Les_Lilas_(FR93)_-_2021-05-03_-_1.jpg'),
      },
      {
        nom: 'Les grandes résidences, comme au square Henri-Dunant',
        texte: 'Dans un immeuble collectif, l’appartement se contrôle vite mais ne raconte pas tout. Si votre tableau reste vide alors que le voisin est encore piqué, vos résultats lui sont utiles, et au gestionnaire aussi. **Notez vos passages à la cave** : une puce ramenée du sous-sol fausserait la lecture. Changez de chaussettes en remontant, puis attendez le lendemain pour refaire votre parcours habituel.',
        photo: photoVille('les-lilas', 'square-henri-dunant.jpg', 'Allée claire bordée d’arbustes et de stationnements devant une longue barre d’immeuble, square Henri-Dunant aux Lilas', 'Le **square Henri-Dunant** : en résidence, un relevé tenu avec soin aide aussi le bailleur ou le syndic à décider.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Henri_Dunant_-_Les_Lilas_(FR93)_-_2021-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Après un traitement aux Lilas : ce que signifie chaque puce, larve, cocon ou piqûre retrouvée',
    intro: 'Les mêmes signes n’ont pas le même sens avant et après l’intervention. Une puce au dixième jour peut être une bonne nouvelle déguisée ; une larve au trentième mérite un appel.',
    items: [
      {
        nom: 'Une puce adulte : regardez la date avant de vous inquiéter',
        texte: 'Dans les deux premières semaines, une puce brune de **1 à 3 mm** sur votre chaussette vient sans doute d’éclore. Elle n’était pas atteignable le jour du passage. Capturez-la, inscrivez une croix, continuez. Ce qui compte n’est pas d’en voir une, mais d’en voir **moins** que la semaine précédente. Après le premier mois, une puce vivante change de statut : elle doit être signalée.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** sur du blanc : une croix dans le tableau, avec le jour et la pièce.' },
      },
      {
        nom: 'Une larve : le signe à prendre au sérieux',
        texte: 'La larve se nourrit de débris dans les fibres et les rainures ; elle est pâle, mince, dépourvue de pattes. Le régulateur de croissance vise justement à l’empêcher d’arriver au stade adulte. En trouver une vivante plusieurs semaines après le traitement suggère **une zone oubliée** ou une ponte récente. Marquez l’endroit avec un morceau d’adhésif, prenez une photo et appelez-nous au lieu de nettoyer d’abord.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** retrouvée tard : ne l’aspirez pas avant d’avoir photographié l’emplacement.' },
      },
      {
        nom: 'Un cocon : vide ou plein, difficile à dire',
        texte: 'De petits amas collés à la plinthe peuvent rester en place longtemps après la sortie de leur occupante. Les voir ne prouve donc ni la réussite, ni l’échec. Dans un endroit frais et peu visité, une puce formée peut toutefois y rester **près d’un an**. Marchez devant ces zones, faites vibrer le sol, repassez l’aspirateur : si quelque chose dort encore là, mieux vaut que cela sorte tôt.',
        photo: { ...PH_COCONS, legende: 'Des **cocons sur une plinthe** : à surveiller en marchant devant, sans gratter ni laver le bord traité.' },
      },
      {
        nom: 'Une piqûre : le plus trompeur des indicateurs',
        texte: 'Une ancienne marque peut gratter de nouveau, un moustique peut piquer au même endroit, et l’inquiétude rend la peau attentive. Entourez les boutons existants au stylo le jour du traitement : seuls les **nouveaux** seront comptés. Sans insecte capturé, une piqûre reste un indice faible. Si la peau s’infecte, si le gonflement est marqué ou si vous doutez, voyez un pharmacien ou un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : on compte les nouvelles, jamais celles d’avant le traitement.' },
      },
    ],
  },
  local: {
    titre: 'Les puces sont-elles vraiment parties ? La surveillance après traitement dans un logement des Lilas',
    paras: [
      '**Le test des chaussettes blanches.** Une fois par jour, à la même heure, enfilez des chaussettes montantes et claires, puis marchez lentement pendant cinq minutes. Traînez un peu les pieds près du lit, du canapé, du panier, des plinthes. Arrêtez-vous sous une lampe et regardez le tissu. Une puce y apparaît comme un point brun qui bouge. Pincez-la dans un adhésif, notez la pièce. Faites ce test avant d’aspirer, sinon vous effacez ce que vous cherchez.',
      '**L’assiette d’eau.** Le soir, posez au sol une assiette creuse blanche, remplie d’eau et d’une goutte de liquide vaisselle, avec une petite **lampe à pile** placée à côté. Des puces attirées par la lumière et la chaleur peuvent y tomber. Pas de lampe branchée au-dessus de l’eau, pas de bougie, et rien à portée d’un enfant ou d’un animal. Ce piège attrape quelques adultes : il ne vide pas une pièce, il ne touche ni les œufs, ni les larves, et une assiette vide ne suffit pas à crier victoire.',
      '**Le tableau.** Quatre colonnes : date, pièce, puces sur les chaussettes, puces dans l’eau. Une cinquième pour les événements, comme la visite d’un chien, une nuit d’absence ou une descente à la cave. Remplissez-le même quand le résultat est zéro, car ce sont les zéros qui vous rassureront. Au bout de deux semaines, regardez la forme générale : des chiffres qui fondent, puis des jours vides de plus en plus rapprochés.',
      '**La lecture, semaine après semaine.** De J+1 à J+14, des sorties de cocon sont attendues et l’aspirateur passe tous les jours ou un jour sur deux. De la troisième à la quatrième semaine, les captures devraient devenir rares. Au-delà, une activité qui persiste justifie de reprendre l’inspection et, si besoin, le traitement. L’université du Kentucky retient ce même repère de **quatre semaines**.',
      '**Le moment d’arrêter.** Aucun test maison ne garantit qu’il ne reste pas un cocon derrière un meuble. On peut en revanche alléger la surveillance quand le mois est passé, que l’animal est suivi par le vétérinaire et que les relevés restent à zéro. Gardez alors un contrôle par semaine, puis un au retour d’une absence. Pour comprendre pourquoi ces délais varient d’un logement à l’autre, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces aux Lilas (93260) : quatre temps, dont un qui se joue après notre départ',
    etapes: [
      { t: 'Établir le point zéro', x: 'Avant de traiter, il faut savoir d’où l’on part. Quelles pièces, combien de puces vues, quel animal, quels textiles ? Vos photos et ces réponses servent au devis gratuit, **dès 120 € TTC en appartement**. Elles serviront aussi de référence pour juger les semaines suivantes.' },
      { t: 'Trouver où elles grandissent', x: 'Le technicien inspecte les lieux de repos, soulève les bords de tapis, suit les fentes du parquet, éclaire le dessous des meubles. Il repère les secteurs actifs et les note avec vous. Ce sont eux qui recevront vos points de contrôle, plutôt qu’un emplacement choisi au hasard.' },
      { t: 'Traiter les surfaces et les tissus', x: 'L’insecticide professionnel est appliqué avec un **régulateur de croissance** sur les zones utiles. La vapeur sèche s’occupe des textiles qui ne se lavent pas. L’animal, soigné par le vétérinaire, attend ailleurs le moment indiqué. Le nettoyage humide des bords est suspendu, pour ne pas enlever le produit.' },
      { t: 'Observer, puis décider', x: 'Vous commencez le parcours en chaussettes à partir du moment où les pièces peuvent être réoccupées. Un second passage est envisagé si besoin, au vu de ce que vous avez relevé et de ce que nous retrouvons. Une décision prise sur des dates vaut mieux qu’une décision prise sur une démangeaison.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces aux Lilas (93260) : cinq relevés types, et comment les interpréter',
    cas: [
      { t: 'Relevé A : 9, 6, 2, 0, 1, 0', x: 'Exemple type d’une extinction normale. Le nombre baisse, un sursaut apparaît, puis plus rien. La puce isolée du cinquième contrôle sort probablement d’un cocon tardif. On ne traite pas de nouveau pour une seule croix ; on poursuit l’aspiration et l’on garde le tableau ouvert jusqu’à la fin du mois.' },
      { t: 'Relevé B : 0 pendant dix jours, puis 5 d’un coup', x: 'Imaginons un studio vide pendant dix jours de congés. Au retour, les pas et la chaleur font sortir plusieurs adultes en même temps. Le zéro n’était pas une victoire, juste une pièce sans hôte. Comparez les jours d’occupation entre eux et ignorez ceux où personne ne marchait sur le sol.' },
      { t: 'Relevé C : toujours 2 ou 3, toujours la même pièce', x: 'Situation type d’un foyer resté actif. Le salon est vide de puces, la chambre d’enfant ne descend pas. Il faut chercher un tapis non traité, un coffre à peluches, un dessous de lit encombré. L’endroit est plus instructif que le chiffre : rappelez-nous en indiquant cette pièce.' },
      { t: 'Relevé D : rien au sol, des boutons sur les bras', x: 'Les chaussettes restent blanches et l’assiette vide, mais les marques continuent au réveil. Dans ce cas type, la puce n’est peut-être plus en cause. Inspectez les coutures du matelas et lisez notre page [punaises de lit aux Lilas](/punaises-de-lit/les-lilas) avant de demander un second traitement contre le mauvais insecte.' },
      { t: 'Relevé E : 0, 0, 0, et un chat qui se gratte', x: 'Exemple type d’un contrôle incomplet : le sol est propre, pas l’animal. Sans soin adapté, il peut recommencer à semer des œufs. Le peigne et l’avis du vétérinaire s’ajoutent au tableau. Un logement assaini et un chat porteur ne restent pas longtemps compatibles.' },
    ],
  },
  quiPaie: {
    titre: 'Puces aux Lilas : le relevé de surveillance peut-il servir face au bailleur ou au syndic ?',
    paras: [
      'Il peut éclairer un échange, sans valoir expertise. Les **58,2 %** de ménages locataires ont intérêt à garder leurs notes, leurs photos et l’attestation d’intervention. Un tableau qui montre des puces dès la première semaine du bail, dans un foyer sans animal, soutient l’idée d’une présence antérieure. Le même tableau rempli cinq ans après l’entrée raconte autre chose.',
      'Sur le fond, l’article 6 de la loi du 6 juillet 1989 impose au bailleur de remettre un logement exempt d’espèces nuisibles et de parasites. Lorsque les puces proviennent de l’animal du locataire, la dépense incombe plutôt à celui-ci. L’origine n’est pas toujours évidente : signalez par écrit, gardez les dates, et sollicitez l’ADIL ou un conciliateur si le dialogue se bloque.',
      'Pour les caves et les halls, adressez vos observations au syndic ou au gestionnaire, qui décide d’une désinsectisation des parties communes. Celle-ci peut figurer dans les charges récupérables. Un propriétaire occupant, situation de **4 344 ménages** ici, règle le traitement de son appartement. Les cas particuliers sont réunis dans [qui paie le traitement des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien de temps dois-je surveiller mon appartement des Lilas après le traitement ?', a: 'Quatre semaines avec un relevé régulier, quotidien au début. Gardez ensuite un contrôle hebdomadaire pendant quelque temps, surtout si vous avez un animal ou une cave. Ce délai correspond au moment où une activité persistante ne s’explique plus aisément par les derniers cocons.' },
    { q: 'J’ai vu une puce trois jours après votre passage : est-ce raté ?', a: 'Non, à ce stade c’est attendu. Les cocons protègent leur occupante, et des adultes sortent encore durant deux semaines environ. Notez-la, aspirez, continuez à occuper normalement les pièces autorisées. L’inquiétude devient légitime si le nombre stagne ou remonte après le premier mois.' },
    { q: 'Pourquoi des chaussettes blanches plutôt que mes chevilles nues ?', a: 'Parce qu’on voit mieux et qu’on se protège mieux. Une puce brune se détache sur le tissu clair avant d’avoir atteint la peau. Choisissez une matière un peu épaisse, remontez les chaussettes par-dessus le pantalon et vérifiez aussi l’arrière du mollet, que l’on oublie facilement.' },
    { q: 'L’assiette d’eau savonneuse peut-elle débarrasser mon logement des puces ?', a: 'Non, elle sert à constater. Quelques adultes s’y noient ; les œufs, les larves et les cocons, soit environ 95 % de la population, n’y vont jamais. Si l’assiette attrape des puces avant tout traitement, considérez cela comme une confirmation et demandez une intervention.' },
    { q: 'Où placer l’assiette dans un deux-pièces ?', a: 'Près du canapé une nuit, près du lit la suivante, à un endroit où personne ne marchera dessus. Évitez le courant d’air et le dessous d’un rideau. Avec un jeune enfant, un chat curieux ou une personne qui se lève la nuit, renoncez à ce piège et gardez seulement le test des chaussettes.' },
    { q: 'Faut-il acheter des pièges collants ou un appareil à ultrasons ?', a: 'Vous n’en avez pas besoin pour cette surveillance. Le tissu blanc, l’eau et le tableau suffisent pour suivre la tendance. Aucun de ces accessoires ne remplace le traitement du sol et des textiles. Gardez votre budget pour une intervention adaptée si les captures ne diminuent pas.' },
    { q: 'Puis-je passer la serpillière pendant la période de contrôle ?', a: 'Au centre des pièces et selon les indications du technicien, oui ; sur les bords et les surfaces traitées, attendez son accord. L’eau peut enlever le produit qui agit encore. Aspirez à la place, lentement, y compris là où vous n’avez vu aucune puce depuis plusieurs jours.' },
    { q: 'L’aspirateur ne fausse-t-il pas mes relevés ?', a: 'Seulement si vous l’utilisez juste avant. Testez d’abord, aspirez ensuite, toujours dans cet ordre. Les vibrations peuvent même provoquer des sorties, ce qui rend le contrôle suivant plus intéressant. Jetez le sac fermé hors du logement après chaque passage dans une pièce active.' },
    { q: 'Je pars dix jours juste après le traitement : est-ce une bonne idée ?', a: 'Mieux vaut l’éviter si vous avez le choix. Un appartement sans occupant peut retarder la sortie des adultes, et la surprise vous attendra au retour. Si le départ est prévu, prévenez-nous avant l’intervention. L’article sur les [puces dans un logement resté vide](/blog/puces-retour-de-vacances-logement-vide) explique ce phénomène.' },
    { q: 'Mon ancien atelier fait 90 m² d’un seul tenant : comment le contrôler ?', a: 'Par zones, avec une minute de marche dans chacune et un numéro sur le plan. Insistez sur les bords, la mezzanine, les tapis et l’endroit où l’animal se couche. Une seule marche en ligne droite ne dirait rien des angles. Envoyez-nous ce plan en même temps que les photos.' },
    { q: 'Les cours et les passages lilasiens doivent-ils être surveillés aussi ?', a: 'Observez-les, sans y poser de piège. Regardez si un chat dort contre votre porte, si un textile traîne sous un escalier, si des rongeurs ont laissé des crottes. Pour ces derniers, notre page [souris aux Lilas](/souris/les-lilas) décrit les signes et le traitement. Une cour partagée se signale au gestionnaire.' },
    { q: 'Quand puis-je dire à mes amis de revenir avec leur chien ?', a: 'Attendez que le mois soit passé et que vos derniers relevés soient vides. Demandez aussi si leur animal est à jour de ses soins. Une visite trop tôt brouille la surveillance : vous ne sauriez plus si une puce vient de votre sol ou de son pelage.' },
    { q: 'Que se passe-t-il si je trouve encore des puces après quatre semaines ?', a: 'Appelez-nous avec votre tableau. La garantie d’un an s’applique : nous reprenons la recherche et traitons à nouveau si besoin. Le soin de l’animal, une zone inaccessible la première fois, la cave, des rongeurs ou un voisin infesté font partie des pistes à examiner avec vous avant de conclure.' },
    { q: 'Quel est le tarif d’un traitement anti-puces aux Lilas ?', a: 'Il débute à **120 € TTC** pour un appartement. Le devis gratuit tient compte des pièces, des textiles et des accès ; une maison, un commerce ou une résidence sont chiffrés à la demande. Tout est expliqué sur la page [combien coûte un traitement des puces](/tarifs/puces).' },
    { q: 'Intervenez-vous le soir, près du métro Mairie des Lilas ou Serge-Gainsbourg ?', a: 'Oui, dans toute la commune et sept jours sur sept, soirée comprise. Précisez l’étage, le digicode et la possibilité de stationner. En cas d’**urgence**, avec une personne fragile ou des piqûres étendues, dites-le dès les premières secondes de l’appel.' },
    { q: 'Je n’ai jamais vu de puce, seulement des points noirs sur le drap : que faire ?', a: 'Posez les grains sur un papier blanc humide. Une auréole rouille peut révéler des déjections contenant du sang ; elle ne dit pas toujours quel insecte les a laissées. Photographiez-les, inspectez le lit et le panier, puis servez-vous de l’outil [identifier l’insecte](/identifier-nuisible).' },
    { q: 'Les puces peuvent-elles rester dans les poils de mon chat après le traitement du logement ?', a: 'Oui, si l’animal n’est pas soigné. Sur les chats et les chiens, il s’agit dans plus de neuf cas sur dix de la puce du chat, avec une part d’adultes accrochés au pelage. Le vétérinaire choisit la solution ; nous n’appliquons aucun produit sur l’animal. Peignez-le une fois par semaine et inscrivez le résultat.' },
    { q: 'Y a-t-il un risque de ver pour mon fils qui a eu des puces dans sa chambre ?', a: 'Il est faible. Le ténia en question se transmet en avalant une puce infectée, pas par la piqûre. Lavez ses mains et ses jouets, aspirez sa chambre en premier. Si vous voyez des signes digestifs ou si l’idée vous préoccupe, votre médecin saura quoi vérifier.' },
    { q: 'Puis-je confier la surveillance à mes enfants ?', a: 'Une partie, oui : remplir le tableau, dessiner le plan, compter les croix. Le parcours en chaussettes et la capture reviennent aux adultes, tout comme l’assiette d’eau. Pour expliquer l’insecte à la famille sans dramatiser, le guide [l’essentiel sur les puces](/blog/puces-tout-savoir) se lit facilement.' },
    { q: 'Traitez-vous aussi les puces de l’autre côté du périphérique et dans les communes voisines ?', a: 'Oui. Côté Paris, voyez [puces à Paris 19e](/puces/paris-19) et [puces à Paris 20e](/puces/paris-20). Nous venons aussi au Pré-Saint-Gervais, à Pantin, à Romainville et à Bagnolet. La page [puces en Seine-Saint-Denis](/puces/seine-saint-denis) présente le département.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_L, INSEE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces aux Lilas : traiter, compter, conclure en sept repères',
      points: [
        '**Jour 0** : traitement des sols et des textiles, animal vu par le vétérinaire.',
        '**Jours 1 à 14** : quelques puces possibles, aspirateur au moins un jour sur deux.',
        '**Chaque jour** : cinq minutes en chaussettes blanches, avant le ménage.',
        '**Le soir** : une assiette d’eau savonneuse si le foyer s’y prête, pour constater seulement.',
        '**Semaine 4** : moment du bilan ; si l’activité dure, on nous rappelle.',
        '**Une larve vivante tardive** : à photographier et à signaler.',
        '**Prix et garantie** : dès 120 € TTC l’appartement, un an de garantie.',
      ],
    },
    barometre: 'Les nombres de cette page se rangent en deux familles : ceux de l’Insee, qui décrivent les logements lilasiens, et ceux des universités et fiches spécialisées, qui décrivent l’insecte. Ni les uns ni les autres ne disent combien de foyers ont des puces.',
    interventionNote: 'Vous n’en êtes pas encore à la surveillance ? La page [en quoi consiste le traitement des puces](/services/puces) présente l’intervention elle-même, avant tout contrôle.',
    methodes: {
      titre: 'Élimination des puces aux Lilas : distinguer ce qui traite, ce qui aide et ce qui mesure',
      intro: 'La confusion coûte du temps. Un piège qui se remplit donne l’impression d’agir, alors qu’il informe. Voici la fonction réelle de chaque moyen.',
      items: [
        { t: 'Ce qui traite : le produit professionnel', x: 'Déposé aux bons endroits, il touche les adultes et, grâce au régulateur de croissance, prive les jeunes stades d’avenir. Sa durée d’action est ce qui permet d’attendre les dernières éclosions sans tout recommencer.' },
        { t: 'Ce qui traite aussi : le vétérinaire', x: 'Tant que l’animal nourrit des femelles, des œufs peuvent tomber à nouveau. Une femelle en pond environ 25 par jour. Le soin de l’animal est donc une condition de réussite, pas une option de confort.' },
        { t: 'Ce qui aide : aspirer et laver', x: 'L’aspirateur ôte près de 90 % des œufs d’une moquette, la machine à 60 °C assainit les couchages. Les larves cramponnées et les cocons résistent mieux. Ces gestes accompagnent le traitement avant, pendant et après.' },
        { t: 'Ce qui aide : la vapeur sèche', x: 'Le technicien la réserve aux tissus épais. Elle atteint les plis d’un canapé là où un produit n’est pas souhaité. Une fois l’appareil éteint, son action cesse ; vos contrôles diront si l’ensemble tient.' },
        { t: 'Ce qui mesure : tissu blanc, eau, tableau', x: 'Trois objets ordinaires, aucun insecticide. Ils disent où et quand, jamais combien il reste au total. Leur résultat le plus précieux est une série, non une capture spectaculaire.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation aux Lilas : ce que nous faisons du résultat de vos contrôles',
      items: [
        { t: 'Nous répondons avec des dates', x: '« J’en vois encore » devient « deux au salon le 12, une le 15 ». À partir de là, le conseil peut être précis : attendre, déplacer un contrôle ou revenir.' },
        { t: 'Nous disons ce qui est normal', x: 'Avant de partir, le technicien vous prévient des sorties tardives. Une information donnée à temps évite une nuit blanche au moindre point noir.' },
        { t: 'Nous acceptons le doute', x: 'Si l’insecte capturé n’est pas une puce, le plan change. Une photo suffit parfois à éviter un traitement inutile.' },
        { t: 'Nous venons aux heures où l’on habite', x: 'Le soir après le métro, le samedi, le dimanche : le contrôle et l’intervention se parlent mieux quand vous êtes chez vous.' },
        { t: 'Nous restons discrets', x: 'Dans une villa ou un passage, tout se remarque. Un véhicule banalisé est possible sur simple demande.' },
        { t: 'Nous laissons une attestation', x: 'Elle complète votre tableau et se transmet au propriétaire, au syndic ou au gestionnaire.' },
      ],
    },
    attente: {
      titre: 'Avant le traitement aux Lilas : établir un premier relevé qui servira de comparaison',
      faire: [
        'Faire un **premier parcours en chaussettes** la veille du rendez-vous et inscrire le résultat.',
        'Dessiner un **plan à main levée**, avec le lit, le canapé, les tapis et le panier.',
        'Entourer au stylo les **boutons déjà présents** sur les jambes.',
        'Dégager les **plinthes et le sol**, puis aspirer après le test.',
        'Prendre le **rendez-vous vétérinaire** pour chaque animal du logement.',
      ],
      eviter: [
        'Multiplier les **assiettes d’eau** dans l’espoir de se passer d’intervention.',
        'Poser une **lampe branchée** ou une flamme près d’un récipient ou d’un rideau.',
        'Employer une **bombe ou une poudre** la veille : le relevé et le traitement en seraient faussés.',
        'Changer le **canapé et le lit de place** entre le premier contrôle et la visite.',
        'Relâcher un **insecte capturé** dans la cour ou le passage.',
      ],
      note: 'Vos relevés désignent une pièce où aucun animal ne va jamais ? Pensez aux rongeurs, à un ancien occupant ou à un meuble, comme l’explique l’article [des puces, mais pas d’animal](/blog/puces-maison-sans-animal).',
    },
    tarifsIntro: 'La surveillance à la maison ne vous coûte rien. Le traitement d’un appartement commence à 120 € TTC, et le devis gratuit détaille les pièces concernées. Joignez votre plan et votre premier relevé si vous en avez un : ils aident à estimer la surface utile.',
    garantie: {
      titre: 'Garantie 1 an contre les puces aux Lilas : à partir de quel relevé nous rappeler ?',
      paras: [
        'Trois situations doivent vous faire décrocher le téléphone : des captures au-delà de la quatrième semaine, un nombre qui remonte dans une même pièce, une larve vivante alors que vous pensiez l’affaire close. La garantie d’un an nous permet alors de revenir sur place, de chercher la cause et de traiter de nouveau si besoin.',
        'À l’inverse, une croix isolée au huitième jour, un vieux cocon vide ou un bouton ancien qui gratte n’exigent pas un nouveau produit. Dans le doute, envoyez une photo et le tableau, même s’il est rempli à la hâte. Un conseil donné au bon moment évite deux excès : traiter trop, ou attendre trop.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et résidences des Lilas : suivre un traitement anti-puces quand plusieurs personnes utilisent les lieux',
      intro: 'Dans un lieu partagé, chacun remarque un morceau de l’histoire. Désignez une seule personne pour réunir les observations. L’Insee signale une **résidence de tourisme ou assimilée de 58 places** dans la commune ; chaque établissement reçoit un devis selon ses locaux.',
      items: [
        { t: 'Hébergements avec rotation', x: 'Chambre inoccupée ne veut pas dire chambre saine : sans présence, les puces sortent moins. Contrôlez au moment de la remise en service, puis pendant le premier séjour, avant de considérer le sujet comme clos.' },
        { t: 'Boutiques et restaurants', x: 'Le test se fait avant l’ouverture, en réserve et derrière le comptoir. Des crottes ou un nid conduisent à traiter aussi les rongeurs, avec une organisation qui protège les denrées.' },
        { t: 'Bureaux et ateliers', x: 'Un plan numéroté affiché au bureau d’accueil permet à chacun d’indiquer une zone sans envoyer quinze messages. Le traitement est ensuite prévu en l’absence des équipes.' },
        { t: 'Syndics et bailleurs', x: 'Un relevé par logement, une date commune de bilan : vous savez alors si le problème recule partout ou s’il reste une cave à vérifier. Les occupants gardent la main sur l’accès à leur appartement.' },
      ],
    },
    prevention: {
      titre: 'Une fois le mois passé : cinq contrôles légers pour garder un logement lilasien sans puces',
      items: [
        { t: 'Un tour en chaussettes au retour de voyage', x: 'Cinq minutes le premier soir, avant de défaire les valises sur le tapis. C’est le moment où un cocon oublié se manifesterait.' },
        { t: 'Un peigne pour l’animal', x: 'Une fois par semaine, au-dessus d’un papier humide. La date du soin suivant, donnée par le vétérinaire, se note sur le même calendrier.' },
        { t: 'Un examen des trouvailles', x: 'Tapis chiné, fauteuil donné, coussin de brocante : on le secoue dehors, on regarde les coutures, on le lave si possible avant l’entrée.' },
        { t: 'Une cave gardée en ordre', x: 'Rien de textile au sol, aucune nourriture d’animal. Une crotte de rongeur se signale avant de devenir une piste de puces.' },
        { t: 'Un tableau que l’on conserve', x: 'Rangé avec l’attestation, il rappellera la pièce touchée et la durée réelle du problème, bien mieux que la mémoire.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces aux Lilas (93260) : le compteur remonte brusquement, que faire ?',
      paras: [
        'Demandez-vous d’abord ce qui a changé depuis hier : retour d’absence, chien en visite, meuble déplacé, cave ouverte. Capturez un insecte, photographiez-le, aspirez la pièce et sortez le sac. Ne répandez rien par-dessus le traitement. En présence d’un malaise, d’un visage qui gonfle ou d’une respiration difficile, c’est le 15 qu’il faut composer.',
        'Si l’urgence n’est pas médicale, joignez-nous ensuite au **07 68 07 72 19**, ou envoyez votre tableau sur WhatsApp : une photo du papier suffit. L’exterminateur vous dira si cette remontée ressemble à une sortie de cocons ou s’il faut programmer une nouvelle visite. Pour se débarrasser des puces, une réaction calme et datée vaut mieux qu’une nuit de ménage.',
      ],
    },
    mairieNote: 'La mairie des Lilas n’a pas à contrôler votre appartement après une désinsectisation. Informez-la d’un animal errant ou de rongeurs vus dans la rue ou un parc. Pour une cour, un passage privé ou une cave, tournez-vous vers le syndic, le bailleur ou le propriétaire.',
  },
}

export default fiche
