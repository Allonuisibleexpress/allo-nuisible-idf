import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94058',
  signes: {
    titre: 'Punaises de lit au Perreux-sur-Marne : le tour des chambres, étage après étage',
    intro: 'Dans une maison, l’erreur consiste à regarder un seul lit. Notez l’heure, prenez une lampe frontale et accordez cinq minutes à chaque couchage, du sous-sol au dernier palier.',
    items: [
      'Une lentille aplatie, brun roux, qui marche vite quand la lumière la surprend. Soulevez le **surmatelas** : elle se tient dans l’ombre, entre les deux épaisseurs.',
      'Trop petites pour être vues debout au pied du lit. Approchez-vous à vingt centimètres de la tirette de la housse : les plus jeunes se logent entre ses dents.',
      'Collés sur le chant brut d’une latte ou dans la fente d’un **lit gigogne**, là où le tiroir du bas passe des mois sans être ouvert.',
      'Un pointillé noir, plus dense côté oreiller. Sous les combles, il apparaît aussi à la jonction du lambris et du rampant, à hauteur de la tête du dormeur.',
      'Elles peuvent n’atteindre qu’une personne du couple. Comparez les dates avec le calendrier de la maison : qui est venu, qui est parti, qui a changé de chambre ?',
      'Une grappe d’insectes de toutes tailles au creux d’un angle. Dans un pavillon perreuxien, **fermez la porte de la pièce** et cherchez tout de suite un second foyer à l’étage.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit au Perreux-sur-Marne : ce que la taille des logements change à la recherche',
    intro: 'Ici, la question n’est pas le nombre de voisins mais le nombre de portes à ouvrir. Les données du recensement le montrent bien, et elles réservent une surprise du côté des locataires.',
    lignes: [
      { i: 'Maisons', v: '5 207, soit 29,1 %', x: 'Trois niveaux, un escalier, un garage : la visite d’inspection demande plus de marches que de produit.' },
      { i: 'Logements de cinq pièces ou plus', v: '3 423, soit 21,4 %', x: 'Le format idéal pour dormir ailleurs dès la première piqûre, et donc pour répartir l’insecte dans toute la maison.' },
      { i: 'Pièces par personne, installés depuis dix ans ou plus', v: '1,8 en moyenne', x: 'Quand les enfants sont partis, il reste des chambres intactes, lits faits, que personne n’inspecte.' },
      { i: 'Propriétaires occupants', v: '9 586, soit 59,8 %', x: 'Aucun bailleur à attendre : c’est à vous de donner le signal, et un devis gratuit permet de le faire vite.' },
      { i: 'Locataires', v: '6 183, contre 5 038 en 2012', x: 'La part locative progresse. Le propriétaire doit alors un logement exempt de nuisibles, même pour un étage de villa.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,2 ans', x: 'Moins de la moitié de celle des propriétaires, établie à 17,0 ans : les cartons arrivent surtout par ces logements.' },
      { i: 'Habitants de moins de 15 ans', v: '6 158, soit 17,5 %', x: 'Des nuits chez les copains, des couettes roulées, des peluches qui voyagent : le lit d’enfant se contrôle en premier au retour.' },
      { i: 'Logements bâtis de 1919 à 1945', v: '3 008, soit 19,1 %', x: 'Escaliers en bois, portes à moulures, planchers cloués : la vapeur sèche y trouve son meilleur emploi.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '2 459, soit 15,6 %', x: 'Murs lisses et sols collés réduisent les cachettes. Le mobilier devient alors le seul vrai terrain de recherche.' },
      { i: 'Hôtels', v: 'Aucun au 1er janvier 2026', x: 'Les visiteurs dorment donc chez l’habitant : votre lit d’appoint fait office de chambre d’hôtel.' },
    ],
    note: 'Origine des valeurs : Insee, recensement de 2023, et hébergement touristique au 1er janvier 2026. Un pavillon n’est ni plus propre ni plus touché qu’un appartement ; il est simplement plus long à inspecter. Le contexte national figure dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit au Perreux-sur-Marne : la bonne méthode pour chaque niveau de la maison',
    intro: 'Dans une ville de pavillons, on raisonne par étage autant que par type de logement. Trouvez la ligne où l’on dort chez vous.',
    lignes: [
      { l: 'Chambre sous les combles', risque: 'Lambris, trappe, lit poussé sous la pente', methode: '**Vapeur** le long des lames, neige carbonique sur la literie', preparer: 'Tirer le lit vers le centre et vider les niches basses' },
      { l: 'Étage des enfants dans une maison du Parc', risque: 'Lits gigognes, coffres, tapis de jeu', methode: 'Toutes les chambres du palier dans la même séance, couchages au froid', preparer: 'Trier les peluches : lavables d’un côté, fragiles de l’autre' },
      { l: 'Sous-sol aménagé ou studio de jardin', risque: 'Canapé d’appoint, doublage mural, tapis', methode: 'Contrôle complet, traitement si un indice est confirmé', preparer: 'Dire qui y a dormi au cours des trois derniers mois' },
      { l: 'Deux-pièces récent près du RER E', risque: 'Sommier tapissier, tête de lit fixée', methode: '**Cryogénie** seule quand la découverte est récente', preparer: 'Dégager les prises et décrocher les rideaux' },
      { l: 'Villa Art nouveau divisée en logements', risque: 'Planchers communs, cloisons ajoutées', methode: 'Protocole **mixte** et inspection du voisin d’étage', preparer: 'Prévenir l’autre occupant avant la visite' },
      { l: 'Maison en cours d’achat', risque: 'Lits et armoires laissés sur place', methode: 'Visite à vide, détection canine possible sur devis', preparer: 'Demander l’accès entre la signature et l’emménagement' },
    ],
    fin: 'Le traitement des punaises de lit d’une maison ne se chiffre pas à l’aveugle : comptez vos couchages, prenez une photo de chacun et envoyez le tout. Le devis est gratuit. Pour une seule pièce à vivre, le prix commence à 290 € TTC, deux passages compris ([détail des tarifs](/tarifs/punaises-de-lit)).',
  },
  guide: {
    titre: 'Une maison au Perreux-sur-Marne, dix endroits où dormir : le guide pour ne rien oublier contre les punaises de lit',
    intro: 'Ce guide est bâti comme une visite. On commence par compter les lits, on suit le linge, on monte sous le toit, puis on regarde ce qui entre et ce qui sort par le portail.',
    blocs: [
      {
        t: 'Faites l’inventaire : combien de lits avez-vous vraiment ?',
        paras: [
          'Posez la question à table, personne ne donnera le même chiffre. Il y a les lits officiels, puis le gigogne, le matelas roulé dans la penderie, la banquette de la véranda, le hamac du garage, le panier du bureau où le petit dernier a fait la sieste en août. Chacun compte dès lors que **quelqu’un y a dormi une nuit entière**.',
          'Prenez une feuille et tracez une colonne par niveau. En face de chaque couchage, écrivez la dernière personne qui l’a utilisé et le mois. L’exercice dure un quart d’heure et révèle deux ou trois oublis. Collez la feuille à l’intérieur d’un placard : elle servira au contrôle de printemps, et au technicien si un jour vous nous appelez.',
          'Puis réduisez. Un matelas gardé « au cas où » depuis dix ans ne rend plus service à personne. S’il est sain, donnez-le ou faites-le enlever ; s’il est douteux, montrez-le-nous avant de le bouger. Le jour où un traitement des punaises de lit devient nécessaire, une maison avec sept couchages connus se prépare mieux qu’une maison avec onze couchages dont quatre oubliés. Réduire ainsi le nombre de lits est une prévention simple, et elle ne coûte rien. Refaites le compte à chaque grand changement : un départ pour les études, une naissance, un parent accueilli quelques mois.',
        ],
      },
      {
        t: 'Suivre le panier à linge, du deuxième étage à la buanderie',
        paras: [
          'Dans un appartement, le linge sale fait trois mètres. Dans une maison perreuxienne, il descend deux étages, attend sur une marche, repose sur le canapé pendant qu’on répond au téléphone, puis finit au sous-sol. Si la chambre du haut est touchée, ce trajet dessine la route de l’insecte mieux qu’une flèche.',
          'Supprimez le panier en osier, son tressage est un nid. Utilisez un sac par chambre, noué **avant** de franchir la porte et ouvert seulement devant le hublot. Le sac se vide directement dans le tambour, puis part à la poubelle extérieure ou suit le linge s’il est en tissu. Un cycle à 60 °C traite tous les stades, œufs compris.',
          'Au retour, le circuit doit être différent. Linge propre dans un autre sac, rangé dans une armoire éloignée des lits jusqu’à la fin du protocole. Le vieux drap étalé au sol pour trier le blanc et la couleur est le point faible classique, parce qu’il touche le sale puis le propre : mettez-le en machine avec le reste. Pour la laine et la soie, le congélateur à −20 °C pendant 72 heures au moins prend le relais.',
        ],
      },
      {
        t: 'Pyjamas, duvets, copains : la nuit d’anniversaire',
        paras: [
          'Six enfants, six sacs de couchage alignés sur un tapis, et des peluches échangées à minuit. Personne n’a envie de gâcher la fête avec une lampe torche. Il suffit de préparer la pièce autrement. Choisissez un sol dur, salon ou véranda, plutôt que la moquette d’une chambre, et **empilez les sacs dans un bac** près de l’entrée.',
          'Le lendemain, faites votre petite revue pendant que les tartines grillent. Aspirez le sol, lavez les taies, secouez les coussins au-dessus de la baignoire. Rendez à chaque famille son duvet roulé dans son sac d’origine. Si votre enfant revient d’une soirée du même genre, faites l’inverse : duvet au séchage chaud, pyjama en machine, sac pendu loin du lit.',
          'Vous apprenez une semaine plus tard qu’un des invités avait des punaises chez lui ? Ne paniquez pas et ne coupez pas les ponts. Relisez [les cachettes de la punaise](/blog/ou-se-cachent-les-punaises-de-lit), puis surveillez le tapis, le bas du canapé et le lit de votre enfant pendant un mois environ, le temps nécessaire à un œuf pour donner un adulte en chambre chauffée. Appelez-nous si un point noir se montre, et remerciez la famille qui a eu la franchise de vous avertir : elle vous a fait gagner plusieurs semaines.',
        ],
      },
      {
        t: 'Sous le toit : chaleur, lambris et lit poussé contre la pente',
        paras: [
          'Les combles aménagés sont les chambres préférées des adolescents et les plus délicates à examiner. Le lit s’encastre sous la pente, la tête à dix centimètres du bois. Chaque lame de lambris forme une rainure, chaque nœud tombé un trou, chaque trappe un passage vers une zone que l’on n’éclaire jamais.',
          'On nous dit parfois : « il y fait si chaud l’été qu’elles meurent toutes seules ». Non. La température agréable pour nous leur convient aussi, et entre 21 et 27 °C le cycle va même au plus vite, un mois environ de l’œuf à l’adulte. Quand la surface devient brûlante, elles s’enfoncent de quelques centimètres dans l’isolant ou derrière le bois.',
          'Déplacez le lit de trente centimètres, une fois pour toutes. Vous gagnez un couloir pour l’aspirateur et vous éloignez l’oreiller du mur. Remplacez le tapis épais par un modèle lavable. En cas de traitement des punaises de lit, le technicien suit les joints du lambris à la **vapeur sèche** ; un insecticide ne vient en complément que dans les cavités où la main n’entre pas. Pour comprendre l’outil, lisez [la vapeur sèche contre les punaises](/blog/vapeur-seche-punaises-de-lit).',
        ],
      },
      {
        t: 'Bureau dans la chambre : huit heures assis à deux mètres du matelas',
        paras: [
          'Le télétravail a installé un écran au pied du lit. On y passe la journée, sans bouger, jambes nues en été. Pour une punaise à jeun, cette présence calme peut suffire à la faire sortir en plein jour, alors qu’elle préfère la nuit. Des piqûres aux mollets et sous les cuisses, plutôt qu’aux épaules, vous mettent sur la piste.',
          'Regardez la chaise avant le lit. Mousse, vis sous l’assise, pli entre dossier et coussin, roulettes prises dans les poils du tapis : un siège de bureau rassemble une bonne partie des abris possibles. Vient ensuite le **passe-câbles** du plateau, puis la multiprise fixée dessous. Débranchez avant d’éclairer. Terminez par la corbeille à papier et le plaid que l’on garde sur les genoux en hiver.',
          'Ces objets ne se lavent pas, mais ils se traitent. La neige carbonique agit à sec, au contact, à environ −78 °C, ce qui convient aux assises et aux textiles ; le matériel électronique, lui, est écarté et vérifié à part. Prévenez-nous si vous utilisez un ordinateur de l’entreprise : mieux vaut le contrôler avant qu’il ne retourne au siège. Notre article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) vous aidera à en parler.',
        ],
      },
      {
        t: 'Vide-maison et petites annonces : quand c’est vous qui vendez',
        paras: [
          'On parle toujours de l’acheteur imprudent, rarement du vendeur de bonne foi. Vous libérez une pièce, vous photographiez l’armoire et le lit de la grand-tante, une famille vient les chercher le dimanche. Si une colonie dormait derrière la tête de lit, vous venez de l’offrir sans le savoir, et le retour sera désagréable.',
          'Inspectez donc avec les yeux d’un acheteur méfiant. Démontez le meuble la veille, en plein jour, et passez un chiffon blanc dans les feuillures. Photographiez l’arrière, le dessous, l’intérieur des tiroirs, et joignez ces images à l’annonce : elles rassurent davantage qu’un long texte. Tout ce qui a servi de couchage dans une pièce où l’on se gratte **ne se vend pas**, ne se donne pas et ne se prête pas.',
          'Vous découvrez une trace juste avant le rendez-vous ? Annulez, simplement. Un meuble massif pourra être traité puis proposé plus tard, attestation en main. Un sommier tissé très atteint finira en déchetterie, emballé dans du film et marqué « punaises ». Pour trancher, consultez [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas).',
        ],
      },
      {
        t: 'Quitter le pavillon pour un trois-pièces : ce que l’on garde',
        paras: [
          'Les enfants ont grandi, l’escalier fatigue, un appartement récent se libère près de la gare. Ce déménagement-là est une affaire de tri : on passe de six chambres à deux. Chaque objet sera pris en main une fois. Profitez-en pour décider avec trois piles : je garde, je transmets, je fais enlever.',
          'La pile « je transmets » mérite votre attention, car elle part chez vos enfants. Le lit de leur jeunesse, resté monté dans une chambre close, doit être démonté et examiné **avant** le chargement. Même règle pour la malle de couvertures et le fauteuil crapaud. Un doute sur un seul meuble suffit pour demander une inspection du lot.',
          'Côté arrivée, visitez l’appartement vide et prenez des photos des plinthes. Dans un immeuble, vous aurez des voisins de palier, une gaine, un syndic : tout ce que la maison vous épargnait. Faites connaissance, laissez votre numéro. Celui qui se présente en arrivant sera prévenu plus tôt si un traitement se prépare à l’étage. Et gardez un seul lit d’appoint, choisi pour sa simplicité : quatre pieds, des lattes, rien de capitonné.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un pavillon du Perreux-sur-Marne : une intervention type, niveau par niveau',
    intro: 'Situation type : une maison de deux étages, deux adultes, trois enfants. Des boutons sont apparus au premier, puis un insecte a été trouvé sous les combles.',
    etapes: [
      { t: 'La liste des lits', x: 'Les parents envoient neuf photos, une par couchage. Nous confirmons l’insecte et demandons qui a dormi où depuis un mois.' },
      { t: 'La proposition écrite', x: 'Le devis distingue les pièces à traiter et celles à contrôler seulement. Il est gratuit, et le prix ne bouge plus une fois signé.' },
      { t: 'La maison se prépare', x: 'Un sac de linge par chambre, les lits écartés de la pente, aucun matelas descendu au garage. Chacun continue de dormir à sa place.' },
      { t: 'Le premier rendez-vous', x: 'On commence par le haut. Lambris et parquets à la vapeur, literies au froid, insecticide dans deux ou trois cavités repérées à la lampe.' },
      { t: 'Le retour du technicien', x: 'Dix à quinze jours après, il refait le même parcours et ajoute les pièces voisines, à la recherche de larves nées depuis.' },
      { t: 'Une année de veille', x: 'La feuille d’inventaire reste dans le placard, l’attestation avec. Une trace sur un drap clair, et la garantie d’un an s’applique.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit au Perreux-sur-Marne : quelle entreprise laisser entrer dans une grande maison ?',
    intro: 'Vous allez ouvrir toutes les portes, armoires comprises. Autant savoir à qui. Voici ce qu’une société de désinsectisation doit accepter de vous montrer.',
    criteres: [
      { t: 'Elle compte les couchages', x: 'Qui vous donne un tarif sans demander combien de personnes dorment là travaille au hasard. Comptez la chambre d’amis et le canapé du sous-sol dans votre réponse.' },
      { t: 'Elle sépare contrôle et traitement', x: 'Un traitement des punaises de lit bien mené regarde toutes les pièces et n’en traite que quelques-unes. Cette distinction doit apparaître noir sur blanc dans l’offre.' },
      { t: 'Elle annonce son tarif de départ', x: 'Le nôtre est de **290 € TTC** pour un studio ou un T1 ; un pavillon fait l’objet d’un devis, au même taux le dimanche qu’en semaine.' },
      { t: 'Elle travaille avec des certifiés', x: 'Demandez le Certibiocide de la personne qui viendra, et pas seulement celui du responsable.' },
      { t: 'Elle sait rester discrète', x: 'Un véhicule sans inscription peut être demandé. Un exterminateur bien élevé ne raconte pas non plus vos soucis à la voisine.' },
      { t: 'Elle revient, puis elle garantit', x: 'La seconde visite est comprise d’office. Ensuite, un an de garantie écrite et une attestation à votre nom.' },
    ],
  },
  faq: [
    { q: 'Combien de couchages faut-il inspecter dans une maison du Perreux-sur-Marne ?', a: 'Tous, y compris ceux qui servent une fois par an. Gigogne, matelas roulé, banquette de véranda ou canapé du sous-sol : dès qu’une personne y a passé une nuit, l’endroit est à regarder. L’inspection ne signifie pas que chaque pièce sera traitée. Elle permet au contraire de limiter le travail aux chambres réellement touchées.' },
    { q: 'La chaleur des combles en été tue-t-elle les punaises de lit ?', a: 'Non, on ne peut pas compter sur elle. Les insectes se déplacent vers l’isolant ou l’arrière du lambris, où il fait moins chaud, et reviennent la nuit. Entre 21 et 27 °C, leur développement est même rapide. Seule une source de chaleur appliquée au contact, comme la vapeur sèche d’un appareil professionnel, atteint les fentes occupées.' },
    { q: 'Peut-on être piqué en télétravail, en pleine journée ?', a: 'Oui, c’est possible, même si l’insecte sort surtout la nuit. Une personne assise longtemps près d’un lit infesté peut attirer des punaises à jeun. Examinez la mousse de la chaise, les vis sous l’assise et le tapis. Puis contrôlez le matelas tout proche, car c’est là que se trouve en général le foyer principal.' },
    { q: 'Que faire après une soirée pyjama chez un ami infesté ?', a: 'Lavez à 60 °C le pyjama, la taie et la housse du duvet, puis isolez le sac de sport dans un plastique fermé. Regardez le lit de votre enfant une fois par semaine durant un mois. Sans point noir ni insecte, tout va bien. Une image suspecte ? Envoyez-la sur WhatsApp au 07 68 07 72 19.' },
    { q: 'Puis-je vendre un lit provenant d’une chambre où il y a eu des punaises ?', a: 'Pas avant qu’il ait été traité et contrôlé. Le bois massif démonté se récupère bien, un sommier tapissier très infesté bien moins facilement. Gardez l’attestation et signalez l’historique à l’acheteur : il décidera en connaissance de cause. En attendant, laissez le meuble dans sa pièce au lieu de le stocker au garage.' },
    { q: 'Une urgence un dimanche au Perreux : que puis-je faire en attendant ?', a: 'Contactez-nous le jour où vous découvrez l’insecte, dimanche compris, au tarif habituel. D’ici la visite, fermez la porte de la chambre, éloignez le lit du mur et gardez vos habitudes de sommeil. Lavez ce qui touche la peau. N’appliquez ni aérosol ni vinaigre : ils déplacent les insectes sans toucher les œufs.' },
  ],
}
export default plus
