import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93048',
  signes: {
    titre: 'Punaises de lit à Montreuil : lire les traces, de l’atelier au pavillon',
    intro: 'Une punaise se devine avant de se voir. Chaque photo correspond à un indice ; en dessous, l’endroit où il se cache dans les logements montreuillois, qui n’ont pas tous des murs droits.',
    items: [
      'Un ovale brun, sans ailes, qui file vers l’ombre dès qu’on allume. Dans un loft du **Bas-Montreuil**, suivez la poutre qui passe au-dessus du lit et les boulons de la mezzanine.',
      'De la taille d’une graine de pavot pour les plus jeunes. Posez une feuille blanche sous le cadre du lit, tapotez le bois : elles tombent et contrastent sur le papier.',
      'Rangés en petits tas, légèrement brillants. Dans une maison en **meulière**, cherchez au dos des cadres, sous le papier peint qui gondole et dans l’encadrement des portes.',
      'Ce sang digéré forme de petites auréoles qui pénètrent le tissu. À **La Noue**, vérifiez le bas des rideaux de la chambre et le haut de la plinthe derrière le radiateur.',
      'Elles démangent parfois plusieurs jours après la morsure, d’où les erreurs de date. Comparez les deux dormeurs d’un même lit : l’un peut être couvert de boutons, l’autre intact.',
      'La base arrière de la colonie. Dans un canapé d’angle, elle se loge à la jonction des deux modules. Séparez-les d’une main, éclairez de l’autre, puis remettez en place.',
    ],
  },
  chiffres: {
    titre: 'Neuf chiffres sur Montreuil qui changent la recherche des punaises de lit',
    intro: 'Avant d’ouvrir une valise de matériel, nous regardons où nous mettons les pieds. L’Insee décrit le parc montreuillois avec précision ; à nous d’en déduire où chercher. Aucun de ces nombres ne compte les insectes eux-mêmes.',
    lignes: [
      { i: 'Personnes vivant seules', v: '22 493, soit 44,4 % des ménages', x: 'Elles n’étaient que 16 992 en 2012. Sans second avis à la maison, une photo envoyée à un professionnel remplace le regard d’un proche.' },
      { i: 'Deux-pièces', v: '13 363, soit 26,5 %', x: 'La chambre et le séjour se touchent : dès que le canapé sert de lit d’ami, les deux pièces se contrôlent ensemble.' },
      { i: 'Trois-pièces', v: '15 071, soit 29,8 %', x: 'Le format le plus répandu. La seconde chambre y devient bureau, atelier ou chambre d’enfant, avec chaque fois d’autres cachettes.' },
      { i: 'Logements achevés de 1919 à 1945', v: '6 245, soit 12,5 %', x: 'Murs doublés, parquets posés sur lambourdes, plinthes hautes : la vapeur y a sa place, avec une buse étroite.' },
      { i: 'Logements achevés de 1946 à 1970', v: '15 412, soit 30,9 %', x: 'Le temps des grands ensembles. Les colonnes techniques traversent tous les étages, il faut raisonner à la verticale.' },
      { i: 'Propriétaires, ancienneté moyenne', v: '15,7 ans', x: 'Après ces années, une maison a accumulé greniers, malles et literies de secours. C’est là que l’inspection prend du temps.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '5 759, soit 11,4 %', x: 'Ils ont encore des cartons fermés : une chance, car un carton scotché se met en quarantaine sans effort.' },
      { i: 'Couples avec enfants', v: '11 737, soit 23,1 % des ménages', x: 'Trois ou quatre couchages par foyer. Nous les numérotons sur un croquis pour n’en oublier aucun.' },
      { i: 'Hébergement touristique', v: '5 hôtels et 386 chambres, une résidence de 208 lits', x: 'À la porte de Paris, on y reste une nuit ou trois mois. Les longs séjours demandent un contrôle du linge et des placards aussi.' },
    ],
    note: 'Valeurs issues du recensement Insee de 2023 ; pour les hôtels et la résidence, capacité au 1er janvier 2026. Pour situer la punaise de lit parmi les autres nuisibles franciliens, consultez notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Atelier, tour ou meulière : quel traitement des punaises à Montreuil ?',
    intro: 'Peu de villes proposent un bâti aussi mélangé. Cherchez la ligne la plus proche de chez vous ; si vous hésitez entre deux, c’est normal, et une photo de la pièce tranchera.',
    lignes: [
      { l: 'Loft dans un ancien atelier', risque: 'Mezzanine, briques nues, câbles apparents', methode: '**Froid** sur le couchage, vapeur dans les joints et les poutres', preparer: 'Dégager l’escalier et le dessous de la mezzanine' },
      { l: 'Deux-pièces à la Croix de Chavaux', risque: 'Canapé convertible, bibliothèque contre le lit', methode: 'Cryogénie dans les deux pièces, livres vérifiés rangée par rangée', preparer: 'Écarter la bibliothèque de dix centimètres' },
      { l: 'Appartement en tour à La Noue ou au Bel-Air', risque: 'Gaine, cloison mitoyenne, coffre de volet roulant', methode: 'Protocole **mixte**, contrôle au-dessus et au-dessous', preparer: 'Avertir le gardien et le bailleur' },
      { l: 'Maison ouvrière en briquettes', risque: 'Escalier en bois, chambres en enfilade', methode: '**Vapeur sèche** marche par marche, puis literie au froid', preparer: 'Vider le placard sous l’escalier, sur place' },
      { l: 'Pavillon avec logement loué à l’étage', risque: 'Porte commune, conduits, buanderie partagée', methode: 'Visite des deux foyers le même jour', preparer: 'Se mettre d’accord sur les machines à laver' },
      { l: 'Chambre-atelier d’artiste ou de couturière', risque: 'Stocks de tissus, mannequins, fauteuil d’essayage', methode: 'Neige carbonique, tri des rouleaux', preparer: 'Séparer les textiles neufs des textiles récupérés' },
    ],
    fin: 'Le tarif d’un traitement des punaises de lit suit la taille du logement et l’étendue du problème : **290 € TTC** au départ pour un studio ou un T1, devis gratuit pour le reste. Les critères sont détaillés dans nos [prix de traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Garder Montreuil et perdre les punaises de lit : le guide du bas de la ville au plateau',
    intro: 'Une rue en pente, sept arrêts. À chacun, une situation courante et ce qu’elle change pour votre lit.',
    blocs: [
      {
        t: 'Bas-Montreuil : dormir dans un ancien atelier, sans cloison pour arrêter l’insecte',
        paras: [
          'Un atelier de menuisier devenu logement a du charme : hauts plafonds, verrière, briques au mur. Il a aussi un défaut pour ce qui nous occupe, l’absence de chambre fermée. Le lit regarde la cuisine, le canapé touche le bureau, et la punaise n’a **aucune porte à franchir**. Nous découpons donc l’espace en zones imaginaires, tracées au ruban au sol, et chacune est inspectée entièrement avant de passer à la suivante.',
          'La mezzanine demande une attention à part. Ses planches ont des interstices, ses équerres des trous, son garde-corps des embouts en plastique. Tapotez, éclairez, regardez aussi le dessous, là où s’accroche la lampe de lecture. Un simple matelas posé sur un plancher de bois brut a plus de contacts avec la structure qu’un lit sur pieds ; surélevez-le dès que le traitement est fini.',
          'Les briques nues ne se bouchent pas au mastic sans perdre leur allure. Une vapeur sèche passée lentement dans les joints creux traite ces cavités sans détremper le mur. Notre article sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) montre la vitesse et la distance qui comptent. Ensuite, laissez le lit à quelques centimètres de la paroi : une belle tête de lit en briques n’a pas besoin de toucher l’oreiller pour faire son effet.',
        ],
      },
      {
        t: 'Porte de Montreuil : chiner le week-end, examiner avant de payer',
        paras: [
          'Le marché aux puces se tient côté parisien, à quelques pas du Bas-Montreuil. On y va pour un miroir, on revient avec une malle. L’objet le plus à craindre n’est pas le plus sale : c’est celui qui a servi **près d’un lit**. Une table de nuit, une tête de lit, un fauteuil de chambre, un réveil en bois, une valise. Une casserole ou une lampe de garage vous inquiéteront moins.',
          'Emportez trois outils dans une poche : une lampe, une épingle, un sac poubelle épais. La lampe sert à éclairer les rainures en biais. L’épingle fouille les trous de vis et les angles cloués ; si elle ramène une pellicule beige, reposez l’objet. Le sac enferme l’achat jusqu’à la maison, où il attendra sur le balcon ou dans la baignoire, jamais au pied du lit.',
          'Les livres anciens méritent un mot. L’insecte peut se glisser dans le dos d’une reliure quand la bibliothèque touche un couchage. Feuilletez, regardez le creux entre le cahier et le dos, secouez au-dessus d’un papier blanc. Un lot suspect passe quelques jours au congélateur, à −20 °C et pendant 72 heures au minimum, en sac fermé pour éviter l’humidité. Pour savoir reconnaître ce que vous trouverez, gardez sous la main nos [photos de l’insecte](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Télétravail dans un deux-pièces : la chaise de bureau, ce lit de jour',
        paras: [
          'Un quart environ des logements montreuillois compte deux pièces, 26,5 % exactement. Quand on y travaille aussi, le corps reste immobile huit heures sur le même siège, à deux mètres du lit. Pour une punaise dérangée dans la chambre, un fauteuil rembourré devient un second poste. Retournez l’assise, inspectez la mousse sous le tissu, les manchons des accoudoirs et la molette du dossier.',
          'La multiprise au sol vient ensuite. Chaleur, fentes, obscurité : le boîtier plaît à l’insecte. Débranchez, essuyez, regardez les perforations, sans y verser le moindre liquide. Le caisson à tiroirs, s’il touche le mur commun, sera tiré vers le centre de la pièce. Quant au sac d’ordinateur, il voyage entre un bureau partagé, un train et votre couette ; donnez-lui un crochet dans l’entrée.',
          'Si vous découvrez un insecte entre deux réunions, évitez de tout déménager dans l’autre pièce. **Restez dans le même lit** et continuez d’utiliser le même siège jusqu’à la visite. L’inspection gagne à trouver des habitudes stables. Prévenez aussi l’espace partagé où vous travaillez, si un doute existe là-bas ; notre page sur les [punaises au travail](/blog/punaises-de-lit-au-travail) donne les mots pour le faire sans panique ni reproche.',
        ],
      },
      {
        t: 'La Noue, le Bel-Air, les Grands-Pêchers : raisonner à la verticale',
        paras: [
          'Dans une tour, votre voisin le plus proche n’est pas celui du palier : il se trouve sous vos pieds, de l’autre côté de la dalle, relié à vous par une gaine. Quand des punaises apparaissent, dessinez la colonne. Votre porte au milieu, deux étages vers le haut, deux vers le bas, et les cuisines ou chambres qui partagent le même conduit. **Ce dessin simple oriente la première visite.**',
          'Le gardien, quand il y en a un, est un allié. Il sait quel logement est vide, qui a sorti un matelas la semaine dernière, qui part au pays tout l’été. Demandez-lui seulement de transmettre au bailleur que plusieurs portes doivent s’ouvrir le même jour. L’affichage dans l’ascenseur sera court, sans nom, avec la date et les trois gestes à faire.',
          'Dans les immeubles rénovés, méfiez-vous de l’impression de neuf. Un ravalement refait la peau du bâtiment, pas l’intérieur des gaines ni les meubles. Les coffres de volets roulants, ajoutés après coup, offrent même un vide sombre au-dessus de la fenêtre, à deux pas du lit. Nous les ouvrons quand la trace y mène. Une fois le traitement fini, un cordon de mastic autour des tuyaux et sous la plinthe du mur commun coupe le chemin le plus court.',
        ],
      },
      {
        t: 'Fermes, briquettes, meulière : la maison de famille et ses lits de réserve',
        paras: [
          'Montreuil conserve 7 720 maisons. On y trouve d’anciennes fermes, des rangs de maisons ouvrières, des demeures plus cossues. Toutes ont un point commun : un propriétaire installé depuis longtemps, 15,7 ans en moyenne, et un grenier qui raconte la famille. Dans cette réserve dorment un sommier à ressorts, deux matelas d’enfant et une pile de couvertures dont personne ne sait plus rien.',
          'Le jour où l’on redescend ce matelas pour un neveu, on ne se demande pas où il a servi en dernier. Faites l’inventaire avant qu’il soit utile. Un couchage de secours se garde **sous housse zippée, sur une étagère**, avec la date de rangement écrite au marqueur. Ce qui n’a pas servi depuis cinq ans peut partir en déchèterie, à condition de l’examiner d’abord et de le signaler s’il est touché.',
          'Dans l’escalier de bois, regardez les contremarches. Une chambre à l’étage et une autre au rez-de-chaussée communiquent par là, et le tapis d’escalier fait un long couloir abrité. Notre technicien traite ces marches une à une, par la chaleur, avant les chambres. Et si la maison est partagée avec un locataire à l’étage ou un parent au fond du jardin, prévoyez deux visites le même matin : un même toit, c’est une même enquête.',
        ],
      },
      {
        t: 'Atelier de couture, friperie, costumes : quand le tissu est votre métier',
        paras: [
          'La ville a gardé le goût des ateliers. Une couturière qui coupe des rideaux dans sa chambre, un costumier qui stocke des manteaux sur portants, une vendeuse de vêtements anciens en ligne : leur stock touche leur lit. Un carton de textiles d’occasion ouvert sur la couette suffit pour mélanger deux mondes. Créez une **zone d’arrivée**, même minuscule, loin du couchage.',
          'Chaque lot entrant reçoit une date et attend fermé. Ce qui supporte la machine passe à 60 °C ; le reste patiente au grand froid, −20 °C, pendant 72 heures au moins. Vérifiez ourlets, doublures, épaulettes et boutonnières, puis rangez sur un portant métallique, dont les tubes sont bouchés aux extrémités. Un mannequin en mousse se contrôle comme un coussin.',
          'Si l’insecte est déjà là, n’expédiez plus rien et ne donnez pas votre stock à un collègue. Montrez-nous les pièces fragiles. Le froid à −78 °C, déposé sous forme de neige, traite sans mouiller ni laisser d’odeur, ce qui compte sur une soie ou un velours ; nous faisons toutefois un essai sur une partie cachée. Plus de détails sur la page [cryogénie](/services/cryogenie-punaises-de-lit). Le client qui attend une robe préfère un retard expliqué à un colis suspect.',
        ],
      },
      {
        t: 'Seul au sommet du plateau : demander un avis avant de douter de soi',
        paras: [
          'À la Boissière comme aux Ruffins, une personne seule peut passer des semaines à chercher une explication. La nouvelle lessive, un moustique, le chat, la fatigue. L’Insee compte 11 338 femmes et 11 154 hommes vivant seuls à Montreuil. À tous, un conseil : tenez un petit carnet pendant sept nuits, avec l’heure du coucher, les boutons au réveil et ce que vous avez vu sur le drap.',
          'Le matin, prenez toujours la même photo, sous le même angle, avec une pièce de monnaie pour donner l’échelle. Une tache qui n’était pas là la veille compte plus que dix piqûres. Si rien ne vient au bout de la semaine, vous avez déjà éliminé une piste ; si quelque chose vient, **envoyez-nous l’ensemble**, et un avis vous sera rendu sans que personne n’ait eu à se déplacer.',
          'Ne laissez pas la honte décider à votre place. Une punaise se moque du ménage, du quartier et du salaire. Un ami peut venir dîner, à condition de ne pas poser son manteau sur votre lit. Continuez à dormir chez vous, à inviter, à travailler. Le traitement des punaises de lit dure quelques semaines ; l’isolement qu’on s’impose, lui, peut durer bien davantage.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un loft de Montreuil : un exemple type, étape par étape',
    intro: 'Pour suivre un traitement des punaises de lit du début à la fin, imaginons un couple installé dans un ancien atelier de soixante-dix mètres carrés, lit sur mezzanine et canapé-lit en dessous.',
    etapes: [
      { t: 'La découverte', x: 'Un insecte sur l’oreiller, écrasé dans un mouchoir. Gardez-le dans un bocal ou sous un adhésif transparent : même abîmé, il se reconnaît sur photo.' },
      { t: 'L’échange', x: 'Vous nous écrivez sur WhatsApp ou appelez le 07 68 07 72 19. Une vue d’ensemble de la mezzanine et une du canapé nous permettent de préparer un devis gratuit.' },
      { t: 'Le rangement utile', x: 'Vêtements en sacs, linge de lit à 60 °C, câbles relevés. Vous ne démontez rien : la structure du lit doit être vue montée.' },
      { t: 'La grande visite', x: 'Le technicien commence par la mezzanine, descend par l’échelle, finit par le canapé et les briques. Froid et vapeur se relaient selon la matière.' },
      { t: 'La visite de contrôle', x: 'Entre dix et quinze jours après. Les larves nées dans l’intervalle sont recherchées, et les joints les plus profonds reçoivent un second passage de chaleur.' },
      { t: 'Le suivi', x: 'Une attestation, une garantie d’un an et une consigne : regarder la mezzanine à la lampe le premier dimanche de chaque mois.' },
    ],
  },
  choisir: {
    titre: 'À qui confier les punaises de lit à Montreuil ? Six preuves à demander',
    intro: 'Un traitement des punaises de lit se juge sur pièces. Voici ce qu’un client peut obtenir avant et après l’intervention.',
    criteres: [
      { t: 'Avant : un devis détaillé', x: 'Surface, pièces traitées, technique employée, nombre de visites. S’il tient sur une ligne, demandez la suite.' },
      { t: 'Avant : une consigne de préparation', x: 'Elle doit être adaptée à votre logement. Vider un loft entier n’a pas de sens quand seule la mezzanine est touchée.' },
      { t: 'Pendant : une démonstration', x: 'Faites-vous montrer le foyer. Une société de désinsectisation sûre de son diagnostic accepte que le client regarde par-dessus son épaule.' },
      { t: 'Pendant : le certificat', x: 'Dès qu’un insecticide professionnel entre en jeu, le **Certibiocide** du technicien s’impose. Il est nominatif et se présente en quelques secondes.' },
      { t: 'Après : la seconde visite tenue', x: 'La date se fixe dès le départ. Chez nous, **deux passages compris** : le rendez-vous de contrôle ne donne lieu à aucune facture de plus.' },
      { t: 'Après : un papier signé', x: 'Notre exterminateur laisse une attestation et une garantie d’un an. Rangez-les avec le bail ou l’acte de propriété.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles vivre dans une mezzanine en bois ?', a: 'Oui, très bien : trous de vis, assemblages et dessous de planches leur offrent des fentes proches du dormeur. Inspectez la structure à la lampe, par-dessus et par-dessous, sans la démonter. La vapeur sèche traite le bois et le froid s’occupe du matelas. Un vernis ou une peinture ne remplace pas ce travail, car il enferme parfois des œufs.' },
    { q: 'Que faire d’un livre où j’ai vu une punaise de lit ?', a: 'Enfermez-le aussitôt dans un sac congélation et placez-le à −20 °C pendant 72 heures au moins. Vérifiez ensuite les livres voisins et l’arrière de l’étagère, surtout si elle touche le lit. Ne vaporisez pas de produit sur le papier. Si plusieurs ouvrages sont concernés, laissez la bibliothèque en place et demandez une inspection de la pièce.' },
    { q: 'Mon animal de compagnie transporte-t-il des punaises de lit ?', a: 'Rarement : la punaise de lit ne vit pas dans le pelage, contrairement à la puce. Elle peut en revanche se cacher dans le panier, la couverture ou l’arbre à chat. Lavez ces textiles à 60 °C et regardez les coutures. Le jour du traitement, signalez-nous l’animal ; nous vous dirons combien de temps le tenir à l’écart.' },
    { q: 'Peut-on continuer à télétravailler pendant le traitement ?', a: 'Oui, mais pas dans la pièce en cours d’intervention. Prévoyez vos appels ailleurs pendant la visite, ou réservez un créneau le soir ou le week-end. Le froid et la vapeur ne laissent pas de produit sur le bureau. Si un insecticide est utilisé dans des fentes, le technicien vous indique quand réintégrer la pièce.' },
    { q: 'Comment savoir si les punaises viennent de chez le voisin à Montreuil ?', a: 'On ne le sait qu’en inspectant les deux logements. Des traces le long du mur commun, d’une gaine ou d’une prise donnent un indice, sans constituer une preuve. Évitez l’accusation et proposez une visite simultanée. Elle profite à tous, puisqu’un seul appartement oublié peut relancer le problème dans toute la colonne.' },
    { q: 'Une urgence punaises de lit peut-elle être traitée un dimanche ?', a: 'Oui, nous intervenons sept jours sur sept, soirs et week-ends compris, sans majoration. Appelez ou envoyez une photo, et nous vous donnerons le premier créneau possible. En attendant, ne pulvérisez rien : un produit du commerce disperserait les insectes et compliquerait la visite. Gardez les draps suspects dans un sac fermé près du lit.' },
  ],
}
export default plus
