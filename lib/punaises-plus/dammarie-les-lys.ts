import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77152',
  signes: {
    titre: 'Dammarie-les-Lys : six images pour confirmer la présence de punaises de lit',
    intro: 'On inspecte mieux le matin, volets ouverts, que le soir dans l’énervement. Prenez les photos une à une et tenez-les à côté de ce que vous avez sous les yeux.',
    items: [
      'Une bête plate au repos, plus bombée et plus rouge quand elle vient de piquer. Entre 5 et 7 mm. Dans un appartement de la **Plaine du Lys**, éclairez les équerres métalliques du lit.',
      'Jeunes et adultes ont la même forme ; seule la taille change, de 1,5 à 4,5 mm avant la dernière mue. Elles se serrent dans le pli le plus étroit du matelas.',
      'Un éclat blanc sur du bois sombre, large d’un millimètre. Les vieux sommiers du **centre ancien** en cachent dans leurs entailles et sous leurs sangles.',
      'Elles ressemblent à des traces de stylo-bille éparpillées. Les coins du matelas, les têtes de vis et la couture du traversin sont les premiers endroits à passer en revue.',
      'Un alignement sur la jambe, un groupe sur l’épaule : le dessin intrigue, il ne suffit pas. Associez toujours la peau et le lit avant de tirer une conclusion.',
      'Une cachette ancienne se repère à son mélange : œufs, peaux, déjections, insectes de tous âges. Photographiez-la avec un objet connu à côté, puis refermez.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit : ce que révèlent dix chiffres du logement à Dammarie-les-Lys',
    intro: 'Entre Seine et forêt, la commune associe de grands immeubles sociaux et des maisons gardées très longtemps. Deux manières d’habiter, donc deux manières de découvrir l’insecte.',
    lignes: [
      { i: 'Logements HLM loués vides', v: '3 183, soit 32,6 %', x: 'Près d’un ménage sur trois. Un interlocuteur unique peut ouvrir plusieurs portes le même matin.' },
      { i: 'Appartements', v: '6 675, soit 64,7 %', x: 'Ils étaient 5 688 en 2012. L’inspection déborde du logement signalé dès que la colonie a pris de l’âge.' },
      { i: 'Maisons', v: '3 582, soit 34,7 %', x: 'Une sur trois, avec des caves, des combles et des lits de passage que l’on oublie de citer.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,2 ans', x: 'Presque deux décennies au même endroit : les meubles ont été hérités, déplacés, donnés, repris.' },
      { i: 'Construction entre 1971 et 1990', v: '3 358, soit 35,5 %', x: 'La période la plus représentée du parc. Chambres régulières, cloisons doublées, coffrages de tuyaux.' },
      { i: 'Construction entre 1946 et 1970', v: '2 583, soit 27,3 %', x: 'Des immeubles et des maisons d’après-guerre, où parquet et carrelage se succèdent dans le même couloir.' },
      { i: 'Logements de trois pièces', v: '2 854, soit 29,2 %', x: 'Leur nombre était de 2 109 en 2012. Deux chambres voisines, une seule cloison : on contrôle les deux ensemble.' },
      { i: 'Familles monoparentales', v: '1 532, soit 15,6 % des ménages', x: 'Elles étaient 1 093 en 2012. La préparation doit tenir dans une semaine déjà pleine.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 592, soit 11,0 %', x: 'Un déménagement vers plus petit, un appartement à vider : des moments où les meubles circulent.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 hôtel, 47 chambres', x: 'Une petite capacité, mais les mêmes précautions qu’ailleurs entre deux clients.' },
    ],
    note: 'Repères établis par l’Insee : recensement de 2023, et 1er janvier 2026 pour l’hôtel. Ils aident à préparer une visite, ils n’indiquent aucun niveau d’infestation. Les chiffres français sur l’insecte se trouvent dans le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Dammarie-les-Lys : six logements types, six façons de traiter',
    intro: 'Il n’existe pas de traitement des punaises de lit unique, valable pour toutes les adresses. Le tableau montre par où nous commencerions selon le lieu, et ce que vous pouvez préparer d’ici là.',
    lignes: [
      { l: 'Trois-pièces de la Plaine du Lys', risque: 'Deux chambres dos à dos, coffrage de tuyaux', methode: 'Protocole **mixte**, coffrage inspecté sur toute sa hauteur', preparer: 'Signaler au bailleur, dégager le mur commun' },
      { l: 'Maison à étage de la Justice', risque: 'Chambre d’enfant, escalier, bureau sous les toits', methode: '**Froid** sur la literie, vapeur sur chaque marche', preparer: 'Laisser les portes de l’étage fermées' },
      { l: 'Maison de bourg près de la place Paul-Bert', risque: 'Plancher à larges lames, lit ancien en bois', methode: '**Vapeur sèche** dans les entailles du lit et du sol', preparer: 'Retirer les tapis, garder le lit monté' },
      { l: 'Petite copropriété autour des Bouillants', risque: 'Cloison mitoyenne, dressing', methode: 'Vapeur et froid, contrôle du lot voisin', preparer: 'Prévenir le syndic, vider le bas du dressing' },
      { l: 'Logement de Vosves, côté gare', risque: 'Lit double, sac à dos, vêtements de marche', methode: 'Cryogénie sur le couchage et les sacs', preparer: 'Isoler le matériel de randonnée dans un bac' },
      { l: 'Appartement d’un parent à vider', risque: 'Literie ancienne, armoires, fauteuils', methode: 'Inspection avant le tri, traitement si l’insecte est présent', preparer: 'Ne rien sortir avant le contrôle' },
    ],
    fin: 'La dernière ligne surprend toujours, elle concerne pourtant chaque famille un jour ou l’autre ; le guide y revient. Pour le reste, une photo de la pièce vaut un long discours. Nos critères de prix sont [détaillés ici](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Dammarie-les-Lys : guide de terrain contre les punaises de lit, entre forêt et grands ensembles',
    intro: 'Des immeubles dessinés dans les années 1960, une forêt au bout de la rue, des maisons que l’on se transmet. Huit situations dammariennes, et ce qu’il convient d’y faire.',
    blocs: [
      {
        t: 'Vider l’appartement d’un parent sans rapporter l’insecte',
        paras: [
          'Il faut rendre les clés à la fin du mois. Les frères et sœurs se partagent la commode, la lampe, le fauteuil où papa lisait. L’émotion prend toute la place, et personne ne songe à éclairer une couture. Pourtant, une personne âgée peut avoir vécu longtemps avec des punaises sans sentir les piqûres ni voir les taches. **Le tri commence donc par une inspection.**',
          'Prévoyez une première visite sans carton. Regardez le lit, le chevet, le fauteuil le plus utilisé et le mur qui les borde. Si tout est net, le partage peut se faire sereinement. Si vous trouvez des points noirs ou des peaux, rien ne sort : ni les cadres, ni les livres, ni la boîte à couture. Envoyez-nous une photo et donnez-nous la date de remise des clés, nous organisons la visite en conséquence.',
          'Ce que vous emportez ensuite mérite un traitement au cas par cas. Le linge passe à 60 °C, les bibelots s’essuient et s’examinent, le meuble en bois se contrôle tiroir par tiroir. Le vieux sommier, lui, a rarement un avenir. Emballez-le entièrement avant de le descendre, et inscrivez dessus la raison de son départ, pour que personne ne le récupère au bas de l’immeuble. Et prévenez le bailleur : le prochain occupant a droit à un logement exempt de nuisibles, et votre attestation simplifiera l’état des lieux.',
        ],
      },
      {
        t: 'Gîte, refuge, cabane : le retour de week-end',
        paras: [
          'La forêt de Fontainebleau commence où la ville finit. Elle donne des envies de sac à dos, et l’on part marcher plus loin, dans d’autres massifs, avec une nuit en gîte ou en refuge. Les bois ne sont pas en cause : la punaise de lit n’y vit pas. C’est **le dortoir** qui compte, avec ses matelas alignés et ses couvertures partagées.',
          'Sur place, accrochez le sac en hauteur plutôt que de le caler sous la couchette. Utilisez votre propre drap de sac, clair de préférence. Au matin, avant de le rouler, étirez-le devant une fenêtre : les taches et les petites bêtes s’y voient tout de suite. Si quelque chose vous paraît anormal, dites-le au gardien, qui aimera mieux l’apprendre par vous que par le groupe suivant. Gardez vos chaussures et votre veste hors du couchage, accrochées avec le sac.',
          'De retour à Dammarie, le matériel fait halte dans l’entrée ou au garage. Drap et vêtements vont en machine à 60 °C si l’étiquette le permet ; les pièces textiles fragiles peuvent aller au congélateur, à −20 °C, 72 heures au moins. Videz les poches du sac, brossez les sangles, regardez les mousses du dos. Un quart d’heure plus tard, il peut rejoindre son placard, qui ne sera pas celui de la chambre.',
        ],
      },
      {
        t: 'Un hall, quarante boîtes aux lettres : réussir la réunion d’information',
        paras: [
          'La Plaine du Lys a été construite en moins de dix ans, avec des immeubles qui se ressemblent et des voisins qui se croisent depuis longtemps. Lorsqu’un premier appartement est touché, une réunion de vingt minutes au pied de l’escalier vaut mieux que trois semaines de rumeurs. **Quelqu’un doit simplement l’organiser** : un locataire, une amicale, le gardien, le bailleur.',
          'Préparez trois photos imprimées : l’insecte, les taches, l’endroit où les chercher. Faites-les circuler. Expliquez que la propreté n’est pas en cause, que l’insecte ne transmet pas de maladie connue d’après l’Anses, et que l’on peut signaler un doute en toute discrétion. Laissez une feuille avec des étages, sans noms, que chacun complète. Le but est de savoir où regarder, pas de désigner quelqu’un.',
          'Terminez par du concret : la date de la visite, ce qu’il faut préparer, la personne à prévenir en cas d’absence. Demandez à ceux qui ont déjà utilisé un produit de le dire, car cela change la manière d’inspecter. Et répétez une consigne, une seule, à la fin : ne rien descendre, ne rien jeter dans le local commun avant le contrôle. Si une phrase doit rester, que ce soit celle-là.',
        ],
      },
      {
        t: 'Deux dans un lit, un seul piqué : la dispute de trois heures du matin',
        paras: [
          'L’un se lève, allume, secoue les draps. L’autre proteste, il n’a rien, il se lève tôt. Au bout de dix nuits, on ne parle plus d’insectes mais de paranoïa. La peau ne répond pas de la même façon chez tout le monde : **ne pas avoir de bouton ne veut pas dire ne pas avoir été piqué**. Commencez par vous accorder là-dessus.',
          'Puis changez d’heure. À trois heures, on ne cherche pas, on s’énerve. Convenez d’un rendez-vous le samedi matin. L’un tient la lampe, l’autre soulève ; on inverse à la moitié du lit. Le pied, la tête, les côtés, les vis, la plinthe. Un résultat négatif n’est pas une défaite, c’est une information, à refaire la semaine suivante avec un drap clair en renfort.',
          'Le manque de sommeil fait prendre de mauvaises décisions : lit jeté, chambre abandonnée, produits mélangés. Fixez-vous deux règles en attendant un avis. On reste dans le même lit, on ne pulvérise rien. Et l’on envoie une image dès qu’il y a quelque chose à montrer, même floue, même prise de travers : nous demanderons mieux si c’est nécessaire. Être fixé, même si la réponse déplaît, permet déjà de mieux dormir. Pour comparer les boutons, voyez [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Changer d’appartement sans changer de quartier',
        paras: [
          'Une naissance, un départ, un genou qui ne supporte plus les étages : on demande un autre logement, et il arrive qu’il se trouve deux entrées plus loin. Les locataires HLM de Dammarie occupent le leur depuis 11,8 ans en moyenne. Le déménagement se fait alors à pied, avec des cousins, un diable et **des cartons ouverts**.',
          'La proximité trompe. On se dit qu’on fera plusieurs voyages, que l’on triera après, que le lit peut rester une nuit dans le couloir. Pour l’insecte, dix mètres ou cent kilomètres, le principe est identique : il voyage avec les affaires. Avant de transporter quoi que ce soit, inspectez le lit que vous quittez et la chambre qui vous attend. Une fois les meubles montés, il est trop tard pour voir le bas des murs.',
          'En présence de traces, prévenez le bailleur des deux côtés du changement, l’ancien logement et le nouveau. Un traitement des punaises de lit avant la bascule évite de laisser un problème derrière soi et d’en installer un devant. Regroupez les cartons venus des chambres, fermez-les, ouvrez-les en dernier. Si votre date est imposée, dites-le-nous dès l’appel : c’est typiquement le genre d’**urgence** pour lequel nous ajustons nos horaires, soirée ou week-end compris.',
        ],
      },
      {
        t: 'Huiles, poudres, pièges, vinaigre : le placard aux fausses solutions',
        paras: [
          'Quand on découvre l’insecte un vendredi soir, on lit tout, on achète tout, on essaie tout. Le lundi, la chambre sent la lavande, un voile blanc couvre le parquet et les piqûres continuent. Le problème de ces recettes n’est pas seulement leur effet limité : elles **brouillent les traces** que nous cherchons à lire.',
          'Un répulsif, par définition, repousse. L’insecte délaisse l’oreiller parfumé et s’installe dans le mur, le couloir, la chambre d’à côté. Les poudres posées au hasard se dispersent au premier courant d’air. Quant aux bombes, elles n’atteignent pas les œufs. Nous avons consacré un article à chaque famille, dont les [répulsifs](/blog/repulsif-punaises-de-lit) et la [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit), pour que vous puissiez juger.',
          'Que reste-t-il d’utile ? Des gestes modestes. La machine à 60 °C, le congélateur à −20 °C pour les petits objets, des sacs qui ferment, un lit écarté du mur, une lampe et un carnet. Ils ne remplacent pas un traitement des punaises de lit, ils le préparent. Si vous avez déjà pulvérisé quelque chose, gardez l’emballage et montrez-le-nous. Le technicien adaptera la visite, et personne ne vous fera la leçon.',
        ],
      },
      {
        t: 'La porte d’à côté reste fermée : le logement vide de l’étage',
        paras: [
          'Dammarie compte 447 logements vacants, d’après l’Insee. L’un d’eux se trouve peut-être sur votre palier. Le nom a disparu de la sonnette, le courrier déborde, et vous commencez à trouver des traces du côté de ce mur-là. Un appartement sans habitant n’attire pas l’insecte, mais il peut en avoir gardé, et ceux-ci finiront par chercher **un dormeur derrière la cloison**.',
          'Ne forcez rien, ne versez rien sous la porte. Écrivez au bailleur ou au syndic : indiquez le numéro du logement voisin, la date à laquelle vous pensez qu’il s’est vidé, la pièce de chez vous qui touche la sienne. Demandez qu’il soit ouvert lors de la visite prévue chez vous. L’inspection d’un appartement vide est rapide, et elle évite de traiter deux fois le vôtre.',
          'En attendant, observez votre propre mur. Éloignez le lit de quelques centimètres, dégagez la plinthe, notez l’emplacement des prises et des tuyaux. Ces détails nous diront par où l’insecte pourrait passer. Si le logement doit être reloué bientôt, le contrôle profite aussi à celui qui arrive : il ne découvrira pas en même temps sa nouvelle cuisine et les ennuis du locataire précédent.',
        ],
      },
      {
        t: 'La maison transmise : ce qu’un grenier raconte',
        paras: [
          'Des maisons individuelles sont apparues ici dès 1919 autour d’une usine, et d’autres entourent les anciens domaines de Soubiran et de la Croix-Saint-Jacques. On y vit longtemps, puis un enfant reprend les murs. Il hérite aussi de quatre lits, de deux armoires pleines et d’un couloir où **chaque porte cache une chambre**.',
          'Avant de repeindre, faites l’inventaire des couchages. Notez le dernier usage de chacun, même approximatif. Un lit défait depuis cinq ans et un canapé-lit prêté à l’automne ne posent pas la même question. Gardez l’ordre suivant : la chambre occupée, celle qui la touche, les lits prêtés récemment, le grenier. Vous saurez au bout d’une matinée si la maison est tranquille. Notez vos résultats sur la porte de chaque pièce, au crayon : date, lit vu, rien à signaler. Les travaux suivront cet ordre.',
          'S’il faut intervenir, les bois anciens se traitent très bien à la vapeur sèche, qui suit les fentes sans les gorger d’eau. Les matelas de laine, les courtepointes et les fauteuils préfèrent le froid. Montrez-nous ce à quoi vous tenez : on ne manipule pas le lit d’une grand-mère comme un cadre de série. Pour comprendre le travail du froid sur un sommier, regardez [cet exemple](/blog/cryogenie-punaises-de-lit-sommier).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Dammarie-les-Lys : le film d’un traitement type en immeuble',
    intro: 'Imaginons un trois-pièces de la Plaine du Lys, une mère et son fils, un voisin mitoyen qui se gratte aussi. Le bailleur a été prévenu.',
    etapes: [
      { t: 'Scène 1 : le signalement', x: 'Deux photos partent, l’une vers le bailleur, l’autre sur notre WhatsApp. Nous confirmons l’espèce et posons nos questions sur le logement et l’étage.' },
      { t: 'Scène 2 : le chiffrage', x: 'Deux devis distincts, un par appartement, avec les pièces à traiter. Personne n’attend l’addition de l’autre pour décider.' },
      { t: 'Scène 3 : les sacs', x: 'Mère et fils remplissent chacun le leur. Le linge tourne à 60 °C, les lits s’écartent du mur, le couloir reste vide pour le passage du matériel.' },
      { t: 'Scène 4 : la double visite', x: 'Un appartement, puis l’autre, dans la même matinée. Le mur mitoyen est inspecté des deux côtés, les couchages passent au froid, les fentes à la vapeur.' },
      { t: 'Scène 5 : le retour', x: 'Dix à quinze jours après, mêmes portes, mêmes gestes. Les œufs éclosent en 7 à 15 jours : c’est leur calendrier qui dicte le nôtre.' },
      { t: 'Générique', x: 'Deux attestations, une copie pour le bailleur, un an de garantie sur les pièces traitées. Le fils a gardé une photo de l’insecte, pour pouvoir le reconnaître.' },
    ],
  },
  choisir: {
    titre: 'Faire le bon choix contre les punaises de lit à Dammarie-les-Lys : six vérifications utiles',
    intro: 'Vous n’avez pas à devenir spécialiste. Il suffit de savoir ce qu’une entreprise doit pouvoir vous montrer.',
    criteres: [
      { t: 'Une identification avant un prix', x: 'Puce, larve de tapis ou punaise : la réponse conditionne tout. Notre société de désinsectisation regarde d’abord votre photo, gratuitement.' },
      { t: 'Un devis qui se lit', x: 'Nom des pièces, techniques, dates, total. Pour un T1 ou un studio, notre tarif démarre à **290 € TTC**.' },
      { t: 'Deux interventions, une seule facture', x: 'Demandez que la phrase figure noir sur blanc. Chez nous, les **deux passages sont compris**.' },
      { t: 'Un technicien identifié', x: 'L’exterminateur doit pouvoir présenter son Certibiocide. Ce document porte un nom : vérifiez que c’est bien le sien.' },
      { t: 'Une place pour la discrétion', x: 'Si vous ne souhaitez pas que le voisinage remarque notre venue, dites-le : le véhicule discret se prévoit sur simple demande.' },
      { t: 'Un engagement qui dure', x: 'La garantie d’un an et l’attestation prolongent la visite. Lisez les conditions, en particulier celles qui concernent la préparation du logement.' },
    ],
  },
  faq: [
    { q: 'Peut-on garder les meubles d’un parent dont le logement était infesté ?', a: 'Oui, pour ceux qui se contrôlent et se traitent : le bois massif, les cadres, la vaisselle. Faites inspecter sur place, avant de les transporter. Le linge passe à 60 °C, les petits textiles au congélateur. Les sommiers et fauteuils très atteints posent davantage de questions ; montrez-les-nous en photo avant de choisir entre traiter et jeter.' },
    { q: 'Les punaises de lit viennent-elles de la forêt de Fontainebleau ?', a: 'Non, cette espèce vit dans les habitations, auprès des personnes endormies. Une balade, un pique-nique ou une cueillette ne vous exposent pas. Une nuit dans un hébergement collectif, en revanche, justifie un contrôle du sac et du linge. Si un insecte de jardin est entré avec le bois de cheminée, une photo permettra de le nommer.' },
    { q: 'La terre de diatomée suffit-elle dans un appartement ?', a: 'Non, pas pour régler une infestation. Répandue au hasard, elle n’atteint ni les œufs ni les insectes logés derrière une plinthe, et elle salit les zones que nous devons inspecter. Si vous en avez déjà mis, ne l’aspirez pas en catastrophe la veille : prévenez-nous, le technicien vous dira quoi faire avant sa venue.' },
    { q: 'Comment organiser la visite de plusieurs appartements du même étage ?', a: 'Avec un planning court et une personne de contact. Chaque logement reçoit une heure, une liste de préparation et un devis à son nom. Le bailleur ou le syndic centralise les réponses. Nous passons d’une porte à l’autre, puis revenons dix à quinze jours plus tard dans le même ordre, afin de comparer ce qui a changé.' },
    { q: 'Est-ce que les punaises peuvent rester dans un logement après le départ du locataire ?', a: 'Oui. Un adulte peut jeûner plusieurs mois, caché dans une plinthe ou une prise. Le logement paraît propre, puis le nouvel arrivant est piqué. Une inspection avant la remise des clés évite cette situation. Si des traces existent, un traitement des punaises de lit dans un appartement vide se réalise dans de bonnes conditions, tous les murs étant accessibles.' },
    { q: 'Combien de temps faut-il surveiller son lit après le second passage ?', a: 'Plusieurs semaines, sans en faire une obsession. Changez les draps comme d’habitude, choisissez-les clairs, et jetez un coup d’œil aux coutures à ce moment-là. L’absence de trace nouvelle est un bon signe. Si un point noir ou une piqûre vous inquiète, envoyez-nous la photo : la garantie d’un an sert à cela.' },
  ],
}
export default plus
