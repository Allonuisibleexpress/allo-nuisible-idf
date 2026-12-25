// Mites à Saint-Cloud (25/12/2026). Angle : les idées reçues, vérifiées quartier par quartier et section par section.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-cloud.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92064', 'Saint-Cloud')
const WIKI_VILLE = wiki('Saint-Cloud', 'cinq quartiers, relief et escaliers, habitat, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: '« C’est la faute du ménage », « l’hiver va les tuer », « il suffit de cèdre » : à Saint-Cloud comme ailleurs, les mites prospèrent sur des idées fausses. Nous regardons votre photo, nous vous disons si l’insecte vit dans la cuisine ou dans la laine, et nous traitons le foyer plutôt que la rumeur.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Cloud (92210) : le vrai et le faux sur les mites',
    paras: [
      'Première idée à écarter : « la mite » n’existe pas au singulier. Il y a la **mite alimentaire**, qui se développe dans les farines, les fruits secs ou le chocolat, et la **mite des vêtements**, dont les larves consomment la laine, la soie, le cuir et la plume. Une cuisine peut être envahie sans qu’un seul pull soit menacé. L’inverse est vrai aussi.',
      'Deuxième idée : « un petit problème, un petit produit ». Une **société de désinsectisation** ne vend pas un aérosol plus fort. Elle retrouve l’endroit où les larves se nourrissent, choisit un **traitement** pour chaque support et vérifie ensuite que les vols cessent. À Saint-Cloud, colline de villas, de résidences et d’immeubles, cet endroit peut être un placard d’angle, une soupente ou une cave.',
      'Troisième idée : « il faut attendre lundi ». Nos techniciens **Certibiocide** se déplacent depuis **Saint-Maurice** tous les jours, y compris en soirée et le week-end. Ils connaissent également les fausses mites, dont l’anthrène, que présente notre article sur [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement).',
    ],
  },
  chiffres: [
    { valeur: '29 855', texte: 'Clodoaldiens sur 7,51 km², soit 3 976 habitants par km² : une ville aérée, ce qui n’empêche ni les courses contaminées ni les lainages oubliés.', source: GEO },
    { valeur: '28 à 164 m', texte: 'l’altitude de la commune, d’après Wikipédia. Si un tapis ou une malle vous paraît trop lourd à descendre par les escaliers, contrôlez-le au moins sur place.', source: WIKI_VILLE },
    { valeur: '0 repas', texte: 'pour la mite des vêtements adulte : elle ne mange pas. Seules ses larves trouent les tissus, l’écraser ne protège donc pas le pull.', source: WIKI_TINEOLA },
    { valeur: '30 à 300 jours', texte: 'pour le cycle de la mite alimentaire, 50 en général. Une semaine sans papillon ne prouve pas que tout est fini.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Saint-Cloud : cinq quartiers, cinq idées reçues mises à l’épreuve',
    intro: 'La commune est divisée en cinq quartiers, étagés entre la Seine et les hauteurs. Nous avons associé à chacun une phrase que l’on entend sur les mites. Aucune ne résiste à une inspection sérieuse, et chacune fait perdre du temps à celui qui la croit.',
    zones: [
      {
        nom: 'Coteaux et Bords-de-Seine : « mon immeuble est récent, je ne risque rien »',
        texte: 'Entre le fleuve et la ligne **T2**, le secteur a fait l’objet d’un grand projet d’aménagement, la ZAC Bords de Seine. Or le béton neuf n’arrête aucune mite, puisqu’elle entre dans un paquet ou dans un tissu. Les cuisines équipées offrent même de longs caissons fixes, avec un vide derrière la plinthe. Nous déposons cette plinthe lorsque c’est possible, nous éclairons le vide, et nous cherchons soie et cocons dans les perçages des étagères.',
        photo: photoVille('saint-cloud', 'tramway-station-les-coteaux.jpg', 'Les voies du tramway T2 en tranchée à la station Les Coteaux de Saint-Cloud, entre un talus boisé et des haies', 'La station **Les Coteaux** du T2 : dans une résidence récente, le vide derrière les meubles de cuisine peut cacher des cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Station_Coteaux_Tramway_IdF_Ligne_2_-_Saint-Cloud_(FR92)_-_2024-06-23_-_1.jpg'),
      },
      {
        nom: 'Le Centre : « le papillon vient de la rue »',
        texte: 'Sous la flèche de **Saint-Clodoald**, des rues étroites et des **escaliers** relient des immeubles rebâtis à la fin du XIXe siècle. On accuse la fenêtre ouverte ; le plus probable est un aliment rapporté à la main et rangé trop vite. La pyrale apprécie le riz, les noix, les tisanes, les épices. Dans un logement ancien, le placard maçonné ajoute une difficulté : ses fissures abritent les larves prêtes à se transformer. Nous y passons l’embout fin, puis la vapeur.',
        photo: photoVille('saint-cloud', 'saint-clodoald.jpg', 'La flèche de pierre de l’église Saint-Clodoald sur un ciel bleu, la tour Eiffel à l’horizon', 'La flèche de **Saint-Clodoald** : au Centre, un placard ancien et fissuré offre des abris aux larves de mite alimentaire.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Cloud_%C3%89glise_Saint-Clodoald_001.JPG'),
      },
      {
        nom: 'Montretout et Coutureau : « mes affaires de valeur sont à l’abri dans la malle »',
        texte: 'Dans ce secteur de villas, une malle ou un coffre paraît un refuge sûr. C’est l’inverse si l’étoffe y est entrée portée, avec ses traces de transpiration. L’obscurité et l’absence de dérangement conviennent aux larves de la **mite des vêtements**, qui peuvent s’y développer **de un mois à deux ans**. Nous vidons le coffre sur un drap clair, nous examinons cols, doublures et plis, et nous traitons le contenant séparément du contenu.',
        photo: photoVille('saint-cloud', 'entree-parc-de-montretout.jpg', 'Photo en noir et blanc d’une grille entre deux piliers de pierre, de haies et d’une villa à l’entrée du parc de Montretout à Saint-Cloud', 'L’entrée du **parc de Montretout** : dans une villa, une malle de lainages jamais aérée est une cachette idéale pour les mites.', 'Bickel', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Parc_Montretout_5.jpg'),
      },
      {
        nom: 'Pasteur et Magenta : « ce tapis a cent ans, il en a vu d’autres »',
        texte: 'L’âge d’un tapis ne le protège pas. Sa laine reste comestible et son dessous ne voit jamais le jour. Dans une maison bourgeoise ou un grand appartement, regardez la bande cachée par la bibliothèque, puis les **bords**, que les larves attaquent avant le centre. Une tapisserie, un fauteuil garni de crin ou un feutre de piano se contrôlent de la même façon. Nous choisissons entre vapeur sèche et froid après un essai sur un coin discret.',
        photo: photoVille('saint-cloud', 'maison-boulevard-de-la-republique.jpg', 'Une maison bourgeoise du boulevard de la République à Saint-Cloud, lucarnes ouvragées, balcons en fer forgé et persiennes', 'Une maison du **boulevard de la République** : un tapis ancien se contrôle par les bords et par l’envers.', 'Jfda', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maison_boulevard_de_la_R%C3%A9publique.jpg'),
      },
      {
        nom: 'Fouilleuse et Val d’Or : « chez nous, tout est rangé, donc pas de mites »',
        texte: 'Un rangement impeccable peut contenir un sachet déjà infesté au moment de l’achat. La propreté rend la découverte plus rapide, elle n’empêche pas l’arrivée. Si vous cultivez une parcelle ou possédez un cabanon, ajoutez à la liste les **graines**, les coloquintes et les épis suspendus pour sécher. Nous commençons par ces réserves discrètes, qui échappent au grand tri de la cuisine et relancent les vols quelques semaines après.',
        photo: photoVille('saint-cloud', 'jardins-familiaux-voie-ferree.jpg', 'Des jardins familiaux en pente à Saint-Cloud, avec cabanes et arbres fruitiers, au-dessus d’une voie ferrée et de toits de tuiles', 'Des **jardins familiaux** clodoaldiens : graines et épis rapportés d’un cabanon peuvent nourrir des mites alimentaires.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Allotments_in_Saint-Cloud_001.JPG'),
      },
    ],
  },
  especes: {
    titre: '« Toutes les mites se ressemblent » : quatre images pour prouver le contraire à Saint-Cloud',
    intro: 'Faux, et l’erreur coûte cher en temps. On jette des vêtements pour un insecte de la farine, on lessive la cuisine pour un insecte du tapis. Regardez ces quatre documents avant de décider quoi que ce soit.',
    items: [
      {
        nom: '« Il est gris » : oui, mais à moitié',
        texte: 'La **mite alimentaire** a l’avant des ailes gris clair et le reste **brun cuivré**. Vue de loin, à contre-jour, elle paraît terne ; de près, la frontière est franche. Elle passe la journée immobile contre un mur ou une porte de meuble. Sa présence en cuisine désigne une denrée, et non un défaut d’hygiène.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, moitié grise, moitié cuivrée : une couleur unie exclut cette espèce.' },
      },
      {
        nom: '« Elle est morte, c’est terminé » : non',
        texte: 'Un papillon mort a eu le temps de pondre, et une ponte compte **100 à 300 œufs**. Les larves éclosent au bout de **2 à 14 jours**. Ce petit corps sec doit donc déclencher une recherche, pas un soupir de soulagement. Conservez-le dans un papier plié : il servira à l’identification.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : elle a pu pondre avant, contrôlez les denrées proches.' },
      },
      {
        nom: '« Je la verrais voler » : pas sûr',
        texte: 'La **mite des vêtements** ne tourne pas autour de la lampe. Petite, blonde, brillante, elle préfère courir vers le premier pli sombre. Des trous sans aucun papillon visible sont donc tout à fait compatibles avec elle. Les larves, plus casanières encore, restent dans leur tube de soie.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré qui disparaît dès que l’on ouvre l’armoire.' },
      },
      {
        nom: '« C’est la machine à laver » : regardez mieux',
        texte: 'Une déchirure de tambour est nette et isolée. Les larves laissent plusieurs trous de tailles différentes, une surface **râpée**, des **fils de soie** et des grains de la teinte du tissu. Le dommage se concentre sous le col, au revers, dans la couture. Le coton pur, lui, n’est pas à leur menu.',
        photo: { ...PH_DEGATS, legende: 'Une **laine attaquée** : trous irréguliers et crottes sombres, rien à voir avec un accroc de machine.' },
      },
    ],
  },
  local: {
    titre: 'Mites et idées reçues à Saint-Cloud : quatre croyances qui laissent l’infestation grandir',
    paras: [
      '**« Une maison bien tenue n’a pas de mites. »** Faux. La pyrale voyage dans des paquets fermés, achetés dans n’importe quel commerce. La mite des vêtements arrive avec un manteau d’occasion ou part d’un nid abandonné. Ce que la propreté change, c’est la suite : un sol aspiré jusque sous les meubles et des denrées en bocaux réduisent les endroits où les larves peuvent continuer leur vie.',
      '**« L’hiver s’en charge. »** Faux dans un logement chauffé. Le papillon de la mite alimentaire se forme dès que l’on approche **20 °C** ; un séjour confortable y suffit en janvier. Les larves de la mite des vêtements aiment des températures plus hautes encore, autour de **28 °C**. Couper le chauffage une semaine ne remplace pas un traitement : seul un froid très négatif, prolongé et sous emballage agit sur un textile.',
      '**« J’ai trouvé un paquet, donc j’ai trouvé la source. »** Pas toujours. Les larves passent d’un aliment à l’autre, et une réserve secondaire peut dormir ailleurs : croquettes, chocolat de cuisine, vieux thé, couronne de blé. Plus les insectes sont visibles, plus l’infestation est ancienne, rappelle l’université du Kentucky. Dix papillons par soir font penser à plusieurs semaines d’avance, et à plusieurs sachets.',
      '**« Ils viennent forcément des voisins. »** Possible, jamais automatique. Dans une résidence, un papillon peut franchir une porte ou une fenêtre. Mais accuser le palier avant d’avoir ouvert ses propres réserves crée une querelle et ne résout rien. Nous cherchons d’abord chez vous ; si aucune source n’y existe, notre compte rendu vous aide à en parler au syndic.',
    ],
  },
  intervention: {
    titre: 'Un traitement contre les mites à Saint-Cloud (92210), sans mythe ni surprise',
    etapes: [
      { t: '« Il faut se déplacer pour savoir » : une photo suffit au départ', x: 'Envoyez l’insecte, la larve ou le dégât. Nous vous répondons avec un nom et un tarif : à partir de **120 € TTC** la pièce, cuisine ou penderie. Villa complète, résidence ou commerce : devis gratuit. Les critères sont publics sur notre page [prix du traitement des mites](/tarifs/mites).' },
      { t: '« On pulvérise partout » : non, on cherche', x: 'Le technicien interroge, ouvre, retourne. Il inspecte les denrées, les tiroirs, l’envers des tapis, les plis, et les annexes que vous lui signalez. Les traces de soie et la quantité de larves lui indiquent si le foyer est unique ou multiple.' },
      { t: '« Un seul produit fait tout » : non, on combine', x: 'Les cocons partent à l’**aspirateur**. La **vapeur sèche** agit sur les supports solides. Le **froid** convient aux étoffes fines. L’**insecticide professionnel** se limite aux fentes et plinthes où des larves restent hors d’atteinte, jamais aux aliments, aux habits ni à la literie.' },
      { t: '« Une fois parti, c’est fini » : on contrôle', x: 'Un piège à phéromones suit les mâles restants. Vous recevez des conseils écrits et une attestation si un tiers la réclame. Durant l’année de **garantie**, un autre passage est programmé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Cloud (92210) : cinq situations types où l’on se trompe d’abord',
    cas: [
      { t: 'On soupçonnait la farine, c’était la couronne de blé', x: 'Situation type : cuisine vidée, bocaux neufs, papillons toujours là. Sur la porte de l’entrée, une décoration en épis perd une fine poussière et des fils. Elle est la source. Une fois emballée et sortie, il reste à aspirer les cocons du couloir et à terminer le traitement des fentes.' },
      { t: 'On soupçonnait le pressing, c’était la malle', x: 'Imaginons un manteau troué quelques semaines après un nettoyage à sec. Le nettoyage n’y est pour rien : le vêtement propre a été suspendu contre une malle de couvertures infestées. Nous traitons la malle, contrôlons la penderie et vous indiquons ce qui doit repartir au pressing.' },
      { t: 'On soupçonnait le voisin, c’était le chat', x: 'Le chat, ou plutôt sa réserve de croquettes. Situation type d’un appartement où un vieux sachet est resté derrière la litière. Les larves ont gagné le plafond de la salle de bains, ce qui égare tout le monde. Le sachet part, l’aspirateur et la vapeur suivent.' },
      { t: 'On soupçonnait la mite, c’était l’anthrène', x: 'Imaginons un feutre abîmé, sans papillon ni fil de soie, avec de petites peaux poilues au bord du tapis. Le diagnostic change, le traitement aussi : les fissures du sol prennent le pas sur la penderie. Reconnaître l’erreur dès la photo évite une intervention inutile.' },
      { t: 'On pensait à une broutille, c’était une réserve de restaurant', x: 'Situation type : deux papillons en salle, et une farine infestée au fond de la réserve. Attendre met les autres sacs en danger. Nous intervenons hors service, isolons les lots avec l’exploitant, menons le traitement des joints et laissons un document pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: '« C’est toujours au propriétaire de payer » : mites et bail à Saint-Cloud',
    paras: [
      'La phrase est trop simple. Quand les mites proviennent de vos aliments ou de vos textiles, le traitement est à votre charge, y compris si vous louez. Le bailleur n’a pas la maîtrise du contenu de vos armoires. La question devient différente si la moquette, un placard intégré ou le bâtiment sont en cause.',
      'La phrase opposée, **« le bailleur ne doit rien »**, est fausse aussi. L’article 6 de la loi du 6 juillet 1989 lui impose de remettre un logement décent, sans infestation d’espèces nuisibles ni de parasites. Service-public.fr le confirme. Si les insectes précèdent votre arrivée, envoyez rapidement un courrier avec des photos datées et la mention sur l’état des lieux.',
      '**« En copropriété, chacun chez soi »** ? Pas pour les parties communes. Un local ou une cave collective infestés se traitent sous la responsabilité du syndic, et cette désinsectisation compte parmi les charges récupérables. Notre rapport aide à situer l’origine. Pour les cas partagés, lisez [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Est-ce que faire venir un professionnel à Saint-Cloud coûte cher pour quelques mites ?', a: 'Le traitement d’une pièce commence à **120 € TTC**. Le prix est annoncé avant la visite et le devis ne coûte rien. Pour une villa ou plusieurs pièces, tout dépend de l’étendue du foyer : voyez la page [tarifs contre les mites](/tarifs/mites).' },
    { q: 'Avoir des mites à Saint-Cloud veut-il dire que ma maison est sale ?', a: 'Non. Un paquet infesté à l’achat ou un lainage d’occasion suffit. Des ménages très soigneux sont concernés. Il n’y a donc aucune honte à en parler, ni à nous appeler ; un véhicule sans marquage est possible si vous préférez la discrétion.' },
    { q: 'Vrai ou faux : dans une rue en escaliers, vous ne pouvez pas intervenir ?', a: 'Faux. Aspirateur et appareil à vapeur se portent. Dites-nous simplement où se garer, combien de marches séparent la rue de l’entrée et si un accès par le haut ou le bas de la rue est plus commode.' },
    { q: 'Ma villa de Montretout reste fermée une partie de l’année : les mites en profitent-elles ?', a: 'Une maison calme et sombre leur convient, surtout si des lainages y restent sans avoir été lavés. Avant une absence, videz les paquets entamés, nettoyez les textiles et mettez-les sous housse close. Au retour, contrôlez les tapis en premier.' },
    { q: 'Je jardine et je vis côté Val d’Or : les graines d’un cabanon peuvent-elles infester ma cuisine ?', a: 'Oui, si vous les rapportez et les laissez dans un sachet ouvert. La mite alimentaire se développe dans les graines comme dans la semoule. Un contenant hermétique pour chaque variété limite l’accident à un seul bocal.' },
    { q: 'Le brocanteur m’assure que ce tapis est propre : dois-je le croire ?', a: 'Vérifiez vous-même. Retournez les bords, écartez les fibres, cherchez soie et grains colorés. Un nettoyage avant l’entrée dans la chambre est une précaution utile. Si vous voyez une larve, laissez le tapis emballé et envoyez-nous une image.' },
    { q: 'Une résidence des Coteaux avec plusieurs cuisines touchées : par où commencer ?', a: 'Par une information claire à tous, sans désigner de coupable. Chacun ouvre ses réserves et signale ce qu’il trouve. Nous pouvons ensuite inspecter les logements concernés pendant une même tournée et remettre un compte rendu au syndic.' },
    { q: 'Vrai ou faux : les mites piquent la nuit ?', a: 'Faux, ni celle des provisions ni celle des vêtements. Si vous vous réveillez avec des boutons, inspectez plutôt le lit et lisez notre page [punaises de lit à Saint-Cloud](/punaises-de-lit/saint-cloud). Une allergie aux mites des vêtements reste possible, à évoquer avec un médecin.' },
    { q: 'Vrai ou faux : un placard en bois de cèdre règle le problème ?', a: 'Faux. L’université du Kentucky juge ces placards rarement efficaces. L’odeur s’atténue, et des larves installées dans une couture ne s’en vont pas pour autant. Un textile propre, dans un emballage bien fermé, est mieux défendu.' },
    { q: 'Vrai ou faux : une nuit au congélateur suffit pour un pull ?', a: 'Faux. Les recommandations suivies pour les collections patrimoniales demandent **deux semaines au minimum**, entre −18 et −20 °C, dans un sac étanche. Le délai de quatre jours que l’on lit parfois concerne un petit sac de graines à −18 °C, pas un textile.' },
    { q: 'Vrai ou faux : les vieilles boules blanches de grand-mère marchent encore ?', a: 'Ne les utilisez pas. Celles au **paradichlorobenzène** contiennent une substance interdite comme biocide dans l’Union européenne depuis 2008. Laissez le sachet fermé. Pour vos lainages, seul un vrai traitement du foyer change la situation.' },
    { q: 'Vrai ou faux : les pièges à phéromones vident une cuisine de ses mites ?', a: 'Faux. Ils n’attirent que des mâles. Une femelle déjà fécondée continue de pondre et les larves continuent de manger. Le piège garde un intérêt : il indique si l’espèce est présente et si l’activité diminue.' },
    { q: 'Vrai ou faux : on peut manger la farine après l’avoir tamisée ?', a: 'Nous vous le déconseillons. Le tamis retient les larves, pas toutes les souillures ni tous les œufs. On ne connaît pas de maladie transmise par la mite alimentaire, mais une denrée infestée se jette, dans un sac noué. Pour des symptômes, consultez.' },
    { q: 'Vrai ou faux : mes tee-shirts en coton sont en danger ?', a: 'Faux pour un coton propre et pur. Les larves recherchent les matières animales : laine, soie, fourrure, plumes, cuir, feutre. Vérifiez la composition, car un mélange avec de la laine peut être rongé.' },
    { q: 'Comment savoir si mes mites sont celles de la cuisine ou de la penderie ?', a: 'Demandez-vous si l’insecte est bicolore et s’il s’approche de la lumière. Deux « oui » orientent vers la cuisine. Un papillon blond qui fuit oriente vers la laine. Le comparatif complet se trouve dans [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Que faire des vêtements que je porte tous les jours ?', a: 'Ils sont rarement atteints, justement parce qu’ils bougent, voient la lumière et sont lavés. Consacrez votre énergie à ceux qui ne sortent jamais : tenue de cérémonie, manteau d’enfance, plaid, étole. C’est par eux que l’inspection commence.' },
    { q: 'Les insecticides sont-ils indispensables contre les mites ?', a: 'Non. Tri, aspiration, chaleur et froid peuvent suffire lorsque la source est bien délimitée. Un produit professionnel devient utile si des larves se sont réfugiées dans des fentes. Le technicien en discute avec vous avant de l’appliquer.' },
    { q: 'Combien de fois devrez-vous venir ?', a: 'Cela dépend du foyer et de la préparation. Un foyer unique et accessible se règle plus vite qu’une maison où trois réserves sont touchées. La garantie d’un an prévoit un nouveau passage si besoin, et le piège nous aide à en juger.' },
    { q: 'Intervenez-vous aussi à Sèvres, Garches ou Suresnes contre les mites ?', a: 'Oui. Autour de Saint-Cloud, nous couvrons [Suresnes](/mites/suresnes), [Garches](/mites/garches), [Sèvres](/mites/sevres), [Rueil-Malmaison](/mites/rueil-malmaison), [Ville-d’Avray](/mites/ville-d-avray) et, en face, [Boulogne-Billancourt](/mites/boulogne-billancourt).' },
    { q: 'Quelle est la première chose à faire avant d’appeler ?', a: 'Une photo nette, même d’un insecte écrasé. Appelez ensuite le **07 68 07 72 19** ou passez par WhatsApp. Dites où vous l’avez vu et ce que vous avez déjà essayé : cela nous évite de répéter un geste inutile.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Saint-Cloud (92210) : sept vérités pour commencer',
      points: [
        '**Vrai** : il existe deux mites domestiques, une pour les provisions, une pour les textiles.',
        '**Vrai** : les larves causent les dommages, les adultes assurent la ponte.',
        '**Faux** : supprimer les papillons suffit. Il faut ôter la source.',
        '**Faux** : l’insecticide se répand partout. Il se limite aux fentes, loin des aliments et des tissus.',
        '**Vrai** : le prix se connaît d’avance, dès 120 € TTC la pièce ([tarifs détaillés](/tarifs/mites)).',
        '**Vrai** : notre travail est garanti un an, avec attestation à la demande.',
        '**Faux** : une **urgence** du dimanche coûte plus cher. Le tarif reste identique.',
      ],
    },
    barometre: 'Pour séparer le vrai du faux, nous nous appuyons sur des références que chacun peut consulter, listées plus bas. À lire également : [les origines des mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un doute sur un insecte qui n’est ni bicolore ni doré ? Passez par notre outil [identifier un nuisible](/identifier-nuisible), ou consultez la page générale [traitement des mites](/services/mites).',
    methodes: {
      titre: 'Élimination des mites : ce que chaque méthode fait, et ce qu’elle ne fait pas',
      intro: 'Une méthode n’est ni miraculeuse ni inutile : elle a un domaine. Voici les cinq que nous employons, avec leurs limites annoncées franchement.',
      items: [
        { t: 'L’aspiration : retire, mais n’atteint pas tout', x: 'Elle enlève la poussière nourricière, les larves mobiles et les cocons visibles. Elle ne va pas au cœur d’un coussin ni derrière un meuble scellé. C’est le début de tout traitement, rarement sa totalité.' },
        { t: 'La vapeur sèche : tue sur place, sans effet durable', x: 'Le jet chaud traite une étagère, un joint ou un tapis solide. Une fois la surface refroidie, plus rien ne la protège. D’où l’intérêt de supprimer la source avant.' },
        { t: 'Le froid : précieux pour l’étoffe, exigeant sur la durée', x: 'Il ménage la soie et la fourrure que la vapeur déformerait. Il ne pardonne ni un sac mal fermé ni un séjour écourté : la patience fait partie du protocole.' },
        { t: 'L’insecticide : utile en fente, interdit de penderie', x: 'Réservé à un technicien Certibiocide, il complète les autres étapes quand l’insecte est inaccessible. Pulvérisé sur un habit ou un drap, il serait une erreur ; l’université du Kentucky le déconseille aussi.' },
        { t: 'Le piège à phéromones : informe, n’élimine pas', x: 'Il répond à la question « y en a-t-il encore ? ». Une plaque vide pendant plusieurs semaines vaut mieux qu’une impression, à condition que le piège corresponde à la bonne espèce.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que promet notre société de désinsectisation à Saint-Cloud, et ce qu’elle ne promet pas',
      items: [
        { t: 'Nous promettons un diagnostic honnête', x: 'Si votre photo montre un papillon égaré ou un simple accroc, nous vous le dirons, sans pousser à la dépense.' },
        { t: 'Nous ne promettons pas de miracle textile', x: 'Un trou ne se rebouche pas. Le traitement protège ce qui reste et ce qui entoure la pièce abîmée.' },
        { t: 'Nous promettons un tarif stable', x: 'Il est donné avant la visite et reste le même un soir de semaine, un samedi ou un dimanche.' },
        { t: 'Nous ne promettons pas l’absence de préparation', x: 'Sortir les denrées et dégager les armoires vous revient. Nous vous expliquons comment faire avant le traitement, sans vous laisser deviner.' },
        { t: 'Nous promettons la discrétion', x: 'Il suffit de le préciser : le technicien arrive alors dans un véhicule banalisé.' },
        { t: 'Nous promettons un écrit', x: 'Garantie d’un an, conseils, attestation : de quoi répondre à un bailleur, à un syndic ou à un contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Saint-Cloud : les vrais bons gestes et les fausses bonnes idées',
      faire: [
        'Conserver un **spécimen**, même abîmé, dans un papier plié.',
        'Ouvrir les **paquets** au-dessus de l’évier, sous une lumière forte.',
        'Enfermer dans un sac étanche tout ce qui contient de la **soie** ou des larves.',
        'Regarder l’**envers** des tapis et le fond des malles.',
        'Écrire la liste des **essais** déjà faits, même ratés.',
      ],
      eviter: [
        'Baisser le chauffage en espérant que le **froid** agira seul.',
        'Offrir ou déposer un **lainage infesté** sans prévenir.',
        'Empiler les **sachets parfumés** dans une armoire déjà attaquée.',
        'Jeter toute la **garde-robe** avant d’avoir identifié l’insecte.',
        'Asperger l’intérieur d’un **placard à provisions** avec une bombe.',
      ],
      note: 'La pire des fausses bonnes idées reste d’attendre la prochaine saison. Une denrée ou un tapis infesté continue de nourrir des larves pendant ce temps.',
    },
    tarifsIntro: 'À Saint-Cloud, le montant ne dépend ni du quartier ni de la valeur de la maison. Il dépend de l’espèce, du nombre de pièces à traiter et des matières à protéger. Une photo et quelques précisions suffisent pour le devis.',
    garantie: {
      titre: '« Les mites finissent toujours par revenir » : ce que notre garantie répond',
      paras: [
        'Elles reviennent quand la source est restée ou quand une nouvelle entre. Le premier cas nous concerne : pendant **un an**, nous reprenons l’enquête et, si besoin, le traitement. Un adulte tardif, sorti d’un cocon ancien, s’observe sans panique ; plusieurs larves neuves justifient un appel.',
        'Le second cas dépend de vous. Une écharpe chinée posée directement dans l’armoire ou un paquet entamé laissé ouvert peuvent recommencer l’histoire. Nos consignes tiennent en quelques lignes et demandent plus de régularité que d’efforts. Gardez-les à l’intérieur d’une porte de placard.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Saint-Cloud : les fausses économies à éviter',
      intro: 'Attendre, repousser, masquer : ces trois réflexes coûtent davantage qu’une inspection. Le traitement se fait sur devis, hors présence du public, avec un compte rendu exploitable.',
      items: [
        { t: 'Restaurants et traiteurs', x: '« On a jeté le sac, c’est réglé. » Les sacs voisins restent à contrôler, comme les joints de la réserve. Le règlement (CE) n° 852/2004 fixe les obligations d’hygiène des denrées, nuisibles compris.' },
        { t: 'Boutiques et ateliers textiles', x: '« La pièce trouée part en solde. » Elle peut contaminer une armoire de client. Isolez-la, puis faites contrôler le stock de laine, de cuir et de feutre.' },
        { t: 'Ateliers et salles d’activités', x: '« Ce n’est qu’un atelier de pâte à sel. » Farine, graines et céréales de bricolage sont de vraies denrées pour la pyrale. Nous intervenons quand les locaux sont vides.' },
        { t: 'Locations et hébergements', x: '« Le prochain locataire ne verra rien. » Il verra les papillons. Une inspection entre deux occupations protège votre annonce et la moquette.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des mites à Saint-Cloud : cinq habitudes qui marchent vraiment',
      items: [
        { t: 'Transvaser au lieu de pincer', x: 'Une pince ne scelle pas un sachet. Un bocal à joint retient les larves et permet de voir le contenu sans l’ouvrir.' },
        { t: 'Nettoyer au lieu de parfumer', x: 'Ce sont les traces de transpiration qui attirent, un sachet odorant ne les supprime pas. Lavage ou pressing, puis housse fermée.' },
        { t: 'Aspirer les bords au lieu du centre', x: 'Le milieu du tapis est déjà dérangé par vos pas. Passez du temps là où personne ne marche, contre le mur et sous les meubles.' },
        { t: 'Vider au lieu d’empiler', x: 'Un fond de paquet sous un paquet neuf crée un foyer. Terminez ou jetez, puis essuyez l’étagère.' },
        { t: 'Contrôler à l’entrée au lieu de regretter', x: 'Un meuble capitonné ou un manteau d’occasion s’examine à la porte, coutures et envers compris, avant de rejoindre les autres.' },
      ],
    },
    urgence: {
      titre: '« Des mites, ça peut attendre » : quand l’urgence est réelle à Saint-Cloud (92210)',
      paras: [
        'Pas si des larves mangent un tapis ancien, si une cuisine professionnelle ouvre dans quelques heures ou si une réception se prépare. Dans ces **urgences**, enfermez l’objet ou la denrée et téléphonez. Nous répondons chaque jour de la semaine, sans supplément de soirée ni de week-end.',
        'Au **07 68 07 72 19**, ou sur WhatsApp, un **exterminateur** vous aide à distinguer ce qui presse de ce qui peut patienter. Il vous donne le prix avant de quitter Saint-Maurice et organise la visite à Saint-Cloud.',
      ],
    },
    mairieNote: '« J’appelle la mairie » : pour des mites dans un logement, ce n’est pas le bon guichet. L’hôtel de ville de Saint-Cloud n’a pas à traiter un intérieur privé. Adressez-vous au **propriétaire** ou au **syndic**, et réservez le service d’hygiène aux situations d’insalubrité.',
  },
}

export default fiche
