import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77083',
  signes: {
    titre: 'Punaises de lit à Champs-sur-Marne : apprendre à les voir, de la chambre d’étudiant au pavillon',
    intro: 'Neuf mètres carrés ou cinq pièces, la méthode d’observation reste la même : on part de l’oreiller et l’on s’éloigne en spirale. Ces six images disent à quoi s’attendre sur le chemin.',
    items: [
      'Une forme de goutte aplatie, brune, de 5 à 7 mm. En résidence de la **Cité Descartes**, regardez sous le plateau du lit fixe et derrière le panneau d’affichage qui le surplombe.',
      'Elles passent par cinq tailles avant d’être adultes, la première presque invisible. Un drap blanc tendu et un éclairage de côté suffisent à les faire apparaître.',
      'Pondus un par un ou en petite rangée, ils brillent légèrement sous la lampe. Dans les immeubles des **Pyramides**, suivez l’angle du mur et de la plinthe, derrière le radiateur.',
      'Imaginez des grains de café moulu incrustés dans la toile. S’ils s’étalent quand on passe un coton humide, il faut inspecter tout le lit.',
      'Le bras qui dort hors de la couette en porte davantage que le reste. Relevez l’heure du coucher, l’endroit et le nombre : ces notes nous parlent.',
      'Une étagère, un carton, un coin de sommier où tout s’entasse. Une fois photographié, on n’y touche plus, même avec un aspirateur.',
    ],
  },
  chiffres: {
    titre: 'Champs-sur-Marne : dix données de logement à connaître quand on craint les punaises de lit',
    intro: 'Un campus, des quartiers nés avec la ville nouvelle, des pavillons d’avant-guerre près de l’eau : les moyennes cachent trois villes en une. Nous avons retenu les chiffres qui changent la manière d’intervenir.',
    lignes: [
      { i: 'Habitants de 15 à 24 ans', v: '5 057, soit 18,4 %', x: 'Ils étaient 3 809 en 2012. Études, stages et colocations : à cet âge, on change de lit plusieurs fois dans l’année.' },
      { i: 'Logements d’une seule pièce', v: '1 877, soit 16,2 %', x: 'La part était de 10,6 % en 2012. Dans ces chambres, le bureau, la penderie et le lit se touchent.' },
      { i: 'Locataires', v: '6 557 ménages, soit 56,6 %', x: 'Un traitement des punaises de lit se prépare à trois : l’occupant qui signale, le bailleur qui décide, l’entreprise qui intervient.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 804, soit 15,6 %', x: 'Leurs literies ont été montées récemment. Le premier mois est le bon moment pour inspecter les vis et les lattes.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '5 159, soit 44,5 %', x: 'L’autre visage de la ville. Ceux-là connaissent leurs voisins, ce qui facilite un contrôle d’étage.' },
      { i: 'Construction entre 1971 et 1990', v: '5 774, soit 52,4 %', x: 'Une résidence principale sur deux est née avec Marne-la-Vallée : gaines verticales, cloisons minces, longs couloirs.' },
      { i: 'Construction entre 1919 et 1945', v: '346, soit 3,1 %', x: 'Quelques centaines de logements, dont les pavillons d’entre-deux-guerres : planchers, doubles portes, greniers.' },
      { i: 'Ancienneté moyenne en logement HLM', v: '14,7 ans', x: 'On accumule en quinze ans. Trier les abords du lit avant la visite compte plus que vider le salon.' },
      { i: 'Ménages d’une personne', v: '4 555, soit 39,0 %', x: 'Ils étaient 2 919 en 2012. Quand on vit seul, personne ne compare ses bras aux vôtres le matin.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 hôtel, 110 chambres', x: 'Une chambre signalée se retire de la vente, et ses voisines se vérifient avant d’être relouées.' },
    ],
    note: 'Source unique : l’Insee, recensement de 2023, avec l’offre hôtelière arrêtée au 1er janvier 2026. Il s’agit d’un portrait de l’habitat, sans lien avec un décompte d’infestations. Les ordres de grandeur nationaux sont dans le [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'De la chambre de campus à la maison du bord de Marne : quel traitement contre les punaises de lit ?',
    intro: 'Six situations types à Champs-sur-Marne. La colonne « méthode » donne notre point de départ, que l’inspection confirme ou corrige.',
    lignes: [
      { l: 'Chambre en résidence universitaire', risque: 'Lit scellé, bureau attenant, étagère murale', methode: '**Neige carbonique**, compatible avec livres et ordinateurs', preparer: 'Avertir la résidence, mettre les vêtements en sacs' },
      { l: 'Immeuble en pyramide du Nesles', risque: 'Chambre côté gaine, placard d’entrée', methode: 'Vapeur sur les plinthes, contrôle des logements contigus', preparer: 'Se faire préciser quels voisins sont vraiment mitoyens' },
      { l: 'Appartement autour de la place Pablo-Picasso', risque: 'Deux lits d’enfants, canapé, couloir', methode: 'Protocole **mixte** si l’infestation a plusieurs mois', preparer: 'Rassembler les jouets de tissu par taille de sac' },
      { l: 'Pavillon des Bords de Marne', risque: 'Chambres à l’étage, grenier aménagé', methode: '**Vapeur sèche** dans le plancher, froid sur les matelas', preparer: 'Ouvrir l’accès au grenier, déplacer les valises stockées' },
      { l: 'Colocation à trois près de Noisy-Champs', risque: 'Trois chambres, un salon commun', methode: 'Toutes les pièces à vivre sont visitées le même jour', preparer: 'Désigner un seul contact pour la visite' },
      { l: 'Logement du Bois de Grâce occupé de longue date', risque: 'Meubles lourds, linge ancien', methode: 'Traitement progressif autour du lit, puis des murs', preparer: 'Dégager un passage de cinquante centimètres' },
    ],
    fin: 'Si votre logement tient en une pièce, le traitement des punaises de lit commence à **290 € TTC**, avec les deux passages. Pour les autres, envoyez trois photos : le lit, la pièce entière, l’indice trouvé. Les précisions tarifaires sont [ici](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Guide campésien contre les punaises de lit : campus, terrasses, pavillons et colocations',
    intro: 'Le bois de Grâce au milieu, le RER en travers, la Marne au nord : à Champs, on se repère par quartier. Le guide fait de même et s’arrête à chaque type de vie.',
    blocs: [
      {
        t: 'Rentrée à la Cité Descartes : les soixante premières minutes dans la chambre',
        paras: [
          'Vous avez un badge, une clé, une valise qui pèse son poids et quinze mails d’inscription en retard. La chambre est propre, repeinte peut-être. Avant de poser quoi que ce soit sur le lit, posez votre bagage sur le **bureau**, fermé, et accordez une heure à cette pièce où vous allez dormir une année.',
          'Commencez par la literie. Matelas soulevé des deux côtés, housse retournée, coutures parcourues avec la lampe du téléphone. Passez ensuite au cadre : s’il est fixé au mur, glissez l’appareil photo dans l’interstice et déclenchez au hasard, l’image montrera ce que l’œil ne peut atteindre. Retournez la chaise, éclairez le dessous du plateau, ouvrez le tiroir jusqu’à la butée. Terminez par l’étagère au-dessus de l’oreiller et le bas du rideau.',
          'Rien trouvé ? Notez la date et déballez. Quelque chose vous gêne ? Joignez l’accueil de la résidence tout de suite, photo à l’appui, et demandez que la chambre soit examinée, ainsi que ses deux voisines. Ne commencez pas l’année en vidant une bombe sur le sommier : vous enverriez l’insecte chez le voisin de droite, et il reviendrait par la cloison quelques semaines plus tard. Pour savoir ce que vous avez sous les yeux, comparez avec [ces photos commentées](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Colocation : une charte de quatre lignes sur le frigo',
        paras: [
          'Dans une colocation, chacun gère son linge, ses invités et ses horaires. L’insecte, lui, ne fait pas de différence entre les chambres. Le conflit naît toujours de la même phrase : « C’est toi qui les as ramenées. » Écrivez les règles **avant** d’en avoir besoin, un soir où tout va bien.',
          'Première ligne : on dit tout de suite ce que l’on trouve, sans attendre d’être sûr. Deuxième ligne : les meubles récupérés passent par l’inspection commune, au salon, lumière allumée. Troisième ligne : les amis qui dorment là laissent leur sac dans l’entrée. Quatrième ligne : en cas de punaises, toutes les portes s’ouvrent au technicien, même celle du colocataire qui n’a rien et qui dort très bien. Aimantez la feuille à hauteur d’yeux et faites-la signer au prochain arrivant, entre le code du wifi et le tour de vaisselle.',
          'Cette dernière règle décide du résultat. Une seule chambre refusée suffit à garder un foyer actif, et le second passage ne peut pas réparer ce que le premier n’a pas vu. Pour l’argent, prévenez d’abord le propriétaire, qui doit fournir un logement exempt de nuisibles. Pour le reste, choisissez un porte-parole : une seule personne échange avec nous, reçoit la liste de préparation et la fait circuler.',
        ],
      },
      {
        t: 'Aux Pyramides, qui est vraiment votre voisin ?',
        paras: [
          'Construites avec la ville nouvelle, au milieu des années 1970, les résidences qui ont donné leur nom au quartier ont une silhouette de **pyramide**. Dans un immeuble droit, l’appartement du dessus coiffe exactement le vôtre. Ici, la forme du bâtiment oblige à vérifier : le logement mitoyen peut se trouver en biais, et une gaine desservir un appartement que vous n’auriez jamais soupçonné.',
          'Demandez au syndic ou au gardien un plan d’étage, ou tracez-le vous-même en écoutant. D’où viennent les bruits d’eau, les pas, la radio du matin ? Ces repères domestiques dessinent les liaisons du bâtiment. Reportez-y les logements où quelqu’un a été piqué. En vingt minutes, vous disposez d’une carte que nous mettrions une demi-journée à reconstituer.',
          'La visite suit alors les bons murs. Nous contrôlons la chambre signalée, puis les points de passage : bas de cloison, entrée des tuyaux, placard technique. Les logements réellement contigus sont proposés à l’inspection, les autres laissés tranquilles. C’est plus juste pour les voisins, et plus rapide pour vous. L’article [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit) complète la recherche à l’intérieur des pièces.',
        ],
      },
      {
        t: 'Pavillon des Bords de Marne : le grenier, la valise, le lit des invités',
        paras: [
          'Entre les deux guerres, un vaste quartier de pavillons a été bâti au nord, sur d’anciennes terres agricoles, avec des rues bordées d’arbres taillés. Ces maisons ont des planchers qui craquent, un escalier tournant, un grenier où l’on range les valises entre deux étés. C’est par lui que nous vous conseillons de **commencer**.',
          'Une valise revenue de vacances sans avoir été vidée à fond peut attendre longtemps, là-haut, avec un passager à jeun. Descendez-les toutes un matin de beau temps. Ouvrez, éclairez, brossez les coutures au-dessus d’une bâche. Regardez aussi sous la poignée et le long de la fermeture, deux endroits que l’on néglige parce qu’on les touche sans les voir. Celles qui sont nettes retournent au grenier dans un grand sac fermé ; la douteuse reste dehors, et vous nous envoyez une image.',
          'Le lit des invités vient ensuite. Repassez le film des douze derniers mois : qui a dormi là, combien de temps, d’où venait-il ? Un sommier en bois ancien a des sangles, des ressorts, une toile de fond agrafée. On ne la déchire pas, on l’éclaire par transparence. Si les traces se confirment, la vapeur sèche traitera les lames du plancher et le froid la literie, sans avoir à descendre le moindre matelas par l’escalier tournant.',
        ],
      },
      {
        t: 'Fin d’année, fin de bail : donner, vendre, emporter',
        paras: [
          'Entre juin et septembre, le campus se vide et se remplit. Des objets de toute sorte changent de main sur un simple message : lit d’une place, chaise à roulettes, lampe, tapis. L’Anses cite les **meubles d’occasion** parmi les facteurs de risque ; une ville étudiante vit donc, chaque été, une saison sensible.',
          'Si vous partez, donnez ce qui est sain et dites-le. Une photo du dessous du meuble dans l’annonce rassure mieux qu’une promesse, et elle vous oblige à regarder vous-même avant de donner. Si votre chambre a connu des punaises, attendez la seconde visite et joignez la date de l’attestation. Ce que vous emportez se prépare aussi : vêtements lavés à 60 °C, livres feuilletés, sac de couchage retourné, le tout dans des contenants que l’on ferme.',
          'Si vous arrivez, méfiez-vous de ce qui est rembourré et gratuit. Une étagère métallique, une table en verre ou un vélo ne posent guère de question. Un futon qui a connu trois locataires en pose plusieurs. L’économie d’un matelas récupéré s’efface dès le premier traitement des punaises de lit. Et si le vendeur s’agace quand vous sortez une lampe pour regarder les coutures, remerciez-le : il vient de vous aider à décider.',
        ],
      },
      {
        t: 'Au Luzard ou place Pablo-Picasso, agir à l’échelle de l’étage',
        paras: [
          'Dans un grand immeuble, l’information se perd entre l’ascenseur et la boîte aux lettres. Une locataire du deuxième se gratte depuis Pâques, un couple du troisième a jeté son lit sans rien dire, un studio du quatrième vient d’être reloué. Trois histoires séparées, **une seule colonie** peut-être. Il suffit que quelqu’un les mette bout à bout.',
          'Le bailleur a les moyens de ce travail : il connaît les départs, les relogements, les demandes d’intervention. Écrivez-lui et proposez qu’un mot soit déposé dans chaque boîte du palier. Une question claire, trois cases à cocher, une date de retour. On répond parfois plus facilement à un papier qu’à un voisin, surtout quand la question semble gênante.',
          'Quand la visite est fixée, facilitez-la. Prévenez la gardienne, installez les chiens dans une autre pièce, proposez à la voisine âgée de l’aider à écarter son lit. Un immeuble qui s’organise donne envie d’ouvrir sa porte. Les logements atteints sont traités, les voisins contrôlés, et le retour a lieu dix à quinze jours plus tard pour tout le monde. Le parcours en immeuble social est décrit dans notre article sur le [logement HLM](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Doctorants et chercheurs invités : trois mois ici, trois mois ailleurs',
        paras: [
          'Le campus accueille des enseignants et des chercheurs dont l’adresse change au rythme des contrats. Un logement meublé trouvé à distance, un colloque en province, un retour au pays, puis un autre meublé. À force de voyager léger, on emporte toujours les mêmes affaires, et ce sont elles qu’il faut surveiller : **la valise, la sacoche, le manteau**.',
          'Instaurez un contrôle au changement de logement, à l’entrée comme à la sortie. En arrivant, photographiez le lit nu, avant d’avoir posé vos draps. En partant, recommencez. Vous disposez de deux images datées qui protègent tout le monde, le propriétaire, le locataire suivant et vous. Si la langue vous freine, une photo légendée d’un seul mot, « punaises ? », se comprend très bien.',
          'Entre les deux, tenez vos affaires à distance du couchage. La valise se range debout, fermée, dans le couloir ou sur l’armoire, jamais sous le lit où elle ferait un refuge idéal. Le linge sale a son sac. Si vous trouvez une trace la veille d’un départ, contactez le bailleur, envoyez-nous l’image en précisant qu’il y a urgence, et voyagez avec des vêtements lavés à 60 °C.',
        ],
      },
      {
        t: 'Bibliothèques, amphis, RER : ce qui mérite l’attention, et ce qui ne la mérite pas',
        paras: [
          'Quand on vient de découvrir une punaise, chaque siège paraît suspect. L’amphithéâtre, la rame de Noisy-Champs, le fauteuil de la bibliothèque : on se met à rester debout. Cette crainte épuise et détourne du seul endroit où la recherche a du sens, celui où **l’on passe la nuit**.',
          'L’insecte se nourrit sur un corps immobile, dans l’obscurité, puis se retire à proximité. Une salle éclairée où l’on change de place toutes les deux heures lui convient mal. Un sac posé au pied d’un lit infesté, en revanche, peut le conduire n’importe où. Si vous étudiez ou travaillez avec quelqu’un qui a des punaises, ne changez rien à vos relations : un manteau sur son propre dossier de chaise et une sacoche au sol dur suffisent. Surveillez donc votre sac et vos nuits hors de chez vous, plutôt que les sièges.',
          'Un test pour retrouver le sommeil : draps clairs, lavés à 60 °C, lit écarté du mur, couverture qui ne touche pas le sol. Chaque matin, une photo du drap, prise au même endroit. Si rien n’apparaît au bout de quelques semaines, le doute se dégonfle de lui-même. Si une tache survient, vous avez une date et une preuve, et la conversation avec le bailleur ou avec nous démarre sur du concret. Nos explications sur les [taches noires des draps](/blog/taches-noires-draps-punaises-de-lit) vous diront comment la lire.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Champs-sur-Marne : un traitement des punaises de lit vécu en six temps, exemple type',
    intro: 'Situation type : une colocation de trois personnes au premier étage, deux chambres piquées sur trois, des examens dans trois semaines.',
    etapes: [
      { t: 'La photo dans le groupe', x: 'L’un trouve l’insecte, les deux autres vérifient leur lit le soir même. Une seule personne nous contacte et transmet l’ensemble des images.' },
      { t: 'Un devis pour tout le logement', x: 'Trois chambres, un séjour : le prix est annoncé avant la visite et envoyé au propriétaire comme aux occupants.' },
      { t: 'L’opération sacs fermés', x: 'Un sac pour le propre, un autre pour ce qui va à 60 °C, un troisième pour ce qui attend le congélateur. Chacun prépare sa chambre et personne ne dort chez l’autre.' },
      { t: 'La matinée du technicien', x: 'Il ouvre les trois chambres, traite les deux qui sont atteintes et le canapé si besoin. Cours, claviers et câbles restent secs grâce au froid.' },
      { t: 'Le rendez-vous de confirmation', x: 'Il est fixé d’avance, dix à quinze jours après, hors des jours d’examen. Les éclosions tardives sont traitées, la troisième chambre revue.' },
      { t: 'La fin du bail, plus tard', x: 'L’attestation passe du colocataire sortant au suivant. La garantie court un an sur les pièces traitées, et sa date de départ figure sur le document.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Champs-sur-Marne : les six réponses à obtenir avant de réserver',
    intro: 'Étudiant pressé ou propriétaire méthodique, vous avez droit aux mêmes informations. Demandez-les par écrit, un simple message suffit.',
    criteres: [
      { t: 'Le total à payer', x: 'Pour un studio ou un T1, le nôtre débute à **290 € TTC**. Le chiffre est connu avant la visite, y compris un dimanche.' },
      { t: 'Le nombre de passages', x: 'Deux. Demandez que les deux dates soient inscrites ensemble, avec un écart de dix à quinze jours.' },
      { t: 'L’habilitation', x: 'Le mot à retenir est **Certibiocide**. L’exterminateur qui pulvérise doit pouvoir présenter son certificat sur place.' },
      { t: 'La compatibilité avec vos affaires', x: 'Ordinateur, instruments, bibliothèque : faites préciser ce qui sera traité au froid et ce qui restera fermé.' },
      { t: 'La coordination', x: 'En immeuble, qui parle au bailleur et aux voisins ? Une société de désinsectisation doit savoir proposer un planning groupé.' },
      { t: 'La suite', x: 'Un an de garantie, une attestation nominative, un numéro qui répond. Trois éléments à réclamer avant, pas après.' },
    ],
  },
  faq: [
    { q: 'Une chambre universitaire peut-elle être traitée pendant les révisions ?', a: 'Oui. Le froid ne laisse ni odeur ni humidité, et la pièce peut être réutilisée rapidement. Rassemblez vos cours dans une caisse fermée, gardez l’essentiel avec vous et prévenez l’accueil de la résidence. Choisissez avec nous une date qui ménage aussi le second passage, prévu dix à quinze jours plus tard.' },
    { q: 'Comment annoncer à mes colocataires que ma chambre a des punaises ?', a: 'Dites-le dès que vous le découvrez, photo en main, en proposant une solution plutôt qu’une excuse. Chacun contrôle son lit le soir, une personne contacte le propriétaire et nous. L’origine exacte est rarement connue : la chercher crée des disputes, alors qu’une inspection commune fait avancer les choses.' },
    { q: 'Une punaise peut-elle entrer dans un ordinateur portable ?', a: 'C’est possible quand l’appareil passe ses nuits sur un lit infesté, mais ce n’est pas sa cachette préférée. Posez-le plutôt sur un bureau, loin de l’oreiller, et examinez les aérations à la lampe. N’y vaporisez rien. Le jour de la visite, signalez-le au technicien, qui vous dira s’il faut s’en occuper.' },
    { q: 'Le propriétaire doit-il contrôler la chambre entre deux étudiants ?', a: 'C’est vivement conseillé : le logement remis au suivant doit être exempt de nuisibles, d’après l’article 6 de la loi du 6 juillet 1989. Une chambre vide s’inspecte en peu de temps. S’il existe un doute, une détection canine est possible sur devis. Le 0806 706 806 renseigne chacune des parties.' },
    { q: 'Y a-t-il des punaises de lit au bord de la Marne ou dans le bois de Grâce ?', a: 'Non. Vous pouvez pique-niquer sans crainte : l’espèce qui pique la nuit vit dans nos logements. En revanche, des insectes de jardin entrent parfois par une fenêtre ouverte et sèment la confusion. Leur forme et leur couleur diffèrent. Notre page sur les [punaises des bois](/blog/punaises-des-bois-maison) aide à les distinguer.' },
    { q: 'Faut-il traiter une chambre où l’on ne trouve plus rien ?', a: 'Pas systématiquement. Une inspection approfondie passe d’abord, car traiter à l’aveugle n’a pas de sens. Si vous avez vu un insecte une seule fois, gardez-le sous adhésif et surveillez un drap clair pendant plusieurs semaines. Au premier nouvel indice, contactez-nous ; en attendant, vérifiez aussi le sac et la valise utilisés récemment.' },
  ],
}
export default plus
