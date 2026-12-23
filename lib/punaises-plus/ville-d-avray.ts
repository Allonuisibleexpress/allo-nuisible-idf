import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92077',
  signes: {
    titre: 'Les traces de punaises de lit à Ville-d’Avray, du studio des années 1960 à la demeure familiale',
    intro: 'Deux logements extrêmes, un même insecte. Dans vingt mètres carrés, tout se passe autour du lit ; dans une grande maison, il faut savoir par quelle chambre entrer. Les six photos valent pour les deux.',
    items: [
      'À jeun, elle passe sous une carte bancaire ; repue, elle gonfle et s’allonge. Dans un studio, éclairez l’arrière du **canapé-lit**, entre le tissu et la traverse métallique.',
      'Translucides, avec un ventre rouge juste après leur repas. Elles marchent déjà bien et suivent les adultes : on les surprend sous le ruban qui borde le matelas.',
      'Un œuf ne roule pas quand on incline le support, ce qui le distingue d’une poussière. Fouillez du regard la tranche brute d’un panneau de meuble en kit.',
      'Elles marquent le trajet du retour, du dormeur vers la cachette. Suivez-les : du drap au sommier, du sommier au mur, elles **indiquent la direction** du foyer.',
      'Le bras qui dépassait, la nuque, une cheville. Au bureau ou au collège, personne d’autre n’est piqué ? C’est à la maison que la recherche commence.',
      'Une accumulation brune dans un angle, près de la tête. Dans une demeure, un tel amas peut se trouver dans une chambre que plus personne n’occupe depuis Noël.',
    ],
  },
  chiffres: {
    titre: 'Ville-d’Avray, une commune à deux vitesses : dix chiffres pour situer le risque de punaises de lit',
    intro: 'Des studios d’un côté, de vastes logements de l’autre, et très peu entre les deux : ce profil est singulier. Il explique qu’un même conseil puisse convenir à un étudiant et sonner faux chez ses voisins.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '1 732, soit 34,8 %', x: 'Plus d’un logement sur trois. L’enjeu est de limiter le traitement aux pièces concernées, donc de bien raconter les nuits.' },
      { i: 'Studios', v: '801, soit 16,1 %', x: 'Un ménage sur six vit dans une seule pièce : aucun recoin n’est à plus de quelques pas de l’oreiller.' },
      { i: 'Deux-pièces', v: '524, soit 10,5 %', x: 'La taille la plus rare. On passe directement du studio au logement familial, avec un déménagement complet à la clé.' },
      { i: 'Logements achevés de 1946 à 1970', v: '2 461, soit 49,9 %', x: 'La moitié des résidences principales. Des étages superposés à l’identique, où un tuyau relie dix cuisines.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,6 ans', x: 'Les propriétaires en sont à 18,3 ans. Les uns apportent des meubles, les autres en accumulent.' },
      { i: 'Ménages arrivés depuis deux à quatre ans', v: '1 128, soit 22,6 %', x: 'Souvenez-vous des achats de l’installation : le lit d’appoint pris à la hâte est toujours là.' },
      { i: 'Jeunes de 15 à 24 ans', v: '1 394, soit 12,6 %', x: 'Stages, compétitions, soirées chez des amis : ils dorment ailleurs plus que leurs parents.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '210 en 2023', x: 'Contre 106 en 2017. Un lit que l’on retrouve après deux mois se découvre avant de s’y glisser.' },
      { i: 'Habitants de 80 ans ou plus', v: '789, soit 7,1 %', x: 'Un regard extérieur sur la literie, une fois par mois, compense une vue qui baisse.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement quatre étoiles, 42 chambres', x: 'Un cadre soigné n’empêche pas un voyageur d’arriver avec un passager : la chambre se contrôle, elle ne se présume pas.' },
    ],
    note: 'Insee, recensement de 2023 et comparaison avec 2017, parc hôtelier en 2026. Ces lignes décrivent la façon d’habiter Ville-d’Avray ; elles n’attribuent à la commune aucun nombre d’infestations.',
  },
  logements: {
    titre: 'Adapter le traitement des punaises de lit aux logements de Ville-d’Avray, de la Ronce aux étangs',
    intro: 'Vingt mètres carrés ou deux cents, copropriété arborée ou maison de village : chaque ligne décrit une configuration présente dans la commune et ce qu’elle demande.',
    lignes: [
      { l: 'Studio d’étudiant près de l’IUT', risque: 'Canapé-lit, bureau, linge au sol', methode: '**Cryogénie** de tous les textiles en une séance', preparer: 'Trier les vêtements en deux sacs, propre et à laver' },
      { l: 'Appartement familial à la Prairie ou à la Ronce', risque: 'Chambres superposées d’un étage à l’autre, tuyaux communs', methode: 'Protocole **mixte**, logements accolés inspectés', preparer: 'Prévenir le gestionnaire avec l’étage et la colonne' },
      { l: 'Résidence dans un ancien parc', risque: 'Dressing, parquet collé, lit de grande largeur', methode: 'Vapeur aux plinthes, froid sur le couchage', preparer: 'Réserver un emplacement pour le matériel près de l’ascenseur' },
      { l: 'Chambre d’adolescent dans une grande maison', risque: 'Vêtements entassés, matelas pour les copains', methode: 'Neige carbonique, vapeur derrière les meubles', preparer: 'Laver le linge du sol sans le trier dans le couloir' },
      { l: 'Maison à planchers de bois du vieux village', risque: 'Lames disjointes, armoire ancienne', methode: '**Vapeur sèche** à passage lent', preparer: 'Rouler le tapis sur lui-même et le laisser dans la pièce' },
      { l: 'Logement de fonction ou prêté', risque: 'Mobilier de plusieurs occupants successifs', methode: 'Inspection meuble par meuble', preparer: 'Retrouver la date du dernier changement de literie' },
    ],
    fin: 'Studio ou T1 : à partir de 290 € TTC, les deux séances réunies. Les grandes surfaces se chiffrent gratuitement d’après vos photos et la liste des lits ; consultez [la page des prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Ville-d’Avray : étudiants, musiciens, dîners et grandes maisons, le guide illustré par l’exemple',
    intro: 'Un étui de violoncelle, une pile de manteaux sur un lit, un bail de neuf mois : la prévention se niche dans des détails que personne ne pense à citer.',
    blocs: [
      {
        t: 'Un studio, un bail court : l’étudiant face à son premier problème de logement',
        paras: [
          'La commune abrite un IUT, et un logement sur six n’a qu’une pièce. À dix-neuf ans, on signe un bail, on récupère un matelas, on découvre des boutons. La tentation est d’attendre les vacances. Mauvais calcul : dans une seule pièce, l’insecte est toujours près de quelqu’un, et le retour chez les parents, sac de linge à l’épaule, ouvre une deuxième adresse.',
          'La bonne nouvelle tient à la taille. Tout se contrôle en une demi-heure : le convertible, la chaise, la plinthe, les prises, l’envers du bureau. Commencez au lit et tournez dans le sens des aiguilles d’une montre, **une photo par mur**. Ces images servent trois fois, pour nous, pour le propriétaire et pour vous souvenir de l’état des lieux.',
          'Écrivez au bailleur sans attendre, même si vous craignez pour votre dépôt de garantie. La loi met à sa charge un logement exempt de nuisibles, et un message daté vous protège mieux qu’un silence. Joignez notre devis si vous en avez un. Dites aussi quand vous passez vos partiels : le traitement des punaises de lit d’un studio se cale facilement entre deux journées de révision, le soir ou le samedi.',
        ],
      },
      {
        t: 'L’étui de l’instrument : ce compagnon qui dort au pied du lit',
        paras: [
          'Avec les classes musicales du collège et le conservatoire, violons, clarinettes et guitares circulent dans la ville. L’instrument n’intéresse pas la punaise. L’étui, un peu plus : une garniture en velours, une poche à partitions, une charnière, des semaines passées contre un sommier. Lors d’un stage avec nuitées, il partage la chambre de huit élèves.',
          'À la maison, donnez-lui une place dans le salon, sur une étagère ou un support, plutôt que sous le lit. Au retour d’un séjour, ouvrez-le sur une table claire. Sortez l’instrument, soulevez la doublure là où elle bâille, passez la lampe dans la poche des cordes. **Rien ne se pulvérise à l’intérieur** : les vernis et les tampons ne le supportent pas, et l’enfant y met les mains.',
          'Si vous voyez une trace, refermez l’étui, glissez-le dans un grand sac et appelez-nous avant de tenter quoi que ce soit. Laissez l’instrument lui-même à l’abri des variations de température ; un luthier ou un facteur vous dira ce qu’il accepte. Le professeur, de son côté, préfère être prévenu simplement. Il pourra demander aux familles de regarder leurs propres étuis.',
        ],
      },
      {
        t: 'Quinze invités, quinze manteaux sur le lit conjugal',
        paras: [
          'La scène se répète à chaque anniversaire. La penderie de l’entrée est pleine, alors on ouvre la chambre et l’on entasse vestes, écharpes et sacs sur la couette. Pendant quatre heures, les tissus de toutes les maisons se mélangent, au seul endroit où il ne le faudrait pas. Le risque reste mince. Le supprimer coûte un portant pliant, que l’on installe dans le couloir ou le garage.',
          'Pour les sacs, prévoyez un banc ou un angle de carrelage. Pour les enfants qui s’endorment avant la fin du repas, un canapé recouvert d’un drap lavable vaut mieux que votre lit. Le lendemain, le drap passe à 60 °C, et l’affaire est réglée. Cette petite organisation **ne se remarque pas**, contrairement à une consigne affichée à l’entrée.',
          'À l’inverse, si votre logement est en cours de traitement, décalez la réception ou déplacez-la. Dites à vos amis que des travaux vous retardent, ou dites-leur la vérité : les réactions sont généralement plus douces que prévu. D’après l’Anses, 11 % des ménages français ont été touchés entre 2017 et 2022. Autour d’une table de dix-huit personnes, quelqu’un connaît probablement le sujet.',
        ],
      },
      {
        t: 'Entrer dans une chambre d’adolescent sans déclencher la guerre',
        paras: [
          'Il ferme sa porte, il garde ses verres, il dort sur un matelas dont le drap-housse a lâché. Dans les grandes maisons de la commune, sa chambre peut se trouver loin de la vôtre, à un autre étage. Vous n’y mettez les pieds que pour rappeler l’heure. Or c’est lui qui dort chez des amis, part en tournoi et ramène un sweat emprunté.',
          'Remplacez l’inspection par un échange. Montrez-lui une photo de l’insecte et une photo de taches : les adolescents repèrent très bien ce qu’on leur a appris à voir. Proposez un marché, dix minutes par mois, matelas levé, lampe du téléphone allumée, **et vous ne commentez pas le reste**. S’il a honte d’être piqué, expliquez que l’insecte se moque du désordre comme de l’ordre.',
          'Le désordre complique pourtant la recherche. Des vêtements au sol, au contact du sommier, offrent des plis sans fin. Demandez une seule chose : que rien ne touche le lit, ni jean, ni serviette, ni sac de sport. Le matelas des copains, glissé dessous, se range debout dans un placard une fois lavé. Pour les boutons, comparez avec notre page sur les [piqûres](/blog/piqures-de-punaises-de-lit) avant de conclure.',
        ],
      },
      {
        t: 'Dans une résidence entourée d’arbres, les étages se ressemblent',
        paras: [
          'Près de la moitié des logements ont été achevés entre 1946 et 1970. On y retrouve d’un niveau à l’autre les mêmes chambres, posées les unes sur les autres, les mêmes tuyaux au même endroit. Cette répétition aide à raisonner. Si l’appartement du deuxième est touché dans sa chambre sud, la **chambre sud du premier et celle du troisième** passent en tête de liste.',
          'Demandez au gestionnaire un plan type, qu’il possède généralement pour les travaux. Marquez les logements signalés, les colonnes, les paliers. Le gardien complète avec ce qu’il sait : un appartement sous-loué, un autre vide depuis l’été, une famille qui a jeté un canapé. En dix minutes, on obtient une image claire, que des courriers successifs n’auraient jamais donnée.',
          'Ne cherchez pas l’origine dans le parc. Les arbres et les pelouses attirent d’autres insectes, qui entrent par les fenêtres et n’ont que faire d’un sommier. Si vos voisins hésitent, notre article sur les [punaises des bois](/blog/punaises-des-bois-maison) les aidera à distinguer. Nous intervenons ensuite logement par logement, avec un devis pour chaque lot et un compte rendu que le syndic peut classer.',
        ],
      },
      {
        t: 'Bien choisir son prochain lit : un meuble facile à surveiller',
        paras: [
          'Après une infestation, ou simplement au moment de s’équiper, le choix du lit compte pour des années. Préférez un cadre ouvert, dont on voit l’envers, à un caisson habillé. Des pieds hauts et lisses rendent le passage visible. Un sommier à lattes nues se contrôle d’un regard ; un sommier tapissé oblige à deviner ce qui se passe derrière la toile.',
          'Le métal offre moins de fentes que le bois, sans être une garantie : un tube creux percé d’un trou de vis peut loger une petite colonie. Bouchez les tubes, resserrez les assemblages, évitez les autocollants et les tissus agrafés. Quant à la **tête de lit**, choisissez-la amovible. Accrochée sur deux pattes, elle se décroche en une minute, alors qu’un panneau vissé décourage tout contrôle.',
          'Dernier point, l’emplacement. Laissez une main de distance entre le lit et le mur, faites passer les câbles ailleurs que derrière l’oreiller, gardez le dessous dégagé. Une [housse intégrale](/blog/housse-anti-punaises-de-lit) posée dès la livraison protège le matelas neuf et montre la moindre tache. Ces choix n’empêchent pas un insecte d’arriver avec une valise. Ils font gagner plusieurs semaines sur sa découverte.',
        ],
      },
      {
        t: 'Rentrer de l’étranger avec un conteneur et deux ans d’affaires',
        paras: [
          'Une mission à l’étranger se termine, la famille retrouve sa maison, prêtée ou louée entre-temps. Deux histoires se croisent alors : celle des affaires qui arrivent par camion et celle des lits restés sur place. Vérifiez la seconde d’abord. Faites le tour des chambres vides avant la livraison, lampe en main, et réclamez à l’occupant précédent la date de ses derniers changements de literie.',
          'Le jour de la livraison, demandez que matelas, fauteuils et tapis soient déposés dans une seule pièce au sol lisse. Déballez-les un par un, dans l’ordre où ils entreront dans la maison. Un meuble resté plusieurs mois dans l’obscurité d’un entrepôt n’est pas forcément débarrassé de ses insectes, puisque les adultes peuvent jeûner longtemps. **Les cartons de linge** attendent leur tour, fermés, près de la machine.',
          'Les premières semaines, tout le monde dort mal : décalage horaire, nouvelle école, bruits oubliés. Un bouton passe inaperçu. Fixez un contrôle à quinze jours et un autre à un mois. En cas de trace, nous traitons la chambre touchée sans attendre que les autres cartons soient vidés ; prévenez-nous simplement de leur contenu. Notre article sur les [moyens de contamination](/blog/comment-attrape-t-on-des-punaises-de-lit) complète cette liste.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un studio de Ville-d’Avray : l’exemple d’un traitement du début à la fin',
    intro: 'Prenons un étudiant de l’IUT, locataire d’un studio meublé, un convertible, une chaise et un bureau. Il rentre chez ses parents un week-end sur deux.',
    etapes: [
      { t: 'Le soir de la découverte', x: 'Il voit un insecte courir sur l’accoudoir, le coince sous un verre et le photographie. Nous répondons par WhatsApp : c’est un adulte.' },
      { t: 'Deux messages à envoyer', x: 'Le premier au propriétaire, avec photos et devis. Le second aux parents, pour qu’ils regardent la chambre où il a dormi samedi.' },
      { t: 'Une soirée de préparation', x: 'Deux machines à 60 °C, les cours sortis du dessous du lit, l’ordinateur posé sur le plan de travail. Le studio entier est prêt.' },
      { t: 'La séance', x: 'Le convertible est ouvert, traité au froid dans ses plis, puis le technicien suit plinthes et bureau à la vapeur. L’étudiant dort sur place le soir.' },
      { t: 'La révision', x: 'Dix à quinze jours après, second passage : les larves nées des derniers œufs sont recherchées une à une. Le propriétaire reçoit l’attestation.' },
      { t: 'La fin du bail', x: 'Au départ, l’attestation est jointe à l’état des lieux. Si une trace réapparaît dans les douze mois, le logement reste couvert par la garantie.' },
    ],
  },
  choisir: {
    titre: 'À Ville-d’Avray, quelle entreprise appeler contre les punaises de lit ? Six repères pour se décider',
    intro: 'Un studio et une maison de sept pièces ne demandent pas la même organisation. La société de désinsectisation que vous retenez doit savoir expliquer cette différence.',
    criteres: [
      { t: 'Elle chiffre ce qu’elle traite', x: 'Pour un grand logement, le devis sépare les pièces à traiter et celles à contrôler. Vous devez pouvoir discuter chaque ligne.' },
      { t: 'Elle annonce le minimum avant la visite', x: 'Un studio commence à **290 € TTC** chez nous. Pour le reste, vous recevez un montant sur photos, avant tout déplacement.' },
      { t: 'Elle nomme ses outils', x: 'Cryogénie, vapeur sèche, insecticide : trois mots simples. Un exterminateur qui parle d’un « produit spécial » sans le désigner doit être relancé.' },
      { t: 'Elle présente son Certibiocide', x: 'Ce certificat encadre l’usage professionnel des biocides. Faites-vous confirmer qu’il est détenu par la personne qui se déplacera.' },
      { t: 'Elle revient sans qu’on la rappelle', x: 'La seconde visite, dix à quinze jours plus tard, est fixée d’avance et comprise. C’est le cœur d’un traitement des punaises de lit bien conduit.' },
      { t: 'Elle s’engage après son départ', x: 'Garantie d’un an, écrite, avec attestation. Vérifiez que le document porte votre adresse exacte, appartement et étage compris.' },
    ],
  },
  faq: [
    { q: 'Monter le chauffage à fond peut-il éliminer les punaises de lit d’un studio ?', a: 'Non. Un radiateur domestique n’amène pas le cœur d’un matelas ou l’intérieur d’une cloison à la chaleur nécessaire. À l’inverse, une pièce maintenue entre 21 et 27 °C permet à l’œuf de devenir adulte en un mois environ. Gardez votre température habituelle. La vapeur du technicien agit autrement : elle est appliquée au contact, fente après fente. Notre page sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) explique comment.' },
    { q: 'Un petit congélateur suffit-il pour traiter mes affaires ?', a: 'Oui, pour de petites quantités, s’il est réglé à −20 °C. Glissez les objets dans un sac fermé, sans le bourrer, et laissez-les soixante-douze heures au moins. Procédez par tours, en notant la date sur chaque sac. Le compartiment à glaçons d’un réfrigérateur d’étudiant n’atteint pas toujours cette température : contrôlez avec un thermomètre.' },
    { q: 'Mes parents risquent-ils quelque chose si je rentre à Ville-d’Avray le week-end ?', a: 'Un transport reste possible, dans un sac ou du linge. Prévenez-les, lavez vos vêtements à 60 °C avant le départ ou dès l’arrivée, et laissez le bagage loin des chambres. Dormez toujours dans la même pièce. S’ils découvrent des points noirs autour de ce lit, les deux logements devront être traités à des dates proches.' },
    { q: 'Peut-on revendre un meuble qui se trouvait dans une chambre infestée ?', a: 'Attendez la fin complète du traitement des punaises de lit et prévenez l’acheteur. Un meuble en bois démontable, traité puis contrôlé, peut continuer sa vie. Un sommier ou un fauteuil rembourré pose une question de confiance : présentez l’attestation et décrivez ce qui a été fait. Dans le doute, gardez-le quelques mois et surveillez-le avant de décider.' },
    { q: 'Les punaises de lit montent-elles au plafond ?', a: 'Elles peuvent grimper sur un mur rugueux et atteindre une corniche, un rail de rideau ou un détecteur de fumée. On les y trouve surtout quand la colonie est importante ou que le lit est encombré. Regardez l’angle au-dessus de l’oreiller. Une seule trace en hauteur ne change pas la règle : le lit reste le premier endroit à inspecter.' },
    { q: 'Qui appeler en urgence un dimanche à Ville-d’Avray ?', a: 'Appelez le 07 68 07 72 19 ou envoyez une photo par WhatsApp : nous répondons aussi le dimanche et le soir. Le tarif reste identique à celui de la semaine. Précisez le type de logement, le nombre de lits et la présence d’un enfant ou d’une personne malade. En attendant, n’utilisez aucun aérosol et restez dans votre chambre.' },
  ],
}
export default plus
