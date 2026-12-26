// Dépigeonnage à Créteil (26/12/2026). Angle : le colombier à l’envers. Ce qu’une tour à pigeons offrait jadis, un balcon moderne l’offre encore ; on retire ces avantages un par un.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/creteil.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('94028', 'Créteil')
const INSEE = { label: 'Insee, dossier complet, Créteil (94028), RP 2023 : types de logements et période de construction', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94028' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Créteil a gardé son colombier, une tour de pierre bâtie pour loger des pigeons. Vos balcons, eux, n’ont pas été construits pour ça. Pourtant un oiseau y retrouve les mêmes avantages : une niche, un toit, la paix. Notre dépigeonnage consiste à les lui reprendre un par un, puis à fermer la place avec des pics, un fil ou un filet.',
  societe: {
    titre: 'Société de dépigeonnage à Créteil (94000) : l’art du colombier, à l’envers',
    paras: [
      'Pour garder des pigeons, les anciens leur donnaient des cases sèches, à l’abri des prédateurs, où personne ne venait les déranger. Une **société de dépigeonnage** fait le chemin inverse. Elle cherche sur votre immeuble ce qui ressemble à une case de colombier : le fond d’un balcon arrondi, le dessus d’un coffre de store, le vide sous un climatiseur. Chaque case trouvée est nettoyée, puis rendue inutilisable.',
      'La ville s’y prête, à cause de son âge. Le Mont-Mesly s’élève à partir de **1955**, le quartier de la préfecture suit, et l’habitat collectif domine largement : **neuf logements sur dix** sont des appartements. Balcons superposés, retraits, toits plats, passages couverts : voilà une architecture pleine de replis. Nous protégeons les balcons, les fenêtres et les cours, et nous intervenons aussi sur les toitures et les façades, sur devis.',
      'Nos véhicules partent de **Saint-Maurice**, à quelques kilomètres au nord, sept jours sur sept et sans supplément le soir ou le dimanche. Si des graines tombées d’un balcon ont aussi fait venir des rongeurs au pied de la tour, la page [dératisation à Créteil](/deratisation/creteil) traite cette moitié du sujet. Un vieux nid plein de plumes peut quant à lui abriter des [anthrènes, que nous traitons à Créteil](/anthrenes/creteil).',
    ],
  },
  chiffres: [
    { valeur: '37 493', texte: 'appartements à Créteil, contre 3 012 maisons : ici, un problème de pigeons se règle rarement sans regarder l’étage du dessus et celui du dessous.', source: INSEE },
    { valeur: '44,3 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990, l’époque des tours rondes, des balcons profonds et des dalles.', source: INSEE },
    { valeur: '2 œufs', texte: 'par ponte, en général. C’est peu, mais un couple de bisets peut recommencer jusqu’à 7 ou 8 fois dans l’année, au même endroit.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes par oiseau et par an au plus, selon la Ville de Paris. Leur acidité attaque la pierre et les débris engorgent les conduits.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Créteil : cinq architectures, cinq faux colombiers',
    intro: 'Une tour ronde, une barre, une maison de village et un bâtiment d’université n’offrent pas les mêmes cases. Voici ce que nous irions vérifier dans chaque décor.',
    zones: [
      {
        nom: 'Les Choux et les tours rondes',
        texte: 'Ces tours cylindriques se reconnaissent de loin à leurs balcons en forme de **pétales**. Pour un pigeon, une telle avancée est un petit plancher sous un petit plafond, répété sur toute la circonférence. La difficulté est dans la courbe : un filet ordinaire y fait des vagues, et chaque vague laisse un passage. Le câble doit donc suivre l’arrondi, avec des points d’attache assez rapprochés pour que la maille reste plate.',
        photo: photoVille('creteil', 'choux-de-creteil.jpg', 'Les tours cylindriques des Choux de Créteil et leurs balcons arrondis au-dessus des arbres', 'Les **Choux de Créteil** : des balcons en pétales, dont la courbe impose un câble posé sur mesure.', 'Paul Fleury', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Choux_de_Cr%C3%A9teil_-_panoramio_(6).jpg'),
      },
      {
        nom: 'Le Mont-Mesly et ses places',
        texte: 'Barres et tours se font face autour de grandes places ouvertes. Les façades sont droites, régulières, et chaque ligne de balcons ressemble à la précédente. Notre premier réflexe est de demander **quel appartement est vide** ou peu utilisé dans la colonne, puis de regarder le toit plat. Entre les gaines et le rebord, une terrasse technique où personne ne monte au quotidien peut servir de dortoir sans que les locataires le sachent.',
        photo: photoVille('creteil', 'mont-mesly-place-abbaye.jpg', 'La place de l’Abbaye au Mont-Mesly à Créteil, une sculpture en pierre et des immeubles à balcons', 'La **place de l’Abbaye** : en haut des immeubles, des toits plats que l’on ne voit pas d’en bas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Abbaye_-_Cr%C3%A9teil_(FR94)_-_2021-03-26_-_2.jpg'),
      },
      {
        nom: 'Le vieux Créteil, autour du colombier',
        texte: 'Le village d’origine conserve sa tour ronde en pierre, dressée aujourd’hui au pied d’un immeuble. Tout le contraste cristolien tient dans cette image. Les maisons alentour ont des tuiles, des lucarnes, des dépendances : un **grenier entrouvert** y joue le rôle du colombier d’autrefois. On ferme alors l’ouverture par un grillage, une fois certain que plus aucun oiseau ne vit à l’intérieur.',
        photo: photoVille('creteil', 'colombier-vieux-creteil.jpg', 'La tour ronde en pierre du colombier de Créteil, au pied d’un immeuble', 'Le **colombier de Créteil** : une maison à pigeons d’hier, à deux pas de balcons qui ne demandent pas à le devenir.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Colombier,_Cr%C3%A9teil_-_01.jpg'),
      },
      {
        nom: 'L’université et l’Échat',
        texte: 'Bâtiments vitrés, casquettes de béton, brise-soleil, préaux : l’architecture d’un campus aligne des **horizontales fines** à toutes les hauteurs. L’université Paris-Est Créteil accueille plus de 25 000 étudiants, et un sandwich mangé dehors laisse des miettes. Sur ces façades, une ligne de pics au-dessus d’une entrée évite que la salissure tombe là où tout le monde passe. Le gestionnaire du site reste le seul à pouvoir commander les travaux.',
        photo: photoVille('creteil', 'campus-upec.jpg', 'Un bâtiment vitré du campus universitaire de Créteil derrière des arbres', 'Le **campus de Créteil** : casquettes et rebords minces, des lignes à équiper plutôt que des volumes à fermer.', 'Benro94', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Campus_droit_depuis_l%27avenue_du_G%C3%A9n%C3%A9ral_de_Gaulle_1.jpg'),
      },
      {
        nom: 'Le Front de Lac et la Pointe du Lac',
        texte: 'Un lac d’une quarantaine d’hectares, des pelouses, une île de loisirs : de l’eau et des restes de pique-nique à portée d’aile. Les immeubles qui bordent la rive profitent d’une vue dégagée, et l’oiseau aussi. Une terrasse exposée au vent du lac réclame une **toile bien tendue** et des fixations choisies pour le support. Nous examinons aussi les retours d’angle, là où l’air tourne moins et où un nid tiendrait.',
        photo: photoVille('creteil', 'lac-de-creteil-roseaux.jpg', 'Le lac de Créteil, ses roseaux au premier plan et des tours à l’horizon', 'Le **lac de Créteil** : l’eau et les pelouses d’un côté, une rangée de terrasses de l’autre.', 'Paul Fleury', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Le_lac_de_Cr%C3%A9teil_-_panoramio_(1).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pigeon de colombier ou pigeon des bois : qui s’est invité à Créteil ?',
    intro: 'Le premier descend de l’oiseau que l’on élevait dans les tours de pierre. Le second préfère les branches. Les traces, elles, disent depuis quand la visite dure.',
    items: [
      {
        nom: 'Le biset, héritier du colombier',
        texte: 'Plumage gris, col **irisé de vert et de violet**, démarche affairée sur les dalles. Ses ancêtres sauvages logent dans les parois rocheuses, ce qui explique son goût pour le béton. Il lui faut un fond, un dessus et un rebord pour atterrir. Supprimez l’un des trois et l’adresse perd son intérêt : c’est tout le principe d’une protection bien pensée.',
        photo: { ...PH_BISET, legende: 'Deux **pigeons bisets** ensemble : un couple en repérage revient vite au même balcon.' },
      },
      {
        nom: 'Le ramier, voisin des parcs',
        texte: 'Créteil compte environ 180 hectares d’espaces verts, et ce grand pigeon à la **poitrine rose** y est chez lui. Deux marques blanches encadrent le cou de l’adulte. Il bâtit dans un arbre, parfois dans une jardinière du deuxième étage qui touche les feuillages. Tailler ou déplacer un bac se fait avant qu’il y pose sa première branche, jamais après la ponte.',
        photo: { ...PH_RAMIER, legende: 'Un **pigeon ramier** et ses deux petits : seul le parent porte la marque blanche.' },
      },
      {
        nom: 'Le nid, une case occupée',
        texte: 'Trois tiges, un peu de paille, deux œufs clairs : l’installation paraît provisoire, elle ne l’est pas. La **couvaison dure 16 à 19 jours**, puis les petits restent encore plusieurs semaines. Enlever l’ensemble est interdit tant que la famille est là. En revanche, rien ne vous empêche de nous écrire dès maintenant pour préparer la suite.',
        photo: { ...PH_NID, legende: 'Des **œufs dans un bac** : la pose attendra, la mesure du balcon peut se faire en photo.' },
      },
      {
        nom: 'Les fientes, le calendrier de l’occupant',
        texte: 'Une tache isolée signale un passage. Une **croûte grise en couches** signale un perchoir de nuit. L’éclaboussure fraîche se nettoie à l’eau sans grande crainte ; le tas ancien, lui, fait de la poussière dès qu’on le bouscule, et cette poussière peut transmettre l’ornithose, une infection des poumons. Le balai reste donc au placard.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt sec sur un rebord** : à mouiller d’abord, à décoller ensuite.' },
      },
    ],
  },
  local: {
    titre: 'Ce qu’un balcon de Créteil a en commun avec un vieux colombier',
    paras: [
      '**Première qualité : le toit au-dessus de la tête.** Dans un immeuble des années soixante-dix, la dalle du voisin fait office de plafond. Plus le balcon est profond, plus le fond reste sec. Une pluie qui lave le garde-corps n’atteint jamais l’angle du mur, et c’est là que s’accumulent brindilles et salissures. Si vous cherchez l’endroit où regarder en premier, commencez par le coin que la pluie ne touche pas.',
      '**Deuxième qualité : le calme.** Personne n’entrait dans un colombier sans raison. Un logement en attente de locataire, une loggia transformée en débarras, une terrasse technique fermée à clé offrent la même tranquillité. L’Insee recense 1 587 logements vacants à Créteil. Un appartement vide n’est pas une faute, mais son balcon mérite qu’un gardien y jette un œil au printemps.',
      '**Troisième qualité : la porte de sortie.** L’oiseau veut voir arriver le danger et décoller d’un coup d’aile. Le rebord lui sert de piste. Un fil tendu juste au-dessus de la rambarde rend cette piste inconfortable, alors qu’un simple objet brillant ne change rien à la qualité du logis. Voilà pourquoi les épouvantails s’usent vite et les barrières bien moins.',
      '**Quatrième qualité, qui dépend de vous : la table.** Le métro de la ligne 8 traverse la ville à l’air libre, les places servent de lieu de repas, le lac attire les promeneurs. Un pigeon trouvera de quoi manger, c’est acquis. Inutile donc de viser un Créteil sans miettes. Mieux vaut rendre votre façade inhabitable et ne rien ajouter au menu depuis la fenêtre.',
    ],
  },
  intervention: {
    titre: 'Comment se déroule un dépigeonnage à Créteil (94000) ?',
    etapes: [
      { t: 'Chercher la case', x: 'Une vue du balcon entier et une vue rapprochée du coin sali nous suffisent pour démarrer. Nous distinguons le lieu où l’oiseau dort de celui où il se pose. **À partir de 150 € TTC**, pose incluse, pour un balcon ou un rebord ; terrasse, toit et façade font l’objet d’une étude gratuite, voir la page [tarif pigeons](/tarifs/pigeons).' },
      { t: 'Vider sans poussière', x: 'Un nid abandonné se retire, un nid habité se respecte. Le dépôt est imbibé d’eau, décollé à la raclette, mis en sac. Notre technicien garde masque, gants et combinaison jusqu’à la fin de l’opération, puis passe un produit désinfectant sur les surfaces.' },
      { t: 'Retirer l’avantage', x: 'Un fond de loggia disparaît derrière un **filet**, une rambarde reçoit un fil, un coffre de store se hérisse de pics. En hauteur, l’accès est étudié au moment du devis, avec une nacelle si besoin.' },
      { t: 'Essayer d’entrer', x: 'Avant de partir, nous cherchons la faille comme le ferait l’oiseau : un angle bas, un trou autour d’un tuyau, un jeu près du mur mitoyen. La pose est couverte pendant **un an**. Un pigeon qui trouve un détour nous fait revenir pour corriger.' },
    ],
  },
  cas: {
    titre: 'Créteil n’a pas besoin d’exterminateur de pigeons : cinq situations types',
    cas: [
      { t: 'Le balcon rond qui résiste au filet', x: 'Imaginons un occupant qui a tendu lui-même une toile achetée en magasin. Elle bâille au milieu de la courbe et un pigeon se glisse dessous. Nous enlevons l’ensemble, posons un câble qui épouse l’arrondi, puis une maille coupée à la mesure du pétale.' },
      { t: 'L’appartement entre deux locataires', x: 'Situation type : trois mois sans habitant, une loggia couverte de plumes et un état des lieux qui approche. Le bailleur nous ouvre, nous vérifions l’absence d’œufs, puis nettoyage, désinfection et fermeture se succèdent. Le nouvel arrivant trouve un balcon utilisable.' },
      { t: 'La descente d’eau qui déborde sous le toit plat', x: 'Cas imaginé : après une averse, l’eau coule sur la façade du dernier étage. En haut, un nid ancien et des plumes bouchent l’évacuation. Le nid vide et les plumes partent avec le nettoyage, l’abord reçoit une protection, et la descente elle-même, si elle reste engorgée, est confiée au plombier de l’immeuble.' },
      { t: 'Le préau d’un établissement', x: 'Dans ce scénario, des poutres abritées dominent un passage couvert. Un nettoyage seul serait vite à refaire. Nous proposerions de fermer le dessous de charpente par un filet, ou de rendre chaque poutre impraticable, selon la hauteur et la forme du plafond.' },
      { t: 'La cuisine qui donne sur un nid', x: 'Une famille voit deux petits à cinquante centimètres de la vitre. Rien ne presse et rien ne se déplace. Nous convenons d’une période probable de départ, vous gardez la fenêtre fermée de ce côté, et la pose se fait quand le rebord est désert.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur, copropriétaire à Créteil : la facture du dépigeonnage',
    paras: [
      '**Vous louez votre logement**, comme 63,5 % des ménages cristoliens. L’entretien ordinaire du balcon vous revient, nettoyage de la terrasse compris : c’est ce que prévoit la liste officielle des réparations locatives. Un équipement scellé au mur sort de ce cadre. Écrivez au propriétaire, joignez une photo, et demandez son accord avant toute fixation. Il lui appartient de dire s’il finance.',
      '**Votre bailleur gère toute la résidence.** Un logement sur trois environ est loué en HLM à Créteil. Quand trois familles signalent le même couple d’oiseaux, mieux vaut un seul courrier avec les trois numéros d’étage. Le gestionnaire peut alors commander un relevé de la façade et du toit, au lieu de payer trois petites poses qui se renvoient le problème.',
      '**Vous êtes copropriétaire.** Le balcon est à votre usage, mais sa face visible concerne l’immeuble : le règlement peut imposer une teinte de filet ou une forme de pose. La toiture, les façades et les passages se décident en assemblée et se paient selon les tantièmes. Le guide [nuisibles en copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque cas.',
    ],
  },
  faq: [
    { q: 'Peut-on poser un filet sur un balcon arrondi des Choux de Créteil ?', a: 'Oui, à condition de le dessiner pour la courbe. Le câble passe par plusieurs points d’attache qui suivent l’arrondi. Demandez d’abord à la copropriété ou au bailleur ce qui est accepté sur la façade, car ces tours ont une silhouette que l’on reconnaît de loin.' },
    { q: 'Combien coûte un dépigeonnage à Créteil ?', a: 'Un balcon simple ou un rebord de fenêtre démarre à **150 € TTC**, installation comprise. Pour une loggia de grande taille, un toit plat ou une façade, nous établissons un devis gratuit d’après vos photos. Le détail figure dans nos [prix pour les pigeons](/tarifs/pigeons).' },
    { q: 'Le lac de Créteil attire-t-il les pigeons sur les balcons ?', a: 'Il offre de l’eau, des pelouses et des restes de repas, donc une raison de vivre dans le secteur. Cela ne suffit pas à expliquer un nid. Un oiseau s’attache à un balcon parce qu’il y est au sec et tranquille, que l’immeuble soit au bord du lac ou à deux kilomètres.' },
    { q: 'Mon immeuble du Mont-Mesly a un toit plat : traitez-vous la toiture ?', a: 'Oui, nous protégeons les toits comme les façades, toujours sur devis. Nous regardons le rebord, les gaines, les évacuations d’eau et la manière d’y accéder. La demande doit venir du bailleur ou du syndic, qui ouvre la terrasse technique.' },
    { q: 'Pourquoi Créteil possède-t-elle un colombier ?', a: 'Parce qu’on y élevait autrefois des pigeons, dans une tour ronde en pierre du vieux village. Le bâtiment n’est pas en cause. L’intérêt pour vous est ailleurs : il montre ce que recherche cet oiseau, soit des niches sèches et sans dérangement.' },
    { q: 'Le métro aérien de la ligne 8 abrite-t-il des pigeons qui viennent chez nous ?', a: 'Nous ne pouvons pas l’affirmer. Un ouvrage en hauteur a des dessous abrités, mais son entretien dépend de l’exploitant. Côté riverains, le raisonnement reste le même : ce sont vos rebords et vos loggias que l’on peut rendre inaccessibles.' },
    { q: 'J’étudie à Créteil et ma résidence me demande de nettoyer : que faire ?', a: 'Pour quelques taches récentes, de l’eau, des gants et un chiffon jetable font l’affaire. Si la couche est épaisse et sèche, prévenez le gestionnaire et ne grattez pas. Une personne immunodéprimée ne doit pas s’en occuper du tout.' },
    { q: 'Un centre commercial ou une enseigne de Créteil peut-il vous confier ses pigeons ?', a: 'Oui. Dessus d’enseigne, auvent, quai de livraison, toiture : nous chiffrons après visite ou sur photos. Un passage en soirée ou le dimanche ne coûte pas plus cher, ce qui aide à travailler quand le public est absent.' },
    { q: 'Faut-il l’accord du syndic pour des pics sur ma fenêtre ?', a: 'Demandez-le dès que la pose touche la façade ou se voit de la rue. Un appui intérieur au balcon soulève moins de questions. En cas de doute, transmettez-nous la réponse du syndic avant la commande : cela évite un démontage.' },
    { q: 'Les pigeons reviennent toujours au même coin : pourquoi ?', a: 'Parce qu’ils y ont déjà niché ou dormi, et qu’un biset peut reprendre un ancien nid. Le chasser de la main ne change pas la qualité de l’endroit. Il faut lui retirer l’appui ou lui fermer l’entrée.' },
    { q: 'J’ai trouvé des œufs, puis-je les déposer ailleurs ?', a: 'Non. Le code de l’environnement défend d’enlever ou d’abîmer volontairement les œufs et les nids. Laissez le bac à sa place, réduisez les allées et venues et envoyez-nous une image datée. Notre guide [nid de pigeon sur un balcon](/blog/nid-de-pigeon-balcon-enlever) explique la marche à suivre.' },
    { q: 'Au bout de combien de temps les jeunes quittent-ils le nid ?', a: 'Comptez un peu plus de deux semaines de couvaison, puis cinq semaines environ avant les premiers vols. Une vérification s’impose quand même : le nid doit être vide et désert avant que nous touchions à quoi que ce soit.' },
    { q: 'Le filet va-t-il assombrir ma loggia ?', a: 'Très peu. La maille laisse passer le jour et l’air. Vue de l’intérieur, elle se fait oublier dès que le regard porte au loin. Une teinte claire ou sombre se choisit selon la couleur du béton.' },
    { q: 'Vaut-il mieux des pics ou un filet ?', a: 'Tout dépend de la place disponible. Si l’oiseau tient debout sur une bande étroite, des pics l’en empêchent. S’il peut entrer et marcher, il faut fermer le volume. Poser des pics au sol d’un balcon serait dangereux pour vous et inutile contre lui.' },
    { q: 'Les appareils à ultrasons fonctionnent-ils contre les pigeons ?', a: 'Ce n’est pas ce que nous proposons. Un bruit ou une lumière ne retire ni l’abri, ni le rebord, et l’oiseau peut s’y habituer. Nous préférons un obstacle que l’on voit, que l’on contrôle et que l’on peut réparer.' },
    { q: 'Mon voisin jette du pain par la fenêtre, est-ce permis ?', a: 'Non. Le règlement sanitaire départemental, à son article 120, interdit de distribuer des graines ou de la nourriture lorsque cela attire les pigeons. Un échange courtois passe avant tout, puis un courrier au gestionnaire. Les restes profitent aussi [aux rats du pied d’immeuble](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    { q: 'La mairie de Créteil peut-elle retirer les pigeons de mon immeuble ?', a: 'Votre balcon, votre toit et votre cour sont privés : la décision revient au propriétaire. La commune se contacte pour une place, un parc ou un bâtiment public. Précisez l’adresse exacte et joignez une photo à votre signalement.' },
    { q: 'Nettoyez-vous aussi le balcon après une longue absence ?', a: 'Oui, le nettoyage humide suivi d’une désinfection peut être demandé même sans nid. Nous vous conseillerons néanmoins de fermer l’accès dans la foulée, car un lieu propre et vide reste attirant.' },
    { q: 'Dans quelles villes voisines de Créteil travaillez-vous ?', a: 'À Maisons-Alfort, Alfortville, Choisy-le-Roi, Valenton, Limeil-Brévannes, Bonneuil-sur-Marne, et de l’autre côté de la rivière pour le [dépigeonnage à Saint-Maur-des-Fossés](/depigeonnage/saint-maur-des-fosses). Le reste de l’Île-de-France est couvert, voir [notre service pigeons](/services/pigeons).' },
    { q: 'Comment joindre votre équipe depuis Créteil ?', a: 'Par téléphone ou par WhatsApp au **07 68 07 72 19**. Indiquez l’étage, la largeur approximative du balcon et la présence éventuelle d’œufs. S’il s’agit d’une urgence, comme une évacuation bouchée, écrivez-le en premier.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Créteil', 'Mont-Mesly, lac, colombier, métro aérien, quartiers'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Créteil (94000) : les sept idées à garder',
      points: [
        '**Le coin toujours sec** du balcon est le premier à inspecter.',
        '**Un logement vide** dans la colonne peut entretenir le va-et-vient.',
        '**Balcon courbe** : câble sur mesure, jamais une toile nouée à la main.',
        '**Nid habité** : interdiction d’y toucher, on prépare la suite.',
        '**Toiture et façade** : nous les faisons aussi, sur devis.',
        '**Dépôt épais** : de l’eau, un masque, aucun balai.',
        '**Prix d’entrée : 150 € TTC**, installation comprise, pour un rebord ou un balcon ([grille pigeons](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Les données sur le logement viennent de l’Insee, celles sur l’oiseau de la Ville de Paris et d’encyclopédies libres. Tout est référencé plus bas. Envie de voir le résultat sur un vrai balcon ? Regardez [ce chantier de nettoyage et de filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un petit oiseau brun, une boule de terre sous le toit, des cris aigus au crépuscule ? Il peut s’agir d’un moineau, d’une hirondelle ou d’un martinet, tous protégés. Leur nid ne se ferme pas et ne se retire pas. Vérifiez avec [l’outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-pigeons à Créteil : cinq façons de fermer le colombier',
      intro: 'Chaque technique supprime un avantage précis : l’appui, l’entrée ou la piste d’envol. Nous partons de l’avantage à retirer, pas du catalogue.',
      items: [
        { t: 'Le filet courbe ou droit', x: 'Il supprime l’entrée. Fixé à un câble périphérique, il couvre une loggia, une cour ou le dessous d’une charpente. Sur les façades rondes de Créteil, le nombre d’attaches compte plus que la solidité de la maille.' },
        { t: 'Les pics inoxydables', x: 'Ils suppriment l’appui. Leur terrain, ce sont les bandes étroites : tablette de fenêtre, coffre, poutrelle, rive de toit plat. Pour ce traitement, le nombre de rangs dépend de la profondeur à couvrir, extrémités comprises.' },
        { t: 'Le fil sur rambarde', x: 'Il supprime la piste. Une ligne fine tendue au-dessus du garde-corps suffit à rendre l’atterrissage instable. On la réserve aux balcons où l’oiseau se pose sans s’installer.' },
        { t: 'Le grillage de grenier', x: 'Dans les maisons du vieux Créteil, il remplace la grille manquante d’une ouverture de combles. L’air circule, l’oiseau reste dehors. Une inspection préalable évite d’enfermer un animal.' },
        { t: 'Le lavage et la désinfection', x: 'Sans eux, aucun traitement ne tient : une attache posée sur une croûte se décolle, et l’odeur du dépôt demeure. L’eau vient en premier, le désinfectant en dernier.' },
      ],
    },
    pourquoi: {
      titre: 'Notre équipe et les immeubles de Créteil : six points de méthode',
      items: [
        { t: 'Nous partons du bâtiment', x: 'Tour ronde, barre, pavillon : la forme décide de la technique. Vous ne recevrez pas un modèle unique décliné partout.' },
        { t: 'Nous montons sur les toits', x: 'Toitures et façades font partie de notre métier au même titre que les balcons. Le moyen d’accès est défini dans le devis, nacelle si besoin.' },
        { t: 'Nous parlons au bon interlocuteur', x: 'Un locataire, un gardien ou un gestionnaire n’attendent pas les mêmes informations. Le devis reste lisible pour les trois.' },
        { t: 'Nous laissons vivre l’oiseau', x: 'Ni piège, ni graine traitée, ni stérilisation. Le dépigeonnage consiste à rendre un lieu inaccessible, pas à éliminer des animaux.' },
        { t: 'Nous disons non quand il le faut', x: 'Une couvée en cours, un nid d’hirondelle, une fixation qui abîmerait l’étanchéité : dans ces trois cas, la réponse est d’attendre ou de chercher autrement.' },
        { t: 'Nous sommes proches', x: 'Saint-Maurice se trouve à quelques minutes au nord. Le tarif ne bouge ni le samedi, ni le dimanche, ni après la journée de travail.' },
      ],
    },
    attente: {
      titre: 'Des pigeons sur votre balcon de Créteil : que faire avant la pose ?',
      faire: [
        'Repérer à quelle heure le balcon est **occupé**, matin ou soir.',
        'Débarrasser le **fond sec** : cartons, valise, étendoir replié.',
        'Demander au gardien si un **appartement voisin** est inoccupé.',
        'Mesurer la **largeur et la hauteur** de l’ouverture, même à peu près.',
        'Mettre à l’abri la **literie et le linge** qui sèchent dehors.',
      ],
      eviter: [
        'Passer l’**aspirateur** sur des fientes anciennes.',
        'Nouer une **toile lâche** autour d’un balcon rond.',
        'Bloquer une **évacuation d’eau** avec un chiffon ou une planche.',
        'Monter seul sur un **toit plat**, même accessible.',
        'Déplacer un pot où un parent **couve**.',
      ],
      note: 'Vous entendez marcher au plafond mais le balcon est propre ? Notre comparatif [des bruits d’animaux dans un faux plafond](/blog/bruits-faux-plafond-quel-animal) vous aidera à décrire ce que vous percevez.',
    },
    tarifsIntro: 'À Créteil, deux balcons de même taille peuvent recevoir deux devis différents : la courbe, l’étage et l’état du béton comptent. Un appui de fenêtre droit et atteignable depuis le logement reste au prix d’entrée.',
    garantie: {
      titre: 'Dépigeonnage garanti un an à Créteil : le colombier reste-t-il fermé ?',
      paras: [
        'Un couple délogé revient voir. Il marche sur le bord, teste un angle, attend sur la rambarde d’en face. Laissez-le faire et observez. S’il abandonne, la protection remplit son rôle. S’il passe, notez l’endroit : nous **corrigeons la pose** pendant l’année qui suit le chantier.',
        'De votre côté, gardez la toile dégagée. Une plante grimpante qui s’y accroche la tire vers le bas, un vélo posé contre elle finit par la déformer. Après un gros coup de vent, vérifiez les quatre coins. Et si un ravalement est annoncé, prévenez-nous assez tôt pour réfléchir à la meilleure solution.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces, campus de Créteil : quatre usages, quatre dépigeonnages',
      intro: 'Dans une ville de grands équipements, celui qui subit la salissure n’est pas toujours celui qui commande. Voici comment nous abordons les demandes professionnelles.',
      items: [
        { t: 'Gestionnaires de résidences', x: 'Nous pouvons chiffrer une façade, une colonne de loggias ou un toit plat. Une liste des étages signalés par les locataires fait gagner du temps dès le départ.' },
        { t: 'Restaurants et boutiques', x: 'Auvent, enseigne, dépôt de cartons : on nettoie le perchoir, on le protège, puis on revoit la sortie des déchets pour ne pas entretenir la visite.' },
        { t: 'Enseignement et bureaux', x: 'Préaux, casquettes, brise-soleil et entrées couvertes se traitent pendant les vacances, en soirée ou le week-end, selon votre calendrier.' },
        { t: 'Établissements de santé', x: 'La poussière de fientes y demande une vigilance particulière. Le périmètre et l’horaire se décident avec vos services techniques avant tout nettoyage. Voir aussi [nos solutions pour les professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Un balcon qui ne ressemble plus à une niche : cinq réglages à Créteil',
      items: [
        { t: 'Ouvrir le fond du balcon', x: 'Une armoire collée au mur crée une cachette derrière elle. Avancez-la un peu ou plaquez-la tout à fait : l’espace d’une main est le pire des choix.' },
        { t: 'Surveiller entre deux locations', x: 'Propriétaire bailleur, faites ouvrir la loggia pendant la vacance. Une brindille ramassée en mars vous épargne un chantier en juin.' },
        { t: 'Garder les évacuations dégagées', x: 'Plumes et feuilles s’agglutinent au même endroit. Sur un toit plat comme sur une terrasse, un écoulement libre protège aussi le plafond du dessous.' },
        { t: 'Ranger la nourriture des animaux', x: 'Croquettes, graines d’oiseaux et pain dur n’ont rien à faire dehors la nuit. Les [fourmis de Créteil](/fourmis/creteil) y trouvent également leur compte.' },
        { t: 'Prévenir dès les premiers allers-retours', x: 'Un oiseau qui transporte des tiges construit. À ce moment, la place est encore libre et la pose peut se faire sans délai de couvaison.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Créteil (94000) : les cas où l’on n’attend pas',
      paras: [
        'Appelez vite si de l’eau s’infiltre à cause d’un écoulement obstrué, si un oiseau est coincé derrière une grille, si une entrée devient glissante ou si des fientes tombent près d’une zone de préparation alimentaire. Ces **urgences** ne se règlent pas avec un seau et une échelle. Fermez l’accès au secteur sali et restez à l’intérieur.',
        'Le **07 68 07 72 19** répond aussi le week-end, sans supplément. Nous vous indiquons ce qui se traite tout de suite et ce que la loi impose de différer, comme un nid occupé. Pour un pigeon blessé, tournez-vous vers un centre de soins de la faune sauvage : ce n’est pas notre domaine.',
      ],
    },
    mairieNote: 'La **mairie de Créteil** gère les places, les parcs et ses propres bâtiments. Un immeuble d’habitation dépend de son **bailleur** ou de sa **copropriété**. Adressez-lui une demande écrite avec l’étage, la date et une photo de la zone salie.',
  },
}

export default fiche
