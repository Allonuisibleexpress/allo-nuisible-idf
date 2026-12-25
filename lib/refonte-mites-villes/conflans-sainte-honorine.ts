// Mites à Conflans-Sainte-Honorine (25/12/2026). Angle : la voie d’eau. Dans la capitale de la batellerie, écraser des papillons revient à écoper ; il faut trouver par où ça entre, vider, colmater, puis contrôler la cale.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/conflans-sainte-honorine.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78172', 'Conflans-Sainte-Honorine')
const INSEE = { label: 'Insee, comparateur de territoires, Conflans-Sainte-Honorine (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78172' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un marinier qui trouve de l’eau dans sa cale ne passe pas la nuit à écoper : il cherche la voie d’eau. À Conflans-Sainte-Honorine, nous faisons pareil avec les mites. Les papillons que vous chassez reviennent parce qu’un paquet, un tapis ou un nid les alimente quelque part. Nous trouvons cette fuite, dans une maison, un appartement ou une péniche, et nous la fermons.',
  societe: {
    titre: 'Société de désinsectisation à Conflans-Sainte-Honorine (78700) : arrêter d’écoper, trouver la fuite',
    paras: [
      'Tuer un papillon soulage, comme un seau d’eau jeté par-dessus bord. Une heure plus tard, le niveau est le même. L’université du Kentucky l’écrit à propos des insectes du garde-manger : supprimer les adultes ne règle rien, il faut repérer puis détruire la denrée infestée. C’est la première chose que notre **société de désinsectisation** vérifie chez vous, avant de sortir le moindre appareil.',
      'Deux avaries différentes portent le même nom. Dans la cuisine, la **mite alimentaire** se nourrit de farine, de noix, de chocolat ou de croquettes. Dans l’armoire, la **mite des vêtements** passe par la laine, la soie, la plume, le feutre et le cuir. Une ville de **36 958 habitants** où les **maisons** forment **52,1 %** des logements (Insee) offre aux deux des recoins très variés : cellier, sous-sol, combles, et même la cale d’un bateau.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice et viennent tous les jours, week-end compris. Si la bestiole ne ressemble à aucune des deux, d’autres pages de la ville peuvent vous éclairer : [puces à Conflans](/puces/conflans-sainte-honorine) pour ce qui saute sur le tapis, [fourmis à Conflans](/fourmis/conflans-sainte-honorine) pour ce qui défile vers le sucrier.',
    ],
  },
  chiffres: [
    { valeur: '52,1 %', texte: 'de maisons parmi les logements conflanais : un garage ou un grenier peut cacher la fuite que l’on cherche en cuisine.', source: INSEE },
    { valeur: '36 958', texte: 'habitants sur 9,88 km², au confluent de la Seine et de l’Oise, soit 3 742 par km².', source: GEO },
    { valeur: '50 jours', texte: 'c’est la durée typique d’un cycle de mite alimentaire, dans une fourchette très large, de 30 à 300 jours.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'la taille que peut atteindre la larve de la mite des vêtements, blanc crème, la seule à percer la laine.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Conflans-Sainte-Honorine : par où ça entre, du quai au plateau',
    intro: 'Le relief de la ville est simple : deux rivières en bas, un plateau calcaire une trentaine de mètres plus haut, et entre les deux un bourg accroché à la pente. À chaque niveau, un type de logement, et une fuite que l’on ne cherche pas au même endroit.',
    zones: [
      {
        nom: 'Les quais et les bateaux-logements',
        texte: 'À bord, chaque volume sert deux fois. Une banquette cache un coffre, un plancher s’ouvre sur la cale, un placard épouse la coque. Les provisions et les couvertures peuvent donc se retrouver à un bras de distance, ce qui convient aux deux espèces. Nous intervenons aussi sur les **péniches habitées** : la recherche commence par les coffres que l’on n’ouvre plus, puis suit les habillages de bois jusqu’aux angles hauts. Le chauffage d’un carré suffit à faire éclore des papillons en plein hiver, puisqu’il leur faut environ **20 °C**.',
        photo: photoVille('conflans-sainte-honorine', 'passerelle-1.jpg', 'Bateaux amarrés le long des quais de Conflans-Sainte-Honorine en automne, bourg sur la hauteur', 'Les **quais de Conflans** : dans un bateau-logement, un coffre sous une banquette peut abriter le foyer de mites que l’on cherche en cuisine.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_vue_depuis_la_passerelle_Saint-Nicolas_1.jpg'),
      },
      {
        nom: 'Le bourg sous la tour Montjoie',
        texte: 'Le centre ancien s’étage au pied du donjon roman et du **Prieuré**. Maisons de pente, caves anciennes, greniers : l’habitation se vit à la verticale, et la source se trouve parfois deux niveaux au-dessus du dégât. Un nid abandonné sous les tuiles fournit des plumes aux larves de la mite des vêtements, qui trouvent ensuite les lainages de la chambre. Quand un pull est percé dans une maison du bourg, nous demandons l’accès au grenier en même temps qu’à l’armoire.',
        photo: photoVille('conflans-sainte-honorine', 'tour-montjoie-1.jpg', 'La tour Montjoie au-dessus des toits de tuiles du vieux Conflans', 'Les toits du **vieux Conflans** au pied de la tour Montjoie : sous les tuiles, un nid déserté peut nourrir des larves de mites.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_tour_Montjoie_1.jpg'),
      },
      {
        nom: 'Les pentes du coteau',
        texte: 'Une maison bâtie dans la pente possède un niveau à demi enterré, de plain-pied d’un côté, aveugle de l’autre. Si vous y avez descendu un tapis, une malle ou un fauteuil hérité, c’est un point à ouvrir en premier : l’université du Kentucky range le vieux tapis remisé au sous-sol parmi les sources classiques de la mite des vêtements. La larve fuit la lumière, et personne ne l’y dérange. Nous déroulons, nous retournons, puis nous aspirons les bords.',
        photo: photoVille('conflans-sainte-honorine', 'vue-1.jpg', 'La Seine vue depuis le coteau de Conflans-Sainte-Honorine, toits de tuiles au premier plan', 'Vue du **coteau conflanais** : une maison à flanc de pente a des niveaux bas peu visités, où un tapis roulé attire les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Conflans_Sainte_Honorine_1.jpg'),
      },
      {
        nom: 'Fin-d’Oise et ses deux gares',
        texte: 'Ligne J en haut, **RER A** en bas : autour de la gare de **Fin-d’Oise**, on peut vivre à Conflans et travailler à Paris ou à Cergy. Une location reprise entre deux occupants pose une question précise, car une larve bien nourrie quitte le paquet pour se transformer ailleurs. Le placard a l’air propre, les cocons sont dans les trous de taquets. Avant d’y verser vos courses, regardez l’arête du plafond et le dos des tablettes ; en cas de doute, une photo nous suffit pour vous orienter.',
        photo: photoVille('conflans-sainte-honorine', 'fin-d-oise.jpg', 'Le bâtiment de la gare de Conflans-Fin-d’Oise', 'La **gare de Fin-d’Oise** : autour d’elle, des logements changent de mains et des cocons de mites restent parfois derrière les étagères.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Conflans_Gare_Fin_d%27Oise1.jpg'),
      },
      {
        nom: 'Le plateau, Chennevières et le parc du Prieuré',
        texte: 'Au-dessus du parc du **Prieuré**, le plateau réunit pavillons, résidences et commerces, jusqu’à l’ancien hameau de **Chennevières**. Dans un pavillon, la réserve déborde vite de la cuisine : croquettes au garage, graines pour les mésanges dans l’abri, maïs décoratif dans l’entrée. Ce sont trois aliments reconnus de la mite alimentaire, et trois endroits où l’on ne pense pas à regarder. La fuite est là, mais le traitement commence dans la cuisine si personne ne pose la question du garage.',
        photo: photoVille('conflans-sainte-honorine', 'orangerie.jpg', 'L’orangerie aux grandes baies vitrées du parc du Prieuré à Conflans-Sainte-Honorine', 'L’**orangerie du Prieuré** : plus haut, sur le plateau, les pavillons ont des garages où un sac de graines ouvert entretient des mites.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_parc_municipal_du_Prieur%C3%A9%2C_orangerie.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Conflans-Sainte-Honorine : quatre images pour repérer l’avarie',
    intro: 'Avant de colmater, il faut savoir de quel côté le bateau prend l’eau. Ces quatre photos départagent la cuisine et la penderie en moins d’une minute.',
    items: [
      {
        nom: 'Le papillon à deux couleurs',
        texte: 'Posé sur le carrelage, il replie des ailes **gris clair** près de la tête et **cuivrées** vers l’arrière. C’est la pyrale des fruits secs. Il ne goûte à rien dans vos bocaux, mais chaque femelle peut laisser entre **100 et 300 œufs** sur une denrée. Si vous en croisez un tous les soirs, la fuite est ouverte.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : la moitié claire et la moitié cuivrée de l’aile se voient à l’œil nu.' },
      },
      {
        nom: 'L’épave au fond du placard',
        texte: 'Un papillon mort garde la frontière entre ses deux teintes. Il indique que des larves ont mangé à proximité. Ouvrez ce qui l’entoure : un voile de **soie** sur la farine, des grains agglutinés, une chenille **blanchâtre ou rosée** qui ne dépasse guère 14 mm. Sans ces signes, élargissez aux réserves du garage ou de la cale.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : l’insecte est mort, mais le paquet qui l’a nourri est peut-être encore ouvert.' },
      },
      {
        nom: 'Le petit doré qui file à l’ombre',
        texte: 'Moins d’un centimètre, aucune tache, une robe **dorée** : la mite des vêtements ne tourne pas autour des lampes. Elle court dans un pli ou s’enfonce derrière un carton. L’adulte ne se nourrit pas et pond **40 à 50 œufs**. En voir une au grand jour signifie que vous venez de déranger sa cachette.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : unie, dorée, elle quitte la lumière dès que l’on ouvre la penderie.' },
      },
      {
        nom: 'La coque percée',
        texte: 'Trous sans forme nette, surface râpée, petits **étuis de soie**, grains de la même teinte que l’étoffe : les larves sont passées. Elles visent le col, les revers, les coutures, là où la sueur a laissé une trace. Des peaux velues abandonnées et aucune soie désignent plutôt l’**anthrène**, qui partage leurs goûts.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé par des mites** : les fibres manquent par endroits et de petites crottes restent dans la maille.' },
      },
    ],
  },
  local: {
    titre: 'Écoper, colmater, assécher : comment une infestation de mites se comporte dans une maison conflanaise',
    paras: [
      '**Écoper**, c’est ce que chacun fait d’abord. Une main sur le papillon, un coup de torchon, un piège acheté en vitesse. Le nombre de papillons baisse un soir ou deux, puis remonte. Le calcul est contre vous : une seule femelle de mite alimentaire laisse **100 œufs au moins**, et l’éclosion prend de **2 à 14 jours**.',
      '**Chercher la fuite** demande de sortir de la pièce où l’on voit l’insecte. La moitié des ménages de Conflans vivent dans le même logement depuis **dix ans ou plus** (Insee, 2023). Dix ans, c’est le temps qu’il faut pour oublier une couronne d’épis séchés au-dessus d’un buffet, un chapeau de feutre dans une boîte, un paquet de semoule passé derrière un tiroir. Ce que l’on ne voit plus est précisément ce que les larves apprécient.',
      '**Colmater** ne veut pas dire tout boucher. On retire l’aliment ou le textile en cause, on aspire les fentes où des cocons se sont formés, on ferme ce qui reste. Un bocal à joint, une housse close, un bac rigide pour le grain : la larve qui sort d’un paquet oublié trouve porte close partout ailleurs, et l’incident reste limité à une étagère.',
      '**Assécher** prend plus de temps. Des cocons déjà tissés donneront encore quelques papillons après le traitement, sans que la source soit active. Dans une chambre, la patience est de mise également : le cycle de la mite des vêtements s’étale d’**un mois à deux ans** selon les conditions. C’est la raison d’être du contrôle qui suit notre passage, et de la garantie qui l’accompagne.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Conflans-Sainte-Honorine (78700) : la réparation en quatre manœuvres',
    etapes: [
      { t: 'Signaler l’avarie', x: 'Une photo sur WhatsApp ou un appel : papillon, larve, dégât, et l’endroit où vous l’avez vu. Nous nommons l’insecte et donnons le prix, **dès 120 € TTC** pour une cuisine ou une penderie ; un logement entier, un bateau ou un local commercial passe par un devis gratuit ([les tarifs mites en détail](/tarifs/mites)).' },
      { t: 'Sonder la coque', x: 'Le technicien part du signe visible et s’en éloigne par cercles : placard, pièce, étage, annexes. Il ouvre les denrées, retourne les tapis, éclaire l’angle du plafond et l’arrière des meubles. Sur une péniche, coffres et trappes de cale font partie du parcours.' },
      { t: 'Fermer la voie d’eau', x: 'La source sort du logement. Viennent ensuite l’**aspiration** des rainures, la **vapeur sèche** sur ce qui supporte la chaleur, le **froid** pour les étoffes fragiles, et un **insecticide** réservé aux fentes lorsque des larves s’y sont dispersées. Vos denrées, vos habits et vos lits restent en dehors de toute application.' },
      { t: 'Contrôler le niveau', x: 'Un **piège à phéromones** compte les mâles encore présents, ce qui permet de vérifier que le niveau baisse. Une attestation vous est remise si votre bailleur la réclame, et la garantie court **un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Conflans-Sainte-Honorine (78700) : cinq fuites imaginées, cinq réparations',
    cas: [
      { t: 'La péniche où tout est propre', x: 'Situation type : un carré rangé, une cuisine nette, des papillons chaque soir. La source serait un sac de riz de secours, glissé dans un coffre de banquette et oublié depuis des mois. Le coffre serait vidé, aspiré dans ses angles, passé à la vapeur, et le riz remplacé par une réserve en boîte à joint.' },
      { t: 'Le grenier au-dessus de la chambre', x: 'Imaginons une maison du bourg avec un nid déserté contre une poutre. À l’étage inférieur, deux gilets sont percés. Un traitement limité à l’armoire laisserait la réserve de plumes intacte. Le nid vide serait retiré, les combles aspirés, puis la penderie traitée, dans cet ordre.' },
      { t: 'Les mangeoires du jardin', x: 'Supposons un pavillon du plateau où l’on nourrit les oiseaux. Le seau de graines, sans couvercle, est rangé près de la porte de la cuisine. Les larves montent au plafond du cellier. Le seau deviendrait un bac étanche, le cellier recevrait le traitement, et la cuisine un simple contrôle.' },
      { t: 'La cuisine équipée d’un nouveau locataire', x: 'Cas de figure : des tablettes essuyées à la remise des clés et, trois semaines plus tard, des papillons. Les cocons étaient logés dans les perçages des montants. Une cuisine encore peu remplie se traite vite ; le locataire garderait des clichés datés pour en parler à son propriétaire.' },
      { t: 'Le tapis de la maison familiale', x: 'Dans ce scénario, un grand tapis de laine a passé plusieurs années roulé au niveau bas d’une maison du coteau. Déroulé au salon, il perd ses poils par plaques. Il repartirait vers une pièce isolée, aspiré sur ses deux faces, puis confié au froid ou à la vapeur selon ses teintures. Le salon serait inspecté aussi.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Conflans-Sainte-Honorine : qui paie quand le logement est loué, en copropriété ou à soi ?',
    paras: [
      'À Conflans, **61,1 %** des ménages possèdent leur logement (Insee, 2023). Pour eux, pas de débat : le traitement leur revient, et c’est à eux de choisir l’entreprise. Le locataire est dans la même position lorsque les mites viennent de ses provisions ou de ses textiles.',
      'La charge passe du côté du **bailleur** quand l’infestation précède l’entrée dans les lieux. L’article 6 de la loi du 6 juillet 1989 lui impose de livrer un logement sans espèces nuisibles ni parasites, et la définition du logement décent sur service-public.fr va dans le même sens. Encore faut-il pouvoir le montrer : cocons, fils et insectes se photographient le jour de l’état des lieux, et l’on écrit sans traîner.',
      'Dans une résidence, un comble commun ou un local partagé dépend du **syndic**. La facture de désinsectisation des parties communes fait partie des charges récupérables auprès des locataires. Notre attestation situe la source, ce qui aide à savoir à qui l’adresser ([location, copropriété : le partage des frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Traitez-vous les mites sur une péniche ou un bateau-logement à Conflans ?', a: 'Oui, les bateaux habités font partie de nos interventions. Indiquez-nous l’emplacement à quai, les conditions d’accès et la liste des coffres fermés. Le prix est fixé sur devis, car le nombre de volumes à ouvrir varie d’un bateau à l’autre.' },
    { q: 'À bord, faut-il vider tous les coffres avant votre venue ?', a: 'Non, gardez-les en l’état : la position d’un paquet ou d’un plaid nous renseigne. Dégagez seulement l’accès aux trappes. Nous vidons avec vous ceux qui le méritent, et ce qui est sain y retourne après nettoyage.' },
    { q: 'Quel est le prix d’un traitement anti-mites à Conflans-Sainte-Honorine ?', a: 'Comptez **120 € TTC** au départ, pour une seule pièce, cuisine ou penderie. Au-delà, l’étendue du foyer décide et le devis ne coûte rien. La page [tarifs contre les mites](/tarifs/mites) explique ce qui le fait varier.' },
    { q: 'Je vois un papillon par semaine dans ma cuisine : est-ce une vraie infestation ?', a: 'C’est peut-être un début, ou une fin. Ouvrez vos farines, vos fruits secs et la réserve de l’animal. Si l’une de ces denrées contient des fils, le foyer est actif. Si tout est sain, notez les apparitions suivantes et envoyez-nous une photo.' },
    { q: 'Ma maison est au pied de la tour Montjoie : faut-il inspecter le toit pour des pulls troués ?', a: 'Cela vaut la peine quand des oiseaux ont niché sous les tuiles. Un nid déserté nourrit les larves de mites grâce à ses plumes. S’il est encore occupé, on n’y touche pas, et le traitement débute par la penderie.' },
    { q: 'Un tapis entreposé au niveau bas d’une maison du coteau est-il récupérable ?', a: 'Cela dépend de l’épaisseur de laine qui reste. Une bordure rasée se sauve, une trame apparente sur la moitié de la surface bien plus difficilement. Montrez-nous l’endroit et l’envers en photo avant de le jeter ou de le remonter.' },
    { q: 'J’emménage près de Fin-d’Oise et le placard sent le renfermé : comment savoir s’il y a des mites ?', a: 'L’odeur ne prouve rien. Passez une lampe dans les trous des montants, sous chaque tablette et le long du plafond. Un petit fourreau pâle collé dans un coin est un cocon. Trouvé avant vos courses, il se règle vite.' },
    { q: 'Où ranger les graines pour les oiseaux du jardin ?', a: 'Dans un bidon rigide à couvercle étanche, loin de la cuisine. Elles plaisent énormément à la mite alimentaire. Un petit sachet douteux peut passer **quatre jours à −18 °C** au congélateur, comme le conseille l’université du Kentucky.' },
    { q: 'Pourquoi des papillons en décembre alors qu’il gèle sur les quais ?', a: 'Parce que votre cuisine, elle, n’est pas au gel. La mite alimentaire a besoin d’environ 20 °C pour donner des papillons, et un logement chauffé les lui offre en toute saison. L’hiver dehors ne change rien au paquet dedans.' },
    { q: 'Les papillons de l’éclairage extérieur sont-ils des mites ?', a: 'Pas forcément, bien d’autres papillons viennent à la lumière. La mite des vêtements, à l’inverse, s’en éloigne. Regardez les ailes : deux teintes nettes pour l’espèce de cuisine, un doré uni pour l’autre. Tout autre dessin mérite une photo.' },
    { q: 'Le lait en poudre et le chocolat peuvent-ils être touchés ?', a: 'Oui, au même titre que les amandes, le muesli ou la semoule. Une boîte de lait entamée se referme avec son couvercle et se contrôle à chaque usage. Au moindre fil, on jette la boîte et l’on inspecte sa voisine.' },
    { q: 'Une chenille marche sur le mur de la cuisine : d’où sort-elle ?', a: 'D’une denrée située plus bas. Son repas terminé, la larve gagne la jonction du mur et du plafond pour s’y envelopper de soie. Repérez son point de départ avant de la retirer, il mène au paquet.' },
    { q: 'Mes pulls en coton sont troués : est-ce la mite ?', a: 'C’est peu probable. Ses larves recherchent la laine, la soie, la plume et le cuir. Une fermeture, une ceinture ou l’usure expliquent mieux un trou dans le coton. Vérifiez quand même les lainages rangés à côté.' },
    { q: 'Des boutons sur les bras, est-ce une piqûre de mite ?', a: 'Non, aucune de ces deux espèces ne pique. Orientez vos recherches vers la literie avec notre page [punaises de lit à Conflans](/punaises-de-lit/conflans-sainte-honorine), et montrez les lésions à un médecin si elles durent.' },
    { q: 'Le froid du congélateur sauve-t-il une écharpe de laine ?', a: 'Oui, à condition d’y rester **au moins deux semaines** entre −18 et −20 °C, enfermée dans un sac étanche. English Heritage suit ce protocole pour ses collections. Attendez que l’écharpe ait repris la température de la pièce pour ouvrir le sac.' },
    { q: 'Un coffre en cèdre protège-t-il mes lainages ?', a: 'N’y comptez pas : l’université du Kentucky le juge rarement efficace. Le bois sent bon et la larve s’en accommode. Un vêtement propre dans une housse bien fermée est mieux gardé que dans un coffre parfumé.' },
    { q: 'Peut-on encore utiliser les vieilles boules blanches de l’armoire ?', a: 'Non. Si elles contiennent du paradichlorobenzène, elles relèvent d’un usage biocide que l’Union européenne n’autorise plus depuis 2008. Ne les remettez pas parmi vos vêtements et parlez-en au technicien avant le traitement de l’armoire.' },
    { q: 'Dois-je quitter la maison pendant le traitement ?', a: 'La vapeur et l’aspiration ne l’imposent pas. Si un insecticide est posé dans des fentes, le technicien vous précise le temps d’attente avant de rouvrir la pièce. Signalez à l’avance un nourrisson, une personne allergique ou un animal.' },
    { q: 'Venez-vous aussi autour de Conflans, sur l’autre rive ?', a: 'Oui. Trois communes voisines ont leur page : [Achères](/mites/acheres) côté Seine, [Éragny-sur-Oise](/mites/eragny-sur-oise) côté Val-d’Oise et [Herblay-sur-Seine](/mites/herblay-sur-seine) à l’est. Pour les autres, voyez notre [service de traitement des mites](/services/mites).' },
    { q: 'Comment obtenir une réponse rapide pour des mites à Conflans ?', a: 'Envoyez deux images par WhatsApp, l’insecte et la pièce, ou composez le **07 68 07 72 19**. Dites si vous êtes en maison, en résidence ou à quai. Un **exterminateur** vous indique la marche à suivre et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Conflans-Sainte-Honorine', 'batellerie, confluent, Pointil, tour Montjoie, Fin-d’Oise, plateau, gares'),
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
      titre: 'Se débarrasser des mites à Conflans-Sainte-Honorine (78700) : le journal de bord en 7 lignes',
      points: [
        '**Avarie en cuisine** : aile claire puis cuivrée, regarder farines, noix, croquettes et graines.',
        '**Avarie en penderie** : petit papillon doré, regarder laine, soie, plumes et dessous de tapis.',
        '**Écoper ne suffit pas** : le papillon écrasé sera remplacé tant que la source existe.',
        '**La fuite est parfois loin** : garage, grenier, niveau bas, coffre de péniche.',
        '**Prix** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([voir les tarifs](/tarifs/mites)).',
        '**Traitement** : aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Urgence** : 7j/7, même prix le soir et le dimanche, garantie 1 an.',
      ],
    },
    barometre: 'Durées, tailles et températures viennent de sources publiques, listées en bas de page. Deux lectures complètent celle-ci : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte photographié ne correspond à aucun des quatre portraits ? Passez par [la page d’identification des nuisibles](/identifier-nuisible), qui rassemble d’autres hôtes de la maison, puis écrivez-nous.',
    methodes: {
      titre: 'Aspirer, chauffer, refroidir : quelle élimination des mites sur un bateau, dans un pavillon ou en appartement ?',
      intro: 'Un plancher de péniche, un placard de cuisine et une étole n’acceptent pas le même outil. Nous les apportons tous et bâtissons le traitement autour du plus doux de ceux qui atteignent la source.',
      items: [
        { t: 'L’aspiration, pour vider l’eau', x: 'Buse étroite dans les perçages, les coulisses et sous les plinthes, brosse sur l’endroit et l’envers des tapis. Elle emporte œufs, larves et cocons d’un même geste. Son contenu part dans un sac fermé, dehors.' },
        { t: 'La vapeur sèche, pour les surfaces solides', x: 'Tablettes, joints, sièges résistants, tapis au bon teint : la chaleur agit au contact, sans produit. Il faut avancer lentement et ne sauter aucun angle, car l’effet cesse avec le jet.' },
        { t: 'Le froid, pour les étoffes précieuses', x: 'Un châle de soie ou un col de fourrure supporte mieux le congélateur que le fer. Sac étanche, thermomètre, deux semaines au minimum : la méthode est lente et respecte la matière.' },
        { t: 'L’insecticide, pour l’inaccessible', x: 'Quand des larves se sont glissées derrière un habillage fixe ou une plinthe, un technicien Certibiocide traite la fente, et elle seule. Les placards sont vides à ce moment-là, et l’on attend le délai prescrit pour les remplir.' },
        { t: 'Le piège, pour lire le niveau', x: 'Son odeur attire les mâles d’une espèce donnée. Ni les femelles ni les larves n’y viennent, c’est donc une jauge. Une courbe qui descend confirme que la fuite est fermée.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos mites à notre société de désinsectisation à Conflans-Sainte-Honorine',
      items: [
        { t: 'Des logements de toutes formes', x: 'Maison de bourg, pavillon, résidence ou bateau : la recherche s’adapte aux volumes, pas l’inverse.' },
        { t: 'Un diagnostic avant l’outil', x: 'Nous ne traitons pas une pièce parce qu’un papillon y vole, nous cherchons d’où il vient.' },
        { t: 'Un tarif annoncé', x: 'Une pièce dès 120 € TTC, un devis pour le reste, sans supplément pour un dimanche.' },
        { t: 'Des matières ménagées', x: 'Laine fine, soie, cuir : la méthode est choisie avec vous, étiquette en main.' },
        { t: 'Une venue discrète', x: 'Sur simple demande, notre véhicule ne porte aucune mention, au quai comme dans une impasse.' },
        { t: 'Une trace écrite', x: 'Attestation pour un bailleur ou un syndic, consignes claires, et une année de garantie.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Conflans-Sainte-Honorine : limiter l’avarie sans brouiller la piste',
      faire: [
        '**Fermer** les portes entre la pièce touchée et la réserve de laine ou de farine.',
        '**Emballer** dehors, dans un sac noué, toute denrée où vous voyez des fils.',
        '**Photographier** l’insecte, puis l’étagère entière avant de la vider.',
        '**Mettre à part** le vêtement percé, dans une housse fermée.',
        '**Dresser la liste** des endroits que vous n’avez pas ouverts depuis un an.',
      ],
      eviter: [
        '**Traiter à l’aveugle** avec un aérosol dans un coffre ou un placard clos.',
        '**Déplacer** un tapis infesté d’un niveau à l’autre de la maison.',
        '**Remplir** de nouveau les étagères avant qu’elles soient contrôlées.',
        '**Détruire** un nid où des oiseaux sont encore installés.',
        '**Pulvériser** quoi que ce soit sur un lit ou sur des habits.',
      ],
      note: 'Un lainage percé, aucun fil, quelques peaux velues : lisez notre article sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement), le suspect a changé.',
    },
    tarifsIntro: 'À Conflans-Sainte-Honorine, le montant tient à trois réponses : quelle mite, combien de volumes à ouvrir, quelles matières à préserver. Une cuisine d’appartement, un pavillon avec annexes et un bateau n’appellent pas le même travail, et nous vous le chiffrons avant de venir.',
    garantie: {
      titre: 'Le niveau remonte ? Ce que couvre la garantie contre les mites à Conflans-Sainte-Honorine',
      paras: [
        'Quelques gouttes après la réparation n’ont rien d’alarmant : un cocon tissé avant le traitement peut libérer son papillon des semaines plus tard. Le piège vous aide à juger. Une capture isolée se note, une série de captures se signale.',
        'Si de jeunes larves reparaissent, prévenez-nous. La garantie dure **un an** : nous sondons de nouveau le logement, en commençant par les volumes restés fermés la première fois, et nous refaisons un traitement si besoin. Rien d’autre à négocier.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, bateaux d’accueil : les mites chez les professionnels de Conflans-Sainte-Honorine',
      intro: 'Entre les commerces du bourg, ceux du plateau et l’activité des quais, une réserve touchée coûte du stock et du temps. Nous intervenons sur devis et adaptons l’horaire ; notre offre complète est sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et traiteurs', x: 'La réserve sèche est inspectée lot par lot. L’hygiène des denrées, encadrée par le règlement (CE) n° 852/2004, suppose que les nuisibles soient maîtrisés, et notre attestation rejoint votre classeur.' },
        { t: 'Bateaux recevant du public', x: 'Cuisine de bord, coussins, plaids, tentures : nous vérifions les coffres et les textiles entre deux accueils, avec une méthode sans produit lorsque les supports s’y prêtent.' },
        { t: 'Hôtellerie et locations meublées', x: 'Les couvertures de laine et les descentes de lit reçoivent un contrôle recto et verso. La chambre est rendue une fois le délai éventuel écoulé.' },
        { t: 'Animaleries et jardineries', x: 'Graines et croquettes en vrac figurent parmi les denrées préférées de la mite alimentaire. Nous isolons les lots suspects, aspirons les rayonnages et posons des pièges de suivi.' },
      ],
    },
    prevention: {
      titre: 'Garder une maison étanche aux mites à Conflans-Sainte-Honorine : cinq réflexes de bord',
      items: [
        { t: 'Tout ce qui se mange a un couvercle', x: 'Verre à joint ou boîte rigide pour la farine, le riz, les noix et le cacao. Un sachet replié n’est pas fermé.' },
        { t: 'Tout ce qui est en laine se range propre', x: 'Lavage, séchage complet, housse close. La trace de transpiration est un appel pour les larves.' },
        { t: 'Un tour de cale deux fois l’an', x: 'Coffres, dessous d’escalier, niveau bas, grenier : on ouvre, on éclaire, on aspire, on referme.' },
        { t: 'Le grain dort dehors', x: 'Graines et croquettes en bac étanche, dans l’abri ou le garage, jamais à côté des pâtes.' },
        { t: 'Les textiles changent de place', x: 'Un tapis tourné, une couverture dépliée, une malle aérée : ce que l’on remue est moins exposé que ce que l’on oublie.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Conflans-Sainte-Honorine (78700) : une réponse chaque jour, sur les deux rivières',
      paras: [
        'Des larves dans une boîte de lait infantile, une cuisine de restaurant à rouvrir, un costume de laine attaqué avant une cérémonie : ces situations ne peuvent pas attendre lundi. Nous prenons les **urgences** tous les jours, soirs et jours fériés compris, au tarif habituel.',
        'Un message WhatsApp ou un appel au **07 68 07 72 19** suffit pour démarrer. Notre **exterminateur de mites** vous dit ce qu’il faut isoler en premier, puis fixe avec vous la date du traitement, à terre comme à bord.',
      ],
    },
    mairieNote: 'La **mairie** de Conflans-Sainte-Honorine n’intervient pas contre des mites dans un logement privé. Adressez-vous à votre **propriétaire**, à votre **syndic**, ou directement à nous si la maison vous appartient. Un logement insalubre qui touche ses voisins relève, lui, du service d’hygiène.',
  },
}

export default fiche
