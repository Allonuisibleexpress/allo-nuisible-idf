import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Villeparisis, refonte du 23/12/2026. Angle : les raccords (véranda, garage, terrasse, extension, neuf contre ancien).
// Faits : Insee RP 2023 (77514 : types, périodes, statut, 1 hôtel de 44 chambres), geo.api.gouv.fr, article Wikipédia (Vieux Pays
// en rénovation depuis 2005, plus de 300 logements prévus, quartiers, canal de l’Ourcq, halle et marché, parcs d’activités, sols 2018).
// 40,8 % = (2 416 + 1 906) / 10 591 résidences principales achevées de 1991 à 2020.
// Écartés : communes limitrophes (liste absente de l’article), château de Morfondé, personnalités, date et inclinaison de l’église
// Saint-Martin, emplacement exact des lotissements photographiés vers 1930.
const GEO = geo('77514', 'Villeparisis')
const WIKI_VILLE = wiki('Villeparisis', 'quartiers, rénovation du Vieux Pays, canal de l’Ourcq, marché, parcs d’activités, occupation des sols, climat')
const INSEE_VIL = { label: 'Insee, dossier complet, Villeparisis (77514) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77514' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une véranda posée contre la façade, un garage devenu chambre, une terrasse coulée dix ans après la maison : chaque ajout laisse une couture. À Villeparisis, c’est là que nous cherchons d’abord les fourmis, à l’endroit où deux chantiers se rejoignent. Une fois la fente trouvée, un appât gagne le nid et la reine, puis le raccord est refermé.',
  societe: {
    titre: 'Société de désinsectisation à Villeparisis (77270) : nous lisons les raccords de votre maison',
    paras: [
      'Une maison se construit rarement d’un seul geste. On pose les murs, puis on ajoute un appentis, on ferme le perron, on coule une dalle, on tire une gaine pour le portail. Entre deux matériaux qui ne sèchent pas au même moment, un vide de quelques millimètres finit par s’ouvrir. Pour nous, il est à peine visible. Pour une ouvrière de 3 à 5 mm, c’est une porte cochère.',
      'Villeparisis a grandi par couches, et le recensement de 2023 en garde la trace : **408 résidences principales** datent de l’entre-deux-guerres, **2 013** des années 1946 à 1970, **3 765** des deux décennies suivantes, et 40,8 % ont été achevées entre 1991 et 2020. Avec **4 963 maisons** et **6 367 appartements**, la ville mélange les âges d’une rue à l’autre. L’année de construction nous intéresse moins que la liste des travaux faits depuis.',
      'Votre **société de désinsectisation** arrive de Saint-Maurice, tous les jours de la semaine, soirées et week-ends compris. Chez vous, elle recherche l’espèce, la couture empruntée et le nid. Pour d’autres insectes, consultez nos pages [cafards à Villeparisis](/cafards/villeparisis), [nids de guêpes](/destruction-nid-guepes/villeparisis) ou [acariens](/acariens/villeparisis) ; pour un rongeur sous l’abri, la page [dératisation à Villeparisis](/deratisation/villeparisis).',
    ],
  },
  chiffres: [
    { valeur: '4 963 maisons', texte: 'sont recensées à Villeparisis, soit 42,5 % des logements. Pour chacune, la question à poser avant un traitement est la même : qu’a-t-on ajouté depuis la construction ?', source: INSEE_VIL },
    { valeur: '40,8 %', texte: 'des résidences principales construites avant 2021 ont été achevées entre 1991 et 2020. Un bâtiment récent a aussi ses jonctions : seuil de baie, gaine technique, joint entre balcon et façade.', source: INSEE_VIL },
    { valeur: 'Environ 19 mm', texte: 'pour une reine de fourmi charpentière. Si vous en voyez une de cette taille sur le seuil d’une véranda en bois, gardez-la pour l’identification et contrôlez l’état des montants.', source: WIKI_CAMPONOTUS },
    { valeur: '5 000 à 15 000', texte: 'individus peuplent une colonie de fourmis noires des jardins, selon la saison. La poignée d’ouvrières qui sort du joint de votre terrasse n’en est que l’avant-garde.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Villeparisis : cinq endroits où le neuf touche l’ancien',
    intro: 'Vieux Pays en rénovation, anciens lotissements, résidences du Boisparisis, trottoirs pavés, canal de l’Ourcq : à chaque décor sa jonction fragile, et sa manière d’ouvrir la voie à une colonne.',
    zones: [
      {
        nom: 'Le Vieux Pays, un quartier recousu',
        texte: 'Depuis 2005, le quartier historique est en rénovation, avec plus de 300 logements prévus à terme, rapporte Wikipédia. Des immeubles récents s’élèvent donc près de murs bien plus anciens. Quand un logement signale des fourmis dans ce secteur, nous regardons la limite entre les deux : pied de façade contre trottoir refait, mur mitoyen conservé, local technique adossé à une vieille maçonnerie. Une colonie installée dans l’ancien peut très bien se servir dans le neuf.',
        photo: photoVille('villeparisis', 'saint-martin.jpg', 'L’église Saint-Martin et son clocher dans le Vieux Pays de Villeparisis', 'L’**église Saint-Martin** et, derrière elle, un immeuble à balcons : au Vieux Pays, deux époques se touchent et leurs jonctions se contrôlent.', 'Benjamin Smith', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villeparisis_-_%C3%89glise_Saint-Martin_-_1.jpg'),
      },
      {
        nom: 'Les anciens lotissements, agrandis au fil des vies',
        texte: 'Une maisonnette, une échelle contre le mur, un appentis de parpaings encore brut : l’image prise vers 1930 dans un lotissement de Villeparisis montre comment tout a commencé. Dans une maison de cette époque, demandez-vous où s’arrêtait le mur d’origine. L’angle entre la première construction et la pièce ajoutée, le sol plus haut d’une marche, la porte percée après coup sont nos premiers points d’examen, avant même le jardin.',
        photo: photoVille('villeparisis', 'lotissement-1930.jpg', 'Autochrome ancien d’une petite maison dans un lotissement de Villeparisis vers 1930', 'Un **lotissement vers 1930** : la maisonnette et l’appentis d’alors annoncent les agrandissements, donc les raccords à inspecter.', 'Passet Stéphane', 'CC0', 'https://commons.wikimedia.org/wiki/File:Ile_de_France%2C_Villeparisis%2C_Les_Constructions_dans_les_lotissements_-_A64317.jpg'),
      },
      {
        nom: 'Les trottoirs pavés et les clôtures sur muret',
        texte: 'Des petits pavés jusqu’au pied du muret, une haie de thuyas par-dessus, un portail scellé entre deux piliers : la limite d’une propriété est une suite de joints. La fourmi des gazons s’y plaît, la noire des jardins aussi. Tant qu’elles restent sur la rue, il n’y a rien à faire. Nous intervenons quand la file longe le portail, suit la gaine de l’interphone ou l’allée, et débouche dans l’entrée ou le garage.',
        photo: photoVille('villeparisis', 'rue-haie-thuyas.jpg', 'Trottoir pavé longeant une haie de thuyas sur muret, face à des pavillons, à Villeparisis', 'Un **trottoir pavé** contre un muret : une succession de joints où une fourmilière peut vivre sans déranger personne, tant qu’elle reste dehors.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Balzac_-_Villeparisis_(FR77)_-_2023-10-29_-_2.jpg'),
      },
      {
        nom: 'Le Boisparisis et ses résidences à balcons',
        texte: 'Dans un immeuble, la couture n’est pas entre deux chantiers mais entre deux propriétaires : le balcon et la façade, la gaine et la cuisine, le parquet et la plinthe. Au Boisparisis, où des résidences à balcons longent des rues plantées, l’enquête commence par une question : la file vient-elle du balcon ou du mur intérieur ? Du balcon, on pense à la fourmi noire. Du mur, en toute saison, on pense à la pharaon, et le syndic doit être mis dans la boucle.',
        photo: photoVille('villeparisis', 'boisparisis-tilleuls.jpg', 'Rue bordée de tilleuls aux feuilles dorées devant des résidences à clocheton, quartier du Boisparisis à Villeparisis', 'Le **Boisparisis** en automne : dans une résidence, balcon, gaine et plinthe sont les trois raccords à vérifier.', 'Benjamin Smith', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villeparisis_-_Boisparisis_-_2.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq, ses arbres et ses talus',
        texte: 'Le canal passe non loin de la place du Marché. Sous le pont Lambert, un chemin et une piste filent entre les arbres. Dehors, les fourmis y sont chez elles : elles remuent la terre et recyclent les feuilles, et nous ne traitons pas une berge. Pour une maison proche de l’eau, le raccord à surveiller est celui du bois et du sol : poteau d’auvent planté en terre, marche en bois, bas de porte d’un cabanon. Un bois qui boit l’humidité peut attirer la charpentière.',
        photo: photoVille('villeparisis', 'pont-lambert.jpg', 'Le pont Lambert au-dessus du canal de l’Ourcq et le chemin de halage à Villeparisis', 'Le **pont Lambert** sur l’Ourcq : sur le talus, on laisse faire ; contre la maison, on vérifie chaque poteau qui touche la terre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Lambert_-_Villeparisis_%28FR77%29_-_2026-07-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi passe par quelle fente ? Les quatre espèces à connaître à Villeparisis',
    intro: 'Dalle, cloison chauffée, menuiserie en bois, joint de pavés : l’endroit d’où sort la file oriente déjà vers une espèce. La photo de l’insecte confirme, et le traitement suit.',
    items: [
      {
        nom: 'La fourmi noire des jardins, sous la dalle ajoutée',
        texte: 'Une terrasse coulée contre la maison lui offre un toit. Lasius niger, dont l’ouvrière fait **3 à 5 mm**, creuse sous la dalle et remonte par le joint qui longe la façade. Sa reine peut pondre pendant une vingtaine d’années, ce qui explique qu’un simple rebouchage ne suffise pas : la colonie est toujours là, à chercher une autre issue. L’appât posé au débouché du joint lui est rapporté par ses propres ouvrières.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : entre terrasse et façade, un joint fendu lui suffit pour rejoindre une cuisine villeparisienne.' },
      },
      {
        nom: 'La fourmi pharaon, dans les gaines partagées',
        texte: 'Elle ignore les terrasses. Longue de **1,5 à 2,5 mm** et jaune pâle, la pharaon passe l’année entière dans les bâtiments chauffés, des immeubles aux hôpitaux. Le raccord qu’elle emprunte est celui des réseaux : passage d’eau chaude, prise mal encastrée, dos d’un meuble de salle de bains. Dans une résidence, un appartement traité seul peut être de nouveau visité si la gaine dessert d’autres foyers touchés. D’où l’intérêt de prévenir le gestionnaire dès le départ.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** suit les réseaux d’un immeuble chauffé : à Villeparisis, elle concerne d’abord les résidences.' },
      },
      {
        nom: 'La fourmi charpentière, dans la véranda ou l’auvent',
        texte: 'Avec ses **7 à 15 mm**, l’ouvrière ne passe pas inaperçue. L’université du Kentucky explique qu’elle creuse du bois **humide ou abîmé** et qu’un peu de sciure au pied d’une boiserie la dénonce. Les structures rapportées sont donc à regarder en premier : véranda dont le solin fuit, auvent sans gouttière, porte de garage en bois qui touche le sol. Il faut soigner la fuite autant que la fourmi, sans quoi le bois restera accueillant.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : une fuite entre toit et véranda mouille le bois, et l’invite à s’installer.' },
      },
      {
        nom: 'La fourmi des gazons, entre les pavés de l’allée',
        texte: 'Tetramorium, petite et brun foncé, niche sous les **dalles**, les **pavés** et les **pelouses**. L’allée qui mène au garage est son terrain, et quelques grains de terre rejetés entre deux pavés trahissent sa présence. Nous la laissons en paix aussi longtemps qu’elle reste sur l’allée. Quand elle franchit le seuil du garage devenu pièce de vie, nous traitons le point de passage et nous vous conseillons de remplacer le bas de porte par une vraie fermeture.',
        photo: { ...PH_TETRAMORIUM, legende: '**Tetramorium** entre deux pavés : à tolérer sur l’allée, à arrêter au seuil du garage aménagé.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une maison agrandie voit-elle arriver des fourmis ? Le cas de Villeparisis',
    paras: [
      '**Deux dalles bougent, un joint se fend.** La terrasse et la maison ne reposent pas sur les mêmes fondations. Au fil des étés et des hivers, la bande de mortier qui les relie peut se fissurer. L’université du Kentucky recommande de calfeutrer les seuils, les fenêtres et les passages de tuyaux ou de câbles, une fois l’entrée des ouvrières repérée. Dans une maison agrandie, cette liste s’allonge simplement de toutes les jonctions créées par les travaux.',
      '**Un ancien garage garde son seuil de garage.** Transformé en bureau ou en chambre, il conserve parfois une porte basse, une dalle au niveau de l’allée ou une grille d’aération masquée par une plinthe. La fourmi noire n’a alors ni marche ni vide sanitaire à franchir. Dites-nous toujours à quoi servait la pièce avant : la réponse nous évite de chercher au mauvais endroit et le traitement gagne en précision.',
      '**La terre n’est jamais loin.** D’après Wikipédia, les zones urbanisées occupaient **44,4 %** de la commune en 2018, les terres arables **20,8 %** et les forêts 11,3 %. Ce sol vivant n’est pas une menace : au jardin, les fourmis aèrent la terre et débarrassent les débris. Le problème naît de la jonction, quand un massif, un paillage ou une jardinière est collé au mur et cache le bas de la façade.',
      '**Le marché, trois matins par semaine, change les habitudes de cuisine.** Mercredi, vendredi et dimanche, la halle et la place du Marché remplissent les cabas. Fruits mûrs, miel, pâtisseries : rien de tout cela n’amène une colonie à lui seul, mais une éclaireuse déjà entrée par un raccord ouvert trouvera de quoi revenir. Rangez en rentrant, puis lisez nos conseils pour [une cuisine sans fourmis](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Villeparisis (77270) : quatre étapes, du plan de la maison au joint refait',
    etapes: [
      { t: 'Raconter les travaux', x: 'Au téléphone ou sur WhatsApp, vous nous montrez la fourmi à côté d’une pièce et vous nous dites ce qui a été ajouté : véranda, dalle, cloison, climatisation, portail électrique. Le devis est gratuit. Un appartement est traité **dès 120 € TTC** ; une maison ou un commerce fait l’objet d’un chiffrage sur devis ([tarifs du traitement des fourmis](/tarifs/fourmis)).' },
      { t: 'Trouver la couture utilisée', x: 'Le technicien remonte la file jusqu’au point où elle s’enfonce. Il passe la lampe le long des jonctions, soulève un seuil, regarde l’autre face du mur. Dans une maison villeparisienne, il compare le côté ancien et le côté ajouté ; dans un appartement, le côté balcon et le côté gaine.' },
      { t: 'Appâter, puis traiter le nid s’il est là', x: 'Un **gel appât professionnel**, adapté à l’espèce, est placé près de l’entrée. Les ouvrières l’emportent, le partagent, et la reine y goûte : l’élimination de la colonie se joue là. Si le nid est accessible, sous une bordure ou dans un montant, il reçoit un traitement ciblé. Nos techniciens détiennent le **Certibiocide**.' },
      { t: 'Refermer et vérifier', x: 'Quand la file a cessé, le raccord est colmaté avec un matériau souple. Les premiers effets se voient en général sous **48 h**, la fin de la colonie peut prendre plusieurs semaines. Un second passage a lieu si besoin, et la garantie d’un an couvre les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Villeparisis (77270) : cinq cas types, cinq raccords fautifs',
    cas: [
      { t: 'La véranda chauffée par le soleil d’avril', x: 'Cas type : des fourmis noires montent le long d’un montant blanc dès les premiers beaux jours. Le joint entre la véranda et la façade a séché. Le gel est posé au bas du montant, puis le silicone est repris après le traitement. Les pots de fleurs, eux, quittent la bordure pour quelques semaines.' },
      { t: 'Le garage devenu chambre d’ami', x: 'Une colonne traverse la pièce en longeant la plinthe. Derrière celle-ci, l’ancienne grille d’aération n’a jamais été bouchée. Nous retirons la plinthe avec l’accord des occupants, plaçons l’appât et fermons l’ouverture avec une pièce adaptée quand la file s’est tarie.' },
      { t: 'La gaine du portail électrique', x: 'Des ouvrières sortent du boîtier, dans l’entrée. La gaine vide court depuis le pilier de clôture jusqu’au couloir : un tunnel tout prêt. L’appât est déposé à l’écart des fils, et la gaine reçoit un bouchon à ses deux bouts. Un point noir de moins pour les années à venir.' },
      { t: 'L’auvent qui sème de la sciure', x: 'Sur le paillasson, une poudre claire revient chaque matin. Au-dessus, une poutre d’auvent sonne creux et reste sombre après la pluie. La charpentière est identifiée, ses galeries sont traitées, puis nous conseillons de remplacer la pièce abîmée et d’installer une gouttière.' },
      { t: 'Le placard mitoyen, en résidence', x: 'Dans un appartement récent, de petites fourmis jaunes apparaissent au fond d’un placard adossé au logement voisin. Le même constat est fait de l’autre côté de la cloison. Nous coordonnons les deux foyers avec le gestionnaire et posons l’appât chez l’un et chez l’autre.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Villeparisis : un défaut du bâti, un locataire, un voisin, à qui la facture ?',
    paras: [
      'Plus d’un ménage sur deux est propriétaire de son logement à Villeparisis (**54,9 %** en 2023). Dans ce cas, la dépense est la vôtre, et le bon calcul consiste à traiter la colonie et à refaire le joint dans la foulée. Si la véranda ou la terrasse vient d’être livrée et que le raccord est ouvert, conservez les photos et parlez-en à l’artisan avant toute réparation : lui montrer le défaut vaut mieux que le masquer.',
      'Locataire, vous pouvez rappeler que la loi du 6 juillet 1989 impose la remise d’un logement décent, et que service-public.fr compte l’absence de nuisibles parmi ses critères. Une fente du bâti, une menuiserie pourrie ou une infestation antérieure à votre arrivée plaident pour une prise en charge par le **bailleur**. Écrivez-lui, datez, joignez les images. L’ADIL vous conseille sans frais si la réponse ne vient pas, et un conciliateur peut aider à trouver un accord.',
      'En copropriété, la gaine et la façade ne vous appartiennent pas en propre : saisissez le **syndic**. Le traitement des parties communes peut ensuite figurer parmi les charges récupérables. Entre deux maisons mitoyennes, aucune règle toute faite ne remplace une conversation, et il est plus simple de partager un devis que de se renvoyer la fourmilière. Notre article [nuisibles : location, copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) passe les cas en revue.',
    ],
  },
  faq: [
    { q: 'Ma véranda est neuve et j’ai déjà des fourmis : le poseur a-t-il mal travaillé ?', a: 'Pas nécessairement. Un joint peut se rétracter les premiers mois sans qu’il y ait faute. Photographiez la fente et la file, contactez le poseur avant de reboucher, puis faites traiter la colonie. Un raccord refait sur un nid actif risque seulement de déplacer la sortie.' },
    { q: 'Combien coûte un traitement des fourmis dans une maison de Villeparisis ?', a: 'Pour une maison, le montant est fixé **sur devis**, gratuitement, d’après vos photos. Un appartement est traité dès 120 € TTC. Ce qui compte : l’espèce, le nombre de pièces, et s’il faut agir aussi sous une terrasse ou dans une boiserie ([tarifs](/tarifs/fourmis)).' },
    { q: 'Faut-il casser la terrasse pour atteindre le nid ?', a: 'Non, ce n’est pas notre méthode. L’appât est transporté par les ouvrières jusqu’au nid, même s’il se trouve sous une dalle épaisse. Quand un joint ou une bordure donne un accès direct, nous traitons à cet endroit. Le béton, lui, reste en place.' },
    { q: 'Les travaux du Vieux Pays peuvent-ils pousser des fourmis vers ma maison ?', a: 'C’est possible si la terre est retournée tout près d’un nid, mais rien ne permet de l’affirmer à distance. Nous regardons si la file vient du côté du chantier ou du vôtre. Dans les deux cas, le traitement est identique : appât au point d’entrée, puis fermeture.' },
    { q: 'J’ai fait isoler mes murs par l’extérieur : les fourmis peuvent-elles passer derrière ?', a: 'Si un bord est resté ouvert, une colonne peut s’y glisser, et sa sortie dans la maison devient plus difficile à lire. Montrez-nous les photos du chantier : elles indiquent où s’arrêtent les panneaux. Nous cherchons ensuite aux angles, au pied du mur et autour des fenêtres.' },
    { q: 'Le canal de l’Ourcq favorise-t-il la fourmi charpentière dans les maisons ?', a: 'Le canal ne suffit pas. Il faut un bois qui reste mouillé ou qui s’abîme, et cela arrive aussi loin de l’eau, sous une gouttière percée. Près des berges comme ailleurs, inspectez les pieds de poteaux et les cabanons, puis réparez ce qui prend la pluie.' },
    { q: 'Des fourmis sortent d’une prise électrique : est-ce un danger ?', a: 'Coupez le circuit concerné et ne vaporisez rien dans la prise. Les ouvrières utilisent la gaine comme un couloir. Nous posons l’appât à côté, jamais dans le boîtier. Si la prise a chauffé ou si elle grésille, faites venir un électricien avant nous.' },
    { q: 'J’habite au Bois Fleuri et mon allée se soulève par endroits : les fourmis sont-elles en cause ?', a: 'De petites fourmis peuvent remonter des grains entre les pavés, mais un affaissement marqué a bien d’autres causes possibles, comme une fuite ou un sol mal tassé. Envoyez-nous une photo pour les fourmis, et demandez l’avis d’un professionnel de la maçonnerie pour l’allée.' },
    { q: 'Puis-je injecter de la mousse expansive dans la fente dès ce soir ?', a: 'Attendez. Tant que la colonie est active, elle cherchera une autre issue, peut-être dans une pièce encore épargnée. L’ordre à respecter est simple : identifier, appâter, laisser agir, puis fermer. Nous vous dirons quel matériau convient à votre raccord.' },
    { q: 'Le dimanche, jour de marché, pouvez-vous traiter une urgence à Villeparisis ?', a: 'Oui, nos techniciens travaillent le dimanche comme les autres jours, soirées comprises. Appelez le **07 68 07 72 19** et indiquez votre rue : les abords de la place du Marché sont animés ce matin-là, nous conviendrons d’une arrivée commode.' },
    { q: 'Je vends sous la halle : que faire si des fourmis visitent ma réserve ?', a: 'Isolez les denrées dans des bacs fermés et signalez-nous l’endroit exact. Le gel se place loin des produits, contre le mur ou derrière un rayonnage. Une attestation vous est remise pour vos contrôles d’hygiène. Pour les parties communes du marché, voyez avec son gestionnaire.' },
    { q: 'Mon parquet flottant craque et des fourmis sortent par le bord : que cache-t-il ?', a: 'Sans doute un simple passage. La latte du bord laisse un vide de dilatation où les ouvrières circulent à l’abri. Nous retirons une plinthe plutôt que le parquet. Si le bois est taché ou mou, il faut aussi chercher une fuite, car la charpentière aime ce type de support.' },
    { q: 'Les fourmis montent jusqu’aux combles aménagés : d’où viennent-elles ?', a: 'D’un mur, d’une gaine ou d’un bois de charpente. La fourmi noire peut grimper le long d’une façade si une plante ou un câble l’aide. Une grosse fourmi et de la sciure sous une fenêtre de toit appellent un contrôle de l’étanchéité et des bois autour du cadre.' },
    { q: 'Une bombe du commerce dans la fente ne serait-elle pas plus simple ?', a: 'Plus simple, oui, mais sans effet durable. Les ouvrières touchées meurent, le nid derrière la fente continue, d’après l’université de Californie. Quant aux diffuseurs automatiques, ils ne parviennent pas jusqu’aux insectes cachés. Le gel fait le trajet que la bombe ne fait pas.' },
    { q: 'Combien de temps faut-il laisser l’appât avant de refaire le joint ?', a: 'Attendez que plus aucune ouvrière ne circule pendant plusieurs jours. Une baisse nette s’observe en 5 à 10 jours avec un appât, et la colonie entière peut demander plusieurs semaines. Le technicien vous indique le bon moment lors du contrôle.' },
    { q: 'Des insectes à ailes sortent entre le mur et le plafond de l’extension : que faire ?', a: 'Fermez la porte de la pièce, aspirez ceux qui se posent et gardez-en deux ou trois dans un bocal. Des fourmis ailées qui sortent d’un raccord intérieur signalent un nid proche. Comparez avec notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison), puis appelez-nous.' },
    { q: 'Mes enfants jouent sur la terrasse : peuvent-ils toucher le produit ?', a: 'Non, il est glissé dans les fentes ou enfermé dans des boîtes, hors de portée des mains et des animaux. Le technicien vous montre chaque point avant de partir. Gardez les jeux à distance de ces endroits et ne lavez pas la zone à grande eau tant que l’appât travaille.' },
    { q: 'Un seul raccord traité suffit-il pour se débarrasser des fourmis ?', a: 'Oui, si une seule colonie utilise une seule entrée. Quand deux files de tailles différentes circulent, il faut deux diagnostics. C’est pour cela que nous faisons le tour complet des jonctions avant de poser quoi que ce soit, même si vous n’en avez repéré qu’une.' },
    { q: 'Traitez-vous les fourmis dans les villes autour de Villeparisis ?', a: 'Oui, en particulier vers Claye-Souilly et dans le secteur de Mitry. Plus loin sur l’ancienne route nationale 3, une page est consacrée aux [fourmis à Meaux](/fourmis/meaux). Pour connaître toute la méthode, reportez-vous à notre page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que devient la garantie si j’ajoute une pièce après votre passage ?', a: 'Elle continue de couvrir les zones traitées, pendant **un an**. Une pièce qui n’existait pas lors de l’intervention n’en fait pas partie. Prévenez-nous avant le chantier : nous vous dirons quels joints soigner pour que le nouvel angle ne devienne pas la prochaine porte.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_VIL, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Villeparisis (77270) : 7 repères avant de sortir le tube de silicone',
      points: [
        '**Cherchez la jonction** : véranda, terrasse, garage aménagé, gaine de portail, balcon.',
        '**Ne rebouchez pas encore** : une colonie enfermée d’un côté ressort de l’autre.',
        '**Appâter la reine**, c’est supprimer la source ; les ouvrières font la livraison.',
        '**De la sciure sous un auvent ?** Pensez charpentière et bois mouillé, et appelez.',
        '**Dès 120 € TTC en appartement**, devis gratuit pour les maisons et les locaux ([tarifs](/tarifs/fourmis)).',
        '**Un an de garantie** sur les zones traitées, attestation remise sur demande.',
        '**Tous les jours, soirs et week-ends**, une équipe Certibiocide venue de Saint-Maurice.',
      ],
    },
    barometre: 'Nous avons compté les logements avec l’Insee et décrit les fourmis avec des universités et des encyclopédies, toutes citées en fin de page. Aucun de ces chiffres ne mesure le nombre de maisons touchées à Villeparisis. Les portraits d’espèces sont réunis sur la page [fourmis](/fourmis).',
    interventionNote: 'Vous hésitez entre une fourmi et un autre insecte sorti du même joint ? L’[outil d’identification](/identifier-nuisible) aide à trancher ; le détail du protocole se trouve sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Villeparisis : dans quel ordre agir sur un raccord',
      intro: 'Un maçon commence par nettoyer la fissure, un technicien anti-fourmis commence par la laisser ouverte. Voici pourquoi l’ordre des gestes compte autant que le produit.',
      items: [
        { t: 'Lire la fente', x: 'Sable au bord, sciure, trace d’humidité, passage de câble : chaque indice désigne une espèce et un type de nid. Cette lecture demande une lampe, un miroir et un peu de patience.' },
        { t: 'Nourrir la colonie d’un appât', x: 'Quelques touches de gel près de l’ouverture, à l’abri de la pluie et des doigts. Les ouvrières font le reste du chemin, celui que personne ne peut faire sous une dalle.' },
        { t: 'Traiter le nid accessible', x: 'Bordure de terrasse, montant creusé, pied de muret : si la fourmilière est à portée, le technicien l’atteint directement, en complément du gel.' },
        { t: 'Réparer la cause', x: 'Solin de véranda, gouttière, poteau en terre : pour la charpentière, sécher et remplacer le bois compte autant que traiter. Nous vous indiquons quoi confier à un artisan.' },
        { t: 'Fermer en dernier', x: 'Joint souple sur ce qui bouge, mortier sur ce qui ne bouge pas, bouchon dans les gaines vides. Placée après le traitement, la fermeture tient son rôle ; placée trop tôt, elle ne fait que masquer.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des fourmis à Villeparisis : six choses que vous pouvez attendre de nous',
      items: [
        { t: 'Un œil sur le bâti', x: 'Nous ne regardons pas que l’insecte : la visite passe en revue seuils, dalles, gaines et menuiseries.' },
        { t: 'Des photos utiles', x: 'Celles que vous envoyez servent au devis, gratuit, et à préparer le matériel.' },
        { t: 'Aucune démolition', x: 'Une plinthe déposée avec votre accord, c’est en général le plus gros de l’ouvrage.' },
        { t: 'Des produits maîtrisés', x: 'Techniciens Certibiocide, gel en petite quantité, emplacements montrés avant le départ.' },
        { t: 'Un conseil de fermeture', x: 'Vous savez quel raccord reprendre, avec quel matériau, et à quel moment.' },
        { t: 'De la réserve', x: 'Un véhicule banalisé peut être demandé si vous préférez ne pas informer la rue entière.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Villeparisis : préparez la visite, laissez le raccord tranquille',
      faire: [
        'Retrouver la **date des travaux** et, si possible, leurs photos.',
        'Écarter les **pots et jardinières** du bas du mur.',
        'Marquer d’un **bout d’adhésif** l’endroit d’où sort la file.',
        'Fermer **fruits, miel et gâteaux** dans des boîtes.',
        'Dégager l’accès à la **véranda**, au garage ou au tableau de gaines.',
      ],
      eviter: [
        'Combler la fente avec du **mastic** ou de la mousse.',
        'Verser de l’**eau bouillante** entre les dalles.',
        'Pulvériser un **aérosol** dans une gaine.',
        'Arracher un **montant** en bois pour voir le nid.',
        'Balayer la **sciure** avant de l’avoir photographiée.',
      ],
      note: 'Des ailés se cognent à la baie de la véranda ? Notre article sur les [fourmis volantes](/blog/fourmis-volantes-maison) explique quoi observer en attendant.',
    },
    tarifsIntro: 'Le prix ne dépend pas de la taille de la file mais du travail à faire autour : combien de raccords à inspecter, un nid sous dalle ou dans un bois, une pièce ou tout un rez-de-chaussée. Envoyez deux photos de la façade en plus de celle de la fourmi, le devis sera plus juste.',
    garantie: {
      titre: 'Garantie fourmis à Villeparisis : un an pour éprouver le joint et le traitement',
      paras: [
        'Un raccord vit avec les saisons : il se dilate en juillet, se resserre en janvier. Un an, c’est le cycle complet. Si des fourmis reparaissent dans une zone traitée pendant cette période, nous revenons contrôler, nous reposons de l’appât et nous cherchons si la fente s’est rouverte ou si une nouvelle a pris le relais.',
        'La garantie porte sur les zones traitées et non sur la tenue des menuiseries ou de la maçonnerie, qui relève de l’artisan. Prévenez-nous vite, laissez la file en place et ne rebouchez rien vous-même : nous gagnerons du temps, et vous éviterez de refaire le joint deux fois.',
      ],
    },
    pros: {
      titre: 'Halle, parcs d’activités, hôtel et résidences : les raccords professionnels de Villeparisis',
      intro: 'Trois parcs d’activités, un marché couvert, des immeubles et des commerces : un local professionnel a lui aussi ses jonctions, et moins de temps pour s’en occuper.',
      items: [
        { t: 'Restaurants et commerces alimentaires', x: 'Quai de livraison, dessous de comptoir, siphon : le traitement a lieu hors ouverture, le gel loin des denrées. L’attestation complète vos documents d’hygiène (règlement (CE) 852/2004).' },
        { t: 'Entrepôts et ateliers', x: 'Un rideau métallique laisse parfois un jour au sol. Si une file en profite, l’appât se pose le long du bardage et le balai de porte est à changer ensuite.' },
        { t: 'Syndics et bailleurs', x: 'Avec vous, nous listons les logements concernés, les gaines et les halls à voir ; une attestation est remise après l’intervention.' },
        { t: 'Hôtel et bureaux', x: 'La ville compte un hôtel de **44 chambres** selon l’Insee. Chambre, salle du petit déjeuner ou salle de réunion : la visite se fait à l’heure creuse, sans affichage inutile.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les fourmis de revenir à Villeparisis : le carnet d’entretien des raccords',
      items: [
        { t: 'En mars, la terrasse', x: 'Suivez du doigt le joint contre la façade. S’il s’effrite, faites-le refaire avant les premières sorties d’ouvrières.' },
        { t: 'En avril, les menuiseries', x: 'Bas de baie, coulisse de volet, seuil de garage : un joint écrasé se change en quelques minutes.' },
        { t: 'En été, le bois', x: 'Auvent, abri, marche : traquez les zones sombres et molles, et isolez les poteaux du sol.' },
        { t: 'En automne, les gouttières', x: 'Des feuilles dans une descente, et l’eau coule sur le bois de la véranda. Un nettoyage évite l’humidité qui attire la charpentière.' },
        { t: 'À chaque chantier, les gaines', x: 'Demandez à l’électricien ou au plombier de boucher ce qu’il perce. C’est l’instant le moins cher pour fermer une route.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Villeparisis (77270) : quand la fente débite trop vite',
      paras: [
        'Une pièce à vivre traversée par plusieurs files, des ailés qui sortent d’une cloison, une poutre d’auvent qui s’effrite, des denrées à protéger avant l’ouverture : voilà de vraies **urgences**. Dans ces cas, ne bouchez rien et ne vaporisez rien, isolez la nourriture et appelez.',
        'Notre **exterminateur** se joint au **07 68 07 72 19**, soirs et week-ends compris, ou par WhatsApp avec une vidéo de la file. Pour une **urgence**, précisez si la pièce touchée est une extension : il apportera de quoi inspecter le raccord dès la première visite.',
      ],
    },
    mairieNote: 'Une fourmilière sur un trottoir, un talus ou au pied d’un arbre public relève de la commune : signalez-la à la mairie de Villeparisis si elle gêne. Dans un hall ou une gaine, écrivez au syndic ou au bailleur.',
  },
}

export default fiche
