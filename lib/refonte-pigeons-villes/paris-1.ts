// Dépigeonnage à Paris 1er (26/12/2026). Angle : arcades et façades réglementées, protéger sans que cela se voie.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-1.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75101', 'Paris 1er Arrondissement')
const INSEE = { label: 'Insee, dossier complet, 1er arrondissement de Paris (75101), logements et hôtels', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75101' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Une arcade du 1er se regarde. Un pic mal posé aussi. Notre dépigeonnage à Paris 1er suit donc deux règles : l’oiseau ne doit plus pouvoir se poser, et le passant ne doit rien remarquer. Nous nettoyons la pierre à l’humide, nous choisissons une protection fine, et nous la plaçons là où le regard ne va pas.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 1er (75001) : une protection efficace, et invisible du trottoir',
    paras: [
      'Avant de choisir un traitement, notre **société de dépigeonnage** se place à l’endroit où se tiendra le passant, le client ou le voisin d’en face. Que voit-on depuis ce point ? Le dessus d’une corniche, presque jamais. La face d’un bandeau, toujours. Cette simple observation décide de la suite : une rangée de pics en retrait disparaît, la même rangée avancée de quelques centimètres barre toute la façade.',
      'Le 1er réunit quatre quartiers, **Saint-Germain-l’Auxerrois, les Halles, le Palais-Royal et la Place-Vendôme**. On y passe de la pierre sculptée au verre et au métal en quelques rues. Une fixation acceptable sur une enseigne ne l’est pas forcément sur une moulure ancienne. Si votre immeuble est protégé ou soumis à des règles d’aspect, la question de l’autorisation se pose avant l’achat du premier mètre de filet, et votre syndic est le premier à consulter.',
      'Nous venons de **Saint-Maurice**, tous les jours de la semaine, sans supplément le soir ni le dimanche. Le pigeon n’est pas toujours seul en cause dans un immeuble où l’on jette du pain : les restes tombés dans une cour profitent aussi aux rongeurs, que nous traitons sur la page [dératisation à Paris 1er](/deratisation/paris-1). Et si l’animal qui entre et sort sous la corniche bourdonne, voyez plutôt [nid de guêpes à Paris 1er](/destruction-nid-guepes/paris-1).',
    ],
  },
  chiffres: [
    { valeur: '4 822', texte: 'logements du 1er sont des résidences secondaires, des logements occasionnels ou des logements vacants, sur 13 898. Plus d’un sur trois : un balcon sans visite est le premier que l’oiseau remarque.', source: INSEE },
    { valeur: '15 114', texte: 'habitants sur 1,83 km². Un arrondissement peu peuplé pour le centre de Paris, où une fenêtre peut rester close longtemps.', source: GEO },
    { valeur: '2 œufs', texte: 'par ponte, en général, puis 16 à 19 jours de couvaison chez le pigeon biset. Un nid passe vite de deux brindilles à une famille.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'c’est le poids de fientes qu’un pigeon peut produire en une année. Acides, elles rongent la pierre des façades.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Où se posent les pigeons à Paris 1er ? Arcades, corniches, verre et métal',
    intro: 'Cinq secteurs, cinq matières. À chaque fois, la même double question : par où l’oiseau arrive-t-il, et comment lui fermer la place sans abîmer ce que l’on regarde ?',
    zones: [
      {
        nom: 'Le Palais-Royal et ses galeries',
        texte: 'Un jardin clos, des rangées d’arbres taillés, des **galeries à arcades** tout autour. Sous une voûte, il pleut rarement et le vent tombe : un chapiteau ou une lanterne y vaut un balcon. Quand le dessus d’un relief ne mesure que quelques centimètres, un filet n’a pas de sens et une protection basse suffit. La vraie difficulté est ailleurs, dans la fixation, car une pierre sculptée ne se perce pas à la légère.',
        photo: photoVille('paris-1', 'palais-royal.jpg', 'Une longue allée sablée bordée d’arbres taillés et des galeries à arcades du jardin du Palais-Royal', 'Le **Palais-Royal** : au-dessus des arcades, chaque relief de pierre forme une petite tablette à l’abri.', 'Gerda Arendt', 'CC0', 'https://commons.wikimedia.org/wiki/File:Jardin_du_Palais-Royal,_Paris.jpg'),
      },
      {
        nom: 'La place Vendôme et la rue Saint-Honoré',
        texte: 'Hôtels, joailliers, bureaux : dans ce secteur, une coulure blanche au-dessus d’une vitrine se remarque avant la vitrine. L’ordonnance des façades laisse peu de liberté, et une pose voyante déplairait davantage que l’oiseau. Nous privilégions alors le **fil tendu**, presque effacé à dix pas, et un horaire où l’entrée n’est pas utilisée. Le dépigeonnage devient un travail d’horloger : peu de matière, un long repérage.',
        photo: photoVille('paris-1', 'place-vendome.jpg', 'La colonne Vendôme au centre de la place Vendôme', 'La **place Vendôme** : des façades régulières, où la moindre protection mal alignée saute aux yeux.', 'acediscovery', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Place-Vendome-Paris.jpg'),
      },
      {
        nom: 'Le marché Saint-Honoré, entre verre et tuiles',
        texte: 'Sur la **place du Marché-Saint-Honoré**, un grand bâtiment vitré fait face à des immeubles anciens à volets. Une façade lisse n’offre rien à agripper ; ses ossatures et ses auvents, si. En face, ce sont les appuis de fenêtre et les bords de toit qu’il faut inspecter. Un marché alimentaire se tient aussi sur la place. Pour un riverain, l’enjeu consiste à ne pas offrir le lit à celui qui vient chercher le couvert.',
        photo: photoVille('paris-1', 'marche-saint-honore.jpg', 'La façade de verre du bâtiment de la place du Marché-Saint-Honoré, un arbre roux et un immeuble ancien à toit de tuiles et volets à persiennes', 'Place du **Marché-Saint-Honoré** : la paroi de verre n’offre pas de prise, les appuis de l’immeuble ancien en offrent.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1040427_Paris_Ier_place_du_March%C3%A9-Saint-Honor%C3%A9_rwk.JPG'),
      },
      {
        nom: 'Les Halles et la Canopée',
        texte: 'La **Canopée**, élevée lors du réaménagement mené de 2004 à 2016, coiffe un lieu de passage immense. Ce grand équipement a son gestionnaire. Notre terrain, ce sont les rues autour : restaurants, commerces et logements dont les enseignes, les stores et les blocs de climatisation peuvent servir d’étagères. Sur ces supports modernes, les **pics** se fixent proprement et se cachent derrière le bandeau de l’enseigne.',
        photo: photoVille('paris-1', 'canopee-des-halles.jpg', 'La Canopée et les niveaux du Forum des Halles', 'Sous la **Canopée des Halles**, la foule ; autour, des enseignes qui peuvent servir de reposoir.', 'xiquinhosilva', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Canop%C3%A9e_des_Halles,_Paris_(36551928931).jpg'),
      },
      {
        nom: 'La place Dauphine, côté île de la Cité',
        texte: 'À la pointe de l’île, la **place Dauphine** aligne des immeubles étroits, serrés les uns contre les autres, avec des lucarnes et des souches de cheminée en partie haute. Deux rebords qui se touchent peuvent y dépendre de deux copropriétés. Avant de poser quoi que ce soit, nous cherchons où passe la limite entre deux bâtiments : protéger la moitié d’une corniche continue revient à inviter l’oiseau chez le voisin.',
        photo: photoVille('paris-1', 'place-dauphine.jpg', 'Les façades de la place Dauphine, ses arbres et son sol sablé, sous un ciel nuageux', 'La **place Dauphine** : des façades mitoyennes, donc une protection à décider entre immeubles voisins.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_Place_Dauphine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Sous l’arcade ou dans l’arbre : reconnaître les pigeons du 1er',
    intro: 'La protection change avec l’oiseau, et le calendrier avec le nid. Prenez trente secondes pour comparer.',
    items: [
      {
        nom: 'Le biset, l’amateur de pierre',
        texte: 'Corps gris, gorge irisée de **vert et de violet** : vous le connaissez. Son ancêtre sauvage niche en falaise, ce qui explique son goût pour les corniches, les chapiteaux et les dessus de fenêtre. Il peut reprendre le même nid d’une couvée à l’autre. Retirer les brindilles sans fermer la place revient donc à lui faire le ménage.',
        photo: { ...PH_BISET, legende: 'Le **biset** a gardé les goûts de ses ancêtres des falaises : du dur, du haut, de l’abrité.' },
      },
      {
        nom: 'Le ramier, le promeneur des jardins',
        texte: 'Il est plus lourd, avec un plastron **rosé** et du blanc de part et d’autre du cou. Les alignements d’arbres d’un jardin lui conviennent ; une jardinière bien touffue, de plus en plus aussi. S’il a choisi votre fenêtre, inutile d’équiper la corniche : c’est le bac à plantes qu’il faut garder hors de portée.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** et ses petits : la marque blanche au cou n’apparaît que chez l’adulte.' },
      },
      {
        nom: 'Le nid, un chantier à l’arrêt',
        texte: 'Dès qu’il y a des œufs ou des jeunes, tout s’arrête, même si la façade est célèbre et le client pressé. L’article **L. 424-10** du code de l’environnement interdit d’enlever ou d’abîmer intentionnellement un nid et des œufs. Nous préparons la protection, nous prenons les mesures à distance, et la pose attend que les jeunes soient partis.',
        photo: { ...PH_NID, legende: 'Deux **œufs blancs** dans un bac : la pose est reportée, le bac reste où il est.' },
      },
      {
        nom: 'Les fientes, une tache qui creuse',
        texte: 'Sur une pierre claire, la trace gêne d’abord l’œil. Ensuite, l’**acidité** travaille le support. Côté santé, le risque vient des dépôts anciens et secs dont on respire la poussière. Frotter à la brosse métallique additionne les deux erreurs : on raye la pierre et on met les particules en l’air.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt épais** sur un rebord : on mouille d’abord, on racle ensuite, sans brosse dure.' },
      },
    ],
  },
  local: {
    titre: 'Arcades, moulures, enseignes : protéger une façade du 1er sans la défigurer',
    paras: [
      'Une bonne protection commence par une soustraction. De quoi peut-on se passer ? Si les oiseaux occupent un seul angle de la corniche, à l’abri du vent, équiper toute la façade alourdit le bâtiment et la facture. Mais si ce même angle se prolonge par un rebord identique, il faut aller jusqu’au bout, sinon l’oiseau glisse d’un mètre. Le bon tracé suit la **forme de la pierre**, pas la position des taches du jour.',
      'Vient la couleur. L’inox poli brille au soleil, l’inox mat se fond dans le gris. Le même traitement change alors d’allure : un filet noir disparaît devant une ouverture sombre et se détache sur un mur blanc ; une teinte **pierre** fait l’inverse. Nous proposons d’en décider devant la façade, à l’heure où elle est le plus éclairée, plutôt que sur un échantillon regardé au bureau.',
      'Reste la façon d’accrocher. Percer un joint se répare, percer une moulure laisse une cicatrice. Certaines pierres friables n’aiment ni la vis ni la colle, et une fixation sur un élément de métal existant évite les deux. Quand une **autorisation** est nécessaire, notre devis décrit l’emplacement, la couleur et le mode d’attache, afin que le syndic puisse présenter une demande lisible.',
      'Enfin, il y a la vie de l’immeuble. Un logement occupé quelques semaines par an, un bureau vide le week-end, une chambre d’hôtel dont la fenêtre reste close : voilà des rebords tranquilles. Le calme attire davantage que la nourriture, qui se trouve partout au centre de Paris. Demander à quelqu’un d’**ouvrir la fenêtre** de temps à autre ne coûte rien et ne se voit pas non plus.',
    ],
  },
  intervention: {
    titre: 'Notre dépigeonnage à Paris 1er (75001), du premier regard au dernier câble',
    etapes: [
      { t: 'Regarder depuis la rue', x: 'Une photo prise en face de l’immeuble, une autre depuis la fenêtre : nous voyons ce que l’oiseau utilise et ce que le public aperçoit. Le tarif part de **150 € TTC** pour un balcon ou un rebord, pose comprise. Arcade, corniche haute et cour font l’objet d’un devis gratuit, comme l’explique la page [tarifs pigeons](/tarifs/pigeons).' },
      { t: 'Vérifier ce qui est permis', x: 'Location, copropriété, façade soumise à des règles d’aspect : vous vous rapprochez du propriétaire ou du syndic, avec un descriptif précis que nous fournissons. Pendant ce temps, on s’assure aussi qu’**aucun nid** n’est occupé.' },
      { t: 'Laver la pierre en douceur', x: 'Les dépôts sont mouillés, ramollis, puis retirés avec un outil qui ne raye pas. Les déchets partent en sacs clos. Une **désinfection** adaptée au support suit, et l’on attend que la pierre soit sèche pour fixer quoi que ce soit.' },
      { t: 'Poser, reculer, corriger', x: 'Une fois la protection en place, le technicien redescend et juge l’effet depuis le trottoir. Un pic qui dépasse, un câble de travers : on reprend. Vous bénéficiez ensuite d’une **garantie d’un an** sur la pose.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur pour des pigeons du 1er ? Ce n’est pas son affaire : cinq scènes imaginées',
    cas: [
      { t: 'La boutique sous l’arcade', x: 'Imaginons une vitrine soignée et, juste au-dessus, une lanterne où dorment deux oiseaux. Chaque matin, le seuil est à laver. Une couronne de pics courts, posée sur le dessus de la lanterne, reste cachée par son propre volume. La lumière fonctionne, le seuil sèche.' },
      { t: 'La chambre d’hôtel qui ne se loue plus', x: 'Scénario : une fenêtre sur cour, un roucoulement avant l’aube, un appui blanchi. Nous commencerions par les appuis de cette travée, puis par le climatiseur situé dessous. Les chambres sont traitées à tour de rôle, entre un départ et une arrivée, et les clients ne croisent qu’un technicien.' },
      { t: 'Le pied-à-terre du dernier étage', x: 'Cas type : les propriétaires reviennent après trois mois et trouvent un nid vide, des plumes et une odeur. Le nid abandonné peut être retiré, tout est humidifié puis désinfecté, et un filet ton pierre ferme la loggia avant le prochain départ.' },
      { t: 'Le fronton sculpté', x: 'Un relief profond, des visages, des feuillages : aucune surface droite où coller une bande. Dans cette situation, on renonce aux pics au profit de fils tendus à quelques centimètres du décor. Si même cela n’est pas autorisé, nous le disons, et l’on agit sur les reposoirs voisins.' },
      { t: 'Le bureau aux fenêtres scellées', x: 'Supposons un plateau climatisé dont les baies ne s’ouvrent pas. Personne ne peut nettoyer les appuis de l’intérieur, et les oiseaux l’ont compris. L’accès par l’extérieur est alors étudié au devis, et l’on équipe toute la ligne de fenêtres en une seule opération.' },
    ],
  },
  quiPaie: {
    titre: 'Façade protégée, location, copropriété : qui décide et qui règle dans le 1er ?',
    paras: [
      '**L’occupant entretient.** Service-public.fr range le nettoyage courant des terrasses et le dégorgement des gouttières parmi les réparations locatives. Le locataire enlève donc les salissures ordinaires de son balcon. La protection durable, elle, modifie le bien : il faut l’accord du **propriétaire**, et c’est avec lui que se discute la prise en charge.',
      '**L’immeuble décide pour ses murs.** Une corniche, une arcade ou un bandeau n’appartiennent pas à l’étage qu’ils longent. Le syndic recueille l’accord des copropriétaires et vérifie si une déclaration ou une autorisation est à obtenir. Comptez ce délai dans votre calendrier, surtout si un couple tourne déjà autour du rebord. La page [copropriétés](/professionnels/coproprietes) résume notre façon de travailler avec elles.',
      '**Celui qui nourrit s’expose.** Jeter du pain ou des graines aux pigeons est interdit à Paris par l’article 120 du règlement sanitaire, y compris dans une cour ou depuis une fenêtre, et la Ville rappelle qu’il en coûte 135 €. Pour savoir comment se répartissent les autres dépenses, lisez [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment empêcher les pigeons de se poser sur une façade du 1er sans que cela se voie ?', a: 'En plaçant la protection en retrait, sur le dessus du relief, et non sur sa face. Des pics bas ou un fil tendu dans la bonne teinte se perdent dans l’ombre de la corniche. Nous contrôlons toujours le résultat depuis le trottoir d’en face.' },
    { q: 'Faut-il une autorisation pour des pics anti-pigeons dans le 1er arrondissement ?', a: 'Cela dépend de l’immeuble. En copropriété, toute modification de l’aspect extérieur se décide avec le syndic. Si le bâtiment est protégé ou proche d’un monument, renseignez-vous auprès de la mairie avant les travaux. Notre descriptif de pose peut être joint à la demande.' },
    { q: 'Combien coûte un dépigeonnage à Paris 1er ?', a: 'Le premier prix est de **150 € TTC**, pose comprise, pour un rebord ou un balcon accessible. Une arcade, une façade entière ou une toiture passent par un devis gratuit, établi d’après la longueur, l’accès et la nature du support ([tarifs détaillés](/tarifs/pigeons)).' },
    { q: 'Les pigeons du jardin du Palais-Royal peuvent-ils s’installer sur mon balcon ?', a: 'C’est possible si votre balcon leur offre un coin sec et tranquille. Un jardin donne des arbres et des miettes, il ne donne pas toujours un abri. Observez le cou de l’oiseau : du blanc sur les côtés désigne un ramier, plus attiré par vos plantes que par votre corniche.' },
    { q: 'Je tiens une boutique rue Saint-Honoré : pouvez-vous intervenir avant l’ouverture ?', a: 'Oui, nous convenons d’une heure où le trottoir et l’entrée ne servent pas. Le soir et le dimanche restent au même tarif. Un seuil devenu glissant passe en urgence : signalez-le. Précisez si l’enseigne est éclairée, car il faut alors tenir compte des câbles avant de fixer une bande de pics.' },
    { q: 'Mon hôtel du 1er a des fientes sur les appuis de fenêtre : par où commencer ?', a: 'Par un relevé des chambres touchées, étage par étage. Les plaintes forment en général un dessin : une travée, un angle, une courette. On protège d’abord cette zone, puis on regarde où les oiseaux se déplacent avant d’étendre la pose.' },
    { q: 'Près des Halles, les oiseaux se perchent sur mon store : que peut-on faire ?', a: 'Un store replié forme une gouttière confortable. Les pics se placent sur le coffre, pas sur la toile. Il faut aussi vérifier que le mécanisme garde sa course. Rentrez la toile propre et sèche, car des miettes coincées suffisent à les faire revenir.' },
    { q: 'La Canopée des Halles attire-t-elle les pigeons dans les immeubles voisins ?', a: 'Rien ne permet de l’affirmer. Un lieu où l’on mange dehors peut rassembler des oiseaux, mais l’endroit où ils dorment dépend des rebords disponibles. Votre immeuble devient intéressant pour eux par ses recoins, et ce sont eux que nous fermons.' },
    { q: 'La pierre de ma façade est attaquée par les fientes : peut-on la récupérer ?', a: 'Un nettoyage humide enlève le dépôt et stoppe la cause si l’on protège ensuite le rebord. En revanche, une pierre creusée ou tachée en profondeur relève d’un ravalement, métier qui n’est pas le nôtre. Plus tôt on lave, moins la marque reste.' },
    { q: 'Que risque-t-on à enlever un nid avec des œufs ?', a: 'La loi interdit de toucher intentionnellement au nid et aux œufs. Il faut donc patienter, même si l’attente est pénible. Les petits du biset commencent à voler entre 35 et 37 jours. Notre page sur le [nid de pigeon au balcon](/blog/nid-de-pigeon-balcon-enlever) explique comment tenir jusque-là.' },
    { q: 'Le nid semble vide depuis plusieurs jours : puis-je agir ?', a: 'Regardez-le le matin, puis le soir, sans vous approcher trop. S’il n’y a ni œuf, ni jeune, ni adulte qui revient, le nid abandonné du pigeon des villes peut être retiré. Mouillez-le d’abord, portez des gants et un masque FFP2, et fermez le sac.' },
    { q: 'Quelle protection résiste le mieux : pics, câble ou filet ?', a: 'Chacune tient si elle est posée sur le bon support. Les pics craignent l’accumulation de feuilles, le câble perd de sa tension s’il est heurté, le filet souffre des frottements. Un regard au changement de saison permet de repérer le défaut avant l’oiseau.' },
    { q: 'Utilisez-vous des appareils électriques ou des lasers ?', a: 'Un câble électrifié à basse tension, oui, sur devis : discret, il s’envisage là où des pics ou un filet se verraient trop. Pas de laser ni de rapace. Dans les autres cas, pics, fil tendu et filet suffisent à occuper la place ou à la fermer.' },
    { q: 'Peut-on attraper une maladie avec les fientes d’un rebord ?', a: 'Une salissure fraîche, enlevée avec un chiffon mouillé, présente peu de risque. Le problème vient de la poussière des dépôts secs, par laquelle peut passer l’ornithose. Une personne dont les défenses sont affaiblies laisse ce nettoyage à quelqu’un d’autre.' },
    { q: 'Comment nettoyer une pierre claire tachée par les pigeons ?', a: 'De l’eau, du temps, une éponge ou une spatule souple. Évitez le jet puissant, qui creuse les joints et projette les particules, ainsi que les acides ménagers. Pour les précautions à prendre, voyez [fientes de pigeon, dangers et nettoyage](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Un propriétaire absent peut-il vous confier son balcon du 1er ?', a: 'Oui, si une personne de confiance ouvre la porte et si le devis a été accepté. Des photos prises avant et après permettent de suivre le travail à distance. Pensez à demander qu’on aère de temps en temps : une présence, même brève, rend le balcon moins tentant.' },
    { q: 'Que faire si un oiseau entre dans une galerie ou un local commercial ?', a: 'Éteignez les lumières intérieures, ouvrez largement une issue vers la clarté et laissez l’animal sortir. Ne le poursuivez pas, il se blesserait contre les vitrines. Cherchez ensuite l’ouverture par laquelle il est passé, c’est elle qu’il faudra grillager.' },
    { q: 'La mairie de Paris Centre nettoie-t-elle les corniches privées ?', a: 'Non. Les 1er, 2e, 3e et 4e arrondissements partagent une même mairie depuis 2020, mais une façade privée reste à la charge de ses propriétaires. Pour une cour ou une corniche, écrivez au syndic ; pour un nourrissage sur le trottoir, à la Ville.' },
    { q: 'Vous déplacez-vous autour du 1er arrondissement ?', a: 'Oui : nous intervenons aussi pour le [dépigeonnage à Paris 2e](/depigeonnage/paris-2), le [dépigeonnage à Paris 8e](/depigeonnage/paris-8) et dans les 3e, 4e, 6e, 7e et 9e arrondissements, tous limitrophes. La page [pigeons en Île-de-France](/services/pigeons) présente l’ensemble du service.' },
    { q: 'Quelles photos envoyer pour un devis dans le 1er ?', a: 'Trois suffisent : la salissure, le rebord vu de près et la façade entière depuis la rue. Ajoutez l’étage et la matière si vous la connaissez, pierre, zinc ou métal. Envoyez le tout sur WhatsApp au **07 68 07 72 19** ; le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('1er arrondissement de Paris', 'quartiers, Paris Centre, Halles, marchés, places'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Pigeons à Paris 1er (75001) : l’essentiel avant de toucher à la façade',
      points: [
        '**Regardez d’en face** : ce que le passant voit guide le choix du matériel.',
        '**Le dessus, pas la face** : une protection en retrait s’oublie.',
        '**Autorisation** : on se renseigne avant, jamais après la pose.',
        '**Nid occupé** : rien ne bouge tant que les jeunes n’ont pas pris leur envol.',
        '**Pierre claire** : de l’eau et de la patience, ni jet puissant ni brosse dure.',
        '**Logement vide** : une visite de temps à autre décourage l’installation.',
        '**Prix de départ : 150 € TTC**, balcon ou rebord, pose comprise et garantie un an ([grille des prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Résidences secondaires, poids des fientes, durée de couvaison : ces chiffres renvoient à des organismes publics et à une encyclopédie, listés plus bas. Pour juger d’un résultat en images, regardez [un balcon nettoyé, puis protégé par un filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un petit nid de boue sous une corniche n’est pas celui d’un pigeon : l’hirondelle est protégée, comme le martinet et le moineau, et l’on ne ferme rien chez eux. En cas de doute, passez par [l’outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Fil, pics ou filet : quel traitement anti-pigeons pour une façade du 1er ?',
      intro: 'Nous classons ici les solutions de la plus discrète à la plus visible. La première qui suffit est la bonne.',
      items: [
        { t: 'Le fil tendu, pour les reliefs nobles', x: 'Un ou deux câbles fins maintenus par de petits plots, au-dessus d’une corniche ou d’une balustrade. L’oiseau cherche son équilibre et renonce. À distance, l’œil ne retient que la pierre.' },
        { t: 'Les pics en inox, pour les dessus cachés', x: 'Coffre de store, haut d’enseigne, lanterne, appui profond : partout où l’on ne voit pas le dessus. La bande se choisit selon la profondeur du support, et se fixe sans dépasser du bord.' },
        { t: 'Le grillage, pour les ouvertures', x: 'Une lucarne de comble ou une bouche d’aération mal fermée se protège par une maille rigide. On contrôle d’abord que personne ne vit derrière, oiseau compris, et l’on garde le passage de l’air.' },
        { t: 'Le filet, pour les volumes', x: 'Loggia, courette, renfoncement : la maille ferme tout l’espace d’un seul tenant. Sa teinte se décide selon le fond, clair ou sombre. Bien tendu, il se lit comme une légère gaze.' },
        { t: 'Le lavage et la désinfection', x: 'Indispensables avant une pose, utiles seuls lorsqu’un logement rouvre après une longue fermeture. Travail humide, sacs fermés, équipement de protection : la poussière ne sort pas du balcon.' },
      ],
    },
    pourquoi: {
      titre: 'Confier un dépigeonnage à Paris 1er : nos six engagements',
      items: [
        { t: 'La discrétion comme critère', x: 'Nous comparons les solutions sur leur efficacité, puis sur ce qu’on en voit. Vous savez avant la pose à quoi ressemblera votre façade.' },
        { t: 'Le support avant la fixation', x: 'Pierre tendre, métal peint ou verre : l’attache est choisie après examen, quitte à renoncer à un emplacement.' },
        { t: 'Un descriptif prêt à transmettre', x: 'Emplacement, teinte, mode d’accroche : votre syndic ou votre bailleur dispose d’un document clair pour décider.' },
        { t: 'Des horaires de commerce', x: 'Avant l’arrivée des clients ou après la fermeture, un samedi comme un mardi, avec le même prix.' },
        { t: 'Aucun mal fait à l’oiseau', x: 'Ni piège, ni graine empoisonnée, ni gel collant. La loi protège ses œufs et ses petits, et nos chantiers s’y plient.' },
        { t: 'Une franchise utile', x: 'Si le problème vient du balcon d’à côté, nous vous le disons avant que vous n’équipiez le vôtre pour rien.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage dans le 1er : limiter les dégâts, garder les preuves',
      faire: [
        'Photographier la façade **à la même heure** deux jours de suite.',
        'Poser une **bâche ou un carton** sous la zone salie, côté balcon.',
        'Noter quelles **fenêtres voisines** restent toujours fermées.',
        'Humidifier une petite tache récente, puis l’essuyer **avec des gants**.',
        'Demander au syndic si la façade obéit à des **règles particulières**.',
      ],
      eviter: [
        'Coller une bande de pics sur une **pierre sale** ou une moulure.',
        'Passer un **nettoyeur haute pression** sur un bandeau ancien.',
        'Retirer un nid **sans avoir regardé** ce qu’il contient.',
        'Étaler du **gel collant** ou de la graisse sur un rebord.',
        'Compter sur un **épouvantail** pour toute une saison.',
      ],
      note: 'Vous entendez trotter au-dessus du plafond, la nuit ? Le pigeon dort à cette heure-là. Notre guide des [bruits de faux plafond](/blog/bruits-faux-plafond-quel-animal) vous mettra sur une autre piste.',
    },
    tarifsIntro: 'Au-delà du balcon ou du rebord, le prix d’un dépigeonnage dans le 1er dépend de la fragilité du support, de la voie d’accès et du degré de discrétion demandé. Tout cela se lit sur photo ou lors d’une visite.',
    garantie: {
      titre: 'Un an de garantie sur la pose : ce que nous corrigeons dans le 1er',
      paras: [
        'La garantie porte sur l’endroit protégé. Si une bande se décolle, si un câble se relâche ou si un pigeon découvre un passage que nous n’avions pas prévu, une photo suffit : nous revenons **régler la protection**. Un nouveau rebord, plus loin sur la façade, reste un autre sujet et fait l’objet d’un nouvel échange.',
        'Signalez-nous les travaux qui touchent au support : ravalement, changement d’enseigne, remplacement du store. Un ouvrier peut déposer trois mètres de pics et oublier de les remettre. Mieux vaut le savoir avant que les oiseaux ne reprennent leurs quartiers.',
      ],
    },
    pros: {
      titre: 'Boutiques, hôtels, bureaux du 1er : le pigeon ne doit pas être la première impression',
      intro: 'L’Insee compte ici 76 hôtels, et les vitrines se suivent sur des rues entières. Une entrée propre se joue parfois à un rebord de quarante centimètres.',
      items: [
        { t: 'Hôtellerie', x: 'Relevé des appuis touchés, intervention chambre par chambre, matériel rangé hors de la vue des clients. La courette de service est inspectée en même temps que la façade noble.' },
        { t: 'Joaillerie, mode, galeries', x: 'Lanterne, corniche de devanture, store : nous équipons les dessus sans toucher à la vitrine. Le client regarde les bijoux, il n’a aucune raison de lever les yeux.' },
        { t: 'Restaurants et vente à emporter', x: 'La protection de l’enseigne va de pair avec des tables vite débarrassées et des bacs fermés. Sans ce second volet, les oiseaux restent au pied de votre porte.' },
        { t: 'Gérants d’immeubles et bureaux', x: 'Un seul relevé pour toute la façade, avec les priorités et ce qui peut attendre. Retrouvez nos services par métier dans la rubrique [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Cinq réflexes pour qu’un rebord du 1er reste net',
      items: [
        { t: 'Rouvrir les volets', x: 'Une fenêtre close des mois durant signale un abri paisible. Demandez à un proche ou au gardien de passer, d’ouvrir, de déplacer un objet.' },
        { t: 'Alléger le balcon', x: 'Chaque caisse posée contre un mur crée une niche. Gardez un sol dégagé, visible d’un seul coup d’œil.' },
        { t: 'Vérifier les gouttières', x: 'Plumes, brindilles et fientes bouchent les écoulements. L’eau qui déborde tache la façade autant que l’oiseau lui-même.' },
        { t: 'Parler du pain', x: 'Un mot aimable dans l’entrée rappelle que nourrir les pigeons est interdit, et que les restes [attirent aussi les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Inspecter après travaux', x: 'Un échafaudage démonté laisse parfois un trou, un crochet ou une planche. C’est le moment de regarder la façade avant que d’autres ne le fassent.' },
      ],
    },
    urgence: {
      titre: 'Pigeons à Paris 1er (75001) : urgence ou simple gêne ?',
      paras: [
        'Parlez d’**urgence** quand des personnes risquent de glisser sur un seuil, quand l’eau ne s’écoule plus et rentre dans le bâtiment, ou quand un animal est coincé derrière une grille. Balisez, gardez la clé du local à portée de main et appelez-nous. Une salissure ancienne sur une corniche, elle, mérite un devis réfléchi plutôt qu’une intervention à la hâte.',
        'Le **07 68 07 72 19** répond 7 jours sur 7, et la soirée ou le dimanche ne changent pas le prix. Si le pigeon est blessé, ne lui donnez ni pain ni eau de force : placez-le dans un carton percé, au calme, puis contactez un centre de soins de la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie de Paris Centre**, commune aux quatre premiers arrondissements, ne traite pas les rebords privés. Elle peut en revanche vous orienter sur les **règles d’aspect** d’une façade. Pour les travaux eux-mêmes, voyez votre bailleur ou votre **syndic**.',
  },
}

export default fiche
