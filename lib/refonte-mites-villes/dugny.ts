// Mites à Dugny (25/12/2026). Angle : reconstruire. Une ville largement rebâtie après-guerre, des quartiers neufs : après les mites, on ne « range » pas, on remet la cuisine et la penderie debout dans l’ordre (déblayer, fondations, murs, toit, réception des travaux).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/dugny.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93030', 'Dugny')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Placards vidés, sacs-poubelle dans l’entrée, pulls entassés sur le lit : après une invasion de mites, il faut rebâtir. À Dugny, nous déblayons le foyer, nous traitons les murs et les meubles, puis nous vous aidons à remettre la maison en service, dans le bon ordre.',
  societe: {
    titre: 'Société de désinsectisation à Dugny (93440) : déblayer les mites, puis rebâtir les placards',
    paras: [
      'Cité-jardin, immeubles des années d’après-guerre, logements récents : à Dugny, chaque époque a eu son chantier. Remettre en état une cuisine envahie par les mites suit la même méthode : on dégage la place avant de poser quoi que ce soit de neuf. Ce qu’il faut dégager ici, c’est le paquet infesté, le tapis rongé, la toile de soie au fond du tiroir.',
      'Reste à savoir quelle pièce est sinistrée. Des papillons gris et cuivre près du four ? La **mite alimentaire** a pris le garde-manger. Un reflet doré dans la chambre, des mailles coupées ? La **mite des vêtements** occupe la penderie ou le dessous d’un tapis. Les deux chantiers n’ont en commun ni les matériaux, ni les outils, ni la durée. Notre **société de désinsectisation** les distingue sur simple photo.',
      'Selon l’Insee, **11 700 personnes** habitent Dugny. L’aéroport occupe environ la moitié du territoire et sépare le centre du quartier du **Pont-Yblon** : nous demandons donc toujours de quel côté vous vous trouvez. Nos techniciens **Certibiocide** arrivent de Saint-Maurice, y compris le soir, le samedi et le dimanche.',
    ],
  },
  chiffres: [
    { valeur: '11 700', texte: 'habitants à Dugny, répartis entre un quartier principal et le Pont-Yblon, de part et d’autre des pistes.', source: GEO },
    { valeur: '90,5 %', texte: 'des logements dugnysiens sont des appartements : la remise en état se joue dans des cuisines et des placards d’immeuble.', source: wiki('Dugny', 'habitat et logement') },
    { valeur: '30 à 300 jours', texte: 'pour le cycle de la mite alimentaire : reconstruire trop vite, sur un foyer encore actif, c’est recommencer.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au moins entre −18 et −20 °C pour assainir un lainage par le froid avant de le remettre dans une armoire neuve.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Dugny : cinq chantiers possibles, du centre au village des médias',
    intro: 'Cité-jardin d’avant-guerre, immeubles de l’après-guerre, logements livrés récemment : l’époque du bâtiment change la nature du chantier. Voici ce que nous trouvons logique d’examiner dans chaque secteur.',
    zones: [
      {
        nom: 'Le centre, le long de la RD 114',
        texte: 'Petits immeubles et maisons se suivent entre l’hôtel de ville et l’église, dans des rues qui finissent parfois en impasse. Une cuisine de ce secteur peut avoir connu plusieurs aménagements successifs : un meuble neuf posé devant une ancienne niche, un faux plafond, un coffrage de tuyau. **Le vide derrière le meuble** devient alors un refuge pour les cocons. Nous regardons derrière une plinthe ou un fond amovible quand il s’ouvre, plutôt que de traiter une façade.',
        photo: photoVille('dugny', 'hotel-de-ville.jpg', 'La façade blanche et le toit d’ardoise de l’hôtel de ville de Dugny', 'L’**hôtel de ville de Dugny** : dans les cuisines du centre, le vide derrière un meuble peut garder des cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Dugny_1.jpg'),
      },
      {
        nom: 'La cité-jardin de l’Eguillez',
        texte: 'Bâtie en **1932**, en brique, la cité-jardin entoure ses immeubles de verdure. Caves et logements y forment un ensemble. Un tapis de laine descendu « en attendant » dans un box peut suffire à entretenir des larves de mites des vêtements, et un simple aller-retour les remonte dans une chambre. Ici, le déblaiement commence par le bas. Le bailleur est informé si le foyer se trouve dans une partie collective.',
        photo: photoVille('dugny', 'eguillez.jpg', 'Une carte postale ancienne des immeubles à bon marché de l’Eguillez', 'La **cité de l’Eguillez** sur une carte ancienne : le tapis rangé en cave est le premier élément à déblayer contre les mites.', 'Scan Claude Shoshany', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:GODNEFF_500-_DUGNY_-_Les_HBM.JPG'),
      },
      {
        nom: 'Le Pont-Yblon, au-delà des pistes',
        texte: 'Séparé du reste de la ville par l’aéroport, le **Pont-Yblon** longe l’ancienne nationale 2. Qui fait de grosses courses pour éviter de ressortir se retrouve avec des sacs de riz, de farine et de croquettes à loger quelque part. Si vous êtes dans ce cas, la réserve est la première zone sinistrée à examiner, avant l’étagère quotidienne. Un grand sac ouvert se reconditionne en boîtes fermées ou se jette, sans demi-mesure.',
        photo: photoVille('dugny', 'pont-yblon-ancien.jpg', 'Une carte ancienne montre les immeubles blancs à terrasses du Pont-Yblon et de grands arbres', 'Le **Pont-Yblon** autrefois : loin du centre, une réserve de gros sacs mérite un contrôle avant le placard de tous les jours.', 'Scan Claude Shoshany', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:GODNEFF_264_-_DUGNY_-_Groupe_d%27habitations_%C3%A0_bon_march%C3%A9_du_Pont_Iblon.jpg'),
      },
      {
        nom: 'L’ancien village des médias',
        texte: 'Construit pour les Jeux de 2024 puis transformé en quartier de logements, ce secteur est l’un des plus récents de la commune. Le mur est neuf, la garde-robe non. Une infestation qui démarre là vient en principe de ce que l’on y a emporté : un carton de provisions, un canapé d’occasion, des couvertures de famille. Bonne nouvelle : dans une construction récente, **les refuges devraient être moins profonds**, et le technicien le vérifie pièce par pièce.',
        photo: photoVille('dugny', 'avenue-europe.jpg', 'Des bâtiments clairs à grandes baies le long de l’avenue de l’Europe, à Dugny', 'L’**avenue de l’Europe** : dans un logement neuf, les mites arrivent avec les cartons et les textiles, pas avec les murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Europe_-_Dugny_(FR93)_-_2024-09-22_-_3.jpg'),
      },
      {
        nom: 'La place Jean-Mermoz et les maisons',
        texte: 'Les maisons ne comptent que pour **7,8 %** des logements. Certaines, jumelées sous un toit de tuiles, disposent de lucarnes et de combles. Le toit fait partie du chantier : un nid déserté, coincé sous une tuile, contient des plumes qui nourrissent les larves de la mite des vêtements. Reconstruire la penderie sans regarder au-dessus reviendrait à repeindre sous une fuite.',
        photo: photoVille('dugny', 'place-jean-mermoz.jpg', 'Des maisons jumelles à toits rouges et lucarnes sur la place Jean-Mermoz', 'La **place Jean-Mermoz** : sous un toit de tuiles, un nid vide se retire avant de remettre la penderie en service.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Jean_Mermoz_-_Dugny_(FR93)_-_2022-08-10_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'État des lieux : reconnaître les mites à Dugny avant d’ouvrir le chantier',
    intro: 'Tout chantier débute par un relevé. Comparez l’aile, la taille, le lieu. Si votre insecte ne ressemble à aucun des quatre clichés, envoyez-le nous : l’identification ne vous engage à rien.',
    items: [
      {
        nom: 'Sinistre côté cuisine : l’adulte bicolore',
        texte: 'Moitié **grise**, moitié **cuivrée** : l’aile de la mite alimentaire semble peinte en deux couches. Le papillon n’endommage rien par lui-même, mais une seule femelle peut disperser **100 à 300 œufs**. Quand vous en voyez plusieurs par soirée, considérez que le chantier a commencé sans vous.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et son aile à deux tons : le signal qu’une denrée du logement est touchée.' },
      },
      {
        nom: 'Un reste sur la tablette',
        texte: 'Les corps secs s’accumulent dans les angles et sur les rebords. Relevez leur emplacement avant de les aspirer, il aide à situer le foyer. Cherchez à côté une **larve blanchâtre ou rosée**, un voile dans la semoule, un cocon accroché sous l’étagère du dessus : trois indices plus parlants que l’insecte lui-même.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, à relever avant le ménage : son emplacement aide à situer le foyer.' },
      },
      {
        nom: 'Sinistre côté penderie : l’adulte doré',
        texte: 'Uniformément **blond doré**, long de **7 à 10 mm**, cet insecte n’apprécie que la pénombre. Il ne se nourrit plus à ce stade. La femelle confie ses **40 à 50 œufs** à une matière animale, laine, soie, plume ou cuir. S’il s’échappe quand vous secouez un manteau, arrêtez de secouer et appelez.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée d’un bout à l’autre, se tient dans la pénombre des tissus de laine.' },
      },
      {
        nom: 'Les matériaux abîmés',
        texte: 'Une maille qui file, un feutre pelé, un col percé. Les larves, **blanc crème**, laissent derrière elles des tubes ou des plaques de soie et des déjections assorties au tissu. Un vêtement porté chaque semaine est rarement concerné. L’anthrène cause des pertes voisines, mais signe avec des mues velues.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine dégradé** : avant de réparer la pièce, il faut éteindre l’infestation autour d’elle.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une remise en état échoue, et les mites reviennent à Dugny',
    paras: [
      '**Parce que l’on range avant d’avoir dégagé.** Le placard est lavé, les paquets neufs sont rangés, et la source était dans le sac de croquettes de l’entrée. On croit la cuisine « réinfestée » ; en vérité, elle n’avait jamais été débarrassée. Le premier temps, celui du déblaiement, doit couvrir tout ce qui est sec et comestible, dans toutes les pièces.',
      '**Parce que les murs n’ont pas été traités.** Une larve de cuisine, une fois repue, quitte la denrée et grimpe dans un angle pour se transformer. Jeter le paquet n’atteint pas celles qui sont déjà parties. Fentes, trous de fixation, dessus de meubles, moulures : voilà la maçonnerie à reprendre, d’abord à l’aspirateur.',
      '**Parce que l’on a emménagé trop tôt.** Un lainage propre remis dans une armoire non inspectée redevient un repas. Chez la mite des vêtements, le cycle s’étend d’un mois à deux ans ; une penderie calme depuis trois semaines ne prouve rien. On laisse un piège témoin, on observe, puis on réinstalle les pièces fragiles.',
      '**Parce que l’on a oublié les annexes.** Cave, cellier, balcon, appartement d’à côté. À Dugny, où l’on vit surtout en immeuble et en location, une partie du chantier peut se trouver hors de chez vous. Il faut alors un autre maître d’ouvrage : le bailleur ou le syndic.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Dugny (93440) : les phases du chantier',
    etapes: [
      { t: 'Phase 1, le devis', x: 'Photos à l’appui, nous déterminons l’espèce et l’étendue des dégâts. Une pièce se traite **à partir de 120 € TTC**. Plusieurs pièces, une cave ou un local d’activité donnent lieu à un chiffrage gratuit, reçu avant que vous vous décidiez ([base de nos prix](/tarifs/mites)).' },
      { t: 'Phase 2, le déblaiement', x: 'Tout ce qui abrite des larves quitte la pièce dans un emballage fermé. Le technicien examine le reste : provisions, textiles, meubles, plafond. Rien de sain n’est jeté par principe, rien de douteux n’est gardé par espoir.' },
      { t: 'Phase 3, le gros œuvre', x: '**Aspiration** des refuges, **vapeur sèche** sur bois, joints et tapis solides, **froid** pour la laine fine, la plume et la soie. L’**insecticide** intervient en renfort, dans une fente ou derrière une plinthe. Vos aliments, votre linge et votre literie ne sont jamais traités.' },
      { t: 'Phase 4, la réception', x: 'Nous faisons le tour avec vous, nous plaçons des **pièges à phéromones** pour surveiller les mâles et nous fixons les règles de rangement. L’ouvrage est garanti **un an**, avec un nouveau passage si besoin, et une attestation si le bailleur l’exige.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Dugny : cinq remises en état, racontées comme des exemples',
    cas: [
      { t: 'Une cuisine à remonter de zéro', x: 'Prenons un appartement où chaque tablette est atteinte. Le ménage a duré un week-end, sans résultat. Dans ce cas type, nous repartirions des meubles nus : aspiration, vapeur, traitement des trous de taquets. Les denrées reviennent une par une, après contrôle, chacune dans sa boîte.' },
      { t: 'Le logement neuf et le canapé ancien', x: 'Murs blancs, parquet intact, et des mites dorées au bout de quelques mois. L’exemple est classique d’un siège garni de plumes ou recouvert de laine arrivé avec le déménagement. Le traitement porte sur le siège, le sol dessous, puis on vérifie la penderie avant de conclure.' },
      { t: 'La réserve pour six personnes', x: 'Imaginons une grande famille qui achète au kilo. Un sac de semoule se perce, les larves gagnent les paquets voisins. Nous conserverions ce qui est hermétique, éliminerions le reste, puis proposerions des contenants de taille moyenne, plus vite vidés, donc plus vite contrôlés.' },
      { t: 'Le box de cave partagé', x: 'Deux ménages y entreposent tapis, matelas et cartons. L’un voit des trous dans ses affaires. Scénario délicat, car il faut l’accord des deux. Nous examinons l’ensemble du box, chacun récupère ce qui est sain, et le gestionnaire reçoit une description écrite.' },
      { t: 'Le départ d’un locataire', x: 'Un bailleur découvre des toiles au plafond d’une cuisine vide. C’est, en fait, le moment idéal pour agir : pas de vaisselle, pas de provisions, pas d’occupant à déranger. Le traitement se fait d’un bloc et l’attestation rejoint le dossier du prochain bail.' },
    ],
  },
  quiPaie: {
    titre: 'Locataires de Dugny : qui finance la remise en état après des mites ?',
    paras: [
      'Avec **13,3 %** seulement de ménages propriétaires (Insee), la commune est une ville de locataires. Bonne raison de clarifier les responsabilités. Pour une infestation apparue en cours de bail, liée à des denrées ou à des textiles, c’est l’occupant qui commande et paie le traitement.',
      'La charge bascule quand le logement était infesté au départ. La **loi du 6 juillet 1989**, article 6, oblige à louer un bien décent et exempt de parasites. Les immeubles récents n’échappent pas à la règle. Relevez les cocons ou les ailes le jour de la remise des clés, faites-les inscrire sur l’état des lieux, confirmez par courrier.',
      'Pour une **cave commune**, un local de service ou une gaine, adressez-vous à l’organisme gestionnaire. Le coût de la désinsectisation peut être réparti dans les charges récupérables. Une attestation qui situe le foyer hors de votre logement pèse dans la discussion ; l’article [qui paie contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) explique comment formuler la demande.',
    ],
  },
  faq: [
    { q: 'J’ai tout jeté : comment remettre ma cuisine en service sans relancer les mites ?', a: 'Attendez que les fentes et les angles aient été aspirés et traités. Remettez ensuite les denrées une à une, contrôlées, dans des récipients rigides à joint. Gardez un placard vide quelques semaines si vous le pouvez : il montrera si un papillon sort encore.' },
    { q: 'Combien faut-il prévoir pour un traitement contre les mites à Dugny ?', a: 'Une pièce unique coûte **120 € TTC** au minimum. L’addition d’une cave, d’une seconde pièce ou d’un stock professionnel passe par un devis gratuit. Tous les paramètres figurent sur la page [tarifs des traitements contre les mites](/tarifs/mites).' },
    { q: 'Mon appartement de l’ancien village des médias est tout neuf : pourquoi ai-je des mites ?', a: 'Parce qu’elles voyagent dans les affaires. Un paquet de céréales, une couette de plumes, un fauteuil d’occasion suffisent. Un immeuble neuf ne constitue pas une protection, mais ses murs sans fissures facilitent la recherche.' },
    { q: 'J’habite au Pont-Yblon : venez-vous aussi de ce côté de l’aéroport ?', a: 'Oui, tout Dugny est desservi. Indiquez-nous simplement le quartier et le point d’accès, afin que le technicien ne fasse pas le tour des pistes pour rien. Le prix est le même des deux côtés.' },
    { q: 'Que faire du box de cave que je partage à l’Eguillez ?', a: 'Prévenez l’autre utilisateur, ne remontez rien, et prenez des photos des textiles. Les objets en laine, en feutre ou en plume se vérifient en premier. Si le foyer vient d’un local commun, le bailleur doit en être averti.' },
    { q: 'Les mites peuvent-elles venir du parc Georges-Valbon ?', a: 'Les papillons de plein air et les mites domestiques sont deux choses distinctes. Une mite s’installe dans un logement parce qu’elle y trouve à manger. Comparez votre insecte avec l’outil [identifier un nuisible](/identifier-nuisible) avant d’accuser les pelouses.' },
    { q: 'Mon bailleur doit-il traiter tout l’immeuble ?', a: 'Pas nécessairement. Il doit agir sur les parties communes atteintes et sur un logement loué déjà infesté. Pour le reste, une vérification logement par logement est plus juste qu’un traitement général. Notre attestation peut servir de point de départ.' },
    { q: 'Dans quel ordre laver, vider et traiter une penderie ?', a: 'Videz d’abord, sans secouer. Triez ensuite entre propre, à soigner et perdu. Faites nettoyer les textiles pendant que l’armoire vide est aspirée puis traitée. Ne remettez les lainages qu’une fois secs et le meuble déclaré net.' },
    { q: 'Comment reconnaître une fausse alerte ?', a: 'Un papillon unique, entré par la fenêtre et sans aile bicolore ni reflet doré, peut n’être qu’un visiteur. S’il n’y a ni soie, ni larve, ni dégât, surveillez une semaine. Au premier fil dans un paquet, l’alerte devient sérieuse.' },
    { q: 'Le gros sac de croquettes du chien peut-il lancer une infestation ?', a: 'Oui, c’est même un départ typique. Il reste ouvert, il dure, et il est rangé loin des regards. Préférez des sacs plus petits, conservés dans un bac à fermeture étanche, et videz le fond avant d’en verser un nouveau.' },
    { q: 'Vos techniciens déplacent-ils les meubles lourds ?', a: 'Dites-nous à l’avance ce qui est fixé ou très lourd. Une partie des refuges s’atteint avec un embout long, sans démontage. Si un meuble doit bouger, nous en parlons avec vous avant la visite.' },
    { q: 'Quelle est la place de l’insecticide dans vos chantiers ?', a: 'Celle d’un renfort. Tri, aspiration, vapeur et froid font l’essentiel quand le foyer est bien cerné. Le produit se limite à des points d’application étroits, par un titulaire du Certibiocide, après avoir vidé le meuble.' },
    { q: 'Un tapis de laine est rongé sur un bord : réparer ou jeter ?', a: 'Faites-le d’abord traiter, la réparation attendra. Un bord abîmé sur un tapis solide se récupère ; une trame coupée partout, non. Nous regardons les deux faces et vous donnons un avis franc, valeur sentimentale comprise.' },
    { q: 'Les boules de naphtaline ou de paradichlorobenzène sont-elles permises ?', a: 'Le paradichlorobenzène n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. N’utilisez pas d’anciens stocks retrouvés dans une armoire, quelle que soit leur étiquette. Un lainage propre sous housse close se passe de boules.' },
    { q: 'Est-ce que les mites de cuisine rendent malade ?', a: 'Aucune maladie transmise n’est connue, et elles ne piquent pas. Un aliment envahi ne se mange pas pour autant. Pour une personne allergique ou fragile, prenez conseil auprès d’un médecin, surtout si des textiles sont aussi concernés.' },
    { q: 'Peut-on dormir dans la chambre après le traitement ?', a: 'Après un travail à l’aspirateur ou à la vapeur, oui, une fois la pièce aérée. Si une fente a reçu un produit, un délai s’applique et le technicien vous le précise. Prévoyez éventuellement une autre pièce pour la nuit.' },
    { q: 'À partir de quand puis-je dire que c’est terminé ?', a: 'Quand les pièges restent vides et qu’aucune larve ne se montre sur la durée d’un cycle, soit typiquement une cinquantaine de jours pour la cuisine. Pour les vêtements, soyez plus patient : jusqu’à deux ans dans les cas extrêmes.' },
    { q: 'Mes trous de laine viennent-ils de mites ou d’anthrènes ?', a: 'Les deux insectes abîment les mêmes matières. La mite laisse de la soie, l’anthrène des peaux velues. Le dossier [origine et traitement des anthrènes](/blog/anthrenes-origine-traitement) montre la différence. Une photo rapprochée nous suffit.' },
    { q: 'Quelles communes proches de Dugny couvrez-vous ?', a: 'Nos pages voisines : [Le Bourget](/mites/le-bourget), [La Courneuve](/mites/la-courneuve), [Le Blanc-Mesnil](/mites/le-blanc-mesnil), [Stains](/mites/stains) et [Garges-lès-Gonesse](/mites/garges-les-gonesse). La démarche commune est présentée sur la page [traitement mites](/services/mites).' },
    { q: 'Comment obtenir un devis sans rendez-vous préalable ?', a: 'Envoyez trois ou quatre photos par WhatsApp, avec votre quartier et l’étage, ou appelez le **07 68 07 72 19**. Vous recevez notre avis et un montant, sans frais. Libre à vous ensuite de fixer une date.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Dugny', 'reconstruction, quartiers, aéroport, village des médias, logement'),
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
      titre: 'Se débarrasser des mites à Dugny (93440) : le chantier résumé en 7 points',
      points: [
        '**Relever** : quelle mite, quelle pièce, depuis quand.',
        '**Déblayer** : sortir le paquet, le tapis ou le nid qui nourrit les larves.',
        '**Assainir** : fentes, angles, plinthes, dessous de meubles.',
        '**Réinstaller** : denrées en boîtes à joint, lainages propres en housses.',
        '**Surveiller** : un piège compte les mâles, il n’élimine personne.',
        '**Financer** : 120 € TTC pour commencer, sur devis au-delà d’une pièce ([grille](/tarifs/mites)).',
        '**Être couvert** : garantie d’un an, urgence 7j/7 sans majoration.',
      ],
    },
    barometre: 'Nous citons nos sources pour que vous puissiez vérifier. Si vous aimez comprendre avant de rebâtir, commencez par [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) ou par [les mites des vêtements : prévention et traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un relevé faux entraîne un chantier inutile. Le traitement en dépend : en cas d’hésitation entre deux insectes, consultez [notre aide à l’identification](/identifier-nuisible), puis envoyez-nous votre meilleure photo.',
    methodes: {
      titre: 'Les corps de métier de l’élimination des mites',
      intro: 'Sur un chantier, chacun intervient à son tour. Voici les nôtres, et la raison pour laquelle ils ne sont pas interchangeables.',
      items: [
        { t: 'Le terrassier : l’aspirateur', x: 'Il prépare le terrain. Embout plat pour les fentes, brosse douce pour les tapis, passage au plafond. Ce qu’il récolte est mis dehors, dans un sac fermé.' },
        { t: 'Le chauffagiste : la vapeur sèche', x: 'Une chaleur élevée appliquée avec lenteur sur les matériaux qui la supportent. Elle détruit ce qu’elle touche et ne laisse pas d’odeur de produit.' },
        { t: 'Le frigoriste : le congélateur', x: 'Il soigne les pièces délicates, dans un sac étanche. Compter au moins quinze jours pour un lainage, quatre pour un petit paquet de graines.' },
        { t: 'Le maçon des fentes : l’insecticide', x: 'Un trait dans une jointure, un point derrière une plinthe. Il vient après les autres, jamais à leur place, et reste loin des plans de travail.' },
        { t: 'Le contrôleur : le piège', x: 'Il ne construit rien, il vérifie. Des captures nulles sur plusieurs semaines valent mieux qu’une impression de propreté.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Dugny : six engagements de chantier',
      items: [
        { t: 'Un relevé avant les travaux', x: 'Nous n’ouvrons pas un placard sans savoir quel insecte nous cherchons.' },
        { t: 'Un devis lisible', x: 'Une pièce, un prix de départ. Au-delà, chaque ligne vous est expliquée, et les horaires tardifs n’y ajoutent rien.' },
        { t: 'Un chantier propre', x: 'Les déchets infestés quittent la pièce emballés. Vous savez quelles surfaces ont reçu un traitement, et lesquelles non.' },
        { t: 'Un accompagnement au rangement', x: 'La remise en service compte autant que le traitement : quels contenants, quel ordre, quels textiles attendre.' },
        { t: 'Une présence sans enseigne', x: 'Si vous préférez éviter les questions du palier, demandez un véhicule neutre.' },
        { t: 'Une garantie sur l’ouvrage', x: 'Douze mois, et une attestation utilisable auprès du bailleur, du syndic ou d’un service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant le chantier : préparer votre logement dugnysien',
      faire: [
        'Dégager le **plan de travail** et le pied des meubles bas.',
        'Regrouper les **denrées sèches** de toutes les pièces au même endroit.',
        'Étiqueter les sacs : **sain, douteux, à jeter**.',
        'Repérer sur un croquis les **cocons du plafond**.',
        'Avertir le **bailleur** par écrit si une cave est concernée.',
      ],
      eviter: [
        'Commander une **cuisine neuve** avant d’avoir réglé l’infestation.',
        'Ranger les courses dans un meuble **pas encore traité**.',
        'Laver à grande eau des **panneaux qui gonflent**.',
        'Enfermer un lainage **sale** dans une housse neuve.',
        'Déposer un canapé infesté dans le **hall de l’immeuble**.',
      ],
      note: 'Des dépouilles poilues au lieu de fils de soie ? Le chantier change de nature : lisez la page sur [l’anthrène, l’autre mangeur de laine](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un chantier contre les mites se calcule à Dugny comme ailleurs : nombre de pièces, espèce en cause, quantité de textiles, accès aux annexes. L’adresse, au centre ou au Pont-Yblon, ne modifie rien.',
    garantie: {
      titre: 'Garantie anti-mites d’un an à Dugny : le service après chantier',
      paras: [
        'Tout ouvrage demande un peu de séchage. Les premières semaines, un papillon peut sortir d’un cocon oublié dans une moulure ; seul et sans suite, il ne remet pas l’ouvrage en cause.',
        'Si l’infestation repart, vous disposez d’une **année** pour nous rappeler. Nous reprenons le relevé, nous cherchons le point faible et nous traitons encore si besoin. De votre côté, maintenez les denrées sous joint et n’introduisez pas de textile d’occasion sans l’avoir contrôlé.',
      ],
    },
    pros: {
      titre: 'Entreprises et bailleurs de Dugny : remettre un local en service après des mites',
      intro: 'Sites aéronautiques, écoles, commerces, résidences récentes : une fermeture coûte plus qu’une inspection. Nous planifions les travaux avec vous, en soirée ou le week-end si nécessaire, sur devis ([espace professionnels](/professionnels)).',
      items: [
        { t: 'Bailleurs et gestionnaires', x: 'Traitement d’un logement entre deux locataires, d’une cave collective ou d’un local d’entretien, avec attestation pour le dossier.' },
        { t: 'Cantines et restaurants', x: 'Le règlement (CE) n° 852/2004 fait de la lutte contre les nuisibles une obligation. Contrôle des stocks secs, soins des étagères vides, surveillance par pièges.' },
        { t: 'Musées, ateliers, réserves textiles', x: 'Toiles, feutres, cuirs, garnitures de siège : le choix de la technique dépend de la matière et se décide avec le responsable des lieux.' },
        { t: 'Commerces alimentaires', x: 'Réserve, rayon vrac, retours : nous isolons les lots atteints, puis nous assainissons le mobilier avant le réassort.' },
      ],
    },
    prevention: {
      titre: 'Entretenir l’ouvrage : cinq gestes contre le retour des mites',
      items: [
        { t: 'Des fondations saines', x: 'Aucune denrée sèche ne reste dans son emballage ouvert. Boîte rigide, joint, date.' },
        { t: 'Des murs surveillés', x: 'Un coup d’œil au plafond de la cuisine de temps à autre. Un cocon retiré tôt évite une génération.' },
        { t: 'Une charpente propre', x: 'Lainages lavés ou nettoyés à sec, puis rangés dans une enveloppe close.' },
        { t: 'Des annexes vides', x: 'La cave n’est pas un dressing. Tapis, couvertures et feutres y restent seulement s’ils sont emballés hermétiquement.' },
        { t: 'Une porte bien tenue', x: 'Contrôler ce qui entre : achats en vrac, fauteuil donné, vêtements de seconde main.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Dugny : sécuriser d’abord, rebâtir ensuite',
      paras: [
        'Nourrisson dont le lait en poudre est touché, commerce qui doit rouvrir, collection de laine en danger : dans ces cas, on commence par sécuriser, au téléphone, ce qui peut l’être, puis on programme le traitement. L’**urgence** ne coûte pas plus cher, même un dimanche.',
        'Un seul numéro, **07 68 07 72 19**, et la messagerie WhatsApp pour les photos. L’**exterminateur** qui vous répond connaît les deux espèces et vous dit s’il faut isoler un sac, une étagère ou une pièce entière.',
      ],
    },
    mairieNote: 'La **mairie de Dugny** ne prend pas en charge les mites d’un appartement. Votre interlocuteur est le **bailleur** pour un logement loué, le **syndic** pour les communs d’une copropriété. Pour un logement qui se dégrade et met ses occupants en danger, le service municipal compétent peut être saisi.',
  },
}

export default fiche
