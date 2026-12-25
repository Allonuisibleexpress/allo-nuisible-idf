// Mites à Paris 19e (25/12/2026). Angle : gamelles, graines et nids (les animaux du foyer et du parc), et la résidence qui agit ensemble.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-19.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75119', 'Paris 19e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Les croquettes du chat, les graines de la perruche, le nid vide sous la gouttière : à Paris 19e, une infestation de mites peut démarrer loin du placard à farine. Nous cherchons du côté des animaux, des provisions et des lainages, puis nous traitons, logement par logement ou avec toute la résidence.',
  societe: {
    titre: 'Mites à Paris 19e (75019) : la société de désinsectisation qui regarde aussi la gamelle',
    paras: [
      'Vous avez tout vérifié : farine, riz, biscuits. Et la réserve de **croquettes** ? L’université du Kentucky range la nourriture pour animaux et les **graines pour oiseaux** parmi les aliments de la mite alimentaire. Un sac roulé sur lui-même au bas d’un placard, un silo jamais vidé jusqu’au fond : voilà des foyers auxquels on pense en dernier. Dans un arrondissement de familles, de résidences et de parcs, c’est par là que nous ouvrons l’enquête.',
      'Les oiseaux jouent aussi un rôle pour l’autre mite, celle des vêtements. Un **nid abandonné** contient des plumes, et la larve de Tineola se nourrit de plumes autant que de laine. Entre une corniche et une chambre, la distance est courte. Deux espèces, deux menus, et parfois un même point de départ : l’animal. Notre **société de désinsectisation** les distingue avant tout traitement.',
      'L’équipe, certifiée **Certibiocide**, rejoint le 19e depuis **Saint-Maurice**, sept jours sur sept, au même prix le soir et le week-end. Et si c’est votre compagnon à quatre pattes qui se gratte, l’insecte en cause est tout autre : direction la page [puces à Paris 19e](/puces/paris-19).',
    ],
  },
  chiffres: [
    { valeur: '40 à 50', texte: 'œufs seulement par mite des vêtements, mais un cycle d’un mois à deux ans, caché dans la laine ou les plumes.', source: UKY_609 },
    { valeur: '178 691', texte: 'habitants dans le 19e, plus de 26 000 par km² : grands ensembles, immeubles anciens et villas se partagent le terrain.', source: GEO },
    { valeur: '20 °C', texte: 'environ, et le papillon de la mite alimentaire peut émerger : un appartement chauffé lui convient en janvier.', source: WIKI_PLODIA },
    { valeur: '300 œufs', texte: 'au plus pour une femelle de mite alimentaire, 100 au moins : un fond de sac de croquettes suffit à les accueillir.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites dans le 19e : tours, villas, canal, le terrain change et la recherche aussi',
    intro: 'La Villette, Pont-de-Flandre, Amérique, Combat : quatre quartiers, quatre façons d’habiter. Voici, pour cinq lieux connus, la première question que nous posons.',
    zones: [
      {
        nom: 'Les Orgues de Flandre : combien de logements sont touchés ?',
        texte: 'Le long de l’**avenue de Flandre**, de grands ensembles réunissent un très grand nombre de cuisines. Quand une locataire signale des papillons, nous demandons si la gardienne en a entendu parler ailleurs. Un cas isolé se règle par le traitement d’un seul appartement. Trois cas sur la même colonne changent l’échelle : mieux vaut une visite groupée, avec le **bailleur**, qu’une série de traitements dispersés.',
        photo: photoVille('paris-19', 'orgues-de-flandre.jpg', 'Les tours des Orgues de Flandre vues depuis les hauteurs des Buttes-Chaumont', 'Les **Orgues de Flandre** : si plusieurs logements voient voler des mites, une action commune évite les retours.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Orgues_Flandre_vus_depuis_Belv%C3%A9d%C3%A8re_Buttes_Chaumont_Paris_2.jpg'),
      },
      {
        nom: 'La Mouzaïa et ses villas : que trouve-t-on sous le toit ?',
        texte: 'Dans le quartier de la **Mouzaïa**, les ruelles pavées comme la **villa du Progrès** alignent de petites maisons à jardin. Un toit, une remise, une mangeoire : tout ce qui manque à une tour se trouve ici. Nous vérifions les combles et les anciens nids pour la laine, l’abri et la réserve de graines pour la cuisine.',
        photo: photoVille('paris-19', 'villa-du-progres.jpg', 'La ruelle pavée de la villa du Progrès, ses grilles, ses maisons et ses jardins, dans le quartier de la Mouzaïa', 'La **villa du Progrès**, à la Mouzaïa : une réserve de graines pour oiseaux ou un nid vide peuvent être à l’origine des mites.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1200540_Paris_XIX_villa_du_Progr%C3%A8s_rwk.jpg'),
      },
      {
        nom: 'La place des Fêtes : où rangez-vous le marché ?',
        texte: 'Tours, dalle, marché et parkings composent la **place des Fêtes**. On peut y remplir son cabas de semoule, de lentilles et d’amandes à deux pas de l’ascenseur. Notre question porte sur l’étape suivante : le sachet reste-t-il en papier, ou change-t-il de contenant ? La réponse nous indique déjà par quelle étagère commencer.',
        photo: photoVille('paris-19', 'place-des-fetes.jpg', 'Les tours d’habitation de la place des Fêtes', 'La **place des Fêtes** : dans une tour, un sachet de marché laissé ouvert peut nourrir une génération entière de mites alimentaires.', 'DXR', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_des_F%C3%AAtes,_Paris_19e_20140427_1.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq et le bassin : à terre ou à bord ?',
        texte: 'Le **canal de l’Ourcq** et le **bassin de la Villette** voient se côtoyer immeubles, résidences et péniches. À bord, chaque coffre sert de rangement, et les couvertures dorment sous les banquettes. Les mites n’y sont pas plus fortes qu’ailleurs, mais les recoins y sont étroits : nous prévoyons des embouts fins et davantage de temps pour le traitement, le tout annoncé dans le devis.',
        photo: photoVille('paris-19', 'canal-de-l-ourcq.jpg', 'Le canal de l’Ourcq bordé d’arbres, de bateaux amarrés et d’immeubles', 'Le **canal de l’Ourcq** : sur un bateau comme dans un appartement, un coffre fermé peut cacher des lainages mangés par les mites.', 'Heidi Meudt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_Paris_July_2026_01.jpg'),
      },
      {
        nom: 'Les Buttes-Chaumont et Combat : qui niche à la fenêtre ?',
        texte: 'Le **parc des Buttes-Chaumont**, ouvert en **1867**, offre aux oiseaux des arbres, un lac et des falaises. Les immeubles d’en face leur offrent des corniches et des conduits. Si un nid est installé près de votre fenêtre, et que des pulls s’abîment dans la pièce, le lien mérite d’être examiné. Nous n’enlevons rien tant que des oiseaux l’occupent.',
        photo: photoVille('paris-19', 'buttes-chaumont.jpg', 'Le lac et les pins du parc des Buttes-Chaumont vus depuis un point haut', 'Le **parc des Buttes-Chaumont** : les plumes d’un nid délaissé, sur un immeuble voisin, peuvent nourrir des mites des vêtements.', 'FreCha', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Buttes-Chaumont.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les mites à Paris 19e : deux papillons et leurs traces',
    intro: 'Montrez ces images aux enfants, ils sont bons observateurs. Demandez-leur où l’insecte s’est posé et s’il brillait : ces deux réponses valent un début de diagnostic.',
    items: [
      {
        nom: 'La mite des placards et des sacs de croquettes',
        texte: 'Un papillon étroit, aux ailes **grises puis rousses**, posé contre un mur de cuisine. Il s’agit de la **pyrale des fruits secs**. Regardez autour de la gamelle autant qu’au-dessus du plan de travail. Un adulte isolé peut être entré avec un paquet ; plusieurs adultes en quelques jours indiquent un élevage installé.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : aile grise à l’avant, rousse à l’arrière, posée près d’une réserve de nourriture sèche.' },
      },
      {
        nom: 'La même, retrouvée derrière le silo',
        texte: 'Déplacez le bac à croquettes : poussière, miettes, et parfois ce petit corps sec aux **ailes encore bicolores**. L’indice qui compte se trouve dessous ou à l’intérieur, sous forme de **toile**, de grains agglomérés et de larves claires, **12 à 14 mm** à maturité. Ce sont elles qui montent ensuite vers le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : derrière un bac de nourriture pour animaux, elle trahit un foyer tout proche.' },
      },
      {
        nom: 'La mite de la laine et des plumes',
        texte: 'Elle est **blonde**, sans dessin, et mesure moins d’un centimètre. Elle ne cherche ni votre assiette ni la lampe. Couette en plumes, coussin, gilet, tapis : ses larves y trouvent le même type de matière que dans un nid. Vous l’apercevrez au moment de changer la literie d’hiver ou d’ouvrir un coffre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : blonde et furtive, ses larves mangent aussi bien les plumes que la laine.' },
      },
      {
        nom: 'Ce que la larve laisse sur le tissu',
        texte: 'Passez le doigt : la zone attaquée accroche, comme rasée. Vous y verrez un **étui de soie** et des **grains** couleur du vêtement. S’il n’y a pas de soie, mais des dépouilles à poils bruns, l’anthrène est un meilleur candidat. Et si le trou est dans un jean, ce n’est ni l’un ni l’autre.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves** sur un lainage : trame mise à nu et grains sombres, à photographier de près.' },
      },
    ],
  },
  local: {
    titre: 'Gamelles, mangeoires, corniches : les portes d’entrée que l’on oublie dans le 19e',
    paras: [
      'Commençons par **le sac de croquettes**. Il est lourd, il dure, on le pose au sol et on le referme à moitié. Une larve y trouve un aliment sec, du calme et de l’obscurité. Quand le sac se termine, on verse le nouveau par-dessus les miettes, et le cycle repart. Si votre cuisine est irréprochable mais que des papillons persistent, soulevez ce sac avant de vider l’armoire à épices.',
      'Poursuivons avec **les oiseaux**. À l’intérieur, une cage signifie des graines, donc un aliment classé parmi les préférés de la mite alimentaire. À l’extérieur, une corniche peut signifier un nid, donc des plumes pour la mite des vêtements. Personne ne vous demande de renoncer à une perruche ni aux mésanges du balcon. Il s’agit de savoir où se trouve la réserve et dans quoi elle est gardée.',
      'Ajoutons **la vie en résidence**. Un hall, une gaine, un local commun relient des familles qui ne se connaissent pas toujours. Quelqu’un peut traiter sa cuisine trois fois pendant que le foyer se trouve deux portes plus loin. Une affichette, une date commune et des photos partagées avec le bailleur rendent le problème visible, et la visite suivante bien plus efficace. Le silence, lui, profite à l’insecte.',
      'Terminons par **la musique**, car le 19e a son conservatoire et sa Philharmonie. Un piano renferme du **feutre**, matière que la larve de Tineola mange comme la laine. Un instrument dont on ne joue plus réunit donc calme, ombre et nourriture. Si des notes sonnent bizarrement et que des peluches tombent du mécanisme, faites-le ouvrir par un professionnel et prévenez-nous si des larves y apparaissent.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Paris 19e (75019) : quatre rendez-vous avec le foyer',
    etapes: [
      { t: 'Le questionnaire du premier appel', x: 'Avez-vous un animal, une cage, une mangeoire, un nid visible ? D’où vient le dernier sac entamé ? Ces réponses, jointes à une photo, orientent la visite. Nous annonçons le coût du traitement : **dès 120 € TTC** pour une cuisine ou une penderie, devis gratuit pour davantage ([consulter les prix](/tarifs/mites)).' },
      { t: 'La tournée des réserves', x: 'Coin repas de l’animal, placards hauts et bas, cellier, coffre du balcon. Puis plumes et laine : couettes, coussins, tapis, manteaux. Chaque récipient est ouvert, chaque fond est regardé. Votre animal, lui, attend au calme dans une autre pièce.' },
      { t: 'L’élimination du foyer', x: 'Les denrées perdues sont ensachées. Les meubles sont **aspirés**, puis traités à la **vapeur sèche** ; les textiles fragiles sont réservés au **froid**. En cas de larves dispersées, un **insecticide** ciblé rejoint les fentes, à distance des gamelles, des couchages, du linge et des provisions.' },
      { t: 'La remise en route', x: 'Gamelles lavées, réserve transvasée, **pièges à phéromones** installés hors de portée des pattes. Vous nous signalez les captures ; si elles repartent, la **garantie d’un an** prévoit un retour si besoin. Le bailleur reçoit une attestation à votre demande.' },
    ],
  },
  cas: {
    titre: 'Cinq situations types pour un exterminateur de mites à Paris 19e',
    cas: [
      { t: 'Le chat accusé à tort', x: 'Situation type : des larves rampent près de la gamelle et l’on craint un parasite de l’animal. Une photo suffit à corriger le tir, ce sont des larves de pyrale sorties du sac de croquettes. L’animal n’est pas malade ; son repas change de boîte et le bas du placard est traité.' },
      { t: 'La colonne d’immeuble en alerte', x: 'Imaginons quatre logements superposés qui voient voler les mêmes papillons. Chacun trie de son côté, sans se parler. Une visite coordonnée le même après-midi permettrait de repérer la cuisine source, d’y concentrer le traitement et de poser des témoins chez les trois autres.' },
      { t: 'La couette en plumes du coffre', x: 'Sortie pour l’hiver, elle perd des plumes par de petits trous. Dans cet exemple, la larve a percé l’enveloppe pour atteindre le garnissage. La couette part au froid ou au pressing selon son étiquette, le coffre est aspiré, et l’on contrôle les pulls qui la recouvraient.' },
      { t: 'Le piano hérité d’un parent', x: 'Personne n’en joue, le couvercle est resté fermé. Des papillons dorés apparaissent au salon, alors que la penderie est saine. Nous regarderions l’envers du tapis placé dessous, puis le bas de l’instrument, en laissant la mécanique et ses feutres à un spécialiste du piano.' },
      { t: 'L’animalerie ou le rayon pour animaux', x: 'Cas imaginé d’un commerce : un lot de graines arrive contaminé et des papillons volent dans l’allée. Il faudrait isoler le lot, contrôler les voisins, nettoyer sous les rayonnages et traiter les fentes après la fermeture. Un relevé de pièges servirait ensuite de garde-fou.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur social, propriétaire, occupant : payer un traitement contre les mites dans le 19e',
    paras: [
      'Dans un logement social comme dans le privé, la question à se poser est celle de **l’origine**. Un sac de croquettes, un pull rangé sale, une boîte de céréales : le foyer dépend de l’occupant, et le traitement aussi, en principe.',
      'Des mites déjà présentes **à votre arrivée** relèvent en revanche du bailleur, qui doit remettre un logement exempt d’infestation d’espèces nuisibles et parasites (loi du 6 juillet 1989, article 6). Un logement envahi ne répond pas non plus aux critères de décence rappelés par service-public.fr. Signalez-le par écrit, avec la date et trois ou quatre photos parlantes.',
      'Reste le cas **collectif** : nid dans un conduit commun, plusieurs appartements d’une même colonne, local partagé. Le gestionnaire ou le syndic peut décider d’une désinsectisation des parties communes, dépense qui entre dans les charges récupérables. Notre rapport sert alors de base de discussion. Pour préparer votre courrier, lisez [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les croquettes de mon chien peuvent-elles attirer des mites dans mon appartement du 19e ?', a: 'Oui. La nourriture pour animaux figure parmi les aliments de la mite alimentaire. Regardez au fond du sac et sous le bac : fils, amas, larves claires. Un sac contaminé se ferme et sort du logement, sans être transvasé.' },
    { q: 'Mon animal risque-t-il quelque chose s’il a mangé des croquettes avec des larves ?', a: 'La mite alimentaire n’est pas connue pour transmettre une maladie. Arrêtez tout de même ce sac, lavez la gamelle et ouvrez-en un sain. Si votre animal présente un trouble, seul un vétérinaire peut vous répondre.' },
    { q: 'Je nourris des mésanges près des Buttes-Chaumont : où ranger les graines ?', a: 'Dans un récipient rigide à couvercle étanche, en petite quantité. Un sachet douteux passe **quatre jours au congélateur à −18 °C** avant usage. Évitez de garder l’hiver suivant ce qui reste de la saison passée.' },
    { q: 'Un pigeon a niché sur ma corniche : est-ce lié aux mites de ma penderie ?', a: 'C’est une hypothèse à vérifier, surtout si le nid est vide depuis quelque temps. Les plumes nourrissent la larve de la mite des vêtements. Le retrait se fait hors période de nidification, avec l’accord du syndic si la corniche est commune.' },
    { q: 'Mon immeuble des Orgues de Flandre a plusieurs cas de mites : comment s’organiser ?', a: 'Recensez les logements concernés et transmettez la liste au bailleur. Une même journée de visite permet de trouver la source au lieu de la déplacer. Nous proposons un devis global et un compte rendu par appartement.' },
    { q: 'À combien revient un traitement anti-mites à Paris 19e ?', a: 'Une pièce se traite **à partir de 120 € TTC**. Pour plusieurs pièces, une villa de la Mouzaïa, une péniche ou un groupe de logements, demandez un devis, il est gratuit ([tous les détails](/tarifs/mites)).' },
    { q: 'Pouvez-vous traiter une péniche du canal de l’Ourcq contre les mites ?', a: 'Oui, après quelques photos des coffres et de la cuisine de bord. Vapeur et produits se choisissent selon les matériaux et la ventilation. Prévenez-nous si des lainages ou des vivres sont rangés sous les banquettes.' },
    { q: 'Mon piano peut-il être mangé par les mites ?', a: 'Ses **feutres**, oui, puisque la larve de Tineola se nourrit de feutre comme de laine. Un instrument joué et entretenu est moins exposé. En cas de doute, faites contrôler la mécanique par un facteur de pianos pendant que nous nous occupons de la pièce.' },
    { q: 'J’ai deux enfants et un lapin : quel traitement choisir contre les mites ?', a: 'Dites-le dès l’appel. Le tri, l’aspiration, la vapeur sèche et le froid n’emploient aucun produit. Si un insecticide est utile dans une fente, le technicien indique le délai avant le retour des enfants et de l’animal dans la pièce.' },
    { q: 'Les achats en vrac favorisent-ils les mites alimentaires ?', a: 'Ni plus ni moins qu’un paquet fermé, à condition de les mettre aussitôt en bocal. C’est le sachet oublié qui pose problème. Achetez la quantité d’un mois et gardez une vue claire sur ce qui reste : un aliment vite consommé ne laisse guère le temps à une ponte d’aboutir.' },
    { q: 'Pourquoi voit-on des chenilles sur le mur de la cuisine ?', a: 'Ce sont des larves rassasiées. Elles quittent la nourriture pour filer un cocon en hauteur, à la jonction du mur et du plafond. Aspirez-les, puis cherchez en dessous : l’aliment atteint se trouve probablement dans la même pièce, au sol, dans un tiroir ou sur une étagère.' },
    { q: 'Une couette synthétique intéresse-t-elle les mites des vêtements ?', a: 'Non, pas son garnissage. Une couette en plumes ou en laine, si. Si vous n’êtes pas sûr de la composition, l’étiquette fait foi, et une couverture de laine posée dessus reste, elle, exposée.' },
    { q: 'Que faire d’une couverture de laine contenant des larves ?', a: 'L’enfermer dans un sac, puis choisir selon l’étiquette : lavage à chaud, sèche-linge, nettoyage à sec, ou **deux semaines au moins entre −18 et −20 °C**. Secouer la couverture par la fenêtre ne tue rien.' },
    { q: 'Est-il utile d’écraser tous les papillons que l’on voit ?', a: 'Cela soulage, sans plus. La femelle a peut-être déjà pondu, et d’autres adultes attendent dans leur cocon. L’université du Kentucky le dit clairement : il faut trouver et détruire l’aliment infesté.' },
    { q: 'Les pièges à phéromones sont-ils compatibles avec un chat ?', a: 'Ils se placent en hauteur ou derrière un meuble, car la plaque est collante. Rappelez-vous leur rôle : ils attrapent des mâles et servent à mesurer. Ils ne remplacent jamais le traitement du foyer.' },
    { q: 'Combien de temps une infestation de mites peut-elle passer inaperçue ?', a: 'Plusieurs semaines en cuisine, bien davantage dans une penderie. Le cycle de la mite des vêtements peut atteindre deux ans, sans adulte visible. D’où l’intérêt d’inspecter les lainages rangés avant qu’un trou n’apparaisse.' },
    { q: 'Faut-il laver tout le linge de la maison en cas de mites ?', a: 'Non, seulement les matières animales qui étaient dans la zone touchée. Coton et synthétique propres n’intéressent pas les larves. Concentrez vos machines sur la laine, la soie et les plumes lavables.' },
    { q: 'Mites, blattes, punaises : comment être sûr de ne pas me tromper ?', a: 'Une mite a des ailes et vole. Un insecte plat et rapide au sol évoque plutôt un [cafard](/cafards/paris-19), et des piqûres nocturnes orientent vers les [punaises de lit](/punaises-de-lit/paris-19). Notre comparatif des [deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) complète le tri.' },
    { q: 'Travaillez-vous de l’autre côté du périphérique, près du 19e ?', a: 'Oui, à [Pantin](/mites/pantin), [Aubervilliers](/mites/aubervilliers), [Les Lilas](/mites/les-lilas) et au [Pré-Saint-Gervais](/mites/le-pre-saint-gervais). Dans Paris, nous couvrons aussi les voisins immédiats : [10e](/mites/paris-10), [18e](/mites/paris-18) et [20e](/mites/paris-20). Tout est résumé sur la page [service mites](/services/mites).' },
    { q: 'Comment obtenir un devis gratuit contre les mites dans le 19e ?', a: 'Photographiez l’insecte, l’aliment ou le tissu, et dites-nous si vous avez un animal. Un message WhatsApp ou un appel au **07 68 07 72 19** suffit. Vous recevez le prix du traitement, puis vous décidez, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('19e arrondissement de Paris', 'quartiers, Buttes-Chaumont, Villette, canal de l’Ourcq, Philharmonie, communes limitrophes'),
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
      titre: 'Comment se débarrasser des mites à Paris 19e (75019) : sept points clés',
      points: [
        '**Vérifier la réserve de l’animal** en même temps que celle de la famille.',
        '**Regarder dehors** : un nid vide près d’une fenêtre peut nourrir des mites des vêtements.',
        '**En résidence**, prévenir le bailleur dès que deux logements sont concernés.',
        '**Prix d’appel** : 120 € TTC pour une pièce, devis gratuit pour un ensemble ([grille](/tarifs/mites)).',
        '**Traitement sans produit d’abord** : tri, aspiration, vapeur sèche, froid.',
        '**Insecticide** : dans les fentes seulement, loin des gamelles et des lits.',
        '**Urgence** : une réponse tous les jours, et une garantie d’un an après le passage.',
      ],
    },
    barometre: 'Nos chiffres viennent d’universités, d’organismes publics et d’encyclopédies, cités en fin de page. Pour savoir par où commencer dans les placards, consultez [mites alimentaires : que faire en cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Larve dans la gamelle, papillon au salon, trou dans la couette : comparez vos indices avec l’outil [identifier un nuisible](/identifier-nuisible), puis envoyez-nous la photo.',
    methodes: {
      titre: 'Traitement des mites dans un foyer avec enfants ou animaux : les options',
      intro: 'La présence d’un chien, d’une cage ou d’un nourrisson ne bloque rien, elle change l’ordre des outils. Voici celui que nous suivons.',
      items: [
        { t: 'D’abord, supprimer le garde-manger', x: 'Sac contaminé fermé et évacué, bac lavé, miettes aspirées sous le meuble. Les jeunes larves perdent leur nourriture ; restent les cocons, visés par les étapes suivantes.' },
        { t: 'Ensuite, l’aspirateur à buse fine', x: 'Il atteint les coulisses de tiroirs, les perçages et l’angle du plafond. Le contenu est jeté dehors aussitôt, dans un sac clos, pour ne rien laisser éclore dans la maison.' },
        { t: 'Puis la chaleur', x: 'La vapeur sèche convient au carrelage, aux joints, au panier de l’animal s’il la supporte, au tapis solide. Elle n’apporte aucun produit et permet de réutiliser la pièce rapidement.' },
        { t: 'Le froid, pour la plume et la laine fine', x: 'Coussins, couettes, bonnets, doudous en laine : emballés et congelés assez longtemps, ils sont débarrassés de leurs larves sans lavage agressif.' },
        { t: 'En dernier, le point d’insecticide', x: 'Nos techniciens certifiés le réservent aux fentes inaccessibles. Animal et enfants sortent de la pièce, y reviennent après le délai indiqué, et des pièges de surveillance confirment le résultat.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de choisir notre équipe contre les mites dans le 19e',
      items: [
        { t: 'Des questions que l’on ne vous a pas posées', x: 'Croquettes, cage, balcon, piano : l’origine se cache dans ces détails.' },
        { t: 'Un traitement pensé pour la famille', x: 'Âge des enfants, animaux, allergies signalées : nous en tenons compte avant de choisir l’outil.' },
        { t: 'Une expérience du collectif', x: 'Nous savons parler à un bailleur, préparer une affichette et caler une tournée de logements.' },
        { t: 'Le même tarif à toute heure', x: 'Un samedi matin ou un mercredi soir, le prix annoncé reste celui que vous payez.' },
        { t: 'Un avis franc sur le nid', x: 'S’il est habité, nous attendons. S’il est vide, nous vous disons qui peut l’enlever et quand.' },
        { t: 'Des documents utiles', x: 'Attestation, compte rendu, garantie d’un an, et un véhicule banalisé si vous le préférez.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien dans le 19e : cinq gestes, cinq pièges',
      faire: [
        'Fermer le **sac de croquettes** suspect et ouvrir un paquet neuf.',
        'Photographier la **gamelle**, le bac et ce qui se trouve dessous.',
        'Mettre les **coussins et couettes** abîmés sous housse étanche.',
        'Vérifier le **balcon** et les corniches, depuis l’intérieur, sans se pencher.',
        'Informer la **gardienne** ou le bailleur si un voisin a le même souci.',
      ],
      eviter: [
        'Vaporiser un insecticide près d’une **cage** ou d’un aquarium.',
        'Verser des croquettes neuves sur un **fond ancien**.',
        'Toucher un nid **encore occupé**.',
        'Battre un **tapis infesté** au-dessus des fenêtres du dessous.',
        'Mettre une **boule antimite** à portée d’un enfant ou d’un animal.',
      ],
      note: 'Des larves poilues sous le tapis ou près du nid ? Elles rappellent l’anthrène, un petit coléoptère. Voyez [comment le reconnaître et le traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Une cuisine en tour, une maison de la Mouzaïa ou un groupe d’appartements ne se chiffrent pas de la même manière. Dites-nous combien de pièces et de logements sont concernés : le devis arrive avant toute visite.',
    garantie: {
      titre: 'Garantie anti-mites dans le 19e : un an pour vérifier que tout est rentré dans l’ordre',
      paras: [
        'Les premières semaines, un papillon tardif peut encore sortir d’un cocon. Il n’a pas de quoi se reproduire si les réserves sont closes. Relevez vos pièges à date régulière et envoyez-nous une photo : nous lisons les captures avec vous.',
        'Si de nouvelles larves apparaissent dans la zone traitée, nous repassons, si besoin, pendant **un an**. En résidence, la garantie s’applique aux logements visités ; un appartement qui n’a pas ouvert sa porte peut rester un point faible, et nous l’écrivons dans le rapport. Côté occupant, l’essentiel est simple : aliments et croquettes en boîte, laines et plumes propres avant rangement.',
      ],
    },
    pros: {
      titre: 'Commerces, salles et bailleurs du 19e : faire traiter des mites dans un lieu collectif',
      intro: 'De la Villette à la place des Fêtes, le 19e mêle lieux de spectacle, établissements scolaires et grands parcs de logements. Le devis tient compte de vos contraintes d’accueil.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Tournée planifiée, information des locataires, compte rendu par porte et synthèse pour l’immeuble. Une désinsectisation des communs peut s’y ajouter.' },
        { t: 'Restauration des quais et du parc', x: 'Contrôle des réserves de farine, de graines et de fruits secs, conformément au règlement (CE) n° 852/2004, avec un passage en dehors du service.' },
        { t: 'Salles de concert et écoles de musique', x: 'Rideaux, sièges, feutres, housses : nous traitons les locaux et laissons les instruments à leurs réparateurs, avec un planning partagé.' },
        { t: 'Commerces pour animaux', x: 'Rotation des sacs, examen des livraisons, nettoyage sous palettes et pièges relevés à intervalle fixe : la prévention coûte moins qu’un rappel de lot.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des mites dans le 19e : cinq gestes pour toute la maison',
      items: [
        { t: 'Un bac rigide pour l’animal', x: 'Couvercle étanche, lavage à chaque sac terminé. On ne complète pas, on remplace.' },
        { t: 'Des graines en petite dose', x: 'Une saison à la fois pour la mangeoire ou la cage, le surplus au froid s’il est suspect.' },
        { t: 'Un rendez-vous d’automne', x: 'Couettes, plaids et manteaux sortent, s’aèrent et se vérifient avant de servir, puis se lavent avant de repartir.' },
        { t: 'Une corniche surveillée', x: 'Faire retirer les nids vides quand la saison le permet prive les larves de plumes.' },
        { t: 'Un voisinage informé', x: 'Partager une photo dans le hall ou avec la gardienne aide à repérer tôt une cuisine touchée.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 19e (75019) : quand toute la famille s’inquiète',
      paras: [
        'Des larves dans la gamelle, sur le plan de travail ou dans la chambre d’un nourrisson : la scène est pénible, et nous la traitons comme une **urgence**. Retenez l’essentiel, l’insecte ne pique pas. Fermez l’aliment, éloignez l’animal, gardez un échantillon.',
        'Au **07 68 07 72 19**, un **exterminateur** vous écoute en semaine comme le dimanche. Il vous indique les premières mesures, chiffre le traitement et fixe la visite avec vous, sans majoration liée à l’heure ou au jour.',
      ],
    },
    mairieNote: 'La **mairie du 19e** ne prend pas en charge les mites d’un logement. Le **bailleur**, la **gardienne** ou le **syndic** sont vos premiers relais, en particulier dans un grand ensemble. Les services de la Ville interviennent sur un autre plan, celui de l’insalubrité d’un bâtiment.',
  },
}

export default fiche
