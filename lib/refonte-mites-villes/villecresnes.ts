// Mites à Villecresnes (25/12/2026). Angle : la vapeur. La Physiologie du goût place ici l’invention de la cuisson à la vapeur ; la page explique ce que la chaleur fait aux mites, ce qu’elle abîme, où elle s’arrête, et quand choisir le froid ou un autre traitement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villecresnes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94075', 'Villecresnes')
const INSEE = { label: 'Insee, Villecresnes (94075) : dossier complet, recensement de la population 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94075' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un célèbre traité de gastronomie, la Physiologie du goût, situe à Villecresnes l’invention de la cuisson à la vapeur. Nous y venons avec une autre vapeur, sèche celle-là, pour déloger les larves de mites d’un joint d’étagère ou d’un tapis. La chaleur fait des merveilles, à condition de savoir où elle s’arrête.',
  societe: {
    titre: 'Société de désinsectisation à Villecresnes (94440) : la vapeur contre les mites, et ce qui va avec',
    paras: [
      'La question revient dès qu’il y a des enfants, un chat ou une cuisine ouverte : peut-on traiter les **mites** sans produit ? Dans bien des cas, oui. Notre **société de désinsectisation** utilise la **vapeur sèche**, une chaleur vive accompagnée de très peu d’humidité, sur les matières qui la tolèrent. Mais une bonne vapeur sur un mauvais diagnostic ne sert à rien : il faut d’abord savoir quel insecte on chasse et où il mange.',
      'La **mite alimentaire** se développe dans les denrées sèches, la **mite des vêtements** dans la laine, la soie, la fourrure ou les plumes. À Villecresnes, commune de **11 647 habitants** sur **5,62 km²** (Insee), **65 %** des logements sont des maisons. La cuisine n’est donc que le premier endroit à voir. Un garage, un sous-sol ou un grenier peuvent contenir l’aliment ou le lainage qui relance tout, une fois la buée dissipée.',
      'L’équipe, certifiée **Certibiocide**, intervient depuis **Saint-Maurice**, y compris le week-end et en soirée. Elle dispose aussi des autres méthodes, car la chaleur ne convient ni à une fourrure ni à un paquet de riz. Et si l’insecte est un [cafard à Villecresnes](/cafards/villecresnes) ou un [acarien](/acariens/villecresnes), la démarche change du tout au tout.',
    ],
  },
  chiffres: [
    { valeur: '65 %', texte: 'des 4 721 logements villecresnois sont des maisons : prévoyez au moins une pièce de plus à inspecter que celle où volent les papillons.', source: INSEE },
    { valeur: '84,9 %', texte: 'des résidences principales disposent d’un box, d’un garage ou d’une place réservée : quand il est fermé, c’est un lieu où croquettes et graines peuvent s’oublier.', source: INSEE },
    { valeur: '20 °C', texte: 'environ, le seuil de température à partir duquel la mite alimentaire donne des papillons : le chauffage lui suffit, hiver compris.', source: WIKI_PLODIA },
    { valeur: '28 °C', texte: 'la température qui convient le mieux aux larves de la mite des vêtements : un peu de chaleur les favorise, une chaleur vive et dirigée les tue.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Villecresnes : où passe la vapeur, où elle ne passe pas, quartier par quartier',
    intro: 'La commune distingue les quartiers de la Justice, de Cerçay, de Gros Bois, de Réveillon et Gare et du Centre. Chaque type de construction pose à notre appareil une question différente : bois ancien, cuisine neuve, poutre, moquette.',
    zones: [
      {
        nom: 'Le Centre, entre halles et vieilles demeures',
        texte: 'La commune garde une mairie du XVIIIe siècle et plusieurs demeures, dont **Château-Gaillard**, devenu bibliothèque. Dans un bâti de ce genre, un plancher peut s’être disjoint et une plinthe décollée. La **vapeur sèche** y pénètre bien, mais on teste d’abord une cire ou un vernis. Les halles, ouvertes le jeudi et le dimanche matin, rappellent l’autre versant : ce que l’on en rapporte en vrac va droit dans un bocal.',
        photo: photoVille('villecresnes', 'chateau-gaillard.jpg', 'La façade de Château-Gaillard à Villecresnes, persiennes blanches, lucarnes et porche à colonnes', '**Château-Gaillard** : sur un parquet ou un meuble ancien, la vapeur contre les mites se teste avant de s’appliquer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Gaillard_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Cerçay et son pigeonnier',
        texte: 'De l’ancien château, il reste un **pigeonnier** et des écuries. Un pigeonnier, pour une mite des vêtements, ce sont surtout des **plumes**. Le même raisonnement vaut pour un nid vide coincé sous une gouttière : ses débris nourrissent des larves qui rejoignent ensuite les chambres. Aucune vapeur ne règle cela à distance. On retire le nid une fois les oiseaux partis, puis on traite la pièce du dessous.',
        photo: photoVille('villecresnes', 'pigeonnier-cercay.jpg', 'La tour carrée du pigeonnier de Cerçay à Villecresnes, toit de tuiles et lanternon, derrière un vieux mur de pierre', 'Le **pigeonnier de Cerçay** : les plumes laissées par les oiseaux figurent au menu de la mite des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pigeonnier_Cer%C3%A7ay_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le Bois d’Auteuil et les logements récents',
        texte: 'Près d’un quart des résidences principales (**24 %**) ont été terminées entre **2006 et 2020**. Une cuisine récente a des surfaces lisses, faciles à passer à la vapeur, mais ses caissons cachent des jointures et des trous de réglage. La larve de **mite alimentaire** s’y enfonce pour tisser. L’embout d’aspiration entre le premier, la chaleur suit, sans insister sur les collages et les panneaux fragiles.',
        photo: photoVille('villecresnes', 'derat-rue-du-bois-d-auteuil.jpg', 'Rue du Bois-d’Auteuil, maisons récentes, clôtures et talus enherbé, à Villecresnes', 'La **rue du Bois-d’Auteuil** : dans une cuisine récente, les cocons se logent dans les trous de réglage des étagères.', 'Chabe01 (plaque et tags floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bois_Auteuil_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'La rue de la Roseraie et la mémoire des roses',
        texte: 'La production de **roses** a compté dans l’histoire de Villecresnes et de ses voisines. Chez vous, la suite tient peut-être dans un vase : un bouquet que l’on a fait sécher, puis gardé. L’université du Kentucky range les **fleurs séchées** et les épis décoratifs parmi les aliments possibles de la mite alimentaire. La vapeur abîmerait le bouquet. Mieux vaut choisir : le bouquet part, ou il est surveillé de près.',
        photo: photoVille('villecresnes', 'rue-de-la-roseraie.jpg', 'Une longue haie persistante et des pavillons à toits de tuiles dans une rue de Villecresnes', 'La **rue de la Roseraie** : un bouquet de roses séchées, sur un buffet, peut devenir un foyer de mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Roseraie_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le long de la coulée verte',
        texte: 'La ligne à grande vitesse passe ici en tunnel, et au-dessus s’étire une promenade de **deux kilomètres**. Dans les pavillons qui la bordent, un abri ou un garage peut servir de réserve : **graines** pour la mangeoire, croquettes, couverture du chien. Cette couverture-là, un lavage à chaud lui convient. Le sac de graines, lui, ne se traite pas à la vapeur : on le contrôle, on l’enferme ou on le jette.',
        photo: photoVille('villecresnes', 'derat-coulee-verte-lgv.jpg', 'Pelouse, talus et allée de la coulée verte au-dessus du tunnel de la LGV à Villecresnes', 'La **coulée verte** : côté pavillons, une réserve de graines au garage peut entretenir des mites alimentaires.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_verte_LGV_Interconnexion_Est_-_Villecresnes.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avant de chauffer quoi que ce soit : reconnaître les mites de Villecresnes en photos',
    intro: 'La vapeur s’applique sur un meuble ou un tapis, jamais au hasard. Le bon support dépend de l’insecte, et l’insecte se reconnaît à ses ailes, à son adresse et à ce qu’il abîme.',
    items: [
      {
        nom: 'La mite des denrées sèches',
        texte: 'Ailes repliées, elle montre une large bande **gris crème** puis une partie **rouille à reflets cuivrés**. Nous l’appelons aussi **pyrale des fruits secs**. Sa vie dépend de la température : au-dessous d’une vingtaine de degrés, pas de papillon. Une cuisine tiède la fait donc travailler toute l’année. Là où elle se pose, il n’y a rien à traiter ; il faut remonter à la denrée où elle est née.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et ses ailes en deux parties, à chercher près des denrées sèches.' },
      },
      {
        nom: 'La même, au fond d’un caisson',
        texte: 'Desséchée, elle perd son éclat mais garde la frontière entre clair et foncé. Un caisson qui en contient plusieurs mérite l’aspirateur puis la vapeur, trous compris. Vérifiez la présence de **petites chenilles**, blanchâtres ou un peu roses, et de **voiles** dans les paquets : si vous en voyez, le cycle tourne encore.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : le caisson où on la trouve s’aspire et se traite jusque dans ses trous.' },
      },
      {
        nom: 'La mite de la penderie',
        texte: 'Un centimètre au plus, une robe **or pâle**, une préférence marquée pour l’obscurité : voici **Tineola bisselliella**. Elle n’a pas d’appétit, ses larves en ont pour elle. Elles grandissent au mieux autour de **28 °C**, ce que peut offrir l’arrière d’un radiateur ou une armoire adossée à un conduit. De 40 à 50 œufs suffisent à condamner un manteau.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle évite la lumière, ses larves apprécient la tiédeur d’une penderie.' },
      },
      {
        nom: 'La laine après leur passage',
        texte: 'Un trou net au revers, un duvet disparu, un **étui de soie** posé comme un grain de riz, des crottes qui imitent la **teinte du drap**. Avant de passer un tel textile à la vapeur, on lit l’étiquette : une laine fragile préfère le froid. Des mues hérissées de poils et aucune trace de soie orientent vers l’[anthrène à Villecresnes](/anthrenes/villecresnes).',
        photo: { ...PH_DEGATS, legende: 'Un **lainage endommagé** : la fibre décide entre vapeur, froid et nettoyage à sec.' },
      },
    ],
  },
  local: {
    titre: 'Chaleur douce, chaleur vive : pourquoi les mites s’installent dans les maisons villecresnoises',
    paras: [
      'La chaleur joue dans les deux camps. **Douce**, elle est l’alliée des mites. Un logement chauffé leur fait oublier l’hiver, et l’université du Kentucky estime que le cycle de la mite alimentaire peut tenir en **25 jours** lorsque tout lui convient. Un placard au-dessus du four, un cellier près de la chaudière : ces emplacements pratiques accélèrent les choses. **Vive** et précise, la même chaleur devient un outil de traitement.',
      'La nourriture fait le reste. Aux halles ou ailleurs, un sachet de noix, de semoule ou de pois cassés peut contenir quelques œufs invisibles. On n’en saura rien avant la première toile. Transvaser le contenu dans un **récipient fermé** ne prouve pas qu’il est sain, mais cela empêche la suite de se jouer sur toute l’étagère. C’est une petite discipline qui coûte un couvercle.',
      'Côté laine, l’occasion fait parfois le larron. La commune organise une **brocante** au début de septembre ; on peut en revenir avec un fauteuil garni, un tapis ou une veste de laine. Examinez l’envers et les coutures avant l’achat, isolez l’objet ensuite. Nous ne disons pas que ces textiles sont infestés : nous disons qu’il vaut mieux le vérifier dans l’entrée que dans la chambre.',
      'Enfin, il y a les volumes que l’on ne chauffe pas. Combles, abri, sous-sol. Les mites des vêtements s’y développent plus lentement, jusqu’à **deux ans** pour un cycle, donc plus discrètement. Au printemps, un tapis remonté du sous-sol peut ainsi rapporter dans une pièce tempérée des larves qui n’attendaient que cela.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Villecresnes (94440) : comment se déroule un passage à la vapeur',
    etapes: [
      { t: 'Vérifier que la vapeur a un sens', x: 'Vos photos nous indiquent l’espèce, la pièce et les matières. Un stratifié ? Oui. Une soie ancienne ? Non. Nous vous disons quelle méthode nous prévoyons et à quel prix : **dès 120 € TTC** pour une cuisine ou une penderie, devis gratuit pour une maison entière ([tarif d’un traitement des mites](/tarifs/mites)).' },
      { t: 'Retirer ce qui les nourrit', x: 'La chaleur ne remplace pas la poubelle. Le technicien écarte les denrées atteintes, sépare les lainages percés, inspecte le garage et les combles s’il y a lieu, puis **aspire** les rainures. Un support encombré de miettes ou de soie se traite mal.' },
      { t: 'Passer la vapeur, puis compléter', x: 'La buse avance lentement le long des joints, des taquets, des lisières de tapis. Ce qui craint la chaleur part au **froid**. Si les larves se sont glissées dans des fissures inaccessibles, un **insecticide ciblé** y est déposé, à l’écart de la nourriture, des habits et des matelas.' },
      { t: 'Refroidir et observer', x: 'La vapeur n’a pas d’effet prolongé : ce qui a échappé au passage peut encore sortir. Voilà pourquoi des **pièges à phéromones** prennent le relais, non pour éliminer, mais pour voir. La **garantie 1 an** couvre un nouveau passage si besoin, et l’attestation est remise sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villecresnes (94440) : cinq situations types, vapeur ou pas vapeur',
    cas: [
      { t: 'Oui à la vapeur : la cuisine équipée', x: 'Supposons des placards vidés, des denrées triées, et des cocons dans les perforations des panneaux. C’est le terrain idéal. Aspiration d’abord, vapeur sèche ensuite sur les trous, les joints et l’angle du plafond si la peinture le permet. La cuisine sert de nouveau une fois sèche.' },
      { t: 'Oui, avec un essai : le tapis de laine', x: 'Une teinture peut dégorger, une colle d’envers se décoller. Dans ce cas de figure, le technicien essaie sur un coin caché. Si le résultat est bon, les deux faces y passent. Sinon, le tapis est emballé pour un traitement par le froid.' },
      { t: 'Non : le manteau de fourrure', x: 'Imaginons une fourrure de famille, une larve au col, une penderie tiède. Ni vapeur ni lavage : la pièce part au froid, sous sac étanche. La chaleur, elle, servira sur les plinthes et le fond de l’armoire, après aspiration.' },
      { t: 'Non : le sac de riz', x: 'Aucun appareil ne rend consommable un aliment rempli de fils. Le sac infesté quitte la maison. Un petit sachet simplement douteux peut aller quatre jours au congélateur à −18 °C. Le traitement concerne l’étagère, pas son contenu.' },
      { t: 'Pas seulement : la maison touchée partout', x: 'Situation type d’un pavillon où l’on voit des papillons du sous-sol à l’étage. La vapeur traite les foyers, mais les larves dispersées demandent en plus un insecticide dans les fentes et un suivi par pièges. L’élimination prend plus de temps, et nous l’annonçons d’emblée.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Villecresnes : à qui revient le coût du traitement ?',
    paras: [
      'Près de trois ménages sur quatre (**73,7 %** des résidences principales, Insee 2023) sont propriétaires de leur logement à Villecresnes. Chez eux, le choix de la méthode et son règlement leur appartiennent. La seule vraie question est de savoir s’il faut traiter une pièce ou plusieurs, et le devis y répond.',
      'Pour un locataire, tout se joue à la date d’arrivée des mites. Des papillons nés d’un paquet que vous avez acheté sont à votre charge. Un logement livré avec ses larves ne l’est pas : l’article 6 de la loi du 6 juillet 1989 exige du bailleur un bien exempt de nuisibles et de parasites. Écrivez vite, gardez les photos, évitez de tout nettoyer avant.',
      'En immeuble, la désinsectisation d’un comble ou d’un local partagé passe par le **syndic**, ou par le bailleur dans le parc social, et compte parmi les charges récupérables. Nous précisons dans l’attestation la méthode utilisée, vapeur, froid ou insecticide. Pour savoir qui contacter en premier, reportez-vous à [notre article sur le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour traiter des mites à la vapeur à Villecresnes ?', a: 'Une pièce se traite à partir de **120 € TTC**, vapeur comprise lorsqu’elle convient. Une maison entière, avec garage ou combles, reçoit un devis gratuit. Les facteurs qui comptent sont expliqués sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'La vapeur tue-t-elle aussi les œufs de mites ?', a: 'La chaleur agit sur ce qu’elle touche : œufs, larves et cocons compris. Toute la difficulté est de les atteindre. Un œuf protégé dans un paquet ou un repli profond lui échappe. C’est pour cela que le tri et l’aspiration passent toujours avant.' },
    { q: 'Puis-je utiliser mon nettoyeur vapeur de ménage contre les mites ?', a: 'Pour l’entretien d’une étagère vide, pourquoi pas. Mais un appareil qui mouille abîme les panneaux, et un passage rapide laisse les cocons intacts. Si des larves reviennent, le foyer n’a pas été trouvé : c’est lui que nous cherchons en premier.' },
    { q: 'J’ai trouvé un tapis à la brocante de Villecresnes : comment m’assurer qu’il est sain ?', a: 'Laissez-le hors des chambres, dépliez-le sous une bonne lumière et regardez l’envers, les franges, les coutures. Soie, grains colorés, zones pelées : emballez-le et montrez-nous une photo. Sans aucun signe, une aspiration complète des deux faces reste prudente.' },
    { q: 'Mes roses séchées attirent-elles vraiment des mites alimentaires ?', a: 'Elles le peuvent. L’université du Kentucky cite les fleurs séchées et les épis de décoration parmi les supports possibles. Regardez le bouquet de près, à la lumière : des larves, des fils ou une poussière granuleuse doivent vous alerter.' },
    { q: 'Vous intervenez aussi à Cerçay et au Bois d’Auteuil ?', a: 'Oui, comme dans tous les quartiers de la commune. Indiquez-nous seulement le type de logement, ancien ou récent, et les matériaux : bois ciré, stratifié, moquette collée. Ces détails décident du matériel que nous emportons.' },
    { q: 'Mon garage villecresnois sent le renfermé et abrite des sacs de graines : risque-t-on des mites ?', a: 'L’odeur ne prouve rien, les sacs ouverts sont le vrai sujet. Contrôlez-les, puis passez à un contenant rigide et étanche. Si des papillons volent déjà dans la maison, dites-nous en priorité ce que contient le garage.' },
    { q: 'Les larves meurent-elles si je baisse le chauffage ?', a: 'Non. En dessous d’environ 20 °C, la mite alimentaire ne donne plus de papillons, mais elle n’est pas éliminée pour autant. Pour tuer par le froid, il faut un congélateur : quatre jours à −18 °C pour un petit sachet, deux semaines au minimum pour un textile.' },
    { q: 'Peut-on laver à chaud tous les vêtements d’une penderie infestée ?', a: 'Ceux dont l’étiquette l’autorise, oui. Le sèche-linge et le nettoyage à sec sont d’autres possibilités. Pour la soie, la fourrure ou la laine qui feutre, on préfère le froid. Nous faisons les tas avec vous pour éviter une erreur irréparable.' },
    { q: 'La vapeur sèche mouille-t-elle les meubles ?', a: 'Très peu, c’est son intérêt. Une surface traitée retrouve son état rapidement, et l’on garde la main sur la durée d’application. Nous évitons toutefois le bois brut fragile, certains vernis et les papiers peints ; en cas de doute, un test précède le passage.' },
    { q: 'Quels aliments faut-il sortir avant votre passage ?', a: 'Tous ceux du placard concerné. Posez-les sur une table, sans trier définitivement : le technicien ouvrira farine, céréales, pâtes, légumes secs, chocolat, cacao, thé et épices. Vous trouverez la marche à suivre dans l’article [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).' },
    { q: 'Que mangent les mites des vêtements en dehors des pulls ?', a: 'Les tapis de laine, les plumes d’un oreiller, le feutre d’un chapeau, le cuir, la fourrure, la soie. Les vêtements que l’on porte régulièrement sont rarement touchés. Cherchez donc du côté de ce qui ne bouge pas.' },
    { q: 'Comment savoir si c’est la mite des vêtements ou l’anthrène ?', a: 'La mite file de la soie, l’anthrène abandonne des peaux poilues. Les deux trouent les mêmes lainages. Une loupe et une lampe suffisent en général, sinon envoyez la photo. L’article sur [l’origine des anthrènes](/blog/anthrenes-origine-traitement) donne d’autres repères.' },
    { q: 'Les mites sont-elles dangereuses pour la santé ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre de maladie. La mite des vêtements peut provoquer des réactions allergiques. Ne mangez pas un aliment souillé, et consultez un médecin ou un pharmacien si vous avez un doute.' },
    { q: 'Pourquoi ne pas mettre un répulsif parfumé dans l’armoire ?', a: 'Parce qu’il ne tue pas les larves installées. Même le bois de cèdre se montre rarement efficace, d’après l’université du Kentucky. Quant aux boules au paradichlorobenzène, leur usage biocide est interdit dans l’Union européenne depuis 2008.' },
    { q: 'Les pièges à phéromones sont-ils utiles après la vapeur ?', a: 'Oui, comme témoins. Ils attrapent des mâles et montrent si l’activité cesse. Sans eux, on se fierait à une impression. Ils ne valent pas traitement, puisque femelles, œufs et larves leur échappent.' },
    { q: 'Faut-il éloigner les enfants et les animaux pendant l’intervention ?', a: 'De la pièce traitée, oui, le temps du passage : la vapeur brûle. Après, l’accès dépend de la méthode. Pour un insecticide ciblé, le technicien vous donne le délai de retour et les gestes à respecter.' },
    { q: 'Combien de semaines avant d’être sûr du résultat ?', a: 'Pour la cuisine, comptez au moins la durée d’un cycle, une cinquantaine de jours en moyenne. Pour la penderie, soyez plus patient. Des pièges vides et des étagères sans fil neuf sont de bons signes ; la garantie d’un an couvre l’attente.' },
    { q: 'Intervenez-vous près de Villecresnes, à Santeny ou à Mandres ?', a: 'Oui : [mites à Santeny](/mites/santeny), [mites à Mandres-les-Roses](/mites/mandres-les-roses), [mites à Marolles-en-Brie](/mites/marolles-en-brie), [mites à Boissy-Saint-Léger](/mites/boissy-saint-leger) et [mites à Limeil-Brévannes](/mites/limeil-brevannes). La page [service mites](/services/mites) présente la méthode pour toute la région.' },
    { q: 'Que préciser quand j’appelle votre exterminateur ?', a: 'L’insecte vu, la pièce, et les matières autour : carrelage, bois, moquette, laine. Une photo aide plus que tout. Le **07 68 07 72 19** et WhatsApp fonctionnent tous les jours, et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Villecresnes', 'cuisson à la vapeur, quartiers, halles, pigeonnier, roses, coulée verte'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Villecresnes (94440) : chaud, froid, et 7 choses à savoir',
      points: [
        '**La vapeur sèche** traite étagères, joints et tapis solides, sans produit.',
        '**Elle ne trie pas** : la denrée ou le lainage infesté doit être trouvé d’abord.',
        '**Elle ne dure pas** : après son passage, seuls des rangements étanches protègent.',
        '**Le froid** prend le relais pour la soie, la fourrure et la laine fine.',
        '**L’insecticide ciblé** reste réservé aux fentes, loin de vos aliments et de vos vêtements.',
        '**Budget** : à partir de 120 € TTC la pièce, devis gratuit pour davantage ([détails](/tarifs/mites)).',
        '**Urgence** : réponse 7j/7, tarif identique le soir et le dimanche, garantie d’un an.',
      ],
    },
    barometre: 'Seuils de température, durées, nombre d’œufs : ces valeurs proviennent des documents listés en fin de page, que chacun peut consulter. Pour distinguer nos deux insectes en un tableau, lisez [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Rien ne sert de chauffer un placard si l’insecte est un autre. Un détour par [identifier un nuisible](/identifier-nuisible) prend une minute et évite un traitement inutile.',
    methodes: {
      titre: 'Vapeur sèche et autres méthodes : le bon traitement anti-mites pour chaque matière à Villecresnes',
      intro: 'Nous aimons la vapeur, sans en faire une religion. Voici ce que chaque technique sait faire, et ce qu’elle ne sait pas.',
      items: [
        { t: 'L’aspiration, avant tout le reste', x: 'Elle enlève la matière : miettes, soie, larves, cocons décollés. Sans elle, la vapeur travaille à travers une couche de saletés. Le sac plein est fermé et sorti de la maison.' },
        { t: 'La vapeur sèche, pour le dur et le résistant', x: 'Stratifié, carrelage, métal, tapis solides, assises garnies. Elle agit sur place, au contact. Sa limite : aucune action rémanente, et des matières qui la refusent.' },
        { t: 'Le froid, pour le précieux', x: 'De −18 à −20 °C, deux semaines au moins, sac étanche. C’est lent, silencieux et respectueux des fibres que la chaleur ferait rétrécir.' },
        { t: 'Le lavage chaud ou le nettoyage à sec', x: 'La solution de tous les jours pour ce qui passe en machine ou chez un professionnel du textile. Elle traite le vêtement ; la penderie doit l’être aussi.' },
        { t: 'L’insecticide ciblé et les pièges', x: 'Le premier pour les interstices où ni air ni chaleur n’arrivent, posé par un titulaire du Certibiocide. Les seconds pour contrôler, semaine après semaine, que rien ne redémarre.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que vous gagnez à confier vos mites à une société de désinsectisation à Villecresnes',
      items: [
        { t: 'Le bon degré au bon endroit', x: 'Nous savons où la chaleur est utile et où elle abîme. Un essai discret précède tout traitement d’une matière douteuse.' },
        { t: 'Un choix expliqué', x: 'Pourquoi la vapeur ici et le froid là, pourquoi un insecticide ou pourquoi pas : vous avez la réponse avant le début du travail.' },
        { t: 'Une enquête jusque dans les annexes', x: 'Garage, combles, sous-sol : nous allons chercher la source, même quand les papillons ne volent que dans la cuisine.' },
        { t: 'Un prix sans variation d’horaire', x: 'À partir de 120 € TTC pour une pièce, le mardi à midi comme le dimanche en soirée.' },
        { t: 'Des voisins qui n’en sauront rien', x: 'Le véhicule peut être banalisé si vous le demandez au moment de fixer la visite.' },
        { t: 'Un an de suivi', x: 'La garantie, l’attestation et des consignes de rangement écrites complètent chaque traitement.' },
      ],
    },
    attente: {
      titre: 'Mites à Villecresnes : ce qu’il faut faire, et ne pas faire, avant l’arrivée de la vapeur',
      faire: [
        'Photographier **insectes, fils et trous** sans rien déplacer.',
        'Libérer **le placard ou la penderie** à traiter.',
        'Garder les **étiquettes d’entretien** des vêtements à portée de main.',
        'Mettre à part les textiles **fragiles**, chacun dans un sac clos.',
        'Signaler un **meuble ciré, verni ou ancien** au téléphone.',
      ],
      eviter: [
        'Laver les étagères **à grande eau** : l’humidité n’élimine pas les cocons.',
        'Mettre un lainage au **sèche-linge** sans avoir lu son étiquette.',
        'Diffuser un **insecticide en aérosol** près des aliments.',
        'Pousser le **chauffage** dans l’idée d’étouffer les larves.',
        'Remettre les courses en place **avant la visite**.',
      ],
      note: 'La penderie vous inquiète plus que la cuisine ? Notre dossier [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention) complète cette liste.',
    },
    tarifsIntro: 'À Villecresnes, le prix d’un traitement contre les mites varie avec la surface à passer à la vapeur, les textiles à confier au froid et le nombre de pièces. Vos photos suffisent pour un devis gratuit.',
    garantie: {
      titre: 'Mites à Villecresnes : la vapeur s’évapore, la garantie reste',
      paras: [
        'Soyons clairs sur ce point : une fois l’appareil éteint, la chaleur ne protège plus rien. Un cocon resté hors d’atteinte peut donner un papillon dans les semaines suivantes. Si c’est un cas isolé, notez-le et laissez le piège faire son travail de témoin.',
        'Si des larves apparaissent de nouveau, la **garantie d’un an** s’applique : nous revenons, nous cherchons ce qui a survécu et nous traitons encore si besoin, quitte à changer de méthode. De votre côté, tenez les aliments secs sous couvercle et ne rangez aucun lainage sans l’avoir nettoyé.',
      ],
    },
    pros: {
      titre: 'Professionnels de Villecresnes : traiter les mites sans arrêter l’activité',
      intro: 'Commerces, restauration, hébergement, activités culturelles : la vapeur sèche rend service là où l’on veut limiter les produits et reprendre vite le travail.',
      items: [
        { t: 'Cuisines professionnelles', x: 'Rayonnages en métal et carrelage acceptent bien la chaleur. Nous sortons les denrées avec vous, traitons, posons des pièges et remettons une attestation, utile au regard du règlement (CE) n° 852/2004.' },
        { t: 'Commerçants et marché', x: 'Bacs, caisses, étagères de réserve : contrôle des lots secs, nettoyage des supports, traitement hors des heures de vente.' },
        { t: 'Maisons de retraite et hébergements', x: 'Couvertures, tapis, fauteuils : passage chambre par chambre, en limitant l’insecticide et en respectant le repos des résidents.' },
        { t: 'Lieux culturels et associations', x: 'Costumes, tentures, décors de feutre : inspection des réserves et tri entre lavage, vapeur et froid. Pour un suivi régulier, voyez la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder les mites à distance à Villecresnes une fois l’élimination terminée',
      items: [
        { t: 'Éloigner les réserves de la chaleur', x: 'Farines et fruits secs supportent mieux un placard frais que l’étagère au-dessus du four. Leurs parasites, eux, préfèrent l’inverse.' },
        { t: 'Fermer avec un joint', x: 'Un bocal qui claque vaut mieux qu’une pince sur un sachet. Vérifiez le caoutchouc de temps en temps.' },
        { t: 'Nettoyer avant l’été les lainages d’hiver', x: 'Lavés ou confiés au nettoyage à sec, puis glissés dans une housse close, ils n’offrent plus la sueur qui attire les larves.' },
        { t: 'Inspecter ce qui vient d’occasion', x: 'Fauteuil, tapis, manteau : un arrêt dans l’entrée, un regard dans les coutures, une aspiration, puis seulement la chambre.' },
        { t: 'Passer l’aspirateur où l’air est tiède', x: 'Derrière un radiateur, sous une armoire, le long d’un conduit : la poussière de laine s’y dépose et les larves y sont bien.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villecresnes (94440) : nous venons avec la vapeur et le reste',
      paras: [
        'Un nourrisson à la maison et des vers dans les céréales, un stock alimentaire en jeu, une tenue de cérémonie attaquée : ces cas passent en **urgence**. Le tarif ne grimpe pas, que vous appeliez un lundi matin ou un dimanche soir.',
        'Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**, et vous savez ce qui doit être isolé, ce qui peut être chauffé et ce que cela coûtera. Le technicien part de Saint-Maurice équipé pour les deux types de mites.',
      ],
    },
    mairieNote: 'La **mairie de Villecresnes** n’effectue pas de traitement contre les mites chez les particuliers. Locataire, tournez-vous vers votre **propriétaire** ; en copropriété, vers le **syndic**. Un signalement au service d’hygiène se justifie quand un local insalubre ou abandonné propage des insectes aux logements proches.',
  },
}

export default fiche
