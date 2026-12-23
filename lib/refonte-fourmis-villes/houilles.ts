// Fourmis à Houilles (78800), refonte du 23/12/2026. Fil de la page : la patience (ne pas tuer la file, laisser les ouvrières porter
// l’appât, comprendre ce que l’on voit après la pose). La page souris de la ville suit un autre fil (les raccords de la maison).
// Faits sur la ville : geo.api (78311 : 33 983 habitants, 4,48 km², 7 593 hab/km²), Insee RP 2023 (15 703 logements, 6 615 maisons,
// 8 971 appartements, 62,3 % de propriétaires, 47,9 % des ménages installés depuis 10 ans ou plus, 2 335 résidences principales de
// 1919 à 1945) et article Wikipédia du dossier derat-blocs (village fortifié, chemin de ronde, deux tiers de pavillons, sols, nappe,
// marché couvert, télétravail, RER A, climat, sept quartiers, communes limitrophes).
// Limitrophe avec page fourmis : Sartrouville. Page /fourmis/yvelines absente.
// Écartés : étymologie discutée, base militaire, retrait-gonflement des argiles (sans lien établi avec les fourmis), classement du
// quartier de chaque rue photographiée (non sourcé), fourmis dans un lieu nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('78311', 'Houilles')
const INSEE_HOU = { label: 'Insee, dossier complet, Houilles (78311) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78311' }
const WIKI_VILLE = wiki('Houilles', 'ancien village fortifié, centre et marché couvert, quartiers pavillonnaires, sols, remontées de nappe, gare, climat, sept quartiers, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le conseil surprend : ne les écrasez pas. À Houilles, La Défense est à six minutes de train, et l’on aimerait que les fourmis partent aussi vite. Or la file qui vous agace est le seul moyen simple de joindre la reine. Donnez-lui quelques jours, le bon appât, et elle fera le travail que la bombe n’a jamais su finir.',
  societe: {
    titre: 'Société de désinsectisation à Houilles (78800) : pourquoi il ne faut pas se presser de nettoyer',
    paras: [
      'Votre premier réflexe est de prendre une éponge. C’est humain, et c’est ce qui fait durer l’affaire. Chaque ouvrière supprimée est une livreuse en moins pour l’appât, alors que la reine reste au chaud et continue de pondre. Le rôle d’une **société de désinsectisation** est donc un peu ingrat : vous convaincre de regarder passer des fourmis pendant quelques jours, le temps que le traitement atteigne celles que l’on ne voit pas.',
      'Houilles rassemble **33 983 habitants** sur **4,48 km²**, soit **7 593 habitants au km²** (geo.api.gouv.fr). C’est serré, et pourtant les maisons y gardent une grande place : **6 615** sur **15 703 logements** (Insee, 2023), avec des jardins mitoyens et des murs qui se touchent. Une colonie y change de parcelle sans demander l’autorisation. Courir après chaque file n’a pas de sens ; attendre au bon endroit, si.',
      'Nos techniciens **Certibiocide** rejoignent Houilles depuis Saint-Maurice, en semaine comme le dimanche, en journée comme le soir. Certains nuisibles, eux, n’attendent pas : des boutons au réveil vous dirigent vers la page [punaises de lit à Houilles](/punaises-de-lit/houilles), un nid de frelons vers [destruction d’un nid de frelons à Houilles](/destruction-nid-frelon/houilles). Pour les fourmis, prenez d’abord une photo. Le reste suivra.',
    ],
  },
  chiffres: [
    { valeur: '62,3 %', texte: 'des ménages de Houilles sont propriétaires de leur logement (Insee, 2023). Si c’est votre cas, la décision vous appartient, et la première consiste à ne pas acheter une troisième bombe avant d’avoir identifié l’insecte.', source: INSEE_HOU },
    { valeur: '6 615 maisons', texte: 'soit 42,1 % des logements ovillois (Insee, 2023). Dans une maison, on peut laisser une file tranquille dans un coin de cuisine sans gêner toute une cage d’escalier : la méthode de l’appât y trouve sa place.', source: INSEE_HOU },
    { valeur: '5 à 10 jours', texte: 'c’est le délai après lequel un appât fait nettement reculer les fourmis, selon l’université de Californie. Pour la colonie entière, elle parle de plusieurs semaines.', source: UC_IPM_FOURMIS },
    { valeur: 'Environ 20 ans', texte: 'de vie pour une reine de fourmi noire des jardins. Comparée à cette durée, une semaine de patience paraît tout de suite plus raisonnable.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Houilles : cinq décors où il vaut mieux observer avant d’agir',
    intro: 'La ville compte sept quartiers : Belles-Vues, Blanches, Centre-ville, Main de Fer, Pierrats, Réveil-Matin et Tonkin (Wikipédia). Plutôt que de leur attribuer des fourmis, ce que personne n’a mesuré, voici cinq scènes de rue. Chacune montre un endroit où dix minutes d’observation épargnent une erreur de traitement.',
    zones: [
      {
        nom: 'La place de l’Église, cœur du village',
        texte: 'Le bâti ancien entoure la mairie, le **marché couvert** et l’église : rues étroites, maisons alignées, cours intérieures (Wikipédia). La place, elle, est dallée, plantée de jeunes arbres, bordée de terrasses. Une fourmi peut nicher entre deux dalles et n’intéresser personne. Si vous habitez ou travaillez au rez-de-chaussée, asseyez-vous un matin près de l’entrée. La file qui traverse se voit bien sur une dalle claire, et son sens de circulation aussi.',
        photo: photoVille('houilles', 'place-eglise-2.jpg', 'La place de l’Église de Houilles côté rue, arbres jeunes et façades à volets verts', 'La **place de l’Église** à Houilles : sur un sol dallé, une file se suit à l’œil nu jusqu’au joint où elle disparaît.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_%C3%89glise_-_Houilles_%28FR78%29_-_2025-07-14_-_2.jpg'),
      },
      {
        nom: 'Un vieux mur, rue des Martyrs-de-la-Résistance',
        texte: 'Houilles fut un village entouré de murailles, percées de quatre portes. Les rues de Metz et de Strasbourg suivent encore l’ancien chemin de ronde (Wikipédia). Il reste ailleurs des murs de clôture en pierre, comme celui-ci. Un joint creux peut loger une colonie. Inutile de le vider à l’insecticide. Si aucune file ne rejoint votre porte, le mur et ses occupantes peuvent vieillir ensemble.',
        photo: photoVille('houilles', 'vieux-mur.jpg', 'Long mur de clôture en pierre sous un arbre pourpre, face à une maison blanche, à Houilles', 'Un long **mur de pierre** à Houilles : dans un joint creux, une colonie ne presse pas, tant qu’elle reste de son côté de la rue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Martyrs_R%C3%A9sistance_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les pavillons, sous les platanes de la rue Nouvelle',
        texte: 'Les constructions pavillonnaires avec jardin couvrent **deux tiers** de la commune (Wikipédia). Portail, allée, perron, cuisine : le parcours est court. Au lieu de traiter les quatre, nous attendons de voir lequel sert vraiment. Une goutte de sirop sur un carton, posée le long du perron en début de soirée, donne en général la réponse dans la soirée. Le carton est ensuite jeté, et l’appât prend sa place au bon endroit.',
        photo: photoVille('houilles', 'alignement-platanes.jpg', 'Rue bordée de deux alignements de platanes taillés en rideau, entre pavillons et mur de clôture, à Houilles', 'La **rue Nouvelle** et ses platanes : du trottoir à la cuisine d’un pavillon, on cherche le passage réellement emprunté.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Nouvelle_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les résidences récentes, rue Gabriel-Péri',
        texte: 'Balcons filants, volets roulants, soubassement de pierre : la ville s’est aussi densifiée en petits immeubles. L’Insee y compte aujourd’hui **8 971 appartements**. Dans un collectif, la patience se partage. Si vous laissez agir l’appât pendant que le voisin du dessus vaporise, la file se déplace et tout recommence. Un mot dans l’entrée, avec la date de notre passage et une consigne simple, évite ce malentendu.',
        photo: photoVille('houilles', 'rue-residences.jpg', 'Résidence récente à balcons filants sur soubassement de pierre, le long d’une rue, à Houilles', 'Une résidence de la **rue Gabriel-Péri** : en immeuble, on demande aussi aux voisins de ranger la bombe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Gabriel_P%C3%A9ri_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Le potager, là où l’on n’a rien à attendre de nous',
        texte: 'Un carré de légumes en fin de saison, une clôture de bois, des plantes qui sèchent. Les fourmis y retournent la terre et font disparaître des débris, rappelle l’université du Kentucky. Aucun traitement n’est justifié ici. Le jardinier regardera seulement les piquets plantés en terre : si un bois mou s’appuie contre la maison ou l’abri, il vaut mieux le changer avant qu’une charpentière ne s’y intéresse.',
        photo: photoVille('houilles', 'potager.jpg', 'Un jardin potager à Houilles en fin de saison, avec planches de légumes, clôture de bois et toits de tuiles', 'Un **potager** à Houilles en fin de saison : au jardin, une fourmi se laisse tranquille, le bois en contact avec la terre se surveille.', 'In Vitae Publicae', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Houilles_jardin_et_potager_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Houilles, quatre patiences différentes',
    intro: 'On n’attend pas de la même manière devant une file de printemps et devant une poutre qui perd de la sciure. L’espèce fixe le rythme : combien de temps laisser l’appât, à quel endroit revenir, quand s’inquiéter. Une photo prise de près nous sert à régler cette horloge.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Avec elle, la patience paie bien. Ses ouvrières de **3 à 5 mm**, brun noir, marchent en file régulière et trouvent l’appât en peu de temps. Le nid peut être sous la terrasse ou dans la plate-bande du voisin, peu importe : elles connaissent la route. La colonie compte **5 000 à 15 000 individus** selon la saison. N’espérez donc pas la voir disparaître le lendemain, mais guettez une file plus clairsemée.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Houilles, laissez-la passer quelques jours, elle rapporte l’appât au nid.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Ici, l’attente ne suffit pas, il faut une organisation. Cette fourmi jaune pâle de **1,5 à 2,5 mm** vit toute l’année dans les bâtiments chauffés : immeubles, hôpitaux, résidences. L’hiver ne vous en débarrassera pas. Nous plaçons un appât qui lui convient, dans les logements où elle circule, et nous déconseillons formellement les aérosols. Elle demande un contrôle attentif, car trois points jaunes manqués relancent la discussion.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble ovillois, elle se traite logement par logement, sans vaporisateur.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Avec elle, ne traînez pas trop. Ses ouvrières mesurent **7 à 15 mm**, sa reine environ **19 mm**, et elle creuse un bois déjà humide ou abîmé. Le tas de sciure au pied d’une boiserie est son message. La maison ne va pas s’écrouler dans la semaine, mais une fuite continue d’abîmer le bois chaque jour. Faites traiter l’insecte et réparer l’arrivée d’eau dans la foulée.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : devant de la sciure, dans une maison de Houilles, on ne remet pas l’appel au mois suivant.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'La plus facile à supporter. Petite, brun foncé, elle vit dans les pelouses, sous les dalles et entre les pavés. Un filet de terre fine sur l’allée, et c’est tout. Donnez-lui une saison avant de décider : elle ne franchira peut-être pas la porte. Si elle le fait, un point d’appât au seuil et un joint neuf ramènent chacun chez soi.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : entre deux pavés d’une allée de Houilles, elle ne réclame ni produit ni inquiétude.' },
      },
    ],
  },
  local: {
    titre: 'Houilles, ville dense et ville de jardins : ce qui met la patience à l’épreuve',
    paras: [
      '**On est davantage à la maison.** Le télétravail a accru la présence des actifs dans la commune en semaine, note Wikipédia. Résultat : on déjeune à côté de la file au lieu de la découvrir le soir. Profitez-en. Notez l’heure à laquelle elle apparaît, celle où elle s’interrompt, le sens des ouvrières chargées. Ces observations valent davantage qu’un quart d’heure passé à les écraser entre deux réunions.',
      '**Le sol change du nord au sud.** Sablonneux d’un côté, argilo-calcaire de l’autre : l’article de Wikipédia décrit deux terrains dans une seule commune. Ne cherchez pas à en déduire l’espèce, aucune étude locale ne le permet. Retenez une chose pratique : au bord d’une terrasse, un petit cône de terre meuble révèle la sortie d’un nid, et sa couleur sera celle de votre jardin.',
      '**L’eau vient parfois d’en bas.** Aucun cours d’eau ne traverse Houilles, mais les quartiers du **Tonkin** et des **Pierrats** connaissent un risque de remontée de nappe, avec des inondations constatées par exemple en 2021 (Wikipédia). Après une cave mouillée, le bois met du temps à sécher. Revenez le toucher au bout d’un mois. C’est lui, et non la nappe, qui pourrait intéresser une charpentière.',
      '**Le jardin s’est rétréci.** Agrandissements, terrains fractionnés, reconstructions : les pavillons ovillois se renouvellent sans cesse (Wikipédia). Quand une terrasse remplace une pelouse, les fourmis qui vivaient là cherchent une nouvelle sortie. Une file apparue juste après des travaux n’a donc rien de mystérieux. Attendez que le chantier soit fini pour juger, puis montrez-nous les joints encore ouverts.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Houilles (78800) : ce qui se passe, jour après jour',
    etapes: [
      { t: 'Avant : la photo et le prix', x: 'Vous envoyez l’image de la fourmi par WhatsApp ou vous appelez le **07 68 07 72 19**. Nous vous demandons depuis quand elle est là, et ce que vous avez déjà essayé. Vous connaissez le tarif avant le rendez-vous : **dès 120 € TTC** pour un appartement, devis gratuit pour une maison ou un commerce. La page [tarifs fourmis](/tarifs/fourmis) en donne la logique.' },
      { t: 'Le jour de la visite : regarder, puis poser', x: 'Le technicien prend le temps de suivre la file, dedans et dehors. Il dépose ensuite un **gel appât professionnel**, adapté à l’espèce, tout près du passage. Un nid accessible, dans un sol ou une boiserie, est traité directement. Il vous montre les emplacements et vous dit ce qu’il ne faut pas laver.' },
      { t: 'Les jours suivants : la foule, puis le calme', x: 'Il arrive que la file grossisse autour de l’appât. C’est normal, laissez-la se servir. La diminution devient en général visible sous **48 h**. Les ouvrières ont porté le gel au nid, la reine en reçoit à son tour : l’élimination de la colonie se joue à ce moment-là, sans spectacle.' },
      { t: 'Ensuite : contrôler avant de fermer', x: 'Une colonie entière peut demander plusieurs semaines. Nous contrôlons et repassons si besoin. Lorsque plus aucune ouvrière ne circule, l’entrée est calfeutrée. L’attestation vous est remise, et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Houilles (78800) : cinq situations types où l’on a voulu aller trop vite',
    cas: [
      { t: 'La bombe chaque samedi', x: 'Situation type : la file disparaît le week-end et revient le mercredi, depuis avril. L’aérosol tue les ouvrières visibles, jamais la colonie. Nous demandons quelques jours sans produit, puis nous posons l’appât sur la file reformée. Le plus difficile, pour les occupants, sera de laisser passer le samedi suivant sans rien faire.' },
      { t: 'La fissure bouchée le premier soir', x: 'Un tube de silicone, un trou en moins, et deux files le lendemain dans la pièce voisine. Le nid n’a pas bougé, seule la sortie a changé. Nous cherchons les nouveaux passages, traitons ces points-là et gardons le mastic pour la fin. Il aura alors toute son utilité.' },
      { t: 'L’appât nettoyé par politesse', x: 'Avant la venue des beaux-parents, quelqu’un a passé la serpillière derrière le réfrigérateur. Plus de gouttes, plus de traitement. Rien de grave, il faut recommencer la pose. Un petit mot collé sur le meuble préviendra tout le monde, y compris la personne qui aide au ménage.' },
      { t: 'Trois produits en même temps', x: 'Une poudre sur le seuil, un piège sous l’évier, un spray au plafond. Les fourmis évitent tout et passent par le salon. Nous retirons ce qui peut l’être, nous aérons, puis nous ne laissons qu’un seul appât, au bon endroit. Un traitement gagne à être simple.' },
      { t: 'Le jardin arrosé d’insecticide', x: 'Par crainte d’une invasion, la terrasse entière a été traitée au pulvérisateur. La cuisine n’avait pourtant vu que six fourmis. Nous expliquons pourquoi la colonie a sans doute survécu, vérifions la porte-fenêtre et proposons d’attendre une nouvelle file avant d’engager la moindre dépense.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Houilles : propriétaire, locataire, copropriété, qui prend le temps et qui prend les frais ?',
    paras: [
      'Avec **62,3 %** de propriétaires (Insee, 2023), la réponse est simple pour une maison habitée par son propriétaire : vous décidez, vous payez, vous choisissez la date. Une dépense évitée vaut pourtant mieux qu’une dépense choisie. Si la photo montre une fourmi des gazons à trois mètres de la porte, nous vous le dirons et vous garderez votre budget pour autre chose.',
      'Côté location, la **loi du 6 juillet 1989** (article 6) demande au bailleur un logement décent, ce qui comprend l’absence de nuisibles et de parasites d’après service-public.fr. Écrivez-lui dès les premiers jours, sans attendre de voir si cela passe : la date de votre courrier comptera plus tard. Le locataire continue de nettoyer, de sortir ses déchets et de signaler une fuite. Il n’a pas à refaire un seuil fendu.',
      'En copropriété, la patience a une limite, celle de l’assemblée. Pour une gaine ou un hall, alertez le **syndic** par écrit avec le nombre de logements concernés. Le traitement des parties communes fait partie des charges récupérables auprès des locataires, dans le cadre exposé par service-public.fr. Si le ton monte, un conciliateur ou l’ADIL aide à repartir du bon pied. Voir aussi [qui paie la désinsectisation](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Pourquoi me demandez-vous de ne pas tuer les fourmis que je vois ?', a: 'Parce que ce sont elles qui transportent l’appât jusqu’à la reine. Une ouvrière écrasée ne livre rien. Laissez un passage de quelques centimètres, éloignez les aliments et supportez la vue pendant quelques jours. C’est la partie la moins agréable du traitement, et aussi la plus utile.' },
    { q: 'La file a doublé depuis la pose du gel, est-ce un échec ?', a: 'Non, c’est au contraire le signe que l’appât plaît. Les ouvrières viennent en nombre, chargent et repartent. L’affluence diminue ensuite, en général sous 48 heures. Si elle reste identique après une semaine, appelez-nous : l’appât ou l’emplacement est peut-être à revoir.' },
    { q: 'Combien de jours sans laver le sol faut-il prévoir ?', a: 'Aucun pour la pièce, seulement pour le trajet. Vous pouvez nettoyer la table, le plan de travail et le reste du carrelage. Évitez la bande de quelques centimètres où circulent les ouvrières, jusqu’à notre accord. Un ruban de couleur au sol aide toute la famille à s’en souvenir.' },
    { q: 'Quel est le prix d’un traitement anti-fourmis à Houilles ?', a: 'Il débute à **120 € TTC** pour un appartement. Une maison ovilloise avec terrasse et jardin reçoit un devis gratuit, établi à partir de vos photos. Le montant prend en compte l’espèce, les pièces et l’accès au nid. Les repères se trouvent sur la page [tarifs du traitement des fourmis](/tarifs/fourmis).' },
    { q: 'Ma maison touche celle du voisin : la colonie peut-elle être chez lui ?', a: 'Oui, un mur commun ou une clôture n’arrête pas une file. L’appât posé chez vous peut malgré tout atteindre une reine installée de l’autre côté. Parlez-en à votre voisin, surtout pour qu’il ne vaporise rien pendant ces quelques jours. S’il voit la même file, il gagnera lui aussi à ce traitement.' },
    { q: 'J’ai fait agrandir ma cuisine et les fourmis sont arrivées aussitôt : pourquoi ?', a: 'Les travaux ont pu déranger un nid ou ouvrir un passage. Regardez la jonction entre l’ancien mur et le nouveau, le bord de la dalle et les fourreaux électriques. Photographiez tout ce qui n’est pas encore garni. L’entreprise qui a réalisé l’extension finira les joints une fois la file éteinte.' },
    { q: 'J’habite au Tonkin et ma cave a pris l’eau : dois-je craindre la charpentière ?', a: 'Pas dans l’immédiat : un bois mouillé une fois n’annonce pas forcément une colonie. Laissez sécher, puis contrôlez les marches, les étagères et les bas de porte un mois plus tard. Un bois resté mou se remplace. De la sciure fraîche ou de grandes fourmis noires justifient de nous envoyer une photo.' },
    { q: 'Le marché couvert est près de chez moi : est-ce lui qui attire les fourmis ?', a: 'Rien ne permet de l’accuser. Une ouvrière cherche à manger près de son nid, et rien n’indique qu’elle vienne d’une halle située de l’autre côté de la rue. Suivez la file dans l’immeuble ou la cour. Son point de départ sera sans doute un joint, une gaine ou un bac à fleurs.' },
    { q: 'Une maison des années 1930 à Houilles est-elle plus difficile à traiter ?', a: 'Pas forcément, mais elle demande une inspection plus lente. La ville compte **2 335** résidences principales construites entre 1919 et 1945 (Insee, 2023). Planchers de bois, plinthes hautes, tuyaux ajoutés après coup : les passages y sont variés. L’appât a l’avantage de fonctionner sans que l’on démonte quoi que ce soit.' },
    { q: 'Je travaille à La Défense et rentre tard : pouvez-vous passer en soirée ?', a: 'Oui, nous proposons des rendez-vous le soir et le week-end. Une visite en fin de journée a même un intérêt, puisque vous nous montrez la file telle que vous la voyez en rentrant. Préparez les photos prises plus tôt et laissez un accès à la terrasse ou au jardin.' },
    { q: 'Que se passe-t-il si je pars en vacances juste après la pose ?', a: 'Le traitement continue sans vous. Rangez les denrées, videz les poubelles, coupez l’arrosage près de la façade et ne passez pas l’aspirateur sur les gouttes avant de fermer la porte. À votre retour, regardez le trajet avant de nettoyer, puis dites-nous ce que vous avez vu.' },
    { q: 'Faut-il attendre l’hiver pour que les fourmis partent d’elles-mêmes ?', a: 'Non, elles seront moins visibles, mais la colonie du jardin ne disparaît pas pour autant. Sa reine peut vivre une vingtaine d’années. Et si votre fourmi est une pharaon, le froid extérieur ne la concerne pas, puisqu’elle vit entre des murs chauffés. Mieux vaut traiter quand la file est bien formée.' },
    { q: 'Puis-je poser moi-même un gel du commerce avant de vous appeler ?', a: 'Vous le pouvez, mais dites-le-nous. Un appât mal choisi ou posé trop loin sera ignoré, et il compliquera le choix du suivant. Si vous l’avez déjà fait, notez la marque, la date et la réaction des fourmis. Ne le mélangez surtout pas avec un spray.' },
    { q: 'Mon enfant de deux ans touche à tout : le gel reste-t-il plusieurs jours à sa portée ?', a: 'Non, nous le plaçons hors de sa portée pour toute la durée du traitement. Ce sera l’arrière d’un meuble fixe, une fente ou une boîte fermée en hauteur. Vous voyez chaque point avant notre départ. Si un emplacement vous inquiète, nous en changeons, tout simplement.' },
    { q: 'Comment savoir si la colonie est vraiment éliminée ?', a: 'On le juge à l’absence de nouvelle file, pendant plusieurs semaines. Un test simple existe : un carton avec une trace de miel, laissé une nuit sur l’ancien trajet. S’il reste vide, c’est encourageant. S’il attire une file, photographiez-la et appelez-nous avant de jeter le carton.' },
    { q: 'Une ou deux fourmis isolées au mois de mars : faut-il déjà agir ?', a: 'Non, observez encore. Une fourmi seule explore, une file organisée exploite une source de nourriture. Rangez ce qui traîne, essuyez la trace de sirop et regardez au même endroit pendant trois jours. Si vous comptez dix ouvrières en ligne, prenez la photo : c’est le bon moment pour nous écrire.' },
    { q: 'Quand la patience n’est-elle plus de mise, à Houilles comme ailleurs ?', a: 'Quand une personne fragile, un nourrisson ou des aliments destinés à la vente sont concernés, ou quand de la sciure tombe d’une boiserie. Dans ces cas, appelez en **urgence** le **07 68 07 72 19**, y compris le dimanche. Nous vous donnons les gestes à faire pendant la conversation et cherchons un créneau.' },
    { q: 'Que faire contre des fourmis au bureau ou dans un cabinet, sans arrêter l’activité ?', a: 'Installer un appât discret et prévenir l’équipe. Le gel ne dégage pas de brouillard et n’oblige pas à vider les pièces. Désignez une personne qui vérifie que personne ne nettoie les emplacements. Nous passons avant l’ouverture ou après la fermeture, avec un véhicule banalisé si vous le souhaitez.' },
    { q: 'Quelles communes autour de Houilles desservez-vous pour les fourmis ?', a: 'Les trois qui l’entourent : Bezons à l’est, Carrières-sur-Seine au sud-ouest et Sartrouville au nord-ouest, qui a sa propre page [fourmis à Sartrouville](/fourmis/sartrouville). Nous allons aussi au-delà. Notre manière de travailler, identique partout, est présentée sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'La garantie d’un an commence-t-elle le jour de la pose ?', a: 'La date figure sur votre attestation, avec les zones traitées. C’est ce document qui fait foi pendant un an. Les fourmis encore visibles dans les jours qui suivent la pose font partie du déroulement normal. Une file qui se reforme plus tard au même endroit nous fait revenir pour un contrôle.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_HOU, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Houilles (78800) : sept consignes pour impatients',
      points: [
        '**Posez l’éponge** : la file est utile jusqu’à la fin du traitement.',
        '**Prenez une photo** : de près, avec une pièce d’un centime.',
        '**Rangez le sucré** : l’appât doit être seul en vitrine.',
        '**Oubliez la bombe** : elle calme la vue, pas la colonie.',
        '**Comptez en jours, puis en semaines** : baisse en général sous 48 h, colonie entière plus tard.',
        '**Prévoyez le budget** : dès 120 € TTC en appartement, devis gratuit pour une maison ([tarifs](/tarifs/fourmis)).',
        '**Gardez l’attestation** : un an de garantie sur les zones traitées, contact au 07 68 07 72 19.',
      ],
    },
    barometre: 'Les durées annoncées ici ne sortent pas de notre chapeau : le délai d’un appât vient de l’université de Californie, l’âge des reines d’une encyclopédie, les logements de l’Insee. Seule la baisse visible sous 48 h, donnée comme une tendance générale, repose sur notre expérience du terrain.',
    interventionNote: 'Trois minutes suffisent pour écarter une erreur d’espèce. Parcourez les portraits de la page [les fourmis d’Île-de-France](/fourmis), ou répondez aux questions de l’outil [identifier un nuisible](/identifier-nuisible). Vous gagnerez du temps le jour du rendez-vous.',
    methodes: {
      titre: 'Traitement anti-fourmis à Houilles : la méthode lente contre la méthode rapide',
      intro: 'Une solution rapide se voit tout de suite et s’oublie en une semaine. Une solution lente se remarque à peine et dure. Voici ce que valent les principales façons d’agir, dans l’ordre où l’on nous en parle.',
      items: [
        { t: 'L’aérosol : rapide, incomplet', x: 'Il tue les ouvrières visibles sans atteindre le nid, rappelle l’université de Californie. La cuisine est propre le soir, la reine n’a rien remarqué.' },
        { t: 'Le fumigène : spectaculaire, à côté', x: 'L’université du Kentucky a examiné ces diffuseurs : leur brouillard n’atteint pas les insectes cachés. Il faut ensuite tout nettoyer, et la file peut reprendre.' },
        { t: 'Le gel appât : lent, complet', x: 'Déposé en gouttes selon l’espèce, il passe d’ouvrière en ouvrière. C’est la base de nos traitements, et la raison pour laquelle nous insistons sur la patience.' },
        { t: 'Le nid à découvert : direct, quand il existe', x: 'Une dalle qui se soulève, un poteau creusé : dans ces cas, un traitement ciblé raccourcit l’attente. Nous ne cassons rien pour le provoquer.' },
        { t: 'Le mastic : en dernier', x: 'Seuils, fenêtres, tuyaux et câbles se calfeutrent, conseille l’université du Kentucky. Fait à la fin, ce travail protège. Fait au début, il déplace la file.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à Houilles qui explique ce que vous allez voir',
      items: [
        { t: 'Pas de promesse miracle', x: 'Une colonie entière ne s’éteint pas en une nuit, et nous vous l’annonçons avant de commencer.' },
        { t: 'Des consignes courtes', x: 'Ne pas laver ici, ranger cela, observer là. Trois phrases, que l’on peut coller sur le réfrigérateur.' },
        { t: 'Un appât choisi', x: 'Le produit suit l’espèce photographiée, ce qui évite d’attendre pour rien.' },
        { t: 'Un prix connu', x: 'Le devis gratuit précède le déplacement. Vous prenez le temps de le lire.' },
        { t: 'Un interlocuteur joignable', x: 'Un doute au troisième jour ? Une image par WhatsApp et nous vous disons si c’est normal.' },
        { t: 'Un départ propre', x: 'Contrôle, joints repris ou signalés, attestation : le dossier se termine clairement.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Houilles : l’art d’attendre sans rien faire de travers',
      faire: [
        'Filmer la file pendant **une minute** au même endroit.',
        'Mettre une **étiquette** « ne pas nettoyer » près du passage.',
        'Déplacer le **grille-pain** et vider son tiroir à miettes.',
        'Dresser la liste des **produits déjà utilisés**.',
        'Dégager l’accès au **bas des murs** dans la cuisine.',
      ],
      eviter: [
        'Souffler la file au **sèche-cheveux** ou à l’aspirateur.',
        'Mélanger **poudre, spray et piège** dans la même pièce.',
        'Changer l’**appât** de place dès le lendemain.',
        'Enduire le seuil de **silicone** par anticipation.',
        'Laver la **terrasse à la javel** la veille du rendez-vous.',
      ],
      note: 'Pour occuper l’attente utilement, lisez [comment vit une colonie de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction). On hésite à écraser une ouvrière quand on sait ce qu’elle transporte.',
    },
    tarifsIntro: 'À Houilles, le traitement d’un appartement débute à 120 € TTC. Pour un pavillon, le devis dépend de l’espèce, du nombre de passages repérés, de la terrasse et des bois à examiner. Dites-nous aussi ce qui a déjà été pulvérisé : un logement saturé de produits demande une préparation différente.',
    garantie: {
      titre: 'Fourmis à Houilles : un an de garantie, une fois la patience récompensée',
      paras: [
        'Pendant un an, si une file se reforme dans une zone traitée, nous revenons contrôler et complétons le traitement au besoin. Ne vous découragez pas pour une ouvrière perdue sur un carrelage : elle explore. Ce qui nous intéresse, c’est une circulation régulière, au même endroit, plusieurs jours de suite.',
        'Une seule chose peut brouiller les cartes : un insecticide pulvérisé sur les emplacements. Il éloigne les ouvrières de l’appât et nous prive d’indices. En cas de doute, faites comme au premier jour, une photo, un message, et rien d’autre. Nous vous dirons s’il faut encore attendre ou s’il faut venir.',
      ],
    },
    pros: {
      titre: 'Commerces, cabinets, foyers et copropriétés de Houilles : traiter sans fermer',
      intro: 'Un traitement par appât se remarque à peine, et c’est un avantage quand on reçoit du public. En contrepartie, il faut que toute l’équipe joue le jeu pendant quelques jours. Nous préparons cette partie avec vous.',
      items: [
        { t: 'Métiers de bouche', x: 'Le nettoyage quotidien reste obligatoire, il contourne simplement les boîtes d’appât. Emplacements loin des denrées, attestation pour votre dossier d’hygiène au titre du règlement (CE) 852/2004.' },
        { t: 'Cabinets et bureaux', x: 'Une salle d’attente n’apprécie pas les insectes. Nous intervenons hors rendez-vous et laissons une consigne à la personne chargée de l’entretien.' },
        { t: 'Foyers et Ehpad', x: 'Nous montrons à la direction les chambres traitées et les emplacements. Aucun aérosol n’est utilisé près des résidents, et l’éventuelle fourmi pharaon conduit à vérifier les chambres voisines.' },
        { t: 'Syndics', x: 'Une affiche dans le hall, une date commune, une consigne unique : notre exterminateur vous aide à formuler le message pour que personne ne vaporise pendant l’attente.' },
      ],
    },
    prevention: {
      titre: 'Une fois les fourmis parties de Houilles : cinq rendez-vous courts pour garder la paix',
      items: [
        { t: 'Une minute par soir', x: 'Le temps de fermer le sucre, d’essuyer la goutte de jus et de rincer la gamelle.' },
        { t: 'Cinq minutes par semaine', x: 'Tirer le petit électroménager, vider les miettes, regarder sous l’évier si rien ne goutte.' },
        { t: 'Un quart d’heure au début du printemps', x: 'Passer en revue les seuils, les joints de baie et le bord de la terrasse, avant les premières files.' },
        { t: 'Une demi-heure en été', x: 'Tailler ce qui touche la façade et reculer le paillage, comme le recommande l’université de Californie.' },
        { t: 'Une visite de cave par hiver', x: 'Toucher les bois, chercher l’humidité, noter ce qui devra être remplacé aux beaux jours.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Houilles (78800) : les moments où il ne faut pas attendre',
      paras: [
        'Nous avons vanté la patience, voici ses exceptions. Un berceau, un lit médicalisé, un laboratoire de pâtisserie, une poutre qui perd de la sciure, des ailées qui sortent d’un mur : pour ces cas, appelez sans laisser passer la semaine. Une **urgence** se reconnaît à la personne ou à l’aliment touché, pas à la longueur de la file.',
        'Le **07 68 07 72 19** répond tous les jours, et WhatsApp reçoit vos images. Dites-nous la pièce, l’étage et ce que vous avez déjà pulvérisé. Notre **exterminateur** adaptera son matériel. Écartez le lit du mur, couvrez la nourriture, et retenez la main qui cherche l’aérosol : c’est encore le meilleur service à vous rendre.',
      ],
    },
    mairieNote: 'La commune de Houilles s’occupe de ses rues, de ses squares et de ses bâtiments. Des fourmis sur un trottoir ou au pied d’un platane ne nécessitent pas de démarche. Dans une maison, c’est au propriétaire d’agir ; dans un immeuble, au syndic ou au bailleur, à prévenir par écrit.',
  },
}

export default fiche
