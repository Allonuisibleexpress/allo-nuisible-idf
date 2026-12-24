// Puces à Mantes-la-Jolie : refonte des pages puces par ville (24/12/2026). Angle : familles, enfants et animaux, chambres et textiles.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/mantes-la-jolie.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78361', 'Mantes-la-Jolie')
const WIKI_M = wiki('Mantes-la-Jolie', 'quartiers, Val Fourré, Gassicourt, centre-ville, lacs et bords de Seine')
const INSEE = { label: 'Insee, dossier complet, Mantes-la-Jolie (78361) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78361' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Un doudou, un tapis de jeu, un chat roulé en boule au pied du lit superposé : dans une chambre d’enfant, tout ce qui rassure peut aussi abriter des puces. À Mantes-la-Jolie, nous aidons les familles à trier les textiles, à protéger le sommeil des petits et à traiter le logement sans le retourner.',
  societe: {
    titre: 'Société de désinsectisation à Mantes-la-Jolie (78200) : des puces en famille, un plan pour chacun',
    paras: [
      'Mantes est une ville d’enfants : **9 528** habitants ont moins de quinze ans, soit **21,9 %** de la population (Insee, 2023). Quand des puces s’invitent, ils sont aux premières loges, parce qu’ils vivent là où elles vivent : par terre. Ils construisent sur le tapis, se cachent sous la table, dorment contre l’animal. Un adulte assis sur une chaise ne remarque rien pendant que le petit dernier se gratte déjà.',
      'Notre **société de désinsectisation** travaille donc avec l’emploi du temps de la maison. Qui fait la sieste, et dans quelle pièce ? Qui partage sa couette avec le chien ? À quelle heure l’appartement est-il vide ? De ces réponses dépendent l’ordre des pièces, la préparation du linge et le moment où chacun retrouve sa chambre. L’animal est soigné par son vétérinaire ; le logement, par nos techniciens titulaires du **Certibiocide**.',
      'Nous venons de Saint-Maurice par l’A13, tous les jours, y compris le mercredi, le samedi et en soirée. D’autres insectes s’en prennent au sommeil des enfants : nos pages [punaises de lit à Mantes-la-Jolie](/punaises-de-lit/mantes-la-jolie) et [acariens à Mantes-la-Jolie](/acariens/mantes-la-jolie) vous aident à ne pas confondre les traces.',
    ],
  },
  chiffres: [
    { valeur: '4 715', texte: 'couples avec enfants vivent à Mantes-la-Jolie, auxquels s’ajoutent 2 684 familles monoparentales. Pour un parent seul, nous réduisons la préparation à ce qui compte vraiment.', source: INSEE },
    { valeur: '81,2 %', texte: 'des logements de la ville sont des appartements. La chambre partagée, le salon qui sert de salle de jeux et le couloir s’y touchent : les puces suivent les allées et venues.', source: INSEE },
    { valeur: '95 %', texte: 'environ des puces d’un foyer atteint sont dans l’habitat, et non sur l’animal. Interdire la chambre au chat ne suffit donc pas si le tapis garde ce qu’il y a laissé.', source: WIKI_FELIS },
    { valeur: '18 cm', texte: 'de haut : un saut de puce s’arrête là. Un matelas posé au sol est à sa portée, un lit à pieds l’est moins, sauf quand une couverture pend jusqu’au tapis.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Mantes-la-Jolie : la vie de famille au Val Fourré, à Gassicourt, au centre et près de la gare',
    intro: 'La ville s’est étirée d’est en ouest, du centre au Val Fourré. On n’y joue pas, on n’y range pas et on n’y promène pas le chien de la même façon selon l’adresse. Ces habitudes nous intéressent davantage que le nom de la rue.',
    zones: [
      {
        nom: 'Le Val Fourré : la chambre partagée et le tapis du salon',
        texte: 'Construit à partir des années 1960, ce grand ensemble porte des noms de Peintres, de Musiciens ou d’Aviateurs. Dans un appartement familial, une chambre accueille parfois deux ou trois enfants, avec des tiroirs sous les lits et des couvertures en réserve. Nous demandons d’ouvrir ces tiroirs : la poussière et les fibres s’y accumulent. Le grand tapis du salon se traite sur ses deux faces. Si plusieurs étages se plaignent, le bailleur doit être prévenu, car la source peut se trouver dans une partie commune.',
        photo: photoVille('mantes-la-jolie', 'val-fourre.jpg', 'Les tours et les barres du Val Fourré à l’horizon, au-delà d’arbres d’automne et d’un plan d’eau, à Mantes-la-Jolie', 'Le **Val Fourré vu de loin** : dans un grand ensemble, chaque appartement se prépare pour lui-même, sans être vidé.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_Val_Fourre01.jpg'),
      },
      {
        nom: 'Gassicourt, autour de l’église Sainte-Anne : la porte ouverte sur le jardin',
        texte: 'L’ancien village, rattaché à Mantes en 1930, est resté un quartier de pavillons. Le chien entre, sort, rentre, et l’enfant le suit pieds nus. Le sas entre l’herbe et la chambre mérite un nettoyage spécial : paillasson, escalier, coin des chaussures. Une cabane au fond du jardin, avec de vieux coussins, est un excellent abri pour un chat errant. Videz-la, lavez ce qui peut l’être et laissez-la ouverte à la lumière avant d’y renvoyer les enfants.',
        photo: photoVille('mantes-la-jolie', 'sainte-anne.jpg', 'L’église romane Sainte-Anne de Gassicourt à Mantes-la-Jolie, façade à portail sculpté, clocher de pierre et pelouse', '**Sainte-Anne de Gassicourt**, cœur d’un quartier de pavillons où l’on passe du jardin à la chambre en quelques pas.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gassicourt_Sainte-Anne_319.JPG'),
      },
      {
        nom: 'Les grandes maisons entre Gassicourt et le centre',
        texte: 'Près du centre-ville, le quartier conserve des maisons bourgeoises. Plusieurs étages, une chambre d’amis, un grenier où dorment les affaires de bébé en attendant le prochain : les textiles y voyagent dans le temps. Une malle de couvertures descendue pour un cousin peut remettre en circulation une vieille poussière. Nous vérifions les pièces où l’animal monte, puis celles où l’on stocke. Une chambre fermée, sans animal ni passage, se contrôle et ne se traite que si un indice le justifie.',
        photo: photoVille('mantes-la-jolie', 'villa-tourelle.jpg', 'Villa à bandeaux de brique et lambrequins sous le toit, derrière un long mur de pierre et un passage piéton, à Mantes-la-Jolie', '**Grande maison à plusieurs niveaux** : la chambre d’amis et le grenier à souvenirs font partie de l’inspection.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78)_Rue_Castor_509.jpg'),
      },
      {
        nom: 'Le centre-ville, dense et commerçant',
        texte: 'Les destructions de 1944 et les travaux des années 1960 ont mêlé ici des rues anciennes et des immeubles réguliers en barres ou en plots. Dans une maison étroite, l’escalier relie toutes les chambres et l’animal l’emprunte à longueur de journée ; dans un immeuble plus récent, tout se joue sur un seul palier. Le lit d’appoint, le clic-clac des grands-parents et le tapis de l’entrée se retrouvent dans les deux. Nous les regardons avant de parler de produit.',
        photo: photoVille('mantes-la-jolie', 'maisons-anciennes.jpg', 'Rue en pente de maisons enduites à volets, avec une dépendance à portail rouge au fond, à Mantes-la-Jolie', '**Rue ancienne du centre** : dans une maison étroite, l’escalier est la route commune des enfants, du chat et des puces.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78)_Rue_Baudin_494.jpg'),
      },
      {
        nom: 'Le quartier de la gare : bagages, gardes alternées et visites',
        texte: 'Près d’une gare, on part et on arrive : grands-parents que l’on rejoint en train, enfants qui changent de maison un week-end sur deux, chat qui voyage avec eux. Le sac d’école et la caisse de transport se vident alors sur un sol lisse, jamais sur le lit. Quand les piqûres apparaissent toujours après le retour, comparez les dates des deux foyers sans chercher de coupable. Il arrive que les deux adresses aient besoin d’un contrôle.',
        photo: photoVille('mantes-la-jolie', 'gare.jpg', 'Le bâtiment de brique et de pierre de la gare de Mantes-la-Jolie, avec des paniers fleuris, une statue de bronze et des voitures sur le parvis', 'La **gare de Mantes-la-Jolie** : entre deux maisons, le sac de l’enfant et la caisse du chat voyagent aussi.', 'Tomtom24', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_sncf_mantes_la_jolie.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Mantes-la-Jolie : quatre signes à expliquer aux enfants comme aux parents',
    intro: 'Les enfants sont de bons observateurs, à condition de savoir quoi regarder et de ne pas y toucher. Confiez-leur le rôle de guetteurs : ils montrent du doigt, l’adulte capture et photographie.',
    items: [
      {
        nom: 'L’adulte : « il y a un point qui saute »',
        texte: 'C’est la phrase que prononcent les petits, et elle est exacte. Un insecte brun de **1 à 3 mm**, mince comme une graine posée sur la tranche, disparaît d’un bond. Sur le chat comme sur le chien, il s’agit neuf fois sur dix ou plus de la puce du chat. Contrairement au pou, elle ne vit pas accrochée aux cheveux : inutile de sortir le peigne anti-poux, regardez plutôt les chaussettes et le tapis.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : montrez cette image aux enfants pour qu’ils préviennent sans essayer de l’attraper.' },
      },
      {
        nom: 'La larve : sous le tapis de jeu',
        texte: 'Claire, fine, elle se tortille quand on soulève le tapis. Elle se nourrit de débris organiques et des déjections séchées des adultes. Les miettes d’un goûter ne la font pas naître, mais un sol jamais aspiré sous les meubles la protège. Soulevez aussi le matelas à langer posé par terre, la tente d’intérieur et le panier du chien, même si celui-ci dort ailleurs depuis peu.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce** : dans une chambre, elle se tient sous le tapis de jeu et le long du lit, à l’abri de la lampe.' },
      },
      {
        nom: 'Le cocon : dans la rainure où tombent les perles',
        texte: 'Vous connaissez cette fente du parquet où finissent les perles et les petites pièces de jeu. Une larve s’y installe aussi pour tisser son cocon, qui se couvre de poussière et devient introuvable. La puce attend dedans qu’un hôte bouge près d’elle. Une chambre inoccupée pendant les vacances scolaires peut ainsi se réveiller le soir où l’enfant y remet ses affaires.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** au pied du mur : derrière le lit d’enfant, la plinthe se contrôle à la lampe.' },
      },
      {
        nom: 'La piqûre : chevilles, mollets, et parfois plus haut',
        texte: 'Chez l’adulte, les boutons restent en bas des jambes. Chez l’enfant qui joue allongé, ils peuvent toucher le ventre ou les bras. Coupez ses ongles courts, lavez la peau à l’eau et au savon, et parlez-en à votre pharmacien ou à votre médecin s’il se gratte jusqu’au sang, si un bouton suinte ou si le doute persiste. Nous ne posons pas de diagnostic sur la peau, seulement sur le logement.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** rapprochées : chez un petit qui joue au sol, elles ne se limitent pas aux chevilles.' },
      },
    ],
  },
  local: {
    titre: 'Chambre, doudou, panier : à chacun sa place pendant un traitement anti-puces à Mantes-la-Jolie',
    paras: [
      '**Le bébé.** Il ne marche pas encore, mais il passe des heures sur un tapis d’éveil. Installez-le dans un lit à barreaux ou un parc, sur un drap propre, dans la pièce la moins touchée. Le tapis d’éveil se lave s’il le permet ; sinon il sort de l’usage jusqu’à notre avis. Pendant l’intervention, il est ailleurs. Il revient quand les surfaces sont sèches et la pièce aérée, selon la consigne donnée par le technicien.',
      '**L’enfant d’âge scolaire.** Sa chambre ressemble à une réserve de textiles : couette, coussins, déguisements, peluches par dizaines. Tout laver en une soirée est impossible, et inutile. Triez en trois tas : ce qui touche le sol ou l’animal, à laver d’abord ; ce qui reste sur le lit, à laver ensuite ; ce qui dort en hauteur dans une caisse, à laisser fermé. Le doudou passe en premier, avec un sèche-linge ou un radiateur pour l’avoir à l’heure du coucher.',
      '**L’adolescent.** Le linge au sol est son domaine, et le chat adore ce nid. Une consigne simple marche mieux qu’un sermon : rien par terre pendant deux semaines, la porte ouverte pour l’aspirateur, le plaid du lit au lavage. S’il se fait piquer seul alors que le reste de la famille est épargné, sa chambre est peut-être le vrai couchage de l’animal. Demandez-lui, il le sait.',
      '**Le chien ou le chat.** Il n’est pas puni, il est soigné. Le vétérinaire choisit ce qui convient à son âge, à son poids et à la présence de jeunes enfants. Offrez-lui un seul couchage lavable, dans une pièce de vie, plutôt que de le chasser d’une chambre à l’autre. S’il est isolé dans la salle de bains toute la journée, il ne fera qu’y laisser des œufs et miauler la nuit.',
      '**Les parents.** Leur tâche tient en trois gestes répétés : aspirer, laver, vérifier. Partagez-les plutôt que de tout faire à deux le même soir. Et gardez une limite : quand les piqûres continuent malgré ces efforts, ce n’est pas un défaut de ménage. Les stades cachés dans les sols réclament un traitement professionnel, que la maison soit impeccable ou non.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Mantes-la-Jolie (78200) : quatre étapes calées sur la journée des enfants',
    etapes: [
      { t: 'Parler de la famille avant de parler du produit', x: 'Âge des enfants, grossesse, asthme, animaux, aquarium, personne qui garde la chambre : tout cela se dit au premier appel. Vous joignez quelques photos, nous établissons un devis gratuit. Il part de **120 € TTC** pour un appartement ; une maison de Gassicourt est chiffrée selon ses niveaux. Voir [combien coûte un traitement contre les puces](/tarifs/puces).' },
      { t: 'Suivre les textiles', x: 'Le technicien commence par la couche de l’animal et la chambre la plus touchée, puis suit les étoffes : tapis, bas de rideaux, dessous de lit, canapé. Il ouvre les tiroirs que vous désignez et regarde les fentes du sol. Les jouets en plastique ne l’intéressent guère, les peluches entassées au pied du lit davantage.' },
      { t: 'Le traitement des sols, la vapeur sur les tissus', x: 'Un insecticide professionnel à **régulateur de croissance** est appliqué sur les sols, les plinthes et les textiles concernés. La vapeur sèche s’occupe des matelas, des assises et des tapis épais. Aucune personne, aucun animal dans les pièces pendant ce temps. Les jouets et la vaisselle des petits sont rangés à l’abri au préalable.' },
      { t: 'Rouvrir les chambres dans le bon ordre', x: 'Après le traitement, une fois sec et aéré, le logement se réoccupe selon la consigne du technicien. Refaites les lits avec le linge lavé, remettez le tapis en dernier. Aspirez chaque jour ou tous les deux jours pendant la quinzaine qui suit, car des cocons s’ouvrent encore. Si besoin, un second passage est prévu avec vous.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Mantes-la-Jolie (78200) : cinq situations types de familles',
    cas: [
      { t: 'Le chaton offert pour un anniversaire', x: 'Imaginons un chaton arrivé le samedi, promené de bras en bras, couché dans trois lits différents le premier soir. Dix jours après, deux enfants ont des boutons. Le vétérinaire s’occupe du chaton, et nous traitons toutes les chambres où il a dormi. Une règle pour la suite : un seul panier, lavable, tant que la protection n’est pas en place.' },
      { t: 'Le lit superposé et le tapis en mousse', x: 'L’enfant du bas est piqué, celui du haut non. La hauteur du couchage peut expliquer la différence. Dans ce cas type, on démonte le tapis puzzle, dalle après dalle, et l’on aspire dessous. Les dalles se lavent, le sol se traite, et la couette du bas ne traîne plus par terre.' },
      { t: 'La nourrice et le chien de la maison', x: 'Une assistante maternelle accueille trois petits, et son chien se gratte. Elle doit pouvoir expliquer la situation aux parents sans affolement : animal vu par le vétérinaire, intervention programmée un jour sans accueil, tapis retiré. L’attestation que nous remettons mentionne le passage. Le reste relève de son échange avec les familles et avec le service qui l’accompagne.' },
      { t: 'Deux maisons, un sac d’école', x: 'Les piqûres surgissent le lundi, jamais le vendredi. Un week-end sur deux, l’enfant dort chez son autre parent, où vit un chat. Situation type, conversation délicate : on compare des dates et des photos, pas des reproches. Le sac se vide sur le carrelage, le linge part en machine. Chaque logement est contrôlé, et seul celui qui montre des signes est traité.' },
      { t: 'Le canapé-lit des grands-parents', x: 'Il sert quatre fois par an et le chat y passe ses après-midi. Le soir de Noël, un invité se réveille couvert de boutons. Nous ouvrons le mécanisme, aspirons les plis, passons la vapeur sur l’assise et le matelas, puis traitons le sol dessous. La housse lavée ne revient qu’en dernier.' },
    ],
  },
  quiPaie: {
    titre: 'Famille locataire ou propriétaire à Mantes-la-Jolie : qui prend en charge les puces ?',
    paras: [
      'Plus de deux ménages mantais sur trois louent leur logement (**67,5 %**, Insee), et 6 247 vivent dans un logement HLM loué vide. La loi du 6 juillet 1989 leur garantit, à l’entrée, un logement décent, exempt d’infestation par des nuisibles ou des parasites. Des puces présentes lors de l’emménagement engagent donc le bailleur. Écrivez-lui sans attendre, avec la date, les pièces concernées et une photo.',
      'Quand le foyer vient du chat de la famille, installé là depuis des années, la dépense revient en principe à l’occupant. Reste la zone grise : un chaton arrivé en même temps que le bail, un voisin touché lui aussi, un couloir de caves. Ne tranchez pas seul. Demandez une réponse écrite et, si elle tarde, consultez l’ADIL, dont les conseils sont gratuits.',
      'Pour les **5 240** ménages propriétaires, le logement est à leur charge et les parties communes relèvent du syndic. La désinsectisation de celles-ci entre dans les charges récupérables auprès des locataires. Dans un immeuble, un courrier signé par plusieurs familles donne une image plus complète qu’une plainte isolée. La fiche [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) vous aide à le rédiger.',
    ],
  },
  faq: [
    { q: 'Mon enfant est piqué et pas moi : est-ce que ce sont bien des puces ?', a: 'C’est possible, car il passe plus de temps au sol et près de l’animal. Les réactions varient aussi d’une personne à l’autre : vous pouvez être piqué sans avoir de bouton. Cherchez un insecte sauteur sur le tapis et des grains noirs dans le panier. Le médecin, lui, regardera la peau.' },
    { q: 'Les puces peuvent-elles s’installer dans les cheveux des enfants ?', a: 'Non, pas à la manière des poux. La puce du chat vit sur un pelage et pond pour un animal ; sur une tête d’enfant, elle ne fait que passer. Si vous trouvez des œufs collés aux cheveux, il s’agit d’autre chose : montrez-les à votre pharmacien.' },
    { q: 'Comment traiter les peluches et le doudou ?', a: 'Par le lavage, à la température la plus élevée que leur étiquette autorise. Commencez par celles qui traînent au sol ou que le chien mâchonne. Une peluche non lavable s’aspire longuement, coutures comprises, puis attend dans un sac fermé que le technicien vous donne son avis. N’y pulvérisez rien vous-même.' },
    { q: 'Faut-il jeter le matelas d’un lit d’enfant ?', a: 'Non, sauf s’il était déjà hors d’usage. Un matelas s’aspire, coutures et dessous compris, et se traite à la vapeur sèche. La housse et l’alèse passent en machine. Le jeter sans traiter le sol reviendrait à poser un matelas neuf au même endroit, avec les mêmes puces autour.' },
    { q: 'Où faire dormir les enfants la nuit qui précède votre passage ?', a: 'Dans leur chambre si elle est peu touchée, sinon dans la pièce où vous voyez le moins d’activité. Aspirez-la, éloignez le lit du mur, remontez les draps pour qu’ils ne frôlent pas le sol. Changer de pièce avec couette et oreillers non lavés transporterait des œufs.' },
    { q: 'Quand bébé peut-il revenir après le traitement ?', a: 'Quand le technicien vous l’indique, après séchage complet et aération. Il tient compte du produit employé, de la surface et de la saison. Prévoyez une promenade ou une visite chez un proche. Au retour, le tapis d’éveil et les jouets qu’il porte à la bouche doivent avoir été mis à l’écart puis lavés.' },
    { q: 'Je suis enceinte : dois-je le signaler ?', a: 'Oui, dès le premier appel. Nous organisons la visite pour que vous ne soyez pas présente dans les pièces traitées, et une autre personne peut se charger des meubles et du linge. Pour toute question sur votre santé ou votre grossesse, votre médecin ou votre sage-femme reste l’interlocuteur.' },
    { q: 'Nous vivons à cinq au Val Fourré : faut-il vider toutes les chambres ?', a: 'Non, dégagez surtout les sols. Pour le traitement, mettez les jouets dans des caisses, posez les caisses sur les lits, libérez les plinthes et le dessous des sommiers. Les armoires fermées restent en l’état. À cinq, on prépare mieux deux pièces par soir que tout l’appartement la veille.' },
    { q: 'Un aérosol ou une poudre du supermarché peut-il aller sur le tapis des petits ?', a: 'Nous vous le déconseillons. Ce tapis reçoit des mains, des joues et des jouets portés à la bouche, et ces produits ne règlent pas une infestation installée dans le sol. Les fumigènes, eux, ne sont pas recommandés contre les puces (université du Kentucky). Lavez, aspirez, et laissez le traitement aux techniciens.' },
    { q: 'Mon enfant a peur des insectes : comment lui en parler ?', a: 'Avec des mots simples et une mission. La puce est minuscule, elle cherche le chat, et des gens viennent s’en occuper. Confiez-lui le tri des jouets ou le tableau des jours d’aspirateur. Évitez de vous exclamer à chaque point noir : un enfant lit l’inquiétude sur le visage des adultes.' },
    { q: 'Le lapin ou le cochon d’Inde de la chambre peut-il porter des puces ?', a: 'Oui, un petit mammifère peut en héberger, surtout s’il côtoie un chat ou sort au jardin. Changez sa litière, lavez son tapis et consultez un vétérinaire : ce qui convient à un chien peut lui être nocif. Pendant notre intervention, la cage quitte le logement avec lui.' },
    { q: 'Après une balade au bord des lacs de Gassicourt, que vérifier sur le chien ?', a: 'Son ventre, l’intérieur de ses cuisses et la base de sa queue. Les zones fraîches et ombragées conviennent mieux aux jeunes puces que le plein soleil, et des animaux sauvages y passent. Brossez-le avant qu’il ne saute sur un lit. Une protection vétérinaire suivie reste plus sûre que n’importe quel examen.' },
    { q: 'Une cabane de jardin à Gassicourt peut-elle entretenir les puces ?', a: 'Oui, si un chat y dort sur de vieux textiles. Retirez coussins et couvertures, balayez, laissez la porte ouverte aux heures claires et vérifiez qu’aucune portée ne s’y trouve. Les enfants y retourneront quand elle sera propre et sèche. Signalez-la au technicien, qui jugera si un traitement se justifie.' },
    { q: 'La machine de l’immeuble ou la laverie peuvent-elles répandre les puces ?', a: 'Le risque vient du transport, pas du lavage. Fermez le linge dans un sac, videz-le directement dans le tambour, jetez le sac. Ne posez pas la pile sale sur la table de pliage. À 60 °C, ce qui sort de la machine peut regagner la chambre, à condition que le sol ait été aspiré entre-temps.' },
    { q: 'Quel budget pour un quatre-pièces à Mantes-la-Jolie ?', a: 'Le traitement d’un appartement commence à **120 € TTC** et le devis gratuit fixe le prix du vôtre. Le nombre de chambres, les tapis et le mobilier rembourré comptent davantage que l’étage. Prenez une photo de chaque pièce depuis la porte : elles suffisent en général pour chiffrer.' },
    { q: 'Pouvez-vous intervenir pendant les heures d’école ?', a: 'Oui, c’est même un bon moment, puisque les enfants sont déjà sortis. Le week-end et la soirée sont possibles aussi. En **urgence**, par exemple avec un nourrisson ou une réaction marquée, dites-le tout de suite : nous vous indiquons le prochain rendez-vous et ce qu’il faut faire d’ici là.' },
    { q: 'Combien de temps verra-t-on encore des puces dans les chambres ?', a: 'Deux semaines environ, le temps que les derniers cocons s’ouvrent. Expliquez-le aux enfants pour qu’ils ne croient pas à un échec. L’aspirateur, passé chaque jour ou un jour sur deux, accélère ces sorties. Au-delà de quatre semaines, prévenez-nous, un nouveau passage peut être nécessaire.' },
    { q: 'Les puces du chat donnent-elles des vers aux enfants ?', a: 'Rarement. Il faut avaler une puce porteuse du ténia Dipylidium caninum, ce qui arrive surtout au chien et au chat. Le lavage des mains après les jeux au sol et le soin régulier de l’animal réduisent encore cette possibilité. Une question sur la santé de l’enfant se pose au médecin ou au pharmacien.' },
    { q: 'Votre exterminateur porte-t-il un signe visible par les voisins ?', a: 'Le véhicule peut être banalisé si vous le demandez. Notre **exterminateur** se présente, explique son travail aux parents et, s’ils sont là au début, aux enfants curieux. Une attestation vous est remise ; vous décidez à qui la montrer.' },
    { q: 'Et si nous habitons Mantes-la-Ville, Limay ou Buchelay ?', a: 'Nous venons aussi pour un traitement chez vous. Ces communes touchent Mantes-la-Jolie, et la méthode reste la même. Plus à l’est dans la vallée, consultez la page [puces aux Mureaux](/puces/les-mureaux) ; pour toute autre ville du département, celle des [puces dans les Yvelines](/puces/yvelines).' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_M, INSEE, WIKI_FLEA, WIKI_FELIS, WIKI_CATFLEA, NPIC_PUCES, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Mantes-la-Jolie : ce que les parents doivent retenir',
      points: [
        '**Les plus exposés** : les enfants qui jouent par terre et ceux qui dorment avec l’animal.',
        '**À laver d’abord** : panier, plaids, doudou, draps qui touchent le sol, à 60 °C si l’étiquette le permet.',
        '**À confier au vétérinaire** : le chien, le chat et le lapin, chacun avec son propre soin.',
        '**À nous confier** : sols, tapis, matelas et canapé, avec produit professionnel et vapeur sèche.',
        '**À prévoir** : une sortie en famille pendant le traitement, jusqu’à séchage et aération.',
        '**À compter** : dès 120 € TTC pour un appartement, devis gratuit pour une maison.',
        '**À garder en tête** : deux semaines de sorties tardives, garantie d’un an ensuite.',
      ],
    },
    barometre: 'Le recensement de l’Insee décrit les familles et les logements de Mantes-la-Jolie ; il ne mesure aucune infestation. Les données sur l’insecte sont tirées des universités et des fiches documentaires indiquées dans les sources.',
    interventionNote: 'Vous préparez la visite avec quelqu’un d’autre ? Transmettez-lui la page [traiter les puces d’un logement](/services/puces), qui résume notre façon de faire. Le dossier [vivre avec un animal et sans puces](/blog/puces-tout-savoir) complète la partie réservée au chien et au chat.',
    methodes: {
      titre: 'Élimination des puces à Mantes-la-Jolie : une réponse pour chaque textile de la maison',
      intro: 'Coton, mousse, laine, velours : une chambre d’enfant réunit des matières très diverses, et la même méthode ne convient pas à toutes. Nous choisissons selon l’objet, son usage et sa place.',
      items: [
        { t: 'Draps, housses, doudous : la machine', x: 'Un cycle à 60 °C pour ce qui le supporte. Pour le reste, la température maximale de l’étiquette et un séchage complet. Le linge propre se range en hauteur jusqu’au traitement du sol.' },
        { t: 'Matelas, canapé, fauteuil d’allaitement : la vapeur sèche', x: 'La buse suit les coutures, les boutons, le pli entre dossier et assise. L’humidité reste limitée, mais le meuble sèche avant de resservir.' },
        { t: 'Tapis et moquette : trois temps', x: 'Aspiration lente, vapeur si l’épaisseur l’exige, produit à régulateur de croissance ensuite. Le verso compte autant que le recto, surtout près du lit.' },
        { t: 'Parquet, lino, carrelage : les bords', x: 'Le traitement suit les rainures, les plinthes, le pied des lits et des commodes. C’est là que glissent les œufs chassés par les courses et les jeux.' },
        { t: 'L’animal : une autre porte', x: 'Il est pris en charge par son vétérinaire, à la même période que le logement. Sans cette coordination, le tapis propre se recharge dès la première sieste.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui tient compte des enfants et des animaux',
      items: [
        { t: 'Les bonnes questions avant le rendez-vous', x: 'Nourrisson, grossesse, allergie, terrarium : nous demandons, vous n’avez pas à y penser seul au moment d’ouvrir la porte.' },
        { t: 'Une liste courte', x: 'Nous savons qu’un parent prépare la maison entre le bain et le repas. Les consignes tiennent sur un écran de téléphone.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des produits professionnels. Le traitement s’applique là où il sert, et les consignes de retour sont dites à voix haute.' },
        { t: 'Un traitement aux heures de la famille', x: 'Pendant l’école, le soir après le travail ou le dimanche : choisissez le moment où la maison se vide le plus facilement.' },
        { t: 'Aucune leçon de ménage', x: 'Une puce arrive avec un animal, un meuble ou un ancien occupant. Une chambre rangée n’en protège pas, une chambre en désordre n’en fabrique pas.' },
        { t: 'Un prix lisible', x: 'Le devis gratuit reprend les pièces à traiter. Vous le validez avant que nous réservions la date.' },
      ],
    },
    attente: {
      titre: 'La veille de notre passage à Mantes-la-Jolie : la liste à afficher sur le réfrigérateur',
      faire: [
        'Faire de chaque enfant le **gardien d’une caisse** de jouets, à remplir puis à poser sur son lit.',
        'Laver et sécher le **doudou en priorité**, pour qu’il soit prêt au coucher.',
        'Aspirer **sous les lits, les tapis et les coussins**, puis porter le sac au conteneur extérieur.',
        'Retirer du sol **gamelles, biberons, tétines** et tout ce qui va à la bouche.',
        'Confirmer **où passeront** les enfants, le chien, le chat et les poissons pendant la visite.',
      ],
      eviter: [
        'Regrouper toute la **literie sale sur le canapé** en attendant la machine.',
        'Prêter des **peluches ou des habits** à un cousin avant de les avoir lavés.',
        'Couper le **poil du chat** ou lui donner un bain improvisé sans avis vétérinaire.',
        'Vaporiser un **répulsif ou une huile parfumée** dans une chambre d’enfant.',
        'Promettre aux enfants qu’il n’y aura **plus une seule puce demain matin**.',
      ],
      note: 'Il n’y a jamais eu d’animal chez vous et les enfants sont piqués quand même ? L’explication existe, du meuble chiné à la souris de la cave : voyez [d’où viennent les puces sans animal](/blog/puces-maison-sans-animal), puis notre page [souris à Mantes-la-Jolie](/souris/mantes-la-jolie).',
    },
    tarifsIntro: 'Un tarif se construit sur la surface, le nombre de chambres et la quantité de tissus à traiter. Un studio de jeune parent et une maison à trois étages n’appellent pas le même travail. Envoyez vos photos, le devis est gratuit et vous laisse le temps de réfléchir.',
    garantie: {
      titre: 'Le mois qui suit à Mantes-la-Jolie : comment surveiller les chambres sans s’alarmer',
      paras: [
        'Collez une feuille au mur du couloir : une ligne par chambre, une case par jour. On y note l’aspirateur passé et les puces vues. Les enfants aiment remplir les cases, et vous obtenez un relevé fiable. Les premiers jours peuvent être agités, puis les croix doivent s’espacer. Une piqûre ancienne qui gratte de nouveau ne compte pas comme une piqûre neuve.',
        'Si le tableau se remplit encore après **quatre semaines**, la garantie d’un an s’applique : nous revenons, nous cherchons ce qui alimente le foyer et nous traitons de nouveau si besoin. Il peut s’agir d’un soin manqué chez l’animal, d’une housse jamais lavée ou d’une chambre restée fermée lors de la visite.',
      ],
    },
    pros: {
      titre: 'Foyers, gestionnaires et commerces de Mantes-la-Jolie : protéger ceux que vous accueillez',
      intro: 'Dans un lieu qui reçoit du public ou héberge des familles, une piqûre devient vite une rumeur. Nous établissons un devis pour le site, intervenons à un moment calme et remettons une attestation.',
      items: [
        { t: 'Foyers et résidences sociales', x: 'Chambres occupées à tour de rôle, literie qui tourne, affaires personnelles rangées au plus serré : nous préparons avec l’équipe l’ordre des chambres et le circuit du linge.' },
        { t: 'Structures qui accueillent des enfants', x: 'Le gestionnaire peut nous demander un diagnostic si un tapis ou un coin de repos est suspect. La visite s’organise en l’absence des enfants, et la réouverture suit la consigne du technicien.' },
        { t: 'Bailleurs et copropriétés', x: 'Un appartement piqué n’implique pas tout l’immeuble. Nous examinons le logement, puis les caves et le hall si des signes y conduisent, notamment la présence d’un chat ou de rongeurs.' },
        { t: 'Hôtel, restaurants et boutiques', x: 'Banquettes, cabines d’essayage, moquette de chambre : le tissu guide la recherche. Nous traitons hors de la présence des clients.' },
      ],
    },
    prevention: {
      titre: 'Garder des chambres d’enfants sans puces à Mantes-la-Jolie : cinq habitudes faciles',
      items: [
        { t: 'Un animal, un plaid', x: 'Il peut dormir près des enfants s’il est protégé et s’il a sa propre étoffe. Lavez-la chaque semaine avec les draps.' },
        { t: 'Un tapis qui se secoue ailleurs que par la fenêtre', x: 'Choisissez un modèle lavable, assez léger pour être retourné et aspiré des deux côtés. Les tapis superposés retiennent trop de poussière.' },
        { t: 'Des caisses à couvercle', x: 'Déguisements et peluches de réserve y restent propres. Le chat ne peut pas s’y installer, et vous gagnez du temps lors du prochain grand ménage.' },
        { t: 'Une quarantaine pour les cadeaux d’occasion', x: 'Poussette, couffin, fauteuil d’enfant : on lave et on aspire les coutures avant la première sieste.' },
        { t: 'Des soins notés sur le calendrier familial', x: 'La date du vétérinaire a sa place entre le dentiste et la sortie scolaire. C’est la prévention qui demande le moins d’efforts.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Mantes-la-Jolie (78200) : protéger d’abord le sommeil des petits',
      paras: [
        'Il est tard et un enfant pleure en se grattant. Rafraîchissez la peau à l’eau, changez les draps, aspirez autour du lit, sortez le tapis roulé dans un sac. Le chat dort au salon sur une serviette propre. Demain, le pharmacien ou le médecin verra les boutons. Si le visage gonfle ou si l’enfant respire mal, composez le 15 tout de suite.',
        'Pour une urgence dans le logement, appelez le **07 68 07 72 19** ou envoyez un message WhatsApp, même le week-end. En précisant l’âge des enfants et les animaux présents, vous nous permettez de préparer la visite. L’exterminateur traite, vous explique quand rouvrir chaque chambre et vous laisse la marche à suivre pour les nuits suivantes.',
      ],
    },
    mairieNote: 'Un chat errant près d’une aire de jeux ou des rats au bord d’un chemin se signalent à la mairie de Mantes-la-Jolie. Pour un logement, l’interlocuteur est le bailleur, le syndic ou, dans une maison, vous-même.',
  },
}

export default fiche
