// Mites à Vaires-sur-Marne (25/12/2026). Angle : le slalom. Sur le stade d’eau vive de la ville, un parcours se gagne porte après porte, dans l’ordre, et une porte manquée se paie ; contre les mites, on énumère les portes à franchir (espèce, source, cocons, textiles, contrôle) et ce que coûte celle que l’on saute.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vaires-sur-marne.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77479', 'Vaires-sur-Marne')
const INSEE = { label: 'Insee, dossier complet, Vaires-sur-Marne (77479) : logements par type et époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77479' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'En canoë slalom, aller vite ne sert à rien si l’on rate une porte. Vaires-sur-Marne, qui a accueilli ces épreuves en 2024, le sait mieux que d’autres. Un traitement contre les mites se court de la même manière : reconnaître l’insecte, atteindre la source, retirer les cocons, soigner les textiles, contrôler. Cinq portes, un seul ordre, et nous les passons avec vous.',
  societe: {
    titre: 'Société de désinsectisation à Vaires-sur-Marne (77360) : passer toutes les portes, dans l’ordre',
    paras: [
      'Voici une descente ratée, type. On voit un papillon, on achète un aérosol, on pulvérise, on respire. Deux semaines plus tard, tout recommence. La première porte, celle de l’**identification**, a été contournée ; la deuxième, celle de la **source**, n’a même pas été vue. Le métier d’une **société de désinsectisation** est de ne pas s’élancer avant d’avoir lu le parcours.',
      'Il y a deux parcours, d’ailleurs. Celui de la **mite alimentaire** se dispute dans la cuisine et ses annexes, parmi les farines, les céréales, les noix, les épices, les croquettes. Celui de la **mite des vêtements** traverse l’armoire, le dessous des tapis, le coffre à couvertures : tout ce qui contient laine, soie, plume, feutre ou cuir. Prendre l’un pour l’autre fait perdre des semaines.',
      'Vaires réunit **13 931 habitants** sur **6,06 km²** (Insee), entre la Marne et les voies ferrées. Nos techniciens **Certibiocide** y descendent depuis Saint-Maurice par l’A4, puis l’A104, tous les jours de la semaine. Des boutons au réveil appellent une autre page, celle des [punaises de lit à Vaires-sur-Marne](/punaises-de-lit/vaires-sur-marne) ; des crottes noires près d’un sac percé mènent à la [dératisation à Vaires-sur-Marne](/deratisation/vaires-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '52,6 %', texte: 'des ménages vairois occupent leur logement depuis dix ans ou plus : le temps, pour un tapis ou une valise de laine, de disparaître de la mémoire.', source: INSEE },
    { valeur: '39,8 %', texte: 'des logements sont des maisons (2 501 en 2023), avec un parcours qui peut passer par le garage, les combles ou un abri.', source: INSEE },
    { valeur: '50 jours', texte: 'pour un cycle typique de mite alimentaire, dans une fourchette de 30 à 300. Une porte manquée se découvre donc avec retard.', source: WIKI_EN_PLODIA },
    { valeur: '−18 à −20 °C', texte: 'pendant deux semaines au moins : la température à tenir pour qu’un lainage congelé passe vraiment la porte du froid.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Vaires-sur-Marne : la porte la plus difficile de chaque secteur',
    intro: 'Le parcours reste le même partout, l’obstacle change. Du centre aux bords de l’eau, voici où l’on se fait surprendre, selon le type d’habitation.',
    zones: [
      {
        nom: 'La gare de Vaires-Torcy et le centre',
        texte: 'Petits immeubles, pavillons et commerces se côtoient près de la ligne P. La porte délicate est celle du **temps disponible**. Quand on part tôt et que l’on rentre tard, on trie le placard en deux fois, un soir puis un autre. Entre les deux, un paquet sain touche un paquet infesté. Mieux vaut une seule étagère triée jusqu’au bout, avant le traitement, qu’une cuisine entière commencée.',
        photo: photoVille('vaires-sur-marne', 'gare.jpg', 'La façade de la gare de Vaires-Torcy', 'La **gare de Vaires-Torcy** : contre les mites alimentaires, une étagère triée jusqu’au bout vaut mieux qu’une cuisine à moitié vidée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Vaires_Torcy_-_Vaires-sur-Marne_(FR77)_-_2022-10-16_-_4.jpg'),
      },
      {
        nom: 'Le parc de l’Aulnay',
        texte: 'Des immeubles modernistes de **1968**, des balcons, des caves. La porte difficile se trouve **en bas** : la cave. On y dépose un tapis, on ferme le cadenas, et la laine reste seule dans le noir. L’université du Kentucky range justement le vieux tapis de cave parmi les origines possibles d’une infestation. Avant de traiter la penderie, descendez avec une lampe et déroulez ce qui est roulé.',
      },
      {
        nom: 'Le quartier du Canal et l’écluse',
        texte: 'Le **canal de Chelles** double ici la Marne. Une péniche de passage, une maison riveraine, un cabanon : dans ces espaces, un plaid, un gilet de feutre ou un sac de provisions peuvent passer l’hiver. La porte à ne pas manquer est la **réouverture**. Au printemps, un textile resté enfermé se déplie dehors, se regarde au jour et se nettoie avant de rejoindre la maison.',
        photo: photoVille('vaires-sur-marne', 'ecluse.jpg', 'Une péniche engagée dans l’écluse de Vaires, sur le canal de Chelles', 'L’**écluse de Vaires** : sur un bateau comme dans un cabanon, une couverture de laine enfermée tout l’hiver se vérifie avant de rentrer.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Vaires_%C3%A9cluse.jpg'),
      },
      {
        nom: 'L’île de loisirs et les maisons proches de la Marne',
        texte: 'Entre le lac, les bois et la rivière, les jardins accueillent des oiseaux. La porte piégeuse est le **sac de graines**, que l’on croit hors course parce qu’il ne se mange pas à table. Or la mite alimentaire l’apprécie. Un nid abandonné sous un toit pose, lui, la question de la mite des vêtements, à cause de ses plumes. Ces deux points se contrôlent avant la cuisine et la chambre.',
        photo: photoVille('vaires-sur-marne', 'base-loisirs.jpg', 'L’île de loisirs de Vaires-Torcy et la Marne vues du ciel', 'L’**île de loisirs** et la Marne : dans les jardins voisins, un sac de graines pour oiseaux peut faire partie du parcours des mites.', 'Benh LIEU SONG (Flickr)', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Base_de_loisirs_de_Vaires-Torcy.jpg'),
      },
      {
        nom: 'Le stade nautique et les équipements sportifs',
        texte: 'Buvettes, vestiaires, locaux d’associations : ces lieux ferment, rouvrent, changent de mains. La porte critique est la **fin de saison**, quand reste une caisse de biscuits, de cacao ou de sucre. Une réserve vide et aspirée ne nourrit rien pendant les mois creux. Le même principe vaut pour les couvertures et les coussins garnis de plumes que l’on range pour l’hiver.',
        photo: photoVille('vaires-sur-marne', 'stade-nautique.jpg', 'Le bassin du stade nautique de Vaires-sur-Marne en juillet 2024', 'Le **stade nautique** de Vaires : dans un local fermé une partie de l’année, la réserve de denrées se vide avant la pause.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Stade_Nautique_Vaires_Marne_-_Vaires-sur-Marne_(FR77)_-_2024-07-28_-_15.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Première porte : reconnaître les mites de Vaires-sur-Marne en photos',
    intro: 'On ne choisit pas sa ligne avant d’avoir vu le bassin. Regardez ces quatre images, puis comparez avec ce que vous avez trouvé, insecte ou dégât.',
    items: [
      {
        nom: 'La mite de cuisine au repos',
        texte: 'Ailes repliées, elle ressemble à un petit éclat de bois en deux tons : **clair à l’avant, cuivré à l’arrière**. Elle se laisse voir sur les murs et les plafonds, à la tombée du jour. Les entomologistes l’appellent pyrale des fruits secs. Ses œufs, **100 à 300 par femelle**, sont déposés à proximité d’une denrée que les larves pourront manger.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et ses deux tons : si elle correspond à votre photo, le parcours commence dans les denrées.' },
      },
      {
        nom: 'La même, tombée derrière les bocaux',
        texte: 'Sans vie, elle se recroqueville et perd son éclat. Elle vous rend pourtant service : elle désigne une étagère. Ouvrez les paquets les plus proches en cherchant un **voile**, des grains qui restent collés ou une larve claire, parfois rosée. Rien ? Poursuivez vers la gauche, puis vers la droite, sans sauter un seul sachet.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : le premier paquet à ouvrir est celui qui se trouvait juste à côté.' },
      },
      {
        nom: 'La mite de l’armoire',
        texte: 'Un **centimètre au plus**, une teinte paille sans motif, et un goût prononcé pour l’obscurité. Quand on écarte les cintres, elle court se cacher. Elle vit sans manger ; toute la nourriture va aux larves, sur la laine, la soie ou la plume. La croiser en plein salon signifie en général qu’un textile vient d’être déplacé.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : unie, claire, discrète, elle oriente le parcours vers l’armoire et les tapis.' },
      },
      {
        nom: 'La trace laissée par ses larves',
        texte: 'Un trou isolé peut tromper ; un ensemble de signes, non. Cherchez à la fois la **fibre rongée**, un tube ou une plaque de **soie** et des **crottes** de même couleur que l’étoffe. Les endroits à palper sont l’encolure, l’intérieur des poignets et les coutures. Pas de soie, mais des mues velues : la piste de l’anthrène est ouverte.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites sur un lainage** : fibre, soie et crottes réunies permettent de conclure.' },
      },
    ],
  },
  local: {
    titre: 'Les pénalités : ce que coûte une porte manquée contre les mites à Vaires',
    paras: [
      '**Sauter l’identification** coûte un mauvais placard. On lave tous les pulls alors que l’insecte vient des flocons d’avoine, ou l’inverse. Le geste est utile en soi, mais la population visée n’a pas bougé. Or une photo suffit à éviter l’erreur : l’aile à deux couleurs renvoie à la cuisine, l’aile unie et dorée à la penderie.',
      '**Sauter la source** coûte un cycle entier. L’aliment infesté reste en place, les larves grandissent, une nouvelle vague de papillons sort environ cinquante jours plus tard, plus tôt si la pièce est chaude. L’université du Kentucky insiste : écraser les adultes ne règle rien. Il faut ouvrir farines, semoules, fruits secs, chocolat, lait en poudre, nourriture du chien, puis se séparer de ce qui est touché.',
      '**Sauter les cocons** coûte la confiance. On a tout jeté, on se croit arrivé, et un papillon traverse la pièce. La larve avait quitté le paquet avant le tri, pour s’installer dans un angle de plafond ou un trou d’étagère. Cette porte est haute, mal éclairée, et c’est elle que l’on oublie. Chez les Vairois installés depuis longtemps, elle peut se cacher derrière un meuble qui n’a pas bougé depuis l’emménagement.',
      '**Sauter le textile oublié** coûte une saison. Avec la mite des vêtements, tout peut prendre d’un mois à deux ans. Une écharpe coincée derrière un tiroir, un chapeau au fond d’un carton, et les larves disposent d’une base arrière. Les vêtements portés régulièrement sont rarement atteints : cherchez donc ce que vous n’avez **pas** mis depuis l’an dernier. La bonne question n’est pas « qu’est-ce qui est troué ? » mais « qu’est-ce qui n’a pas bougé ? ».',
    ],
  },
  intervention: {
    titre: 'Le parcours de notre traitement anti-mites à Vaires-sur-Marne (77360)',
    etapes: [
      { t: 'Lire le bassin', x: 'Avant de venir, nous regardons vos images et nous vous questionnons : quelle pièce, quel moment, quels objets. L’espèce est nommée et le prix fixé, à partir de **120 € TTC pour une pièce**. Une maison entière ou un local professionnel reçoit un devis gratuit ([voir les tarifs](/tarifs/mites)).' },
      { t: 'Remonter jusqu’à la source', x: 'Sur place, l’inspection part de l’endroit signalé et s’étend dans les deux sens. Denrées, tapis, malles, garage : chaque élément vu est coché, pour ne pas y revenir. Les sacs infestés sortent les premiers.' },
      { t: 'Franchir les portes étroites', x: 'Le traitement gagne ensuite les fentes : **aspirateur** à embout plat, puis **vapeur sèche** sur les tablettes, les plinthes ou les tapis qui la supportent. Un **insecticide professionnel** complète le travail là où les larves restent inaccessibles, jamais sur la nourriture, le linge ou la literie. Les lainages délicats passent par le **froid**.' },
      { t: 'Vérifier le chrono', x: 'Les pièges à phéromones servent d’arbitres : ils relèvent les mâles encore présents. Le technicien vous remet ses consignes, et une attestation si elle vous est demandée. Pendant **un an**, la garantie couvre un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vaires-sur-Marne (77360) : cinq parcours types, cinq portes ratées',
    cas: [
      { t: 'L’aérosol avant la photo', x: 'Situation type : un nuage dans le placard, des papillons à terre, plus aucun indice. On ne sait plus d’où ils venaient. Nous repartons de ce qui reste, soie, larves, grains collés, et nous vérifions chaque denrée. Le produit n’avait pas atteint l’intérieur des sachets.' },
      { t: 'La penderie parfaite et le tapis de l’entrée', x: 'Imaginons des housses neuves, des pulls lavés, et un nouveau trou en février. Le tapis de laine de l’entrée, coincé sous une commode, n’avait pas été regardé. On aspire ses deux faces, la vapeur sèche suit si la matière le permet, et la penderie est contrôlée une dernière fois.' },
      { t: 'Le pavillon et sa réserve de croquettes', x: 'Le sac de quinze kilos est au garage, les papillons dans la cuisine, et une porte de communication reste ouverte le soir. Le foyer est évacué, le sol du garage aspiré, puis on traite les angles des deux pièces. Le chien aura désormais une boîte à couvercle.' },
      { t: 'Le logement repris au parc de l’Aulnay', x: 'Cas imaginé : le nouvel occupant n’a encore rien rangé et trouve des cocons dans les taquets des étagères. C’est le bon moment pour traiter, puisque les meubles sont vides. Les photos partent au propriétaire le même soir, avec une demande écrite.' },
      { t: 'La buvette d’une association', x: 'Entre deux saisons, un carton de cacao et de biscuits est resté au fond du local. À la réouverture, des larves montent au mur. On jette, on aspire, on traite les fentes des rayonnages, et l’association adopte une règle : réserve vide à la fermeture.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Vaires-sur-Marne : qui prend le départ, qui règle la course ?',
    paras: [
      'Dans une ville où **60 % des ménages sont propriétaires** (Insee), la réponse est généralement immédiate : on habite son bien, on fait traiter ses placards et ses lainages, et l’on règle la facture. Pour un locataire dont les mites sont arrivées avec les courses ou un vêtement, il en va de même.',
      'Le **bailleur** entre en jeu lorsque l’infestation précède l’entrée dans les lieux. La loi du 6 juillet 1989, à son article 6, l’oblige à délivrer un logement décent et exempt d’espèces nuisibles et parasites. Pour le faire valoir, l’ordre compte aussi : photographier, écrire, attendre sa réponse, et seulement ensuite ranger ses provisions.',
      'Au parc de l’Aulnay comme dans les autres copropriétés, une cave commune ou un couloir relève du **syndic**. Le coût de la désinsectisation des parties communes peut être récupéré dans les charges. L’article [location et copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) détaille ces règles, et notre compte rendu précise l’espèce et les zones concernées.',
    ],
  },
  faq: [
    { q: 'Quel budget pour se débarrasser des mites à Vaires-sur-Marne ?', a: 'Une pièce, cuisine ou penderie, se traite **dès 120 € TTC**. Le devis est gratuit pour un pavillon complet, plusieurs pièces ou un professionnel. Ni la soirée ni le dimanche n’augmentent le prix ([tarifs](/tarifs/mites)).' },
    { q: 'Dans quel ordre agir quand on découvre des mites ?', a: 'Photographier, identifier, isoler la source, aspirer les fentes, puis protéger ce qui est sain. Commencer par la fin, c’est gaspiller ses efforts. Si vous hésitez à la deuxième étape, écrivez-nous avant de lancer un traitement au hasard.' },
    { q: 'J’ai une cave au parc de l’Aulnay : que faut-il y contrôler ?', a: 'Les tapis roulés, les couvertures, les vêtements en carton, les fauteuils garnis, puis les denrées sèches s’il y en a, farine ou légumineuses. Ouvrez avec une lampe, sans remonter tout de suite ce qui vous paraît touché.' },
    { q: 'Je garde un plaid de laine sur un bateau amarré au canal : quel risque ?', a: 'Un textile en laine, laissé longtemps au calme et dans l’ombre, peut nourrir des larves. À la reprise, dépliez-le au grand jour et passez les doigts dans les plis. Un lavage adapté à l’étiquette, puis un sac fermé, règlent la question pour l’hiver suivant.' },
    { q: 'La forêt et le lac tout proches expliquent-ils mes papillons ?', a: 'Rien ne permet de l’affirmer. De petits papillons de nuit entrent par les fenêtres sans être des mites. Si vous en retrouvez plusieurs, au même endroit, en plein hiver, l’origine est plus sûrement dans le logement. Une photo de l’aile permet de trancher.' },
    { q: 'Notre association stocke des denrées près du stade : comment éviter les mites ?', a: 'N’y laissez rien pendant la fermeture. En saison, conservez farine, cacao, biscuits et sucre dans des caisses à joint, et finissez les lots entamés avant d’en ouvrir d’autres. Un piège de surveillance, relevé à chaque réouverture, donne l’alerte.' },
    { q: 'Je vis ici depuis vingt ans : pourquoi des mites maintenant ?', a: 'Parce qu’il suffit d’un paquet, d’un achat d’occasion ou d’un nid abandonné, quelle que soit l’ancienneté. Avec la mite des vêtements, l’origine peut remonter à deux ans : pensez à ce que vous avez rangé et non à ce que vous avez acheté hier.' },
    { q: 'Que faire d’un sac de farine infesté : poubelle, compost ou congélateur ?', a: 'Un sac fermé, puis la poubelle extérieure. Le garder n’a pas d’intérêt, puisqu’il est souillé. Le congélateur convient à un petit sachet de graines que l’on veut conserver : **quatre jours à −18 °C**, d’après l’université du Kentucky.' },
    { q: 'Dois-je laver toute ma garde-robe ?', a: 'Tout ce qui contient une matière animale et partageait l’armoire touchée, oui. Lavage à chaud, sèche-linge ou pressing selon les consignes d’entretien. Le reste se secoue, se regarde et se remet en place une fois la penderie aspirée.' },
    { q: 'Un ver blanc descend d’un fil au-dessus de l’évier : qu’est-ce que c’est ?', a: 'Vraisemblablement une larve de mite alimentaire, de couleur blanc sale à rosée, longue de 12 à 14 mm. Elle a fini de manger et cherche où tisser son cocon. Retirez-la, puis ouvrez vos denrées : elle vient de l’une d’elles.' },
    { q: 'Comment savoir si c’est une mite ou un anthrène ?', a: 'La soie départage. Tubes ou plaques soyeuses : mite des vêtements. Larve velue, dépouilles, aucune soie : anthrène. Les lainages troués se ressemblent, mais la recherche diffère. Voyez [notre guide sur l’anthrène](/blog/anthrenes-origine-traitement).' },
    { q: 'Le cèdre protège-t-il une armoire ?', a: 'Rarement, selon l’université du Kentucky. Un vêtement propre dans une housse étanche est bien mieux protégé qu’un vêtement porté entouré de blocs de bois. Si des larves sont déjà là, aucun parfum ne remplace un traitement.' },
    { q: 'Pourquoi le piège attrape-t-il des mites tous les jours sans que cela s’arrête ?', a: 'Parce qu’il ne prend que des mâles. Ceux qui restent suffisent à féconder les femelles, et les larves ne sont pas attirées. Des prises régulières confirment surtout qu’une source reste active à proximité.' },
    { q: 'Peut-on traiter à la vapeur un canapé ou un tapis ancien ?', a: 'Cela dépend du support. La vapeur sèche apporte peu d’eau, mais une teinture fragile ou une colle ancienne peuvent réagir. Le technicien regarde la matière, et propose une autre voie, aspiration ou froid, si le doute subsiste.' },
    { q: 'Faut-il partir de chez soi pendant le traitement ?', a: 'Pas pour l’inspection, l’aspiration ou la vapeur. Lorsqu’un insecticide est appliqué, le technicien vous indique la pièce à laisser libre et le délai à respecter. Signalez dès l’appel un jeune enfant, une personne allergique ou un animal.' },
    { q: 'Les mites des aliments peuvent-elles rendre malade ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre une maladie. Leur présence souille cependant les denrées : soie, mues, déjections. On ne les consomme pas. Un symptôme après un repas se signale à un médecin ou à un pharmacien.' },
    { q: 'Et si je n’arrive pas à trouver la source ?', a: 'C’est une bonne raison de nous appeler, et le cœur de notre travail. Un œil extérieur inspecte ce que l’on ne remarque plus : décorations en épis, graines, dessous de caisson, tapis coincé sous un meuble.' },
    { q: 'Que comprend la garantie d’un an après le traitement ?', a: 'Si l’infestation traitée reprend dans les douze mois, nous revenons si besoin chercher ce qui la relance et compléter le traitement. Gardez vos photos et le piège : ils nous disent quelle porte réexaminer en premier.' },
    { q: 'Assurez-vous des traitements dans les villes qui touchent Vaires-sur-Marne ?', a: 'Oui : [Chelles](/mites/chelles), [Torcy](/mites/torcy) et [Noisiel](/mites/noisiel) sont limitrophes, et nous couvrons toute l’Île-de-France. La présentation complète se trouve sur [traitement contre les mites](/services/mites).' },
    { q: 'Qui répond au téléphone, et que faut-il dire ?', a: 'Un membre de l’équipe, au **07 68 07 72 19**. Décrivez ce que vous avez vu, où, et ce que vous avez déjà essayé, y compris les produits. Une photo sur WhatsApp permet à l’**exterminateur** de préparer le bon matériel.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Vaires-sur-Marne', 'stade d’eau vive et épreuves de 2024, canal de Chelles, île de loisirs, parc de l’Aulnay, quartiers'),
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
      titre: 'Se débarrasser des mites à Vaires-sur-Marne (77360) : le parcours en 7 portes',
      points: [
        '**Porte 1** : reconnaître l’espèce, à l’aile ou au dégât.',
        '**Porte 2** : trouver la source, paquet ou lainage, et la sortir du logement.',
        '**Porte 3** : retirer les cocons des angles, des taquets et des plinthes.',
        '**Porte 4** : laver, nettoyer à sec ou congeler les textiles de matière animale.',
        '**Porte 5** : surveiller avec des pièges, qui comptent mais n’éliminent pas.',
        '**Porte 6** : connaître le prix avant le départ, dès 120 € TTC la pièce ([tarifs](/tarifs/mites)).',
        '**Porte 7** : garder notre numéro ; urgence 7j/7 au même prix, garantie 1 an.',
      ],
    },
    barometre: 'Les nombres donnés sur cette page sont tirés de sources publiques, réunies tout en bas. Un article par parcours : [celui de la cuisine](/blog/mites-alimentaires-cuisine) et [celui de la penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Encore bloqué à la première porte ? Notre page [identifier un nuisible](/identifier-nuisible) montre les insectes que l’on confond avec les mites.',
    methodes: {
      titre: 'Élimination des mites : cinq techniques, et le moment où chacune sert',
      intro: 'Dans un traitement, une bonne technique au mauvais moment fait perdre la course. Nous les enchaînons dans cet ordre, en sautant seulement celles dont votre logement n’a pas besoin.',
      items: [
        { t: 'D’abord, trier', x: 'Tant que la source est là, rien d’autre n’a d’effet durable. Le tri porte sur les denrées sèches ou sur les matières animales, selon l’espèce reconnue.' },
        { t: 'Ensuite, aspirer', x: 'Rainures, trous de fixation, bords de moquette, haut des murs. L’aspiration dégage les fentes et prépare le terrain pour la suite. Son sac est évacué fermé.' },
        { t: 'Puis, chauffer', x: 'La vapeur sèche convient aux supports résistants : tablettes, carrelage, sommier, tapis solide. Aucun produit ne reste derrière elle.' },
        { t: 'Ou refroidir', x: 'Pour la soie, le feutre ou une laine fine. L’objet est emballé dans un sac étanche et reste au grand froid deux semaines au minimum. L’abréger revient à recommencer.' },
        { t: 'Enfin, cibler', x: 'Si l’inspection montre des larves dispersées, un insecticide réservé aux professionnels est appliqué dans les fentes. Des pièges à phéromones vérifient le résultat les semaines suivantes.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi courir avec une société de désinsectisation à vos côtés',
      items: [
        { t: 'Nous avons le plan', x: 'L’ordre des étapes évite les allers et retours. Vous savez à chaque moment ce qui est fait et ce qui reste.' },
        { t: 'Nous passons où c’est étroit', x: 'Dos de caisson, dessous de plinthe, angle au-dessus d’un meuble haut : le matériel est fait pour ces endroits.' },
        { t: 'Nous annonçons le prix au départ', x: 'Vos photos suffisent à l’établir. Le montant accepté est celui de la facture, même un jour férié.' },
        { t: 'Nous adaptons le traitement', x: 'Un traitement avec ou sans insecticide, selon le foyer, vos textiles, la présence d’enfants ou d’animaux. Vous donnez votre accord avant.' },
        { t: 'Nous restons discrets', x: 'Demandez un véhicule banalisé si vous le souhaitez. Personne, dans la rue, n’a besoin de connaître le contenu de vos placards.' },
        { t: 'Nous restons joignables après', x: 'Un an de garantie, des consignes écrites et une attestation pour un bailleur, un syndic ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Vaires-sur-Marne : les portes que vous pouvez passer seul',
      faire: [
        'Prendre une **photo nette** avant tout nettoyage.',
        'Sortir du logement la denrée **manifestement infestée**, en sac noué.',
        'Mettre les denrées saines **sous couvercle**, après les avoir ouvertes et regardées.',
        'Rassembler les lainages troués dans un **sac fermé**.',
        'Vérifier les **angles du plafond** de la cuisine et noter ce que vous y voyez.',
      ],
      eviter: [
        'Pulvériser **avant d’identifier** : les indices disparaissent, la source reste.',
        'Racheter des provisions **pour remplir** un placard non traité.',
        'Porter un tapis douteux d’une chambre à **l’autre**.',
        'Ranger pour l’été un pull **porté une seule fois** sans le laver.',
        'Croire la course finie au **premier soir** sans papillon.',
      ],
      note: 'Vous ne savez pas encore de quel insecte il s’agit ? Le guide [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les compare point par point.',
    },
    tarifsIntro: 'Un traitement contre les mites à Vaires-sur-Marne se chiffre selon le nombre de portes à passer : une pièce simple, une maison à plusieurs annexes, une réserve professionnelle. Le montant est connu avant le départ.',
    garantie: {
      titre: 'Mites de retour à Vaires-sur-Marne : la garantie d’un an, porte par porte',
      paras: [
        'Tous les cocons ne s’ouvrent pas le même jour. Un papillon peut donc apparaître après le traitement sans qu’il y ait de nouvelle ponte. Tuez-le, notez la date, regardez le piège. Si la semaine suivante est calme, la course suit son cours normal.',
        'Si plusieurs insectes arrivent à la suite, ou si une larve fraîche se montre, appelez. Notre **garantie d’un an** nous engage à revenir si besoin. Nous reprenons alors le parcours au début, en passant plus lentement là où nous avions coché trop vite.',
      ],
    },
    pros: {
      titre: 'Commerces, buvettes et clubs de Vaires-sur-Marne : un parcours adapté à l’activité',
      intro: 'Un local qui ferme l’hiver, une cuisine qui tourne chaque midi, une boutique au fil des saisons : le calendrier commande. Voir aussi [nos services aux professionnels](/professionnels).',
      items: [
        { t: 'Buvettes et restauration de loisirs', x: 'Contrôle à la fermeture puis à la réouverture, réserve aspirée et traitée quand elle est vide. C’est le moment où l’intervention gêne le moins.' },
        { t: 'Boulangeries et restaurants du centre', x: 'Farines, graines et fruits secs sont examinés lot par lot. Le règlement (CE) n° 852/2004 sur l’hygiène des denrées demande de maîtriser les nuisibles ; notre attestation en garde la trace.' },
        { t: 'Clubs et associations', x: 'Costumes, feutres, coussins, équipements garnis : les armoires partagées se vérifient avant d’être rangées pour plusieurs mois.' },
        { t: 'Gestionnaires d’immeubles', x: 'Caves communes, loge, logement vacant : nous intervenons à la demande du syndic ou du bailleur, avec un compte rendu par zone traitée.' },
      ],
    },
    prevention: {
      titre: 'Rester dans le bon courant : cinq réflexes après les mites',
      items: [
        { t: 'À l’entrée : contrôler', x: 'Un paquet s’ouvre le jour de l’achat, un vêtement d’occasion se lave avant d’être suspendu. La première barrière est la moins fatigante.' },
        { t: 'En cuisine : enfermer', x: 'Bocaux et boîtes à joint pour tout ce qui est sec, croquettes et graines comprises.' },
        { t: 'Dans l’armoire : faire tourner', x: 'Essayez au moins une fois par saison les lainages que vous ne portez plus. Un vêtement que l’on bouge plaît moins aux larves qu’un vêtement oublié.' },
        { t: 'Au sol : soulever', x: 'Un coin de tapis relevé, un lit tiré, une commode avancée : l’aspirateur passe là où personne ne marche.' },
        { t: 'Dehors : vider', x: 'Abri, cabanon, bateau, local de club : aucune denrée et aucun lainage sale pendant les mois de fermeture.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Vaires-sur-Marne (77360) : quand il faut partir tout de suite',
      paras: [
        'Réouverture prévue ce week-end et larves dans la réserve, costume de cérémonie attaqué, papillons par dizaines dans une cuisine avec un nourrisson : voilà des cas d’**urgence**. Nous répondons sept jours sur sept, tard le soir comme les jours fériés, sans supplément.',
        'Composez le **07 68 07 72 19** ou envoyez votre photo sur WhatsApp. L’**exterminateur de mites** vous guide à distance pour la première porte, annonce son prix et prend la route de Vaires.',
      ],
    },
    mairieNote: 'Pour un logement privé, la **mairie de Vaires-sur-Marne** n’organise pas de traitement contre les mites. Voyez avec votre **propriétaire** ou votre **syndic**. Elle peut être alertée, en revanche, si un bâtiment délaissé ou un logement insalubre entretient des insectes dans le voisinage.',
  },
}

export default fiche
