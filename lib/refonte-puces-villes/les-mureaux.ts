// Puces aux Mureaux : refonte des pages puces par ville (24/12/2026). Angle : appartement en résidence, le préparer avant le passage, y revenir après.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/les-mureaux.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78440', 'Les Mureaux')
const WIKI_M = wiki('Les Mureaux', 'Vigne Blanche, Musiciens, écoquartier Molière, Bècheville, bords de Seine, logement')
const INSEE = { label: 'Insee, dossier complet, Les Mureaux (78440) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78440' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Un rendez-vous contre les puces se gagne en partie avant que l’on sonne à votre porte, et en partie après notre départ. Pour les appartements des Mureaux, voici comment dégager les sols, que faire du chat, à quel moment rentrer et comment vivre les deux semaines suivantes.',
  societe: {
    titre: 'Société de désinsectisation aux Mureaux (78130) : bien préparer l’appartement, bien le retrouver',
    paras: [
      'Aux Mureaux, **8 077 logements sont des appartements**, soit 65,3 % du parc (Insee, 2023). En étage, il n’y a en général ni jardin pour entreposer les meubles, ni garage attenant pour isoler le linge. Tout se fait dans les mêmes pièces, avec un palier partagé et un ascenseur où l’on croise les voisins. Une préparation mal pensée promène les œufs du salon à la chambre.',
      'Notre **société de désinsectisation** vous remet donc une consigne adaptée à la taille du logement et à ce qu’il contient. Nous n’attendons pas un appartement vide : nous avons besoin d’un sol accessible, de plinthes dégagées et de textiles triés. Le reste demeure à sa place. Après le traitement, nous vous expliquons ce qui se nettoie, ce qui se laisse tranquille et ce qui doit vous faire rappeler.',
      'Nos techniciens **Certibiocide** rejoignent la ville depuis Saint-Maurice, par l’A86 puis l’A13, tous les jours et le soir aussi. En habitat collectif, une même cuisine peut réunir plusieurs indésirables ; si vous voyez autre chose que des puces, consultez [cafards aux Mureaux](/cafards/les-mureaux) ou [souris aux Mureaux](/souris/les-mureaux).',
    ],
  },
  chiffres: [
    { valeur: '5 991', texte: 'résidences principales comptent au moins quatre pièces, soit plus d’une sur deux. Un grand appartement se prépare par moitié, une zone rangée servant de base arrière à l’autre.', source: INSEE },
    { valeur: '50,9 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus. Après une décennie, les placards et les dessous de lit racontent une longue histoire : ils méritent un tri avant le traitement.', source: INSEE },
    { valeur: '2 semaines', texte: 'environ : c’est la durée pendant laquelle des puces peuvent encore sortir de leur cocon après un traitement avec régulateur de croissance. Le retour chez soi s’organise autour de ce délai.', source: UC_IPM_PUCES },
    { valeur: '35 %', texte: 'd’une population de puces se trouve au stade de larve, au fond des fibres et des fentes. Un tapis enroulé en hâte les emporte avec lui.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces aux Mureaux : préparer un appartement près de la gare, à la Vigne Blanche, à Molière ou en bord de Seine',
    intro: 'Aux Mureaux, **4 369** résidences principales ont été achevées entre 1971 et 1990 (Insee), et l’écoquartier Molière a transformé une partie de son habitat collectif. Accès, caves, balcons, voisinage : l’organisation du rendez-vous dépend du secteur.',
    zones: [
      {
        nom: 'Les immeubles autour de la gare',
        texte: 'De grands immeubles clairs entourent la place, avec des commerces au pied et des abris de bus. Pour nous, la question est d’abord pratique : code, interphone, ascenseur, stationnement. Pour vous, elle est de savoir où passer le temps du traitement sans croiser tout le hall avec un chat dans les bras. Préparez la caisse de transport la veille, porte ouverte, avec une serviette lavée. Dans l’ascenseur, elle se tient à la main plutôt que posée au sol.',
        photo: photoVille('les-mureaux', 'immeubles-gare.jpg', 'Immeubles blancs de plusieurs étages autour d’une place avec des abris de bus, aux Mureaux', '**Immeubles près de la gare** : code, étage et ascenseur se notent dans le message de réservation, avec la liste des pièces.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Place_de_la_gare01.jpg'),
      },
      {
        nom: 'La Vigne Blanche et les Musiciens',
        texte: 'L’habitat collectif domine dans ces deux quartiers, où un même palier dessert plusieurs familles. Votre logement peut se traiter seul si les signes s’arrêtent à votre porte. Avant le rendez-vous, demandez simplement à vos voisins immédiats s’ils sont piqués ou si leur animal vient chez vous. Si la réponse est oui, prévenez le bailleur par écrit : lui seul peut décider d’une action sur la cage d’escalier ou sur les caves. Ne descendez aucun tapis infesté dans un local commun.',
        photo: photoVille('les-mureaux', 'parc-moliere.jpg', 'Le ru d’Orgeval dans le parc Molière des Mureaux, entre salicaires violettes, passerelle de bois et gradins', 'Le **parc Molière**, dans l’écoquartier du même nom : au retour de promenade, l’essuyage du chien se fait avant l’ascenseur.', 'Mureaux', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Parc_Moli%C3%A8re.jpg'),
      },
      {
        nom: 'Le centre, au pied de l’église Saint-Pierre-Saint-Paul',
        texte: 'Des maisons de ville et de petits immeubles y remplacent les grandes résidences. L’escalier est étroit, les pièces sont modestes, les meubles se touchent. Inutile de tout pousser au milieu : libérez un mur sur deux, et montrez au technicien ce qui bouge facilement. Si le logement se trouve au-dessus d’un commerce ou possède une cave ancienne, signalez les bruits de rongeurs entendus la nuit. Une puce sans animal a parfois cette explication.',
        photo: photoVille('les-mureaux', 'eglise-clocher.jpg', 'Le haut clocher de pierre à flèche d’ardoise de l’église des Mureaux, entre des maisons de ville', 'Le **clocher du centre** domine de petites maisons : pièces étroites et escaliers demandent une préparation différente d’un grand quatre-pièces.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_%C3%89glise01.jpg'),
      },
      {
        nom: 'Le secteur du château de Bècheville',
        texte: 'Grands arbres et pelouses entourent l’ancien domaine. Aux Mureaux, un logement sur trois est une maison (**4 121**, Insee). Dans une maison, on prépare davantage de sols mais on dispose de plus de place : une pièce du haut, contrôlée et propre, peut recevoir les caisses de textiles lavés. Ajoutez le garage à la liste s’il sert de chambre d’été au chien. Dehors, retirez seulement les vieux coussins, la suite se décide sur place.',
        photo: photoVille('les-mureaux', 'parc-becheville.jpg', 'La vaste pelouse du parc de Bècheville, bordée de grands arbres, vue par-dessus une balustrade de métal noir, aux Mureaux', 'Le **parc de Bècheville** : à proximité, la préparation concerne aussi le garage et l’abri où le chien se repose.', 'PHILDIC', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Becheville_-_3_%28Les_Mureaux%29.JPG'),
      },
      {
        nom: 'Les bords de Seine et la voie verte',
        texte: 'Une allée de platanes suit la rive, et la commune longe le fleuve sur environ cinq kilomètres. On y marche avec son chien avant d’aller au travail ou en attendant que le logement sèche. C’est d’ailleurs une bonne manière d’occuper l’intervention, à condition que l’animal ait déjà vu le vétérinaire. Au retour, brossage dehors, pattes essuyées, puis panier propre. Un logement fraîchement traité ne doit pas recevoir de nouvelles passagères dès le premier soir.',
        photo: photoVille('les-mureaux', 'platanes-quai.jpg', 'Allée bordée de platanes taillés le long de la Seine aux Mureaux, avec des bateaux à quai sur la droite et des voitures à gauche', 'La **voie verte sous les platanes** : une marche avec le chien occupe bien le temps où l’appartement doit rester vide.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_Robert_Arnaud_1_km_en_aval_du_pont_Rhin-et-Danube.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces aux Mureaux : ce que vous pouvez croiser avant le traitement, et ce que vous verrez encore après',
    intro: 'Le même insecte n’a pas le même sens la veille du rendez-vous et une semaine plus tard. Chaque stade ci-dessous est donc décrit deux fois.',
    items: [
      {
        nom: 'Puce adulte : une alerte, puis une retardataire',
        texte: '**Avant**, elle signale un foyer. Brune, aplatie sur les flancs, longue de 1 à 3 mm, elle appartient le plus communément à l’espèce du chat, même sur un chien. **Après**, quelques adultes peuvent encore apparaître sur le sol traité. Notez la pièce et le jour au lieu de compter les échecs. Leur nombre doit décroître au fil de la quinzaine.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : avant la visite, elle nous indique où chercher ; après, sa rareté croissante est bon signe.' },
      },
      {
        nom: 'Larve : à ne pas transporter',
        texte: '**Avant**, elle se tient dans le revers d’un tapis, sous une pile de linge, dans la moquette de l’entrée. Déplacer ces textiles sans les ensacher revient à l’installer ailleurs. **Après**, le régulateur de croissance déposé sur les surfaces l’empêche de poursuivre son développement. Vous n’avez pas à la chercher à la loupe : gardez le rythme d’aspiration et laissez le produit en place.',
        photo: { ...PH_LARVE, legende: 'La **larve** : un tapis se roule sur place, dans un grand sac, jamais en le traînant dans le couloir.' },
      },
      {
        nom: 'Cocon : le dernier à céder',
        texte: '**Avant**, on le devine plus qu’on ne le voit, collé dans une rainure ou contre une plinthe avec sa couverture de poussière. **Après**, il explique les apparitions tardives : la soie protège l’insecte qu’elle contient. Marcher dans les pièces, s’asseoir au salon, passer l’aspirateur provoque les sorties, et les puces rencontrent alors les surfaces traitées. Rester loin de chez soi pendant dix jours aurait l’effet inverse.',
        photo: { ...PH_COCONS, legende: 'Des **cocons contre une plinthe** : avant notre venue, dégagez ce bord-là, meuble par meuble.' },
      },
      {
        nom: 'Piqûre : un repère daté',
        texte: '**Avant**, des boutons rouges rapprochés autour de la cheville orientent vers la puce, sans la prouver. **Après**, distinguez une marque ancienne qui démange de nouveau et une piqûre fraîche : la date écrite dans un carnet évite de s’y perdre. Si la peau gonfle, si une fièvre s’installe ou si vous avez un doute, le pharmacien ou le médecin est la bonne porte.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : inscrivez leur date d’apparition, avant et après le passage.' },
      },
    ],
  },
  local: {
    titre: 'Avant, pendant, après : un appartement des Mureaux le jour du traitement contre les puces',
    paras: [
      '**L’avant-veille : le linge.** Commencez par lui, car il sèche. Couchage de l’animal, plaids, tapis de bain, housses du canapé passent à 60 °C quand l’étiquette le permet. Descendez-les en sac fermé si la machine n’est pas chez vous. Le propre se range dans un second sac, d’une autre couleur, et ne retourne pas sur le canapé. Des heures d’efforts se perdent sur ce seul détail.',
      '**La veille : le sol.** Choisissez une pièce sèche et facile, salle de bains ou cuisine, pour y regrouper chaises, corbeilles et cartons après les avoir dépoussiérés. Videz le dessous des lits et le bas des penderies. Laissez en place armoires pleines, buffet et réfrigérateur. Un petit balcon peut accueillir les plantes, pas les textiles. Terminez par l’aspirateur, du fond du couloir à la porte, et descendez le sac au conteneur.',
      '**L’arrivée du technicien.** Nous faisons le tour avec vous : où dort le chat, où avez-vous vu des larves, quel meuble grince mais bouge. Ensuite vous sortez, avec les enfants et les animaux. Aquarium couvert et pompe arrêtée si le technicien le demande, vaisselle rangée, fenêtres accessibles pour aérer. Laissez un numéro de téléphone où vous joindre : une question sur un placard fermé se règle en trente secondes.',
      '**Le retour.** Attendez le feu vert, puis ouvrez les fenêtres. Le sol doit être sec avant que quiconque y marche pieds nus. Remettez les meubles sur leurs pieds, pas les tapis tout de suite. Le lit se refait avec le linge du sac propre. Le chat, soigné par son vétérinaire, retrouve un seul panier, au même endroit qu’avant : inutile de lui faire explorer toutes les pièces d’un coup.',
      '**Les deux semaines suivantes.** Vivez normalement, car vos pas font sortir les puces restantes. Aspirez chaque jour ou un jour sur deux, bac vidé dehors. Reportez le grand lessivage des plinthes, qui retirerait le produit. Si vous partez en voyage juste après, dites-le-nous : un logement déserté retarde les éclosions, comme l’explique notre article sur [le logement vide et les puces du retour](/blog/puces-retour-de-vacances-logement-vide).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces aux Mureaux (78130) : la visite, minute après minute ou presque',
    etapes: [
      { t: 'La réservation', x: 'Vous indiquez l’étage, le nombre de pièces, les animaux et la date de la première piqûre. Avec trois photos, le devis gratuit est établi : **dès 120 € TTC** pour un appartement, sur mesure pour une maison ou un immeuble. La consigne de préparation part avec lui. Pour en savoir plus : [le prix d’une désinsectisation puces](/tarifs/puces).' },
      { t: 'Le tour du propriétaire, ou du locataire', x: 'Le technicien vérifie la préparation et inspecte : entrée, tour des lits, plis du canapé, seuils entre deux revêtements, placard où l’animal se cache. S’il découvre des crottes de rongeur, il le dit aussitôt, car le plan change.' },
      { t: 'Le traitement', x: 'Il commence par la pièce la plus éloignée et recule vers la porte. L’insecticide professionnel, associé à un **régulateur de croissance**, couvre sols, bas de murs et tapis. La vapeur sèche traite les assises et la literie. Rien n’est pulvérisé sur la nourriture, les jouets ou le panier lavé.' },
      { t: 'La remise des consignes', x: 'Temps de séchage, aération, reprise du ménage, retour du chat : vous repartez avec des réponses claires et une attestation. Un second passage est prévu si besoin, selon ce que vous observez. Gardez notre numéro : une question posée tôt évite un mauvais geste.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces aux Mureaux (78130) : cinq appartements types, cinq préparations',
    cas: [
      { t: 'Le quatre-pièces très meublé', x: 'Vingt ans de vie, deux buffets, des tapis dans chaque pièce. Impossible de tout dégager en un soir. Dans cette situation type, nous convenons d’un ordre : tapis ensachés, tour des lits libre, plinthes visibles derrière les meubles légers. Les gros volumes restent, le technicien traite autour et dessous avec l’embout adapté.' },
      { t: 'La locataire qui ne peut rien porter', x: 'Mal de dos, grand âge ou fin de grossesse : l’aide d’un proche vaut mieux qu’un effort dangereux. Prévenez-nous à la réservation. La liste se réduit à trois points que l’aidant peut faire en une heure : linge en sac, sol ramassé, aspirateur passé. Nous adaptons l’inspection au reste.' },
      { t: 'Le travailleur de nuit', x: 'Il dort de jour, volets clos, le chat sur les pieds. Un créneau en fin d’après-midi lui évite de perdre son sommeil. Imaginons le lit traité à la vapeur : il doit être sec avant d’être refait. Deux parures propres, gardées dans un sac fermé, permettent de ne pas attendre une machine à minuit.' },
      { t: 'Le chat de balcon', x: 'Il ne sort jamais, dit-on. Mais il passe le long du garde-corps chez la voisine. Ce cas type en étage réunit deux logements sans que personne n’ait franchi le palier. On prépare aussi le balcon : paillasson et coussin retirés, sol balayé. Puis on parle à la voisine, dont l’animal a droit au même soin.' },
      { t: 'La cave qui sert de débarras', x: 'Un matelas roulé, trois couvertures, un vieux panier : descendus « en attendant », ils sont devenus un abri. Si des puces piquent en bas, ne remontez rien. L’accès, le couloir et les autres boxes relèvent du gestionnaire. Prenez des photos et prévenez-le ; de notre côté, nous traitons l’appartement et cherchons d’éventuelles traces de rongeurs.' },
    ],
  },
  quiPaie: {
    titre: 'Puces dans une résidence des Mureaux : partager la dépense, et qui doit ouvrir quelle porte',
    paras: [
      '**L’appartement.** Aux Mureaux, 6 724 ménages sont locataires, dont **4 648** en logement HLM loué vide (Insee). La loi du 6 juillet 1989 (article 6) impose au bailleur de remettre un logement exempt de toute infestation de nuisibles et de parasites. Un foyer présent à l’arrivée est donc son affaire. S’il est né plus tard, avec votre animal ou un meuble que vous avez apporté, attendez-vous à ce que la facture vous revienne.',
      '**Les parties communes.** Hall, couloir de caves, local à vélos : le bailleur ou le syndic décide et ouvre l’accès. La désinsectisation y compte parmi les charges que l’on peut répercuter sur les locataires. Pour demander une visite, décrivez des faits : tel jour, à tel niveau, deux habitants piqués. Une pétition sans date ni lieu fait perdre du temps.',
      '**La marche à suivre.** Un courriel ou une lettre, une photo, une demande de réponse écrite, puis l’ADIL ou un conciliateur si l’échange se bloque. N’interrompez pas vos paiements de votre propre initiative. Si vous faites intervenir une entreprise, prévenez le bailleur avant et conservez l’attestation. Les règles sont détaillées dans [punaises, puces, rats : qui paie en location](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Dois-je vider mon appartement des Mureaux avant le traitement ?', a: 'Non, seulement libérer le sol. Les armoires, les lits montés et l’électroménager restent en place. Retirez ce qui traîne sous les meubles, éloignez les chaises et roulez les tapis si on vous le demande. Une préparation raisonnable vaut mieux qu’un déménagement qui disperse les œufs.' },
    { q: 'Où ranger mes affaires quand je n’ai ni cave ni garage ?', a: 'Dans la baignoire, sur les lits ou sur la table, une fois dépoussiérées. Gardez séparés ce qui est lavé et ce qui ne l’est pas, avec deux couleurs de sacs. Le palier est à proscrire : il est commun, il gêne l’évacuation et vos textiles y seraient à portée des voisins.' },
    { q: 'Combien de temps faut-il rester dehors ?', a: 'Le technicien vous le dit sur place, car cela dépend du produit, de la surface et de l’aération. Prévoyez large, avec de quoi occuper les enfants et une gamelle pour l’animal. Ne rentrez pas « juste pour prendre un papier » : gardez avec vous clés, médicaments, téléphone et chargeur.' },
    { q: 'Que se passe-t-il si je ne peux pas être présent ?', a: 'Une personne de confiance peut nous ouvrir, à condition de connaître les pièces touchées et la place de l’animal. Donnez-nous son numéro et laissez une note avec vos observations. Les consignes de retour lui sont remises et vous pouvez nous appeler pour les revoir.' },
    { q: 'Puis-je passer la serpillière en rentrant ?', a: 'Pas le long des murs, sinon vous retirez ce que nous venons de déposer. Vous pouvez nettoyer la table, le plan de travail et les surfaces de repas. Pour le milieu des pièces, suivez la date donnée par le technicien. L’aspirateur, lui, reprend dès qu’il vous y autorise.' },
    { q: 'Je vois encore des puces trois jours après : que faire ?', a: 'Continuer, sans rajouter de produit. Des cocons formés avant notre passage s’ouvrent durant deux semaines environ. Aspirez, marchez dans toutes les pièces, notez vos observations. Appelez-nous si le nombre augmente nettement ou si une nouvelle pièce est touchée.' },
    { q: 'Le chat doit-il partir plusieurs jours ?', a: 'Non, pas en principe. Il quitte l’appartement pendant l’intervention et revient quand le technicien l’autorise. L’important est qu’il ait été soigné par un vétérinaire à la même période. Le confier longtemps à quelqu’un risque de déplacer le foyer dans un autre logement.' },
    { q: 'Mon aquarium et mon terrarium posent-ils problème ?', a: 'Ils demandent des précautions, donc parlez-en à la réservation. Un terrarium sort du logement avec son occupant. L’aquarium se couvre et son aération est gérée selon la consigne du technicien. Ne débranchez pas une pompe pendant des heures sans savoir ce que vos poissons supportent.' },
    { q: 'L’immeuble entier doit-il être traité quand un appartement a des puces ?', a: 'Non, le plus simple est de partir du logement touché. Les puces ne colonisent pas une tour par les gaines comme le ferait un cafard ; elles suivent surtout les animaux et les objets. On élargit si des voisins sont piqués, si un chat circule entre étages ou si les caves montrent des signes.' },
    { q: 'Mon balcon des Mureaux est-il à préparer aussi ?', a: 'Oui, quand l’animal y passe du temps. Ôtez coussins, tapis d’extérieur et cartons, puis balayez. Un balcon ensoleillé, sec et nu convient mal aux jeunes puces, que le soleil dessèche. Un recoin à l’ombre avec une couverture change la donne et mérite d’être montré au technicien.' },
    { q: 'Je dors mal après le traitement par crainte des piqûres : des conseils ?', a: 'Éloignez un peu le lit du mur, bordez les draps pour qu’ils ne touchent pas le sol et portez un bas de pyjama serré à la cheville. Aspirez autour du lit en fin de journée. Les sorties tardives sont attendues, et leur diminution se voit mieux sur un carnet que dans le noir.' },
    { q: 'Faut-il refaire toutes les lessives après l’intervention ?', a: 'Non, seulement le couchage de l’animal et ce qui a touché le sol. Lavez-les de nouveau à 60 °C au cours de la quinzaine. Le linge préparé avant notre venue et gardé dans un sac fermé peut être utilisé directement. Les vêtements suspendus ne sont pas concernés, sauf ceux où dormait le chat.' },
    { q: 'Un fumigène posé la veille facilite-t-il votre travail ?', a: 'Non, il le complique. L’université du Kentucky ne recommande pas les fumigènes contre les puces. Il ajoute un produit inconnu dans l’air et sur les surfaces, sans régler les cocons ni les larves abritées. La veille, l’aspirateur et les sacs de linge sont bien plus utiles.' },
    { q: 'Combien coûte un traitement pour un F4 aux Mureaux ?', a: 'Les appartements sont traités à partir de **120 € TTC**. Pour un F4, le devis gratuit précise le montant selon la surface, le nombre de tapis et la place laissée par les meubles. Une bonne préparation ne fait pas baisser un tarif par magie, mais elle rend l’intervention plus complète.' },
    { q: 'Peut-on obtenir un rendez-vous d’urgence avant un état des lieux de sortie ?', a: 'Oui, demandez-le avec la date exacte. En **urgence** comme en temps normal, nous vous disons franchement ce qui est réalisable. Des puces peuvent encore sortir après le passage : prévenez votre bailleur et joignez l’attestation au lieu de promettre un sol sans aucun insecte ce jour-là.' },
    { q: 'Je travaille en équipe ou de nuit : quels horaires proposez-vous ?', a: 'Nous intervenons tous les jours, week-end compris, et en soirée. Donnez-nous vos heures de sommeil et la durée pendant laquelle vous pouvez laisser le logement. Nous cherchons un moment où vous n’aurez ni à attendre dehors tard dans la nuit, ni à refaire votre lit avant qu’il soit sec.' },
    { q: 'Comment reconnaître une puce avant de vous faire venir ?', a: 'Elle saute, elle est brune et plus haute que large. Le mode d’emploi le plus rapide : un ruban adhésif, une photo de près, une pièce de monnaie à côté. L’outil [identifier l’insecte trouvé](/identifier-nuisible) permet une première vérification, et nous confirmons sur image.' },
    { q: 'Les puces présentent-elles un risque pour mon chien d’appartement ?', a: 'Elles peuvent le faire se gratter, l’irriter et lui transmettre le ténia Dipylidium caninum s’il en avale une. L’être humain est rarement concerné par ce ver. Seul le vétérinaire peut examiner l’animal et prescrire ; ne lui donnez pas le produit d’un autre.' },
    { q: 'Votre exterminateur peut-il venir discrètement dans la résidence ?', a: 'Oui, notre **exterminateur** peut arriver avec un véhicule banalisé, sur simple demande à la réservation. L’attestation vous est remise à vous seul. Si vous préférez en parler à vos voisins, faites-le avec des faits : quel logement, quelle date, quel conseil.' },
    { q: 'Intervenez-vous à Flins, à Verneuil ou à Meulan ?', a: 'Oui, comme dans les autres communes autour des Mureaux. En suivant la Seine, vous pouvez aussi lire nos pages [puces à Mantes-la-Jolie](/puces/mantes-la-jolie), neuf kilomètres plus à l’ouest, et [puces à Poissy](/puces/poissy) vers Paris. Le département est présenté sur [puces en Yvelines](/puces/yvelines).' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_M, INSEE, UC_IPM_PUCES, KENTUCKY_602, WIKI_FLEA, WIKI_FELIS, WIKI_CATFLEA, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces aux Mureaux : l’aide-mémoire du rendez-vous',
      points: [
        '**Réserver** : étage, code, nombre de pièces, animaux, date de la première piqûre.',
        '**Trier** : le linge sale et le linge propre dans deux sacs différents, jamais mélangés.',
        '**Libérer** : le sol, les plinthes accessibles, le dessous des lits et des canapés.',
        '**Sortir** : enfants, animaux et effets indispensables, le temps du traitement et du séchage.',
        '**Rentrer** : au feu vert du technicien, fenêtres ouvertes, tapis remis en dernier.',
        '**Patienter** : environ deux semaines de sorties tardives, avec l’aspirateur en renfort.',
        '**Budget** : appartement dès 120 € TTC, devis gratuit, garantie d’un an.',
      ],
    },
    barometre: 'Les pourcentages de logements et d’ancienneté viennent de l’Insee, recensement 2023. Ils aident à prévoir la préparation, sans dire combien d’appartements ont des puces. Les durées de développement proviennent de publications universitaires.',
    interventionNote: 'Vous comparez plusieurs solutions avant de réserver ? La page [notre traitement anti-puces](/services/puces) explique ce que couvre la prestation. Pour comprendre pourquoi la préparation porte surtout sur les sols, voyez [de la ponte au premier saut](/blog/cycle-de-vie-puce).',
    methodes: {
      titre: 'Se débarrasser des puces dans un appartement des Mureaux : les moyens, dans leur ordre d’entrée',
      intro: 'Chaque outil prépare le suivant. Appliquer le produit sur un sol encombré, ou laver après avoir traité, fait perdre une partie du bénéfice.',
      items: [
        { t: 'D’abord le tri', x: 'Aucun appareil, juste des sacs. Il empêche les œufs de voyager et rend les surfaces visibles. C’est la partie la moins technique, et celle que vous seul pouvez faire bien.' },
        { t: 'Puis l’aspiration', x: 'Elle retire près de neuf œufs sur dix dans une moquette et soulève les fibres, ce qui aide le produit à descendre. Elle ne prend qu’une part réduite des larves : inutile d’y passer la nuit.' },
        { t: 'Ensuite la vapeur sèche', x: 'Sur le matelas, le canapé, le fauteuil du chat. Le technicien avance lentement, buse au contact, et laisse sécher. Les matières fragiles lui sont signalées avant.' },
        { t: 'Le produit professionnel en dernier', x: 'Posé sur des sols propres et secs, il y reste. L’association d’un insecticide et d’un régulateur de croissance vise les adultes actuels et ceux qui auraient dû suivre.' },
        { t: 'Le temps, enfin', x: 'Quinze jours de vie courante, avec des pas, des vibrations, de la chaleur, terminent le travail. C’est la seule étape où il faut surtout s’abstenir d’en faire trop.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qu’une bonne société de désinsectisation vous dit avant de monter l’escalier',
      items: [
        { t: 'Ce que vous devez faire', x: 'Une consigne adaptée à votre logement, sans jargon ni étapes inutiles. Si un point vous est impossible, nous cherchons une autre façon de procéder.' },
        { t: 'Ce que vous n’avez pas à faire', x: 'Jeter le canapé, laver les rideaux du haut, démonter la cuisine : nous vous en dispensons quand rien ne le justifie.' },
        { t: 'Combien vous paierez', x: 'Le devis est gratuit et précède le rendez-vous. Vous savez ce qu’il comprend.' },
        { t: 'Qui vient', x: 'Un technicien titulaire du Certibiocide, qui applique lui-même le traitement et répond à vos questions pendant la visite.' },
        { t: 'Ce que vous verrez ensuite', x: 'Des puces tardives, oui. Un retour en force au bout d’un mois, non : ce serait un motif pour nous rappeler.' },
        { t: 'Ce qui vous reste en main', x: 'Une attestation datée, une garantie d’un an et un numéro direct, y compris le week-end.' },
      ],
    },
    attente: {
      titre: 'Préparer son logement aux Mureaux : la liste à cocher et les faux pas à éviter',
      faire: [
        'Mettre de côté une **tenue complète par personne**, lavée, dans un sac noué.',
        'Dégager **quinze centimètres** le long des murs quand les meubles sont légers.',
        'Ouvrir les **placards bas** où le chat se glisse et en retirer les textiles.',
        'Signaler au gardien ou au voisin le **bruit de l’aspirateur**, si vous vous y prenez tôt.',
        'Préparer la **caisse du chat** et le carnet de soins, avec la date de son dernier traitement.',
      ],
      eviter: [
        'Entreposer des **coussins infestés sur le palier** ou dans la gaine technique.',
        'Laver les **plinthes à la javel** le soir de notre passage.',
        'Remettre le **vieux panier** « encore bon » dans un logement traité.',
        'Quitter l’appartement **deux semaines de suite** juste après l’intervention.',
        'Superposer votre **propre insecticide** à celui du technicien.',
      ],
      note: 'La préparation bute sur une question simple, « mais d’où viennent-elles ? » ? Si vous n’avez ni chien ni chat, commencez par [les puces dans un foyer sans animal](/blog/puces-maison-sans-animal). Si des grattements accompagnent les piqûres, regardez aussi la [dératisation aux Mureaux](/deratisation/les-mureaux).',
    },
    tarifsIntro: 'Studio, quatre-pièces ou maison : le devis suit la surface, les textiles et l’accès aux sols. Il est gratuit et tient compte des animaux présents. La consigne de préparation vous parvient avant la visite, pour que le temps passé chez vous serve au traitement.',
    garantie: {
      titre: 'Après le traitement aux Mureaux : ce que couvre notre année de garantie',
      paras: [
        'Pendant les deux premières semaines, votre rôle est d’observer. Choisissez un moment fixe, le soir par exemple, et faites le même tour : entrée, salon, chambre. Des puces isolées sur les chaussettes ne remettent pas le traitement en cause. Une baisse, même irrégulière, montre que les cocons se vident sans que la relève arrive.',
        'Si l’activité dépasse **quatre semaines**, un nouveau traitement peut être nécessaire. Nous reprenons alors avec vous ce qui a changé depuis la visite : sol lavé trop tôt, animal non soigné, chambre inaccessible ce jour-là, voisin piqué. La garantie d’un an nous engage à revenir et à traiter de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Gestionnaires de résidences, bureaux et hôtel aux Mureaux : organiser l’accès et la remise en service',
      intro: 'Dans un bâtiment occupé, la difficulté tient moins à l’insecte qu’aux portes à ouvrir et aux personnes à prévenir. Nous établissons un devis pour le site et fixons l’ordre des lieux avec vous.',
      items: [
        { t: 'Bailleurs sociaux et privés', x: 'Un locataire signale, un voisin confirme : nous proposons une visite du logement, puis des caves si les indices y mènent. L’attestation remise après l’intervention se joint au dossier.' },
        { t: 'Syndics', x: 'Le mot affiché dans le hall gagne à être court : date, zone, conduite à tenir pour les animaux. Nous vous donnons les informations utiles pour l’écrire.' },
        { t: 'Bureaux et ateliers', x: 'Moquette, fauteuils, vestiaires : la préparation se fait la veille, le personnel revient quand les surfaces sont sèches. Le week-end convient bien.' },
        { t: 'Hôtel et restauration', x: 'La ville compte un hôtel de **41 chambres** (Insee). Une chambre touchée se libère, se traite et se rouvre sur consigne. En salle, les banquettes et la réserve sont vues hors service.' },
      ],
    },
    prevention: {
      titre: 'Un appartement des Mureaux qui reste sans puces : garder les bonnes habitudes de la préparation',
      items: [
        { t: 'Un dessous de lit vide', x: 'Vous l’avez dégagé pour nous, laissez-le ainsi. À défaut, des boîtes fermées sur roulettes se déplacent en deux gestes.' },
        { t: 'Deux paniers en alternance', x: 'L’un lavé, l’autre en service. Le chat change de drap chaque semaine sans changer d’adresse.' },
        { t: 'Une entrée facile à aspirer', x: 'Un tapis court, une étagère à chaussures, une laisse suspendue. Ce mètre carré reçoit tout ce qui vient du dehors.' },
        { t: 'Un œil sur ce qui monte', x: 'Fauteuil donné, tapis récupéré près du local à encombrants : dans une résidence, l’occasion circule vite. Inspectez avant l’ascenseur, pas après.' },
        { t: 'Un vétérinaire, même pour un chat d’intérieur', x: 'Vos semelles, un visiteur ou le balcon du voisin suffisent à rompre l’isolement. Demandez-lui quelle protection convient.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces aux Mureaux (78130) : quand le rendez-vous est proche et l’appartement loin d’être prêt',
      paras: [
        'Allez à l’essentiel. Un sac pour le couchage de l’animal, un autre pour ce qui traîne au sol, l’aspirateur dans la pièce où l’on dort et dans l’entrée. Laissez les placards hauts, la vaisselle et les rideaux. Dites-nous ce qui n’a pas pu être fait, sans gêne : nous préférons une information exacte à une chambre rangée à la hâte.',
        'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp, chaque jour de la semaine. L’exterminateur ajuste la visite à la situation réelle et vous confirme les points à terminer. En cas de réaction allergique importante, de malaise ou de fièvre chez un enfant, contactez d’abord un médecin ou le 15.',
      ],
    },
    mairieNote: 'La mairie des Mureaux peut recevoir un signalement pour un animal errant ou des rongeurs dans un espace public. Dans une résidence, commencez par le gardien, le bailleur ou le syndic, qui ont la clé des locaux communs.',
  },
}

export default fiche
