// Fourmis à Malakoff (92240) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : ce que l’on rapporte chez soi. Deux vide-greniers par an, des serres municipales : meuble, plante, carton, courses, que vérifier avant
// d’ouvrir la porte, et comment reconnaître les fourmis qui sont simplement venues à pied ?
// Faits sur la ville : geo.api.gouv.fr (92046 : 30 557 habitants, 2,07 km², 14 751 hab/km²) ; Insee RP 2023 (logements, types, périodes de
// construction, emménagement, statut, hôtels, hébergements) ; Wikipédia (enseigne de cabaret et tour reconstituée, commune de 1883, bâti
// hétéroclite de brique, voies ferrées qui coupent la ville, Coulée verte, îlots de l’Insee, vide-greniers de mai et d’octobre, serres
// municipales, terrains maraîchers, communes limitrophes).
// Écartés par prudence : entreprises, médias et personnes nommés, siège de l’Insee, revenus, étymologies rares, établissements de santé.
// Aucune fréquence avancée sur les fourmis transportées par des objets : la page parle de vérifications, pas de statistiques.
// Page département fourmis absente : aucun lien. Paris 14e : pas de page fourmis, cité sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92046', 'Malakoff')
const WIKI_MAL = wiki('Malakoff (Hauts-de-Seine)', 'origine du nom, commune créée en 1883, bâti hétéroclite, voies ferrées, Coulée verte, îlots de l’Insee, vide-greniers, serres municipales, anciens terrains maraîchers, communes limitrophes')
const INSEE_MAL = { label: 'Insee, dossier complet, Malakoff (92046) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92046' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'En mai puis en octobre, Malakoff déballe ses greniers sur le trottoir. On rentre avec une commode, un ficus, une caisse de vaisselle, et parfois un doute : et si des fourmis avaient fait le voyage ? La réponse est plus rassurante qu’on ne l’imagine, car elles savent très bien venir à pied. Encore faut-il distinguer l’objet suspect du trou dans la plinthe.',
  societe: {
    titre: 'Société de désinsectisation à Malakoff (92240) : fourmis rapportées ou fourmis du quartier ?',
    paras: [
      'Malakoff doit son nom à l’enseigne d’un cabaret, puis à une tour reconstituée qui évoquait la guerre de Crimée. La commune, détachée de Vanves en 1883, réunit aujourd’hui **30 557 habitants** sur **2,07 km²** (geo.api.gouv.fr). Wikipédia y décrit des constructions hétéroclites : brique, petites maisons, immeubles des années 1970 ou 1990. Les objets y circulent autant que les habitants, de cave en cour et de cour en salon.',
      'Lorsqu’une file apparaît après un achat, l’achat est accusé. Notre travail de **société de désinsectisation** commence par vérifier ce lien. Une ouvrière égarée dans un tiroir ne fonde rien toute seule : sans reine, pas de colonie. À l’inverse, un gros pot de terre peut abriter tout un nid. Entre ces deux extrêmes, la file donne la réponse, à condition de la suivre plutôt que de jeter le meuble.',
      'Nos équipes sont basées à **Saint-Maurice** et travaillent tous les jours, en soirée comme le dimanche de la brocante. D’autres insectes voyagent réellement dans un matelas ou un fauteuil d’occasion : lisez la page [punaises de lit à Malakoff](/punaises-de-lit/malakoff) avant d’en rapporter un. Nous intervenons aussi pour les [guêpes](/destruction-nid-guepes/malakoff), les [frelons](/destruction-nid-frelon/malakoff) et la [dératisation à Malakoff](/deratisation/malakoff).',
    ],
  },
  chiffres: [
    { valeur: '47,5 %', texte: 'des ménages de Malakoff vivent dans le même logement depuis dix ans ou plus, relève l’Insee. Dix années d’achats, de cadeaux et de cartons rangés « en attendant » : la cave en sait long.', source: INSEE_MAL },
    { valeur: '4 018 logements', texte: 'parmi les résidences principales datent d’avant 1946. Dans une maison ou un immeuble de cet âge, la fourmi trouve parfois son entrée sans l’aide d’aucun meuble.', source: INSEE_MAL },
    { valeur: '19 mm environ', texte: 'c’est la longueur d’une reine de fourmi charpentière. Si un insecte de cette taille sort d’un bois que vous venez d’acheter, isolez la pièce et montrez-le-nous.', source: WIKI_CAMPONOTUS },
    { valeur: '28 ans et 8 mois', texte: 'record de longévité d’une reine de fourmi noire, établi en laboratoire. Un pot habité que l’on garde sur le palier peut donc poser question un certain temps.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Malakoff : cinq chemins pour rentrer chez soi, et ce que l’on porte sous le bras',
    intro: 'Pierres-Plates, Fossés-Rouges, Sablonnières, Groux, Clos : les îlots de l’Insee portent ici de jolis noms. Des voies ferrées coupent la ville en deux, et l’on y marche aussi par des sentiers étroits. Voici cinq passages, avec chaque fois un objet que l’on pourrait y transporter et le contrôle qui va avec. Rien ne dit que ces lieux abritent des fourmis.',
    zones: [
      {
        nom: 'L’avenue Pierre-Larousse : le sac de courses',
        texte: 'Des façades claires, quelques arbres, un cycliste et, ce jour-là, deux grands échafaudages bâchés. On remonte l’avenue avec un cabas. À l’arrivée, posez-le sur la table plutôt qu’au sol, et sortez tout : la barquette de fraises qui a coulé, le paquet de sucre percé. Ce n’est pas une fourmi que vous rapportez le plus sûrement, c’est **ce qui la fera venir**. Rincez le sac et suspendez-le : il n’attirera plus personne.',
        photo: photoVille('malakoff', 'avenue-pierre-larousse.jpg', 'L’avenue Pierre-Larousse à Malakoff, avec ses immeubles, un cycliste, un passage piéton et des échafaudages bâchés de part et d’autre', 'L’**avenue Pierre-Larousse** : dans le cabas, surveillez le jus de fruit plutôt que l’insecte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Pierre_Larousse_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Le sentier du Tir : la plante en pot',
        texte: 'Un sol de brique, une rigole de pavés au milieu, de l’herbe dans les joints et un feuillage qui déborde des grilles. Difficile de passer là sans vouloir un jardin. Si vous achetez une plante, ou si un voisin vous en donne une, laissez-la quelques jours **dehors, sur une soucoupe claire**. Soulevez ensuite le pot. Des ouvrières qui entrent et sortent par le trou de drainage indiquent que la terre est habitée.',
        photo: photoVille('malakoff', 'sentier-du-tir.jpg', 'Sentier de brique à rigole centrale pavée, entre un bâtiment de brique à fenêtres grillagées et une clôture débordante de végétation, sentier du Tir à Malakoff', 'Le **sentier du Tir** : avant d’adopter une plante, on regarde sous le pot.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Tir_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'L’impasse Puzin : le meuble de récupération',
        texte: 'Un petit parking, des murs de vieille maçonnerie, un crépi clair, des herbes au pied de la façade. Le stationnement y est privé, mais votre propre cour fera aussi bien l’affaire pour décharger une commode. Retournez le meuble, sortez les tiroirs, tapez les pieds sur un carton clair et regardez ce qui tombe. Un insecte inconnu, même immobile, se garde et se photographie. **Sciure fraîche et grosse fourmi** : le meuble reste dehors le temps d’un avis.',
        photo: photoVille('malakoff', 'impasse-puzin.jpg', 'Impasse avec places de stationnement, murs anciens, façade crépie et herbes au pied du mur, impasse Puzin à Malakoff', 'L’**impasse Puzin** : une commode s’inspecte avant de monter l’escalier, pas après.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Puzin_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Le sentier des Cerisiers : la brassée du jardin',
        texte: 'Un couloir de dalles en losange, une haie de laurier d’un côté, un grillage moussu de l’autre et des feuilles mortes au sol. Du jardin, on rentre des fleurs coupées, un panier de cerises, un jouet oublié. Secouez-les **avant le seuil**. Une ou deux fourmis sur un bouquet n’ont rien d’une invasion. Une file qui suit le même chemin que vous, au ras des dalles, est une tout autre histoire et n’a besoin d’aucun porteur.',
        photo: photoVille('malakoff', 'sentier-des-cerisiers.jpg', 'Passage étroit à dalles en losange, entre une haie de laurier et un grillage couvert de mousse, avec une plaque d’égout au premier plan, sentier des Cerisiers à Malakoff', 'Le **sentier des Cerisiers** : le bouquet se secoue dehors, la file se suit jusqu’au mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Cerisiers_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Le sentier des Fossés-Rouges : le carton de déménagement',
        texte: 'Une ruelle qui tourne, un haut mur de pierre où grimpe le lierre, un garage blanc et, peint au sol, un grand 20. Au fond d’un garage, les cartons s’empilent des années durant. Celui de la cuisine contenait du riz, un reste de farine, une bouteille de sirop mal fermée. Ouvrez-le **sur place**, pas dans l’entrée. Jetez l’emballage, essuyez les bocaux et ne remontez que le contenu.',
        photo: photoVille('malakoff', 'sentier-des-fosses-rouges.jpg', 'Ruelle bitumée marquée d’un 20, entre une clôture verte, un garage blanc et un haut mur de pierre couvert de lierre, sentier des Fossés-Rouges à Malakoff', 'Le **sentier des Fossés-Rouges** : un vieux carton de cuisine se trie au garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Fosses_Rouges_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Malakoff : laquelle peut arriver avec un objet, laquelle vient par ses propres moyens ?',
    intro: 'Aucune ne cherche à voyager. Mais chacune a un type de logis, et ce logis se transporte plus ou moins bien.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Son bagage possible :** un gros pot ou un bac de terre. **Son arrivée habituelle :** à pied, depuis un jardin, une bordure ou un pied de mur. L’ouvrière est brun-noir, de 3 à 5 mm. Une colonie compte de 5 000 à 15 000 individus au fil des saisons ; un cache-pot de cuisine n’en loge évidemment pas autant qu’une pelouse. Voyez-la d’abord comme une voisine, pas comme une passagère.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Malakoff, elle passe le seuil sans attendre que vous la portiez.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Son bagage possible :** difficile à repérer, vu ses 1,5 à 2,5 mm et sa teinte jaune pâle. **Son terrain :** l’intérieur chauffé, immeuble, résidence ou hôpital, été comme hiver. Si vous la découvrez après une livraison, ne vous arrêtez pas au colis. Demandez aux voisins depuis quand ils la connaissent. L’objet a pu ne servir que de révélateur, parce qu’en le déballant vous avez enfin regardé la plinthe.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : si minuscule que l’on accuse le colis au lieu de regarder l’immeuble.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Son bagage possible :** un bois humide ou abîmé, vieux volet, traverse, bac de jardin. **Son terrain chez vous :** la même chose, déjà en place. Elle mesure 7 à 15 mm et laisse de la sciure au pied de la pièce où elle creuse. Une planche chinée doit donc être sèche et ferme sous l’ongle. Si elle s’effrite, laissez-la au vendeur : même sans fourmi, elle ne tiendra pas.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : au vide-grenier de Malakoff, un bois mou n’est jamais une bonne affaire.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Son bagage possible :** une dalle ou un pavé de récupération, avec la terre collée dessous. **Son arrivée ordinaire :** par la terrasse. Cette petite fourmi brun foncé vit sous les pelouses et entre les pierres. Brossez un lot de vieux pavés avant de le ranger, puis posez-le au jardin sans autre cérémonie. Au jardin, l’insecte est à sa place.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : des pavés de récupération se brossent avant d’entrer dans une cour.' },
      },
    ],
  },
  local: {
    titre: 'Chiner à Malakoff sans rapporter de fourmis : l’objet, la plante, le carton et le vrai coupable',
    paras: [
      '**L’objet de brocante.** Wikipédia signale deux vide-greniers annuels : l’un en mai autour de la place du 11-Novembre, l’autre en octobre boulevard de Stalingrad. Un meuble sec, vide et propre n’a rien qui retienne une colonie. Contrôlez l’arrière, les pieds et le fond des tiroirs, là où l’on range parfois un reste de bonbons. Lavez, laissez sécher, montez. L’inspection prend cinq minutes et servira aussi pour des insectes bien plus gênants que les fourmis.',
      '**La plante.** C’est le cas à prendre au sérieux, parce que la terre peut vraiment loger une fourmilière. Les serres municipales ouvrent leurs portes certains printemps, les échanges de boutures ont leurs adeptes, et l’on rentre avec un pot sous le bras. Gardez-le une semaine dehors ou sur un rebord. Si des ouvrières y circulent chaque jour, **rempotez au-dessus d’une bâche** ou demandez-nous conseil avant de le poser près de l’évier.',
      '**Le carton.** Il ne nourrit pas les fourmis, mais ce qu’il contient, si. Un emballage de livraison plié dès l’ouverture ne pose aucun problème. Celui qui dort à la cave depuis un déménagement, avec un fond de céréales, mérite d’être vidé. Presque la moitié des ménages de la commune sont installés depuis dix ans au moins : c’est le moment ou jamais d’ouvrir les boîtes du haut.',
      '**Le vrai coupable.** Dans une ville où des habitations anciennes voisinent avec des immeubles plus récents, un joint creusé, un passage de tuyau ou un bas de porte suffisent. Une coïncidence avec un achat peut tromper n’importe qui. Faites l’essai : sortez l’objet et observez la file. **Si elle continue sans lui, il était innocent.** Pour comprendre pourquoi une ouvrière isolée ne peut pas recréer une colonie, voyez [comment les fourmis se reproduisent](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Malakoff (92240) : l’objet mis de côté, la piste remontée',
    etapes: [
      { t: 'Raconter la dernière semaine', x: 'Achat, livraison, retour de vacances, plante offerte : dites-nous ce qui est entré, et quand la file est apparue. Joignez une photo de l’insecte. Le devis est offert, dès **120 € TTC** pour un appartement et établi au cas par cas pour une maison, une cour ou un local ([nos tarifs](/tarifs/fourmis)).' },
      { t: 'Séparer le suspect du décor', x: 'Le technicien examine l’objet, puis l’oublie un instant. Il identifie la fourmi et suit les ouvrières jusqu’à l’endroit où elles disparaissent. Pot, plancher ou mur : à ce stade, le doute est en général levé.' },
      { t: 'Traiter la colonie, où qu’elle soit', x: 'Un **gel professionnel** choisi pour l’espèce est disposé près de la piste ; les ouvrières le portent au nid et à la reine. Un pot habité ou une boiserie creusée peuvent recevoir un traitement ciblé. Le **Certibiocide** est détenu par chaque intervenant.' },
      { t: 'Refermer derrière elles', x: 'En général, vous voyez la différence sous **48 h** ; éteindre la colonie peut prendre plusieurs semaines. Nous contrôlons, repassons si besoin, calfeutrons les entrées et remettons une attestation. Les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Malakoff (92240) : cinq situations types, cinq objets sur le banc des accusés',
    cas: [
      { t: 'La commode du dimanche : acquittée', x: 'Situation type : meuble acheté le matin, file le soir. Les ouvrières passent derrière la commode et rejoignent un trou de tuyau. Le meuble a seulement été poussé devant leur route habituelle. On le déplace de vingt centimètres, on traite la piste, on bouche plus tard.' },
      { t: 'Le citronnier du salon : coupable', x: 'Situation type : un bac rentré pour l’hiver, et des fourmis noires en décembre autour de la télévision. En soulevant la motte, on voit la terre bouger. La colonie habite le bac. Il repart dehors ou reçoit un traitement ciblé ; le reste du logement n’a rien.' },
      { t: 'La planche de récupération : à refuser', x: 'Situation type : une étagère faite d’un vieux volet, et de la sciure sur les livres du dessous. Une grosse fourmi sort d’une fente. L’exterminateur isole la planche, vérifie les boiseries autour et conseille de ne pas la remettre en place, même repeinte.' },
      { t: 'Le colis alimentaire : complice', x: 'Situation type : une caisse de fruits posée à même le sol d’une entrée, la porte donnant sur une cour. Aucune fourmi dans la caisse au départ, une centaine le lendemain. Elle n’a pas apporté la colonie, elle l’a invitée. Rangement, appât, bas de porte.' },
      { t: 'La valise de retour : hors de cause', x: 'Situation type : de minuscules fourmis jaunes dans une chambre, au retour d’un voyage. On soupçonne les bagages. Le voisin du dessous en voit depuis des mois. La pharaon vit dans l’immeuble chauffé, et le traitement doit se discuter avec le gestionnaire.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en location à Malakoff : « c’est votre meuble », « c’est votre mur », qui a raison ?',
    paras: [
      'La dispute est classique. Le locataire montre la plinthe, le propriétaire montre la brocante. Le droit part d’un principe simple : l’article 6 de la loi du 6 juillet 1989 demande au **bailleur** un logement décent, et service-public.fr y inclut l’absence d’animaux nuisibles. Une file qui sort d’une cloison ou d’un seuil disjoint se rattache au bâtiment. Datez vos photos et décrivez son trajet sans l’interpréter.',
      'Si la colonie se trouve réellement dans un pot ou un meuble apporté par l’occupant, il est logique qu’il s’en charge. L’attestation d’intervention peut alors être utile aux deux parties, car elle indique les zones traitées. En cas de désaccord, l’**ADIL** répond gratuitement, et le conciliateur de justice peut réunir tout le monde autour d’une table.',
      'À Malakoff, deux ménages sur trois environ sont locataires, dont 6 177 en logement HLM loué vide, selon l’Insee. Le gestionnaire doit être averti si la cage d’escalier, la cave ou une gaine sont touchées. La désinsectisation des parties communes compte parmi les charges récupérables. Voir aussi [location et copropriété : qui paie les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour traiter des fourmis à Malakoff ?', a: 'Prévoyez **120 € TTC** au minimum pour un appartement. Maison, cour, atelier ou commerce sont chiffrés gratuitement, sur description et photos. Si la colonie se limite à un bac de terre, dites-le : cela change le traitement à prévoir.' },
    { q: 'Peut-on rapporter des fourmis d’un vide-grenier de Malakoff ?', a: 'Oui, quelques ouvrières peuvent se trouver sur un objet, mais une colonie sans reine n’a pas d’avenir. Ce sont surtout les pots de terre et les bois abîmés qui méritent votre attention. Un meuble sec et nettoyé n’appelle qu’un contrôle rapide, tiroirs sortis et pieds tapés sur un carton clair.' },
    { q: 'Faut-il jeter un meuble dans lequel j’ai trouvé des fourmis ?', a: 'Non, pas sur cette seule découverte. Éloignez-le, videz-le et regardez si la file continue sans lui. Le jeter ne servirait à rien si le nid est dans le mur. Un bois friable avec de la sciure fait exception : isolez-le et demandez un avis avant de le garder.' },
    { q: 'Je rapporte une plante des serres ou d’un voisin : comment la contrôler ?', a: 'Placez le pot sur une assiette claire, dehors, et observez-le quelques jours. Soulevez-le le soir. Des ouvrières au trou de drainage indiquent un nid ou un passage. Une plante sans fourmi au bout d’une semaine peut rejoindre le salon sans crainte particulière.' },
    { q: 'Ma maison de brique de Malakoff est ancienne : est-elle plus exposée ?', a: 'Elle peut offrir davantage de fentes, sans que ce soit une fatalité. Regardez les joints du soubassement, les seuils usés et les grilles d’aération de la cave. Une maçonnerie entretenue résiste très bien. Nous cherchons un point d’entrée précis, pas un âge sur un acte de vente.' },
    { q: 'Je vis le long de la Coulée verte à Malakoff : dois-je me méfier ?', a: 'Méfiez-vous surtout du bas de votre porte-fenêtre. La promenade, comme tout espace planté, accueille des fourmis qui y ont leur utilité. L’université du Kentucky conseille de ne traiter que celles qui entrent ou abîment. Une branche contre la façade se taille, une pelouse publique se laisse tranquille.' },
    { q: 'Les voies ferrées qui coupent Malakoff amènent-elles des fourmis ?', a: 'Nous n’avons aucun élément pour l’affirmer. Un talus est un espace comme un autre pour des insectes du sol. Ce qui vous concerne commence à votre clôture : végétation contre le mur, dalle disjointe, tuyau mal entouré. Le bruit des trains, lui, ne nous aide pas à trouver le nid.' },
    { q: 'Mon ancien atelier est devenu un logement : que vérifier ?', a: 'Vérifiez les grandes ouvertures et les réseaux ajoutés. Une porte d’atelier ferme rarement comme une porte de maison, et chaque tuyau posé lors de la transformation a demandé un trou. Prenez une lampe et faites le tour au ras du sol. Montrez-nous ensuite ce qui laisse passer le jour.' },
    { q: 'Je garde des cartons à la cave : attirent-ils les fourmis ?', a: 'Le carton seul, non. Les restes de nourriture, le sirop et les graines pour oiseaux, oui. Remplacez les emballages de cuisine par des boîtes à couvercle et surélevez le reste. En copropriété, signalez aussi une file dans le couloir commun : elle ne s’arrête pas à votre porte de cave.' },
    { q: 'Des fourmis sont apparues juste après une livraison : coïncidence ?', a: 'Possible, et il est facile de le vérifier. Sortez le colis et regardez le lendemain si la file existe toujours. Notez par où elle entre. Une livraison laisse la porte ouverte plus longtemps, déplace un meuble, fait tomber des miettes : voilà trois occasions de remarquer ce qui était déjà là.' },
    { q: 'Le congélateur ou le grand froid tuent-ils les fourmis d’un objet ?', a: 'Nous ne vous le conseillons pas comme méthode contre les fourmis. Il est plus simple de brosser l’objet dehors et de le laver. Si un nid se trouve à l’intérieur, bois creusé ou motte de terre, une photo nous permettra de vous dire si un traitement se justifie ou s’il vaut mieux se séparer de la pièce.' },
    { q: 'Puis-je asperger d’insecticide tout ce que je rapporte ?', a: 'Non, c’est inutile et peu agréable à vivre ensuite. L’université de Californie rappelle que les pulvérisations tuent les ouvrières visibles sans atteindre le nid. Un tissu, une huche à pain ou un jouet n’ont rien à gagner à être traités. Une inspection et un nettoyage font mieux.' },
    { q: 'Un fumigène dans la cave réglerait-il la question une fois pour toutes ?', a: 'Non, l’université du Kentucky explique que ces diffuseurs n’atteignent pas les insectes cachés. Dans une cave encombrée, les cachettes ne manquent pas. Videz, triez, éclairez : vous verrez alors si une piste existe. S’il y en a une, un appât au bon endroit fera davantage qu’une fumée.' },
    { q: 'Combien de temps garder un objet à l’écart ?', a: 'Une semaine d’observation donne une bonne idée. Si aucune fourmi n’en sort et que rien ne circule autour, il peut entrer. Après un traitement de l’objet par nos soins, suivez l’indication du technicien. La colonie d’un pot, comme toute autre, peut demander plusieurs semaines avant de s’éteindre.' },
    { q: 'Que deviennent les fourmis quand on sort le pot où elles vivent ?', a: 'Celles qui étaient restées dans la pièce n’ont plus de reine à nourrir, si celle-ci est partie avec la terre. Un traitement de toute la maison serait excessif. Nettoyez la soucoupe et surveillez l’emplacement quelques jours. Si une file se reforme malgré l’absence du pot, il y avait une autre adresse.' },
    { q: 'Êtes-vous joignables en urgence le week-end d’une brocante ?', a: 'Oui, le samedi et le dimanche comme les autres jours, au **07 68 07 72 19**. Précisez si un enfant dort dans la pièce, si un commerce est concerné ou si des insectes ailés sortent d’un bois. Nous vous dirons quoi isoler et vous proposerons un créneau.' },
    { q: 'La garantie d’un an tient-elle si j’apporte ensuite une plante infestée ?', a: 'La garantie couvre les fourmis qui reviennent dans les zones traitées. Une colonie toute neuve, arrivée dans un bac et installée ailleurs, constitue une autre situation. Appelez-nous dans les deux cas : le technicien comparera l’espèce et l’endroit avant de vous dire ce qui s’applique.' },
    { q: 'Traitez-vous aussi à Vanves, Montrouge ou Châtillon ?', a: 'Oui, ainsi que dans les autres communes limitrophes : [Vanves](/fourmis/vanves), [Montrouge](/fourmis/montrouge), [Châtillon](/fourmis/chatillon) et [Clamart](/fourmis/clamart). Le 14e arrondissement de Paris commence de l’autre côté du périphérique, et nous nous y rendons également.' },
    { q: 'Comment être sûr que l’insecte trouvé dans mon meuble est une fourmi ?', a: 'Isolez-le sous un verre et photographiez-le de près. Notre outil [identifier un nuisible](/identifier-nuisible) vous guide, et la page [espèces de fourmis](/fourmis) permet de comparer. Un petit insecte brun et plat trouvé dans une literie ou un fauteuil doit être montré sans tarder : ce n’est pas le même problème.' },
    { q: 'Le technicien inspecte-t-il les meubles et les plantes pendant sa visite ?', a: 'Oui, s’ils se trouvent sur le trajet des fourmis ou si vous avez un doute. Montrez-lui ce qui est entré depuis peu, y compris ce que vous avez déjà mis à la cave. Le reste de la visite est décrit sur notre page [traitement des fourmis](/services/fourmis).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_MAL,
    WIKI_MAL,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Malakoff (92240) : 7 réflexes entre le trottoir et le salon',
      points: [
        '**Un meuble sec** se contrôle en cinq minutes, tiroirs sortis.',
        '**Une plante** se garde quelques jours dehors avant d’entrer.',
        '**Un bois mou** avec de la sciure reste chez le vendeur.',
        '**Une file** qui continue sans l’objet vient de la maison ou du jardin.',
        '**Le traitement** passe par un gel rapporté à la reine, pas par une bombe.',
        '**Le coût** : dès 120 € TTC l’appartement, devis gratuit ([voir les tarifs](/tarifs/fourmis)).',
        '**La suite** : un an de garantie sur les zones traitées et une attestation.',
      ],
    },
    barometre: 'Personne, à notre connaissance, ne mesure combien de fourmis voyagent dans des meubles : nous ne donnons donc aucun pourcentage. Ce qui est chiffré sur cette page l’est par l’Insee pour les logements de Malakoff, par des universités ou des encyclopédies pour les insectes. Toutes les références sont listées plus bas.',
    interventionNote: 'L’objet est innocent et la file va droit au sucrier ? Notre article [chasser les fourmis de la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) prend le relais. Et si des insectes ailés sortent d’un vieux bois, lisez [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).',
    methodes: {
      titre: 'Traitement anti-fourmis à Malakoff : traiter la colonie, sauver la commode',
      intro: 'Un bon traitement évite deux gâchis : jeter un objet sain, et laisser une reine en place.',
      items: [
        { t: 'L’épreuve de la mise à l’écart', x: 'On éloigne l’objet, on regarde la file. Ce test gratuit oriente le traitement mieux qu’une longue discussion.' },
        { t: 'Le gel sur la piste', x: 'Si la colonie est dans le bâtiment ou au jardin, l’appât est posé à couvert, près du passage. Les ouvrières se chargent de le distribuer.' },
        { t: 'Le geste ciblé', x: 'Un bac habité, une planche creusée : le technicien peut agir directement sur l’élément concerné. L’élimination de la colonie est alors plus rapide.' },
        { t: 'Le calfeutrage', x: 'Vient ensuite la fermeture des entrées. L’université du Kentucky insiste sur les seuils, les fenêtres et le pourtour des câbles et des tuyaux.' },
        { t: 'Le tri plutôt que le spray', x: 'Vider une cave, laver un tiroir, remplacer un carton : ces gestes sans produit retirent aux fourmis une bonne raison de rester.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Malakoff : ce que notre passage vous évite de jeter, de repeindre ou de regretter',
      items: [
        { t: 'Un meuble au rebut', x: 'Nous regardons s’il est vraiment en cause avant de vous conseiller de vous en séparer.' },
        { t: 'Un achat inutile', x: 'Trois appâts choisis au hasard peuvent tous manquer leur cible. Un traitement se règle sur une espèce identifiée.' },
        { t: 'Une dispute', x: 'L’attestation décrit l’intervention. Elle ne prend pas parti, mais elle donne une base commune au locataire et au bailleur.' },
        { t: 'Une mauvaise surprise', x: 'Le devis est écrit, gratuit, accepté ou refusé avant que nous montions l’escalier.' },
        { t: 'Un produit mal employé', x: 'Techniciens titulaires du Certibiocide, petites quantités, emplacements montrés à la fin.' },
        { t: 'Les regards', x: 'Véhicule sans marquage si vous le souhaitez : vos voisins ne verront qu’une camionnette ordinaire.' },
      ],
    },
    attente: {
      titre: 'Avant le technicien à Malakoff : mettre l’objet en quarantaine, laisser la file au travail',
      faire: [
        'Isoler l’**objet suspect** sur un balcon, une cour ou un drap clair.',
        'Regarder **24 heures plus tard** si la file existe encore.',
        'Retrouver la **date** d’achat ou de livraison.',
        'Enfermer les aliments du **dernier carton** dans des bocaux.',
        'Garder un spécimen dans un **pot à couvercle**.',
      ],
      eviter: [
        'Déposer le meuble **sur le trottoir** : quelqu’un d’autre le prendrait.',
        'Passer un **insecticide** sur un berceau ou une literie d’occasion.',
        'Vider la **terre du pot** dans l’évier ou dans la cour commune.',
        'Accuser le **vendeur** avant d’avoir suivi la piste.',
        'Laver le **trajet** des fourmis juste avant notre arrivée.',
      ],
      note: 'Si l’objet est déjà monté, ne le redescendez pas en le traînant dans tout l’immeuble. Emballez-le dans un drap, laissez-le près de la porte et attendez l’avis du technicien sur le traitement à faire.',
    },
    tarifsIntro: 'À Malakoff, le prix varie avec l’espèce, le nombre de pièces et l’endroit où se cache la colonie : un pot, un mur, une cour. Comptez dès 120 € TTC pour un appartement. Les maisons, ateliers, commerces et immeubles font l’objet d’un devis gratuit.',
    garantie: {
      titre: 'Fourmis de retour à Malakoff : même endroit, même traitement, un an de garantie',
      paras: [
        'Une ouvrière reparaît sur la plinthe que nous avons traitée ? Attendez de voir si d’autres la suivent, puis téléphonez. Pendant douze mois, un retour dans une zone traitée nous fait revenir. Gardez l’attestation dans le tiroir où vous rangez vos garanties d’électroménager, vous la retrouverez.',
        'Dites-nous aussi ce qui est entré entre-temps. Un nouveau bac, une bibliothèque, des bûches : l’information n’annule rien, elle évite de chercher au mauvais endroit. Si la colonie est nouvelle et logée ailleurs, nous vous présenterons un autre devis, que vous pourrez refuser.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, ateliers et immeubles de Malakoff : contrôler ce qui franchit la porte',
      intro: 'Dans une entreprise, les cartons entrent toute la semaine, et chacun les ouvre où il peut. Un point de déballage bien tenu vaut déjà une mesure de prévention.',
      items: [
        { t: 'Restaurants, primeurs et boulangeries', x: 'Déballez loin de la réserve, évacuez les cagettes, surveillez le sol. Nous traitons hors service ; l’attestation se range avec les pièces demandées au titre du règlement (CE) 852/2004.' },
        { t: 'Hôtels et résidences de tourisme', x: 'L’Insee recense ici six hôtels, 373 chambres et deux résidences de tourisme de 358 places. Un bagage passe, une piste reste : examinez le mur avant d’incriminer un client.' },
        { t: 'Bureaux et ateliers', x: 'Plantes louées, distributeur, palettes : trois arrivées à surveiller. Le technicien peut passer lorsque les machines sont à l’arrêt.' },
        { t: 'Bailleurs, syndics et foyers', x: 'Un local à encombrants débarrassé régulièrement évite que meubles, terreau et restes de repas cohabitent. Le traitement des parties communes se décide ensuite sur un constat clair.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Malakoff : un sas de cinq gestes à l’entrée de la maison',
      items: [
        { t: 'Un coin pour déballer', x: 'Une table près de la porte, un sac pour les emballages. Rien n’atteint la cuisine sans avoir été ouvert.' },
        { t: 'Un vaporisateur d’eau savonneuse', x: 'Pour nettoyer un pied de meuble ou un cache-pot. À garder loin d’une piste que l’on veut faire traiter.' },
        { t: 'Une brosse dure', x: 'Pavés, jardinières, outils : la terre collée reste au jardin, avec ses habitantes.' },
        { t: 'Un bas de porte neuf', x: 'La plus utile des emplettes. Il arrête celles qui n’ont jamais eu besoin de votre brocante pour entrer.' },
        { t: 'Un tri annuel', x: 'Avant le vide-grenier d’octobre, descendez à la cave et videz trois cartons. Vous gagnerez de la place, et un stand bien garni.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Malakoff (92240) : quand l’objet est dans la chambre et la file aussi',
      paras: [
        'Un lit d’enfant acheté la veille et des fourmis dessus, une boutique qui ouvre demain avec une réserve touchée, des ailées qui jaillissent d’une vieille poutre : voilà des **urgences** que l’on nous signale au **07 68 07 72 19**, tous les jours et en soirée. Nous vous donnons le premier créneau possible.',
        'Sortez l’objet de la chambre, changez les draps, laissez la file tranquille là où elle ne gêne personne. L’**exterminateur** en aura besoin pour remonter jusqu’au nid. Et gardez le ticket ou le nom du vendeur, on ne sait jamais.',
      ],
    },
    mairieNote: 'La mairie de Malakoff n’a pas à être prévenue pour des fourmis dans un meuble ou une cuisine. Dans un logement loué, écrivez au bailleur ou au syndic. Si l’immeuble se dégrade et que personne ne répond, demandez en mairie quel service peut vous aider.',
  },
}

export default fiche
