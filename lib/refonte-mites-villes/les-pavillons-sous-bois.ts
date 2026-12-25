// Mites aux Pavillons-sous-Bois (25/12/2026). Angle : monter la garde. La ville tient son nom de deux pavillons de garde : où poster sa surveillance (étagère, col, bordure, abri), que laisser passer, quand donner l’alerte.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/les-pavillons-sous-bois.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'
const GEO = geo('93057', 'Les Pavillons-sous-Bois')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Deux pavillons de garde ont donné son nom à la ville. Et chez vous, qui surveille le garde-manger et la penderie ? Aux Pavillons-sous-Bois, nous délogeons les mites déjà entrées, puis nous vous montrons les quelques postes à tenir à l’œil pour qu’elles ne se réinstallent pas.',
  societe: {
    titre: 'Société de désinsectisation aux Pavillons-sous-Bois (93320) : garder l’œil sur les mites',
    paras: [
      'Au lieu-dit la **Fourche**, deux petits bâtiments encadraient jadis l’allée d’un domaine. Leur rôle : voir qui passe. Un logement n’a pas de guérite, et les mites en profitent. L’espèce alimentaire se glisse dans la cuisine avec un paquet de semoule ; celle des vêtements gagne la chambre avec une étole ou un tapis. Le temps que l’on aperçoive un papillon, ses larves sont déjà attablées depuis plusieurs semaines.',
      'Il y a donc deux missions. La première consiste à **déloger** : trouver la denrée ou l’étoffe qui nourrit les larves, la retirer, traiter ce qui l’entoure. C’est la nôtre, en tant que **société de désinsectisation**. La seconde consiste à **veiller** ensuite, avec peu d’efforts, sur les bons endroits. Vous la tiendrez sans peine si l’on vous dit précisément où regarder. Cette page sert à cela.',
      'La commune, créée en 1905, rassemble **25 804 habitants** sur **2,92 km²**. Depuis Saint-Maurice, nos techniciens **Certibiocide** y viennent en semaine comme le dimanche, pour un tarif inchangé. Un doute sur l’intrus ? S’il bâtit un nid de papier gris sous votre avant-toit, il faut lire la page [nids de guêpes aux Pavillons-sous-Bois](/destruction-nid-guepes/les-pavillons-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '8 831 hab./km²', texte: 'aux Pavillons-sous-Bois : pavillons et immeubles se serrent, et un papillon n’a pas loin à voler d’une cuisine à l’autre.', source: GEO },
    { valeur: '1905', texte: 'l’année de naissance de la commune, détachée de Bondy ; une maison de cette époque peut offrir aux larves un parquet disjoint ou un grenier rempli.', source: wiki('Les Pavillons-sous-Bois', 'création de la commune et morphologie urbaine') },
    { valeur: '50 jours', texte: 'pour un cycle courant de mite alimentaire, de 30 à 300 selon les conditions : un contrôle toutes les six semaines tombe donc bien.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille d’une mite des vêtements : il faut savoir ce que l’on guette pour la remarquer.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites aux Pavillons-sous-Bois : cinq postes d’observation dans la ville',
    intro: 'Le canal de l’Ourcq et l’ancienne nationale séparent le nord, plus industriel, du sud, voué à l’habitat. D’un secteur à l’autre, l’endroit à surveiller se déplace : seuil de cuisine, armoire, garage ou quai de livraison.',
    zones: [
      {
        nom: 'La Fourche : surveiller ce qui franchit la porte',
        texte: 'Les **pavillons de garde**, inscrits aux Monuments historiques et restaurés, se tiennent toujours là, près de l’ancienne RN 3. Une carte postale montre même une épicerie installée dans l’un d’eux. Bonne leçon : la denrée est le véhicule préféré de la **mite alimentaire**. Dans les logements de ce carrefour commerçant, le poste de garde le plus utile est le plan de travail au retour des courses. On regarde le sachet à la lumière, on le verse dans un bocal, et l’intruse reste enfermée.',
        photo: photoVille('les-pavillons-sous-bois', 'pavillon-garde-2026.jpg', 'Les deux pavillons de garde en brique et pierre des Pavillons-sous-Bois, de part et d’autre d’une rue pavée', 'Les **deux pavillons de garde** : contre les mites alimentaires, le contrôle se fait au moment où le paquet entre dans la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillons_Garde_-_Les_Pavillons-sous-Bois_(FR93)_-_2026-04-17_-_5.jpg'),
      },
      {
        nom: 'La Basoche : surveiller l’armoire de la chambre',
        texte: 'Au centre, le quartier de la **Basoche** mêle maisons de meulière, brique et petits collectifs. Dans une maison ancienne, une armoire peut contenir trois générations de lainages. Le bon poste se trouve en bas à droite, ou en bas à gauche, bref là où la main ne va jamais. Une **mite des vêtements** ne s’expose pas : elle choisit l’étoffe que l’on ne déplace plus. Nous vidons ce coin en premier, avant le reste de la penderie.',
        photo: photoVille('les-pavillons-sous-bois', 'villa-des-pavillons.jpg', 'Rue étroite bordée de clôtures blanches et de lampadaires, maison en meulière à toit de tuiles et cheminée, petit immeuble de brique, villa des Pavillons aux Pavillons-sous-Bois', 'La **villa des Pavillons** et sa maison de meulière : dans une armoire ancienne, le coin le plus tranquille est celui que les mites occupent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Pavillons_-_Les_Pavillons-sous-Bois_(FR93)_-_2022-03-20_-_1.jpg'),
      },
      {
        nom: 'Les Coquetiers et Chanzy : surveiller le garage',
        texte: 'Le **T4** suit l’itinéraire de l’ancienne ligne des Coquetiers, et dessert au passage la station Gargan. De part et d’autre, l’habitat est surtout pavillonnaire. Qui dit pavillon dit parfois abri, buanderie, garage. Un sac de **croquettes** ouvert ou un reste de **graines pour oiseaux** y échappe à toute surveillance pendant des mois. Si des papillons entrent dans la cuisine alors que vos bocaux sont clos, commencez votre ronde par cet endroit.',
        photo: photoVille('les-pavillons-sous-bois', 'tramway.jpg', 'L’abri de la station Les Pavillons-sous-Bois du tram-train T4', 'La station **Les Pavillons-sous-Bois** du T4 : dans les pavillons proches, un sac de croquettes au garage peut entretenir des mites sans que l’on s’en doute.', 'Idris2000', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Les_Pavillons-sous-Bois_T4_2023_01.jpg'),
      },
      {
        nom: 'Les berges du canal : surveiller le logement récent',
        texte: 'Des maisons neuves font face à l’**Ourcq**. On pourrait croire un logement récent hors d’atteinte ; il n’a ni vieux parquet ni grenier rempli. Mais une mite arrive avec les occupants, dans un carton de vaisselle calé par une écharpe ou dans un fond de placard déménagé tel quel. Le poste à tenir, ici, est la pile de **cartons jamais ouverts**. Ouvrez-les un par un, et ne laissez pas un lainage en attente dans le dernier.',
        photo: photoVille('les-pavillons-sous-bois', 'canal.jpg', 'Le canal de l’Ourcq bordé de maisons récentes aux Pavillons-sous-Bois', 'Des **maisons récentes au bord du canal de l’Ourcq** : même dans du neuf, un carton d’emménagement peut avoir fait entrer des mites.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Les_Pavillons-sous-Bois_-_le_canal_de_l_Ourcq_02.jpg'),
      },
      {
        nom: 'La Poudrette : surveiller le quai et la réserve',
        texte: 'Passé le **pont de l’Europe**, la zone industrielle de la **Poudrette** occupe le nord de la commune, d’après Wikipédia. Pour celles qui reçoivent des denrées, des emballages ou des textiles, le poste de garde est le quai. Un carton voilé de soie se refuse ou se met de côté avant d’entrer en stock. Quand il est déjà en rayon, nous inspectons l’allée, isolons le lot et limitons le traitement aux fentes du local.',
        photo: photoVille('les-pavillons-sous-bois', 'pont-europe.jpg', 'Le pont de l’Europe au-dessus du canal de l’Ourcq aux Pavillons-sous-Bois', 'Le **pont de l’Europe**, vers la Poudrette : dans une réserve professionnelle, les mites se repèrent d’abord à la réception des lots.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Les_Pavillons-sous-Bois_-_Pont_de_l_Europe.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les intruses : le signalement des mites aux Pavillons-sous-Bois',
    intro: 'Un veilleur sans signalement laisse passer tout le monde. Voici celui des deux espèces, avec la trace que chacune abandonne derrière elle.',
    items: [
      {
        nom: 'Signalement n° 1 : la visiteuse de la cuisine',
        texte: 'Allure : un papillon fin, ailes serrées contre le corps. Couleurs : **gris clair** devant, **cuivre** derrière. Lieu : près des étagères, le soir. Intention : déposer entre **100 et 300 œufs** à portée d’une denrée. Nom complet : pyrale des fruits secs. Elle apprécie la farine complète, les noix et le chocolat. Si vous la voyez plusieurs jours de suite, le foyer est déjà actif et l’observation ne suffit plus.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : retenez ses ailes grises et cuivrées, elles font tout le signalement.' },
      },
      {
        nom: 'L’indice laissé sur place : un corps, une toile',
        texte: 'On ne surprend pas toujours l’intruse en vol. On découvre un corps léger sur la tablette, ou collé au joint d’un bocal. Les teintes ont pâli, le contraste demeure. Fouillez autour de lui : de la **soie** entre deux grains de riz, une larve **blanchâtre, un peu rose**, jusqu’à **14 mm**. Une larve qui grimpe au mur a fini son repas ; suivez la direction inverse pour trouver l’assiette.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** près d’un paquet : l’indice qui fait passer de la veille à l’alerte.' },
      },
      {
        nom: 'Signalement n° 2 : la discrète de la penderie',
        texte: 'Allure : un minuscule triangle **doré**. Comportement : elle recule devant la lampe. L’adulte ne s’alimente pas, et vole peu sous vos yeux. Vous avez donc plus de chances de démasquer ses **larves**, d’un blanc crème, installées sur la laine, la soie, les plumes, le cuir ou le feutre. Une ronde efficace se fait porte grande ouverte, vêtements écartés un à un.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle évite le regard, cherchez-la dans les plis plutôt que dans les airs.' },
      },
      {
        nom: 'Les traces d’un passage ancien ou récent',
        texte: 'Un trou ne dit pas à quel moment il a été fait. Pour le savoir, brossez doucement au-dessus d’une feuille blanche : des **grains de la couleur du tissu** et des **étuis de soie** montrent que des larves ont séjourné là. Recommencez quelques jours plus tard. S’il en tombe de nouveaux, elles y sont encore. Pas de soie, mais des **enveloppes poilues** : l’intrus est un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : les traces fraîches au second contrôle prouvent que les larves sont toujours présentes.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi la surveillance se relâche, et comment les mites pavillonnaises en profitent',
    paras: [
      'Parce que l’on garde la **mauvaise porte**. On ferme la fenêtre, on pose une moustiquaire, on regarde le voisin de travers. L’insecte est pourtant arrivé par la grande entrée, dans un sac à provisions ou sur un cintre. Un paquet peut contenir des œufs dès le magasin, et un fauteuil d’occasion abriter des larves dans sa garniture de laine ou de plume. Contrôler ce que l’on apporte est plus utile que calfeutrer ce qui est déjà clos.',
      'Parce que l’on regarde **trop haut**. Le papillon attire l’attention, l’assiette passe inaperçue. En cuisine, elle se trouve dans un sachet pincé, un bouquet d’épis, un fond de lentilles oublié sous le tiroir. Dans la chambre, elle est au ras du sol, sous le bord du tapis, ou au creux d’un chapeau. Baissez les yeux, ouvrez, soulevez : trois verbes qui résument une bonne ronde.',
      'Parce que l’on arrête **trop tôt**. Deux semaines sans papillon, et chacun reprend ses habitudes. Or une mite alimentaire peut mettre de **30 à 300 jours** pour accomplir son cycle, et celle des vêtements jusqu’à **deux ans**. Un silence bref ne prouve rien. Après un traitement, nous recommandons un contrôle régulier pendant plusieurs mois, court mais noté, plutôt qu’un grand branle-bas suivi de l’oubli.',
      'Parce que, enfin, personne ne sait que faire quand la veille donne quelque chose. Fixons un seuil simple. **Un papillon isolé** : ouvrez les réserves. **Des fils, une larve, ou des papillons plusieurs soirs de suite** : écartez la denrée ou l’étoffe et envoyez une photo. **Deux pièces touchées**, ou un second épisode après un tri sérieux : le traitement par un professionnel s’impose. Vous n’avez pas à tergiverser davantage.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites aux Pavillons-sous-Bois (93320) : de l’alerte à la relève',
    etapes: [
      { t: 'L’alerte', x: 'Vous transmettez ce que vous avez vu, avec une image. Nous confirmons l’espèce et donnons le prix : à partir de **120 € TTC** pour une cuisine ou une penderie, sur devis pour une maison entière ou un local d’entreprise ([barème](/tarifs/mites)).' },
      { t: 'La ronde complète', x: 'Le technicien contrôle ce que l’on ne contrôle pas : charnières, trous de taquets, dessus de meubles hauts, coutures, sous-face des tapis, réserve du garage. Il cherche l’endroit où les larves se nourrissent et ceux où elles se cachent.' },
      { t: 'La reprise du terrain', x: 'La source est ensachée et sortie. Les cachettes sont **aspirées**, puis traitées à la **vapeur sèche** là où c’est possible. Un **insecticide** réservé aux professionnels peut être déposé dans une fente tenace. Il n’approche ni les aliments, ni les vêtements, ni la literie, et les textiles précieux passent par le **froid**.' },
      { t: 'La relève', x: 'Nous vous passons la main avec un **piège à phéromones** comme veilleur, une liste de points à vérifier et une attestation. La **garantie d’un an** reste active derrière vous : si le veilleur s’affole, nous revenons.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites aux Pavillons-sous-Bois (93320) : cinq brèches types dans la garde',
    cas: [
      { t: 'Le panier garni reçu en cadeau', x: 'Noix, fruits secs, chocolats, un brin de blé pour décorer : tout ce qu’aime la mite alimentaire dans un même emballage. Imaginons qu’il reste intact sur le buffet pendant des semaines. Des larves en sortent et gagnent la cuisine. Le panier est jeté, le buffet et les placards sont inspectés, les fentes traitées.' },
      { t: 'Le fauteuil trouvé en brocante', x: 'Assise garnie de laine et de plume, belle allure, passé inconnu. Dans une situation type, le tapis placé dessous se troue le premier. Nous examinons le dessous du siège, aspirons, passons la vapeur si le tissu le permet, puis le traitement porte sur le pourtour de la pièce.' },
      { t: 'La chambre d’un enfant parti étudier', x: 'Une porte fermée, un gros pull au fond de l’armoire, une couette de plume : la garde y est levée. À la visite suivante, un papillon doré s’échappe. La pièce entière est contrôlée, les lainages lavés ou mis au froid ; le traitement se concentre sur les plinthes.' },
      { t: 'Le placard commun d’une salle associative', x: 'Chacun y laisse un reste de biscuits ou de thé, nul ne se sent responsable. Le scénario se règle en une visite si l’on accepte de tout ouvrir. Ensuite, une seule personne est chargée du contrôle : la surveillance partagée par tous n’est tenue par aucun.' },
      { t: 'La livraison acceptée trop vite', x: 'Une entreprise réceptionne des sachets de graines, l’un d’eux est voilé. Rangé quand même, il en contamine d’autres. Nous délimitons les lots suspects, traitons les fentes des rayonnages vidés et posons des pièges numérotés pour suivre la suite.' },
    ],
  },
  quiPaie: {
    titre: 'Mites aux Pavillons-sous-Bois : à qui revient la charge du traitement ?',
    paras: [
      'La responsabilité suit la brèche. Si l’insecte est entré avec vos achats, vos meubles ou votre linge, la désinsectisation vous revient, que vous soyez locataire ou chez vous. C’est la situation la plus simple, et le prix de départ de 120 € TTC permet de la clore vite.',
      'Si l’intrus occupait la place avant vous, la charge change de camp. Le bailleur a l’obligation de remettre des lieux libres de toute infestation : c’est la règle fixée en 1989 par la loi sur les rapports locatifs, à son **article 6**. L’absence de nuisibles figure aussi parmi les critères de décence présentés sur service-public.fr. Une inspection le jour de la remise des clés, appareil photo en main, est la meilleure des gardes.',
      'Dans un immeuble, un foyer découvert en partie commune se signale au **syndic**, qui fait intervenir. Le bailleur peut récupérer cette dépense de désinsectisation dans les charges. Pour que chacun sache où l’on en est, notre attestation mentionne l’espèce, la date et les locaux vus. Des exemples figurent dans l’article [location et copropriété, qui règle ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Tous les combien contrôler ses placards contre les mites ?', a: 'Toutes les six semaines environ, ce qui correspond à la durée d’un cycle courant de la mite alimentaire. Cinq minutes suffisent : farines, fruits secs, graines, angle du plafond. Pour les lainages, un examen à chaque changement de saison est un bon rythme.' },
    { q: 'Quel budget pour un traitement anti-mites aux Pavillons-sous-Bois ?', a: 'La base est de **120 € TTC** pour une seule pièce. Pour un pavillon complet, une réserve ou un commerce, nous rédigeons un devis sans frais. Consultez [les prix par situation](/tarifs/mites).' },
    { q: 'J’habite une maison ancienne de la Basoche : quels recoins surveiller ?', a: 'Le bas des armoires, le bord des tapis contre les murs, le grenier s’il contient des étoffes, et tout nid vide sous la toiture. En cuisine, les placards maçonnés et leurs étagères percées. Une lampe suffit pour ce tour.' },
    { q: 'Ma maison neuve près du canal est-elle à l’abri ?', a: 'Des murs récents n’empêchent pas une larve de voyager dans un sac de riz ou un manteau. Vous avez en revanche moins de fentes anciennes, donc une recherche plus rapide. Videz les cartons restants, c’est là que se trouve la surprise.' },
    { q: 'Le port et les entrepôts de la Poudrette amènent-ils des mites dans le quartier ?', a: 'Rien ne permet de l’affirmer. Dans un logement, le point de départ se cherche dans vos propres réserves ou textiles. Contrôlez-les d’abord ; si tout est net, nous regarderons plus loin avec vous.' },
    { q: 'Je suis en appartement près du T4 : comment savoir si les mites viennent du palier ?', a: 'Fermez vos denrées dans des bocaux et observez deux à trois semaines. Si des papillons arrivent encore par l’entrée ou la gaine, l’hypothèse du voisinage se renforce. Prévenez alors le gestionnaire, avec les dates notées.' },
    { q: 'Que vérifier sur un tapis ou un manteau acheté d’occasion ?', a: 'Le dessous, les coutures, l’ourlet, les cols, l’intérieur des poches. Un fil de soie ou un grain de la couleur du tissu doit vous arrêter. Tant que la pièce n’est pas nettoyée ou passée au froid, gardez-la dans un sac clos.' },
    { q: 'Et sur un sachet de fruits secs avant de l’acheter ?', a: 'Regardez-le par transparence. Des filaments, des amas ou un petit papillon à l’intérieur : reposez-le et prévenez le vendeur. Un sachet sain se transvase tout de même, car on ne voit pas les œufs.' },
    { q: 'Où poser un piège à phéromones, et pourquoi ?', a: 'À hauteur d’étagère, loin d’une fenêtre ouverte, un par pièce surveillée. Il capture des mâles et vous renseigne sur l’activité. Il ne remplace ni le tri ni le traitement : c’est un veilleur, pas un gardien armé.' },
    { q: 'À partir de quand faut-il appeler un professionnel ?', a: 'Quand vous voyez des larves hors d’un paquet, quand deux pièces sont concernées ou quand les papillons reviennent après un tri complet. Plus il y a d’insectes, plus l’installation est ancienne. Attendre n’améliore rien.' },
    { q: 'Peut-on laisser les vêtements dans l’armoire pendant le traitement ?', a: 'Non, l’armoire doit être vide pour que ses fentes soient accessibles. Les vêtements ne reçoivent pas d’insecticide. Ils sont examinés, puis lavés, nettoyés à sec, mis au froid ou simplement reposés s’ils sont intacts.' },
    { q: 'Quels aliments sont à surveiller de près ?', a: 'Farines complètes, semoules, noix, amandes, chocolat, lait en poudre, légumes secs, pâtes, thé, épices. Ajoutez la nourriture des animaux. Les produits frais et les conserves n’ont pas leur place sur la liste.' },
    { q: 'Un pull rangé propre peut-il être attaqué ?', a: 'Moins facilement, car les traces de transpiration attirent les larves. Propre ne veut pas dire intouchable : un lainage lavé mais posé près d’un foyer actif peut y passer. La propreté va donc avec une housse fermée.' },
    { q: 'Le cèdre ou les boules montent-ils la garde à ma place ?', a: 'Mal. L’efficacité du cèdre est rare, selon l’université du Kentucky. Quant au paradichlorobenzène de certaines boules anciennes, il est exclu des biocides européens depuis 2008. Un contrôle de deux minutes protège mieux qu’un parfum.' },
    { q: 'Comment assainir un objet sans produit ?', a: 'Par le froid si sa taille le permet : au moins deux semaines entre −18 et −20 °C pour une étoffe, quatre jours à −18 °C pour un petit sac de graines. Sinon par la chaleur d’un lavage, si l’étiquette l’accepte. Dans les deux cas, l’armoire a besoin de son propre traitement.' },
    { q: 'Y a-t-il un danger pour ma famille ?', a: 'Ces papillons ne piquent personne et aucune maladie ne leur est attribuée. Des allergies sont décrites avec l’espèce des lainages. Si vous découvrez des piqûres, l’intrus est autre : lisez la page [punaises de lit aux Pavillons-sous-Bois](/punaises-de-lit/les-pavillons-sous-bois).' },
    { q: 'Le ménage ordinaire suffit-il à les tenir à distance ?', a: 'Il aide, surtout quand l’aspirateur passe sous les meubles. Mais il ignore l’intérieur des paquets et le fond des housses, où tout commence. Ajoutez l’ouverture des réserves à votre tour habituel.' },
    { q: 'Que se passe-t-il si je vois une mite deux semaines après votre venue ?', a: 'Notez-la, sans vous alarmer. Un cocon formé avant l’intervention peut s’ouvrir tardivement. Si elle est suivie d’autres, ou si une larve paraît, contactez-nous : la garantie d’un an s’applique.' },
    { q: 'Assurez-vous aussi les villes situées autour ?', a: 'Oui. Vous trouverez une page pour [Bondy](/mites/bondy), [Aulnay-sous-Bois](/mites/aulnay-sous-bois), [Livry-Gargan](/mites/livry-gargan), [Le Raincy](/mites/le-raincy) et [Villemomble](/mites/villemomble). Les principes généraux sont exposés sur [service mites](/services/mites).' },
    { q: 'Quelles informations donner au premier appel ?', a: 'Ce que vous avez vu, dans quelle pièce, depuis quand, et ce que vous avez déjà jeté. Une photo aide. Le **07 68 07 72 19** est ouvert toute la semaine et le devis vous est offert.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Les Pavillons-sous-Bois', 'quartiers, histoire, canal, zone d’activités'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites aux Pavillons-sous-Bois (93320) : la consigne en 7 points',
      points: [
        '**À l’entrée** : regarder les sachets et les étoffes que l’on rapporte.',
        '**En cuisine** : bocaux fermés, contrôle toutes les six semaines.',
        '**Dans la chambre** : vider les coins où rien ne bouge.',
        '**Au garage** : croquettes et graines sous couvercle.',
        '**En cas d’alerte** : photo, sac clos, appel ; dès 120 € TTC ([tarifs](/tarifs/mites)).',
        '**Pendant le traitement** : ni table, ni garde-robe, ni lit en contact avec un insecticide.',
        '**Ensuite** : un piège qui veille, une garantie d’un an, une réponse 7j/7 en cas d’urgence.',
      ],
    },
    barometre: 'Les cycles, les tailles et les seuils donnés ici reposent sur les documents cités en bas de page. Nos guides complètent la consigne : [mites dans la cuisine](/blog/mites-alimentaires-cuisine), [mites dans les vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez capturé l’intrus sous un verre ? Comparez-le avec les fiches de [notre page d’identification](/identifier-nuisible), ou avec [ce face-à-face des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Déloger puis tenir : les moyens d’un traitement anti-mites complet',
      intro: 'Quatre moyens servent à reprendre le terrain, le cinquième à le conserver. Leur dosage dépend de votre logement, de vos étoffes et du nombre de larves trouvées.',
      items: [
        { t: 'Évacuer la source', x: 'Paquet, nid, chapeau ou bord de tapis : tant qu’elle reste en place, tout le reste est vain. Elle quitte les lieux dans un sac fermé, sans halte sur le palier.' },
        { t: 'Aspirer les abris', x: 'L’appareil passe dans les rainures, les gonds, les fonds de tiroir et les plinthes. Il enlève les œufs autant que les cocons.' },
        { t: 'Chauffer par la vapeur sèche', x: 'Les étagères, les joints, les tapis solides et les sièges la supportent en général. On l’emploie sans résidu, pièce par pièce.' },
        { t: 'Cibler par l’insecticide', x: 'Un dépôt mesuré dans la fente où se réfugient les larves, effectué par un titulaire du Certibiocide. Jamais une brume dans toute la chambre.' },
        { t: 'Veiller par le piège', x: 'La phéromone attire le mâle, la glu le retient, le comptage renseigne. Son silence prolongé est le meilleur des rapports.' },
      ],
    },
    pourquoi: {
      titre: 'Mites aux Pavillons-sous-Bois : ce que notre société garantit et ce qu’elle vous laisse',
      items: [
        { t: 'Un diagnostic avant tout', x: 'Nous ne traitons pas une hypothèse. L’espèce et le foyer sont établis d’abord.' },
        { t: 'Des recoins vraiment vus', x: 'Haut de placard, dessous d’armoire, garage, comble accessible : rien n’est laissé sans contrôle au motif que c’est encombré.' },
        { t: 'Une consigne écrite', x: 'Vous gardez la liste des points à surveiller dans votre logement, pas dans un logement théorique.' },
        { t: 'Un prix qui ne varie pas', x: 'Le montant annoncé avant la visite vaut pour un mardi comme pour un dimanche.' },
        { t: 'Une arrivée sans enseigne', x: 'Si vous préférez un véhicule neutre, il suffit de le demander.' },
        { t: 'Une présence dans la durée', x: 'Un an de garantie, et une attestation pour votre bailleur ou votre syndic.' },
      ],
    },
    attente: {
      titre: 'Tenir la position avant l’arrivée du technicien : gestes utiles, faux pas',
      faire: [
        'Fermer la **porte** de la pièce où volent les papillons.',
        'Regrouper les **denrées sèches** sur la table, sans les mélanger aux courses neuves.',
        'Emballer les **lainages voisins** du vêtement percé.',
        'Relever l’**heure et l’endroit** de chaque apparition.',
        'Ouvrir la réserve du **garage** et photographier ce qui s’y trouve.',
      ],
      eviter: [
        'Relâcher la surveillance parce qu’un **aérosol** a fait tomber trois papillons.',
        'Déplacer le **tapis atteint** d’une pièce à l’autre.',
        'Rapporter à la cuisine un **sac de graines** entreposé dehors.',
        'Secouer les **cintres** au-dessus du lit.',
        'Jeter le **seul insecte** capturé avant de l’avoir montré.',
      ],
      note: 'Votre ronde a révélé de petites larves à poils bruns plutôt que des fils de soie ? Le suspect est décrit dans [notre dossier sur les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Aux Pavillons-sous-Bois, le coût du traitement dépend du nombre de postes à reprendre : un placard, une chambre, un pavillon avec son garage. Il est fixé sur photo, avant la visite.',
    garantie: {
      titre: 'La relève pendant un an : notre garantie contre le retour des mites',
      paras: [
        'La période qui suit le traitement est celle où votre vigilance compte le plus. Un ou deux papillons peuvent encore quitter leur cocon. Tenez le compte, relevez le piège à intervalles réguliers, et continuez de fermer les bocaux.',
        'Trois captures de plus que la semaine précédente, une larve sur l’étagère, un nouvel accroc dans une laine propre : ce sont les signaux d’alerte. Nous revenons alors sur place et reprenons le traitement si besoin, dans la limite des **douze mois**. Nous comptons sur vous pour conserver les denrées à l’abri et pour nettoyer les lainages avant de les suspendre.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces pavillonnais : organiser la veille contre les mites',
      intro: 'Une surveillance qui n’est pas écrite n’existe pas aux yeux d’un contrôleur. Nous vous aidons à la mettre en place, sur devis, après inspection des locaux.',
      items: [
        { t: 'Entrepôts de la Poudrette', x: 'Contrôle à quai, zone d’attente pour les lots douteux, pièges repérés sur plan. Les fentes des rayonnages sont traitées à vide.' },
        { t: 'Métiers de bouche', x: 'Farine, graines, cacao : la réserve se visite avant ou après le service. Le règlement (CE) n° 852/2004 exige une maîtrise des nuisibles, notre attestation la documente.' },
        { t: 'Loueurs de meublés', x: 'Un contrôle des tapis, couvertures et placards entre deux locataires coûte moins qu’une réclamation. Nous passons quand le logement est libre.' },
        { t: 'Écoles et salles municipales', x: 'Déguisements en laine, coussins, réserves de goûter : une personne référente et deux visites bien placées évitent les mauvaises surprises.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites : cinq postes de garde à ne pas abandonner',
      items: [
        { t: 'Le plan de travail', x: 'C’est le point de passage de toutes les courses. On y regarde, on y transvase, on y ferme.' },
        { t: 'L’étagère du haut', x: 'Celle des denrées peu utilisées. Videz-la régulièrement, et ne gardez que ce que vous cuisinez vraiment.' },
        { t: 'Le bas de l’armoire', x: 'Pas de laine posée à même le fond. Une boîte close, un aspirateur dans l’angle, et la place redevient nette.' },
        { t: 'La bordure du tapis', x: 'Soulevez le côté caché sous le meuble à chaque grand ménage : c’est par lui que commencent les dégâts.' },
        { t: 'Le dessous du toit', x: 'Un nid que les oiseaux ont quitté se retire. Laissé là, il fournit des plumes aux larves pour longtemps.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites aux Pavillons-sous-Bois (93320) : quand l’alerte est rouge',
      paras: [
        'Des dizaines de papillons dans une réserve, des larves dans le lait en poudre d’un bébé, un tapis de valeur qui perd ses fibres : la veille n’est plus de mise, il faut agir. Nous traitons ces **urgences** chaque jour de la semaine, tôt ou tard, sans majoration.',
        'Un message sur WhatsApp ou un appel au **07 68 07 72 19** déclenche la suite. Un **exterminateur de mites** vous dit quoi fermer, quoi sortir, à quel prix nous intervenons, et fixe l’horaire aux Pavillons-sous-Bois.',
      ],
    },
    mairieNote: 'Une infestation privée ne relève pas de la **mairie** des Pavillons-sous-Bois. Le **propriétaire**, le **syndic** ou une société spécialisée sont vos relais. Seul un logement insalubre ou un local abandonné justifie de saisir le service d’hygiène de la commune.',
  },
}

export default fiche
