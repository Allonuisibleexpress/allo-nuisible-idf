// Puces à Savigny-sur-Orge (91600), refonte du 24/12/2026. Fil de la page : un pavillon, plusieurs animaux, le mois d’une famille.
// Faits : geo.api (91589), Insee RP 2023 (8 833 maisons sur 17 656 logements, 5 211 résidences principales de 5 pièces ou plus,
// 51,4 % de ménages installés depuis 10 ans ou plus, 62,4 % de propriétaires, 4 972 couples avec enfants, aucun hôtel), Wikipédia
// (quartiers, Orge, Yvette, coteaux). Limitrophes avec page puces : Athis-Mons, Viry-Châtillon.
// Écartés : châteaux et familles, chiffres de logements 2018, emplacement exact des maisons photographiées, établissement scolaire nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91589', 'Savigny-sur-Orge')
const WIKI_VILLE = wiki('Savigny-sur-Orge', 'quartiers, coteaux, Orge et Yvette, gare, communes limitrophes')
const INSEE_SAV = { label: 'Insee, dossier complet, Savigny-sur-Orge (91589) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91589' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Deux chats, un chien, trois enfants, et un aspirateur que chacun croit avoir vu passer la veille. Dans une maison bien remplie, les puces profitent surtout du manque d’organisation. Voici, pour les familles de Savigny-sur-Orge, un planning d’un mois : qui fait quoi, quel jour, et à quel moment nous entrons en scène.',
  societe: {
    titre: 'Société de désinsectisation à Savigny-sur-Orge (91600) : les puces des familles à plusieurs animaux',
    paras: [
      'À Savigny-sur-Orge, un logement sur deux est une maison : **8 833** sur 17 656, d’après le recensement de 2023. On y vit longtemps, on y élève des enfants, et la gamelle posée dans la cuisine n’est pas toujours la seule. Avec plusieurs animaux, une question simple devient compliquée. Lequel a rapporté les puces ? La réponse intéresse moins qu’on ne le croit, car au moment où l’on s’en aperçoit, tous dorment déjà sur des tissus où des œufs sont tombés.',
      'Plus de **90 %** des puces prélevées sur les chiens et les chats appartiennent à la puce du chat. Le chien du salon et la chatte du premier étage partagent donc le même problème, et l’oublier sur l’un revient à l’entretenir chez l’autre. Nous avons construit cette page autour d’une idée pratique : tous les animaux, toutes les pièces où ils dorment et tous les membres de la famille sur un même calendrier.',
      'Notre **société de désinsectisation** vient de Saint-Maurice, avec des techniciens **Certibiocide**, en semaine, le soir, le samedi et le dimanche. Le devis est gratuit et peut partir d’une photo du salon. Si l’insecte trouvé ne saute pas, s’il est ovale et plutôt aplati de haut en bas, il s’agit peut-être d’autre chose : voyez [punaises de lit à Savigny-sur-Orge](/punaises-de-lit/savigny-sur-orge).',
    ],
  },
  chiffres: [
    { valeur: '5 211', texte: 'résidences principales saviniennes ont cinq pièces ou davantage, soit une sur trois (33,0 %, Insee 2023). Plus il y a de pièces, plus un planning écrit rend service. Le chiffre ne renseigne évidemment pas sur la présence de puces.', source: INSEE_SAV },
    { valeur: '51,4 %', texte: 'des ménages de la commune occupent leur logement depuis au moins dix ans. Dans une maison de famille, plusieurs générations de chats et de chiens ont pu se succéder sur le même tapis.', source: INSEE_SAV },
    { valeur: '1 000 à 2 000', texte: 'œufs peuvent être pondus par une seule puce femelle au cours de sa vie. Avec trois animaux dans la maison, attendre « de voir » n’est pas un bon calcul.', source: WIKI_FELIS },
    { valeur: '4 semaines', texte: 'c’est le repère donné par l’université du Kentucky : au-delà, si l’activité continue après un traitement, il peut être nécessaire de recommencer. Notre planning d’un mois part de là.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Savigny-sur-Orge (91600) : cinq cadres de vie, cinq plannings de famille',
    intro: 'Un pavillon du Plateau et un appartement de Grand-Vaux n’accueillent ni les mêmes animaux ni les mêmes corvées. Pour chaque cadre, nous indiquons la tâche que l’on oublie le plus facilement. Les lieux sont choisis pour leur habitat, pas parce qu’on y aurait signalé des puces.',
    zones: [
      {
        nom: 'Le Plateau et les Cherchefeuilles, côté pavillons',
        texte: 'Ces deux quartiers sont le domaine du pavillon. Imaginez un chien qui dort dans l’entrée, un chat qui choisit le fauteuil, un second qui ne quitte pas la chambre de l’aînée. Trois couchages, donc trois lessives à **60 °C** et trois endroits à aspirer. La tâche oubliée ? Le coffre de la banquette où l’on range les vieilles couvertures des animaux. Mettez-les au lavage avec les autres, ou jetez-les dans un sac fermé. Un tissu oublié au fond d’un meuble suffit à rendre votre grand ménage incomplet.',
        photo: photoVille('savigny-sur-orge', 'maison-meuliere.jpg', 'Maison de meulière à une fenêtre d’étage, porte de bois et grille bleue encadrée d’arbres, vue depuis la rue', 'Une **maison de meulière savinienne** : quand trois animaux y ont chacun leur coin, il faut trois lignes sur le planning, pas une.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_027.jpg'),
      },
      {
        nom: 'Le centre-ville et les coteaux',
        texte: 'Le terrain descend vers l’Orge et les demeures y prennent de la hauteur. Une grande villa, partagée entre les parents, les enfants et parfois une grand-mère, complique la communication : chacun a son étage et son animal préféré. Nommez une personne par niveau. Elle vérifie que les sols sont dégagés, que le linge est descendu dans un sac et que la porte restera ouverte le jour du passage. La tâche oubliée est ici la chambre de la grand-mère, que l’on n’ose pas déranger alors que le chat y passe toutes ses journées.',
        photo: photoVille('savigny-sur-orge', 'villa-tourelle.jpg', 'Grande villa de meulière et de brique à pignon de bois découpé, lucarnes et tourelle pointue', 'Une **villa à tourelle** : dans une grande maison, une personne responsable par étage évite qu’une chambre soit laissée de côté.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_101.jpg'),
      },
      {
        nom: 'Grand-Vaux, en appartement',
        texte: 'Barres et tours ont été bâties dans la boucle de l’Yvette. En appartement, le planning tient sur une demi-page, mais il doit compter les visites. Le chien de la grande sœur vient le mercredi, le chat des voisins entre dès que la porte s’ouvre. Ces animaux de passage ne figurent sur aucune liste, voilà la tâche oubliée. Prévenez leurs propriétaires. Si vous n’avez pas d’animal du tout et que des rongeurs ont été vus en cave, parlez-en au gardien et consultez [dératisation à Savigny-sur-Orge](/deratisation/savigny-sur-orge).',
        photo: photoVille('savigny-sur-orge', 'grand-vaux.jpg', 'Longue façade d’immeuble à droite, grands arbres à gauche et tour aux tons vert et jaune au fond', '**Grand-Vaux**, rue Paul-Gauguin : en immeuble, inscrivez aussi sur la liste le chien ou le chat qui vient seulement en visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Paul_Gauguin_-_Savigny-sur-Orge_(FR91)_-_2024-04-17_-_2.jpg'),
      },
      {
        nom: 'La voie verte de l’Orge et la sortie du chien',
        texte: 'Un chemin clair, de grandes prairies, le tramway au loin : l’endroit donne envie de laisser courir le chien. Le sol dégagé et ensoleillé n’attire guère les jeunes puces, qui s’y dessèchent. Le contact avec un autre animal, lui, peut suffire. Désignez dans la famille un **responsable du retour** : il essuie l’animal avec une serviette réservée, regarde la base de la queue et le cou, puis met la serviette au sale. Deux minutes, tous les soirs du mois, et l’on repère un problème avant qu’il n’atteigne le canapé.',
        photo: photoVille('savigny-sur-orge', 'voie-verte.jpg', 'Chemin sablé en courbe où marche une personne de dos, prairies de part et d’autre, tramway et immeubles à l’horizon', 'La **voie verte de l’Orge** : au retour, une serviette dédiée et un coup d’œil dans le pelage font partie de la promenade.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_de_l%27Orge_%C3%A0_Savigny._Tramway_T_12_en_arri%C3%A8re-plan.jpg'),
      },
      {
        nom: 'De jardin en jardin, vers Champagne et la Voie Verte',
        texte: 'Une palissade arrête un ballon, rarement un chat. Quand les jardins se touchent, le vôtre reçoit des visiteurs, et vos chats sont les visiteurs de quelqu’un d’autre. Cherchez les endroits ombragés et abrités où un animal peut dormir : dessous d’une cabane, tas de coussins, niche inoccupée depuis la mort du vieux chien. C’est cette **niche vide** que l’on oublie. Démontez-la ou lavez son tapis, et demandez à l’aîné de vérifier l’abri une fois par semaine pendant le mois.',
        photo: photoVille('savigny-sur-orge', 'palissade-bois.jpg', 'Clôture de lattes de bois grises et vieillies, reliées par des fils de fer et couvertes de mousse', 'Une **palissade savinienne** : elle sépare deux jardins, mais pas les chats qui passent de l’un à l’autre avec leurs puces.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_034.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Savigny-sur-Orge : ce que chaque membre de la famille peut repérer',
    intro: 'Tout le monde ne voit pas la même chose. Les adultes regardent le canapé, les enfants le tapis, l’aïeule ses chevilles. En réunissant les observations, on comprend vite où en est l’infestation.',
    items: [
      {
        nom: 'Pour celui qui brosse les animaux : la puce adulte',
        texte: 'Passez un peigne fin sur le dos, à la base de la queue et sous le collier. Une puce adulte mesure **1 à 3 mm**, brille un peu, court entre les poils plus qu’elle ne marche dessus. Faites tous les animaux le même soir, avec une feuille blanche par animal et son prénom dessus. Le vétérinaire appréciera ce relevé, et il montrera peut-être que celui que l’on soupçonnait n’est pas le plus porteur.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : elle vit aussi bien sur le chien que sur les chats d’un pavillon savinien.' },
      },
      {
        nom: 'Pour les enfants à quatre pattes : la larve',
        texte: 'Ils jouent au sol et voient ce que personne ne regarde. Ne leur demandez pas de chercher des larves, mais écoutez-les. Si l’un d’eux signale « un petit ver blanc » près du panier, prenez une photo. La larve de puce est pâle, fine, sans pattes, et s’enfonce dans les fibres. Sur cent puces d’une même population, à peu près **trente-cinq** en sont à ce stade. Changez l’aire de jeu de pièce le temps du traitement.',
        photo: { ...PH_LARVE, legende: 'Une **larve** très agrandie : dans la vraie vie, elle ressemble à un bout de fil perdu dans le tapis du salon.' },
      },
      {
        nom: 'Pour celui qui pousse les meubles : le cocon',
        texte: 'Le jour où l’on déplace le canapé, regardez la plinthe avant de passer l’aspirateur. De minuscules grains poussiéreux, collés au mur, peuvent être des cocons. Ils ne comptent que pour **10 %** environ de l’ensemble, mais ce sont eux qui libèrent des puces après notre visite. D’où les deux semaines d’aspirateur au milieu du planning : elles ne sont pas là pour faire joli.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** découverts derrière un meuble : photographiez-les, puis aspirez la plinthe sur toute sa longueur.' },
      },
      {
        nom: 'Pour toute la famille : la piqûre',
        texte: 'Accrochez une silhouette dessinée au mur de la cuisine et cochez l’endroit de chaque bouton, avec la date. Des marques rouges groupées aux chevilles plaident pour la puce. Des boutons sur les bras découverts, au réveil, invitent à vérifier d’autres pistes. L’article [punaise, puce ou moustique ?](/blog/piqures-punaise-puce-ou-moustique-difference) aide à faire le tri. Un enfant qui réagit fort doit voir un médecin, sans attendre la fin du mois.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres rapprochées** : notez-les par personne et par jour, elles doivent diminuer d’une semaine à l’autre.' },
      },
    ],
  },
  local: {
    titre: 'Un mois pour sortir des puces à Savigny-sur-Orge : le planning d’une famille avec trois animaux',
    paras: [
      'Prenons une famille imaginaire du Plateau : deux parents, trois enfants, un chien et deux chats. **Semaine 1, on s’organise.** Le lundi soir, réunion de cinq minutes et partage des rôles. Un parent appelle le vétérinaire pour les trois animaux, l’autre nous envoie les photos. Les enfants ramassent tout ce qui traîne au sol et sous les lits. Le week-end sert aux lessives. Un détail compte : chaque animal garde son coin habituel, car le déplacer sème des œufs ailleurs.',
      '**Semaine 2, on traite.** La date du rendez-vous commande toutes les autres, et ce découpage n’est qu’un exemple à ajuster. La veille, aspirateur dans chaque pièce, sac dehors, aquarium couvert. Le matin même, les animaux partent dans leurs caisses avec un parent. L’autre reste pour ouvrir au technicien et répondre à ses questions. En rentrant, une fois les sols secs et la maison aérée, chacun retrouve sa place, l’animal sur un couchage propre. Le planning de l’aspirateur commence dès le lendemain, avec un nom par jour.',
      '**Semaine 3, on tient bon.** C’est la plus ingrate. Des puces se montrent encore, un enfant se gratte, quelqu’un soupire que cela n’a servi à rien. Or des adultes sortent de leurs cocons pendant environ deux semaines, et le régulateur de croissance s’occupe des stades plus jeunes. On continue donc d’aspirer tous les jours ou un jour sur deux : parent, aînée, parent, cadet pour les pièces faciles. Le sac part à la poubelle extérieure à chaque fois. On coche, on ne discute pas.',
      '**Semaine 4, on vérifie.** Tour de la maison en chaussettes blanches, le même jour, dans le même ordre. Peigne sur chaque animal, feuille blanche dessous. Comparez avec la première semaine : si les croix ont presque disparu, gardez un aspirateur hebdomadaire et les rendez-vous du vétérinaire. Si rien n’a bougé quatre semaines après le traitement, nous devons en parler. Il manque peut-être une ligne au planning : la chatte de la voisine, le panier du garage, la maison des cousins où le chien passe ses mercredis.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Savigny-sur-Orge (91600) : notre place dans votre planning',
    etapes: [
      { t: 'Une liste d’animaux complète', x: 'Au premier contact, par téléphone ou WhatsApp au **07 68 07 72 19**, dites-nous combien d’animaux vivent chez vous, leur espèce et l’endroit où chacun dort. Ajoutez ceux qui viennent en visite. Pour une maison, nous préparons un devis gratuit ; un appartement est traité **dès 120 € TTC** (détails sur [les prix d’une désinsectisation puces](/tarifs/puces)).' },
      { t: 'Un tour des couchages', x: 'Le technicien se rend d’abord là où dorment les bêtes : paniers, fauteuils, lits, buanderie. Il examine ensuite les plinthes, les fentes du parquet, les tapis, et si besoin les combles, la cave ou l’abri de jardin. Un enfant sait parfois mieux qu’un parent où le chat disparaît l’après-midi ; sa réponse nous intéresse.' },
      { t: 'Un traitement pour toutes les pièces à risque', x: 'Un **insecticide professionnel** et son **régulateur de croissance** sont déposés sur les sols et les textiles concernés, le même jour, pour ne pas laisser une pièce servir de refuge. La **vapeur sèche** complète sur le canapé, les coussins et les matelas. Les animaux, eux, relèvent du vétérinaire, qui choisit pour chaque espèce.' },
      { t: 'Le relais à la famille', x: 'Nous vous laissons les consignes : heure de retour, aspirateur quotidien ou un jour sur deux, couchages lavés. Collez-les à côté du planning. Un second passage intervient si besoin, pendant l’année de garantie.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Savigny-sur-Orge (91600) : cinq familles types et l’erreur à corriger',
    cas: [
      { t: 'Famille type A : un animal sur trois est allé chez le vétérinaire', x: 'Le chien se grattait, il a été traité. Les deux chats semblaient tranquilles, on les a laissés. Quelques semaines plus tard, tout recommence. L’erreur se lit dans la liste : deux lignes vides. Tous les animaux passent chez le vétérinaire à la même période, puis nous intervenons dans la maison, chats compris dans le calcul des pièces.' },
      { t: 'Famille type B : la garde alternée', x: 'Les enfants vivent une semaine chez chaque parent, le lapin et les doudous aussi. Un foyer a des puces, l’autre se demande d’où viennent ses piqûres. Il faut deux inspections et surtout deux adultes qui se parlent. Le sac de voyage se vide directement dans la machine, et l’animal ne change pas de maison pendant la période du traitement si l’on peut l’éviter.' },
      { t: 'Famille type C : le chiot de Noël', x: 'Il est arrivé dans une maison où vit déjà une vieille chatte. Quinze jours après, tout le monde se gratte. Le chiot est le suspect idéal, mais la chatte sortait au jardin depuis l’automne. Peu importe : l’ordre des opérations est le même, vétérinaire pour les deux, inspection de la maison, traitement des pièces partagées.' },
      { t: 'Famille type D : le nettoyage héroïque du dimanche', x: 'Une journée entière à laver, frotter, aspirer. Le lundi, moins de puces ; le jeudi suivant, elles sont revenues. L’aspirateur a retiré quantité d’œufs, mais peu de larves et sans doute pas tous les cocons. L’effort était bon, il lui manquait un traitement et surtout une suite. Mieux vaut quinze minutes chaque jour que huit heures une seule fois.' },
      { t: 'Famille type E : plus d’animal depuis l’été', x: 'Le vieux chien est mort en juillet. En automne, des piqûres apparaissent dans la pièce où il dormait, restée fermée depuis. Personne n’a rien rapporté : des puces ont pu attendre dans leur cocon. On traite la pièce, le couloir et la banquette, et l’on se sépare doucement du panier. Lisez aussi [le cycle de vie de la puce](/blog/cycle-de-vie-puce).' },
    ],
  },
  quiPaie: {
    titre: 'Pavillon familial, location, copropriété : qui règle le traitement des puces à Savigny-sur-Orge ?',
    paras: [
      'Dans une commune où **62,4 %** des ménages sont propriétaires (Insee), la réponse est vite donnée : la famille paie pour sa maison. Le devis étant gratuit, demandez-le tôt et inscrivez la dépense au budget du mois avec celle du vétérinaire. Les deux vont ensemble : financer l’une sans l’autre revient à payer la moitié d’une solution.',
      'Les locataires d’un pavillon ou d’un appartement s’appuient sur la loi du 6 juillet 1989. Elle prévoit la remise d’un logement décent, exempt de toute infestation d’espèces nuisibles et parasites. Une infestation constatée à l’entrée se signale donc au bailleur, par écrit et avec photos. Si vos trois animaux vivent dans les lieux depuis des années, l’argument sera plus difficile à défendre. Dans l’incertitude, faites constater, conservez tout, et demandez l’avis gratuit de l’ADIL.',
      'En copropriété ou en immeuble locatif, à Grand-Vaux comme ailleurs, séparez le logement et les communs. Votre salon reste votre affaire, ou celle du bailleur selon l’origine. Le hall, les caves et les escaliers relèvent du syndic ou du bailleur, et leur désinsectisation peut être récupérée parmi les charges. Si le désaccord dure, le conciliateur de justice est une étape simple avant toute procédure.',
    ],
  },
  faq: [
    { q: 'Faut-il faire traiter mes trois animaux si un seul se gratte ?', a: 'Oui, parlez des trois au vétérinaire. Un chat peut avaler ses puces en se léchant et ne montrer presque rien. Laisser un animal de côté, c’est garder dans la maison une source d’œufs. Le vétérinaire adapte ensuite sa prescription à l’espèce, à l’âge et au poids de chacun.' },
    { q: 'Peut-on utiliser pour le chat ce que le vétérinaire a donné pour le chien ?', a: 'Non, jamais sans son accord. Un produit prévu pour une espèce peut être dangereux pour une autre. Rangez les boîtes séparément, avec le nom de l’animal écrit dessus, et tenez-les hors de portée des enfants.' },
    { q: 'Comment répartir l’aspirateur sur un mois sans que tout retombe sur la même personne ?', a: 'Divisez la maison en trois zones et attribuez un prénom par jour, pendant les deux semaines qui suivent le traitement. Un adulte vide l’appareil dehors. Les plus jeunes vident le sol des jouets et cochent la case : c’est une vraie tâche, pas un lot de consolation.' },
    { q: 'Les enfants peuvent-ils rester à la maison pendant votre passage ?', a: 'Non, prévoyez une sortie pour eux et pour les animaux. Ils reviennent quand les surfaces sont sèches et la maison aérée, à l’heure indiquée par le technicien. Un mercredi après-midi chez un copain fait très bien l’affaire, à condition de prévenir les parents qui reçoivent.' },
    { q: 'Quel est le prix d’un traitement anti-puces pour un pavillon savinien ?', a: 'Il est fixé sur devis gratuit, selon les pièces à traiter, les tapis et les textiles. Pour situer, un appartement commence **dès 120 € TTC**. Indiquez aussi le nombre d’animaux : il nous aide à repérer les couchages.' },
    { q: 'Nous avons des poules et un lapin au fond du jardin : cela change-t-il la visite ?', a: 'Signalez-les, avec l’endroit où ils vivent. Le technicien doit connaître tous les animaux présents pour choisir où et comment appliquer un produit, et pour vous dire lesquels éloigner. Leur santé relève du vétérinaire, comme pour le chien.' },
    { q: 'Le chat du voisin traverse notre jardin des Cherchefeuilles tous les matins : que lui dire ?', a: 'Au chat, rien ; au voisin, que vous avez des puces et que son animal passe chez vous. Dit sans reproche, le message est bien reçu. Retirez les coussins du salon d’été, fermez l’abri et évitez de nourrir l’animal près de la porte.' },
    { q: 'À Grand-Vaux, sans jardin ni animal, d’où pourraient venir des puces ?', a: 'D’un visiteur à quatre pattes, d’un ancien occupant, d’un meuble récupéré ou de rongeurs dans les parties communes. Notez la date des premières piqûres et l’étage des voisins touchés, puis prévenez votre bailleur par écrit.' },
    { q: 'Le chien se baigne dans l’Orge, est-ce que cela le débarrasse de ses puces ?', a: 'Ne comptez pas là-dessus. Mouiller l’animal ne change rien aux œufs et aux cocons restés dans la maison, où vit environ 95 % de la population. Séchez-le avec sa serviette et tenez-vous au protocole du vétérinaire.' },
    { q: 'Doit-on annuler l’anniversaire prévu samedi au salon ?', a: 'Décalez-le ou changez de lieu, surtout si les enfants s’assoient par terre. Si vous ne pouvez pas, prévenez les parents, utilisez une pièce que les animaux ne visitent pas et laissez les manteaux hors du canapé. Une fête reportée se rattrape mieux qu’une classe entière qui se gratte.' },
    { q: 'Que faire des caisses de transport après l’aller-retour chez le vétérinaire ?', a: 'Lavez leur couverture à 60 °C, essuyez les coins et la grille, puis rangez-les fermées, loin des paniers. Une caisse oubliée ouverte dans l’entrée devient un couchage de plus pour un chat curieux, donc un endroit de plus à surveiller.' },
    { q: 'Combien de temps après le traitement peut-on reprendre un nouvel animal ?', a: 'Laissez passer les semaines de surveillance, pour ne pas confondre les dernières puces du logement avec celles du nouveau venu. Faites-le voir par le vétérinaire avant son arrivée ou dès le premier jour, et donnez-lui un couchage neuf ou lavé.' },
    { q: 'Le fumigène posé par mon beau-père n’a rien donné : pourquoi ?', a: 'Parce qu’il n’atteint pas correctement les puces cachées. L’université du Kentucky ne recommande pas ces appareils contre elles. Larves et cocons sont protégés par les fibres, les fentes et les meubles. Dites-nous quand et dans quelles pièces il a été utilisé, le technicien en tiendra compte.' },
    { q: 'Est-ce normal que le chien ait encore une puce pendant la semaine 3 ?', a: 'Oui, cela peut arriver : une puce tout juste sortie de son cocon saute sur le premier animal qui passe. Poursuivez l’aspirateur et la prescription du vétérinaire. Si vous en comptez davantage de jour en jour, écrivez-nous sans attendre la quatrième semaine.' },
    { q: 'Un ver a été trouvé chez le chat : y a-t-il un lien avec les puces ?', a: 'Peut-être. Le ténia Dipylidium caninum se transmet quand l’animal avale une puce. Montrez le prélèvement au vétérinaire. Les cas chez l’enfant sont rares et suivent le même chemin ; un médecin saura vous répondre si vous avez un doute.' },
    { q: 'Grand-mère garde les animaux pendant l’intervention : que doit-elle savoir ?', a: 'Que des puces peuvent tomber dans la caisse et chez elle. Donnez-lui des serviettes lavables, limitez les animaux à une pièce sans tapis et demandez-lui de l’aspirer après leur départ. S’ils ont vu le vétérinaire avant, la visite se passera plus sereinement.' },
    { q: 'Faut-il se débarrasser de tous les paniers ?', a: 'Pas si les housses passent à 60 °C. Un panier en osier ou en mousse abîmée est plus difficile à nettoyer et peut mériter d’être remplacé, dans un sac fermé. Attendez la fin du traitement pour acheter le neuf.' },
    { q: 'Peut-on faire la désinsectisation sans déplacer toute la vie de la famille ?', a: 'Oui, c’est l’intérêt de préparer. Une fois les sols dégagés et les animaux installés ailleurs, vous n’êtes absents que le temps du passage et du séchage. Nous proposons des rendez-vous en soirée et le week-end pour éviter un jour de congé.' },
    { q: 'Votre société intervient-elle aussi pour une copropriété ou un commerce de Savigny ?', a: 'Oui, sur devis, pour les parties communes, une boutique, un restaurant ou des bureaux. Un seul correspondant nous ouvre les accès et reçoit l’attestation. Un véhicule banalisé est possible sur demande.' },
    { q: 'Mes parents habitent la commune d’à côté, vous y rendez-vous ?', a: 'Oui. [Athis-Mons](/puces/athis-mons) au nord-est et [Viry-Châtillon](/puces/viry-chatillon) au sud-est ont chacune leur page. Juvisy-sur-Orge, Morangis, Longjumeau, Épinay-sur-Orge, Morsang-sur-Orge, Villemoisson-sur-Orge et Paray-Vieille-Poste sont tout aussi proches. Voir également [puces : nos interventions en Essonne](/puces/essonne).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SAV, WIKI_VILLE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces en famille à Savigny-sur-Orge (91600) : à recopier sur le réfrigérateur',
      points: [
        '**Tous les animaux** chez le vétérinaire, y compris celui qui ne se gratte pas.',
        '**Tous les couchages** dans la machine, à 60 °C.',
        '**Une date de traitement** pour l’ensemble des pièces concernées.',
        '**Un prénom par jour** en face du mot aspirateur, pendant deux semaines.',
        '**Un contrôle en chaussettes blanches** à la quatrième semaine.',
        '**Maison sur devis gratuit**, appartement dès 120 € TTC, garantie 1 an.',
        '**Une urgence ?** Un message avec photo, tous les jours, soir et dimanche compris.',
      ],
    },
    barometre: 'Les effectifs de maisons, de pièces et de ménages proviennent du recensement de l’Insee ; les durées et les pourcentages sur les puces, d’universités et de Wikipédia. Le planning d’un mois est un exemple d’organisation, pas une statistique. Pour l’afficher avec un peu de théorie, voyez [tout savoir sur les puces](/blog/puces-tout-savoir).',
    interventionNote: 'Avant de réunir la famille, assurez-vous du nom de l’insecte grâce à [notre aide à l’identification](/identifier-nuisible). Les principes du traitement sont exposés sur la page [puces : notre service en Île-de-France](/services/puces) ; votre planning, lui, dépend de vos animaux.',
    methodes: {
      titre: 'Élimination des puces à Savigny-sur-Orge : cinq moyens et leur jour dans la semaine',
      intro: 'Aucun de ces moyens ne règle tout. Placés dans le bon ordre et répétés quand il le faut, ils se complètent.',
      items: [
        { t: 'Le vétérinaire, avant ou autour de notre date', x: 'Il traite tous les animaux de la maison avec ce qui convient à chacun. Sans lui, nous nettoyons un sol que l’animal recommence à ensemencer.' },
        { t: 'La lessive, le week-end précédent', x: 'Housses, plaids, draps des lits où dort un chat : 60 °C si l’étiquette l’autorise. Séchage complet, puis rangement dans un sac propre jusqu’au retour à la normale.' },
        { t: 'L’insecticide et son régulateur, le jour convenu', x: 'Le technicien les applique dans les zones de repos et de passage. Le premier agit sur les adultes, le second coupe la relève en empêchant les jeunes stades de mûrir.' },
        { t: 'La vapeur sèche, pendant la même visite', x: 'Elle passe sur le tissu du canapé, les coussins, les coutures de matelas, là où toute la famille s’assoit et se couche.' },
        { t: 'L’aspirateur, avant puis pendant deux semaines', x: 'Il soulève les fibres, retire des œufs et ramasse les adultes tout juste sortis. À lui seul il laisse passer trop de larves, avec le traitement il devient précieux.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation adaptée aux familles de Savigny-sur-Orge',
      items: [
        { t: 'On vous parle clairement', x: 'Quels sols, quels tissus, quelles précautions pour les enfants, le lapin ou l’aquarium : les réponses sont données avant de commencer.' },
        { t: 'On tient compte de chaque animal', x: 'Nous ne le soignons pas, mais nous organisons le traitement autour de ses habitudes et de la date fixée par son vétérinaire.' },
        { t: 'On vient quand la maison est disponible', x: 'Le soir ou le week-end, si la semaine se partage entre l’école, le RER C et les activités du mercredi.' },
        { t: 'On cherche la ligne manquante', x: 'Niche vide, chien de passage, pièce fermée, rongeurs au sous-sol : ce que le planning a oublié explique les reprises.' },
        { t: 'On emploie des produits réservés aux professionnels', x: 'Ils sont appliqués par des techniciens détenteurs du Certibiocide, aux endroits que l’inspection a désignés.' },
        { t: 'On laisse une trace', x: 'Une attestation d’intervention, à ranger avec le carnet de santé des animaux ou à transmettre au bailleur.' },
      ],
    },
    attente: {
      titre: 'La première semaine à Savigny-sur-Orge : dix consignes en attendant le traitement',
      faire: [
        '**Écrire la liste** des animaux, avec le lieu de repos de chacun.',
        '**Prendre un rendez-vous groupé** chez le vétérinaire.',
        '**Donner une caisse** à chaque enfant pour ce qui traîne au sol.',
        '**Aspirer** le tour des couchages et sortir le sac aussitôt.',
        '**Coller deux ou trois insectes** sur un ruban adhésif daté.',
      ],
      eviter: [
        '**Laver le chien** la veille du rendez-vous vétérinaire sans lui demander son avis.',
        '**Prêter un panier**, une couverture ou une caisse à des amis.',
        '**Réunir tous les animaux** dans la chambre d’un enfant.',
        '**Acheter trois bombes** au supermarché pour gagner du temps.',
        '**Promettre à la famille** que tout sera fini le lendemain.',
      ],
      note: 'Il n’est pas utile de vider les armoires ni de démonter les lits. Dégagez les bas de murs, le dessous des meubles légers et les accès à l’abri ou à la cave. Une maison vécue n’est pas une maison sale, et personne ne vous fera de remarque.',
    },
    tarifsIntro: 'À Savigny-sur-Orge, une famille en pavillon reçoit un devis gratuit, calculé d’après les pièces à traiter, les tapis et les textiles. En appartement, le traitement commence à 120 € TTC. Dites-nous combien d’animaux dorment dans la maison : cela précise l’inspection.',
    garantie: {
      titre: 'Garantie puces à Savigny-sur-Orge : un an, douze coups d’œil au calendrier',
      paras: [
        'Notre garantie couvre une année, avec un nouveau passage si besoin. Après le mois chargé, le planning s’allège : un contrôle au peigne et un tour en chaussettes blanches, le premier samedi de chaque mois, par exemple. Notez aussi les rendez-vous chez le vétérinaire sur la même feuille.',
        'Si des puces reparaissent, reprenez les questions dans l’ordre. Un animal a-t-il manqué sa protection ? Un autre est-il venu séjourner ? Une pièce fermée a-t-elle rouvert ? Appelez-nous avec ces réponses. L’inspection s’attachera à ce qui a changé, et nous déciderons ensemble de la suite.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et résidences de Savigny-sur-Orge : un planning d’équipe contre les puces',
      intro: 'La méthode familiale marche aussi au travail : une liste, des noms, des dates. Un établissement gagne à désigner une seule personne pour réunir les signalements et nous ouvrir les portes.',
      items: [
        { t: 'Commerces et restaurants du centre', x: 'Un chien de client, un chat de gouttière installé dans la réserve : décrivez les accès et vos heures de fermeture. L’inspection commence par les textiles, les cartons bas et l’arrière-boutique.' },
        { t: 'Bureaux', x: 'Si des collègues viennent avec leur animal, dites-le sans détour. Une moquette, un canapé d’accueil et un panier sous une table suffisent à faire une zone à examiner.' },
        { t: 'Syndics et bailleurs', x: 'Un tableau par escalier, avec l’étage et la date des piqûres, permet de voir si les plaintes se touchent. Caves et halls peuvent être inspectés, puis traités sur devis.' },
        { t: 'Foyers et Ehpad', x: 'Prévoyez la liste des chambres recevant un animal en visite, un salon de repli et une personne référente. L’attestation est remise à la direction.' },
      ],
    },
    prevention: {
      titre: 'Après ce mois-là : cinq routines pour une maison savinienne sans puces',
      items: [
        { t: 'Le premier samedi du mois', x: 'Peigne fin pour tous les animaux, dix minutes montre en main. Une anomalie repérée tôt évite de ressortir le grand planning.' },
        { t: 'La règle du plaid', x: 'Un plaid lavable par canapé, réservé aux bêtes. Il se change toutes les semaines ; le tissu du siège, lui, reste propre plus longtemps.' },
        { t: 'Le sas des visiteurs', x: 'Chien des cousins ou chat en garde : on demande si l’animal est protégé, et on lui prépare un coin sans tapis.' },
        { t: 'Le jardin du dimanche', x: 'Cabane fermée, niche vérifiée, coussins rentrés, dessous de haie dégagé. L’ombre humide mérite plus d’attention que la pelouse.' },
        { t: 'Un relais pendant les congés', x: 'La personne qui nourrit les chats en votre absence passe aussi l’aspirateur près des gamelles, et sait à qui signaler une piqûre.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Savigny-sur-Orge (91600) : quand la famille ne peut pas attendre la semaine 2',
      paras: [
        'Un nourrisson couvert de boutons, une personne fragile à la maison, un salon devenu impraticable : le planning attendra. Aspirez la chambre où dorment les plus vulnérables, interdisez-la aux animaux, changez les draps, puis appelez-nous. Dites le mot **urgence** et le nombre de personnes piquées. Nous chercherons le premier rendez-vous disponible, week-end inclus.',
        'Le **07 68 07 72 19** répond aux appels et aux messages WhatsApp. L’**exterminateur** apporte tout le nécessaire et vous dira quelles pièces libérer en premier. Pour les boutons eux-mêmes, un pharmacien ou un médecin reste le bon interlocuteur.',
      ],
    },
    mairieNote: 'La mairie de Savigny-sur-Orge n’organise pas le traitement des puces dans les pavillons et les appartements : c’est l’affaire des occupants, du propriétaire ou du syndic. Un animal errant vu dans la rue ou dans un square peut en revanche lui être signalé.',
  },
}

export default fiche
