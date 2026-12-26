// Dépigeonnage à Montreuil (26/12/2026). Angle : les bâtiments qui ont changé d’usage, de l’atelier au logement, et les rebords qu’ils ont gardés.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montreuil.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('93048', 'Montreuil')
const INSEE: Source = { label: 'Insee, dossier complet, Montreuil (93048) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93048' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'L’atelier est devenu un loft, le hangar un bureau, la remise une chambre. Les rebords, eux, sont restés, et un pigeon peut s’en servir. À Montreuil, nous cherchons ce que l’ancien usage a laissé d’ouvert ou de plat, nous nettoyons, puis nous posons la protection qui manque.',
  societe: {
    titre: 'Société de dépigeonnage à Montreuil (93100) : des murs qui ont eu deux vies',
    paras: [
      'Un bâtiment de travail n’a pas été dessiné comme un logement. Il lui fallait de l’air, de la lumière et de quoi hisser des charges : larges appuis, auvents, poutres qui dépassent, bouches d’aération. Quand on y installe des chambres et des cuisines, ces détails perdent leur fonction sans disparaître pour autant. Une **société de dépigeonnage** qui intervient à Montreuil doit donc lire le bâtiment d’hier autant que celui d’aujourd’hui.',
      'Le **Bas-Montreuil**, au contact de Paris, réunit d’anciens ateliers. Le **Haut-Montreuil**, sur le plateau, mêle résidences, pavillons et vieux murs de culture. D’après Wikipédia, 5 % du territoire correspondent encore à des usines désaffectées et à des ateliers vides. Un volume sans occupant, à deux pas d’une façade habitée, peut servir de refuge à des oiseaux que personne ne dérange.',
      'Depuis notre base de **Saint-Maurice**, nous répondons 7 jours sur 7, et l’heure tardive ou le dimanche ne changent pas le tarif. Vous avez aussi un problème au ras du sol ? Les graines tombées profitent aux rongeurs, sujet traité dans notre page [dératisation à Montreuil](/deratisation/montreuil).',
    ],
  },
  chiffres: [
    { valeur: '2 995', texte: 'logements vacants recensés à Montreuil, sur 54 472. Derrière un volet qui ne s’ouvre plus, un appui de fenêtre devient une place tranquille.', source: INSEE },
    { valeur: '111 934', texte: 'habitants sur 8,91 km² : les pignons, les appentis et les cours se touchent, si bien qu’un rebord fermé en a vite un autre à côté de lui.', source: GEO },
    { valeur: '12 kg', texte: 'de fientes par oiseau et par an, au plus, selon la Ville de Paris. Leur acidité s’en prend à la pierre et les débris obstruent les évacuations d’eau.', source: PARIS_PIGEONS },
    { valeur: '2 œufs', texte: 'en général dans un nid de biset. Dès qu’ils sont pondus, la pose attend le départ des jeunes.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Pigeons à Montreuil : ce que chaque type de bâtiment leur laisse',
    intro: 'Du faubourg d’ateliers au château d’eau du plateau, la ville change de silhouette en quelques rues. Le point d’appui change avec elle, et la protection aussi.',
    zones: [
      {
        nom: 'Le Bas-Montreuil, toits de tuiles et appentis de tôle',
        texte: 'Vu d’en haut, le quartier ressemble à un puzzle : une maison basse, un atelier, un **appentis en tôle**, puis un immeuble plus grand. L’eau d’un toit coule sur le suivant, et l’oiseau suit le même chemin. Il guette depuis l’arête la plus haute, descend sur la pente, se glisse sous l’avancée. Avant de choisir une protection, nous repérons ces paliers : équiper le plus bas sans regarder celui du dessus ferait perdre une saison.',
        photo: photoVille('montreuil', 'toits-bas-montreuil.jpg', 'Vue plongeante sur des toits de tuiles rouges, des appentis de tôle et des jardins, puis les immeubles du Bas-Montreuil', 'Les **toits du Bas-Montreuil** : tuiles, tôles et pignons composent un escalier d’appuis à plusieurs hauteurs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Bas_Montreuil_depuis_Rue_Ravins_-_Montreuil_(FR93)_-_2020-10-22_-_2.jpg'),
      },
      {
        nom: 'Les bâtiments d’activité sur plusieurs niveaux',
        texte: 'Mozinor en donne l’exemple : un **bâtiment industriel à étages**, coiffé de toitures rouges. Dans ce genre d’ensemble, on trouve des baies très larges, des passages couverts et des conduits en façade. Une poutre au-dessus d’un quai de livraison peut offrir un dortoir à l’abri de la pluie. Le bon réflexe consiste à distinguer l’espace où l’on travaille, qu’un **filet** peut isoler, et le simple rebord, que des pics rendent inutilisable.',
        photo: photoVille('montreuil', 'mozinor.jpg', 'Les toitures rouges et les étages du bâtiment industriel Mozinor', 'Un **bâtiment d’activité à étages** : passages couverts, longues baies et toitures demandent chacun leur réponse.', 'Teknad', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mozinor_-_toitures.jpg'),
      },
      {
        nom: 'La mairie et le centre',
        texte: 'La façade de l’hôtel de ville aligne arcades, fenêtres et bandeaux avec une régularité parfaite. Les immeubles du centre, plus modestes, reprennent parfois ce vocabulaire : une **corniche**, un balcon à dalle épaisse, un dessus de vitrine. Sur une ligne continue, l’occupation se lit par les traînées claires sous le rebord. Nous mesurons la longueur touchée et celle qui la prolonge, car l’oiseau repoussé glisse vers le premier mètre laissé libre.',
        photo: photoVille('montreuil', 'hotel-de-ville-facade.jpg', 'Le corps central de l’hôtel de ville de Montreuil, ses drapeaux, ses arcades et ses fenêtres alignées', 'L’**hôtel de ville** et ses lignes droites : sur ce type de façade, un rebord se protège d’un bout à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Montreuil_Seine_St_Denis_5.jpg'),
      },
      {
        nom: 'Les petites résidences à jardin, comme les Castors du Clair-Logis',
        texte: 'Deux ou trois niveaux, un toit de tuiles, des **balcons à jardinières** et un grand arbre tout près : le décor plaît autant au promeneur qu’au ramier. Ici, la question porte moins sur la corniche que sur les bacs, les branches proches et les avancées de toit. Une jardinière garnie toute l’année laisse peu de place. Vide de novembre à mars, elle fait une coupe prête à recevoir quelques tiges.',
        photo: photoVille('montreuil', 'castors-clair-logis.jpg', 'Haie persistante taillée devant un petit immeuble à toit de tuiles, balcons à jardinières et grand arbre', 'Le **lotissement des Castors du Clair-Logis** : des balcons fleuris, un arbre voisin, deux espèces de pigeons possibles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lotissement_Castors_Clair_Logis_Montreuil_Seine_St_Denis_1.jpg'),
      },
      {
        nom: 'Le Bel-Air et le plateau',
        texte: 'Au Bel-Air, le **château d’eau** se dresse sur ses piliers de béton devant des immeubles. Dans ce type d’habitat collectif, on cherche moins sous les tuiles que sur les toits-terrasses, dans les loggias et autour des locaux techniques. L’appui peut se trouver sous une dalle, derrière un garde-corps plein ou au pied d’un caisson de ventilation. Le bailleur ou le syndic détient alors la clé du toit : sans lui, nous pouvons fermer votre loggia, pas traiter l’origine du va-et-vient.',
        photo: photoVille('montreuil', 'chateau-d-eau-bel-air.jpg', 'Le château d’eau du Bel Air sur ses piliers de béton, devant des immeubles, à Montreuil', 'Le **château d’eau du Bel-Air** et ses voisins de béton : sur le plateau, on regarde les dalles et les loggias.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Eau_Bel_Air_Montreuil_Seine_St_Denis_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un pigeon d’atelier ou un pigeon de jardin ? Quatre images pour trancher',
    intro: 'Montreuil a des poutres et des parcs, donc de quoi loger deux espèces aux goûts opposés. Le lieu où vous trouvez l’oiseau donne déjà un indice, son plumage confirme.',
    items: [
      {
        nom: 'Biset : il cherche une poutre, une niche, un trou',
        texte: 'Cou irisé, corps gris, silhouette que tout le monde connaît. Ses ancêtres sauvages nichaient dans les **falaises**, et une ancienne ouverture de monte-charge reproduit assez bien la fente de rocher. Il peut reprendre un nid déjà utilisé. C’est pourquoi un trou bouché au bon moment vaut mieux qu’un traitement répété chaque trimestre.',
        photo: { ...PH_BISET, legende: 'Deux **bisets** au sol. En hauteur, ils préfèrent une cavité sèche à une branche.' },
      },
      {
        nom: 'Ramier : il cherche une fourche ou une jardinière',
        texte: 'Il est massif, sa poitrine tire sur le rose, et l’adulte porte une **marque blanche de part et d’autre du cou**. Près des Beaumonts, du parc Montreau ou des Guilands, il a des arbres à disposition. S’il choisit votre balcon plutôt qu’un feuillage, c’est qu’un bac profond lui convient. On protège l’ouverture du balcon, pas l’arbre.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** et ses jeunes : l’adulte montre sa tache claire, les petits en sont encore dépourvus.' },
      },
      {
        nom: 'Le nid, posé sur trois fois rien',
        texte: 'Une plateforme maigre, des tiges sèches, parfois du fil ramassé on ne sait où. Vérifiez la présence d’**œufs** avant toute chose, sans toucher. L’article L. 424-10 du code de l’environnement protège les nids et leur contenu contre une destruction volontaire. Un nid garni reste en place ; un nid de pigeon des villes vide et délaissé peut partir.',
        photo: { ...PH_NID, legende: 'Dans ce bac, **deux œufs** : le chantier change de date, pas de nature.' },
      },
      {
        nom: 'La couche de fientes, mémoire du perchoir',
        texte: 'Son épaisseur dit depuis quand la place est prise, son tracé montre où l’oiseau se tient. Dans un local fermé, elle sèche et s’effrite. L’**ornithose**, une infection des poumons, se transmet en respirant ces poussières. On mouille, on racle, on emballe. Le balai et l’aspirateur domestique remettraient tout en suspension.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt sec** sur un rebord : à humidifier avant le moindre geste.' },
      },
    ],
  },
  local: {
    titre: 'Loft, bureau, école : pourquoi les pigeons retrouvent l’ancien bâtiment sous le nouveau',
    paras: [
      'Une transformation soigne l’intérieur. Les cloisons sont neuves, le sol est chauffant, la cuisine brille. Dehors, le linteau en saillie, la **console métallique** et l’auvent qui protégeait les caisses n’ont pas bougé. Personne ne les regarde plus, parce que personne ne s’en sert. L’oiseau, lui, évalue la largeur, l’abri et la hauteur : le reste de l’histoire lui est égal.',
      'Il y a également les **ouvertures devenues muettes**. Une bouche d’aération sans grille, un châssis qui ne ferme plus, une trappe sous le toit. Si vous entendez un roucoulement derrière une cloison, cherchez de ce côté avant d’accuser la toiture entière. On ne condamne cependant jamais un passage sans avoir contrôlé qu’il ne reste ni adulte, ni œuf, ni petit derrière.',
      'Le relief ajoute sa part. La ville grimpe du Bas-Montreuil vers le plateau, et une rue en pente place le toit d’une maison à la hauteur du deuxième étage d’en face. Votre fenêtre peut dominer un perchoir que son propriétaire ne voit pas. Une photo prise de chez vous rend alors service à tout le monde, à condition d’être transmise **avec tact**.',
      'Quant aux **murs à pêches**, bâtis pour garder la chaleur autour des arbres fruitiers, ils rappellent qu’un simple mur bien exposé fait déjà un abri. Si votre jardin touche une parcelle ancienne, n’y laissez ni grain ni pain. Le reste de la solution se trouve sur la maison : avancée de toit, appui de lucarne, dessus de volet roulant.',
    ],
  },
  intervention: {
    titre: 'Notre dépigeonnage à Montreuil (93100), de la première photo au dernier câble',
    etapes: [
      { t: 'Comprendre à quoi servait l’endroit', x: 'Racontez-nous le bâtiment : ancien atelier, pavillon, résidence, local commercial. Ajoutez une vue d’ensemble et un gros plan. Un rebord ou un balcon se chiffre **à partir de 150 € TTC avec la pose** ; pour un toit, une façade, une cour ou des combles, nous établissons un devis gratuit ([grille des prix pigeons](/tarifs/pigeons)).' },
      { t: 'Contrôler les cavités', x: 'Avant de fermer quoi que ce soit, nous regardons derrière la grille, sous la tôle, au fond de la niche. Un nid occupé repousse la fermeture à l’**envol des jeunes**. Un trou vide peut être traité dans la même intervention que le nettoyage.' },
      { t: 'Assainir le support', x: 'Eau en pluie fine, raclage, ramassage, puis **désinfection**. L’équipe porte protection respiratoire, gants et combinaison. Cette étape révèle aussi l’état réel du mur : brique friable, métal rouillé et ciment sain ne reçoivent pas la même attache.' },
      { t: 'Poser ce qui correspond à la forme', x: 'Filet devant un volume, pics sur une ligne, fil tendu au-dessus d’un garde-corps, grillage sur une ouverture de combles. La pose bénéficie d’une **garantie d’un an** : si un oiseau découvre un détour, nous revenons l’ajuster.' },
    ],
  },
  cas: {
    titre: 'Exterminateur ou poseur de protections ? À Montreuil, cinq situations donnent la réponse',
    cas: [
      { t: 'Le loft et sa poutre extérieure', x: 'Imaginons une ancienne potence de levage, au-dessus de l’entrée. Les visiteurs regardent où ils marchent. Personne ne veut la démonter, elle fait le charme du lieu. Des pics étroits sur l’arête supérieure la laissent visible et la rendent inconfortable pour un oiseau.' },
      { t: 'L’appentis sous les chambres', x: 'Situation type : trois pigeons marchent sur la tôle dès l’aube, et la chambre est juste au-dessus. Le bruit vient des pattes, la salissure du faîte voisin. Nous comparerions deux options sur devis, protéger l’arête où ils arrivent ou fermer l’avancée où ils s’abritent.' },
      { t: 'La grille disparue', x: 'Une bouche d’air sans protection, au premier étage d’une façade de brique. Des plumes en sortent. Dans ce scénario, la première visite sert à savoir si la cavité est habitée. Le grillage arrive ensuite, avec des mailles qui laissent respirer le mur.' },
      { t: 'Le local d’activité fermé l’été', x: 'Rideau baissé en juillet, réouverture en septembre, et le passage couvert a trouvé de nouveaux locataires. Prenons ce cas d’école : on dégage le sol à l’humide, on attend si un petit est présent, puis un filet ferme le haut du passage en laissant les piétons circuler.' },
      { t: 'Le jardin partagé et la maison voisine', x: 'Supposons que des graines soient jetées près d’un potager et que les salissures se concentrent sur le toit d’à côté. La protection se place sur la maison. La discussion, elle, se place au jardin : sans nourriture au sol, les visites perdent leur intérêt.' },
    ],
  },
  quiPaie: {
    titre: 'Ancien atelier, copropriété, pavillon : à qui adresser la facture du dépigeonnage ?',
    paras: [
      '**Vous êtes chez vous, seul propriétaire :** la dépense vous revient, du rebord au faîtage. Dans un atelier devenu habitation, relisez l’acte ou le règlement s’il en existe un. Un toit que l’on croit privatif peut appartenir à plusieurs lots, et un auvent sur rue peut concerner le commerce du bas.',
      '**Vous louez :** Service-public.fr range le nettoyage courant des terrasses et des auvents, ainsi que le dégorgement des gouttières, parmi les réparations locatives. L’entretien est donc pour vous. La fixation d’un filet ou de pics suppose l’**accord du propriétaire**, à demander par écrit avec notre devis en pièce jointe.',
      '**Vous partagez les murs :** façade, cour et toiture se décident avec le syndic. Un copropriétaire peut signaler, photographier, demander un point à l’ordre du jour, mais il ne perce pas un mur commun de sa propre initiative. Notre article [qui paie quoi en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend ces cas un par un.',
    ],
  },
  faq: [
    { q: 'Mon loft est un ancien atelier du Bas-Montreuil : par où les pigeons entrent-ils ?', a: 'Regardez d’abord les ouvertures qui n’ont plus d’usage : bouche d’aération, trappe, châssis cassé, passage de gaine. Suivez ensuite les traînées claires sur le mur. Un contrôle de la cavité s’impose avant de la fermer.' },
    { q: 'Quel budget prévoir pour des pigeons à Montreuil ?', a: 'Un balcon ou un rebord démarre à **150 € TTC**, matériel posé. Un toit d’atelier, une façade ou une cour font l’objet d’un devis gratuit. Les critères sont expliqués sur la page [prix du dépigeonnage](/tarifs/pigeons).' },
    { q: 'Les pigeons marchent sur ma tôle le matin : peut-on faire cesser ce bruit ?', a: 'Oui, en leur retirant l’envie de se poser là. Il faut trouver le point d’arrivée, d’ordinaire l’arête ou le mur qui domine la tôle. Une fois ce bord protégé, la pente seule les intéresse moins, car ils y glissent.' },
    { q: 'Faites-vous le dépigeonnage des toits à Montreuil ?', a: 'Oui, sur les toitures et sur les façades, avec un devis préalable. L’accès est étudié à ce moment-là, nacelle si besoin. Dites-nous si une cour étroite, une pente ou un portail limite le passage : cela oriente le choix.' },
    { q: 'Je loue un atelier à Montreuil et le rebord est au-dessus de ma porte : qui décide ?', a: 'Le propriétaire du mur, ou la copropriété s’il y en a une. Transmettez une photo et notre devis. En attendant, le nettoyage humide du seuil limite les glissades, sans régler la cause.' },
    { q: 'Une usine vide borde mon immeuble : pouvez-vous y entrer ?', a: 'Pas sans l’autorisation de son propriétaire. Nous pouvons en revanche protéger votre côté : appuis, balcons, avancée de toit. Pour le bâtiment fermé, adressez un courrier à celui qui le possède, et informez la mairie si l’état des lieux vous inquiète.' },
    { q: 'Les murs à pêches attirent-ils des pigeons dans les jardins ?', a: 'Le mur n’est pas en cause à lui seul. Des semis, du compost ouvert ou du grain répandu peuvent intéresser un ramier. Couvrez les jeunes plants, ramassez les graines, et surveillez surtout la maison : c’est elle qui offre un abri durable.' },
    { q: 'Habiter près du parc des Beaumonts change-t-il quelque chose ?', a: 'Vous pouvez y voir davantage de ramiers dans les arbres, ce qui n’a rien d’inquiétant. L’affaire commence quand l’un d’eux apporte des tiges dans un bac. Retirez-les tant qu’il n’y a aucun œuf, puis comblez le vide.' },
    { q: 'Ma résidence du Bel-Air a un toit-terrasse : qui faut-il prévenir ?', a: 'Le bailleur ou le syndic, seuls à pouvoir ouvrir l’accès et commander des travaux là-haut. Indiquez la cage d’escalier et l’étage touchés. Si plusieurs logements écrivent en même temps, le problème cesse de paraître isolé.' },
    { q: 'Combien de fois par an un couple peut-il nicher ?', a: 'Le biset peut mener jusqu’à 7 ou 8 couvées en une année, d’après Wikipédia. Attendre l’hiver n’est donc pas un plan. La bonne période, c’est celle où le nid est vide, quelle que soit la saison.' },
    { q: 'Y a-t-il une loi qui interdit d’enlever les œufs ?', a: 'Le code de l’environnement, à l’article L. 424-10, interdit la destruction, l’enlèvement ou la dégradation intentionnels des œufs et des nids. Nous nous y tenons. Notre guide [nid de pigeon au balcon](/blog/nid-de-pigeon-balcon-enlever) explique comment patienter.' },
    { q: 'Vos pics abîmeront-ils une vieille façade en brique ?', a: 'Le support est examiné avant tout. Une brique saine accepte une fixation dans le joint ou un collage adapté ; une brique qui s’effrite réclame d’abord une réparation. Si la pose risque d’aggraver l’état du mur, nous vous le disons.' },
    { q: 'Le filet va-t-il gâcher l’allure industrielle de mon bâtiment ?', a: 'Tendu dans l’embrasure et de teinte sombre, il se fond dans l’ombre des grandes baies. À quelques mètres, on ne remarque plus guère que le câble du pourtour. Sur une poutre décorative, préférez des pics fins.' },
    { q: 'Un effaroucheur sonore serait-il plus simple ?', a: 'Vos voisins s’en lasseraient avant les oiseaux. Un bruit répété sans conséquence devient un décor. Nous n’en proposons pas, et nous ne lâchons pas non plus de rapace : fermer l’accès reste la réponse la plus stable.' },
    { q: 'Quel traitement appliquez-vous sur les surfaces ?', a: 'De l’eau pour décoller les salissures sans poussière, puis une désinfection. Aucun répulsif miracle, aucun poison, aucune glu. La tenue des attaches dépend bien plus de la propreté du mur que d’un flacon.' },
    { q: 'Mon enfant a touché des fientes sur le balcon : faut-il s’alarmer ?', a: 'Lavez-lui les mains au savon et changez les vêtements salis. Un contact bref avec une petite trace expose peu. C’est la poussière d’un gros dépôt sec, respirée, qui pose problème. En cas de fièvre ou de toux ensuite, parlez-en à un médecin.' },
    { q: 'Des insectes se promènent autour d’un vieux nid : dois-je m’en occuper ?', a: 'Oui, après avoir vérifié que le nid est vide. Isolez la pièce, photographiez une bête et envoyez-la-nous. Si vous avez des piqûres la nuit, comparez avec les signes décrits sur la page [punaises de lit à Montreuil](/punaises-de-lit/montreuil).' },
    { q: 'Puis-je continuer à nourrir les mésanges ?', a: 'Une mangeoire renversée finit en repas pour pigeons. L’article 120 du règlement sanitaire départemental interdit les dépôts de graines ou de nourriture qui les attirent. Renoncez au moins au grain en vrac et aux miettes sur l’appui.' },
    { q: 'Et si j’habite de l’autre côté de la limite, à Bagnolet ou à Vincennes ?', a: 'Nous venons aussi à Bagnolet, Vincennes, Saint-Mandé, Fontenay-sous-Bois, Romainville, Noisy-le-Sec et Rosny-sous-Bois. Côté capitale, lisez [dépigeonnage à Paris 20e](/depigeonnage/paris-20). Le cadre général est décrit sur [notre service pigeons](/services/pigeons).' },
    { q: 'Que mettre dans mon premier message ?', a: 'L’ancien et le nouvel usage du bâtiment, si vous les connaissez, l’étage, et deux images. Envoyez le tout sur WhatsApp au **07 68 07 72 19**. Précisez **urgence** si l’eau entre ou si un oiseau est enfermé.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Montreuil (Seine-Saint-Denis)', 'Bas et Haut-Montreuil, ateliers, habitat, parcs'),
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
      titre: 'Se débarrasser des pigeons à Montreuil (93100) : l’essentiel avant d’appeler',
      points: [
        '**Cherchez l’ancien usage** : poutre, trappe, auvent et bouche d’air sont les premiers suspects.',
        '**Une cavité** se contrôle avant de se fermer, jamais l’inverse.',
        '**Un nid garni** reste à sa place jusqu’au départ des petits.',
        '**Un volume** appelle un filet, **une ligne** appelle des pics.',
        '**Un dépôt sec** se mouille d’abord, masque FFP2 sur le visage.',
        '**Toits et façades** : nous intervenons aussi, toujours sur devis.',
        '**150 € TTC** : prix de départ d’un balcon ou d’un rebord, pose comprise et garantie un an ([tarifs](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Les logements vacants viennent de l’Insee, le poids des fientes de la Ville de Paris, le nombre d’œufs d’une encyclopédie en ligne. Envie de voir le résultat concret ? Voici [un balcon nettoyé puis équipé d’un filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un nid de moineau, de martinet ou d’hirondelle dans la même façade change tout : ces oiseaux sont protégés, leur nid également, et aucune ouverture ne doit être fermée. Un doute sur l’animal ? Passez par [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-pigeons à Montreuil : un équipement pour chaque reste d’atelier',
      intro: 'Un dépigeonnage durable part de la forme laissée par l’ancien usage ; le choix du matériel vient après. Deux solutions peuvent se combiner sur un même mur.',
      items: [
        { t: 'Sur la potence, le linteau, l’enseigne', x: 'Des **pics en inox** occupent la largeur utile. Sur un profil métallique mince, une rangée peut convenir ; sur un linteau profond, il en faut davantage pour ne laisser aucun replat au fond.' },
        { t: 'Devant le passage couvert', x: 'Un **filet sur mesure**, tendu sur câble, ferme la partie haute et garde le passage au sol. Ses bords longent le mur sans interstice, car un oiseau explore d’abord les coins.' },
        { t: 'Au-dessus du garde-corps', x: 'Le **fil tendu** retire l’appui sans couper la vue. Il a sa place sur une passerelle, une coursive ou un balcon filant où des pics gêneraient les mains.' },
        { t: 'Dans la trappe ou sous le toit', x: 'Un **grillage** laisse passer l’air et arrête l’oiseau. Nous ne le fixons qu’après avoir inspecté le volume derrière, combles compris.' },
        { t: 'Sur tout ce qui est sali', x: 'Le **nettoyage humide** précède la pose, et la désinfection le suit. Il se commande aussi seul, par exemple avant de reprendre possession d’un local resté clos.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre équipe regarde à Montreuil avant de proposer un dépigeonnage',
      items: [
        { t: 'L’état du mur', x: 'Un enduit creux ou une tôle percée ne tiendront pas un câble. Vous le savez avant de signer, et non le lendemain d’un coup de vent.' },
        { t: 'La présence d’animaux', x: 'Chaque cavité est observée. Emmurer un oiseau serait cruel, et vous le sentiriez au bout de quelques jours.' },
        { t: 'Les usages d’aujourd’hui', x: 'Une porte doit s’ouvrir, un store descendre, une ventilation souffler. La protection s’organise autour de la vie du lieu.' },
        { t: 'Les hauteurs autour', x: 'Un pignon qui domine votre toit peut ramener les visiteurs. Nous vous le montrons sur la photo, même s’il appartient au voisin.' },
        { t: 'Le coût réel', x: 'Le prix écrit distingue le nettoyage, la fourniture et l’accès. Venir un samedi soir n’ajoute aucune ligne au dépigeonnage.' },
        { t: 'Le sort de l’oiseau', x: 'Il repart vivant et cherche ailleurs. Capturer, empoisonner ou stériliser ne fait pas partie de nos méthodes.' },
      ],
    },
    attente: {
      titre: 'D’ici la pose à Montreuil : cinq gestes utiles, cinq erreurs',
      faire: [
        'Repérer l’**heure** des allées et venues et le point d’arrivée.',
        'Débarrasser l’**auvent** ou la coursive des objets oubliés.',
        'Photographier les **ouvertures anciennes** depuis l’intérieur.',
        'Garder un **passage propre** devant la porte, à l’eau.',
        'Demander au **propriétaire** son accord écrit pour les fixations.',
      ],
      eviter: [
        'Boucher une **bouche d’air** avec un chiffon ou de la mousse.',
        'Marcher sur une **tôle** ou une verrière pour voir de plus près.',
        'Passer l’**aspirateur** sur un tas de fientes.',
        'Poser de la **glu**, un piège ou du grain traité.',
        'Retirer un nid **sans l’avoir observé** deux fois.',
      ],
      note: 'Des grattements derrière une cloison de loft ne viennent pas forcément d’un oiseau. Notre guide des [bruits de faux plafond](/blog/bruits-faux-plafond-quel-animal) aide à distinguer les suspects.',
    },
    tarifsIntro: 'À Montreuil, le prix d’un dépigeonnage dépend surtout de ce qu’on découvre derrière la façade : une simple ligne à équiper reste au tarif d’entrée, une série d’ouvertures sur un ancien atelier appelle un devis.',
    garantie: {
      titre: 'Un an de garantie : comment un bâtiment ancien met la pose à l’épreuve',
      paras: [
        'Un vieux mur travaille. Le métal se dilate au soleil, un joint s’effrite, une gouttière goutte au même endroit. Passé le premier hiver, observez les attaches depuis le sol, avec des jumelles si vous en avez. Un câble qui a pris du jeu fait une vague : c’est le détail à nous signaler.',
        'Durant douze mois, si un pigeon contourne la protection posée, nous revenons la **reprendre**. La garantie porte sur notre pose à l’endroit traité. Une nouvelle ouverture créée par des travaux, ou un rebord que vous n’aviez pas souhaité équiper, ferait l’objet d’une étude à part.',
      ],
    },
    pros: {
      titre: 'Ateliers, bureaux partagés, écoles, syndics de Montreuil : adapter la protection au métier',
      intro: 'La commune garde des lieux de travail au milieu des logements. Un même toit peut couvrir un artisan, un studio et trois familles, avec des horaires qui ne se ressemblent pas.',
      items: [
        { t: 'Artisans et petites industries', x: 'Une matière première salie se jette. Nous isolons la zone de stockage du haut du volume, sans gêner un palan, un portail ou une extraction d’air.' },
        { t: 'Bureaux et espaces de travail', x: 'Terrasse d’étage, appuis de baies, local à vélos : le dépigeonnage se programme en fonction de l’occupation des lieux, et l’accueil sait quelles fenêtres garder closes.' },
        { t: 'Copropriétés d’anciens ateliers', x: 'Toit commun, cour commune, façades hétéroclites : nous chiffrons chaque partie séparément pour faciliter le vote. Voyez notre page [copropriétés](/professionnels/coproprietes).' },
        { t: 'Établissements recevant du public', x: 'Préau, auvent d’entrée, passage couvert : les surfaces accessibles aux enfants sont nettoyées à l’humide, puis protégées hors de leur portée. Tous les secteurs figurent dans l’espace [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des pigeons à Montreuil quand un lieu change de vie',
      items: [
        { t: 'Penser aux oiseaux avant les travaux', x: 'Une rénovation est l’occasion de grillager les bouches d’air et de reprendre les appuis. C’est plus simple quand l’artisan est déjà sur place.' },
        { t: 'Faire vivre les auvents', x: 'Un abri extérieur encombré de palettes et de pots attire parce qu’il est tranquille. Dégagez-le, passez-y, éclairez-le le soir.' },
        { t: 'Contrôler les locaux fermés', x: 'Avant de tirer le rideau pour plusieurs semaines, faites le tour des châssis et des trappes. Un carreau manquant suffit à changer une réserve en dortoir.' },
        { t: 'Vider les mangeoires au sol', x: 'Grain, pain dur, restes de pique-nique : tout ce qui traîne nourrit aussi les rongeurs. Notre article sur [le nourrissage des oiseaux et les rats](/blog/nourrir-oiseaux-pigeons-attire-rats) montre l’enchaînement.' },
        { t: 'Garder un œil sur la gouttière', x: 'Plumes et tiges s’accumulent dans le coude de descente. Un dégorgement à l’automne évite l’infiltration dans un mur déjà ancien.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Montreuil (93100) : les cas où l’on n’attend pas lundi',
      paras: [
        'Un oiseau enfermé dans un atelier, une évacuation bouchée qui renvoie l’eau vers le plafond, un accès unique rendu glissant, une denrée exposée aux salissures : voilà de vraies raisons d’appeler en **urgence**. Coupez l’accès à la zone, protégez ce qui craint l’eau, laissez l’oiseau au calme et ne grimpez pas.',
        'Le **07 68 07 72 19** répond aussi en soirée et le week-end, au prix habituel. Nous trions avec vous ce qui relève de la mise en sécurité, du nettoyage et de la pose. Si un pigeon est blessé, un centre de soins de la faune sauvage saura le prendre en charge.',
      ],
    },
    mairieNote: 'La **mairie de Montreuil** s’occupe de la rue et des parcs, pas de votre toit. Un mur privé relève de son **propriétaire**, un immeuble partagé de son **syndic**. Un dépôt régulier de nourriture sur l’espace public peut être signalé aux services de la ville.',
  },
}

export default fiche
