// Mites à Élancourt (25/12/2026). Angle : le déblai. La colline d’Élancourt est faite de la terre sortie des chantiers de la ville nouvelle : ce que l’on déplace ne disparaît pas, il s’entasse ailleurs. Avec les mites, un paquet ou un tapis déplacé crée un nouveau foyer ; il faut évacuer, pas déménager le problème.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/elancourt.txt et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78208', 'Élancourt')
const INSEE = { label: 'Insee, dossier complet, Élancourt (78208) : logements par type et par période d’achèvement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78208' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'La colline d’Élancourt n’a rien d’une montagne : c’est la terre des chantiers de la ville nouvelle, déplacée puis entassée. Elle rappelle une vérité utile contre les mites. Ce que l’on pousse plus loin existe toujours. Un tapis descendu au garage, un paquet changé d’étagère, et le foyer grossit ailleurs. Nous, nous l’évacuons.',
  societe: {
    titre: 'Société de désinsectisation à Élancourt (78990) : évacuer les mites au lieu de les déplacer',
    paras: [
      'Un pull troué part dans un carton, le carton part au garage. Un sac de farine douteux quitte la cuisine pour le cellier. Le problème semble réglé, il a seulement changé d’adresse. C’est ainsi que des foyers se forment en tas, un peu comme la colline voisine. La règle de notre **société de désinsectisation** tient en trois verbes : **identifier** ce qui est infesté, **extraire** ce qui nourrit les larves, **sortir** le tout du logement ou le traiter sur place.',
      'Encore faut-il savoir quel terrain on creuse. Farine, céréales, fruits secs, chocolat, graines, croquettes : le chantier est celui de la **mite alimentaire**. Laine, soie, plume, fourrure, feutre, cuir : c’est celui de la **mite des vêtements**. Les deux peuvent coexister dans une même maison sans jamais se croiser. Élancourt recense **26 365 habitants** et **12 100 logements** (Insee, 2023), dont une bonne part de pavillons où le garage sert à la fois de cellier et de débarras.',
      'Nos équipes, titulaires du **Certibiocide**, viennent de Saint-Maurice sept jours sur sept, sans majoration le soir ni le week-end. Des boutons apparus pendant la nuit appellent une autre recherche, celle des [punaises de lit à Élancourt](/punaises-de-lit/elancourt). Et si c’est un rongeur qui a ouvert le sac de graines, tournez-vous vers la [dératisation à Élancourt](/deratisation/elancourt).',
    ],
  },
  chiffres: [
    { valeur: '55,3 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990 : des placards et des garages qui ont eu plusieurs décennies pour se remplir.', source: INSEE },
    { valeur: '26 365', texte: 'habitants sur 9,24 km², entre un village en fond de vallée et un plateau densément bâti.', source: GEO },
    { valeur: '4 jours', texte: 'au congélateur, à −18 °C, pour assainir un petit sac de graines au lieu de le déplacer d’une pièce à l’autre.', source: UKY_612 },
    { valeur: '1,3 cm', texte: 'au maximum pour la larve blanc crème de la mite des vêtements : assez petite pour voyager dans un ourlet sans être vue.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Élancourt : où s’accumulent les réserves, du village à la Clef de Saint-Pierre',
    intro: 'Le vieux village se cache dans la vallée, la ville nouvelle occupe le plateau et un troisième pôle s’est développé au nord dans les années 1990. Trois générations d’habitat, et dans chacune un endroit où les choses peuvent s’empiler.',
    zones: [
      {
        nom: 'Élancourt Village, ses pierres meulières et son lavoir',
        texte: 'Le long de la **route de Trappes**, le village garde des maisons anciennes en meulière, rejointes par des lotissements des années 1980. Le **lavoir de l’Hermanderie** rappelle qu’un linge propre est un linge protégé : les larves de la mite des vêtements recherchent les traces de transpiration. Dans une maison à grenier, les lainages montent, les années passent. Une malle posée là-haut devient alors une petite colline à elle seule. Nous l’ouvrons avant tout le reste.',
        photo: photoVille('elancourt', 'lavoir.jpg', 'Le lavoir de l’Hermanderie à Élancourt, murs blancs et toit en pente', 'Le **lavoir de l’Hermanderie** : laver un lainage avant de le ranger reste l’un des meilleurs gestes contre la mite des vêtements.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Elancourt_Lavoir_Hermanderie2.JPG'),
      },
      {
        nom: 'La Villedieu et la Commanderie, premiers lotissements',
        texte: 'Sorti de terre en **1970**, le lotissement de la **Commanderie des Templiers** est le plus ancien de la ville nouvelle ; la Villedieu l’entoure. Un pavillon de cet âge a pu changer de propriétaire, être agrandi, voir son garage transformé en pièce. Derrière une cloison ajoutée ou un meuble encastré, il reste des vides où personne n’a passé l’aspirateur depuis les travaux. Si des papillons sortent toujours du même angle, c’est par là que le technicien commence.',
        photo: photoVille('elancourt', 'commanderie.jpg', 'Les abords fleuris de la commanderie de la Villedieu à Élancourt', 'Les abords de la **commanderie de la Villedieu** : dans les pavillons voisins, un garage aménagé peut masquer un ancien foyer.', 'Chris06', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Commanderie_de_la_Villedieu_(15).JPG'),
      },
      {
        nom: 'Les Sept Mares et les résidences du plateau',
        texte: 'Aux **Sept Mares**, aux Nouveaux Horizons ou au Pré Yvelines, ce sont les résidences qui dominent. L’espace étant compté, on empile en hauteur ou l’on descend à la cave. Déplacer un sac de riz infesté du placard vers la loggia ne fait que donner une seconde salle à manger à la **mite alimentaire**. Dans un immeuble, le bon trajet est unique : sac noué, puis conteneur extérieur. Ni le palier, ni le vide de l’escalier, ni le local à vélos.',
      },
      {
        nom: 'La Muette, le Berceau et les Coudrays',
        texte: 'Près du **bassin de la Muette**, des oiseaux d’eau, des jardins et des haies. Qui les nourrit garde des graines, et qui garde des graines doit surveiller ses papillons. Un abri de jardin rassemble en outre coussins, plaids et vieux tapis. Tout ce qui y est poussé en fin d’été, faute de place, y reste sans être regardé. Un contrôle au moment de le refermer coûte moins de peine qu’un tri complet au printemps.',
        photo: photoVille('elancourt', 'muette.jpg', 'Le bassin de la Muette à Élancourt, bordé d’arbres et de verdure', 'Le **bassin de la Muette** : un stock de graines pour oiseaux dans un abri voisin peut alimenter les mites de la cuisine.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bassin_de_la_Muette_%C3%A0_%C3%89lancourt_le_5_juillet_2017_-_08.jpg'),
      },
      {
        nom: 'La Clef de Saint-Pierre, au pied de la colline',
        texte: 'Née autour de **1992**, cette partie nord mêle maisons de ville, immeubles-villas et logements étudiants, à deux pas de la colline. L’habitat est plus récent, les cartons d’emménagement aussi. Un carton jamais ouvert, avec une couette en plumes ou un manteau, suffit à la **mite des vêtements**. Si le vôtre attend depuis le dernier déménagement, ne le montez pas dans la chambre : ouvrez-le là où il est, à la lumière, et triez son contenu une bonne fois.',
        photo: photoVille('elancourt', 'colline.jpg', 'Un sentier dans les sous-bois de la colline d’Élancourt', 'La **colline d’Élancourt**, faite de déblais : dans un logement aussi, ce que l’on entasse sans le trier finit par compter.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Colline_d%27%C3%89lancourt_07.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Élancourt : quatre indices à ne pas balayer trop vite',
    intro: 'Le premier réflexe est de nettoyer. Attendez une minute : l’insecte ou la trace que vous alliez jeter dit quel chantier ouvrir. Photographiez, puis nettoyez. L’identification par WhatsApp est gratuite.',
    items: [
      {
        nom: 'Un papillon bicolore sur le carrelage',
        texte: 'Ailes repliées, moitié haute **gris pâle**, moitié basse **rousse et cuivrée** : c’est la mite alimentaire. Elle ne vit pas de vos plats, elle y dépose sa descendance, par paquets de **cent à trois cents œufs**. Le tuer fait un insecte de moins. Trouver le sachet où il est né en fait des dizaines.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : deux couleurs bien tranchées, et un sac de graines ou de farine quelque part derrière.' },
      },
      {
        nom: 'Une aile, un corps sec, un peu de poussière',
        texte: 'Ces débris s’accumulent dans les recoins, comme un petit remblai. Le motif **clair puis foncé** y reste lisible. Sous la même étagère, regardez s’il n’y a pas des fils tendus entre les grains ou un ver **beige rosé** de 12 à 14 mm. Le tas de poussière est un historique : plus il est épais, plus l’affaire a commencé tôt.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans un recoin : photographiez-la avant de passer l’aspirateur.' },
      },
      {
        nom: 'Un éclat doré qui file dans le linge',
        texte: 'Elle est minuscule, **7 à 10 mm**, sans dessin, couleur de paille brillante. Vous soulevez une couverture, elle disparaît dessous. La **mite des vêtements** cherche le noir et ne mange plus rien au stade adulte. Ne transportez pas la couverture à travers la maison pour la secouer : c’est la meilleure façon de semer des œufs en route.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dérangée dans une pile, elle plonge vers l’ombre au lieu de s’envoler.' },
      },
      {
        nom: 'Des miettes et des trous dans un lainage',
        texte: 'Ce que l’on prend pour du sable au fond d’un tiroir peut être des **crottes de larves**, teintées comme l’étoffe. Avec elles viennent des étuis de soie, des plaques rases, des perforations le long des coutures et du col. Ni soie ni étui, mais de petites enveloppes velues ? Un anthrène a pris le même chantier.',
        photo: { ...PH_DEGATS, legende: 'Des **perforations dans une étoffe de laine** : les grains sombres sont les déjections des larves, pas de la terre.' },
      },
    ],
  },
  local: {
    titre: 'Comment une maison d’Élancourt fabrique sa propre colline à mites',
    paras: [
      'Le **garage** joue le premier rôle. Près d’un logement élancourtois sur trois est une maison (32,4 % d’après l’Insee). Il suffit d’y déposer provisoirement un tapis, un fauteuil, des croquettes achetées en grand sac, et que le provisoire s’installe. Les larves de la mite des vêtements trouvent la laine, celles de la mite alimentaire trouvent le grain, et la porte de communication fait le reste.',
      'Le **déménagement intérieur** joue le deuxième. Une chambre d’enfant devient bureau, un bureau devient chambre d’amis. À chaque fois, des affaires changent de pièce sans être regardées. Les œufs voyagent avec elles, au nombre de **quarante à cinquante** par ponte pour la mite des vêtements. Un seul passage en revue, au moment du transfert, suffirait à couper la chaîne.',
      'Le **faux tri** joue le troisième. On vide un placard, on remet ce qui « a l’air bon ». Or un paquet de riz peut sembler intact et contenir des œufs. Le tri utile se fait emballage ouvert, sur une surface claire, avec une décision pour chaque produit : à jeter, à enfermer, à congeler. Ce qui reste en suspens retourne au tas.',
      'La **chaleur** achève le travail. Dans une cuisine à vingt degrés, la mite alimentaire se reproduit en toute saison. Vers 28 °C, les larves de la mite des vêtements se développent au mieux. Un carton rangé contre une chaudière ou un radiateur est donc mal placé. Un **traitement contre les mites** réussit mieux quand ces piles tièdes ont d’abord été démontées.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Élancourt (78990) : quatre phases d’un chantier propre',
    etapes: [
      { t: 'Le relevé de terrain', x: 'Vous photographiez l’insecte, le dégât et le lieu. Nous identifions l’espèce et vous annonçons le coût : **dès 120 € TTC** pour une pièce. Un pavillon entier, avec garage et comble, ou un local commercial fait l’objet d’un devis ([nos tarifs contre les mites](/tarifs/mites)).' },
      { t: 'La fouille', x: 'Le technicien ouvre les piles, une par une, sans les disperser. Il regarde sous les tapis, derrière les meubles encastrés, dans les sacs entamés. Chaque élément suspect est emballé à l’endroit même où il a été trouvé, pour ne rien semer dans le couloir.' },
      { t: 'L’évacuation et le traitement', x: 'Denrées perdues : sac noué, poubelle extérieure. Textiles à sauver : machine à chaud, pressing ou **froid**. Mobilier et sols : **aspiration**, puis **vapeur sèche** si la matière le permet. Fentes occupées : **insecticide** en application localisée. Rien sur la nourriture, rien sur les vêtements, rien sur le couchage.' },
      { t: 'La remise en état', x: 'Vous rangez dans des contenants fermés, en laissant de côté ce qui ne sert plus. Un piège à phéromones contrôle les vols pendant les semaines suivantes. La **garantie** est d’un an, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Élancourt (78990) : cinq tas à démonter',
    cas: [
      { t: 'Le tapis passé du salon au garage', x: 'Cas type d’un tapis jugé abîmé, roulé puis mis de côté. Deux saisons plus tard, une chaise garnie de feutre et un plaid voisin sont touchés à leur tour. Nous isolons les trois pièces, décidons de leur sort avec vous, puis traitons le sol et les angles du garage.' },
      { t: 'Le grand sac de croquettes', x: 'Imaginons un sac de quinze kilos entamé depuis le début de l’été. Des fils relient les croquettes du fond. On ne le transvase pas : on le jette, on aspire l’emplacement, on assainit l’étagère et l’on repart sur un bac rigide fermé.' },
      { t: 'La chambre d’amis des Petits Prés', x: 'Une pièce qui sert de vestiaire, de lingerie et de réserve de jouets. Les papillons dorés y sont chez eux. Dans cette situation type, l’ordre compte : textile suspect emballé, meuble vidé, plinthes et dessous de lit traités, puis retour des seules affaires propres.' },
      { t: 'Les cartons du dernier déménagement', x: 'À la Clef de Saint-Pierre, supposons quatre cartons jamais ouverts et un manteau de laine dans l’un d’eux. Nous les ouvrons au garage, pas dans le dressing. Trois sont sains, le quatrième explique les trous découverts dans l’armoire.' },
      { t: 'L’arrière-boutique d’un commerce', x: 'Un stock de fruits secs, des emballages vides, un rayonnage collé au mur. Un exterminateur commence par dégager ce mur. Une fois les lots séparés et les fentes assainies, l’accès libre derrière les étagères permet au commerçant de surveiller lui-même.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Élancourt : qui paie pour l’évacuation du foyer ?',
    paras: [
      'Celui dont les affaires sont infestées, en règle générale. Un paquet, un tapis, un sac de graines appartiennent à l’occupant, et le **traitement** du logement suit la même logique. Avec près de deux tiers de ménages propriétaires à Élancourt, la question ne se pose d’ailleurs qu’à une partie des lecteurs.',
      'Pour un **locataire** qui trouve des cocons en arrivant, le raisonnement change. La loi du 6 juillet 1989, à l’article 6, exige un logement remis exempt de nuisibles et de parasites, et service-public.fr classe leur absence parmi les critères du logement décent. Ne commencez pas le nettoyage avant d’avoir des photos datées. Un courrier au bailleur fixe ensuite la date de votre constat.',
      'Dans une résidence du plateau, un local commun encombré d’objets abandonnés concerne le **syndic**. La désinsectisation de ces parties entre dans les charges récupérables. Nous indiquons dans l’attestation l’emplacement du foyer. Les cas particuliers sont expliqués dans [nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour un traitement des mites à Élancourt ?', a: 'Une pièce seule est traitée **dès 120 € TTC**. Pour un pavillon avec garage, le nombre d’espaces et de textiles compte davantage que la surface : le devis, gratuit, se fait sur photos ([détail des tarifs](/tarifs/mites)).' },
    { q: 'J’ai mis mon tapis troué au garage, ai-je bien fait ?', a: 'Il fallait l’emballer d’abord. À l’air libre, il peut nourrir des larves qui passeront à autre chose. Enfermez-le maintenant, sans le secouer, dans une bâche ou un sac bien clos, et inspectez ce qui l’entourait. Nous vous dirons ensuite s’il peut être récupéré.' },
    { q: 'Mon pavillon de la Villedieu a été agrandi : les mites peuvent-elles se cacher dans l’ancienne cloison ?', a: 'Une larve de mite alimentaire en quête d’un angle peut s’y glisser si une fente communique avec la cuisine. Elle n’y mange pas : sa nourriture est ailleurs. Nous traitons donc le paquet d’abord, la fente ensuite.' },
    { q: 'Les bois de la colline d’Élancourt envoient-ils des mites dans les maisons ?', a: 'Rien ne permet de le penser. Un papillon venu du jardin et posé sur une vitre n’est pas forcément une mite. Pour en être sûr, comparez le vôtre avec notre outil [identifier un nuisible](/identifier-nuisible).' },
    { q: 'J’habite une résidence des Sept Mares : où jeter les aliments infestés ?', a: 'Dans un sac fermé par un nœud, directement au conteneur, le jour où vous les trouvez. Ne les laissez pas sur la loggia ni dans une poubelle de cuisine ouverte. Ce trajet court évite que des larves sortent du sac entre-temps.' },
    { q: 'Mon garage aux Coudrays abrite des croquettes et des vêtements : lesquels risquent le plus ?', a: 'Les deux, mais pas des mêmes insectes. Les croquettes intéressent la mite alimentaire, les vêtements de laine ou de plumes intéressent la mite des vêtements. Séparez-les, enfermez les premières dans un bac rigide et lavez les seconds avant de les remettre en housse.' },
    { q: 'Je viens d’emménager à la Clef de Saint-Pierre, faut-il contrôler tous les cartons ?', a: 'Commencez par ceux qui contiennent des denrées, de la laine, des plumes ou du feutre. Un carton de vaisselle ne nourrit pas une mite. Ouvrez-les à la lumière et rangez leur contenu au fur et à mesure, sans créer une nouvelle pile.' },
    { q: 'Un logement étudiant peut-il garder des mites après le départ du locataire ?', a: 'Oui, sous forme de cocons dans les trous d’étagère ou les charnières. Un studio vide est l’occasion d’aspirer ces endroits et de les traiter. Le bailleur y gagne une remise de clés sans contestation.' },
    { q: 'Donner des vêtements qui ont côtoyé des mites, est-ce possible ?', a: 'Pas avant de les avoir lavés à chaud, nettoyés à sec ou congelés selon leur étiquette. Un don non traité déplace l’infestation chez quelqu’un d’autre. Après ce traitement, ils peuvent repartir sans arrière-pensée.' },
    { q: 'Comment transporter un vêtement infesté jusqu’au pressing ?', a: 'Dans un sac étanche fermé dans la pièce où il se trouve, et non au bout du bras à travers la maison. Prévenez le professionnel du pressing. Au retour, le vêtement ne retrouve l’armoire qu’après le traitement de celle-ci.' },
    { q: 'Que deviennent les larves si je vide seulement le placard ?', a: 'Celles qui avaient fini de manger sont peut-être déjà parties vers un angle du plafond. Elles donneront des papillons malgré le placard vide. L’aspiration des fentes et la surveillance des semaines suivantes complètent le tri.' },
    { q: 'Mes farines sont dans des boîtes en plastique souple, cela suffit-il ?', a: 'Une paroi mince et un couvercle posé retiennent mal les insectes. Préférez le verre ou une boîte épaisse munie d’un joint. L’intérêt est double : rien n’entre, et si une denrée était déjà touchée, rien ne sort.' },
    { q: 'Puis-je consommer un paquet voisin de celui qui était infesté ?', a: 'Oui, s’il est étanche ou si l’examen ne montre ni fil, ni grumeau, ni larve. La mite alimentaire ne transmet pas de maladie connue. En cas de doute sur un sachet entamé, mieux vaut s’en séparer. Pour une allergie, voyez votre médecin.' },
    { q: 'Les mites des vêtements vivent-elles dans un matelas ?', a: 'Elles s’intéressent à la laine, aux plumes et au feutre qu’il peut contenir, surtout aux endroits peu dérangés. Si vous avez des piqûres, pensez à un autre insecte, car les mites n’en font aucune. On ne pulvérise pas d’insecticide sur un matelas.' },
    { q: 'Le froid du garage en janvier tue-t-il les larves ?', a: 'N’y comptez pas. Le repère sérieux est **deux semaines au moins entre −18 et −20 °C**, d’après English Heritage. Un garage francilien n’offre ni cette température ni cette régularité. Un congélateur et un sac étanche, si.' },
    { q: 'Des boules antimites étaient dans un carton : puis-je les laisser ?', a: 'Retirez-les. Celles au **paradichlorobenzène** ne sont plus autorisées comme biocide dans l’Union européenne depuis 2008, et aucune boule ne vide un foyer installé. Un textile lavé et enfermé est mieux protégé.' },
    { q: 'Le piège que j’ai acheté et posé est plein : est-ce bon signe ?', a: 'C’est surtout le signe que le foyer fonctionne. Il a capturé des **mâles**, les femelles continuent de pondre. Gardez-le comme indication et cherchez la source dans un rayon proche, ou confiez-nous cette recherche.' },
    { q: 'Combien de temps dure une intervention ?', a: 'Elle dépend du volume à ouvrir : une cuisine rangée va plus vite qu’un garage plein. Nous estimons la durée du traitement avec le devis, après avoir vu les photos. Dégager les accès à l’avance nous fait gagner un temps précieux.' },
    { q: 'Dans quelles villes voisines d’Élancourt traitez-vous les mites ?', a: 'À [Maurepas](/mites/maurepas), à [Plaisir](/mites/plaisir) et à [Trappes](/mites/trappes), ainsi qu’à La Verrière et au Mesnil-Saint-Denis. Notre page [service mites](/services/mites) décrit la démarche valable partout.' },
    { q: 'Que préparer avant de vous appeler ?', a: 'Une photo de l’insecte et la réponse à une question simple : qu’avez-vous changé de place ces derniers mois ? Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp, un **exterminateur** partira de cette réponse.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Élancourt', 'colline artificielle, village, plateau, Clef de Saint-Pierre, quartiers, communes limitrophes'),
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
      titre: 'Se débarrasser des mites à Élancourt (78990) : déblayer pour de bon, en 7 points',
      points: [
        '**Déplacer n’est pas éliminer** : un tapis au garage reste un foyer.',
        '**Deux terrains** : le grain et la farine d’un côté, la laine et la plume de l’autre.',
        '**Emballer sur place** : le sac se ferme là où l’on trouve la trace.',
        '**Une décision par objet** : jeter, laver, congeler ou traiter.',
        '**Prix de départ** : 120 € TTC pour une pièce, devis gratuit pour un pavillon ([tarifs](/tarifs/mites)).',
        '**Produit** : dans les fentes seulement, par un technicien certifié.',
        '**Urgence** : appel possible 7j/7, sans supplément, et garantie d’un an.',
      ],
    },
    barometre: 'Chaque valeur citée renvoie à un document consultable, répertorié en fin de page. À lire également : [les mites alimentaires en cuisine, causes et solutions](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, comment elles s’installent](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Au moment de démonter une pile, vous tomberez peut-être sur un tout autre insecte. Notre page [identifier un nuisible](/identifier-nuisible) vous évitera de le prendre pour une mite.',
    methodes: {
      titre: 'Quelle méthode pour l’élimination des mites dans un logement d’Élancourt ?',
      intro: 'Sur un chantier, la pelle ne remplace pas le balai. Selon ce que l’on retire, un tas, une trace ou un œuf, l’outil du traitement change.',
      items: [
        { t: 'Le tri, pour le gros du volume', x: 'Premier temps du traitement, il enlève ce qu’aucun produit n’atteindrait : la denrée et le lainage infestés. C’est la phase la plus efficace, à condition que rien ne soit simplement poussé dans la pièce voisine.' },
        { t: 'L’aspirateur, pour les restes', x: 'Une fois la place nette, il récupère œufs, étuis et cocons dans les rainures, les plinthes et les gonds. Son contenu suit le même chemin que les denrées, dehors et sans attendre.' },
        { t: 'La vapeur, pour les surfaces', x: 'Une buse très chaude et presque sèche traite tablettes, sols et tissus d’ameublement résistants. Son action se limite à la zone chauffée, d’où un passage lent et sans oubli.' },
        { t: 'Le froid, pour ce que l’on veut garder', x: 'Bonnet de cachemire, étole, jouet en feutre : l’objet est emballé, congelé plusieurs semaines, puis ramené doucement à température ambiante avant l’ouverture.' },
        { t: 'L’insecticide et le piège, pour finir', x: 'Le premier se loge dans les interstices habités, quand c’est justifié. Le second reste en veille et signale les mâles restants. Aucun de ces deux traitements ne dispense de l’évacuation.' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à une société de désinsectisation à Élancourt : six apports concrets contre les mites',
      items: [
        { t: 'Un avis avant le tri', x: 'Vous n’ouvrez pas toutes vos armoires au hasard : la photo nous dit par quelle pile débuter.' },
        { t: 'Un prix sans surprise', x: 'Dès 120 € TTC la pièce, identique le samedi, le dimanche et en soirée.' },
        { t: 'Une aide pour décider', x: 'Garder, laver, congeler, jeter : le technicien propose un traitement pour chaque objet, la décision vous appartient.' },
        { t: 'Des annexes prises au sérieux', x: 'Garage, abri, comble et cave sont visités avec le même soin que la cuisine.' },
        { t: 'Un passage discret', x: 'Véhicule banalisé sur simple demande, ce que l’on apprécie dans un lotissement où tout le monde se connaît.' },
        { t: 'Une trace écrite', x: 'Attestation pour un bailleur, un syndic ou un contrôle, et garantie d’un an sur le traitement.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Élancourt : préparer le chantier sans étaler les mites',
      faire: [
        'Laisser chaque objet suspect **à sa place** tant qu’il n’est pas emballé.',
        'Avoir sous la main des **sacs solides** et de quoi les fermer.',
        'Photographier la **pile** telle qu’elle est, puis l’insecte.',
        'Dégager un **passage** jusqu’au fond du garage ou du cellier.',
        'Lister ce qui a **changé de pièce** depuis un an.',
      ],
      eviter: [
        'Descendre les lainages troués au **sous-sol** pour ne plus les voir.',
        'Secouer un plaid dans la **cage d’escalier** ou le couloir.',
        'Transvaser un **fond de paquet** douteux dans un bocal propre.',
        'Vider une **bombe insecticide** dans un garage encombré.',
        'Vendre ou donner un **meuble garni** avant de l’avoir vérifié.',
      ],
      note: 'Votre pile contient de la laine abîmée mais aucune soie ? Lisez [l’article consacré aux anthrènes](/blog/anthrenes-origine-traitement), leurs dégâts se ressemblent.',
    },
    tarifsIntro: 'Pour un traitement à Élancourt, le prix dépend du nombre d’espaces à ouvrir plus que des mètres carrés. Une cuisine, une penderie ou un pavillon avec garage : le chiffrage est gratuit et vous l’avez avant notre départ.',
    garantie: {
      titre: 'Garantie d’un an à Élancourt : si une pile oubliée relance les mites',
      paras: [
        'Un papillon tardif ne remet pas tout en cause. Il était en cocon pendant notre visite et ne trouvera plus rien à offrir à ses larves. Relevez l’endroit, laissez le traitement et le piège travailler.',
        'Si des fils, des trous ou des larves réapparaissent, c’est qu’une réserve nous a échappé ou qu’une nouvelle est arrivée. Écrivez-nous. Nous revenons chercher, et traitons de nouveau si besoin, durant **les douze mois** qui suivent l’intervention.',
      ],
    },
    pros: {
      titre: 'Commerces, entrepôts, équipements d’Élancourt : les mites dans les stocks',
      intro: 'Zone d’activités de la Clef de Saint-Pierre, commerces des Sept Mares, équipements collectifs : partout où l’on stocke, un lot immobile peut devenir un foyer. Voir notre offre [professionnels](/professionnels).',
      items: [
        { t: 'Entrepôts et logistique', x: 'Une palette de denrées sèches qui attend au fond d’un rack mérite un contrôle. Nous repérons les lots atteints, les isolons avec vos équipes et assainissons l’emplacement vide.' },
        { t: 'Restauration collective et commerces alimentaires', x: 'Le règlement (CE) n° 852/2004 impose de prévenir la présence de nuisibles. Notre visite porte sur la réserve, les bacs, les dessous d’étagères, et se conclut par un écrit.' },
        { t: 'Associations et salles de spectacle', x: 'Costumes, rideaux et instruments garnis de feutre passent de longs mois sans bouger. Tri, froid et vapeur se combinent selon la matière, sur devis.' },
        { t: 'Hôtel et logements meublés', x: 'Un plaid, une moquette ou un placard de kitchenette se contrôle entre deux séjours, y compris le dimanche, au même tarif.' },
      ],
    },
    prevention: {
      titre: 'Ne plus laisser monter le tas : cinq habitudes contre les mites',
      items: [
        { t: 'Une sortie pour une entrée', x: 'Quand un sac de graines ou de farine arrive, l’ancien doit être fini ou jeté. Deux paquets entamés se surveillent mal.' },
        { t: 'Un contenant pour chaque réserve', x: 'Verre, métal ou plastique épais à joint. Le carton d’origine finit au recyclage, pas sur l’étagère.' },
        { t: 'Un lavage avant tout rangement', x: 'La transpiration attire les larves. Un lainage propre, sec et enfermé dans une housse ne craint plus grand-chose.' },
        { t: 'Un objet, un nom, une date', x: 'Écrivez sur le carton son contenu et le jour du rangement. Celui que personne n’a ouvert depuis deux ans est le premier à vérifier.' },
        { t: 'Un déblayage par an', x: 'Garage, abri, comble : sortez les textiles, retirez les nids vides hors période de nidification, passez l’aspirateur dans les angles.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Élancourt (78990) : un appel avant de tout déplacer',
      paras: [
        'Vous venez de découvrir des larves dans la réserve, un canapé envahi, un commerce qui ouvre demain ? Avant de tout transporter dehors, téléphonez. En **urgence**, le premier conseil tient en deux mots, fermer sur place, avant de déménager quoi que ce soit.',
        'Le **07 68 07 72 19** est ouvert tous les jours, comme WhatsApp. L’**exterminateur de mites** fixe avec vous le prix du traitement et le rendez-vous à Élancourt, week-end compris.',
      ],
    },
    mairieNote: 'La **mairie d’Élancourt** n’évacue pas les textiles ou les denrées infestés d’un logement. L’affaire se règle avec le **propriétaire** ou le **syndic**, et ne concerne les services d’hygiène que si l’ensemble d’un bâtiment est en cause.',
  },
}

export default fiche
