// Mites à Aubervilliers (25/12/2026). Angle : la densité, le logement partagé, « de chez moi ou d’à côté ? » ; jardins ouvriers, ateliers.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/aubervilliers.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93001', 'Aubervilliers')
const WIKI_VILLE = wiki('Aubervilliers', 'huit quartiers, canal Saint-Denis, Maladrerie, campus Condorcet')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Chez moi ou chez le voisin ? À Aubervilliers, où plus de 15 000 personnes vivent sur chaque kilomètre carré, c’est la première question que posent les mites. Nous y répondons pièce par pièce : inspection de la cuisine et de la penderie, contrôle des passages vers le palier, puis traitement de ce qui nourrit vraiment les larves.',
  societe: {
    titre: 'Mites à Aubervilliers (93300) : la société de désinsectisation qui commence par la porte d’entrée',
    paras: [
      'Une mite qui vole dans un couloir n’a pas d’adresse. Avant de la déclarer « à vous », notre **société de désinsectisation** regarde comment elle a pu arriver : porte palière, fenêtre de cuisine, bouche d’extraction, ou bien un sac posé hier sur le plan de travail. La **mite alimentaire** se déplace sans peine d’une cuisine à l’autre. La **mite des vêtements**, elle, sort peu de l’ombre : si vous la voyez, la laine qui la nourrit se trouve probablement dans la même pièce.',
      'Aubervilliers rassemble **88 365 habitants** sur **5,77 km²** (Insee). Wikipédia y distingue **huit quartiers**, de la **cité Villette** et des **Quatre-Chemins** au **Landy**, de **Paul Bert** à la **Maladrerie**. Immeubles anciens du centre, grands ensembles, résidences sorties de terre près de la ligne 12 : les plans changent, la proximité demeure. Le **traitement** d’un seul logement réussit quand on sait ce qui se passe de l’autre côté du mur.',
      'L’équipe vient de **Saint-Maurice**, tous les jours de la semaine, avec des techniciens **Certibiocide**. Si l’enquête fait apparaître un rongeur dans la réserve plutôt qu’une chenille, un paquet rongé au coin par exemple, elle bascule vers la [dératisation à Aubervilliers](/deratisation/aubervilliers), un tout autre métier.',
    ],
  },
  chiffres: [
    { valeur: '15 323', texte: 'habitants au km² à Aubervilliers : peu de villes laissent aussi peu de distance entre deux garde-manger.', source: GEO },
    { valeur: '8 quartiers', texte: 'selon Wikipédia, du Pont-Blanc au Marcreux, et trois grands types de logements à inspecter : ancien, grand ensemble, neuf.', source: WIKI_VILLE },
    { valeur: '20 °C', texte: 'environ : le seuil de chaleur qui permet au papillon de la mite alimentaire d’apparaître, atteint en hiver dans un logement chauffé.', source: WIKI_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille de la mite des vêtements : pas plus longue qu’un ongle, elle passe inaperçue dans une armoire pleine.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'D’un quartier d’Aubervilliers à l’autre : par où passent les mites ?',
    intro: 'Cloison, gaine, cave, abri de jardin : à chaque type de logement son passage. Nous l’avons repéré pour cinq secteurs, avec la question que nous vous poserons en arrivant.',
    zones: [
      {
        nom: 'Le centre et Notre-Dame-des-Vertus',
        texte: 'Au pied de la tour carrée de **Notre-Dame-des-Vertus**, le centre ancien est inscrit dans un programme national de rénovation des quartiers anciens dégradés. Murs fissurés et, selon les logements, placards profonds ou vieux conduits : un cocon trouve cent endroits où se loger. **Notre question : qu’y a-t-il derrière votre placard ?** Si c’est un conduit ou la cuisine d’à côté, nous examinons le fond du meuble, puis le pourtour des tuyaux. Les fentes sont aspirées une à une, et traitées quand des larves y sont entrées.',
        photo: photoVille('aubervilliers', 'notre-dame-vertus.jpg', 'La façade de l’église Notre-Dame-des-Vertus d’Aubervilliers et ses portes rouges', '**Notre-Dame-des-Vertus** : dans le centre ancien, les fissures d’un placard mural offrent des abris aux cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_Vertus_Aubervilliers_4.jpg'),
      },
      {
        nom: 'Cité Villette et Quatre-Chemins',
        texte: 'Les immeubles de la **cité Villette**, dite des **Quarante-Cinq**, et les rues des **Quatre-Chemins** forment la partie de la ville tournée vers Paris et Pantin. Dans un petit appartement, la nourriture, les manteaux et le lit se côtoient. **Notre question : que rangez-vous au-dessus de la penderie ?** Un sac de riz sur l’étagère du haut, une couette en plumes juste en dessous, et les deux mites peuvent vivre à un mètre l’une de l’autre. Nous séparons les réserves avant de traiter, sinon chaque larve garde son buffet.',
        photo: photoVille('aubervilliers', 'quarante-cinq.jpg', 'Les immeubles de la cité des Quarante-Cinq à Aubervilliers, la nuit', 'La **cité des Quarante-Cinq**, de nuit : dans un petit logement, réserves de cuisine et lainages partagent parfois la même étagère.', 'Steven Strehl', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Aubervilliers_hlm_night.jpg'),
      },
      {
        nom: 'La Maladrerie et le fort',
        texte: 'Près de la **Maladrerie** et de la cité Émile-Dubois, les **jardins ouvriers du fort d’Aubervilliers** alignent potagers et cabanes. **Notre question : rapportez-vous quelque chose de la parcelle ?** Des épis décoratifs, des fleurs séchées, un fond de graines pour les oiseaux font partie des aliments que recherche la mite de la cuisine. Un coussin de plumes laissé dans l’abri tente celle des vêtements. Si vous jardinez là, un contrôle au portail vaut mieux qu’un tri de tout l’appartement.',
        photo: photoVille('aubervilliers', 'jardins-fort-a.jpg', 'Potagers des jardins ouvriers du fort d’Aubervilliers, amarantes, courges et cabane verte', 'Les **jardins ouvriers du fort** : graines, épis et fleurs séchées se vérifient avant de rejoindre la cuisine.', 'Rc1959', 'CC0', 'https://commons.wikimedia.org/wiki/File:Visite_aux_jardins_ouvriers_du_fort_d%27Aubervilliers_(34752).jpg'),
      },
      {
        nom: 'Le Landy, la Plaine et Front-Populaire',
        texte: 'À l’ouest du canal, autour de la place du **Front-Populaire** et du **campus Condorcet**, des immeubles neufs ont remplacé des friches. Dans une construction récente, les cloisons sont droites mais les **gaines techniques** montent d’un bout à l’autre du bâtiment. **Notre question : êtes-vous les premiers occupants ?** Si oui, l’insecte est venu avec un achat ou un meuble. Si non, il peut dater du précédent locataire. Dans les deux cas, nous démontons les plinthes de cuisine quand elles se clipsent : c’est là que tombent les miettes et les larves.',
        photo: photoVille('aubervilliers', 'front-populaire.jpg', 'La place du Front-Populaire à Aubervilliers, esplanade dallée et immeubles neufs', 'La place du **Front-Populaire** : même dans le neuf, une cuisine équipée laisse des vides sous les meubles.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Place_du_Front_Populaire_%C3%A0_Aubervilliers_le_22_septembre_2017_-_1.jpg'),
      },
      {
        nom: 'Les anciens sites industriels',
        texte: 'Les longs bâtiments de brique de l’ancienne **manufacture des allumettes** rappellent le passé ouvrier de la ville. Entrepôts, ateliers et locaux d’activité côtoient encore les logements. **Notre question : travaillez-vous une matière que les larves mangent ?** Laine, cuir, feutre, plume, ou bien graines et cacao. Un stock professionnel mérite sa propre inspection, avec un plan, des allées dégagées et des lots séparés. Nous regardons aussi ce qui en revient à la maison dans un carton.',
        photo: photoVille('aubervilliers', 'manufacture-allumettes.jpg', 'Bâtiments de brique de l’ancienne manufacture des allumettes d’Aubervilliers et sa cheminée', 'L’ancienne **manufacture des allumettes** : dans un local d’activité, chaque lot de laine ou de graines se contrôle séparément.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aubervilliers_(93)_Manufacture_des_allumettes_372.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite de passage ou mite installée ? Les preuves à photographier à Aubervilliers',
    intro: 'Un papillon seul peut venir d’ailleurs. Une larve, un cocon ou un tissu mangé, non. Voici quatre preuves, de la plus légère à la plus solide.',
    items: [
      {
        nom: 'Indice faible : une mite alimentaire en vol',
        texte: 'Elle se reconnaît posée, avec une moitié d’aile **grise et claire**, l’autre **brun cuivré**. Elle a pu entrer par la fenêtre ou suivre un sac de courses. Ne videz pas tout pour un seul individu, mais contrôlez les produits les plus exposés : farine, céréales, amandes, chocolat, nourriture d’animaux. Si un second adulte apparaît, considérez que le foyer est peut-être chez vous.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** posée : seule, elle peut venir du palier ; à plusieurs, elle désigne votre placard.' },
      },
      {
        nom: 'Indice moyen : des mites mortes dans le placard',
        texte: 'Des adultes desséchés à l’intérieur d’un meuble fermé n’y sont pas entrés par hasard. La **moitié sombre de l’aile** se voit encore à la loupe du téléphone. Passez le doigt sous la tablette et dans les angles : une ouate blanche confirme qu’une larve s’est transformée là. L’infestation est alors bien la vôtre, même si elle a commencé ailleurs.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, ramassée dans un meuble fermé : le signe d’un cycle accompli sur place.' },
      },
      {
        nom: 'Indice fort : une mite dorée dans la chambre',
        texte: 'La **mite des vêtements** ne traverse pas l’appartement pour visiter une lampe. Elle **évite le jour** et reste près des fibres où elle va pondre. Un exemplaire **blond, d’à peine un centimètre**, sur un manteau ou au pied d’un lit, signifie que la source est à portée de main. Cherchez une écharpe tombée, un tapis roulé, une couette de plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : la trouver dans une chambre indique que la laine infestée n’est pas loin.' },
      },
      {
        nom: 'Preuve certaine : le tissu mangé',
        texte: 'Un lainage percé, des **filaments de soie**, des granules teintés comme l’étoffe : des larves ont vécu à cet endroit. Elles sont **blanc crème** et se tiennent dans les plis serrés, sous un col ou dans une couture. Ne secouez rien. Mettez la pièce dans un sac, photographiez l’envers et comparez avec les vêtements qui la touchaient.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : contrairement à un papillon de passage, ce dégât prouve une infestation dans la pièce.' },
      },
    ],
  },
  local: {
    titre: 'Chez vous, chez le voisin, dans la gaine : l’enquête mites en ville dense',
    paras: [
      '**Le test des bocaux.** Enfermez toute votre nourriture sèche dans des récipients étanches et retirez ce qui est atteint. Attendez, et observez. Si des larves apparaissent dans un bocal, vous tenez le lot. Si des papillons continuent d’arriver alors que tout est clos depuis des semaines, ils sortent de cocons cachés ou viennent du dehors. Ce simple rangement ne remplace pas un **traitement anti-mites**, mais il oriente l’inspection.',
      '**Le test du palier.** Un papillon que l’on croise dans l’escalier, un local à poussettes où quelqu’un a laissé un sac de graines, une moquette commune usée : la piste est collective. Dans une ville où l’on vit à **plus de 15 000 au km²**, une conversation de cinq minutes entre voisins évite parfois trois interventions isolées. Personne n’est accusé, puisque l’insecte arrive dans un emballage scellé aussi bien que dans un vrac.',
      '**Le test de la laine.** Pour la penderie, le voisin est rarement en cause. Sortez les lainages, regardez ceux que l’on ne porte plus. L’université du Kentucky le souligne : un vêtement mis régulièrement est peu attaqué. La cible des larves est la pièce oubliée, qui garde un peu de sueur au col et que rien ne dérange. Une seule suffit pour repeupler l’armoire après un nettoyage incomplet.',
      '**Et la propreté ?** Elle n’explique pas l’arrivée des mites. Une cuisine impeccable peut recevoir un paquet de noix infesté, une chambre bien tenue peut contenir un tapis à l’envers jamais regardé. Le désordre joue un autre rôle : il cache la source et rallonge la recherche. Nous préférons donc un appartement où vous n’avez rien déplacé à une remise en ordre faite dans la panique.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Aubervilliers (93300) : quatre étapes, du palier au placard',
    etapes: [
      { t: 'Le tri des hypothèses', x: 'Au téléphone ou sur WhatsApp, nous examinons vos photos et nous vous demandons l’étage, la disposition de la cuisine et ce que voient les voisins. Le prix est fixé à ce stade : **à partir de 120 € TTC** pour une pièce, devis au-delà ([tarif des traitements contre les mites](/tarifs/mites)).' },
      { t: 'L’inspection de l’enveloppe', x: 'Pourtour de la porte, grilles, passages de tuyaux, dos et dessous des meubles : nous cherchons les voies d’accès et les cocons. Puis viennent les denrées et les textiles, contrôlés avec vous pour ne rien jeter sans raison.' },
      { t: 'L’élimination du foyer', x: 'Le contenu infesté est évacué. Aspiration, **vapeur sèche** et **froid** traitent les surfaces et les fibres. En présence de larves dans le bâti, un insecticide professionnel est déposé dans les joints et les fentes, une fois les aliments et les habits retirés.' },
      { t: 'La vérification du voisinage', x: 'Des **pièges à phéromones**, placés près de l’entrée et près du placard, montrent d’où viennent les mâles restants. Si le palier est en cause, notre attestation vous sert de support auprès du gestionnaire. **Garantie 1 an**, nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Aubervilliers (93300) : cinq enquêtes possibles',
    cas: [
      { t: 'Deux cuisines dos à dos', x: 'Imaginons deux appartements des Quatre-Chemins dont les placards partagent une cloison. L’un trie, l’autre ignore le problème, et les papillons circulent. Nous conseillons des visites rapprochées : le foyer est supprimé d’un côté, les cocons aspirés de l’autre, et les passages de tuyaux signalés au propriétaire.' },
      { t: 'La valise de couvertures', x: 'Situation type d’un logement sans cave : couvertures et tapis de laine dorment dans une valise sous le lit. La fermeture à glissière n’est pas étanche. Nous vidons la valise, orientons chaque textile vers le lavage ou le froid, et nous traitons le dessous du lit, où des larves peuvent s’être éparpillées.' },
      { t: 'La cuisine neuve qui grouille', x: 'Livrée il y a peu, sans défaut, et pourtant envahie. Dans ce scénario, un paquet de fruits secs a tout déclenché et les larves ont gagné le vide sous les meubles bas. Plinthes déposées, aspiration, chaleur dans les angles : le meuble reste, l’insecte part.' },
      { t: 'Le bouquet séché du salon', x: 'La cuisine a été contrôlée deux fois sans résultat. L’explication peut tenir dans un vase : épis de blé, fleurs séchées ou composition décorative nourrissent aussi la mite alimentaire. Nous élargissons toujours la recherche aux pièces où personne ne pense trouver de la nourriture.' },
      { t: 'Le local de stockage près du canal', x: 'Un détaillant découvre des trous dans un lot de lainages. Nous établissons un périmètre, plaçons les cartons douteux à part, contrôlons les étagères et proposons un traitement hors présence du public. Le devis dépend du volume et de l’accès, il est établi après échange de photos ou visite.' },
    ],
  },
  quiPaie: {
    titre: 'Foyer privé ou foyer collectif : qui règle le traitement des mites à Aubervilliers ?',
    paras: [
      'Le partage suit le résultat de l’enquête. **Foyer dans vos affaires** : la facture est pour l’occupant, locataire comme propriétaire. C’est le cas d’un paquet acheté, d’un tapis personnel, d’un sac de croquettes. L’organisme bailleur n’a pas d’obligation sur le contenu de vos placards.',
      '**Foyer antérieur à votre arrivée** : le propriétaire doit répondre. Il est tenu par la **loi du 6 juillet 1989** (article 6) de livrer un logement qui ne soit pas infesté, et service-public.fr rappelle que la présence d’animaux nuisibles est incompatible avec un logement décent. Un état des lieux précis vous protège : ouvrez chaque placard ce jour-là.',
      '**Foyer dans l’immeuble** : local commun, gaine, comble. Le **syndic** ou le bailleur commande la désinsectisation des parties communes, dont le coût peut être récupéré dans les charges. Vous pouvez appuyer votre courrier sur notre attestation et sur notre guide [nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment savoir si les mites viennent de chez mon voisin à Aubervilliers ?', a: 'Enfermez vos aliments secs dans des boîtes hermétiques et surveillez. Des larves ou des cocons dans vos meubles prouvent un foyer chez vous. Des adultes seulement, repérés près de la porte ou de la grille d’aération, orientent vers l’extérieur. Nos pièges, posés à deux endroits, aident à départager.' },
    { q: 'Mon voisin refuse de traiter ses mites : que puis-je faire ?', a: 'Restez factuel : proposez-lui une photo de l’insecte et un tri le même week-end. Sans réponse, écrivez au syndic ou au bailleur, seul à pouvoir organiser une action dans l’immeuble. De votre côté, le traitement de vos fentes et des boîtes closes limitent l’installation.' },
    { q: 'J’ai une parcelle aux jardins ouvriers du fort : quelles récoltes surveiller ?', a: 'Tout ce qui est sec : graines, épis, haricots secs, bouquets. La mite alimentaire s’intéresse aux graines et aux fleurs séchées, pas aux légumes frais. Gardez les semences dans une boîte étanche et examinez-les avant de les stocker dans la cuisine.' },
    { q: 'Je vis dans un studio près du campus Condorcet : faut-il traiter toute la surface ?', a: 'Pas forcément. L’inspection porte sur l’ensemble, parce que le coin cuisine et le lit sont proches, mais le traitement vise les endroits atteints. Pour une seule pièce, le tarif de départ de 120 € TTC s’applique dans le cas courant, que nous confirmons sur photo.' },
    { q: 'À la Maladrerie, le gardien peut-il faire venir quelqu’un pour des mites ?', a: 'Signalez-lui la situation, surtout si un local commun est concerné. Pour l’intérieur de votre appartement, c’est en principe à vous de choisir et de régler l’intervention. Le bailleur vous indiquera s’il dispose d’un contrat de désinsectisation et ce qu’il couvre.' },
    { q: 'Je conserve des tissus et des lainages dans un box à Aubervilliers : que risquent-ils ?', a: 'Un box est sombre et peu visité, deux avantages pour la mite des vêtements. N’y placez que des pièces lavées, dans des contenants étanches, et ouvrez-les plusieurs fois par an. À la moindre trace de soie, sortez le carton concerné avant de contrôler les autres.' },
    { q: 'Je tiens une épicerie aux Quatre-Chemins : comment isoler un sac infesté ?', a: 'Placez-le dans un second emballage bien fermé, éloignez-le de la surface de vente et notez le lot. Examinez ensuite les sacs qui le touchaient. Nous traitons les rayonnages vidés et vous remettons une attestation, utile en cas de contrôle au titre du règlement (CE) n° 852/2004.' },
    { q: 'Combien faut-il prévoir pour se débarrasser des mites à Aubervilliers ?', a: '**120 € TTC** au départ, pour une cuisine ou une penderie. Un appartement complet, plusieurs logements ou un local professionnel reçoivent un devis gratuit. Il n’y a pas de supplément pour un rendez-vous en soirée ou le dimanche ([tarifs mites](/tarifs/mites)).' },
    { q: 'La hotte ou la ventilation peut-elle laisser passer des papillons ?', a: 'Un conduit commun peut servir de passage, comme une porte ou une fenêtre. Ne bouchez jamais une bouche de ventilation : l’air doit circuler. Montrez-la-nous, nous verrons si des adultes arrivent par là et ce que le gestionnaire doit vérifier de son côté.' },
    { q: 'Un paquet encore scellé peut-il contenir des mites ?', a: 'Oui, la contamination peut précéder l’achat, et les larves percent certains emballages fins. Si vous constatez des fils dans un produit neuf, gardez l’emballage et prévenez le magasin. Contrôlez ce qui se trouvait à côté dans votre placard.' },
    { q: 'Les mites mangent-elles les rideaux et les draps en coton ?', a: 'Leurs larves cherchent la laine, la soie, la plume, le feutre, le cuir ou la fourrure. Des draps de coton propres ne les intéressent guère. Pour des trous dans un tel tissu, regardez plutôt l’usure, une accroche ou un autre insecte, et envoyez-nous une photo.' },
    { q: 'Où pondent-elles dans une penderie bien remplie ?', a: 'Dans ce qui ne bouge pas : col d’un manteau serré contre le mur, revers de pantalon, écharpe tombée derrière les chaussures. Une femelle laisse quarante à cinquante œufs. Desserrez les cintres et videz le bas du meuble avant notre arrivée, nous gagnerons en précision.' },
    { q: 'Faut-il jeter une couette en plumes où l’on a vu une mite ?', a: 'Pas d’emblée. Cherchez des fourreaux de soie sur les coutures et lisez l’étiquette. Un lavage à chaud, un sèche-linge ou un nettoyage à sec peuvent convenir. La literie ne reçoit jamais d’insecticide de notre part. Si l’enveloppe est percée, le remplacement devient raisonnable.' },
    { q: 'Quelle différence avec l’anthrène, qui troue aussi la laine ?', a: 'La larve d’anthrène est velue et abandonne ses mues, sans tisser. Celle de la mite est lisse, claire, et laisse de la soie. Les deux aiment les mêmes lainages. Notre article sur [l’anthrène](/blog/anthrenes-origine-traitement) vous aidera à comparer, avant confirmation par photo.' },
    { q: 'Un spray vendu en grande surface peut-il éviter de vous appeler ?', a: 'Non. Il ne traverse ni un paquet, ni un cocon, ni l’épaisseur d’un tapis. Dans un immeuble, les adultes dispersés par le produit peuvent se poser plus loin. Rassemblez plutôt les preuves, triez, aspirez, et confiez la suite à un professionnel certifié.' },
    { q: 'Le froid du balcon en hiver suffit-il à traiter un tapis ?', a: 'Non, la température francilienne est trop douce et trop variable. Le repère pour les textiles est de deux semaines au moins entre −18 et −20 °C, en emballage étanche. Le technicien vous indique la solution adaptée à la taille du tapis : vapeur sèche, froid ou nettoyage.' },
    { q: 'Est-ce que je peux attraper quelque chose à cause des mites ?', a: 'Elles ne piquent pas et ne sont pas connues comme vectrices de maladies. Certaines personnes peuvent être allergiques à la mite des vêtements. Un avis médical s’impose en cas de réaction. Quant aux aliments où l’on voit des larves, ils vont à la poubelle.' },
    { q: 'Allez-vous à La Courneuve, à Pantin ou dans le 19e arrondissement ?', a: 'Oui, les mêmes techniciens couvrent ces secteurs voisins : [mites à La Courneuve](/mites/la-courneuve), [mites à Pantin](/mites/pantin), [mites à Saint-Denis](/mites/saint-denis), [mites à Paris 18e](/mites/paris-18) et [mites à Paris 19e](/mites/paris-19).' },
    { q: 'Faut-il prévenir les voisins avant votre passage ?', a: 'Rien ne vous y oblige pour un traitement limité à votre logement. C’est toutefois utile si vous partagez une cloison de cuisine ou un local. Vous préférez la discrétion ? Un véhicule sans marquage est possible sur demande, et nous ne sonnons qu’à votre porte.' },
    { q: 'Comment prendre rendez-vous pour des mites à Aubervilliers ?', a: 'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp, n’importe quel jour. Donnez-nous votre quartier, l’étage, l’accès à l’immeuble et une photo de l’insecte. Le devis est gratuit et vous savez avant notre venue ce que comprend le passage.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Mites en immeuble à Aubervilliers (93300) : sept réponses courtes',
      points: [
        '**D’où viennent-elles ?** D’un aliment sec, d’un textile oublié, parfois d’un logement voisin.',
        '**Laquelle voyage ?** Celle de la cuisine. Celle des vêtements reste près de sa laine.',
        '**Quelle preuve ?** Larve, cocon ou soie dans vos meubles : le foyer est chez vous.',
        '**Quel prix ?** Dès 120 € TTC pour une pièce, sur devis au-delà ([tarifs](/tarifs/mites)).',
        '**Quel traitement ?** Tri, aspiration, vapeur, froid, application ciblée dans les fentes.',
        '**Quand ?** 7j/7, soirs et week-ends sans majoration, urgence comprise.',
        '**Et après ?** Pièges de contrôle, attestation si nécessaire et garantie 1 an.',
      ],
    },
    barometre: 'Nous citons nos sources pour chaque donnée chiffrée, afin que vous puissiez les vérifier. Pour creuser, le blog propose [mites alimentaires ou mites des vêtements : les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et un dossier sur [les mites de la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Un doute entre une mite, un charançon et une larve de tapis ? L’outil [identifier un nuisible](/identifier-nuisible) vous guide par l’image et par la pièce où vous avez trouvé l’insecte.',
    methodes: {
      titre: 'Quel traitement anti-mites dans un immeuble dense ? Nos cinq moyens, sans gêner les voisins',
      intro: 'Dans un appartement mitoyen, le bon procédé agit chez vous sans déplacer le problème derrière la cloison. Nous le retenons après inspection, jamais avant.',
      items: [
        { t: 'L’aspirateur à embout fin', x: 'Il extrait larves et cocons des rainures sans rien projeter. Le sac est fermé puis sorti de l’immeuble, il ne reste pas dans le local commun.' },
        { t: 'La vapeur sèche', x: 'Aucun produit déposé, un usage possible sur les tapis et les meubles qui tolèrent la chaleur. Elle convient bien à un studio où l’on dort à côté de la cuisine.' },
        { t: 'Le froid en sac étanche', x: 'Les textiles fragiles sont emballés sur place. Les larves ne se dispersent pas pendant le transport et la fibre n’est ni mouillée ni chauffée.' },
        { t: 'L’insecticide dans les joints', x: 'Une quantité limitée, dans un interstice précis, après retrait des denrées et des habits. Nos techniciens certifiés respectent les délais de retour indiqués pour le produit.' },
        { t: 'Le piège, pour savoir', x: 'Il ne protège pas un appartement. Il montre si des mâles sont présents et de quel côté ils se concentrent, une information précieuse en collectif.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à l’aise en collectif : ce que vous y gagnez à Aubervilliers',
      items: [
        { t: 'Une réponse à « d’où ça vient »', x: 'Nous distinguons le foyer du simple passage, preuves en photo, et nous vous montrons ce que nous avons trouvé.' },
        { t: 'Un traitement proportionné', x: 'Si un seul meuble est atteint, nous ne traitons pas tout le logement pour le principe.' },
        { t: 'Un prix donné d’avance', x: 'Dès 120 € TTC, sur la base de vos images. Aucune majoration après 18 heures ni le week-end.' },
        { t: 'Un écrit pour le gestionnaire', x: 'L’attestation nomme l’insecte et les zones concernées, ce qui facilite la discussion avec un syndic.' },
        { t: 'Le respect du voisinage', x: 'Sacs fermés, passage discret, véhicule banalisé si vous le souhaitez.' },
        { t: 'Un an pour vérifier', x: 'La garantie couvre la période où un foyer caché, chez vous, pourrait se réveiller.' },
      ],
    },
    attente: {
      titre: 'Avant l’inspection à Aubervilliers : préserver les preuves, limiter les dégâts',
      faire: [
        'Laisser les **cocons** en place jusqu’à la photo.',
        'Regrouper les denrées sèches **saines** dans des boîtes à joint.',
        'Sortir les paquets atteints de l’**immeuble**, sac bien noué.',
        'Regarder derrière les **meubles bas** et sous le lit avec une lampe.',
        'Demander à un **voisin** s’il a vu les mêmes papillons.',
      ],
      eviter: [
        'Jeter un sac infesté ouvert dans le **vide-ordures**.',
        'Boucher une **grille d’aération** avec du tissu ou du scotch.',
        'Battre un tapis au-dessus de la **cour** ou du balcon du dessous.',
        'Pulvériser un produit dans une **gaine** commune.',
        'Accuser l’étage du dessus **avant l’inspection**.',
      ],
      note: 'Vos trous concernent uniquement la chambre ? Notre article sur [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) détaille leur origine et la façon de protéger une penderie.',
    },
    tarifsIntro: 'À Aubervilliers, nous chiffrons la surface à traiter et non la taille de l’immeuble. Une cuisine, une penderie, deux logements mitoyens traités à la suite : chaque situation a son prix, connu avant que vous nous ouvriez.',
    garantie: {
      titre: 'Garantie d’un an à Aubervilliers : et si la mite revenait d’à côté ?',
      paras: [
        'C’est l’inquiétude logique en ville dense. Après le passage, nos pièges servent de témoins : une prise isolée près de la porte n’a pas la même signification que des captures répétées au fond du placard. Envoyez-nous une photo du piège et sa position, nous interprétons ensemble.',
        'Si votre logement est de nouveau en cause, la garantie d’**un an** s’applique et nous intervenons encore si besoin. Si l’origine est extérieure, nous vous le disons franchement et nous vous aidons à saisir le bon responsable, documents en main, plutôt que de traiter chez vous une cause située ailleurs.',
      ],
    },
    pros: {
      titre: 'Commerces, ateliers, entrepôts d’Aubervilliers : cloisonner pour arrêter les mites',
      intro: 'Un stock ouvert se comporte comme un immeuble : ce qui touche un lot touche bientôt le suivant. Notre méthode consiste à séparer, traiter, puis surveiller. Voir aussi la page [professionnels](/professionnels).',
      items: [
        { t: 'Textile, maroquinerie, ameublement', x: 'Laine, cuir, feutre et plume sont contrôlés par lot. Les rayonnages reçoivent un traitement ciblé, la marchandise aucun produit.' },
        { t: 'Épiceries et métiers de bouche', x: 'Sacs de farine, légumes secs, épices : nous inspectons, isolons et documentons, pour répondre à l’obligation de maîtrise des nuisibles.' },
        { t: 'Entrepôts et logistique', x: 'Une palette de graines ou de croquettes peut contaminer une travée. Nous posons des pièges par zone afin de situer le lot de départ.' },
        { t: 'Résidences et logements étudiants', x: 'Entre deux occupants, une chambre vide se contrôle vite. Nous traitons placards et literies de laine sans retarder l’entrée suivante.' },
      ],
    },
    prevention: {
      titre: 'Vivre en immeuble à Aubervilliers sans partager les mites : cinq réflexes',
      items: [
        { t: 'Cloisonner la nourriture', x: 'Une boîte par produit plutôt qu’un grand bac commun. Un seul lot touché, un seul lot perdu.' },
        { t: 'Éloigner la laine du garde-manger', x: 'Dans un petit logement, gardez les réserves de cuisine hors de la penderie, même si la place manque.' },
        { t: 'Regarder ce qui arrive', x: 'Meuble récupéré, carton de vêtements, sac de graines : ouvrez-les avant de les adosser au mur.' },
        { t: 'Aspirer les frontières', x: 'Plinthes, seuil de porte, arrière des meubles bas : un passage lent, à chaque grand ménage, retire miettes et fibres.' },
        { t: 'Parler tôt', x: 'Un message au voisin ou au gardien dès les premiers papillons vaut mieux qu’une découverte à trois étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Aubervilliers (93300) : appelez avant que l’étage entier soit touché',
      paras: [
        'Papillons dans plusieurs appartements, stock de tissus attaqué, chambre d’enfant où des larves tombent du plafond : l’**urgence** se juge à la vitesse à laquelle le problème s’étend. Nous répondons tous les jours, soirée et week-end compris, sans tarif spécial.',
        'Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur** vous aide à séparer le sain du contaminé, annonce le coût du traitement et convient d’un rendez-vous à Aubervilliers, chez vous ou avec votre gestionnaire.',
      ],
    },
    mairieNote: 'Pour des mites dans un appartement, la **mairie d’Aubervilliers** n’est pas compétente : voyez l’**occupant**, le **propriétaire** ou le **syndic**, selon l’origine. Son service d’hygiène peut en revanche être alerté si un logement indigne ou un local abandonné entretient des insectes dans l’immeuble.',
  },
}

export default fiche
