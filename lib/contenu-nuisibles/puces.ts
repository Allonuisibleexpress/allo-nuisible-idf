// Puces : contenu approfondi de la page service /services/puces (refonte du 18/12/2026).
// Protocole de l'entreprise (inspection, recherche de l'origine, insecticide professionnel avec régulateur de
// croissance, vapeur sèche sur les textiles, aspiration, second passage si besoin, garantie 1 an).
// Chiffres vérifiés le 18/12/2026 : université du Kentucky (ENTFACT-602), UC IPM (Pest Notes Fleas), NPIC,
// Wikipédia (Ctenocephalides felis, Cat flea, Flea, Pulex irritans, Ctenocephalides canis, Dipylidium caninum,
// Siphonaptera), service-public.gouv.fr (logement décent). Liste complète : lib/service-plus/puces.ts.
import type { ContenuFamille } from '@/components/ContenuNuisible'

export const CONTENU_PUCES: ContenuFamille = {
  observation: {
    titres: ['Puces {a} : avant de traiter, notre technicien mène l’enquête'],
    intros: [
      'Une puce adulte qui saute sur vos chevilles n’est que la partie visible du problème. D’après la page Wikipédia consacrée à Ctenocephalides felis, environ **95 % des puces d’un foyer infesté vivent dans l’habitat** (sols, tapis, couchage) et seulement 5 % sur l’animal. Notre technicien commence donc par **comprendre d’où viennent les puces et où elles se développent** chez vous {a}. Le **devis est gratuit**, et cette inspection décide de tout le reste.',
    ],
    points: [
      ['L’historique du logement, question par question|Le technicien vous pose des questions précises : avez-vous un **chat ou un chien**, l’ancien occupant en avait-il un, avez-vous **emménagé récemment**, rentrez-vous de **vacances**, avez-vous acheté un **tapis ou un canapé d’occasion** ? Les réponses orientent la recherche : des puces qui apparaissent dans un appartement resté vide plusieurs semaines n’ont pas la même origine que des puces ramenées par un chien qui court dans les parcs.'],
      ['Identifier l’insecte avec certitude|Une puce mesure **1 à 3 mm** (chiffre du NPIC), elle est brun foncé, **aplatie sur les côtés** et elle **saute**. Wikipédia recense près de **2 500 espèces** de puces dans le monde, mais dans un logement francilien on en rencontre surtout trois : la **puce du chat** (Ctenocephalides felis), de loin la plus fréquente, qui pique aussi le chien et l’homme ; la **puce du chien** (Ctenocephalides canis), qui se nourrit surtout du sang des canidés ; et la **puce de l’homme** (Pulex irritans), devenue rare en Europe centrale, qui peut aussi piquer chats et chiens. Pour la désinsectisation du logement, l’espèce change peu de chose ; pour trouver l’origine, elle compte beaucoup. Le technicien vérifie qu’il ne s’agit pas d’une autre petite bête : une [punaise de lit](/services/punaises-de-lit) ne saute pas, un [acarien](/services/acariens) est invisible à l’œil nu. En cas de doute, la page [identifier un nuisible](/identifier-nuisible) aide à faire le tri.'],
      ['Le couchage de l’animal et ses lieux de repos|Les œufs tombent du pelage **partout où l’animal se couche** : panier, coussin, plaid, canapé, rebord de fenêtre, siège de voiture. Le technicien repère ces endroits un par un, car c’est là que se concentrent **œufs, larves et cocons**. Un panier très infesté montre souvent une fine poussière noire et blanche : déjections de puces adultes (sang séché) et œufs.'],
      ['Les sols : fentes du parquet, plinthes, tapis|Les larves **fuient la lumière** et s’enfoncent dans les **fentes du parquet**, la base des **plinthes**, les **moquettes** épaisses et le dessous des meubles bas. Le technicien inspecte à la lampe les zones de passage, les angles de pièces et les endroits jamais aspirés (sous le lit, derrière le canapé), où les cocons restent à l’abri pendant des semaines.'],
      ['Textiles et lieux de vie des occupants|**Canapés**, fauteuils, matelas posés au sol, tapis de bain, coussins : le technicien contrôle les textiles où vous et vos animaux passez du temps. Pour vous aider à repérer les zones actives, il peut vous proposer le **test des chaussettes blanches** : quelques minutes de marche dans la pièce, et les puces viennent s’y accrocher.'],
      ['Caves, combles et parties communes|Sans animal dans le foyer, le NPIC rappelle que **rongeurs et animaux sauvages peuvent apporter des puces** dans la maison. Le technicien cherche donc des **traces de rats ou de souris**, un nid d’oiseaux sous le toit, un chat errant qui dort dans la cave ou dans un vide sanitaire. Si la source est là, traiter uniquement le logement ne suffira pas : il faut aussi agir sur l’hôte, par exemple avec une [dératisation](/services/deratisation).'],
    ],
    conclusion: [
      'À la fin de l’inspection, le technicien sait **d’où viennent les puces, quelles pièces sont touchées et quels textiles doivent être traités**. Il vous explique la méthode retenue, le délai de retour dans le logement et la préparation à faire, avant de commencer l’**intervention** chez vous {a}.',
    ],
  },
  methodes: {
    titres: ['Insecticide, vapeur sèche, second passage : notre traitement contre les puces {a}, étape par étape'],
    intros: [
      'Pour éliminer durablement des puces, il faut **toucher tous les stades** : l’œuf, la larve, le cocon et l’adulte. Wikipédia (article Flea) estime qu’une population de puces se compose d’environ **50 % d’œufs, 35 % de larves, 10 % de cocons et 5 % d’adultes**. Autrement dit, ce que vous voyez sauter ne représente qu’une petite fraction de l’infestation. Voici comment le technicien **Certibiocide** de notre entreprise de désinsectisation s’y prend chez vous {a}, en lien avec le traitement de vos animaux chez le vétérinaire.',
    ],
    items: [
      {
        nom: 'Recherche de l’origine',
        titres: ['Puces sans chat ni chien : trouver la source avant de traiter'],
        paras: [
          ['Beaucoup de nos clients n’ont **aucun animal** et découvrent pourtant des piqûres aux chevilles. Les explications les plus fréquentes sont connues : **l’ancien occupant avait un chat ou un chien** et des cocons attendaient dans le parquet ; le logement est resté **vide plusieurs semaines** ; des **rongeurs** vivent dans la cave ou les combles ; un **chat errant** dort sous la fenêtre ou dans le local à vélos ; un **tapis ou un meuble rembourré d’occasion** a été rapporté. L’université du Kentucky cite d’ailleurs le cas d’un **logement infesté qui devient vacant** : les puces restent alors dans leur cocon plus longtemps que d’habitude.'],
          ['Cette recherche n’est pas un détail : si des souris ou un nid d’oiseaux nourrissent les puces, elles reviendront après notre passage. Dans ce cas, le technicien vous propose d’agir sur la source (rongeurs, accès d’oiseaux, chat errant). Notre article [puces dans une maison sans animal](/blog/puces-maison-sans-animal) détaille les cas les plus courants.'],
        ],
        etapes: [
          ['Questions sur l’historique : **emménagement**, ancien occupant, vacances, achats d’occasion.'],
          ['Contrôle des **caves, combles, vides sanitaires** et parties communes accessibles.'],
          ['Si un hôte est trouvé (rongeurs, oiseaux), **élimination de la source** proposée en même temps que celui du logement.'],
        ],
        lien: { href: '/blog/puces-retour-de-vacances-logement-vide', label: 'Puces au retour de vacances ou dans un logement vide' },
      },
      {
        nom: 'Insecticide professionnel',
        titres: ['L’insecticide avec régulateur de croissance : il bloque les larves, là où elles vivent'],
        paras: [
          ['Le cœur du traitement est une **pulvérisation d’insecticide professionnel** au ras du sol : **fentes du parquet, plinthes, tapis, moquettes**, dessous des lits et des canapés, couchage et lieux de repos de l’animal. Le produit est appliqué **en petites quantités, selon l’étiquette**, uniquement là où vivent les larves. Il ne s’agit pas de « tout arroser » : une larve de puce vit cachée dans les poussières, à l’abri de la lumière, et c’est là qu’il faut agir.'],
          ['Selon la situation, nous utilisons un produit qui associe un **adulticide** (il tue les puces adultes) et un **régulateur de croissance** des insectes. L’université du Kentucky recommande précisément cette association pour traiter un logement : le régulateur **empêche les œufs et les larves de devenir adultes**, ce qui casse le cycle. Ces produits professionnels sont réservés aux techniciens titulaires du **Certibiocide**.'],
          ['Après le passage, vous quittez le logement le temps que le produit sèche. L’université du Kentucky indique que **personnes et animaux doivent rester à l’écart des surfaces traitées jusqu’à ce que la pulvérisation ait séché** : en pratique quelques heures, et le technicien vous donne le **délai de retour** exact selon le produit employé. Au retour, vous aérez, puis vous reprenez une vie normale, en évitant de laver les sols à grande eau pendant quelques jours.'],
        ],
        etapes: [
          ['Pièces dégagées, sols aspirés juste avant notre arrivée (sac jeté dehors, fermé).'],
          ['Pulvérisation ciblée : sols, fentes, plinthes, tapis, dessous des meubles, textiles d’ameublement.'],
          ['Animaux et aquariums protégés ou sortis le temps de l’intervention, selon les consignes du technicien.'],
        ],
      },
      {
        nom: 'Préparation et retour',
        titres: ['Préparer le logement, sortir, revenir : le déroulé d’une intervention anti-puces'],
        paras: [
          ['La préparation n’est pas une formalité : elle fait une grande partie du résultat. **La veille ou le matin même**, aspirez toutes les pièces, y compris sous les lits, derrière le canapé, le long des plinthes et dans les fentes du parquet, puis jetez le sac (ou videz le bac) **dehors, dans un sac fermé**. Le NPIC recommande d’aspirer les tapis, les zones de l’animal, les plinthes et le dessous des meubles et des coussins, puis de se débarrasser rapidement du sac à l’extérieur. Cette aspiration retire une partie des œufs et réveille les puces qui dormaient dans leur cocon : elles seront exposées au produit dès notre passage.'],
          ['Lavez ensuite à **60 °C** tout ce qui peut l’être : couchage de l’animal, plaids, housses de coussins, tapis de bain, draps si l’animal dort sur le lit. Dégagez les sols (jouets, chaussures, cartons, sacs posés par terre) pour que le technicien accède aux plinthes et aux recoins. Rangez la vaisselle et la nourriture, couvrez l’aquarium et coupez sa pompe à air, et prévoyez une solution pour vos animaux : le mieux est de **les emmener chez le vétérinaire le même jour**, pour qu’ils reviennent traités dans un logement traité.'],
          ['Pendant l’**intervention**, vous n’avez pas besoin d’être présent dans les pièces traitées. Le technicien vous indique avant de partir le **délai de retour** (le temps que le produit sèche) et les consignes d’aération. Au retour, ouvrez les fenêtres, ne lavez pas les sols à grande eau pendant quelques jours, et reprenez l’aspiration quotidienne. Enfants et animaux reviennent une fois les surfaces sèches et le délai indiqué respecté, comme le recommande l’université du Kentucky.'],
        ],
        etapes: [
          ['**Avant** : aspiration complète, lavage à 60 °C, sols dégagés, animaux chez le vétérinaire.'],
          ['**Pendant** : logement libéré, pulvérisation ciblée et vapeur sèche sur les textiles fragiles.'],
          ['**Après** : délai de retour respecté, aération, aspiration chaque jour pendant au moins deux semaines.'],
        ],
        lien: { href: '/tarifs/puces', label: 'Voir nos tarifs puces (dès 120 € TTC pour un appartement)' },
      },
      {
        nom: 'Vapeur sèche',
        titres: ['La vapeur sèche sur les textiles : une méthode écologique, sans insecticide déposé'],
        paras: [
          ['Sur certains textiles, l’insecticide n’est pas la meilleure réponse : **coussins, plaids, canapés en tissu, matelas posés au sol, couchage de l’animal** que vous ne pouvez pas passer en machine. Le technicien utilise alors un **générateur de vapeur sèche** : une vapeur à très haute température, très peu chargée en eau, projetée lentement sur le tissu. La chaleur **tue au contact les œufs, les larves et les adultes** touchés par le jet, et le textile sèche vite.'],
          ['Nous parlons ici de méthode **écologique** au sens strict : **aucun insecticide n’est déposé**, seule la chaleur agit. Elle complète l’insecticide sur les sols, elle ne le remplace pas sur toute la surface d’un logement infesté, car elle n’a **pas d’effet rémanent** : une puce qui sort de son cocon le lendemain ne sera pas touchée. C’est pourquoi le technicien la réserve aux textiles et aux zones où vous préférez éviter tout produit.'],
        ],
        lien: { href: '/blog/vapeur-seche-punaises-de-lit-paris-16', label: 'Voir notre générateur de vapeur sèche sur un chantier', photo: 'vapeur16d' },
      },
      {
        nom: 'Second passage et suivi',
        titres: ['Pourquoi le cocon résiste, et comment le second passage en vient à bout'],
        paras: [
          ['Le **cocon** est le point faible de toute lutte contre les puces. La larve tisse une coque soyeuse et collante, d’environ 5 mm selon Wikipédia, sur laquelle s’accrochent poussières et débris : elle devient presque invisible et **le produit ne la traverse pas**. UC IPM (université de Californie) précise que le régulateur de croissance **tue les larves mais pas les nymphes** dans leur cocon : des puces peuvent donc **continuer d’émerger pendant environ deux semaines** après un traitement réussi.'],
          ['Le cocon sert aussi de salle d’attente. Une puce entièrement formée peut y rester **jusqu’à 12 mois quand il fait frais** (UC IPM), et ne sort que lorsqu’un hôte est détecté : **vibrations, chaleur, hausse du gaz carbonique** (Wikipédia, article Flea). C’est exactement ce qui se passe quand vous rentrez de vacances ou quand vous emménagez dans un appartement resté vide : des dizaines de puces sortent en même temps.'],
          ['La parade est simple mais demande de la régularité : **aspirer tous les jours ou tous les deux jours**, pendant **10 jours à 2 semaines** au minimum (recommandation UC IPM). Les vibrations de l’aspirateur font sortir les puces de leur cocon, et elles passent alors sur les surfaces traitées. L’université du Kentucky prévient qu’il faut **s’attendre à voir quelques puces pendant quelques semaines** ; si des adultes sont encore vus **au-delà de 4 semaines**, un nouveau traitement du logement ou des animaux peut être nécessaire. C’est le rôle de notre **second passage**, couvert par la **garantie d’un an**.'],
        ],
        etapes: [
          ['Aspiration quotidienne, en insistant sur les fentes, les plinthes et le dessous des meubles ; sac ou bac vidé **dehors**, dans un sac fermé.'],
          ['Couchage de l’animal et plaids lavés chaque semaine à haute température (UC IPM recommande au moins une fois par semaine) ; nous conseillons **60 °C** quand le textile le supporte.'],
          ['Des puces encore vues après **4 semaines** ? Appelez-nous : le technicien repasse dans le cadre de la garantie.'],
        ],
        lien: { href: '/blog/puces-tout-savoir', label: 'Le cycle de vie des puces expliqué en détail' },
      },
    ],
  },
  signes: {
    titres: ['Puces dans la maison {a} : 6 signes qui ne trompent pas'],
    intros: [
      'Les puces adultes sont petites et rapides, mais une infestation laisse **des indices très reconnaissables**. Si vous en cochez deux ou plus, une **intervention** rapide vous fera gagner des semaines. Un bébé couvert de piqûres ou un logement envahi au retour de vacances relève de l’**urgence** : nous répondons en 5 minutes, 7j/7, et intervenons souvent le jour même.',
    ],
    points: [
      ['Des piqûres aux chevilles et aux mollets|Les puces sautent depuis le sol : les piqûres se concentrent sur **le bas des jambes**, en petits groupes irréguliers, avec un point central rouge et une **démangeaison forte**. Les piqûres de [punaises de lit](/services/punaises-de-lit), elles, touchent surtout les bras, le cou et les épaules pendant la nuit. Notre article [piqûres de punaise, de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) compare les trois.'],
      ['Un animal qui se gratte et se mordille|Un chat ou un chien qui se gratte la nuque, se mordille la base de la queue ou perd ses poils par plaques a souvent des puces. Chez certains animaux, une seule piqûre suffit à déclencher une réaction allergique (UC IPM) : la **dermatite allergique aux piqûres de puces**, à faire soigner par le vétérinaire.'],
      ['De petits grains noirs dans le pelage|Ce sont les **déjections des puces**, faites de sang digéré. Posés sur un papier blanc humide, ils laissent une **auréole rouge** : c’est le test le plus simple pour confirmer la présence de puces sur l’animal.'],
      ['Des points noirs qui sautent sur le sol|Sur un carrelage clair, un drap ou des **chaussettes blanches**, on voit parfois de minuscules points noirs qui disparaissent d’un bond. D’après Wikipédia, une puce peut sauter jusqu’à **18 cm de haut et 33 cm de long**.'],
      ['Une poussière noire et blanche dans le panier|Dans le couchage de l’animal, un mélange de grains noirs (déjections) et de grains blancs (œufs d’environ 0,5 mm) signale un **foyer de ponte**. C’est l’endroit à traiter en priorité.'],
      ['Des piqûres en série après une absence|Vous rentrez de vacances, vous emménagez, vous rouvrez une résidence secondaire, et les piqûres commencent **dès le premier jour**. Ce scénario typique signe des puces qui attendaient dans leur cocon le retour d’un hôte.'],
    ],
  },
  risques: {
    titres: ['Puces {a} : ce que vous risquez si vous laissez traîner'],
    cartes: [
      { t: 'Pour vous et vos enfants', v: ['Les piqûres provoquent des **démangeaisons parfois intenses**, des lésions de grattage et des nuits agitées, surtout chez l’enfant. Wikipédia cite aussi des maladies que la puce du chat peut transmettre, comme la **bartonellose** et le **typhus murin**, qui restent rares en France. La puce peut également transmettre à l’homme le ténia Dipylidium caninum, mais les cas humains sont rares (quelques centaines décrits) et bénins. En cas de réaction importante, consultez votre médecin.'] },
      { t: 'Pour votre chat ou votre chien', v: ['Chez l’animal, les puces entraînent **grattage, perte de poils et dermatite allergique**. Wikipédia indique que **72 puces femelles prélèveraient environ 1 ml de sang par jour** : une forte infestation peut provoquer une **anémie**, surtout chez le chiot ou le chaton. En avalant une puce lors de sa toilette, l’animal peut aussi attraper le ténia **Dipylidium caninum**, un ver de 30 à 50 cm. Chez un animal allergique, UC IPM précise qu’**une seule piqûre** peut déclencher la réaction et que la démangeaison peut durer **jusqu’à 5 jours** : quelques puces suffisent donc à le faire souffrir. Le vétérinaire traite l’animal, nous traitons la maison.'] },
      { t: 'Pour votre logement', v: ['Une femelle pond environ **25 œufs par jour** et de **1 000 à 2 000 au cours de sa vie** (Wikipédia). Les œufs tombent dans tout le logement, les larves s’enfoncent dans les fentes, et l’infestation gagne **pièce après pièce**, puis parfois la voiture. Plus on attend, plus il y a de cocons à faire éclore, et plus le **traitement** demande de temps et de suivi. UC IPM indique qu’**à température ambiante, le cycle complet peut se boucler en 18 jours environ** : dans un appartement chauffé, une nouvelle génération de puces apparaît donc moins de trois semaines après la précédente, été comme hiver.'] },
    ],
  },
  erreurs: {
    titres: ['Puces {a} : les 6 erreurs qui relancent l’infestation'],
    items: [
      ['Traiter seulement l’animal|La pipette ou le comprimé du vétérinaire tue les puces qui montent sur l’animal, mais **il ne touche pas les œufs, les larves et les cocons** cachés dans le logement, soit l’essentiel de l’infestation. Sans désinsectisation de la maison, de nouvelles puces sortent pendant des semaines, et l’animal se fait à nouveau piquer.'],
      ['Compter sur un fumigène|L’université du Kentucky le dit clairement : les **diffuseurs automatiques d’insecticide** (« fumigènes » ou « foggers ») **ne sont pas recommandés** contre les puces. Le brouillard se dépose sur le dessus des meubles et n’atteint ni les fentes du parquet ni le dessous des canapés, là où vivent les larves.'],
      ['Vider une bombe insecticide au hasard|Une bombe du commerce utilisée seule tue quelques adultes visibles, sans **régulateur de croissance** et sans viser les bonnes zones. Les cocons restent intacts, et la sensation de victoire dure quelques jours. Le NPIC rappelle aussi que la plupart des remèdes maison **ne se sont pas montrés efficaces** contre les puces dans un logement.'],
      ['Arrêter d’aspirer après le traitement|C’est l’erreur la plus fréquente. L’aspiration régulière **fait sortir les puces de leur cocon** et retire une grande partie des œufs : Wikipédia indique qu’elle enlève environ **90 % des œufs** d’une moquette, mais seulement **15 à 27 % des larves**, d’où l’intérêt de la combiner au produit.'],
      ['Laver les sols à grande eau juste après|Une serpillière bien mouillée le lendemain du passage **retire le produit** des fentes et des plinthes. Attendez le délai indiqué par le technicien avant de laver, et privilégiez l’aspirateur pendant les premières semaines.'],
      ['Oublier un animal, la voiture ou le jardin|Tous les chats et chiens du foyer doivent être traités **en même temps**, même celui qui ne se gratte pas. Pensez au siège de voiture où dort le chien, à la niche et aux zones ombragées du jardin : le NPIC note que le soleil dessèche les jeunes puces, mais pas l’ombre humide sous une terrasse.'],
    ],
  },
  garantie: {
    accroches: ['Des puces encore là après 4 semaines ? **Nous revenons**, garantie d’un an.'],
    texte: 'Notre traitement contre les puces {a} comprend l’inspection, la recherche de l’origine et l’élimination des puces dans tout le logement, avec une **garantie d’un an**. Votre part du travail compte autant que la nôtre : **aspiration quotidienne** pendant au moins deux semaines, **couchage de l’animal lavé chaque semaine**, et animaux traités chez le vétérinaire en même temps. Si, malgré tout cela, des puces adultes sont encore vues **au-delà de quatre semaines**, appelez-nous : le technicien revient vérifier les zones actives et traite à nouveau si nécessaire. Nous remettons à chaque passage une **attestation d’intervention**, utile pour votre bailleur, votre syndic ou votre assurance.',
  },
  quiPaie: {
    titres: ['Puces dans une location {a} : qui doit agir et qui paie ?'],
    intros: [
      'Tout dépend de **l’origine des puces** et du **moment où elles sont apparues**. Voici les règles générales, à adapter à votre bail et à votre situation {a}.',
    ],
    cartes: [
      { t: 'Vous êtes locataire', v: ['Selon service-public.gouv.fr, un **logement décent ne doit pas être infesté par des animaux nuisibles**. Si les piqûres commencent **dans les jours qui suivent votre emménagement**, les puces viennent souvent de l’ancien occupant et de son animal : prévenez le bailleur ou l’agence **par écrit**, avec photos et date d’entrée. Si les puces arrivent plus tard avec votre propre animal, le traitement est en général à votre charge.'], court: 'Puces **dès l’emménagement** : écrivez au bailleur, photos et date d’entrée à l’appui.' },
      { t: 'Vous êtes propriétaire bailleur', v: ['Avant de relouer un logement où vivait un animal, un **traitement préventif** évite le scénario classique du nouveau locataire piqué dès la première nuit. En cas de signalement, faites intervenir vite : nous remettons une **attestation d’intervention** qui prouve le passage d’une société de désinsectisation.'], court: 'Faites traiter avant de relouer et gardez notre **attestation d’intervention**.' },
      { t: 'Vous êtes en copropriété', v: ['Si les puces viennent de **rongeurs dans les caves** ou d’un chat errant dans les parties communes, c’est au **syndic** d’agir sur la source. Plusieurs voisins piqués en même temps doivent le signaler ensemble, pour une intervention coordonnée.'], court: 'Source dans les parties communes (rongeurs, chat errant) : le **syndic** agit.' },
      { t: 'Location meublée, hôtel, pension', v: ['Dans une **location courte durée**, un hôtel acceptant les animaux ou une pension, c’est à **l’exploitant** de faire traiter. Les puces passent d’un séjour à l’autre avec les animaux des clients : une désinsectisation entre deux réservations, avec **attestation d’intervention**, protège vos prochains voyageurs et votre réputation. Nous planifions l’intervention selon vos disponibilités.'], court: 'L’**exploitant** fait traiter entre deux séjours, avec attestation.' },
    ],
    lien: '/blog/nuisibles-location-copropriete-qui-paie',
    note: 'Informations générales, qui ne remplacent pas un conseil juridique. Source : service-public.gouv.fr, fiche « Logement à louer décent ».',
  },
}
