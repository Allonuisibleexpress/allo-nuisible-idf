import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77350',
  signes: {
    titre: 'Punaises de lit à Ozoir-la-Ferrière : les six repères visuels d’un pavillon à inspecter',
    intro: 'Une maison se fouille avec méthode, sinon on tourne en rond. Commencez par le lit où quelqu’un se gratte, finissez par celui des invités. À chaque arrêt, cherchez l’un de ces six repères.',
    items: [
      'Silhouette ovale, six pattes, pas d’ailes : l’adulte se glisse entre la latte et son embout en plastique. Dans un pavillon de **Belle-Croix**, commencez par la chambre la plus occupée.',
      'La larve grandit en cinq étapes, de 1,5 à 4,5 mm. Un lit gigogne lui offre deux sommiers pour le prix d’un : ouvrez les deux tiroirs.',
      'Les œufs, blancs et longs d’un millimètre, tiennent à la verticale comme à l’envers. Au **Vieux Village**, éclairez le dessous des rampants et des tablettes de bois.',
      'Ces virgules foncées ressemblent à des taches de café séchées. On les voit d’abord sur l’angle du drap-housse, puis sur la moquette au pied du lit.',
      'Une rangée de boutons sur le mollet d’un enfant ne suffit pas à conclure, surtout après un après-midi en lisière. Allez voir le lit avant d’accuser la forêt.',
      'Quand les indices s’empilent derrière un coffre de rangement, l’insecte vit là depuis un moment. Remettez le coffre comme il était et prévenez-nous.',
    ],
  },
  chiffres: {
    titre: 'Dix chiffres sur l’habitat d’Ozoir-la-Ferrière, relus pour qui craint les punaises de lit',
    intro: 'Ozoir reste une ville de maisons, mais elle change : les appartements gagnent du terrain, les petits logements aussi. L’Insee mesure cette évolution, et elle modifie la façon de chercher un insecte dans la commune.',
    lignes: [
      { i: 'Maisons', v: '5 573, soit 59,2 %', x: 'Six logements sur dix ou presque : plusieurs niveaux, plusieurs chambres, un seul foyer qui décide.' },
      { i: 'Appartements', v: '3 764, soit 40,0 %', x: 'Il y en avait 2 346 en 2012. Le réflexe du voisin de palier devient utile ici aussi.' },
      { i: 'Cinq pièces ou plus', v: '3 716, soit 43,1 %', x: 'Le format dominant de la ville. Le devis dépend du nombre de pièces réellement atteintes, pas de la surface du terrain.' },
      { i: 'Taille du logement chez les ménages installés depuis dix ans ou plus', v: '4,8 pièces en moyenne', x: 'Contre 3,1 pièces chez ceux qui viennent d’arriver. Dans cet écart se cache la pièce que l’on n’ouvre plus.' },
      { i: 'Propriétaires', v: '5 685, soit 66,0 %', x: 'Ils n’ont pas de bailleur à prévenir : un appel, un devis, une date, et la décision leur appartient.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,9 ans', x: 'Le mobilier a suivi les enfants, du lit à barreaux au canapé-lit. Chaque couchage gardé compte dans l’inspection.' },
      { i: 'Studios', v: '525, contre 314 en 2012', x: 'Une catégorie encore modeste, en forte hausse : ces logements se traitent d’un bloc.' },
      { i: 'Bâti entre 1971 et 1990', v: '3 834, soit 46,2 %', x: 'Près d’une résidence principale sur deux. Placards sous pente, moquettes d’époque et coffrages en bois sont à éclairer.' },
      { i: 'Habitants de 40 à 54 ans', v: '4 579, soit 21,6 %', x: 'La tranche d’âge la plus représentée, celle des maisons pleines, des sorties scolaires et des week-ends chargés.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 31 chambres', x: 'Peu de lits de passage dans la commune : l’insecte revient plutôt de voyage dans vos propres bagages.' },
    ],
    note: 'Références : Insee, recensement de 2023 et capacité hôtelière au 1er janvier 2026. Un pavillon n’est ni plus propre ni plus exposé qu’un appartement ; il se contrôle autrement, voilà tout. La part des ménages touchés en France est donnée dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quel traitement des punaises de lit pour votre maison ou votre appartement à Ozoir-la-Ferrière ?',
    intro: 'La même colonie ne se loge pas pareil sous une pente de toit et dans une cloison de résidence. Voici six situations types, du vieux centre aux abords de la gare.',
    lignes: [
      { l: 'Pavillon à étage de l’Archevêché', risque: 'Chambre parentale, moquette, coffrages sous la pente', methode: 'Froid sur la literie, **vapeur** le long des plinthes de l’étage', preparer: 'Décharger le dessus des coffrages, ouvrir les trappes' },
      { l: 'Maison ancienne du Vieux Village', risque: 'Marches, planchers, meubles de famille', methode: '**Vapeur sèche** dans le bois, froid sur les sièges', preparer: 'Retirer les tapis d’escalier, garder les meubles en place' },
      { l: 'Appartement de la Résidence Vincennes', risque: 'Lit contre le mur commun, gaine, entrée', methode: 'Contrôle des logements contigus, protocole **mixte** si besoin', preparer: 'Informer le syndic, noter les numéros d’étage' },
      { l: 'Studio près du RER E', risque: 'Couchage unique, fauteuil, dessous de bureau', methode: '**Cryogénie** du couchage et des assises', preparer: 'Rassembler les sacs dans la salle d’eau' },
      { l: 'Maison familiale de la Brèche-aux-Loups', risque: 'Lits gigognes, coussins de jeux, chambre partagée', methode: 'Traitement des chambres atteintes, contrôle du reste', preparer: 'Trier les coussins : ceux qui se lavent, ceux qui attendent' },
      { l: 'Combles transformés en chambre', risque: 'Laine et tissu des rangements, lit bas, lucarne', methode: 'Vapeur dans les jonctions, froid sur le matelas', preparer: 'Libérer l’accès à l’escalier et au bas des murs' },
    ],
    fin: 'Votre maison mélange deux ou trois de ces lignes ? C’est courant dans une ville où l’on agrandit au fil des naissances. Un plan griffonné suffit pour en parler, et la page [prix du traitement par surface](/tarifs/punaises-de-lit) donne les grandes règles.',
  },
  guide: {
    titre: 'Punaises de lit à Ozoir-la-Ferrière : le guide des maisons pleines, des sacs et des brocantes',
    intro: 'Dans une ville de pavillons, on se sent chez soi derrière sa haie. L’insecte, lui, passe par la porte, au creux d’un objet. Sept chapitres pour comprendre par où, et que faire.',
    blocs: [
      {
        t: 'Lire sa maison comme un plan de métro',
        paras: [
          'Prenez une feuille et dessinez l’étage. Un rond pour chaque couchage, un trait entre les pièces qui communiquent, une croix là où quelqu’un a été piqué. En trois minutes, vous obtenez une carte bien plus parlante qu’un long récit. Elle montre la **ligne principale** : chambre, palier, chambre voisine. L’insecte marche, il ne vole pas ; il emprunte ce trajet au ras des plinthes.',
          'Ajoutez ensuite les correspondances. Qui s’endort devant la télévision au rez-de-chaussée ? Quel enfant finit ses nuits dans le lit de ses parents ? Où le chat fait-il la sieste, et sur quel plaid ? Une station oubliée suffit à prolonger l’affaire. Dans un logement de cinq pièces, format le plus répandu à Ozoir, on compte vite sept ou huit couchages réels, là où la famille en annonce quatre.',
          'Envoyez-nous la feuille en photo avec celle de l’insecte. Le technicien arrive en connaissant déjà le terrain : il débute par les croix, vérifie les ronds voisins, et laisse les pièces indemnes tranquilles. C’est ce qui permet de limiter le chantier. Un traitement des punaises de lit bien ciblé, dans une grande maison, vaut mieux qu’une pulvérisation générale décidée dans l’émotion. Conservez le dessin ensuite : lors de la seconde visite, on y reporte ce qui a changé, et l’on voit d’un coup d’œil la carte s’éteindre.',
        ],
      },
      {
        t: 'Brocante des particuliers : quand c’est vous qui vendez',
        paras: [
          'La brocante des particuliers réunit à Ozoir, d’après Wikipédia, des exposants par centaines. On parle toujours des précautions de l’acheteur ; celles du vendeur comptent pareillement. La veille, on descend du grenier un lit de bébé, des rideaux, une valise, un pouf. Ces objets ont dormi dans une chambre pendant des années. Savez-vous vraiment dans quel état ils sont ?',
          'Installez-vous dehors ou au garage, à la lumière, avec un **pinceau clair et un sac-poubelle**. Brossez les coutures, ouvrez les fermetures, regardez sous les patins. Le moindre point brun suspect retire l’objet de la vente et vous rend service, car il vous alerte sur la chambre d’où il vient. Un vendeur qui découvre un problème chez lui la veille d’une brocante a gagné plusieurs semaines.',
          'Le soir, les invendus repartent. C’est là que l’on relâche l’attention. Ils ont passé la journée au milieu des cartons des autres, posés sur une couverture inconnue parfois prêtée par le voisin de stand. Ne les remontez pas tels quels : textile au lavage à 60 °C, objets durs essuyés, le reste donné ou jeté. Et ce fauteuil si bien négocié à l’heure du remballage ? Demandez-vous pourquoi son prix a tellement baissé, puis relisez nos explications sur [les façons d’attraper des punaises](/blog/comment-attrape-t-on-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Garder des enfants chez soi : la question des lits de sieste',
        paras: [
          'Assistante maternelle, grands-parents du mercredi, voisine qui dépanne : à Ozoir, bien des maisons accueillent des enfants qui n’y habitent pas. Un lit parapluie se déplie le matin, se range le soir, prend la poussière au cellier pendant les vacances. Chaque petit arrive avec sa gigoteuse et son doudou, puis repart avec les deux.',
          'Donnez à chaque enfant **son bac à son nom**. Le linge de sieste y reste, il ne se mélange pas à celui des autres et part au lavage à 60 °C en fin de semaine. Le lit pliant se contrôle quand on le replie : les quatre angles, la toile du fond, la housse de transport. Cinq petites minutes le vendredi, au moment où la maison redevient silencieuse, suffisent à garder l’habitude.',
          'Si un parent vous signale un souci chez lui, remerciez-le et ne changez pas l’accueil. L’enfant n’est pas porteur de quoi que ce soit : selon l’Anses, l’insecte ne transmet pas de maladie connue. On demande simplement un sac fermé et un doudou lavé. Si c’est chez vous que l’on trouve une trace, prévenez les familles le soir, avec des mots précis et la date de la visite. Elles préféreront cent fois cette franchise à une découverte par hasard. Notre dossier [bébé et punaises de lit](/blog/punaises-de-lit-bebe) leur sera utile.',
        ],
      },
      {
        t: 'Retour de congés : le coffre, l’entrée, la buanderie',
        paras: [
          'La RN 4 un dimanche soir de fin août, le coffre plein à craquer, des enfants endormis à l’arrière. À l’arrivée, on monte tout d’un coup et l’on verra demain. Ce « demain » laisse une nuit entière à un insecte pour quitter la doublure d’une valise et rejoindre le lit le plus proche. Mieux vaut décider **avant de partir** de ce que l’on fera en rentrant.',
          'Rangez une pile de grands sacs dans la poche de la portière. Le matin du départ, là-bas, le linge sale et le linge douteux y entrent directement. À la maison, les sacs vont à la buanderie, les valises vides restent au garage, et chacun ne monte que sa brosse à dents. Le reste attendra la lumière du jour. Aspirez l’intérieur des bagages, passez la lampe dans les poches filet, vérifiez les roulettes.',
          'La voiture elle-même intrigue nos lecteurs. Nous ne traitons pas les véhicules, mais rien ne vous empêche de regarder les sièges enfants, les plis des housses et le tapis de coffre après un séjour douteux. L’article [punaises de lit et voiture](/blog/punaises-de-lit-voiture) fait le point sur ce sujet. Enfin, souvenez-vous que deux semaines d’absence n’affament aucune colonie : si des piqûres existaient en juillet, elles reprendront à la rentrée.',
        ],
      },
      {
        t: 'Petits logements autour de la gare : une ville nouvelle pour l’insecte',
        paras: [
          'En 2012, Ozoir comptait 314 logements d’une pièce ; en 2023, on en recense 525. Les deux-pièces ont suivi, de 680 à 1 059. Jeunes actifs du RER E, parents séparés, salariés en début de contrat : les habitants de ces appartements déménagent plus tôt que leurs voisins de pavillon, avec des meubles qui ont déjà vécu.',
          'Quand vous prenez possession d’un studio, attribuez une fonction à chaque coin. Le coin nuit ne reçoit que le lit et une lampe ; les cartons se vident dans la cuisine ; les manteaux restent près de la porte. Cette **frontière imaginaire** paraît dérisoire dans vingt mètres carrés. Elle évite pourtant que le sac de sport, la valise du week-end et l’oreiller partagent le même mètre de moquette.',
          'Le bailleur a lui aussi un rôle, car il doit remettre un logement exempt de nuisibles. Demandez-lui la date du dernier contrôle, surtout si le lit fait partie du meublé. Si l’insecte se montre, écrivez-lui le soir même et joignez vos photos. Le traitement d’un T1 commence à **290 € TTC**, seconde visite comprise ; il se décide vite, à condition que chacun ait la même information. Et ne descendez pas votre matelas au local poubelles sans emballage, car le reste de la résidence en profiterait.',
        ],
      },
      {
        t: 'Adolescents : la chambre où l’on n’entre plus',
        paras: [
          'Volets mi-clos, vêtements en strates, casque sur l’oreiller. Les 2 753 Ozoiriens de 15 à 24 ans ne vivent pas tous ainsi, mais leurs parents reconnaîtront le tableau. Cette chambre a une particularité : plus personne n’y change les draps à leur place, et plus personne ne regarde les coutures du matelas. Une colonie peut y prendre ses aises sans déranger la maison.',
          'Oubliez l’inspection surprise, elle finit mal. Proposez un marché : vous montrez une vraie photo de l’insecte, votre fils ou votre fille **contrôle son lit** et vous dit ce qu’il ou elle voit. La curiosité fait le reste. Un adolescent repère très bien une mue de deux millimètres, et il préfère agir plutôt que d’être fouillé. Le jour du ménage, fixez un seul objectif, le dessous du lit.',
          'Les nuits chez les copains méritent un mot. Un sac de couchage qui part le samedi et revient le dimanche se lave comme un drap. S’il y a eu un matelas par terre dans une cave aménagée, regardez les affaires avant de les jeter sur la couette. Et si des boutons apparaissent sur le torse ou les bras, aidez-le à ne pas en faire un drame scolaire : ni l’acné, ni l’hygiène n’ont de rapport avec une punaise. Pour comparer, notre page [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à y voir clair.',
        ],
      },
      {
        t: 'Vendre, agrandir, relouer : le bon moment pour vérifier',
        paras: [
          'Une maison de plateau briard connaît plusieurs vies. On ajoute une chambre sous le toit, on ouvre la cuisine, on isole le garage, on vend quand l’escalier devient haut. Chacune de ces étapes déplace des lits. Or un lit déplacé, c’est une colonie qui change d’adresse si elle existait, et un artisan qui referme une cloison sur une énigme.',
          'Avant les travaux, inspectez les pièces concernées et celles qui serviront de repli. Avant une vente, faites le tour des chambres vides, y compris celle qui garde les skis et les encyclopédies. Un acquéreur qui s’installe dans quatre semaines n’a pas envie de découvrir un sommier oublié. **L’attestation** que nous remettons après intervention rejoint alors les autres papiers de la maison, entre les plans et les factures de chaudière.',
          'Reste le cas de la maison mise en location pour quelques années, pendant une mutation. Laissez-la avec peu de meubles, et surtout sans vieille literie « pour dépanner ». Un locataire préfère une chambre nue à un matelas inconnu. Convenez avec lui d’un contact direct en cas de doute : une photo envoyée dans la semaine nous permet de confirmer à distance, puis d’organiser la visite. Une urgence de ce type se règle au téléphone, même si vous vivez alors à l’autre bout du pays.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Ozoir-la-Ferrière, étape par étape, dans une maison type',
    intro: 'Situation type : un pavillon de cinq pièces, deux parents, deux adolescents, un canapé-lit au rez-de-chaussée. L’aînée a trouvé une mue dans son lit gigogne.',
    etapes: [
      { t: 'Le plan et la photo', x: 'La famille dessine l’étage, coche les lits, joint l’image de la mue. Nous confirmons et demandons si quelqu’un a dormi ailleurs récemment.' },
      { t: 'Le prix de la maison', x: 'Le devis distingue les chambres à traiter et les pièces à surveiller. Il est gratuit, écrit, et reçu avant de choisir la date.' },
      { t: 'Le grand lavage', x: 'Les draps d’abord, les pyjamas ensuite, les peluches de l’enfance au congélateur. Les adolescents vident eux-mêmes le dessous de leur lit.' },
      { t: 'La première visite', x: 'L’étage est inspecté en entier, puis le canapé du salon. Froid sur les matelas, vapeur dans les coffrages, produit professionnel uniquement dans les fentes si la colonie le demande.' },
      { t: 'La seconde visite', x: 'Elle tombe dix à quinze jours après, quand les derniers œufs ont eu le temps d’éclore. Le technicien reprend le plan dessiné au départ et vérifie chaque rond.' },
      { t: 'Les saisons qui viennent', x: 'La garantie couvre un an les pièces traitées. Au retour des vacances d’été, la famille refait le même tour de lampe, par habitude plus que par crainte.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Ozoir-la-Ferrière : comment comparer les professionnels en six points',
    intro: 'Pour un pavillon, l’écart entre deux propositions tient moins au prix qu’à ce qu’elles recouvrent. Alignez-les et comparez ligne à ligne.',
    criteres: [
      { t: 'Le périmètre', x: 'Quelles chambres, quels meubles, quel étage ? Un devis qui se contente du mot « maison » ne vous engage ni l’un ni l’autre.' },
      { t: 'Le calendrier', x: 'Deux passages espacés de dix à quinze jours forment un tout. Vérifiez que le second n’est pas une option à cocher.' },
      { t: 'La technique', x: 'Froid, vapeur, insecticide ou mélange des trois : une société de désinsectisation explique ce qui va dans quelle pièce, et pour quelle raison.' },
      { t: 'La personne', x: 'L’exterminateur qui entre chez vous porte un nom et détient un **Certibiocide**. Demandez à le voir, c’est une question banale.' },
      { t: 'Les conditions', x: 'Tarif identique en soirée et le week-end, montant connu avant le déplacement, studio ou T1 dès **290 € TTC** : chez nous, ces règles figurent noir sur blanc.' },
      { t: 'La sortie', x: 'Que vous reste-t-il quand le véhicule est reparti ? Une attestation, une garantie d’un an et quelqu’un à rappeler en cas de doute.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit vivent-elles dans la forêt d’Armainvilliers ?', a: 'Non. La punaise de lit vit près des dormeurs, dans les chambres et les canapés, pas dans les sous-bois. Un insecte vert, gris ou rayé ramené d’une promenade appartient à une autre famille et ne s’installe pas dans un matelas. En cas de doute, enfermez-le dans un bocal, photographiez-le de dessus et envoyez-nous l’image.' },
    { q: 'Faut-il traiter toute une maison de cinq pièces ?', a: 'Pas systématiquement. Toutes les pièces sont inspectées, mais seules celles où l’on trouve des insectes, des œufs ou des traces fraîches sont traitées, avec leurs abords. Une découverte précoce limite parfois l’intervention à une chambre. Le devis indique ce qui est prévu, et le technicien vous prévient s’il découvre autre chose sur place.' },
    { q: 'Peut-on laisser un matelas suspect au garage pendant quelques semaines ?', a: 'C’est une mauvaise idée. Un adulte résiste plusieurs mois sans se nourrir, donc l’attente ne règle rien. Le transport fait par ailleurs traverser la maison à la literie. Gardez le matelas dans sa chambre, continuez d’y dormir avec des draps lavés à 60 °C, et faites-le traiter sur place par le froid.' },
    { q: 'Un robot aspirateur peut-il répandre les punaises de lit ?', a: 'Il peut en déplacer quelques-unes, ainsi que des œufs, d’une pièce à l’autre. Arrêtez-le dès le premier doute et préférez un aspirateur classique, passé lentement dans la seule chambre touchée. Videz ensuite le contenu dans un sac bien fermé, jeté aussitôt dehors. L’aspiration réduit le nombre d’insectes visibles, elle ne remplace pas une intervention.' },
    { q: 'Mon voisin de pavillon a des punaises : suis-je en danger ?', a: 'Le risque reste limité si vos maisons sont séparées, car l’insecte ne traverse pas les jardins. Il augmente si vous échangez des meubles, si les enfants dorment les uns chez les autres ou si un mur est mitoyen. Regardez vos lits une fois par semaine pendant quelques semaines, et proposez votre aide plutôt que votre inquiétude.' },
    { q: 'Quel est le meilleur moment de l’année pour traiter une maison ?', a: 'Le plus tôt possible après la découverte, quelle que soit la saison. Une femelle pond de 200 à 500 œufs, et ceux-ci éclosent en 7 à 15 jours : attendre les vacances scolaires donne de l’avance à la colonie. Nous venons sept jours sur sept, y compris le soir, pour nous adapter aux horaires d’une famille.' },
  ],
}
export default plus
