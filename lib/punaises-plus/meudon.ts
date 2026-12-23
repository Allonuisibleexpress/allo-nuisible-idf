import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92048',
  signes: {
    titre: 'Meudon : les traces de punaises de lit, du radiateur de la Forêt au grenier de Bellevue',
    intro: 'Entre un appartement d’après-guerre et une villa, les volumes changent, pas les habitudes de l’insecte : rester près du lit, au sec, dans une fente. Voici où pointer votre lampe pour retrouver chacun de ces six indices.',
    items: [
      'Vue de profil, elle n’a presque pas d’épaisseur ; repue, elle gonfle et s’allonge. À **Meudon-la-Forêt**, glissez la lampe derrière le radiateur de la chambre.',
      'Blanchâtres, avec un point rouge au centre quand elles viennent de se nourrir. Un oreiller posé sur un drap foncé permet de les surprendre au petit matin.',
      'Alignés comme de minuscules bouteilles couchées. Dans une villa de **Bellevue**, vérifiez le dessous d’un parquet qui grince près du lit, à la jonction de la plinthe.',
      'Elles tachent le papier peint d’auréoles brunes. Cherchez-les autour des colliers qui tiennent les tuyaux de chauffage, puis derrière le tableau le plus proche.',
      'Au retour d’une promenade en forêt, tout le monde se gratte. La différence se fait au lit : une piqûre de sous-bois ne laisse aucune trace sur le sommier.',
      'Un amas de mues, d’œufs et d’adultes dans le pied creux d’un lit métallique. Rebouchez l’embout, ne retournez pas le cadre et montrez-nous la photo.',
    ],
  },
  chiffres: {
    titre: 'Ce que les logements de Meudon apprennent sur le risque de punaises de lit',
    intro: 'La moitié du parc date d’une même époque, les propriétaires restent longtemps et les personnes seules progressent. Neuf données de l’Insee, avec leur conséquence pratique pour qui cherche un insecte.',
    lignes: [
      { i: 'Logements achevés de 1946 à 1970', v: '10 070, soit 49,4 %', x: 'Chauffage par tuyaux apparents, cloisons fines : les traversées de mur sont les premiers points à éclairer.' },
      { i: 'Trois-pièces', v: '6 396, soit 30,7 %', x: 'Deux chambres et un séjour : la visite prend le temps de les voir toutes les trois, même si une seule est signalée.' },
      { i: 'Propriétaires', v: '10 788 ménages, soit 51,7 %', x: 'Un sur deux commande lui-même le traitement. Dans une même colonne, son voisin locataire dépend d’un bailleur.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,5 ans', x: 'Le lit conjugal, le bureau des enfants et la chambre d’amis datent parfois de l’arrivée. Tout se vérifie.' },
      { i: 'Personnes vivant seules', v: '8 566, soit 40,7 % des ménages', x: 'Elles étaient 6 887 en 2012. Déplacer un sommier sans aide n’est pas exigé : dites-le au moment du rendez-vous.' },
      { i: 'Habitants de 65 à 79 ans', v: '5 358, soit 11,6 %', x: 'Des grands-parents qui reçoivent, voyagent et gardent. Leur chambre d’amis travaille plus qu’ils ne le pensent.' },
      { i: 'Maisons', v: '3 032, soit 13,2 %', x: 'Quand la famille se rassemble, dix personnes y dorment. Le lendemain du départ est le bon jour pour inspecter.' },
      { i: 'Logements d’une pièce', v: '2 155, soit 10,3 %', x: 'Leur part est passée de 8,3 % à 10,3 % depuis 2012. Séjours courts, valise sous le lit : premier endroit à dégager.' },
      { i: 'Hôtels au 1er janvier 2026', v: '6 hôtels, 654 chambres', x: 'Un seul rapport de ménage qui mentionne une tache suffit pour mettre la chambre de côté.' },
    ],
    note: 'Valeurs du recensement 2023, sauf l’hôtellerie, arrêtée au 1er janvier 2026. L’ampleur du problème en France fait l’objet d’études distinctes, présentées dans notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Barre, villa, petit pavillon : le bon traitement des punaises de lit à Meudon',
    intro: 'La méthode se décide sur place, mais votre description permet déjà de l’anticiper. Voici les six configurations les plus parlantes de la ville, de la vallée jusqu’au plateau.',
    lignes: [
      { l: 'Appartement en étage à Meudon-la-Forêt', risque: 'Tuyaux de chauffage, plinthes, chambre superposée', methode: '**Vapeur** autour des colliers, froid sur la literie', preparer: 'Dégager le radiateur, noter l’étage et la colonne' },
      { l: 'Villa familiale à Bellevue', risque: 'Chambres d’été, combles, lits anciens', methode: 'Niveau par niveau, vapeur sur le bois et neige carbonique sur les tissus', preparer: 'Dessiner qui a dormi où aux dernières vacances' },
      { l: 'Pavillon du Val-Fleury', risque: 'Chambre d’un lycéen interne, buanderie', methode: 'Froid sur les lits, contrôle des sacs et du panier à linge', preparer: 'Vider le sac de la semaine sur le carrelage' },
      { l: 'Copropriété du centre-ville', risque: 'Mur mitoyen, parquet, placards', methode: 'Protocole **mixte** quand l’infestation a duré', preparer: 'Prévenir le syndic, garder les meubles en place' },
      { l: 'Studio meublé près d’un laboratoire', risque: 'Convertible, bagage, bureau contre le lit', methode: '**Cryogénie** des coutures et du mécanisme', preparer: 'Fermer la valise, avertir le loueur' },
      { l: 'Immeuble ancien du Bas-Meudon', risque: 'Fissures, encadrements, plancher', methode: 'Vapeur lente, barrière en fissure si nécessaire', preparer: 'Écarter les meubles des murs d’une main' },
    ],
    fin: 'Le traitement des punaises de lit coûte dès 290 € TTC pour un studio ou un T1. Une villa ou un T4 se chiffrent gratuitement, sur photos et après quelques questions ; consultez au besoin [ce qui fait le prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Meudon : guide pour ville en étages et maisons de famille',
    intro: 'Un radiateur, une allée forestière, un dortoir de lycée, une cousinade d’été : sept situations meudonnaises, avec ce que l’on peut faire soi-même et ce qu’il vaut mieux laisser au technicien.',
    blocs: [
      {
        t: 'Derrière le radiateur : tuyaux, colliers et petits vides',
        paras: [
          'Dans les logements d’après-guerre, l’eau chaude monte d’un étage à l’autre par des tubes qui traversent les dalles. Autour de chaque tube, il reste un jeu de quelques millimètres, masqué par une rosace. La punaise ne cherche pas la chaleur du radiateur pour elle-même ; elle profite d’un passage étroit, sec, situé à un mètre du lit. Commencez par là avant de retourner l’armoire. La même remarque vaut pour les tubes de la salle d’eau quand sa cloison touche la chambre.',
          'Coupez le chauffage, attendez que le métal refroidisse, passez une lampe plate derrière les éléments. Regardez les fixations, le dessous de la tablette, la peinture autour de la rosace. Un fil de poussière ne veut rien dire ; des points bruns groupés, oui. Une brosse longue enlève la poussière sans rien écraser. Ne démontez aucun raccord : une fuite serait un autre souci, et pas le nôtre. Photographiez chaque rosace avec, dans le cadre, un repère qui dise de quelle pièce il s’agit.',
          'Le technicien traite ces traversées à la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit), puis vous dit si le jeu mérite d’être rebouché après la seconde visite. Notez la colonne concernée, celle de la chambre ou celle du séjour. Si le voisin du dessus partage le même tube, cette information vaut de l’or pour le syndic : elle indique quelles pièces regarder, sans mobiliser tout l’immeuble. Un croquis fait à la main, tubes compris, vaut mieux qu’une longue description.',
        ],
      },
      {
        t: 'En lisière : quand la piqûre vient de la promenade, pas du matelas',
        paras: [
          'Vivre au bord d’une forêt, c’est rentrer de temps en temps avec des démangeaisons. Avant d’accuser la chambre, refaites le film de la journée. Les boutons sont-ils apparus le soir même, autour des chevilles ou sous l’élastique des vêtements ? Tous les promeneurs en ont-ils, y compris ceux qui dorment ailleurs ? Ces deux réponses orientent vers l’extérieur. Le chien, s’il était de la partie, se gratte peut-être aussi.',
          'La punaise de lit suit une autre logique. Elle pique un dormeur, sur les zones qui dépassent du drap, et recommence les nuits suivantes, promenade ou pas. Notre comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) montre les cas les plus trompeurs. Si quelque chose est resté accroché à la peau, il ne s’agit jamais d’une punaise de lit : voyez un pharmacien ou un médecin. Quant à la forme des boutons, elle trompe même les habitués : ne concluez pas sur ce seul critère.',
          'Pour en avoir le cœur net, faites une expérience simple. Pendant sept nuits, pas de sous-bois, un drap blanc, une vérification au réveil. Si les boutons cessent, gardez vos chaussures de marche à l’entrée et profitez des allées. S’ils continuent et que le drap se tache, il est temps d’appeler. Une hésitation levée en une semaine évite des traitements inutiles. Et la forêt, blanchie de tout soupçon, redevient un lieu de promenade.',
        ],
      },
      {
        t: 'Le lycéen interne rentre le vendredi : un sac, deux chambres',
        paras: [
          'Cinq nuits dans un box partagé, deux à la maison. L’adolescent dort plus longtemps à l’internat qu’avec vous, et son sac résume sa semaine : linge roulé en boule, oreiller fétiche, chargeurs. Il le lâche par réflexe au pied du lit. Décidez ensemble d’un autre point de chute, la buanderie ou le carrelage de la salle d’eau, et posez-y une patère à son nom. Le trajet entre la porte et la machine doit être le plus court de la maison.',
          'Le linge part au tambour sans tri sur la moquette. L’oreiller voyage dans une taie zippée, lavée chaque vendredi à **60 °C**. Une fois par mois, le sac vide passe sous la lampe, poches et sangles comprises. Ces gestes prennent moins de temps que la négociation pour les faire faire ; présentez-les donc comme une règle de maison, pas comme un soupçon envers ses camarades.',
          'S’il parle de piqûres dans son dortoir, avertissez l’établissement par écrit, sobrement. Contrôlez sa chambre meudonnaise le même week-end : sommier, chevet, chaise où s’empilent les pulls. Une infestation découverte à ce stade se limite parfois à un lit. Laissez-lui la lampe : à seize ans, on préfère chercher soi-même plutôt que de voir ses parents fouiller. Promettez de ne pas commenter le désordre, et tenez parole.',
        ],
      },
      {
        t: 'L’été, la villa affiche complet : gérer douze dormeurs et leurs bagages',
        paras: [
          'Les volets s’ouvrent, les cousins débarquent, on ressort les lits de camp et le matelas à rayures du grenier. La veille des arrivées, faites le tour des couchages oubliés, un drap blanc sur le bras. Un sommier métallique des années de pension se contrôle vite ; un matelas de laine, rarement aéré, demande plus d’attention le long des bourrelets. Ouvrez grand les volets pour cela : le soleil de l’après-midi montre plus de choses qu’un plafonnier.',
          'Pendant le séjour, chaque famille garde sa chambre du premier au dernier jour. Les enfants négocieront pour changer : proposez plutôt une tente dans le jardin, avec leurs propres duvets. Les bagages se rangent sur une table ou un banc, pas sous les lits. Affichez dans le couloir un plan des chambres avec les prénoms ; il amuse tout le monde et servira en cas de besoin. Une corbeille à linge par étage évite aussi que les draps se croisent.',
          'Le lendemain du départ, défaites les lits un par un, sans mélanger les draps. Une tache suspecte se rapporte ainsi à une chambre et à des dates. Prévenez le cousin concerné avec tact, il aura peut-être la même chose chez lui. Pour une grande maison, le devis distingue les pièces atteintes des autres : un traitement des punaises de lit ne s’étend pas par principe à tous les étages.',
        ],
      },
      {
        t: 'Tous les deux à soixante-seize ans : préparer sans porter',
        paras: [
          'Les listes de préparation sont écrites pour des trentenaires. Tirer un lit de chêne, descendre dix sacs, retourner un matelas de vingt-cinq kilos : à un certain âge, c’est le lumbago assuré. Dites-nous ce que vous pouvez faire et ce que vous ne pouvez pas. Nous réorganisons la visite en conséquence, avec le mobilier à déplacer prévu dans notre temps. Le traitement des punaises de lit ne doit pas commencer par une chute dans l’escalier.',
          'Gardez pour vous les tâches légères. Vider le tiroir du chevet dans un sac transparent, retirer les bibelots de la tablette, mettre les taies à laver. Répartissez-les sur trois matinées, pas davantage d’une heure à chaque fois. Un voisin, un petit-fils ou l’aide-ménagère peut porter le linge à la machine, sans qu’il soit utile de lui raconter toute l’affaire. Le reste peut rester en place, armoires fermées.',
          'Le jour dit, installez-vous dans la cuisine avec le téléphone et une boisson chaude. Le technicien viendra vous montrer ce qu’il a trouvé. Préparez des draps propres sur une chaise : le lit se refait dès que le travail est fini. Pour la seconde visite, dix à quinze jours après, rien de lourd : on revoit les mêmes endroits, et vous posez les questions notées entre-temps.',
        ],
      },
      {
        t: 'Même colonne, trois statuts : propriétaire, locataire du privé, locataire social',
        paras: [
          'Au quatrième, un couple propriétaire. Au cinquième, une étudiante qui loue à un particulier. Au sixième, une famille en logement social. Les trois chambres sont l’une au-dessus de l’autre, et l’insecte ignore tout des statuts. Chacun, en revanche, a un interlocuteur différent : lui-même, son bailleur privé, un organisme. Sans coordination, trois visites se succéderont à trois mois d’écart. Et la colonie, pendant ce temps, prendra l’ascenseur à sa façon.',
          'Commencez par une feuille commune. Qui a vu quoi, dans quelle pièce, depuis quand ? Quatre lignes suffisent. Une seule écriture, une seule date, pas de commentaires. Envoyez-la le même jour au syndic, aux deux bailleurs et à la personne qui prendra les rendez-vous. Chacun règle ce qui relève de lui : le propriétaire son lot, les bailleurs leurs logements, la copropriété les gaines et le palier. Notre article [qui paie en copropriété ou en location](/blog/nuisibles-location-copropriete-qui-paie) détaille ces partages.',
          'Nous pouvons établir un devis par appartement et viser une semaine unique. Si l’un des trois refuse d’agir, traitez quand même le vôtre, en renforçant les passages de tuyaux, et gardez la preuve de vos relances. Une colonne à moitié traitée reste préférable à une colonne abandonnée, à condition de surveiller de près pendant l’année de garantie.',
        ],
      },
      {
        t: 'Donner, vendre ou garder : que devient un lit qui a été traité ?',
        paras: [
          'Votre lit a reçu deux passages, les nuits sont calmes, et l’envie de tourner la page vous pousse à le vendre. Attendez. Un meuble traité récemment doit rester sous vos yeux plusieurs semaines, car vous seul savez où regarder. Le confier trop tôt à un inconnu ferait peser un doute sur lui, et sur vous une responsabilité désagréable. Un lit qui reste en place sert en outre de témoin : si rien n’y revient, tout va bien.',
          'Passé ce délai, jouez franc jeu. Dites que le meuble a été concerné, montrez l’attestation, laissez l’acheteur l’examiner démonté. Certains renonceront, d’autres apprécieront l’honnêteté. Un cadre en bois ou en métal se prête bien à cet exercice ; un matelas, non : mieux vaut le conserver, protégé par une [housse intégrale](/blog/housse-anti-punaises-de-lit), ou s’en séparer proprement en le rendant inutilisable.',
          'Garder son lit est d’ailleurs la solution la plus simple. Le remplacer avant le traitement n’apporte rien : le meuble neuf serait colonisé à son tour par ce qui reste dans la plinthe. Si vous tenez à changer, faites-le après la seconde visite, en choisissant des pieds hauts, un cadre sans coffre et des lattes que l’on retire à la main.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un appartement de Meudon-la-Forêt traité contre les punaises de lit : les étapes types',
    intro: 'Pour l’exemple, imaginons un couple de retraités dans un quatre-pièces, une chambre d’amis utilisée à Noël, des traces trouvées fin janvier près du tuyau de chauffage.',
    etapes: [
      { t: 'Le coup de fil', x: 'Ils appellent le 07 68 07 72 19 plutôt que d’envoyer une photo. Nous leur indiquons comment en faire prendre une par un proche.' },
      { t: 'L’accord', x: 'Prix annoncé, devis écrit et gratuit, deux visites comprises. Le couple prévient aussi le syndic, car le tube traverse la dalle.' },
      { t: 'Trois matinées légères', x: 'Taies et draps à 60 °C, chevets vidés, bibelots emballés. Une heure à la fois, pas plus. Les gros meubles attendent le technicien.' },
      { t: 'La visite', x: 'La chambre d’amis d’abord, puis celle du couple, le séjour enfin. Froid sur les matelas, vapeur autour des tuyaux.' },
      { t: 'La contre-inspection', x: 'Nous revenons entre le dixième et le quinzième jour, pendant la période où les derniers œufs ont éclos.' },
      { t: 'Le printemps', x: 'Les petits-enfants peuvent revenir dormir. L’attestation est rangée, et la garantie court jusqu’au mois de janvier suivant.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Meudon : les six questions qui départagent',
    intro: 'Posez-les dans l’ordre, sans gêne. Une société de désinsectisation qui connaît les immeubles et les maisons y répond en quelques phrases, sans vous presser de signer.',
    criteres: [
      { t: '« Qui déplacera le lit ? »', x: 'La réponse doit tenir compte de votre âge, de votre dos et du poids du meuble. Faites-la inscrire sur le bon de commande.' },
      { t: '« Que ferez-vous autour des tuyaux ? »', x: 'Une traversée de dalle se traite, puis se rebouche après le second passage. Un professionnel vous explique cet ordre.' },
      { t: '« Combien, exactement ? »', x: 'Le traitement des punaises de lit commence à **290 € TTC** chez nous, pour un T1. Au-dessus, un devis fixe le total avant notre venue.' },
      { t: '« Quand revenez-vous ? »', x: 'Dix à quinze jours plus tard, sans supplément. Une hésitation sur ce point doit vous mettre en garde. Demandez que la date figure à côté du prix.' },
      { t: '« Avez-vous le Certibiocide ? »', x: 'Obligatoire pour employer un insecticide professionnel. L’exterminateur le présente à la porte, même si le froid suffit chez vous.' },
      { t: '« Que me restera-t-il ? »', x: 'Un compte rendu, une attestation et une garantie d’un an. Trois documents qui serviront au syndic comme à vos enfants.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit passent-elles par les tuyaux de chauffage ?', a: 'Elles peuvent suivre le vide autour d’un tube qui traverse une dalle, surtout si une chambre infestée se trouve juste au-dessus ou au-dessous. Éclairez les rosaces et les colliers près du lit. La vapeur traite ces passages ; le rebouchage vient après la seconde visite, pour ne pas enfermer d’insectes vivants.' },
    { q: 'Mon fils est interne : comment éviter qu’il rapporte des punaises de lit ?', a: 'Donnez à son sac une place fixe hors de sa chambre et videz-le directement dans la machine, à 60 °C. Vérifiez coutures et poches une fois par mois. S’il signale des piqûres au dortoir, prévenez l’établissement et inspectez son lit le week-end même. Ses manuels ne présentent qu’un risque limité.' },
    { q: 'Puis-je vendre un lit qui a eu des punaises ?', a: 'Attendez plusieurs semaines sans trace après le second passage, puis informez l’acheteur et montrez-lui l’attestation. Un cadre rigide se contrôle facilement une fois démonté. Un matelas, lui, se garde sous housse ou se jette, lacéré et signalé comme infesté. Taire l’épisode exposerait votre acheteur et votre réputation de vendeur.' },
    { q: 'Je ne peux pas porter mes meubles : le traitement reste-t-il possible ?', a: 'Oui. Signalez-le au moment du devis : nous prévoyons le temps de déplacer le lit et le chevet, et nous limitons la préparation au linge et aux petits objets. Un proche peut vous aider pour les sacs. Prévoyez des draps propres afin de retrouver votre chambre prête le soir de la visite.' },
    { q: 'Comment distinguer une piqûre de forêt d’une piqûre de punaise de lit ?', a: 'Regardez le moment et le lieu. Une piqûre de promenade apparaît après une sortie et ne se renouvelle pas si vous restez chez vous. Celles des punaises reviennent au réveil, nuit après nuit, et le sommier porte des points noirs. Un parasite accroché à la peau relève du médecin ou du pharmacien.' },
    { q: 'Que faire en urgence quand la famille arrive dans une chambre infestée ?', a: 'Ne faites dormir personne dans cette pièce et n’en sortez ni matelas ni couverture. Logez vos proches ailleurs quelques nuits, puis appelez-nous : nous intervenons aussi le week-end, au tarif habituel. Si quelqu’un y a déjà dormi, son sac et son linge passent à la machine à 60 °C avant de repartir.' },
  ],
}
export default plus
