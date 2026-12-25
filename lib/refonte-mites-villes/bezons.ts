// Mites à Bezons (25/12/2026). Angle : attendre que ça passe. Une vieille maison de la ville porte l’inscription « À la Grâce de Dieu » ; la page répond à la tentation de laisser faire : que se passe-t-il au bout de deux semaines, d’un mois, d’une saison, si l’on ne traite pas ?
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bezons.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95063', 'Bezons')
const INSEE = { label: 'Insee, comparateur de territoires, Bezons (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95063' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sur la façade d’une vieille maison de Bezons, on lit « À la Grâce de Dieu ». Belle devise, mauvaise méthode contre les mites. Un papillon que l’on ignore, un trou que l’on remet au printemps, et l’infestation prend l’avance. Voici ce qui se passe quand on attend, ce que l’on peut faire tout de suite, et quand nous appeler.',
  societe: {
    titre: 'Mites à Bezons (95870) : une société de désinsectisation pour ne plus laisser faire',
    paras: [
      'Devant une mite, la tentation est grande de ne rien faire. Elle est minuscule, elle ne pique pas, on a d’autres soucis. Le calcul est humain, il est aussi perdant : pendant que l’on hésite, des œufs éclosent dans un paquet ou dans un tricot. Notre **société de désinsectisation** ne vous demandera pas pourquoi vous avez attendu. Elle regardera où en sont les choses et vous dira ce qui est encore simple, ce qui l’est moins, et ce qui presse.',
      'Bezons change vite. La ville est passée de **12 424 logements** en 2017 à **16 137** en 2023 (Insee), sur **4,19 km²** seulement et pour **36 434 habitants**. Des immeubles neufs côtoient des pavillons serrés et quelques maisons de l’ancien bourg. Dans les uns, la **mite alimentaire** arrive avec les premières courses ; dans les autres, la **mite des vêtements** peut se nourrir d’un tapis ou d’un nid oublié. Partout, le temps travaille pour l’insecte.',
      'Nos techniciens **Certibiocide** sont basés à **Saint-Maurice** et rejoignent le pont de Bezons par l’A86, tous les jours, sans majoration en soirée ni le dimanche. Pour d’autres problèmes que l’on repousse trop longtemps, voyez la [dératisation à Bezons](/deratisation/bezons) et les [punaises de lit à Bezons](/punaises-de-lit/bezons).',
    ],
  },
  chiffres: [
    { valeur: '38,2 %', texte: 'des ménages bezonnais avaient emménagé depuis moins de cinq ans en 2023. Un carton que l’on déballera « plus tard » est une forme d’attente dont profitent les mites.', source: INSEE },
    { valeur: '36 434', texte: 'habitants à Bezons sur 4,19 km², soit 8 704 par km² : un foyer que l’on néglige ne concerne pas toujours une seule cuisine.', source: GEO },
    { valeur: '25 jours', texte: 'c’est le délai le plus court entre deux générations de mites alimentaires quand la chaleur et la nourriture sont au rendez-vous. Un mois d’hésitation, une génération.', source: UKY_612 },
    { valeur: '2 ans', texte: 'jusqu’à deux ans pour qu’une larve de mite des vêtements devienne adulte, selon les conditions. Elle, elle sait attendre.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Bezons : ce que l’on remet à plus tard, quartier par quartier',
    intro: 'Selon le logement, on n’oublie pas les mêmes choses. Nous avons relevé cinq tentations de laisser faire, avec l’endroit où elles mènent et ce que nous contrôlons en arrivant.',
    zones: [
      {
        nom: 'Le vieux Bezons : « ce grenier, on verra un jour »',
        texte: 'Un toit de tuiles, deux lucarnes, une devise sur le mur : la maison **« À la Grâce de Dieu »** appartient au paysage de Bezons. Dans une maison ancienne, les combles accumulent ce que l’on n’a pas le courage de trier. Un tapis roulé, une caisse de lainages, les **plumes d’un nid** vide : voilà de quoi entretenir la mite des vêtements au-dessus de votre tête. Nous montons si l’accès le permet, et nous vous aidons à décider de ce qui reste.',
        photo: photoVille('bezons', 'grace-de-dieu.jpg', 'Maison ancienne de Bezons, toit de tuiles, deux lucarnes et inscription À la Grâce de Dieu', 'La maison **« À la Grâce de Dieu »** : sous un vieux toit, un nid vide ou un tapis roulé nourrit les mites aussi longtemps qu’on les laisse.', 'Thomon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bezons_Gr%C3%A2ce_de_Dieu.JPG'),
      },
      {
        nom: 'L’Agriculture et les Chênes : « le sac du garage attendra »',
        texte: 'Des champs, il reste le nom d’un quartier et des pavillons aux toits rapprochés. En 2023, **24,7 %** des logements bezonnais étaient des maisons (Insee). Avec un garage, on garde : croquettes, graines pour oiseaux, farine achetée en avance. La **mite alimentaire** apprécie ce provisoire qui dure. Un sac entamé à l’automne peut avoir donné plusieurs générations quand on le rouvre au printemps. Nous vidons cette réserve avec vous, même si les papillons ne volent que dans la cuisine.',
        photo: photoVille('bezons', 'toits-vers-la-butte.jpg', 'Vue en hauteur des toits de tuiles et d’ardoises de pavillons serrés à Bezons, coteau boisé au fond', 'Les **toits de Bezons** vers la butte : dans un pavillon, le sac entamé du garage mérite d’être ouvert sans attendre.', 'Sara Lachiheb', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:BezonsPanorama.jpg'),
      },
      {
        nom: 'Le Nouveau Bezons : « ça vient sûrement de l’étage »',
        texte: 'Au sud, près de la **Seine**, l’habitat collectif invite à un autre report : celui de la faute. On attend que le voisin agisse, qui attend de son côté. Une mite alimentaire peut réellement passer d’un appartement à l’autre par une porte ou une gaine, mais personne ne le saura sans ouvrir ses propres placards. Contrôlez les vôtres le premier. Si tout est en ordre, un mot au palier et un message au bailleur font avancer les choses plus vite qu’un soupçon. Une visite de deux ou trois cuisines voisines, le même jour, peut alors situer le foyer.',
        photo: photoVille('bezons', 'pont-2013.jpg', 'Pelouse en pente et arbres sans feuilles au bord de la Seine à Bezons, le pont au loin', 'Les **berges de la Seine** au sud de Bezons : en immeuble, attendre que le voisin agisse laisse deux cuisines sans traitement.', 'Akiry', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Pont_de_Bezons_-_Avril_2013_(2).JPG'),
      },
      {
        nom: 'Le cœur de ville et le T2 : « c’est neuf, ça ne risque rien »',
        texte: 'Le tramway est arrivé en **2012**, un programme lancé en 2018 doit donner à la ville un vrai centre, et **22,6 %** des résidences principales ont été bâties entre 2006 et 2020 (Insee). Un mur récent rassure à tort. Les mites ne vivent pas dans le béton, elles viennent avec la semoule, le tapis ou le manteau. Dans un logement neuf, elles se repèrent même plus facilement, à condition de ne pas mettre le premier papillon sur le compte du hasard.',
        photo: photoVille('bezons', 'hotel-de-ville.jpg', 'L’hôtel de ville de Bezons, bardage d’acier ondulé et étage vitré en porte-à-faux', 'L’**hôtel de ville de Bezons** : dans un immeuble récent, les mites arrivent avec les provisions et les textiles, pas avec les murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Bezons_(FR95)_-_2024-06-23_-_1.jpg'),
      },
      {
        nom: 'Les zones d’activité : « on verra à l’inventaire »',
        texte: 'Des cheminées d’usines bordaient autrefois la Seine ; les zones d’activité accueillent aujourd’hui des entrepôts et des bureaux. Là, l’attente se compte en marchandise. Une palette de denrées sèches ou un rouleau de laine qui montre des larves peut contaminer ses voisins pendant que l’on cherche le bon moment. Isoler le lot suspect prend peu de temps, remplacer un stock en prend davantage. Un responsable qui note la date et la référence du premier carton touché nous fait gagner une bonne partie de l’enquête. Nous intervenons en dehors des heures de travail et nous laissons une attestation.',
        photo: photoVille('bezons', 'usine-cables.jpg', 'Carte postale ancienne : haute cheminée d’usine et maisons dans la zone industrielle de Bezons', 'La **zone industrielle de Bezons** autrefois : dans un entrepôt, un lot infesté s’isole dès le premier signe.', 'Bissorte', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bezons_sortie_usine_C%C3%A2bles_t%C3%A9l%C3%A9graphiques.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Laquelle laissez-vous s’installer ? Les mites de Bezons en photos',
    intro: 'Le délai dont vous disposez dépend de l’espèce. L’une se multiplie vite et se voit, l’autre prend son temps et se cache. Commencez par les séparer.',
    items: [
      {
        nom: 'La pressée : mite alimentaire',
        texte: 'Un petit papillon de cuisine, aile **gris clair** à la base, **cuivre** à la pointe. Une femelle laisse derrière elle **100 à 300 œufs**, et les premières larves peuvent sortir **deux jours** plus tard. C’est l’espèce pour laquelle une semaine perdue se remarque. Son autre nom, pyrale des fruits secs, donne une idée de ses goûts.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : deux couleurs sur l’aile, et une descendance qui n’attend pas.' },
      },
      {
        nom: 'Le signe que l’on a manqué',
        texte: 'Un papillon mort derrière un bocal laisse penser que l’histoire a débuté **sans vous**. Cherchez sa suite : une larve **blanc sale à rosée** de 12 à 14 mm qui traverse le plafond, un cocon dans l’angle, des fils dans la farine. Un seul de ces indices suffit pour ouvrir chaque paquet du placard.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** au fond d’un placard : l’infestation a commencé plus tôt qu’on ne le pense.' },
      },
      {
        nom: 'La patiente : mite des vêtements',
        texte: 'Entre **7 et 10 mm**, un doré sans tache, une aversion pour la lumière. Elle peut passer toute une année à l’arrière d’une penderie sans que l’on s’en doute. L’adulte jeûne, les larves non : laine, soie, plume, fourrure, feutre et cuir sont à leur menu. Comptez **40 à 50 œufs** par femelle.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : petite, dorée, capable de rester inaperçue très longtemps.' },
      },
      {
        nom: 'Ce que l’attente a coûté',
        texte: 'Le premier trou passe inaperçu, les suivants non. Autour, vous verrez de la **soie**, en tube ou en plaque, et des grains assortis au tissu. Les cols, les revers et les coutures partent en premier. Des dépouilles velues sans soie orientent vers l’anthrène, que l’on aurait tort de laisser faire aussi.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine rongé** : ces dégâts s’étendent tant que les larves ne sont pas traitées.' },
      },
    ],
  },
  local: {
    titre: 'Et si l’on ne faisait rien ? Le calendrier d’une infestation de mites à Bezons',
    paras: [
      '**Après deux semaines.** Les œufs de mite alimentaire ont eu le temps d’éclore, puisqu’il leur faut de 2 à 14 jours. Rien ne vole encore, ou presque. On se dit que le papillon de l’autre soir était entré par la fenêtre. C’est pourtant le moment le plus favorable : l’infestation tient peut-être dans **un seul paquet**, que l’on peut repérer à ses fils de soie et jeter sans regret.',
      '**Après un à deux mois.** Une génération entière a pu se succéder, le cycle typique durant une cinquantaine de jours. Les larves mûres ont quitté la denrée et se sont dispersées dans les rainures et les angles. Jeter le paquet ne suffit plus, car il ne contient qu’une partie du problème. Dans un appartement chauffé, le calendrier ne marque **pas de pause en hiver** : environ vingt degrés suffisent aux papillons.',
      '**Après une saison.** Côté cuisine, plusieurs denrées peuvent être touchées, et des papillons apparaître dans les pièces voisines. Le tri, qui aurait pu se limiter à une étagère, concerne désormais toute la réserve, garage compris si vous en avez un. Côté penderie, c’est le temps qu’il faut pour qu’un lainage rangé sale au printemps ressorte **troué** à l’automne. Les vêtements portés régulièrement s’en tirent mieux ; ceux que l’on garde pour les grandes occasions, nettement moins bien.',
      '**Après un an ou davantage.** Plus on voit d’insectes, plus l’infestation est ancienne, note l’université du Kentucky. À ce stade, le foyer n’est plus un objet mais un **ensemble** : un tapis, le dessous d’un meuble, une doublure, un comble. Rien n’est perdu, le traitement demande simplement plus de recherche et davantage de pièces à préparer. Avoir laissé passer du temps n’est pas une faute, c’est une information utile au technicien.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Bezons (95870) : rattraper le temps perdu en quatre étapes',
    etapes: [
      { t: 'Situer le retard', x: 'Votre photo nous donne l’espèce, votre récit la durée. Premier papillon il y a huit jours ou depuis l’été dernier, la réponse change l’ampleur de la recherche. Le prix est annoncé avant de venir : **dès 120 € TTC** pour une cuisine ou une penderie ([tarifs des mites](/tarifs/mites)).' },
      { t: 'Retrouver le départ', x: 'Le technicien cherche la denrée ou le textile le plus atteint, celui par lequel tout a commencé. Il élargit ensuite, étagère après étagère, jusqu’à ne plus rien trouver. En maison, garage, cave et combles font partie de la visite.' },
      { t: 'Arrêter la progression', x: 'Les aliments perdus sortent en sac fermé, les textiles suivent leur propre soin. Le support est **aspiré**, traité à la **vapeur sèche** s’il la tolère, et les fentes reçoivent un **insecticide professionnel** quand la dispersion l’exige. Rien n’est appliqué sur la nourriture, les habits ou la literie.' },
      { t: 'Ne plus se fier au hasard', x: 'Des **pièges à phéromones** vérifient la suite. Ils montrent si des mâles circulent encore, sans pouvoir éliminer une infestation. L’attestation et la **garantie 1 an** complètent la visite, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bezons (95870) : cinq attentes types, cinq issues',
    cas: [
      { t: '« Il n’y en a qu’un de temps en temps »', x: 'Situation type : un papillon par semaine, depuis des mois. Le placard semble propre, le sachet de noix du fond ne l’est pas. Une faible activité peut durer. Nous sortons le sachet, contrôlons ses voisins et traitons les perforations de l’étagère.' },
      { t: '« Je trierai après les travaux »', x: 'Imaginons des cartons de cuisine empilés dans une chambre pendant un chantier. À la réouverture, la semoule est tissée et des larves ont gagné le mur. Le tri se ferait sur place, carton par carton, avant que rien n’entre dans les meubles neufs.' },
      { t: '« Ce manteau, je ne le mets plus »', x: 'Un vêtement délaissé finit par servir de réserve à toute la penderie. Dans ce cas type, il est irrécupérable, mais ses voisins ne le sont pas. Il part, les autres sont nettoyés, le meuble est aspiré et ses rainures traitées.' },
      { t: '« Le bailleur doit passer »', x: 'Un signalement oral, puis des semaines sans nouvelles. Nous conseillerions un écrit accompagné d’une photo, et le tri immédiat des denrées atteintes. Une fois l’accord donné, le traitement peut être facturé à qui de droit, avec attestation.' },
      { t: '« On écoulera le lot en promotion »', x: 'Dans une réserve de magasin, un carton de fruits secs montre des fils. Le vendre serait la pire idée. On l’isole, on ouvre les cartons voisins, on traite les rayonnages après la fermeture et l’on garde la preuve du contrôle.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Bezons : locataire, bailleur, syndic, qui doit agir et payer ?',
    paras: [
      'Attendre coûte aussi en **discussions**. Quand les mites sont arrivées avec les achats ou les textiles de l’occupant, la règle habituelle met le traitement à sa charge. Plus tôt il agit, plus la surface à traiter a des chances de rester limitée à une pièce.',
      'Pour les **57,1 %** de ménages locataires que comptait Bezons en 2023 (Insee), une date fait la différence : celle de la remise des clés. La loi du 6 juillet 1989, à l’article 6, demande un logement sans espèces nuisibles ni parasites. Un signalement fait dans les premiers jours, avec photo des cocons ou des insectes morts, pèse plus lourd qu’un souvenir évoqué au bout d’un an.',
      'Une partie commune infestée se signale au **syndic** ou au bailleur social, sans attendre la prochaine assemblée. La désinsectisation des communs figure parmi les charges récupérables. Pour départager les situations : [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les mites à Bezons ?', a: 'À partir de **120 € TTC** pour une pièce, cuisine ou penderie. Si l’infestation a eu le temps de s’étendre, nous chiffrons l’ensemble sur un devis gratuit ([tarifs](/tarifs/mites)).' },
    { q: 'Les mites peuvent-elles partir toutes seules ?', a: 'Il ne faut pas y compter. Tant qu’une denrée ou un lainage les nourrit, un cycle en suit un autre. Une accalmie correspond parfois au temps que les larves passent en cocon.' },
    { q: 'Combien de temps puis-je attendre avant d’appeler ?', a: 'Le temps d’ouvrir vos paquets, pas davantage. Si vous trouvez une denrée infestée et qu’aucun signe n’apparaît ailleurs, surveillez. Si des larves sont déjà sur les murs ou dans plusieurs produits, appelez.' },
    { q: 'Mon immeuble du Nouveau Bezons est récent : pourquoi ai-je des mites ?', a: 'Parce qu’elles arrivent avec les choses, pas avec les murs. Un sachet de riz, un tapis ou un manteau suffisent. L’avantage d’un logement neuf est qu’il offre peu de fentes : le traitement va droit au but.' },
    { q: 'J’ai emménagé près du T2 et mes cartons ne sont pas tous défaits : lesquels ouvrir d’abord ?', a: 'Ceux qui contiennent de la nourriture, puis ceux où se trouvent de la laine, des plumes ou un tapis. Les livres et la vaisselle peuvent patienter. Contrôlez les étagères vides avant d’y poser quoi que ce soit, avec un regard pour les trous de fixation et les charnières.' },
    { q: 'Que risque un sac de graines oublié au garage, aux Chênes ?', a: 'De devenir un foyer. Les graines pour oiseaux font partie des aliments que l’université du Kentucky associe à la mite alimentaire. Videz le sac dans un bac étanche ou, s’il montre des fils, jetez-le et faites contrôler le garage.' },
    { q: 'Dans une maison du vieux Bezons, faut-il traiter les combles ?', a: 'Uniquement s’ils participent au problème. Nous cherchons un nid vide, un tapis, une caisse de lainages. Un nid occupé reste en place jusqu’au départ des oiseaux, et nous revenons sur ce point plus tard.' },
    { q: 'Intervenez-vous dans les entrepôts des zones d’activité de Bezons ?', a: 'Oui, sur devis, en dehors de vos horaires si vous le souhaitez. Nous délimitons les lots atteints, traitons les supports et posons des pièges de suivi. Une attestation documente le passage, avec les emplacements contrôlés.' },
    { q: 'Comment savoir quelle mite j’ai, sans attendre votre visite ?', a: 'Regardez l’aile et le lieu. Deux couleurs près des provisions, ou doré uni près des lainages : le reste suit. Notre [article comparatif](/blog/mites-alimentaires-ou-mites-des-vetements-difference) montre les deux côte à côte.' },
    { q: 'Un pull troué l’an dernier et plus rien depuis : est-ce fini ?', a: 'Peut-être, à vérifier. La mite des vêtements peut mettre de longs mois à se développer. Sortez les lainages à la lumière, inspectez les coutures et l’envers du tapis : sans soie ni larve, vous pouvez souffler.' },
    { q: 'Est-il dangereux de vivre avec des mites pendant quelques semaines ?', a: 'Elles ne piquent pas et ne sont connues pour aucune maladie. Une personne allergique peut réagir à la mite des vêtements. Le vrai risque est matériel : denrées à jeter, textiles abîmés.' },
    { q: 'Puis-je continuer à cuisiner avant le traitement ?', a: 'Oui, avec des produits contrôlés et conservés hors du placard atteint. Jetez ce qui contient des fils ou des larves. Nous vous dirons quelles surfaces dégager pour l’intervention, et quand remettre les provisions en place.' },
    { q: 'Que faire dès ce soir contre des larves dans la farine ?', a: 'Fermer le paquet dans un sac noué et le sortir. Ouvrir ensuite les denrées qui le touchaient, sur une surface claire. Notez où montent les larves : l’angle qu’elles visent indique une des zones à traiter.' },
    { q: 'Le congélateur peut-il me faire gagner du temps ?', a: 'Pour un petit sac de farine ou de graines, oui : quatre jours à **−18 °C**. Pour un textile, il faut au moins **deux semaines** entre −18 et −20 °C, bien emballé. Le meuble et le tapis, eux, ne passent pas au congélateur.' },
    { q: 'Et si je pose des pièges en attendant ?', a: 'Vous saurez que des mâles volent, sans arrêter la ponte ni les larves. Un piège qui se remplit est même un message : il est temps d’agir sur la source. Nous le gardons pour contrôler après le traitement.' },
    { q: 'La lavande et le cèdre ralentissent-ils une infestation ?', a: 'Ne misez pas dessus. Selon l’université du Kentucky, le cèdre est rarement efficace. Quant aux vieilles boules au paradichlorobenzène, l’Union européenne ne les autorise plus comme biocide depuis 2008.' },
    { q: 'Mes vêtements fragiles sont atteints : que faire sans les abîmer ?', a: 'Isolez-les et ne les lavez pas au hasard. Selon la matière, on choisit le nettoyage à sec ou le froid prolongé. Aucun insecticide ne doit être pulvérisé sur un vêtement.' },
    { q: 'Des papillons volent encore après votre passage : dois-je m’alarmer ?', a: 'Pas pour un ou deux, sortis de cocons plus anciens que l’intervention. Observez la tendance grâce au piège. Si elle remonte ou si vous voyez des larves neuves, la garantie d’un an vous permet de nous rappeler.' },
    { q: 'Allez-vous aussi dans les villes qui touchent Bezons ?', a: 'Oui : [Argenteuil](/mites/argenteuil), [Houilles](/mites/houilles), [Sartrouville](/mites/sartrouville), et de l’autre côté de la Seine [Colombes](/mites/colombes) et [Nanterre](/mites/nanterre). La démarche commune est décrite sur [cette page](/services/mites).' },
    { q: 'Qui contacter à Bezons pour une urgence mites un dimanche ?', a: 'Nous, au **07 68 07 72 19** ou sur WhatsApp. Un **exterminateur** répond aussi le week-end, sans majoration. Envoyez l’image, dites depuis quand cela dure et dans combien de pièces. Nous vous indiquons ce qui doit sortir du logement le soir même et ce qui peut attendre notre venue.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Bezons', 'quartiers, tramway T2, projet de centre-ville'),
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
      titre: 'Se débarrasser des mites à Bezons (95870) : 7 raisons de ne pas attendre',
      points: [
        '**Un cycle peut tenir en 25 jours** pour la mite alimentaire.',
        '**L’hiver ne l’arrête pas** dans un logement chauffé.',
        '**Les larves se dispersent** : plus tôt on agit, moins il y a de fentes à reprendre.',
        '**Un lainage troué ne se répare pas** tout seul, et son voisin est exposé.',
        '**Le prix est connu tôt** : dès 120 € TTC pour une pièce ([voir la grille](/tarifs/mites)).',
        '**La garantie d’un an** remplace l’espoir par un suivi.',
        '**Une urgence se traite 7j/7**, au même tarif le soir et le week-end.',
      ],
    },
    barometre: 'Les délais donnés sur cette page viennent de publications consultables, dont la liste figure en bas. À lire avant de remettre à demain : [l’origine des mites de cuisine](/blog/mites-alimentaires-cuisine) et [les mites de penderie, du premier trou au traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous ne savez pas si l’insecte mérite que l’on s’en occupe ? [L’identificateur de nuisibles](/identifier-nuisible) permet de lever ce doute en quelques photos.',
    methodes: {
      titre: 'Quelle élimination des mites à Bezons selon l’ancienneté du problème ?',
      intro: 'Une infestation débutante et une infestation ancienne ne réclament pas les mêmes moyens. Voici ce que nous ajoutons, palier par palier.',
      items: [
        { t: 'Au tout début : trier', x: 'Un paquet ou un vêtement isolé à temps peut limiter l’affaire. Nous vérifions tout de même le meuble, car une larve a pu s’éloigner.' },
        { t: 'Dès que des cocons existent : aspirer', x: 'Rainures, charnières, trous, plinthes. L’aspiration retire ce que le chiffon étale et prépare la suite du traitement.' },
        { t: 'Quand le textile est touché : chaleur ou froid', x: 'Vapeur sèche sur les tapis et sièges qui la supportent, froid de longue durée pour la soie, la fourrure et les mailles fines.' },
        { t: 'Quand tout s’est dispersé : insecticide ciblé', x: 'Le technicien Certibiocide l’applique dans les fissures et derrière les meubles, placards vidés, avec un délai à respecter avant de les remplir.' },
        { t: 'Après le passage : surveiller', x: 'Les pièges à phéromones disent si l’activité cesse. Ils évitent de retomber dans l’à-peu-près.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de désinsectisation à Bezons plutôt que la patience',
      items: [
        { t: 'Une réponse claire', x: 'Votre photo reçoit un avis : à surveiller, à trier vous-même, ou à traiter.' },
        { t: 'Un prix immédiat', x: 'Le tarif commence à 120 € TTC et vous est donné avant tout déplacement.' },
        { t: 'Une recherche de l’origine', x: 'Nous remontons au premier objet infesté, y compris au garage ou sous le toit.' },
        { t: 'Des rendez-vous tous les jours', x: 'Le samedi, le dimanche et le soir ne coûtent pas un supplément.' },
        { t: 'Aucun jugement', x: 'Une infestation ancienne se traite comme une récente. Un véhicule banalisé peut venir si vous préférez.' },
        { t: 'Une suite prévue', x: 'Garantie d’un an, attestation, conseils de rangement : rien n’est laissé au hasard.' },
      ],
    },
    attente: {
      titre: 'À Bezons, l’attente utile : que faire avant l’arrivée du technicien',
      faire: [
        'Sortir **tout de suite** la denrée infestée, en sac fermé.',
        'Ouvrir les **paquets voisins** au-dessus d’un plateau.',
        'Mettre les lainages troués **à l’écart** des autres.',
        'Photographier **aujourd’hui**, pour comparer demain.',
        'Retrouver la **date** du premier papillon ou du premier trou.',
      ],
      eviter: [
        'Se dire que l’**hiver** réglera la question.',
        'Remplacer le tri par une **bombe insecticide**.',
        'Garder un sac douteux « **pour voir** ».',
        'Remettre au printemps le **lavage des pulls** portés.',
        'Attendre que le **voisin** commence.',
      ],
      note: 'Les trous grandissent mais vous ne trouvez que des mues poilues ? Le bon article est celui de [l’anthrène des tapis et des vêtements](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Bezons, le prix d’un traitement contre les mites reflète surtout l’étendue de l’infestation. Une cuisine ou une penderie prise à temps coûte moins qu’un logement entier à reprendre. Plusieurs pièces ou des textiles délicats appellent un devis, que nous établissons gratuitement d’après vos photos et vos réponses.',
    garantie: {
      titre: 'Après le traitement à Bezons : une garantie plutôt qu’un pari',
      paras: [
        'Dans les premiers temps, un papillon sorti d’un cocon ancien ne doit pas vous inquiéter. Il était en route avant nous. Laissez les pièges et les bocaux fermés faire leur travail, et relevez ce que vous voyez.',
        'Si l’activité reprend, n’attendez pas de voir si cela passe, et ne recommencez pas seul un tri complet avant de nous avoir parlé. La garantie couvre **douze mois** : un appel, une nouvelle inspection, et un traitement complémentaire si besoin, là où une larve a pu nous échapper.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et entrepôts de Bezons : le coût d’un lot que l’on laisse traîner',
      intro: 'La commune comptait **923 établissements** fin 2024 selon l’Insee. Quand on stocke, reporter le contrôle d’un carton suspect revient à parier sur tous les autres.',
      items: [
        { t: 'Métiers de bouche', x: 'Farines, riz, épices et chocolat contrôlés avant remise en rayon. Le règlement (CE) n° 852/2004 impose de tenir les nuisibles à distance des denrées.' },
        { t: 'Hôtels', x: 'Deux établissements et **194 chambres** dans la commune selon l’Insee. Couvertures, tapis et rideaux se vérifient entre deux clients, avant qu’un trou ne soit remarqué.' },
        { t: 'Entrepôts et logistique', x: 'Zone de quarantaine pour les lots douteux, traitement des rayonnages vides, pièges de suivi aux emplacements définis avec vous.' },
        { t: 'Bureaux et locaux d’accueil', x: 'Moquettes de laine, sièges garnis, réserve de biscuits : un contrôle court évite une plainte ([intervention pour les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Plus de mites à Bezons : cinq choses à ne plus remettre à demain',
      items: [
        { t: 'Transvaser', x: 'Farine, semoule, noix et croquettes passent en contenant étanche le jour des courses.' },
        { t: 'Laver avant l’été', x: 'Un lainage rangé avec des traces de transpiration attire les larves. Propre et sous housse, il tient jusqu’à l’hiver.' },
        { t: 'Finir ou jeter', x: 'Un fond de paquet que personne ne cuisine n’a plus de raison d’occuper l’étagère.' },
        { t: 'Soulever', x: 'Tapis, coussins, caisses du haut de l’armoire : regarder dessous fait partie du ménage.' },
        { t: 'Vider les combles des oublis', x: 'Nid abandonné, vieux tapis, sac de duvet : ce qui dort sous le toit nourrit les mites de l’étage.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bezons (95870) : agir ce soir plutôt que demain',
      paras: [
        'Une chambre de bébé où des larves traversent le plafond, un arrivage de magasin contaminé, un costume qu’il faut porter samedi : l’**urgence** ne se discute pas, elle se traite. Nous sommes joignables sept jours sur sept, week-end compris.',
        'Téléphonez au **07 68 07 72 19** ou envoyez-nous une image sur WhatsApp. Notre **exterminateur de mites** vous indique le premier geste, le prix du traitement et le moment du passage à Bezons.',
      ],
    },
    mairieNote: 'Inutile d’attendre une intervention de la **mairie** de Bezons pour des mites dans un logement : c’est à l’occupant, au **bailleur** ou au **syndic** d’agir. Le service d’hygiène communal se contacte pour un logement insalubre ou un local abandonné qui gêne tout un immeuble.',
  },
}

export default fiche
