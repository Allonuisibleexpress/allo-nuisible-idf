// Mites à Soisy-sous-Montmorency (25/12/2026). Angle : la course. L’hippodrome occupe 44 hectares, presque tous sur la commune : face aux mites, on part toujours avec du retard, puisque la larve a pris le départ des semaines avant que l’on voie un papillon. La page se lit comme un parcours : départ, obstacles, ligne d’arrivée, et la photo qui départage.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/soisy-sous-montmorency.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95598', 'Soisy-sous-Montmorency')
const INSEE = { label: 'Insee, comparateur de territoires, Soisy-sous-Montmorency (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95598' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'À Soisy-sous-Montmorency, une course se gagne ou se perd à l’hippodrome en moins de temps qu’il n’en faut pour trier un placard. Celle que vous disputez aux mites a commencé sans vous : quand le premier papillon passe devant la lampe, ses larves ont déjà plusieurs semaines d’avance. Nous savons où les rattraper, dans la cuisine comme dans la penderie.',
  societe: {
    titre: 'Société de désinsectisation à Soisy-sous-Montmorency (95230) : reprendre l’avance que les mites ont sur vous',
    paras: [
      'Personne ne voit le départ. Il a lieu dans un sac de farine complète, un paquet de noisettes ou l’ourlet d’une veste, le jour où une femelle dépose ses œufs. La **mite alimentaire** court sur une distance courte, environ cinquante jours. La **mite des vêtements** dispute une épreuve d’endurance, qui peut durer deux ans. Dans les deux cas, vous entrez en piste au dernier tour, et votre première réaction, écraser ce qui vole, ne fait pas perdre une seconde aux larves.',
      'Une **société de désinsectisation** change la donne, parce qu’elle ne poursuit pas : elle coupe la route. Trouver la nourriture, la retirer, traiter les abris du parcours. À Soisy-sous-Montmorency, il faut prévoir de l’espace : **18 008 habitants** sur **3,95 km²** (Insee), trois kilomètres environ du lac à la forêt, et **31,3 %** de résidences principales de cinq pièces ou plus. Une larve a de quoi se faire oublier.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, base de l’entreprise, sept jours sur sept et sans majoration. Vous vous êtes trompé de concurrent ? Cela arrive. Des bruits dans la cloison relèvent de la [dératisation à Soisy-sous-Montmorency](/deratisation/soisy-sous-montmorency) ; un gros insecte jaune et brun qui tourne près du toit, de la page [nid de frelons à Soisy-sous-Montmorency](/destruction-nid-frelon/soisy-sous-montmorency).',
    ],
  },
  chiffres: [
    { valeur: '55,9 %', texte: 'des ménages de la commune occupent leur logement depuis dix ans ou plus (Insee, 2023) : les placards ont eu le temps de prendre de l’épaisseur.', source: INSEE },
    { valeur: '30 à 300 jours', texte: 'pour le cycle de la mite alimentaire, avec cinquante jours comme durée typique : un sprint dans une cuisine tiède, une marche dans un cellier froid.', source: WIKI_EN_PLODIA },
    { valeur: '20 °C', texte: 'environ : la température à partir de laquelle le papillon de cuisine apparaît. Un logement chauffé la maintient tout l’hiver.', source: WIKI_PLODIA },
    { valeur: '28 °C', texte: 'la chaleur qui convient le mieux aux larves de la mite des vêtements, facile à approcher dans une armoire adossée à un conduit.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Soisy-sous-Montmorency : le parcours, du lac à la forêt',
    intro: 'La commune s’allonge des abords du lac d’Enghien jusqu’aux premières pentes boisées. Le terrain change en route, les obstacles aussi.',
    zones: [
      {
        nom: 'Autour de l’hippodrome, côté gare',
        texte: 'Ouvert en **1860**, l’hippodrome a donné son nom à la gare du **Champ de courses d’Enghien**. Des logements collectifs ont été bâtis à proximité au vingtième siècle. Dans un appartement, la piste des mites alimentaires est brève : paquet, étagère, angle du plafond. Elles la bouclent d’autant plus vite que la cuisine est chauffée. Ici, notre visite commence par le placard au-dessus du plan de travail et se termine au plafond, dans cet ordre.',
        photo: photoVille('soisy-sous-montmorency', 'hippodrome-2.jpg', 'Piste de l’hippodrome d’Enghien-Soisy, lices blanches et pelouses', 'L’**hippodrome d’Enghien-Soisy** : dans les appartements voisins, les mites de cuisine ont une piste très courte, du paquet au plafond.', 'Clicsouris', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hippodrome_d%27Enghien-Soisy_02.jpg'),
      },
      {
        nom: 'Le vieux centre et ses fermes réhabilitées',
        texte: 'Le centre ancien réunit des **maisons de bourg** et d’anciennes fermes remises en état sans changer leur volume. Les murs y sont épais, les placards creusés dans la maçonnerie, les paliers étroits. Un obstacle classique, dans ce genre de maison, est la grosse armoire que personne ne déplace. Les larves de la mite des vêtements en profitent, au dos et sous le socle. À deux, nous l’avançons ; seul, vous risquez de vous blesser.',
        photo: photoVille('soisy-sous-montmorency', 'rue-montmorency.jpg', 'Maisons de bourg à volets de bois, rue de Montmorency à Soisy-sous-Montmorency', 'La **rue de Montmorency** : dans une maison de bourg, le dos d’une armoire massive est un couloir réservé aux larves de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Montmorency_-_Soisy-sous-Montmorency_(FR95)_-_2024-10-13_-_1.jpg'),
      },
      {
        nom: 'Les pavillons de meulière et l’ancienne ligne',
        texte: 'Une halte ouverte en **1871** sur la ligne d’Enghien à Montmorency a favorisé la construction de ce quartier. Les **pavillons** en meulière et en brique y ont des sous-sols, des escaliers, des combles. La distance entre le foyer et le papillon s’en trouve multipliée. Un sac de croquettes en bas, une mite dans la chambre en haut : vous cherchez au mauvais étage. Nous vérifions les deux extrémités avant de parcourir le milieu.',
        photo: photoVille('soisy-sous-montmorency', 'pavillons.jpg', 'Deux pavillons de meulière et de brique à Soisy-sous-Montmorency', 'Des **pavillons de meulière** : du sous-sol aux combles, une mite peut être aperçue très loin de son point de départ.', 'Tournevoile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Soisy_-_Pavillons.jpg'),
      },
      {
        nom: 'Le Val-Ombreux et ses résidences',
        texte: 'Près de l’avenue de Paris, le **parc du Val-Ombreux** garde son orangerie et de grands arbres. Des immeubles le bordent. En copropriété, la course se dispute en équipe : une cuisine assainie ne gagne rien si la voisine continue de fournir des papillons. Lorsque plusieurs occupants signalent des mites, le syndic a intérêt à demander un contrôle groupé. Dans chaque logement, nous expliquons à l’occupant ce que nous avons trouvé et ce qu’il faut traiter.',
        photo: photoVille('soisy-sous-montmorency', 'orangerie-3.jpg', 'Façade de l’orangerie du Val-Ombreux, hautes portes-fenêtres et buis en caisse', 'L’**orangerie du Val-Ombreux** : dans les résidences du parc, mieux vaut traiter les mites entre voisins que chacun de son côté.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Orangerie_Val_Ombreux_-_Soisy-sous-Montmorency_(FR95)_-_2024-10-13_-_3.jpg'),
      },
      {
        nom: 'Les coteaux et la lisière',
        texte: 'Au nord, les rues grimpent vers la **forêt de Montmorency**. Le terroir portait autrefois des vergers, et un jardin peut encore y donner des fruits que l’on fait sécher. Des tranches de pomme dans un sachet mal noué sont une provision, y compris pour la **pyrale des fruits secs**. Autre point de contrôle, la toiture : un nid délaissé contient des plumes, que mangent les larves de l’autre mite.',
        photo: photoVille('soisy-sous-montmorency', 'chemin-beau-vallon.jpg', 'Chemin du Beau Vallon à Soisy-sous-Montmorency, haies hautes et bois au fond', 'Le **chemin du Beau Vallon**, vers la forêt : fruits séchés au cellier et nid vide sous le toit sont deux départs possibles pour les mites.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Soisy-sous-Montmorency_-_Chemin_du_Beau_Vallon_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Soisy-sous-Montmorency : la photo qui départage les concurrentes',
    intro: 'Sur une ligne d’arrivée serrée, c’est l’image qui tranche. Pour les mites également. Un cliché net des ailes ou des dégâts, transmis par WhatsApp, et vous savez gratuitement à qui vous avez affaire.',
    items: [
      {
        nom: 'La sprinteuse aux deux couleurs',
        texte: 'Casaque **grise** à l’avant, **cuivrée** à l’arrière : la **mite alimentaire** est facile à suivre des yeux. Elle vole dans la cuisine à la tombée du jour et ne mange pas ce que vous stockez. Ses larves s’en chargent. Avec **100 à 300 œufs** par femelle et une éclosion en **2 à 14 jours**, elle compense chaque papillon que vous attrapez.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : grise puis cuivrée, elle se reconnaît d’un coup d’œil sur un carrelage clair.' },
      },
      {
        nom: 'L’abandon en cours de route',
        texte: 'Une mite qui ne bouge plus sur le rebord du placard n’a pas perdu pour autant. Elle a pu pondre avant. Examinez ses ailes, encore **bicolores**, puis tout ce qui se trouve sur l’étagère : grumeaux, fils, petit ver **rosé** de 12 à 14 mm. Un seul de ces indices, et l’étagère entière doit être vidée.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : avant de la jeter, vérifiez les paquets rangés autour d’elle.' },
      },
      {
        nom: 'La coureuse de fond, toute dorée',
        texte: 'Elle ne se presse pas et ne se montre pas. Longue de **7 à 10 mm**, sans dessin sur les ailes, la **mite des vêtements** reste au plus sombre de la penderie. À l’état adulte, elle ne s’alimente plus. Elle laisse **40 à 50 œufs** sur la laine, la soie ou la plume, et ses larves prennent le relais pour une très longue distance.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète et dorée, elle préfère le fond de l’armoire à la lumière de la chambre.' },
      },
      {
        nom: 'Le passage relevé dans la laine',
        texte: 'Trou à bord irrégulier, zone tondue, **étui de soie**, petites **crottes** assorties : les larves sont passées. Elles visent les endroits marqués par la sueur, col, poignets, dessous de bras. Pas de soie, mais des enveloppes hérissées de poils ? Une autre concurrente court sur la même laine : l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves** dans un tissu de laine : le col et les coutures sont touchés avant le reste.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites ont toujours une longueur d’avance dans une maison de Soisy',
    paras: [
      '**Le faux départ.** On remarque un papillon, on achète un aérosol, on se croit en tête. Or la course se joue au ras des étagères. Pendant que l’on vise ce qui vole, des larves mangent, d’autres filent leur cocon. L’université du Kentucky le répète : supprimer les adultes ne sert à rien tant que la denrée infestée reste en place. Tout temps passé à chasser le papillon profite aux suivantes.',
      '**Le terrain favorable.** Plus de la moitié des ménages de la commune n’ont pas déménagé depuis dix ans. C’est agréable pour les habitants, commode pour les insectes : une caisse jamais déballée est une caisse jamais dérangée. Un édredon, un manteau de fourrure, une valise de tricots peuvent rester hors course durant des années et servir de base arrière.',
      '**Le ravitaillement.** Entre deux générations, la mite alimentaire a besoin d’une seule chose, une denrée accessible. Farine, noix, chocolat, thé, riz, croquettes : les grands formats que l’on trouve dans les **zones commerciales** de la vallée font durer le plaisir. Un sac terminé dans le mois est un ravitaillement qui ferme ; un sac entamé depuis Pâques reste ouvert jour et nuit.',
      '**La fausse arrivée.** Quinze jours sans rien, on range les pièges, on remplit les placards. Mais un cocon peut encore s’ouvrir, et une larve de mite des vêtements poursuivre son repas sans se signaler. La ligne d’arrivée n’est pas le silence : c’est l’absence de larve et de soie fraîche, constatée à plusieurs reprises.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Soisy-sous-Montmorency (95230) : quatre temps de passage',
    etapes: [
      { t: 'Avant le départ', x: 'Nous étudions vos photos et vos observations : pièce, heure, nombre d’insectes, matières touchées. Le tarif est fixé à ce moment, **dès 120 € TTC** pour une cuisine ou une penderie. Au-delà d’une pièce, le devis est gratuit ([le prix d’un traitement anti-mites](/tarifs/mites)).' },
      { t: 'La reconnaissance du terrain', x: 'Le technicien parcourt le logement dans les deux sens. De la nourriture vers les cocons, puis des papillons vers la nourriture. Quand les deux trajets se croisent, le foyer est là. Sous-sol, garage et combles sont compris dans la visite, à condition d’être accessibles.' },
      { t: 'L’effort', x: 'Retrait de la source, **aspiration** serrée des joints, trous et lisières de tapis, **vapeur sèche** sur le mobilier et les sols qui s’y prêtent, **froid** pour la soie et la fourrure. Un **insecticide** peut compléter ce traitement au creux des fentes. Rien n’est pulvérisé sur ce que vous mangez, portez, ou sur votre lit.' },
      { t: 'Le contrôle à l’arrivée', x: 'Des **pièges à phéromones** recensent les mâles rescapés. Les relevés comptent plus que les impressions. Durant l’année de **garantie**, un nouveau passage est organisé si besoin, et une attestation vous permet de prouver que le traitement a été réalisé.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Soisy-sous-Montmorency (95230) : cinq courses types, et comment les gagner',
    cas: [
      { t: 'Départ au sous-sol, arrivée dans la chambre', x: 'Prenons un pavillon où les papillons volent au premier étage. La cuisine est propre, la penderie aussi. En bas, un sac de graines pour oiseaux est ouvert depuis l’été. Le technicien retire le sac, traite les fissures du sous-sol et contrôle l’escalier. La chambre n’était que le bout du parcours.' },
      { t: 'La sellerie d’un amateur de chevaux', x: 'Situation imaginée, dans la ville de l’hippodrome : tapis de selle en **feutre**, couvertures de laine, brides en **cuir**, le tout remisé après la saison. Trois matières au goût des larves. On brosse et on aspire dehors, on nettoie selon la matière, on traite le local. Une malle étanche accueille ensuite les pièces propres.' },
      { t: 'Les pommes séchées de l’automne', x: 'Un foyer type des coteaux fait sécher sa récolte, la partage en sachets et l’oublie. En février, une fine toile relie les tranches. Les sachets atteints sont jetés, les autres vérifiés un à un, le cellier aspiré et ses rainures assainies. La récolte suivante ira dans des bocaux, petite quantité par petite quantité.' },
      { t: 'Trois voisins, un même palier', x: 'Imaginons une résidence où trois appartements s’échangent des papillons depuis le printemps. Chacun a trié, à des dates différentes. Notre **exterminateur** visite les trois à la suite et découvre deux foyers actifs, pas un. Un traitement coordonné met les occupants sur la même ligne, au lieu de les faire courir l’un après l’autre.' },
      { t: 'La robe pour la cérémonie de samedi', x: 'Supposons une robe en soie brodée, un accroc suspect, quatre jours devant soi. Le froid demanderait deux semaines, c’est trop long. Le nettoyage à sec peut répondre dans ce délai si l’étiquette l’admet. Pendant ce temps, nous nous occupons de la penderie, afin que la robe ne retrouve pas les larves à son retour.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Soisy-sous-Montmorency : au moment de payer, qui franchit la ligne ?',
    paras: [
      'Dans la commune, **61,7 %** des ménages sont propriétaires de leur logement. Pour eux, la réponse est immédiate : ils commandent et règlent le traitement. Pour les **36,1 %** de locataires, tout dépend du **point de départ**. Un foyer dans leurs provisions ou leurs vêtements est à leur charge.',
      'Un foyer antérieur au bail ne l’est pas. Le bailleur est tenu, d’après l’article 6 de la loi du 6 juillet 1989, de remettre un logement libre de toute infestation d’espèces nuisibles et parasites, et un logement envahi ne répond pas aux critères de décence rappelés par service-public.fr. Soyez rapide : quelques jours après l’état des lieux, vos photos parlent pour vous ; six mois plus tard, on vous répondra que rien ne prouve l’origine.',
      'En **copropriété**, c’est au syndic d’agir quand les parties communes sont en cause. Leur désinsectisation compte parmi les charges que le bailleur récupère auprès du locataire. Les règles et les exceptions sont réunies dans [qui paie quand un logement a des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À partir de quel prix traitez-vous les mites à Soisy-sous-Montmorency ?', a: 'À partir de **120 € TTC** pour une pièce. Un pavillon avec sous-sol et combles, une résidence ou un commerce font l’objet d’un devis, toujours gratuit. Tout est détaillé sur la page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'Je possède des couvertures et du matériel d’équitation : les mites les attaquent-elles ?', a: 'Oui, si ces objets sont en laine, en **feutre** ou en **cuir**. Une couverture remisée sans lavage est plus exposée qu’une couverture propre. Nettoyez, séchez, puis enfermez le matériel qui ne sert pas. Un sac de graines ou d’aliments stocké à côté doit lui aussi rester couvert.' },
    { q: 'Je fais sécher les pommes et les prunes du jardin : comment les conserver sans mites ?', a: 'Une fois bien sèches, mettez-les en bocaux à joint, par petites portions. Un sachet noué ou une boîte de carton ne suffit pas. Si vous avez un doute sur un lot récent, un passage de **quatre jours à −18 °C** suit la recommandation donnée par l’université du Kentucky pour les graines.' },
    { q: 'Mon pavillon de meulière a un sous-sol total : est-ce le premier endroit à visiter ?', a: 'C’est l’un des premiers. On peut y entreposer croquettes, réserves et vieux tapis, donc de quoi satisfaire les deux espèces. Nous y descendons d’emblée lorsque la cuisine et la penderie paraissent saines. Éclairez-le et dégagez le passage avant notre arrivée.' },
    { q: 'J’habite près de la gare du Champ de courses, dans un immeuble : pourquoi des mites alors que je cuisine peu ?', a: 'Parce que les paquets y vieillissent. Un kilo de semoule ouvert au printemps peut encore être là à Noël. L’autre hypothèse est une cuisine voisine. Contrôlez d’abord vos réserves, même minuscules, et la décoration végétale ; interrogez vos voisins ensuite.' },
    { q: 'Notre résidence du Val-Ombreux veut agir collectivement : comment s’organiser ?', a: 'Le syndic recense les logements touchés, propose une date et prévient les occupants. Chacun vide ses placards à provisions la veille. Nous passons d’un appartement à l’autre, puis remettons une attestation par logement. Un devis global est établi à l’avance.' },
    { q: 'Est-il trop tard pour traiter si j’ai des mites depuis un an ?', a: 'Non. L’infestation est peut-être plus étendue, avec deux ou trois points à traiter au lieu d’un seul, mais la méthode ne change pas. Dites-nous simplement ce que vous avez déjà essayé et quelles pièces ont été touchées au fil des mois.' },
    { q: 'Ma maison est proche de la forêt : faut-il fermer les fenêtres le soir ?', a: 'Aérez sans crainte. Cherchez plutôt du côté d’un produit rapporté à la maison ou d’une laine oubliée que d’une fenêtre entrouverte. Si des oiseaux nichent sous votre toit, attendez leur départ pour retirer le nid, puis vérifiez la pièce située en dessous.' },
    { q: 'Combien de papillons faut-il voir avant de s’inquiéter ?', a: 'Deux ou trois en une semaine justifient une recherche. Plus leur nombre augmente, plus l’infestation est ancienne, selon l’université du Kentucky. Un seul papillon mérite déjà que l’on ouvre les paquets les moins utilisés.' },
    { q: 'Puis-je gagner du temps en commençant le tri avant votre visite ?', a: 'Oui, pour les denrées : jetez ce qui bouge ou ce qui file, dans un sac noué. Gardez-nous une photo de chaque paquet écarté. Pour les textiles, isolez-les sans les secouer. Laissez les meubles en place, nous avons besoin de voir leurs fentes telles quelles.' },
    { q: 'Quelle est la durée d’un passage ?', a: 'Elle dépend du nombre de pièces et du volume à examiner. Une étagère et ses angles demandent peu ; un pavillon avec trois niveaux demande davantage. Nous vous donnons un ordre d’idée avec le prix, afin que vous puissiez vous organiser.' },
    { q: 'Les œufs de mites sont-ils visibles à l’œil nu ?', a: 'Difficilement. Ils sont minuscules et se confondent avec la farine ou avec le tissu. Fiez-vous à des signes plus nets : soie, grumeaux, crottes, larves. C’est aussi pour cela que l’on élimine un paquet infesté en entier au lieu d’en retirer le dessus.' },
    { q: 'Le chocolat est-il vraiment un aliment à mites ?', a: 'Oui, comme le cacao, les noix et les fruits secs. Une boîte offerte à Noël, rangée en hauteur et retrouvée à l’été, constitue un cas d’école. Le plus sûr est de la finir ou de la mettre sous couvercle hermétique.' },
    { q: 'Une armoire en contreplaqué moderne est-elle moins exposée ?', a: 'Le matériau du meuble compte peu, puisque les larves mangent ce que vous y rangez. Un meuble neuf possède lui aussi des trous et des rainures. L’avantage, c’est qu’il se démonte plus facilement au moment du traitement.' },
    { q: 'Puis-je dormir dans la chambre le soir du traitement ?', a: 'Après une aspiration et de la vapeur, oui, une fois la pièce sèche. Si un insecticide a été appliqué dans les plinthes, respectez le délai que vous indique le technicien. La literie n’est jamais traitée avec un produit.' },
    { q: 'Les plaquettes et les pièges du commerce peuvent-ils me faire gagner la partie ?', a: 'Non. Les pièges prennent des **mâles** et laissent les larves à table. Les parfums ne remplacent pas la recherche du foyer. Ces articles peuvent même retarder la vraie recherche en donnant l’impression que l’on agit. Nous n’utilisons les pièges que pour contrôler notre traitement.' },
    { q: 'Mes trous sont dans un pull en coton : est-ce une mite ?', a: 'Probablement pas, car les larves recherchent des matières **animales**. Vérifiez l’étiquette, un mélange avec de la laine change la réponse. Sinon, pensez à un accroc, à l’usure ou à un autre insecte, et envoyez-nous une vue rapprochée.' },
    { q: 'Que couvre exactement votre garantie contre les mites ?', a: 'Le résultat du traitement, pendant **un an**. Si une activité reprend, larves vivantes, soie nouvelle ou captures en hausse, nous revenons inspecter et nous traitons encore si besoin. Conservez vos photos datées, elles nous aident à comprendre ce qui s’est passé.' },
    { q: 'Allez-vous traiter des mites chez les voisins de Soisy-sous-Montmorency ?', a: 'Oui, à [Montmorency](/mites/montmorency), à [Eaubonne](/mites/eaubonne) et à [Saint-Gratien](/mites/saint-gratien), qui touchent la commune. Pour le reste du Val-d’Oise et de la région, consultez notre [page consacrée aux mites](/services/mites).' },
    { q: 'Que dois-je dire au téléphone pour être conseillé rapidement ?', a: 'Trois choses : la pièce, la matière ou l’aliment touché, la date du premier insecte. Composez le **07 68 07 72 19**, ou envoyez ces éléments par WhatsApp avec une photo. Vous repartez avec un diagnostic probable et un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Soisy-sous-Montmorency', 'situation, hippodrome, vieux centre, ancienne ligne, vergers, Val-Ombreux'),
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
      titre: 'Se débarrasser des mites à Soisy-sous-Montmorency (95230) : la course en 7 repères',
      points: [
        '**Le départ** : des œufs dans une denrée ou une laine, bien avant le premier papillon.',
        '**La distance** : un à deux mois en général pour la cuisine, jusqu’à deux ans pour la penderie.',
        '**Le parcours** : paquet, étagère, plafond d’un côté ; couture, tapis, plinthe de l’autre.',
        '**Le raccourci** : retirer la source au lieu de poursuivre les adultes.',
        '**L’équipement** : aspirateur, vapeur sèche, froid, produit ciblé dans les fentes, pièges de contrôle.',
        '**L’engagement** : dès 120 € TTC, devis gratuit, garantie 1 an ([tarif complet](/tarifs/mites)).',
        '**L’urgence** : départ possible tous les jours de la semaine, même tarif le soir.',
      ],
    },
    barometre: 'Températures, distances et durées ne sortent pas de notre chapeau : les références sont données en fin de page. Avant ou après le traitement, lisez nos conseils sur [les mites des placards](/blog/mites-alimentaires-cuisine) et sur [les mites des lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un inconnu s’est glissé parmi les partants ? Comparez sa silhouette à celles de notre [page d’identification](/identifier-nuisible) avant de lancer la recherche.',
    methodes: {
      titre: 'Traitement anti-mites à Soisy-sous-Montmorency : bien répartir l’effort',
      intro: 'Partir trop fort avec un produit, sans avoir cherché, c’est s’épuiser pour rien. Voici l’ordre que nous suivons et la raison de chaque étape.',
      items: [
        { t: 'D’abord, alléger', x: 'On enlève la source et tout ce qu’elle a contaminé. Ensuite l’aspirateur passe où la main ne va pas. Moins il reste d’œufs et de larves, plus la suite est simple.' },
        { t: 'Puis, chauffer', x: 'La **vapeur sèche** agit au contact, sur les étagères, les tapis solides et l’assise des fauteuils. C’est une méthode sans produit. Elle exige de la minutie, car une bande oubliée reste une bande infestée.' },
        { t: 'En parallèle, refroidir', x: 'Pendant que la chambre est traitée, la soie et la fourrure patientent au **froid**. Deux semaines au moins, sous emballage hermétique, selon les recommandations d’English Heritage.' },
        { t: 'Si nécessaire, cibler', x: 'Un **insecticide** réservé aux professionnels est placé dans les interstices où des larves résistent. Le technicien titulaire du Certibiocide choisit l’endroit, la quantité et le délai avant réoccupation.' },
        { t: 'Enfin, chronométrer', x: 'Les **pièges à phéromones** mesurent le temps que met la population à s’éteindre. Un relevé de zéro, plusieurs fois de suite, vaut mieux qu’un sentiment de victoire.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi engager notre société de désinsectisation à Soisy-sous-Montmorency contre vos mites',
      items: [
        { t: 'Nous partons du bon côté', x: 'La recherche commence par la nourriture des larves, pas par le papillon. C’est moins spectaculaire et bien plus efficace.' },
        { t: 'Nous ne confondons pas les concurrentes', x: 'Deux mites, un anthrène, et des dégâts qui se ressemblent : l’identification précède le devis.' },
        { t: 'Nous annonçons la couleur', x: 'Le montant est connu avant le déplacement. Un dimanche ou un jour férié n’y ajoute rien.' },
        { t: 'Nous avons plusieurs techniques', x: 'Aspiration, chaleur, froid, produit ciblé : la matière à sauver décide, et vous avez votre mot à dire.' },
        { t: 'Nous restons discrets', x: 'Une voiture sans logo peut vous être envoyée. Vos voisins n’ont pas à commenter la course.' },
        { t: 'Nous suivons jusqu’au bout', x: 'Un an de garantie, des consignes claires, une attestation pour qui la demande.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Soisy-sous-Montmorency : ne pas laisser filer les mites',
      faire: [
        'Noter **l’heure** et la pièce de chaque observation.',
        'Fermer dans un sac les **denrées à fils** et les sortir de chez vous.',
        'Mettre en quarantaine **feutre, laine et cuir** dès qu’un trou apparaît.',
        'Libérer l’accès au **sous-sol** et aux meubles lourds.',
        'Demander aux **voisins de palier** s’ils voient des papillons.',
      ],
      eviter: [
        'Courir après les adultes avec une **bombe insecticide**.',
        'Racheter farine et riz **avant** l’assainissement du placard.',
        'Secouer un tapis infesté sur le **balcon**, au-dessus de ceux des voisins.',
        'Emprunter ou prêter des **vêtements** provenant de la penderie touchée.',
        'Déplacer seul une **armoire massive** pour regarder derrière.',
      ],
      note: 'Vous relevez de petites peaux à poils dans vos lainages, sans soie ? Passez par notre article sur [l’anthrène et ses larves](/blog/anthrenes-origine-traitement) avant de désigner la mite.',
    },
    tarifsIntro: 'À Soisy-sous-Montmorency, nos prix suivent la longueur du parcours : une cuisine d’appartement, un pavillon sur trois niveaux, une résidence. Rien n’est facturé sans votre accord sur une somme annoncée d’avance.',
    garantie: {
      titre: 'Garantie d’un an à Soisy-sous-Montmorency : les mites n’auront pas droit à un second tour',
      paras: [
        'Après le traitement, il est normal de croiser un retardataire, sorti d’un cocon formé auparavant. Laissez les pièges à leur place et vos denrées sous couvercle. Le nombre d’insectes doit baisser de relevé en relevé.',
        'S’il se stabilise ou remonte, la partie n’est pas terminée, et nous le prenons à notre compte. Pendant **une année entière**, nous revenons chercher le foyer secondaire et nous effectuons un nouveau traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Soisy-sous-Montmorency : garder une réserve en tête face aux mites',
      intro: 'Zone commerciale, commerces du centre, équipements de loisirs : un stock arrêté est un stock exposé. Nos conditions sont précisées sur la page [désinsectisation pour les professionnels](/professionnels).',
      items: [
        { t: 'Grandes et moyennes surfaces', x: 'Farines, fruits à coque, aliments pour animaux : les lots se succèdent sans jamais vider le rayon. Nous contrôlons les fonds de linéaire, avant ouverture ou après fermeture.' },
        { t: 'Restaurants et traiteurs', x: 'Le règlement (CE) n° 852/2004 fait de la lutte contre les nuisibles une obligation d’hygiène. Nous vérifions la réserve sèche, traitons les fentes et vous laissons de quoi répondre à un contrôle.' },
        { t: 'Écuries, selleries et clubs', x: 'Couvertures, feutres, cuirs et grains au même endroit : les deux mites peuvent y trouver leur compte. Le traitement du local s’organise en l’absence des animaux, sur devis.' },
        { t: 'Pressings et boutiques de retouche', x: 'Un vêtement reçu avec des larves passe près de tous les autres. Une zone d’attente fermée et des pièges de suivi protègent les articles de vos clients.' },
      ],
    },
    prevention: {
      titre: 'Rester devant les mites : cinq habitudes pour les maisons de Soisy',
      items: [
        { t: 'Finir avant d’ouvrir', x: 'Un seul paquet de chaque sorte à la fois. La règle est simple, et elle prive la mite alimentaire de son ravitaillement.' },
        { t: 'Contrôler à l’entrée', x: 'Une minute pour regarder la farine, les noix ou le sac de graines avant de les verser dans leur contenant.' },
        { t: 'Rentrer les affaires propres', x: 'Plaid de pique-nique, veste d’équitation, écharpe : après la saison, on lave, on sèche, on ferme.' },
        { t: 'Bouger les meubles légers', x: 'Fauteuil, commode, lit d’appoint : les déplacer deux fois par an ouvre à l’aspirateur les bandes que les larves préfèrent.' },
        { t: 'Regarder sous le toit', x: 'Quand les oiseaux sont partis, un nid vide se retire. Un coup d’œil à la fin de la belle saison y suffit.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Soisy-sous-Montmorency (95230) : le dernier virage',
      paras: [
        'Réception dans deux jours et larves dans la réserve, déménagement en cours, vêtement de famille en danger : quand le temps manque, chaque erreur compte. Nos techniciens répondent aux **urgences** la semaine, le week-end et les jours fériés, à prix égal.',
        'Un message au **07 68 07 72 19**, avec une image si possible, et un **exterminateur de mites** vous dit par quoi commencer. Il fixe ensuite l’heure du traitement à Soisy-sous-Montmorency et vous rappelle le tarif convenu.',
      ],
    },
    mairieNote: 'La **mairie** de Soisy-sous-Montmorency n’arbitre pas les histoires de mites entre voisins ni entre locataire et bailleur. Voyez avec votre **propriétaire** ou votre **syndic**. Son service d’hygiène peut être prévenu lorsqu’un logement dégradé ou insalubre devient une source d’insectes pour les autres.',
  },
}

export default fiche
