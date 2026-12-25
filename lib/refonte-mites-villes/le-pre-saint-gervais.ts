// Mites au Pré-Saint-Gervais (25/12/2026). Angle : le regard et la source. La ville garde les petits édifices de pierre d’où l’on surveillait l’eau captée pour Paris ; on ouvre de même quelques points de visite dans le logement pour remonter à la source des mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-pre-saint-gervais.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93061', 'Le Pré-Saint-Gervais')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un « regard », au Pré-Saint-Gervais, c’est une petite maison de pierre que l’on ouvrait pour surveiller l’eau venue des collines. Contre les mites, nous procédons pareil : quelques points de visite bien choisis dans la cuisine, la penderie et la cave, et la source finit par se montrer.',
  societe: {
    titre: 'Mites au Pré-Saint-Gervais (93310) : une société de désinsectisation qui ouvre les bons regards',
    paras: [
      'Dès le Moyen Âge, des sources captées sur les hauteurs du **Pré-Saint-Gervais** et de Belleville ont donné à boire à Paris. L’eau circulait sous terre ; des **regards** permettaient de la contrôler sans creuser partout. L’idée nous plaît, car une infestation de mites coule elle aussi en silence, d’un paquet vers une fente, d’un tapis vers une armoire. Plutôt que de tout démonter, on ouvre aux endroits qui parlent.',
      'Encore faut-il savoir quelle eau l’on suit. Les larves de la **mite alimentaire** vivent dans les denrées sèches, celles de la **mite des vêtements** dans la laine, la soie, les plumes, le feutre ou le cuir. Aucune des deux ne passe d’un régime à l’autre. Notre **société de désinsectisation** nomme donc l’insecte avant de choisir ses points de contrôle, et une photo y suffit dans bien des cas.',
      'La commune est minuscule, **0,70 km²**, et très peuplée : l’Insee y recense **16 993 habitants**. Neuf logements sur dix environ sont des appartements. Un technicien **Certibiocide** doit donc savoir mener un traitement dans une cuisine étroite comme dans une maison de la **Villa du Pré**. Les nôtres partent de Saint-Maurice, sept jours sur sept, week-ends et soirées inclus.',
    ],
  },
  chiffres: [
    { valeur: '24 196', texte: 'habitants par km² au Pré-Saint-Gervais : une densité où le placard du voisin n’est jamais loin du vôtre.', source: GEO },
    { valeur: '89,4 %', texte: 'des logements gervaisiens étaient des appartements en 2018 : le palier et la cave font partie de l’enquête.', source: wiki('Le Pré-Saint-Gervais', 'habitat et logement') },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire : la source se remet vite à couler si un seul sachet est oublié.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ, voilà la température préférée des larves de la mite des vêtements : le mur derrière le radiateur est un regard à ouvrir.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Où chercher les mites au Pré-Saint-Gervais, de la fontaine aux tours du Belvédère',
    intro: 'La plus petite commune de Seine-Saint-Denis passe en quelques rues de la maison à jardin à la tour de grande hauteur. Pour chaque type de bâti, voici le premier endroit que nous demandons à voir.',
    zones: [
      {
        nom: 'Le centre, la fontaine et le marché',
        texte: 'Mairie, marché, rue commerçante : on achète à deux pas de chez soi dans ce vieux quartier. Les courses y sont la première piste, car une denrée peut héberger des œufs avant même d’être payée. Notre premier regard est donc l’**étagère des provisions ouvertes** : semoule, noix, riz, cacao, thé. On soulève chaque rabat, on incline chaque sachet vers la lampe, et l’on écoute surtout ce que dit la soie : des grains qui restent collés n’ont rien à faire dans un paquet sain.',
        photo: photoVille('le-pre-saint-gervais', 'fontaine-du-pre.jpg', 'La vieille fontaine de pierre du Pré-Saint-Gervais et sa niche, devant des façades d’immeubles', 'La **fontaine du Pré** : l’eau y arrivait de loin sans que l’on voie son chemin, comme les mites qui sortent d’un paquet oublié.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fontaine_du_Pr%C3%A9-Saint-Gervais_-_Le_Pr%C3%A9-Saint-Gervais_-_01.jpg'),
      },
      {
        nom: 'La Villa du Pré et ses avenues privées',
        texte: 'Grande Avenue, avenue des Acacias, avenue des Marronniers : cet ensemble de voies privées réunit des maisons avec jardins sous de vieux arbres. Une maison ajoute des regards que l’appartement n’a pas : la **trappe du grenier**, l’appentis, le dessous de l’escalier. Un nid d’oiseau vide sous la toiture, une couverture de laine posée sur une malle, et la mite des vêtements a de quoi vivre loin des chambres. Nous regardons là-haut avant de condamner l’armoire.',
        photo: photoVille('le-pre-saint-gervais', 'grande-avenue.jpg', 'Des grilles de jardins et de hauts arbres bordent la Grande Avenue de la Villa du Pré', 'La **Grande Avenue de la Villa du Pré** : dans ces maisons à jardin, le grenier est un point de contrôle à part entière contre les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grande_Avenue_-_Le_Pr%C3%A9-Saint-Gervais_(FR93)_-_2021-04-28_-_2.jpg'),
      },
      {
        nom: 'Le Belvédère, entre villas et grandes tours',
        texte: 'Sur la pente de la colline de Belleville, des villas anciennes voisinent avec des tours comme celles des **Marronniers** ou de **Babylone**. Dans un immeuble de seize ou dix-neuf étages, le chauffage ne laisse guère de saison froide : la mite alimentaire peut s’y reproduire l’hiver, pourvu qu’il fasse à peu près **20 °C**. Le regard à ouvrir est ici en hauteur, à la **jonction du mur et du plafond**, où les larves montent se transformer. Un cocon trouvé là nous dit quel placard interroger en dessous.',
        photo: photoVille('le-pre-saint-gervais', 'regard-du-trou-morin.jpg', 'Un petit édifice de pierre au toit en gradins, percé d’un œil rond : le regard du Trou-Morin', 'Le **regard du Trou-Morin** : on l’ouvrait pour contrôler l’eau des collines, nous ouvrons de même quelques points précis pour trouver les mites.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Regard_du_Trou-Morin_-_Le_Pr%C3%A9-Saint-Gervais_-_01.jpg'),
      },
      {
        nom: 'Jean-Jaurès et la cité-jardin de 1933',
        texte: 'Le sud de la ville compte des tours des années 1960 et 1970 et une **cité-jardin de brique rouge**, faite de petits bâtiments de trois à cinq étages. Quand la cave existe, elle est notre premier regard : l’université du Kentucky range le vieux tapis entreposé au sous-sol parmi les origines classiques des mites des vêtements. Le lien avec un pull troué dans les étages paraît lointain ; il devient évident dès que l’on déroule le tapis.',
        photo: photoVille('le-pre-saint-gervais', 'place-henri-sellier.jpg', 'Une allée en pente, une haie taillée et un lilas en fleur devant de petits immeubles de la cité-jardin', 'La **place Henri-Sellier** : dans un immeuble avec caves, un tapis de laine oublié en bas peut entretenir les mites d’une chambre en haut.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Henri_Sellier_-_Le_Pr%C3%A9-Saint-Gervais_(FR93)_-_2021-04-27_-_1.jpg'),
      },
      {
        nom: 'Le nord, ses ateliers et ses sentes',
        texte: 'Au nord, maisons et ateliers s’imbriquent, et quelques **sentes** étroites rappellent l’ancien village. Dans un local de travail, la mite trouve parfois du feutre, des chutes de laine, un fauteuil en attente. Dans le logement mitoyen, elle trouve la penderie. Le regard utile est alors la **cloison commune** : plinthe, passage de tuyau, porte de communication condamnée. Nous vérifions des deux côtés lorsque les occupants sont d’accord.',
        photo: photoVille('le-pre-saint-gervais', 'sente-des-marchais.jpg', 'La sente des Marchais, étroite, entre un vieux mur de moellons et une façade crépie', 'La **sente des Marchais** : dans un bâti aussi serré, une réserve de laine ou de feutre d’un côté du mur concerne aussi l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sente_Marchais_-_Le_Pr%C3%A9-Saint-Gervais_(FR93)_-_2021-04-28_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites au Pré-Saint-Gervais : quatre images à comparer avec la vôtre',
    intro: 'Tenez votre photo à côté de celles-ci. Une aile de deux teintes mène à la cuisine, une aile d’un seul or mène à l’armoire. Vous n’avez que des dégâts et pas d’insecte ? Envoyez-les quand même : ils parlent aussi.',
    items: [
      {
        nom: 'Sur le carrelage de la cuisine : la pyrale',
        texte: 'Elle se pose à plat, ailes repliées, et montre une première moitié **grise et pâle**, une seconde d’un **brun cuivré**. C’est l’adulte de la mite alimentaire. Une femelle peut laisser jusqu’à **300 œufs**. Un seul papillon aperçu ne dit pas depuis combien de temps la source coule ; un placard qui en libère une dizaine laisse penser qu’elle coule depuis un moment.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : l’aile grise puis cuivrée indique que la source est dans une denrée.' },
      },
      {
        nom: 'Derrière un bocal : le papillon desséché',
        texte: 'Un cadavre se lit comme un relevé. Il prouve qu’une génération est allée jusqu’au bout, donc qu’un aliment a nourri des larves assez longtemps. Celles-ci mesurent **12 à 14 mm** à la fin de leur croissance, d’un blanc terne qui tire vers le rose. Regardez les denrées situées à moins d’un mètre, puis celles que l’on croit protégées par leur carton.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : elle signale qu’une denrée proche a déjà nourri des larves.' },
      },
      {
        nom: 'Au fond de l’armoire : l’insecte doré',
        texte: 'Plus petite qu’on ne l’imagine, **7 à 10 mm**, la mite des vêtements brille d’un jaune paille. Elle s’éloigne de la clarté, ne mange pas une fois adulte, et pond **40 à 50 œufs** dans les fibres. Celle que vous dérangez en décrochant une veste sort de son abri ; notez l’endroit exact, car il vaut toutes les explications.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** et son or uniforme : dérangée dans l’ombre, elle montre où ouvrir le prochain regard.' },
      },
      {
        nom: 'Sur le tissu : l’empreinte des larves',
        texte: 'Un trou n’est pas toujours l’œuvre d’une mite. Ce qui l’accuse, ce sont les **fourreaux de soie**, les plaques feutrées et des crottes qui ont pris la teinte du lainage. Les larves, blanc crème, atteignent environ **1,3 cm**. Sans soie, mais avec des dépouilles poilues, l’enquête s’oriente vers l’anthrène, que nous traitons aussi.',
        photo: { ...PH_DEGATS, legende: 'Des **fibres mangées et des crottes** sur la laine : l’empreinte d’une larve, même quand le papillon a disparu.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi la source des mites se tarit mal dans une ville aussi dense',
    paras: [
      'Une ville de **70 hectares** où vivent près de dix-sept mille personnes laisse peu de place aux rangements. Si votre appartement n’a ni cellier ni dressing, les provisions, les valises et les manteaux d’hiver finissent dans les mêmes volumes : au-dessus des meubles, sous le lit, dans l’entrée. Plus un objet est coincé derrière un autre, moins on l’ouvre, et moins on l’ouvre, plus une larve y reste tranquille.',
      'La densité joue une seconde fois avec les **voisins**. La pyrale vole, et un paquet infesté chez quelqu’un peut envoyer des adultes sur tout un palier. À l’inverse, la mite des vêtements se trahit rarement hors de la pièce qu’elle occupe : si vos lainages sont troués, la source est plus probablement chez vous, dans un tapis, un coussin de plumes ou une doublure.',
      'Il y a aussi le temps qui passe. Une denrée grossièrement moulue, une boîte de croquettes entamée, un fond de pistaches gardé après une fête : chacun peut entretenir un cycle complet, qui dure le plus typiquement **une cinquantaine de jours** et descend parfois à **25**. Quand on jette le paquet coupable, les larves déjà parties se transformer sortent encore. On croit que rien n’a marché, on se décourage, on arrête de chercher. C’est là que la source reprend.',
      'Enfin, le réflexe d’asperger n’atteint pas ce qui compte. Un aérosol tue quelques adultes en vol, tandis que les larves restent protégées dans la farine ou sous leur toile. Aucun produit du commerce ne remplace le repérage : tarir une source, c’est la trouver, la retirer, puis assainir le conduit, c’est-à-dire les fentes et les angles qu’elle a déjà remplis.',
    ],
  },
  intervention: {
    titre: 'Notre traitement contre les mites au Pré-Saint-Gervais, du premier regard au dernier contrôle',
    etapes: [
      { t: 'Lire vos photos et fixer le prix', x: 'Un papillon, un dégât, une vue du placard : nous en déduisons l’espèce et l’ampleur probable. Le tarif débute à **120 € TTC pour une pièce**. Pour un logement entier, un atelier ou un commerce, nous préparons un devis sans frais ([combien coûte un traitement ?](/tarifs/mites)).' },
      { t: 'Ouvrir les points de visite', x: 'Le technicien contrôle une série d’endroits dans l’ordre : denrées ouvertes, dessus et dessous d’étagères, angles hauts, textiles immobiles, bords de tapis, puis cave ou grenier. Chaque point est déclaré net ou atteint. La source se trouve à l’endroit où les indices se resserrent.' },
      { t: 'Tarir la source et assainir autour', x: 'L’objet infesté est isolé. Puis viennent l’**aspiration** des cocons et des fentes, la **vapeur sèche** sur les surfaces qui la tolèrent, le **froid** pour les étoffes fines et, si besoin, un **insecticide** déposé au seul creux des interstices. Aucune application sur ce que vous mangez, portez ou placez dans votre lit.' },
      { t: 'Garder un regard ouvert', x: 'Un piège à phéromones reste en place pour surveiller les mâles éventuels. Il renseigne, il ne traite pas. La **garantie d’un an** démarre, et vous recevez sur demande une attestation pour votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Pré-Saint-Gervais (93310) : cinq cas d’école',
    cas: [
      { t: 'Le studio où tout tient dans un placard', x: 'Pâtes, thé, pulls d’hiver et valise partagent la même porte. Dans ce cas d’école, deux mites peuvent cohabiter sans se concurrencer. Nous séparerions d’abord les denrées des textiles, puis nous traiterions le meuble vide, tablette par tablette, avant de le remplir à nouveau dans des contenants fermés.' },
      { t: 'Une tour, un palier, trois cuisines', x: 'Trois ménages voient des papillons depuis des semaines et chacun soupçonne l’autre. Situation type : une visite groupée ferait gagner du temps. Le foyer apparaît chez l’un, les deux autres n’ont que des passagers. Une cuisine demande alors un traitement complet, les autres une simple surveillance.' },
      { t: 'La maison à jardin et le duvet du grenier', x: 'Imaginons une couette de plumes gardée sous les tuiles pour les invités. Elle paraît intacte. En la retournant, on découvrirait des tubes de soie le long des coutures. La couette serait traitée au froid ou sacrifiée selon son état, et le plancher du grenier aspiré entre les lames.' },
      { t: 'L’atelier de couture mitoyen', x: 'Un rouleau de drap de laine posé contre un mur attire des larves, et la voisine trouve des trous dans ses écharpes. Dans ce scénario, nous examinerions les deux côtés de la cloison, avec l’accord de chacun, pour savoir lequel a contaminé l’autre, puis nous traiterions les plinthes des deux pièces.' },
      { t: 'Le locataire sur le départ', x: 'L’état des lieux approche et des cocons pendent sous les meubles hauts. Un traitement avant la remise des clés, avec une attestation, évite une discussion pénible. On commence par vider les placards, ce que le déménagement impose de toute façon, et la pièce vide se traite dans les meilleures conditions.' },
    ],
  },
  quiPaie: {
    titre: 'Le Pré-Saint-Gervais : traitement des mites en HLM, en location privée, en copropriété',
    paras: [
      'D’après Wikipédia, environ quatre résidences principales sur dix y sont des **logements sociaux**. Que le bailleur soit public ou privé, la règle de départ est identique : des mites arrivées avec vos provisions ou développées dans vos lainages sont à traiter à vos frais.',
      'En revanche, si elles étaient déjà présentes à l’entrée dans les lieux, le bailleur a manqué à son obligation. La **loi de 1989 sur les rapports locatifs**, à son article 6, exige un logement décent, exempt d’infestation de nuisibles et parasites. Le bon réflexe : des photos datées, un courrier, et aucune provision dans les placards en attendant la réponse.',
      'Quant aux **caves, gaines et greniers communs**, c’est au gestionnaire de l’immeuble de les faire désinsectiser ; ce poste figure parmi les charges récupérables. Quand plusieurs logements sont touchés, un courrier signé à plusieurs pèse davantage. Notre dossier sur [le partage des frais entre locataire, bailleur et syndic](/blog/nuisibles-location-copropriete-qui-paie) détaille les situations.',
    ],
  },
  faq: [
    { q: 'Des papillons viennent-ils du logement d’à côté, dans une ville aussi dense ?', a: 'C’est possible pour la mite alimentaire, qui vole d’une cuisine à l’autre par une porte ou une gaine. Faites d’abord l’inventaire de vos denrées. Si rien n’est atteint et que les visites se répètent, parlez-en à vos voisins de palier avant de payer un traitement inutile.' },
    { q: 'Combien prend votre société pour des mites au Pré-Saint-Gervais ?', a: 'Notre prix démarre à **120 € TTC** pour traiter une pièce. L’accès difficile à une cave, un second foyer ou un local professionnel conduit à un devis, toujours gratuit et envoyé avant le déplacement. La page [tarifs contre les mites](/tarifs/mites) donne le détail.' },
    { q: 'J’ai très peu de rangement : comment séparer l’alimentaire des textiles ?', a: 'Attribuez un contenant à chaque famille. Les denrées sèches vont dans des boîtes rigides à joint, les lainages propres dans des housses closes. Même posés dans le même meuble, les deux univers ne communiquent plus, et une fuite se repère vite.' },
    { q: 'Ma cave de la cité-jardin sent le renfermé, un tapis y est roulé : que risque-t-il ?', a: 'S’il contient de la laine, il peut héberger des larves pendant des mois. Déroulez une extrémité sur place, à la lampe, sans le remonter. De la soie, des zones pelées ou de petits grains colorés ? Laissez-le fermé dans un sac et montrez-nous une photo.' },
    { q: 'Une maison de la Villa du Pré est-elle plus exposée qu’un appartement ?', a: 'Pas forcément plus, mais autrement. Elle offre un grenier, parfois un appentis, des nids sous la toiture et des réserves de jardin. L’appartement, lui, partage des gaines et un palier. Le nombre de points à visiter change, la méthode reste identique.' },
    { q: 'Les larves peuvent-elles traverser un sachet en plastique ?', a: 'Un emballage fin ou mal refermé ne les arrête pas : un sachet plié avec une pince n’est pas fermé. Un bocal en verre à joint ou une boîte épaisse les retient. L’objectif est double, protéger ce qui est sain et confiner ce qui serait déjà atteint.' },
    { q: 'Au seizième étage d’une tour, puis-je vraiment avoir des mites ?', a: 'Oui. Elles peuvent monter avec les courses, un tapis ou un vêtement. Une fois à l’intérieur, la chaleur de l’immeuble leur convient toute l’année. L’altitude ne protège de rien.' },
    { q: 'Je tiens un commerce de bouche près du marché : que vérifiez-vous ?', a: 'Les sacs ouverts, le dessous des palettes, les étagères du fond, les retours de marchandise et les angles hauts de la réserve. Le règlement (CE) n° 852/2004 impose de maîtriser les nuisibles là où des denrées sont stockées. Nous passons en dehors des heures de vente.' },
    { q: 'Mon armoire est ancienne et pleine de fentes : faut-il s’en séparer ?', a: 'Non. Un meuble en bois se vide, s’aspire dans chaque rainure, puis se traite selon sa finition. Les larves de mites n’y mangent pas le bois, elles s’y abritent. Après le traitement, le meuble reprend sa place.' },
    { q: 'Peut-on avoir les deux mites en même temps dans un petit appartement ?', a: 'Oui, et l’une n’amène pas l’autre : il y a alors deux sources distinctes, une denrée et un textile. Le traitement se mène en deux temps, cuisine puis penderie. Notre article sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à répartir les indices.' },
    { q: 'Faut-il laver tout le linge de la maison avant le traitement ?', a: 'Non, seulement les matières animales exposées : laine, soie, cachemire, feutre, plumes. Un drap de coton propre n’intéresse pas les larves de la mite des vêtements. Commencez par la pièce atteinte et ce qui la touchait dans l’armoire.' },
    { q: 'Le froid du congélateur vient-il à bout des œufs ?', a: 'Oui, à condition de respecter les durées publiées. Pour un petit paquet de graines, **−18 °C pendant quatre jours**. Pour un lainage, un sac étanche entre **−18 et −20 °C pendant deux semaines ou plus**. En dessous de ces temps, le résultat n’est pas assuré.' },
    { q: 'Les mites sont-elles un signe de saleté ?', a: 'Non. Un sachet acheté la veille peut être infesté, et la plus soignée des garde-robes contient parfois un vieux chapeau de feutre. Le ménage aide à repérer les traces plus tôt, sans rendre un logement imperméable.' },
    { q: 'Mon bébé a touché un tapis infesté : dois-je m’inquiéter ?', a: 'Les mites ne piquent pas et ne sont pas connues pour transmettre une maladie. Une allergie reste envisageable avec la mite des vêtements. Tenez l’enfant éloigné du tapis jusqu’au traitement, et interrogez votre médecin si une réaction apparaît.' },
    { q: 'Pourquoi ne pas simplement placer des sachets parfumés ?', a: 'Parce qu’ils n’agissent pas sur les larves installées dans la trame. Le cèdre lui-même est rarement efficace, selon l’université du Kentucky. Un parfum peut masquer le problème le temps que la source grossisse.' },
    { q: 'Pouvez-vous traiter quand l’appartement est très encombré ?', a: 'Oui, en procédant par zones. Nous vous disons quoi déplacer et dans quel ordre, pour que rien ne transite d’un secteur atteint vers un secteur propre. Si une urgence impose d’agir vite, nous commençons par la source et élargissons ensuite.' },
    { q: 'Que devient le traitement si vous ne trouvez pas la source au premier regard ?', a: 'Nous restreignons la zone. Des pièges témoins indiquent où circulent les mâles, et l’on compare les pièces entre elles. Il arrive que la source soit déjà partie à la poubelle et qu’il ne reste que des cocons : l’inspection le montre également.' },
    { q: 'Un locataire peut-il exiger une attestation de traitement ?', a: 'Vous pouvez nous la demander dès la prise de rendez-vous. Ce document sert auprès d’un bailleur, d’un syndic ou lors d’un état des lieux.' },
    { q: 'Vous déplacez-vous aussi à Pantin, aux Lilas ou à Paris ?', a: 'Oui. Autour du Pré-Saint-Gervais, nous avons une page pour [Pantin](/mites/pantin), [Les Lilas](/mites/les-lilas), [Paris 19e](/mites/paris-19) et [Paris 20e](/mites/paris-20). Le fonctionnement général du service est décrit sur [notre page mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous en urgence ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, avec une photo et votre étage. Précisez si l’immeuble a un ascenseur et si une cave est à visiter : le technicien vient alors avec le bon matériel.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Le Pré-Saint-Gervais', 'sources du Nord, regards, quartiers, tours, cité-jardin, logement'),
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
      titre: 'Se débarrasser des mites au Pré-Saint-Gervais : sept repères pour remonter à la source',
      points: [
        '**La source** est une denrée, un textile ou un nid, jamais le papillon lui-même.',
        '**Deux mites** : l’une en cuisine, l’autre dans la laine et la soie.',
        '**Ouvrir peu, mais juste** : paquets entamés, angles du plafond, bords de tapis, cave.',
        '**Vivre serré** oblige à séparer : boîtes à joint d’un côté, housses closes de l’autre.',
        '**Un budget lisible** : 120 € TTC au départ pour une pièce, sinon [devis gratuit](/tarifs/mites).',
        '**Des soins choisis** : aspiration, vapeur, froid, et insecticide limité aux fentes.',
        '**Urgence** possible chaque jour, sans supplément nocturne ni dominical, avec un an de garantie.',
      ],
    },
    barometre: 'Nous ne retenons que des valeurs publiées et vérifiables, listées dans les sources. Deux guides prolongent la visite : [comprendre les mites de la cuisine](/blog/mites-alimentaires-cuisine) et [protéger sa garde-robe des mites](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Si vous croisez plusieurs insectes différents, ne mélangez pas les enquêtes. Notre [galerie d’identification](/identifier-nuisible) aide à attribuer chaque trace à son auteur avant de nous appeler.',
    methodes: {
      titre: 'Cinq outils pour l’élimination des mites, et le moment où chacun sert',
      intro: 'Un traitement avance par étapes. L’ordre compte autant que l’outil : appliquer un produit avant d’avoir retiré le foyer reviendrait à éponger un sol sans fermer le robinet.',
      items: [
        { t: 'D’abord : l’aspirateur', x: 'Il retire ce qui se voit et une part de ce qui ne se voit pas : cocons, toiles, miettes dans les trous de taquets, poussière de laine sous une plinthe. Le sac part ensuite dehors, bien fermé.' },
        { t: 'Ensuite : la vapeur sèche', x: 'Elle convient aux petits logements parce qu’elle n’y laisse aucun produit. On la promène lentement sur les tablettes, les joints, l’assise d’un fauteuil. Les surfaces sensibles à la chaleur en sont écartées.' },
        { t: 'Pour les étoffes précieuses : le froid', x: 'Un châle de soie ou un col de fourrure ne supportent ni vapeur ni lavage vif. Emballés de façon étanche, ils passent au congélateur pendant deux semaines au minimum.' },
        { t: 'Si la zone est diffuse : l’insecticide', x: 'Quand les larves se sont dispersées derrière les meubles ou les lambris, une application très localisée complète le travail mécanique. Seul un titulaire du Certibiocide s’en charge, à distance de la vaisselle et des denrées.' },
        { t: 'Pour finir : le piège témoin', x: 'Posé au bon endroit, il dit si des mâles sont encore en vol. Son silence prolongé, ajouté à l’absence de larves, est le signe que nous attendons.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux Gervaisiens',
      items: [
        { t: 'Une visite ordonnée', x: 'Pas de fouille au hasard : une suite de points à contrôler, expliquée au fur et à mesure et adaptée à la taille du logement.' },
        { t: 'L’habitude des petits espaces', x: 'Cuisine en couloir, placard unique, mezzanine : nous travaillons zone après zone, sans exiger que tout soit sorti d’un coup.' },
        { t: 'Un chiffre avant la date', x: 'Vous acceptez un montant, pas une promesse. Il ne change pas parce que nous venons un samedi soir.' },
        { t: 'Un conseil honnête sur les objets', x: 'Certains textiles se sauvent, d’autres non. Le technicien vous le dit, et vous gardez la décision.' },
        { t: 'Une arrivée discrète', x: 'Dans une petite ville, un véhicule sans logo peut être demandé dès la réservation.' },
        { t: 'Un document utile', x: 'Attestation pour le bailleur ou la copropriété, et garantie d’un an si la source venait à se réveiller.' },
      ],
    },
    attente: {
      titre: 'Au Pré-Saint-Gervais, cinq gestes pour préparer la visite, cinq à oublier',
      faire: [
        'Repérer la **pièce** où l’insecte revient le plus et nous la montrer en photo.',
        'Regrouper les **denrées ouvertes** sur la table, sans les transvaser encore.',
        'Placer l’objet suspect dans un **sac fermé** qui ne bougera plus.',
        'Retrouver la **clé de la cave** ou du grenier.',
        'Demander aux **voisins de palier** s’ils voient les mêmes papillons.',
      ],
      eviter: [
        'Verser un paquet douteux dans un **bocal neuf**.',
        'Asperger l’intérieur d’un **placard à vaisselle**.',
        'Entreposer le tapis atteint dans le **couloir commun**.',
        'Boucher les fentes au mastic **avant** l’aspiration.',
        'Jeter toute la garde-robe sur un **coup de découragement**.',
      ],
      note: 'La soie manque et des larves poilues se promènent sous la plinthe ? Cette piste-là mène à [l’anthrène des tapis et des lainages](/blog/anthrenes-origine-traitement), un coléoptère que l’on confond avec les mites.',
    },
    tarifsIntro: 'Dans une ville où l’appartement domine, une demande concerne d’ordinaire une cuisine ou un placard précis. Le tarif pour une pièce suffit alors. Il évolue sur devis si la cave, le grenier ou un atelier entrent dans l’enquête.',
    garantie: {
      titre: 'La source se réveille ? Notre garantie anti-mites au Pré-Saint-Gervais',
      paras: [
        'Après le traitement, l’eau met un peu de temps à redescendre : des adultes sortent encore des derniers cocons. Cela ne signifie pas que la source est repartie. Laissez passer cette traîne, notez ce que vous voyez, gardez vos boîtes closes.',
        'Si des larves apparaissent dans une denrée neuve ou sur un lainage propre, nous rouvrons nos points de visite et reprenons le traitement si nécessaire. Vous êtes couvert pendant **douze mois** ; entre-temps, les consignes de rangement remises lors du passage vous aident à garder la source tarie.',
      ],
    },
    pros: {
      titre: 'Commerces, ateliers, restaurants gervaisiens : traiter les mites sans bloquer l’activité',
      intro: 'Dans le centre comme au nord de la ville, un local professionnel partage ses murs avec des logements. Un foyer non traité y devient l’affaire de tout l’immeuble. Nous établissons un devis après une description du site ([offre pour les professionnels](/professionnels)).',
      items: [
        { t: 'Étals, épiceries, primeurs', x: 'Fruits secs et céréales au détail demandent un nettoyage complet des bacs entre deux remplissages. Nous contrôlons les réserves, traitons les fentes et laissons des témoins de surveillance.' },
        { t: 'Restaurants et cantines', x: 'Inspection des stocks secs, isolement des lots douteux avec le chef, soins des étagères dégagées. L’attestation complète votre dossier d’hygiène.' },
        { t: 'Ateliers textiles et tapissiers', x: 'Feutre, crin, laine, plume : la matière première attire la mite des vêtements. Nous proposons de séparer l’arrivage du stock sain et de traiter les abords.' },
        { t: 'Gardiens et gestionnaires d’immeuble', x: 'Une cave atteinte se traite avec l’accord du syndic ou du bailleur. Nous indiquons les locaux concernés et ce que chaque occupant doit retirer avant notre venue.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement, garder la source tarie : la routine des cinq regards',
      items: [
        { t: 'Le regard sur les paquets', x: 'Une fois de temps en temps, inclinez chaque boîte sous une lampe. Un grain qui ne roule pas seul est peut-être retenu par un fil.' },
        { t: 'Le regard sur le plafond', x: 'Un petit cocon de soie dans un angle est un avertissement précoce. Retirez-le à l’aspirateur et cherchez plus bas.' },
        { t: 'Le regard sous le tapis', x: 'Soulevez le bord coincé par un meuble, aspirez le dessous. C’est la partie que les larves préfèrent.' },
        { t: 'Le regard sur les cols', x: 'Avant de ranger un manteau, faites nettoyer les zones où la peau a transpiré. Rangez ensuite dans une housse intacte.' },
        { t: 'Le regard sur la cave', x: 'Ce qui est en laine n’a rien à y faire sans emballage hermétique. Un objet dont personne ne veut plus occupe la place d’un futur foyer.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Pré-Saint-Gervais (93310) : quand la source déborde',
      paras: [
        'Des larves tombent du plafond pendant le repas, une robe de famille est attaquée à la veille d’une fête, un stock de farine doit être sauvé avant la fournée : appelez, même tard, même un jour férié. Notre prix n’en sera pas modifié.',
        'Au **07 68 07 72 19**, vous décrivez, vous envoyez une image, et un **exterminateur** formé vous dit quoi enfermer et quoi laisser en place jusqu’à sa venue. L’urgence se gère mieux quand personne n’a déplacé les indices.',
      ],
    },
    mairieNote: 'Les services de la **mairie** ne traitent pas les mites à domicile. Dans un logement loué, le premier courrier va au **propriétaire** ou à l’organisme HLM ; dans une copropriété, au **syndic**. La ville reste un recours si l’état d’un immeuble met ses occupants en difficulté.',
  },
}

export default fiche
