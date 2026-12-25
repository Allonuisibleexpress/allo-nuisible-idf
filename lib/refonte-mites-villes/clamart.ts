// Mites à Clamart (25/12/2026). Angle : la ville des petits pois ; l’inventaire du garde-manger rayon par rayon (légumes secs, farines, noix, thé), puis de la penderie fibre par fibre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/clamart.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92023', 'Clamart')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Clamart cultivait le petit pois ; aujourd’hui, ce sont les pois cassés du placard que visitent les mites. Légumes secs, farine, amandes, thé, puis laine, feutre et plume : nous passons vos réserves en revue rayon par rayon, nous repérons celle qui nourrit les larves et nous traitons la pièce, au Bas-Clamart comme au Petit-Clamart.',
  societe: {
    titre: 'Mites à Clamart (92140) : l’inventaire avant le traitement',
    paras: [
      'Les champs de **petits pois** du plateau ont laissé la place aux immeubles à partir des années 1950. Les légumes secs, eux, sont restés dans les cuisines, et ils figurent au menu de la **mite alimentaire**, avec les farines, les céréales, les noix, le cacao et les épices. Elle n’est pas difficile, et c’est ce qui rend la recherche longue. Notre **société de désinsectisation** procède donc comme un magasinier : un inventaire complet, puis une décision pour chaque article.',
      'La **mite des vêtements** a une carte plus courte : laine, soie, fourrure, plumes, feutre et cuir. Là aussi, nous classons par matière plutôt que par tiroir. Le coton propre passe après, le manteau de laine passe devant. Cette méthode évite deux erreurs coûteuses : vider toute la maison pour trois papillons, ou s’arrêter au premier pull abîmé alors que le tapis voisin est atteint.',
      'La ville réunit **26,7 % de maisons** et **72,4 % d’appartements** (2021, Wikipédia), séparés par un bois qui la coupe presque en deux. Nos techniciens **Certibiocide** viennent de **Saint-Maurice** dans chacun de ses quartiers, tous les jours, sans supplément le soir ni le dimanche. Si vos lainages portent des mues velues et aucun fil, consultez aussi notre page [anthrènes à Clamart](/anthrenes/clamart).',
    ],
  },
  chiffres: [
    { valeur: '58 576', texte: 'habitants à Clamart, sur 8,76 km², et presque chaque foyer possède un rayon « sec » dans sa cuisine : c’est par lui que commence l’inventaire.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'c’est la taille d’une larve de mite alimentaire bien nourrie, blanc sale ou rosée : assez grande pour être vue dans un bocal de lentilles.', source: WIKI_PLODIA },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire. Un paquet jugé sain un lundi mérite donc un second regard.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'pour la mite des vêtements adulte : si petite et si discrète que l’on remarque le trou avant le papillon.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Clamart : quelles réserves contrôler, du Bas-Clamart au Petit-Clamart',
    intro: 'L’Insee distingue cinq grands quartiers : **Centre-ville**, **Percy**, **la Gare**, **Jardin-Parisien** et **Petit-Clamart**. La liste des aliments à risque reste la même partout ; l’endroit où ils dorment, lui, varie avec le logement.',
    zones: [
      {
        nom: 'Le Centre-ville : placards anciens et achats du quartier',
        texte: 'Autour de la place **Maurice-Gunsbourg** et de l’église **Saint-Pierre-Saint-Paul**, le Bas-Clamart mêle maisons, immeubles anciens et commerces. Dans une cuisine étroite, les réserves montent en hauteur : si un sachet de fruits secs a glissé derrière une rangée de boîtes, il peut y rester des mois. **Rayon à vérifier d’abord** : les fonds de placard et les étagères du haut. Les logements avec moulures et vieux parquets demandent ensuite un passage dans les fentes.',
        photo: photoVille('clamart', 'immeuble-la-fourche.jpg', 'Façade d’un immeuble ancien en pierre de taille avec balcons en fer forgé, persiennes et lucarnes à Clamart', 'Un **immeuble ancien** de Clamart : derrière ces façades, un placard tout en hauteur peut cacher un sachet infesté par les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Immeuble_Fourche_-_Clamart_(FR92)_-_2023-08-20_-_1.jpg'),
      },
      {
        nom: 'La Gare : pavillons, petits immeubles et cuisines d’appoint',
        texte: 'De part et d’autre des voies, le quartier de la **Gare** rassemble des pavillons et de petites résidences. Une maison peut compter deux garde-manger : celui de la cuisine et celui du sous-sol, avec ses réserves de pâtes et de café. **Rayon à vérifier d’abord** : le second. Un paquet de semoule ouvert puis descendu en attendant est le candidat idéal, car plus personne ne le regarde. Le technicien commence par en bas et remonte.',
        photo: photoVille('clamart', 'gare-de-clamart.jpg', 'Les quais de la gare de Clamart vus en direction de Paris', 'La **gare de Clamart** : dans les pavillons voisins, une réserve de sous-sol peut alimenter les mites aperçues à la cuisine.', 'Remontees', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Clamart_vers_Paris.jpg'),
      },
      {
        nom: 'Le Jardin-Parisien, sur les anciens champs de pois',
        texte: 'Les **cités** bâties sur le plateau à partir des années 1950 sont desservies par le **tramway T10**. Dans un appartement chauffé à **20 °C**, la mite alimentaire boucle ses générations sans attendre le printemps. **Rayon à vérifier d’abord** : les légumes secs et le riz, surtout s’ils ont été achetés en grande quantité. Quand tout est sain chez vous et que des papillons persistent, le palier et le local commun entrent dans l’enquête, avec le bailleur.',
        photo: photoVille('clamart', 'jardin-parisien-t10.jpg', 'Le quai de la station Jardin-Parisien du tramway T10 à Clamart', 'La station **Jardin-Parisien** du T10 : le plateau des petits pois est devenu un quartier d’appartements, chauffés et propices aux mites en hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Station_Jardin_Parisien_Tramway_IdF_Ligne_10_-_Clamart_(FR92)_-_2023-06-28_-_1.jpg'),
      },
      {
        nom: 'Le Petit-Clamart et Percy : le rayon « animaux » et jardin',
        texte: 'Le **Petit-Clamart** et **Percy** alignent des rues de pavillons avec jardin. L’inventaire s’y allonge d’une catégorie : **croquettes** et **graines pour oiseaux**, deux denrées très appréciées de la mite alimentaire. Un sac entamé dans l’abri ou le garage peut fournir des papillons à toute la maison. **Rayon à vérifier d’abord** : celui-là, avant même le placard de la cuisine. Nous contrôlons aussi l’étagère qui portait le sac.',
        photo: photoVille('clamart', 'avenue-du-petit-clamart.jpg', 'L’avenue du Petit-Clamart bordée d’arbres et de pavillons', 'L’**avenue du Petit-Clamart** : dans un pavillon, les graines du jardin comptent parmi les premières réserves à inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Petit_Clamart_-_Clamart_(FR92)_-_2023-08-12_-_1.jpg'),
      },
      {
        nom: 'Les rues de meulière et la lisière du bois',
        texte: 'Le **bois de Clamart** touche des rues entières de maisons, et la **meulière** y côtoie des constructions plus récentes. Des combles, une toiture, parfois un nid vide : les plumes entrent dans la liste des matières que mange la **mite des vêtements**. Dans des sous-sols que les remontées de nappe rendent humides, un tapis de laine n’a rien à faire. **Rayon à vérifier d’abord** : les textiles stockés tout en haut et tout en bas.',
        photo: photoVille('clamart', 'impasse-des-vignes.jpg', 'Une allée pavée entre une maison en pierre meulière, des haies et une palissade de bois, impasse des Vignes à Clamart', 'L’**impasse des Vignes** : dans une maison de meulière, combles et sous-sol abritent les textiles que l’on oublie, donc les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Vignes_-_Clamart_(FR92)_-_2023-08-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Petite mite du garde-manger ou petite mite de l’armoire ? Les photos pour les Clamartois',
    intro: 'L’aliment ou la fibre attaqués donnent déjà la réponse : aucune des deux espèces ne change de régime. Les images ci-dessous permettent de vérifier.',
    items: [
      {
        nom: 'Celle qui mange les pois, la farine et les noix',
        texte: 'La **mite alimentaire** se nomme aussi **pyrale des fruits secs**, mais son menu dépasse de loin les raisins et les noisettes. L’adulte porte des ailes à deux tons, base **gris clair** et moitié finale **cuivrée**. Ses larves préfèrent les **farines grossières**. Un seul papillon posé près de la hotte mérite que l’on ouvre le placard, sans attendre d’en compter dix.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : une aile à deux tons, posée tout près des légumes secs et des farines.' },
      },
      {
        nom: 'Celle que l’on retrouve au fond du bocal',
        texte: 'Un insecte mort au milieu du riz n’est jamais arrivé là par hasard : soit le récipient fermait mal, soit l’œuf était déjà dans le paquet. Examinez le grain autour. Des **amas reliés par de la soie**, une poudre inhabituelle ou une petite chenille rosée confirment que cet aliment a servi de foyer. Dans ce cas, le contenu se jette et le bocal se lave.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans un bocal de légumes secs, elle désigne le contenu comme foyer probable.' },
      },
      {
        nom: 'Celle qui choisit la laine et le feutre',
        texte: 'La **mite des vêtements** est unie, d’un **doré** pâle, et ne quitte guère l’obscurité. L’adulte vit sans se nourrir. La femelle dépose **40 à 50 œufs** sur une matière d’origine animale, et les larves font le reste. Dans une armoire, elle ignore la chemise de coton propre pour gagner le pull, le chapeau ou la doublure de plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un papillon doré que l’on surprend quand on déplace des manteaux de laine.' },
      },
      {
        nom: 'Ce qu’il reste du lainage',
        texte: 'Un trou net au milieu du dos et trois autres le long du col ne racontent pas la même chose. Les larves de mites s’installent dans les zones pliées, tissent des **plaques** ou des **tubes de soie** et y mêlent leurs crottes, de la même couleur que le tissu. Posez le vêtement sur un drap clair : ce qui tombe renseigne autant que le trou.',
        photo: { ...PH_DEGATS, legende: 'De la **laine mangée par des larves de mites** : les grains sombres sont des crottes teintées par la fibre.' },
      },
    ],
  },
  local: {
    titre: 'Pois cassés, noix, thé, plumes : ce que les mites trouvent dans un logement clamartois',
    paras: [
      '**Rayon des légumes secs.** Lentilles, haricots, pois chiches et pois cassés se conservent longtemps, et c’est leur défaut. Un sachet entamé pour une soupe attend parfois l’hiver suivant, replié sur lui-même. La larve y dispose de vivres et de silence. Regardez le fond du paquet en le penchant : si les grains se tiennent en grappe au lieu de rouler, un fil de soie les relie.',
      '**Rayon des farines et des céréales.** C’est le favori. Farine complète, semoule, flocons et céréales du matin offrent une nourriture facile. Un cycle peut se boucler en **25 jours** quand il fait chaud. Entre deux séances de pâtisserie, une génération entière a le temps de naître. Le paquet en papier, même roulé et tenu par une pince, ne ferme rien.',
      '**Rayon des petites douceurs.** Noix, amandes, chocolat, fruits secs, thé, café, épices : ces articles se rangent en petites quantités et se répartissent dans plusieurs meubles. Pensez à la boîte à goûter, au tiroir du bureau, à la couronne d’**épis décoratifs** accrochée dans l’entrée. Une composition de fleurs séchées peut nourrir des larves aussi bien qu’un sachet de noisettes.',
      '**Rayon des fibres.** Laine, soie, fourrure, plume, feutre, cuir : passez en revue l’armoire, puis ce qui n’y est pas. Coussin garni de plumes, chaussons de feutre, tapis plié, écharpe laissée dans un sac de sport. La **transpiration** attire les larves, si bien qu’un vêtement rangé après une seule soirée risque davantage qu’un vêtement propre. Le lavage à chaud ou le nettoyage à sec vient avant le rangement, jamais après.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Clamart (92140) : un inventaire en quatre colonnes',
    etapes: [
      { t: 'Colonne 1, l’insecte', x: 'Votre photo arrive sur WhatsApp, nous nommons l’espèce et la pièce concernée. Le prix suit : **dès 120 € TTC** pour une cuisine ou une penderie. Pour la maison entière ou un local professionnel, nous préparons un devis gratuit ([combien coûte un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Colonne 2, les réserves', x: 'Sur place, chaque denrée ou chaque lainage est vu, puis classé : sain, douteux, atteint. Les réserves annexes suivent, du sous-sol au rayon des animaux. À la fin, la source est identifiée ou la zone à traiter est nettement réduite.' },
      { t: 'Colonne 3, les supports', x: 'Les étagères, les angles de plafond, les plinthes et les tapis passent à l’**aspiration**, puis à la **vapeur sèche** quand la matière le permet. Un **insecticide** professionnel complète dans les fentes si le foyer est étendu. Les textiles fragiles relèvent du **froid**.' },
      { t: 'Colonne 4, le suivi', x: 'Nous posons des **pièges à phéromones** pour observer les mâles restants et vous remettons la liste des articles à resurveiller. L’attestation est disponible pour un bailleur ou un syndic. La **garantie 1 an** permet un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Clamart (92140) : cinq inventaires types',
    cas: [
      { t: 'Le bocal de pois cassés qui bouge', x: 'Imaginons un joli bocal à bouchon de liège, posé en décoration. Des chenilles rosées montent le long du verre. Le contenu part dans un sac noué, le bocal au lavage, et l’étagère entière est contrôlée : le liège et le rebord du meuble peuvent abriter des cocons.' },
      { t: 'La cuisine irréprochable, le sous-sol moins', x: 'Situation type d’un pavillon : tout est en boîtes à l’étage, mais un carton de provisions attend en bas. Les papillons suivent l’escalier. Nous vidons le carton avec l’occupant, traitons le recoin puis la cuisine, sans quoi l’une réinfesterait l’autre.' },
      { t: 'Le feutre du piano et le tapis du salon', x: 'Un instrument contient du **feutre de laine**, un tapis en contient bien davantage. Dans ce cas imaginé, les larves passent de l’un à l’autre sans que rien ne se voie. Nous traitons le tapis et le sol ; pour le mécanisme, l’ouverture revient à un spécialiste de l’instrument.' },
      { t: 'La couronne d’épis de l’entrée', x: 'Placards vides de tout insecte, pièges garnis de mâles : l’inventaire est complet, sauf un objet. Une décoration en blé ou en fleurs séchées peut suffire à entretenir la population. Elle sort du logement, et le traitement des angles de plafond prend alors tout son sens.' },
      { t: 'Le rayon épicerie d’un commerce', x: 'Un exploitant remarque des fils dans un bac de légumineuses. Il faudrait alors isoler le lot, contrôler les bacs voisins et la réserve, puis traiter les joints du mobilier après fermeture. Nous consignons chaque point dans un compte rendu utile en cas de contrôle.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans une location à Clamart : l’inventaire désigne aussi qui paie',
    paras: [
      'La source trouvée répond à la question. Un sachet acheté la semaine dernière, un pull rangé sans lavage : le traitement incombe d’ordinaire à **l’occupant**, puisque la cause se trouve parmi ses propres affaires.',
      'À l’inverse, des cocons secs sous une étagère fixe dans un logement que vous venez de recevoir désignent une infestation antérieure. La **loi du 6 juillet 1989**, à l’article 6, prévoit un logement remis exempt de nuisibles et de parasites. Mentionnez-les dans l’état des lieux ou dans un courrier envoyé sans tarder. Cela vaut pour un **bailleur social** comme pour un propriétaire particulier.',
      'Quand le foyer se trouve dans une cave commune ou dans une toiture, l’interlocuteur devient le **syndic** ou le gestionnaire. La désinsectisation des parties communes fait partie des charges récupérables. Pour connaître la règle dans votre situation, lisez [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les pois cassés et les lentilles peuvent-ils vraiment avoir des mites ?', a: 'Oui, les légumineuses font partie des denrées où la mite alimentaire se développe. Cherchez des grains collés par un fil, une fine poudre au fond du sachet ou une petite chenille claire. Des grains abîmés sans le moindre fil peuvent désigner un autre insecte : envoyez-nous la photo.' },
    { q: 'Quel est le tarif d’un traitement contre les mites à Clamart ?', a: 'Il débute à **120 € TTC** pour une pièce. Le devis gratuit tient compte du nombre de réserves à contrôler : cuisine seule, cuisine et sous-sol, penderie, maison entière. Les principes sont expliqués sur la page [prix du traitement contre les mites](/tarifs/mites).' },
    { q: 'Au Jardin-Parisien, dois-je contrôler ma cave en cas de mites ?', a: 'Oui si elle contient des denrées, un tapis, des couvertures ou des vêtements de laine. Une cave vide de tout cela n’intéresse ni l’une ni l’autre des deux espèces. Dites-nous simplement ce que vous y rangez, nous vous répondrons s’il faut l’ajouter à la visite.' },
    { q: 'Mon pavillon du Petit-Clamart a une réserve de croquettes : comment la contrôler ?', a: 'Versez le sac dans un bac clair, en plein jour, et regardez les angles du fond et les coutures. Des fils, des larves ou un papillon désignent le sac. Jetez-le hors de la maison, puis lavez le bac. Un sac neuf gagne à être transvasé dès l’ouverture.' },
    { q: 'La forêt toute proche amène-t-elle les mites des vêtements dans les maisons de Clamart ?', a: 'Les petits papillons du bois ne mangent pas vos pulls. Le lien possible est plus précis : un nid d’oiseau abandonné sous votre toit, dont les plumes nourrissent les larves de la mite des vêtements. Nous vérifions les combles quand la penderie seule n’explique pas les dégâts.' },
    { q: 'Mon sous-sol est humide à cause de la nappe : est-ce la cause des mites ?', a: 'L’humidité n’est pas ce qui crée un foyer, la nourriture l’est. Un sous-sol humide où dorment un tapis et de vieux manteaux cumule simplement deux problèmes. Remontez les textiles sains après nettoyage, montrez-nous les autres, et n’y stockez plus ni laine ni farine.' },
    { q: 'Que faire d’un achat en grande quantité, comme cinq kilos de lentilles ?', a: 'Répartissez-le dès le retour dans plusieurs récipients étanches. Si l’un est contaminé, les autres sont préservés. Notez la date sur chaque couvercle et videz-les dans l’ordre. Un petit sac douteux peut passer **quatre jours à −18 °C** ; au-delà d’un certain volume, le congélateur domestique manque de place.' },
    { q: 'Les commerces du centre de Clamart peuvent-ils être traités avant l’ouverture ?', a: 'Oui, tôt le matin, le soir ou le week-end, au même tarif. Nous demandons la liste des denrées en réserve et un accès aux meubles. Le traitement porte sur les supports et les fentes, pas sur les produits en vente.' },
    { q: 'Dans quel ordre ouvrir les paquets d’une cuisine infestée ?', a: 'Commencez par les plus anciens, puis les farines et les semoules, ensuite les fruits secs, les légumes secs, le thé et les épices. Posez chaque paquet contrôlé loin du placard. Cet ordre donne de meilleures chances de tomber vite sur le foyer.' },
    { q: 'Les conserves et les bouteilles sont-elles concernées ?', a: 'Leur contenu, non. Leur emballage extérieur peut en revanche porter un cocon, sous une étiquette décollée ou dans le rebord d’un couvercle. Essuyez-les avant de les remettre sur l’étagère assainie. Un pot à vis fermé d’origine se garde aussi après ce contrôle.' },
    { q: 'Un pull en laine mélangée peut-il être mangé par les mites ?', a: 'Oui, la part de laine attire les larves, et le reste du fil cède avec elle. Un vêtement en pur coton, lui, ne les nourrit pas. Triez votre armoire à l’aide des étiquettes : tout ce qui comporte de la laine, de la soie ou de la plume passe au contrôle.' },
    { q: 'Le cuir et le feutre risquent-ils aussi quelque chose ?', a: 'Ils figurent parmi les matières que la larve peut consommer, avec la fourrure et les plumes. Un chapeau de feutre dans sa boîte ou une doublure fourrée sont plus exposés que des chaussures portées tous les jours. Regardez les coutures et les plis, pas la surface.' },
    { q: 'Combien de temps un vêtement délicat doit-il rester au froid ?', a: '**Deux semaines au minimum**, entre **−18 et −20 °C**, dans un sac étanche, d’après English Heritage. Cette durée est propre aux textiles ; celle de quatre jours concerne un petit sac de graines. Le technicien vous dit quelles pièces méritent cette solution.' },
    { q: 'Pourquoi les vers sont-ils au plafond alors que mes réserves sont en bas ?', a: 'La larve rassasiée s’éloigne de sa nourriture et recherche l’angle entre le mur et le plafond pour y faire son cocon. Sa position n’indique donc pas l’emplacement du foyer. Suivez l’inventaire, et laissez le plafond au technicien, qui retirera les cocons.' },
    { q: 'Faut-il jeter un aliment si un papillon a volé au-dessus ?', a: 'Non, la présence de l’adulte ne condamne pas tout le placard. On jette ce qui contient larves, fils ou crottes, ainsi que ce qui était ouvert à son contact. Une denrée en boîte étanche, sans trace, se garde. En cas de doute sur une réaction après consommation, voyez un médecin.' },
    { q: 'Traite-t-on une cuisine quand il reste de la nourriture dedans ?', a: 'Les aliments sortent avant toute application de produit. Nous vidons étagère par étagère, contrôlons, puis traitons les fentes. La remise en place attend le délai indiqué par le technicien. Aspiration et vapeur sèche se pratiquent elles aussi sur des étagères vides.' },
    { q: 'Que valent le cèdre et les anciennes boules contre les mites ?', a: 'Le cèdre est **rarement efficace** selon l’université du Kentucky. Les boules au **paradichlorobenzène** ne sont plus admises comme biocide dans l’Union européenne depuis 2008. Ni l’un ni les autres ne trouvent le foyer : seul un traitement complet, source comprise, met fin aux dégâts.' },
    { q: 'Comment savoir que l’inventaire a été assez loin ?', a: 'Les prises des pièges diminuent, aucune larve n’apparaît et aucun paquet neuf ne présente de fil. Si l’un de ces trois points fait défaut, une réserve a été oubliée. La garantie d’un an nous fait reprendre la liste avec vous.' },
    { q: 'Vous déplacez-vous contre les mites autour de Clamart ?', a: 'Oui, dans les villes qui la bordent : [Issy-les-Moulineaux](/mites/issy-les-moulineaux), [Meudon](/mites/meudon), [Vanves](/mites/vanves), [Malakoff](/mites/malakoff), [Châtillon](/mites/chatillon), [Fontenay-aux-Roses](/mites/fontenay-aux-roses), [Le Plessis-Robinson](/mites/le-plessis-robinson), [Châtenay-Malabry](/mites/chatenay-malabry) et [Vélizy-Villacoublay](/mites/velizy-villacoublay). La page [mites, notre service](/services/mites) couvre le reste de la région.' },
    { q: 'Quelle liste vous envoyer pour obtenir un devis ?', a: 'Les réserves de la cuisine, celles du sous-sol ou du garage, les gros textiles en laine et la photo de l’insecte. Ajoutez votre quartier. Un **exterminateur** vous répond au **07 68 07 72 19** ou sur WhatsApp et chiffre le traitement gratuitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Clamart', 'champs de petits pois, quartiers, bois de Clamart, remontées de nappe, logement en 2021'),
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
      titre: 'Mites à Clamart (92140) : la fiche d’inventaire en 7 cases',
      points: [
        '**Aliments à ouvrir** : farines, semoules, légumes secs, noix, chocolat, thé, épices.',
        '**Réserves à ne pas oublier** : croquettes, graines, sous-sol, garage, décorations en épis.',
        '**Fibres à contrôler** : laine, soie, plume, fourrure, feutre et cuir.',
        '**Traitement** : aspiration, vapeur sèche, froid, produit professionnel dans les fentes.',
        '**Budget** : dès 120 € TTC la pièce, devis gratuit sur photos ([tarifs](/tarifs/mites)).',
        '**Protection** : rien n’est pulvérisé sur la nourriture, le linge ou les lits.',
        '**Urgence** : chaque jour de la semaine, sans majoration, et une garantie de 1 an.',
      ],
    },
    barometre: 'Tailles, durées et températures sont tirées des références citées plus bas. Pour prolonger l’inventaire côté cuisine, voyez [d’où sortent les mites alimentaires](/blog/mites-alimentaires-cuisine) ; côté armoire, [comment prévenir les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre insecte ne ressemble à aucune des photos ? L’outil [identifier un nuisible](/identifier-nuisible) élargit la comparaison à d’autres petites bêtes du placard et de la penderie.',
    methodes: {
      titre: 'Se débarrasser des mites à Clamart : quelle méthode pour quel article ?',
      intro: 'Un sac de lentilles, une étagère et un manteau de fourrure n’appellent pas la même réponse. Voici comment nous attribuons une méthode à chaque ligne de l’inventaire.',
      items: [
        { t: 'Pour les étagères et le plafond', x: '**L’aspiration** d’abord, avec un embout étroit pour les trous de taquet, les charnières et l’angle du plafond. Elle retire cocons, larves et miettes en une fois.' },
        { t: 'Pour les tapis et les fauteuils', x: '**La vapeur sèche**, si les couleurs et la colle la supportent. Elle traite dans l’épaisseur sans laisser de produit, après un essai sur une zone cachée.' },
        { t: 'Pour la soie et la fourrure', x: '**Le froid prolongé**, dans un emballage étanche. Il respecte la fibre, mais réclame de la patience, un volume raisonnable et une température stable.' },
        { t: 'Pour les fentes et les plinthes', x: '**L’insecticide ciblé**, posé par un technicien Certibiocide lorsque des larves se sont dispersées. Jamais sur un plan où l’on pose des aliments, jamais dans un tiroir à linge.' },
        { t: 'Pour savoir où l’on en est', x: '**Le piège à phéromones**, qui compte des mâles et rien d’autre. Son relevé, comparé d’une visite à l’autre, confirme l’élimination ou relance la recherche.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Clamart : six raisons de nous confier l’inventaire',
      items: [
        { t: 'Un regard neuf', x: 'On ne voit plus le bocal posé depuis dix ans au même endroit. Le technicien, si.' },
        { t: 'Deux espèces, une seule visite', x: 'Cuisine et penderie peuvent être contrôlées le même jour quand le doute porte sur les deux.' },
        { t: 'Moins de gâchis', x: 'Classer évite de jeter des denrées saines ou un manteau qui se récupère.' },
        { t: 'Une somme connue', x: 'Le prix du traitement est annoncé avant la visite, et l’heure du rendez-vous n’y change rien.' },
        { t: 'Un passage sans enseigne', x: 'Sur demande, nous venons en véhicule banalisé, dans une rue de pavillons comme devant une résidence.' },
        { t: 'Une trace pour vos démarches', x: 'L’attestation précise l’insecte, les pièces vues et le travail effectué, et la garantie dure un an.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Clamart : commencez la liste',
      faire: [
        'Écrire tous les **endroits** où vous gardez des denrées sèches.',
        'Pencher chaque sachet : les **grains collés** signalent de la soie.',
        'Doubler d’un **sac fermé** ce qui paraît suspect, puis le sortir.',
        'Mettre à part les **lainages** non portés depuis l’hiver dernier.',
        'Garder l’**emballage** du produit atteint, avec sa date d’achat.',
      ],
      eviter: [
        'Transvaser une farine douteuse dans un **bocal propre**.',
        'Traiter un **placard plein** avec un aérosol du commerce.',
        'Offrir ou composter un **sachet infesté**.',
        'Mélanger **pulls sains** et pulls troués dans le même panier.',
        'Racheter un **stock complet** avant la fin du traitement.',
      ],
      note: 'Pas un fil de soie, mais des larves velues dans la laine ? Lisez notre dossier sur [l’origine et le traitement de l’anthrène](/blog/anthrenes-origine-traitement) et joignez une photo de la mue.',
    },
    tarifsIntro: 'À Clamart, nous estimons le prix d’après la longueur de l’inventaire : une cuisine, une penderie, un sous-sol, une maison complète. Quelques photos et un appel nous donnent les éléments nécessaires au devis.',
    garantie: {
      titre: 'Garantie 1 an à Clamart : rouvrir la liste si les mites reviennent',
      paras: [
        'Un traitement peut être bien fait et manquer une réserve dont personne ne s’est souvenu : un sachet au bureau, un coussin de plumes au grenier. La **garantie** sert à cela. Signalez-nous une larve récente ou des papillons qui s’obstinent, et le technicien reprend l’inventaire à la première ligne, avec un nouveau traitement si besoin.',
        'Pour qu’elle joue pleinement, conservez les récipients fermés et présentez-nous tout achat suspect avant de le ranger. Un nouveau paquet contaminé n’est pas un échec du traitement, mais il se gère mieux le premier soir qu’au bout d’un mois.',
      ],
    },
    pros: {
      titre: 'Commerces, cantines et associations de Clamart : l’inventaire professionnel des mites',
      intro: 'Pour un professionnel, connaître son stock est déjà une obligation. Nous greffons le contrôle des mites sur cette liste, sans désorganiser le service.',
      items: [
        { t: 'Épiceries et primeurs', x: 'Légumineuses, fruits secs et graines en bac libre : nous examinons les joints, les pelles et les fonds, puis la réserve. Les lots touchés sont isolés avec l’exploitant.' },
        { t: 'Cuisines collectives', x: 'Le règlement (CE) n° 852/2004 demande de maîtriser les nuisibles autour des denrées. Nous contrôlons les rayonnages secs et remettons un compte rendu daté.' },
        { t: 'Ressourceries et vestiaires', x: 'Les dons de laine ou de plume arrivent sans historique. Une zone d’attente fermée, un contrôle, puis la mise en rayon : nous aidons à organiser ce circuit.' },
        { t: 'Établissements d’accueil', x: 'Couvertures, tapis et salons d’un établissement recevant du public se traitent par zones, avec un devis adapté et des horaires choisis par la direction.' },
      ],
    },
    prevention: {
      titre: 'Cinq règles de rangement pour garder les mites hors des réserves de Clamart',
      items: [
        { t: 'Une seule réserve', x: 'Des denrées réparties entre cuisine, sous-sol et garage échappent au regard. Regroupez-les autant que possible.' },
        { t: 'Un couvercle à joint', x: 'Le bouchon de liège est joli, le joint en caoutchouc est utile. Vérifiez qu’il n’est ni fendu ni sec.' },
        { t: 'Une date sur chaque bocal', x: 'Les légumes secs n’ont pas d’âge apparent. Une étiquette vous dira lesquels cuisiner d’abord.' },
        { t: 'Une armoire triée par matière', x: 'Laine, soie et plume ensemble, propres et sous housse : le contrôle annuel prend quelques instants.' },
        { t: 'Un œil sur le décor', x: 'Bouquets secs, guirlandes d’épis et vieux feutres font partie des réserves, même s’ils sont au mur.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Clamart (92140) : commencer par la bonne étagère',
      paras: [
        'Des chenilles dans le lait en poudre, une livraison de légumes secs compromise, des trous découverts la veille d’une cérémonie : dans ces moments, on ouvre tout à la fois. Appelez plutôt. En quelques questions, nous désignons le meuble à isoler et classons votre demande en **urgence**, soir et week-end compris.',
        'Le numéro est le **07 68 07 72 19**, et WhatsApp reçoit vos photos. L’**exterminateur** vous indique le prix, puis organise son déplacement à Clamart pour un traitement complet, source comprise.',
      ],
    },
    mairieNote: 'Un placard infesté à Clamart ne concerne pas les services de la **mairie**. Tournez-vous vers votre **bailleur** si l’infestation était là avant vous, vers le **syndic** si elle vient d’une partie commune. Le service d’hygiène de la ville peut être alerté pour un logement manifestement insalubre.',
  },
}

export default fiche
