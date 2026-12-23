import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94048',
  signes: {
    titre: 'Marolles-en-Brie : l’inspection en six points pour débusquer les punaises de lit',
    intro: 'Un dimanche après-midi, une paire de lunettes et la curiosité d’un bricoleur : il n’en faut pas plus. Commencez par le lit le plus ancien de la maison, terminez par le siège du bureau.',
    items: [
      'Brun chaud, le corps en goutte d’eau aplatie. Dans un pavillon marollais, dévissez le **cache d’une applique** murale : la chaleur et l’ombre y font bon ménage.',
      'Elles changent de peau à chaque étape et laissent derrière elles une enveloppe vide, transparente, en forme d’insecte. Une seule de ces enveloppes justifie de chercher la suite.',
      'Comptez un millimètre de long, un reflet laqué, un ancrage tenace. Sur un **lit gigogne**, ils se cachent sous le caisson inférieur, celui que l’on ne sort qu’aux vacances.',
      'Une auréole diffuse sur le tissu, un relief minuscule sur le bois. Regardez les vis du sommier : la tache s’étale autour de la tête et souligne l’endroit.',
      'En été, on accuse le jardin. Si les marques surviennent aussi après une semaine de pluie, fenêtres fermées, la chambre redevient la principale suspecte.',
      'Un nid sans construction, plutôt une foule. Vous pouvez le trouver dans le trou d’une cheville absente. Repérez l’endroit, photographiez, puis replacez l’objet au millimètre près.',
    ],
  },
  chiffres: {
    titre: 'Marolles-en-Brie, ville de pavillons : ses chiffres et leurs conséquences face aux punaises de lit',
    intro: 'Rarement une commune a été bâtie d’un seul élan comme celle-ci. Entre 1975 et 1990, elle est passée de 252 à 1 572 logements. Ses maisons ont le même âge, et ses habitants vieillissent avec elles.',
    lignes: [
      { i: 'Logements bâtis de 1971 à 1990', v: '1 242, soit 69,1 %', x: 'Près de sept résidences principales sur dix. Quand un voisin décrit sa cachette, elle a toutes les chances d’exister chez vous.' },
      { i: 'Maisons', v: '1 636, soit 87,5 %', x: 'Chacun son toit : l’insecte dépend d’un transport humain pour passer d’une adresse à l’autre.' },
      { i: 'Cinq pièces ou plus', v: '1 214, soit 67,1 %', x: 'Deux logements sur trois. Chambre d’amis, bureau, salle de jeux : la fonction des pièces compte plus que leur nom.' },
      { i: 'Propriétaires occupants', v: '1 458, soit 80,6 %', x: 'Pas d’accord à demander, mais personne non plus pour vous rappeler de vérifier. La décision vous revient entièrement.' },
      { i: 'Habitants de 65 à 79 ans', v: '818, contre 435 en 2012', x: 'La génération des premiers acheteurs. Elle a du temps pour voyager, et des petits-enfants à faire dormir.' },
      { i: 'Présents depuis dix ans ou plus', v: '1 121 ménages, soit 61,9 %', x: 'Avec 5,5 pièces en moyenne pour ces foyers. Les objets s’y sont accumulés plus vite que les lits.' },
      { i: 'Ancienneté moyenne en HLM', v: '14,1 ans', x: 'Les 215 ménages du parc social connaissent leur gardien, leur gestionnaire et leurs voisins. Un atout au moment d’organiser un contrôle.' },
      { i: 'Logements vacants', v: '47, soit très peu pour 1 871', x: 'Une maison libre ne le reste pas. Exigez votre moment d’inspection avant de fixer la date du camion.' },
      { i: 'Studios et deux-pièces', v: '35 et 74', x: 'Une rareté locale. Leurs occupants sont pourtant ceux dont le traitement se prépare le plus vite.' },
    ],
    note: 'Valeurs du recensement de 2023, avec des repères de 1975, 1990 et 2012. Elles expliquent où chercher et comment préparer ; elles ne prédisent pas qui sera touché.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Marolles-en-Brie : une réponse pour chaque type de pièce',
    intro: 'Puisque les maisons se ressemblent, raisonnons par pièce. Le nuisible ne choisit pas une adresse, il choisit un couchage et ce qui l’entoure.',
    lignes: [
      { l: 'Chambre parentale à l’étage', risque: 'Tête de lit, chevets, appliques murales', methode: '**Cryogénie** sur la literie, vapeur derrière la tête de lit', preparer: 'Débrancher les lampes et dégager les chevets' },
      { l: 'Dortoir de vacances des petits-enfants', risque: 'Lit gigogne, matelas pliants, coffre à jouets', methode: 'Froid sur chaque couchage, contrôle des caissons', preparer: 'Ouvrir le gigogne et laisser les matelas à plat' },
      { l: 'Bureau de télétravail avec clic-clac', risque: 'Assise en tissu, mécanisme, moquette', methode: 'Neige carbonique, **vapeur sèche** en périphérie', preparer: 'Protéger l’écran et ranger les câbles' },
      { l: 'Chambre sous combles', risque: 'Lambris, trappes de rangement, lit bas', methode: 'Vapeur le long des rampants, inspection des trappes', preparer: 'Vider le mètre le plus proche du lit' },
      { l: 'Maison en meulière du bourg', risque: 'Joints de plancher, volets intérieurs, cheminée', methode: 'Traitement lent du bois, froid sur les textiles', preparer: 'Repérer les lames qui bougent avec un adhésif' },
      { l: 'Appartement en petite résidence', risque: 'Mur mitoyen, placard, literie', methode: 'Protocole **mixte** si le foyer est installé', preparer: 'Avertir le voisin et le gestionnaire' },
    ],
    fin: 'Additionnez les pièces concernées et vous aurez une idée de l’ampleur du travail. Le montant, lui, vous parviendra par écrit. Repères et explications : [nos tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit : le carnet du propriétaire marollais, du bricolage au dortoir d’été',
    intro: 'On sait réparer une gouttière, poser une étagère, relancer une chaudière. Face à cet insecte, la bonne volonté rend service à condition de connaître ses limites.',
    blocs: [
      {
        t: 'Bricoleur ? Voici ce qui est utile, et le point où s’arrêter',
        paras: [
          'Quatre-vingts pour cent des ménages possèdent leur logement, et l’on sent dans chaque garage l’amour de la perceuse. Bonne nouvelle : une partie du travail vous convient. Écarter un lit du mur, dévisser un cache de prise après avoir coupé le courant, resserrer un cadre branlant, poser une housse, tout cela aide l’inspection et ne disperse personne.',
          'La limite se situe au premier démontage lourd. Déposer une plinthe, arracher un lambris, découper une moquette **crée une fuite dans toutes les directions**. Même chose pour les outils détournés. Un décapeur thermique brûle le vernis et menace d’incendie, une flamme encore davantage. Un nettoyeur vapeur domestique mouille plus qu’il ne chauffe, et son souffle projette les insectes légers au loin.',
          'Gardez vos talents pour l’après. Une fois le second passage effectué, rebouchez les trous de chevilles, posez un joint entre la plinthe et le mur, remplacez une lame fendue. Vous fermerez des dizaines de refuges en un week-end. Ajoutez des patins lisses sous les pieds du lit, et laissez un espace libre tout autour. Profitez-en pour noter les endroits repris sur une feuille collée dans le placard : vous les reverrez en premier au prochain contrôle. Le traitement des punaises de lit est notre métier, l’entretien de leurs anciennes cachettes devient le vôtre.',
        ],
      },
      {
        t: 'Le même plan que la maison d’en face : tirer parti du lotissement',
        paras: [
          'Dans une commune où 1 242 logements ont vu le jour entre 1971 et 1990, les intérieurs ont des airs de cousins. Même volée de marches, même placard sous la pente, même coffre de volet, à une cloison abattue près. Cette ressemblance est précieuse. Le voisin qui a déjà vécu un traitement des punaises de lit peut vous dire où se trouvaient les insectes chez lui, et vous gagnerez une heure de recherche.',
          'Organisez cette entraide sans la transformer en rumeur. Une conversation devant le portail, un café, pas un message collectif avec un nom de rue. Demandez **les endroits, pas les responsabilités**. « Derrière l’applique, à gauche » est une information. « Cela vient sûrement des locataires du bout » n’en est pas une. Les punaises n’ont ni quartier attitré ni milieu social.',
          'Attention toutefois à l’excès de confiance. Deux maisons identiques n’ont pas la même histoire de meubles, et la vôtre peut réserver une surprise. Faites le tour complet malgré les indications du voisin. Si vous découvrez que deux foyers proches ont hébergé la même famille ou prêté le même lit d’appoint, dites-le-nous : nous proposerons des dates voisines, avec un devis distinct pour chaque maison.',
        ],
      },
      {
        t: 'Un été de petits-enfants : le dortoir se prépare en juin',
        paras: [
          'Les Marollais de 65 à 79 ans sont 818, presque deux fois plus qu’en 2012. En juillet, la maison se remplit. On sort le gigogne, on déplie des matelas, on emprunte un lit d’appoint. Cinq enfants dorment dans une pièce prévue pour deux. C’est l’un des grands bonheurs de l’année, et il mérite une heure de préparation avant la première nuit.',
          'Sortez les couchages un matin de beau temps. Dépliez, brossez, éclairez les coutures. Attribuez **un matelas numéroté à chaque enfant** pour tout le séjour, avec un drap de la même couleur. S’il apparaît une trace, vous saurez à quel lit elle appartient, et vous ne retournerez pas la pièce entière. Les sacs restent dans le couloir, suspendus, vidés le premier soir. Affichez la liste des numéros sur la porte, les enfants la respectent mieux que les adultes et rappellent à l’ordre celui qui change de lit.',
          'En août, le jour des départs, tout le monde court. Prenez malgré tout une photo de chaque matelas avant de le replier. Roulez ensuite les textiles vers la machine à 60 °C, et laissez les lits ouverts une nuit. Si l’un des parents vous téléphone la semaine suivante à propos de boutons, vous aurez une réponse précise à lui donner, et non une inquiétude à partager. Le plus discret des grands-pères devient ainsi l’enquêteur en chef de la famille.',
        ],
      },
      {
        t: 'Le fauteuil du télétravail et la sieste du bureau',
        paras: [
          'Une pièce de la maison est devenue bureau. On y passe sept heures assis, parfois le chat sur les genoux, et l’on finit par s’allonger vingt minutes sur le clic-clac. Pour l’insecte, un dormeur de l’après-midi en vaut un autre. Un siège rembourré dans lequel on reste immobile longtemps peut également l’attirer, surtout si le lit de la chambre voisine est déjà touché.',
          'Retournez votre fauteuil de travail. Le dessous de l’assise est couvert d’une coque percée, avec un rebord où s’accumule la poussière. Éclairez, puis passez l’aspirateur. Observez **la couture qui rejoint le dossier** et les accoudoirs. Si vous alternez entre la maison et des locaux partagés, gardez votre sac d’ordinateur accroché plutôt que posé au pied du clic-clac. Le reste est expliqué dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
          'Le matériel électronique inquiète à juste titre. On ne pulvérise rien sur un écran, un onduleur ou une imprimante, et l’on n’y dirige pas de vapeur. Signalez au technicien les appareils installés à moins d’un mètre du couchage. Il les inspecte à la lampe et adapte son geste. Débranchez-les avant son arrivée, enroulez les câbles et dégagez la multiprise, cette petite boîte tiède et percée que l’on oublie derrière le bureau. Prévoyez une sauvegarde de vos fichiers la veille, par simple prudence, comme avant tout déplacement de bureau.',
        ],
      },
      {
        t: 'Renouveler sa literie après trente ans : acheter en pensant à l’inspection',
        paras: [
          'Le lit acheté en même temps que la maison a fait son temps. Au magasin, on compare les ressorts, les mousses et les accueils, jamais la facilité d’inspection. Quelques détails font pourtant la différence. Un sommier à lattes apparentes se contrôle d’un regard. Un sommier tapissier, fermé dessous par un voile, cache tout. Un coffre soulève un beau volume de rangement, et quatre coins sombres de plus.',
          'Préférez une tête de lit **pleine, lisse, posée au sol**, à un modèle capitonné vissé au mur. Choisissez un tissu clair. Demandez une housse intégrale à la bonne épaisseur, à enfiler le jour de la livraison. Ces critères vous feront gagner du temps à chaque contrôle, pendant toute la vie du lit. Notre page sur les [housses](/blog/housse-anti-punaises-de-lit) détaille les fermetures à privilégier.',
          'Un mot sur le moment. Si vous remplacez le matelas parce qu’il y a des punaises, attendez. Le neuf serait colonisé par ce qui vit dans le cadre, la plinthe ou le chevet. Traitez d’abord, gardez l’ancien jusqu’au second passage, puis décidez. Vous découvrirez peut-être que votre matelas, passé au froid et enfermé dans une housse, peut encore servir quelques années.',
        ],
      },
      {
        t: 'Jardin, chambre ou animal : mener l’enquête des boutons',
        paras: [
          'Juin, une soirée sur la terrasse, une nuit fenêtre ouverte, un chat qui dort au pied du lit. Le lendemain, des boutons. Les suspects ne manquent pas. Le moustique pique au hasard des zones découvertes et bourdonne avant. La [puce](/puces/marolles-en-brie) vise les chevilles, en plein jour aussi. La punaise de lit travaille près du matelas et revient, nuit après nuit.',
          'Établissez **un calendrier plutôt qu’un diagnostic**. Notez l’endroit du corps, la pièce, la météo, l’heure de découverte. Dormez une nuit sous une moustiquaire ou avec un ventilateur : si les marques continuent, le moustique perd du terrain. Examinez alors le lit, puis les tapis et le panier de l’animal. L’article [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) résume ces différences.',
          'Reste l’hypothèse des acariens, qui ne piquent pas mais provoquent éternuements et démangeaisons chez les personnes sensibles. Aucune tache noire, aucune peau vide, mais un nez bouché au réveil : la piste est différente, et le traitement aussi. Notre comparaison [acariens ou punaises](/blog/acariens-ou-punaises-de-lit) vous aidera à y voir clair. Pour une réaction forte ou un enfant fiévreux, consultez un médecin avant de chercher l’insecte. Vos notes lui seront utiles, à lui aussi : une date, un lieu et une photo valent mieux qu’un souvenir.',
        ],
      },
      {
        t: 'Pour les 47 maisons libres et celles qui le deviendront',
        paras: [
          'Très peu de logements sont vides à Marolles-en-Brie. Une maison mise en vente trouve preneur, et l’acheteur a hâte d’emménager. Réservez pourtant **une visite pour les plinthes**, distincte de celle des mesures et des rideaux. Une heure, en plein jour, dans des chambres vidées de leurs meubles. Les empreintes des lits sur la moquette vous montrent où regarder.',
          'Si le vendeur laisse un dressing, une banquette ou un lit, demandez depuis quand ils sont là et qui les utilisait. Rien n’interdit de les garder après examen. En cas de trace, une intervention avant l’arrivée de vos affaires se programme facilement : la maison est vide, tout est accessible, et une demande en urgence se justifie si votre bail se termine bientôt.',
          'Vendeur, vous pouvez rendre ce contrôle agréable. Videz les tables de nuit, écartez les lits, laissez une lampe à disposition. Une maison que l’on montre sans crainte se vend mieux, et votre franchise évitera un appel désagréable au printemps. Si vous avez fait traiter une chambre par le passé, sortez l’attestation du classeur et indiquez les pièces concernées. L’acquéreur saura quoi surveiller les premiers mois. Au besoin, une [détection canine](/blog/detection-canine-punaises-de-lit), sur devis, départage une maison entière en une seule visite et met tout le monde d’accord avant la signature.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Marolles-en-Brie : le planning d’une fin d’été',
    intro: 'Situation type : des grands-parents, cinq couchages dans deux pièces, un gigogne douteux découvert au moment de replier les matelas.',
    etapes: [
      { t: 'Fin août, le tri des photos', x: 'Sur le matelas numéro trois, une ligne de points. Les grands-parents nous transmettent l’image et la liste des dormeurs.' },
      { t: 'Deux jours après, le chiffrage', x: 'Gratuit et écrit. Il concerne le dortoir et la chambre parentale, le bureau étant seulement inspecté.' },
      { t: 'La semaine de préparation', x: 'Les draps passent à 60 °C, les peluches restées sur place vont au congélateur. Les parents des enfants regardent leurs propres lits.' },
      { t: 'Début septembre, premier passage', x: 'Gigogne ouvert, caisson compris. Neige carbonique sur les cinq matelas, vapeur derrière les appliques et au bas des murs.' },
      { t: 'Mi-septembre, second passage', x: 'Les œufs ont eu le temps d’éclore. Le technicien contrôle chaque numéro, retraite ce qui doit l’être et signe l’attestation.' },
      { t: 'De l’automne à l’été suivant', x: 'Les matelas dorment sous housse. La garantie d’un an couvre le retour du dortoir, que l’on inspectera de nouveau en juin.' },
    ],
  },
  choisir: {
    titre: 'Quel professionnel des punaises de lit retenir à Marolles-en-Brie ? Le contrôle en six étapes',
    intro: 'Vous compareriez trois couvreurs avant de refaire un toit. Accordez le même soin au choix d’une société de désinsectisation, avec ces critères sous les yeux.',
    criteres: [
      { t: 'La question du nombre de lits', x: 'Elle doit venir avant celle des mètres carrés. Une maison de six pièces avec deux dormeurs n’est pas un dortoir.' },
      { t: 'Le prix de base annoncé', x: '**290 € TTC** pour un studio ou un T1, voilà notre repère. Pour un pavillon, le devis est gratuit et arrive avant le technicien.' },
      { t: 'Le respect de la maison', x: 'Demandez si l’on prévoit de démonter des boiseries. Un exterminateur prudent commence par les méthodes qui laissent les plinthes en place.' },
      { t: 'La preuve de compétence', x: 'Le **Certibiocide** en cours de validité. Il vaut mieux le demander lors de l’appel que sur le pas de la porte.' },
      { t: 'La visite de contrôle au contrat', x: 'Deux passages compris, l’un pour les insectes présents, l’autre pour ceux qui sortiront des œufs dans les 7 à 15 jours.' },
      { t: 'Les conditions de la garantie', x: 'Un an chez nous, sur les pièces traitées, avec une attestation. Lisez ce qui est attendu de vous, comme garder les housses.' },
    ],
  },
  faq: [
    { q: 'Un nettoyeur vapeur domestique suffit-il contre les punaises de lit ?', a: 'Non. Il produit une vapeur humide et peu chaude à la sortie, qui refroidit vite et mouille les tissus. Son jet peut aussi projeter les insectes. La vapeur sèche professionnelle s’emploie à très haute température, au contact et avec une vitesse lente. Gardez votre appareil pour les sols, une fois le traitement terminé.' },
    { q: 'Quel lit choisir pour repérer facilement des punaises ?', a: 'Un modèle sur pieds, avec des lattes visibles, une tête de lit lisse et un tissu clair. Laissez un espace entre le lit et le mur pour glisser une lampe. Ajoutez une housse intégrale au matelas. Évitez les coffres et les capitonnages si vous recevez du monde, car chaque pli demande un contrôle supplémentaire.' },
    { q: 'Les punaises peuvent-elles se cacher dans un ordinateur ?', a: 'Cela peut arriver lorsque l’appareil reste posé près d’un couchage infesté, car il dégage de la chaleur et possède des ouvertures. Ne pulvérisez aucun produit dessus et ne le mettez pas au congélateur. Éteignez-le, éloignez-le du lit et signalez-le au technicien, qui l’inspectera avec une lampe et vous dira comment le surveiller.' },
    { q: 'Faut-il numéroter les matelas quand on reçoit une famille à Marolles-en-Brie ?', a: 'C’est une petite habitude très efficace. Chaque enfant garde le même couchage pendant le séjour, et une trace éventuelle se rattache immédiatement à un lit. Une étiquette cousue ou un ruban de couleur suffit. En fin de vacances, photographiez chaque numéro avant de ranger. Vous saurez quel matelas examiner si une piqûre est signalée plus tard.' },
    { q: 'Peut-on boucher les fissures avant le passage du technicien ?', a: 'Mieux vaut attendre. Un mastic posé trop tôt enferme des insectes vivants ou les pousse vers une autre pièce. Signalez les fentes avec un morceau d’adhésif pour qu’elles soient traitées. Après le second passage, rebouchez-les sans hésiter : trous de chevilles, joints de plinthes, lames fendues. La surveillance de la chambre en sera simplifiée.' },
    { q: 'Mon voisin a été infesté : ma maison risque-t-elle de l’être ?', a: 'Pas directement, si vos maisons sont séparées. L’insecte ne traverse pas un jardin de lui-même. Le lien possible, ce sont les personnes et les objets : un lit prêté, un canapé donné, une nuit passée chez l’autre. Si c’est arrivé récemment, inspectez le couchage concerné. Dans le cas contraire, gardez simplement vos contrôles habituels.' },
  ],
}
export default plus
