// Cafards dans l’Essonne (91) : page département écrite le 23/12/2026. Fil conducteur : se situer. Une commune sans page trouve la ville qui lui ressemble.
// Faits : Insee RP 2023 et hôtels (département et dix villes), dossier maquettes/outils/derat-blocs/dossiers/essonne.txt (géographie, rivières).
// Écartés par prudence : part de territoire rural (donnée de 2003), aéroport d’Orly et zones d’activité non chiffrées.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('91', 'Essonne')
const GEO = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : département 91, communes et populations', url: 'https://geo.api.gouv.fr/departements/91/communes?fields=nom,code,population' }
const COMMUNES = { label: 'Insee, dossiers complets des dix communes comparées (RP 2023) : type de logement, période de construction, statut d’occupation', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const WIKI_91 = wiki('Essonne (département)', 'situation, cours d’eau, relief')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une villa au bord de l’Orge, un studio sur le plateau de Saclay, une ferme de Beauce, un quatrième étage à Évry : l’Essonne ne se résume pas à un type de logement. Les cafards non plus ne s’y cherchent pas partout de la même façon. Situez votre commune parmi les dix villes que nous comparons ici, puis ouvrez la page qui ressemble à la vôtre.',
  societe: {
    titre: 'Société de désinsectisation dans l’Essonne (91) : contre les cafards, commencer par savoir où l’on habite',
    paras: [
      'L’Essonne réunit **194 communes** et **1 338 485 habitants**. Dix d’entre elles ont leur propre page sur ce site ; les autres ne sont pas oubliées pour cela. Un appartement de Draveil ou une maison de Dourdan se traite avec la même rigueur, et la bonne question est la même : à quelle ville déjà décrite votre logement ressemble-t-il ? Cette page sert de table d’orientation. Elle compare, elle vous aiguille, puis elle vous laisse avec le bon numéro.',
      'Notre **société de désinsectisation** est installée à **Saint-Maurice**, dans le Val-de-Marne, un département qui touche l’Essonne au nord et au nord-est. Nos techniciens se déplacent sept jours sur sept, soirées et week-ends compris, au même tarif. Pour chaque demande, nous notons d’abord trois choses : maison ou immeuble, propriétaire ou locataire, première apparition ou problème ancien. Le nom de la ville vient juste après.',
      'Le détail du métier (insectes, produits, déroulé) figure sur notre page [cafards et blattes](/services/cafards-blattes). Si votre visiteur n’en est pas un, voyez nos autres pages essonniennes : [punaises de lit](/punaises-de-lit/essonne), [souris](/souris/essonne), [puces](/puces/essonne), [rats](/deratisation/essonne), [nids de frelons](/destruction-nid-frelon/essonne) et [nids de guêpes](/destruction-nid-guepes/essonne). L’ensemble de nos services pour le 91 est rassemblé [sur cette page](/zones/essonne).',
    ],
  },
  chiffres: [
    { valeur: '266 536', texte: 'maisons dans l’Essonne, face à 326 155 appartements : 44,4 % contre 54,3 % des logements. Aucun des deux modèles n’efface l’autre, et notre matériel doit convenir aux deux.', source: INSEE },
    { valeur: '9,6 % et 50,0 %', texte: 'la part des maisons à Massy, puis à Savigny-sur-Orge. Deux villes du même département, deux façons opposées de chercher un refuge.', source: COMMUNES },
    { valeur: '48,3 %', texte: 'des ménages essonniens occupent leur logement depuis dix ans ou plus (265 613). Le chiffre parle de stabilité, pas d’insectes : il nous rappelle de demander ce que l’on n’a pas déplacé depuis l’installation.', source: INSEE },
    { valeur: '7 jours', texte: 'au moins avant une baisse nette avec un gel appât, d’après l’université de Californie. Cette patience est la même à Étampes et à Athis-Mons.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards dans l’Essonne : sept portraits de secteur pour reconnaître le vôtre',
    intro: 'Le découpage qui suit ne reprend pas les limites administratives. Il rapproche des villes par leur habitat : la part de maisons, l’âge des immeubles, la durée d’occupation. Lisez le portrait qui vous correspond, même si votre commune n’y est pas nommée, puis suivez le lien.',
    zones: [
      {
        nom: 'Les villes de maisons : Savigny-sur-Orge et Sainte-Geneviève-des-Bois',
        texte: 'Une maison pour un appartement, à peu de chose près : **50,0 %** de maisons à Savigny, **48,1 %** à Sainte-Geneviève. Les propriétaires y dominent aussi, avec 62,4 % et 59,2 % des ménages. Conséquence pratique, une seule personne décide et peut ouvrir toutes les portes. La difficulté est ailleurs : garage, cellier et buanderie multiplient les pièces à visiter. Lisez [cafards à Savigny-sur-Orge](/cafards/savigny-sur-orge) si vous aimez savoir ce que vous pouvez faire vous-même, ou [cafards à Sainte-Geneviève-des-Bois](/cafards/sainte-genevieve-des-bois) si vous vivez au même endroit depuis longtemps.',
        photo: photoVille('savigny-sur-orge', 'bains-douches.jpg', 'Les anciens bains-douches de Savigny-sur-Orge, petit bâtiment en rotonde à colonnes', 'Les **anciens bains-douches de Savigny-sur-Orge** : aujourd’hui, chaque maison a ses propres points d’eau, donc ses propres endroits à vérifier.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_Bains-douches.JPG'),
      },
      {
        nom: 'La fin de l’Orge : Athis-Mons et Viry-Châtillon',
        texte: 'L’Orge rejoint la Seine à Viry-Châtillon et à Athis-Mons. L’habitat y est partagé dans des proportions voisines : **29,6 %** de maisons à Athis-Mons, **29,2 %** à Viry-Châtillon. Pavillons et grands ensembles s’y succèdent, ce qui rend les conseils généraux peu utiles. Notre page [Athis-Mons](/cafards/athis-mons) apprend à trier d’après la couleur de l’insecte ; celle de [Viry-Châtillon](/cafards/viry-chatillon) démonte les explications toutes faites. Depuis Juvisy-sur-Orge ou Morsang-sur-Orge, vous trouverez dans l’une ou l’autre un cas proche.',
        photo: photoVille('athis-mons', 'cassini.jpg', 'Extrait de la carte de Cassini montrant Athis et Mons au bord de l’Orge et de la Seine', 'La **carte de Cassini** autour d’Athis et de Mons : l’Orge et la Seine structurent toujours ce secteur, où maisons et immeubles se côtoient.', 'Carte de Cassini', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Athis-MonsCassini.jpg'),
      },
      {
        nom: 'Massy, la ville d’immeubles au nord-ouest',
        texte: 'Avec **88,7 %** d’appartements et une maison sur dix à peine, Massy tranche sur le reste du département. Une partie du parc est jeune : **29,6 %** des résidences principales recensées y ont été achevées entre 2006 et 2020. Une construction récente n’écarte pas une infestation, elle change seulement les plans que nous demandons. Le traitement suppose de s’accorder avec un gardien, un gestionnaire, des horaires de train. C’est le sujet de la page [cafards à Massy](/cafards/massy), utile aussi à un locataire de Longjumeau ou de Chilly-Mazarin qui vit en résidence.',
        photo: photoVille('massy', 'bievre-panoramio.jpg', 'La Bièvre canalisée, avec des touffes de végétation et des immeubles au loin à Massy', 'La **Bièvre canalisée à Massy**, des immeubles au loin : dans la ville la moins pavillonnaire de notre comparaison, le gestionnaire compte autant que l’occupant.', 'franek2', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Bi%C3%A8vre_%C3%A0_Massy_-_panoramio.jpg'),
      },
      {
        nom: 'Le plateau de Saclay et la vallée de l’Yvette, autour de Palaiseau',
        texte: 'Petites surfaces et arrivées récentes, Palaiseau détient deux records de notre comparaison : **18,9 %** de logements d’une seule pièce et **17,7 %** de ménages installés depuis moins de deux ans. Un studio qui change d’occupant mérite un contrôle entre deux locations, quand les placards sont vides. En contrebas, la vallée garde des maisons et des jardins. La page [cafards à Palaiseau](/cafards/palaiseau) traite les deux cas et raisonne d’après le nombre d’arrivées d’eau. Elle parlera aux habitants d’Orsay, de Gif-sur-Yvette ou d’Igny.',
        photo: photoVille('palaiseau', 'ancien-radar.jpg', 'La coupole blanche de l’ancien radar sur le plateau de Saclay à Palaiseau', 'L’**ancien radar** du plateau de Saclay : autour, une ville où presque un logement sur cinq n’a qu’une pièce.', 'JordanHouet', 'CC0', 'https://commons.wikimedia.org/wiki/File:Ancien_radar_de_Palaiseau.jpg'),
      },
      {
        nom: 'Évry-Courcouronnes et Corbeil-Essonnes : la ville nouvelle et la vieille ville',
        texte: 'Elles se touchent et n’ont pas le même âge. À Évry-Courcouronnes, **59,1 %** des résidences principales ont été bâties entre 1971 et 1990, et **0,8 %** avant 1919. À Corbeil, l’avant-1919 pèse **6,5 %**, tandis que les constructions de 2006 à 2020 atteignent **25,4 %**. La première demande de raisonner par palier, ce que fait la page [Évry-Courcouronnes](/cafards/evry-courcouronnes). La seconde, à [Corbeil-Essonnes](/cafards/corbeil-essonnes), suit l’humide et le sec, du confluent jusqu’aux cuisines. Bondoufle, Lisses et Villabé piocheront dans les deux.',
        photo: photoVille('corbeil-essonnes', 'chemin-bas-vignons.jpg', 'Route longeant une pelouse et un banc face à la Seine et à des péniches, chemin des Bas Vignons à Corbeil-Essonnes', 'Le **chemin des Bas Vignons** face à la Seine, à Corbeil-Essonnes : la ville mêle immeubles d’avant 1919 et résidences récentes.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_des_Bas_Vignons_(Corbeil-Essonnes).jpg'),
      },
      {
        nom: 'La Seine, rive gauche et rive droite : Ris-Orangis et Vigneux-sur-Seine',
        texte: 'Un fleuve entre les deux, et un point commun : on y reste. **50,0 %** des ménages de Ris-Orangis et **52,0 %** de ceux de Vigneux habitent là depuis dix ans ou plus. À Ris, **52,4 %** du parc date de 1946 à 1970 ; la page [cafards à Ris-Orangis](/cafards/ris-orangis) propose un calendrier précis, du premier insecte au dernier piège. À Vigneux, le passage par l’inventaire des objets conservés s’impose, péniches habitées comprises : voir [cafards à Vigneux-sur-Seine](/cafards/vigneux-sur-seine). De Draveil à Montgeron, ces deux lectures se complètent.',
        photo: photoVille('vigneux-sur-seine', 'barrage-ablon.jpg', 'Le barrage éclusé d’Ablon et sa passerelle au-dessus de la Seine, vus depuis Vigneux-sur-Seine', 'Le **barrage éclusé** vu depuis Vigneux-sur-Seine : à Ris comme à Vigneux, au moins un ménage sur deux est en place depuis dix ans.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_%C3%A9clus%C3%A9_d%27Ablon-sur-Seine.jpg'),
      },
      {
        nom: 'Le sud et l’ouest : Beauce, Hurepoix, Gâtinais, vallée de l’Yerres',
        texte: 'D’Étampes à Milly-la-Forêt, de Dourdan à Limours, les bourgs et les villages n’ont pas de page dédiée. Nous ne les avons pas rangés sous une étiquette faute de les avoir comparés. Si votre maison est entourée de champs, partez des pages [Savigny-sur-Orge](/cafards/savigny-sur-orge) et [Sainte-Geneviève-des-Bois](/cafards/sainte-genevieve-des-bois), écrites pour des propriétaires. Si vous tenez un commerce de centre-bourg, la partie professionnelle plus bas vous suffira. Yerres, Brunoy ou Crosne, en vallée de l’**Yerres**, se rapprochent plutôt de [Vigneux](/cafards/vigneux-sur-seine). Un doute ? Téléphonez, le devis reste gratuit.',
        photo: photoVille('evry-courcouronnes', 'aqueduc-ancien.jpg', 'Photographie de 1874 des arcades de l’aqueduc de la Vanne au milieu des champs de Courcouronnes', 'L’**aqueduc de la Vanne en 1874**, au milieu des champs de Courcouronnes : une Essonne agricole que l’on retrouve encore au sud du département.', 'Augustin-Hippolyte Collard', 'CC0', 'https://commons.wikimedia.org/wiki/File:D%C3%A9rivation_de_la_Vanne%2C_commune_de_Courcouronnes._Arcades_de_Lisses_%C3%A0_l%27aval_du_chemin_rural_de_Corbeil_%C3%A0_Arpajon._Juill%2C_PH2670.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Blatte des cuisines ou blatte des sous-sols : ce que l’on peut croiser dans un logement essonnien',
    intro: 'Avant de comparer les villes, comparez les insectes. Deux espèces domestiques nous intéressent ici, et deux stades qui trahissent une reproduction. Une règle graduée et un téléphone suffisent pour un premier tri.',
    items: [
      {
        nom: 'La germanique, citadine d’intérieur',
        texte: 'Entre **13 et 16 mm**, couleur caramel, deux traits foncés posés derrière la tête. Elle ne dépend ni du jardin ni de la saison : cuisine, salle de bains et moteur d’appareil lui fournissent tout. On la retrouve donc aussi bien dans une résidence de Massy que dans un pavillon isolé, dès lors qu’un objet l’a transportée. En dessous de **15 °C**, ses jeunes ne parviennent plus à l’âge adulte, indique l’université Rutgers ; un cellier froid la freine, une cuisine chauffée lui convient.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : les deux traits sombres se voient sur une simple photo de téléphone.' },
      },
      {
        nom: 'L’orientale, à chercher sous la maison',
        texte: 'De **18 à 29 mm**, presque noire, vernie, peu rapide. Elle ne vole pas et vit dans les caves, les égouts et les canalisations. Dans un département qui compte 266 536 maisons, la question du sous-sol revient à chaque appel : est-il enterré, humide, relié à une évacuation ? Une seule de ces blattes près d’une bonde ne condamne pas toute l’habitation. Notre article sur le [gros cafard noir dans la maison](/blog/cafard-noir-maison) aide à garder la mesure.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** adultes et jeunes : pensez garage, cave et regard avant de vider la cuisine.' },
      },
      {
        nom: 'L’étui à œufs, minuscule et décisif',
        texte: 'Chez la germanique, il mesure **6 mm** à peu près et renferme une trentaine d’œufs, parfois 18, parfois 50. La mère le garde avec elle presque jusqu’à l’éclosion. Chez l’orientale, l’étui contient **12 à 18 œufs** et se trouve déposé non loin de la nourriture. En ramasser un ne dit pas combien d’insectes vous entourent ; cela indique que l’affaire n’est plus celle d’un visiteur seul.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : gardez l’étui dans un bocal, il remplace une longue description.' },
      },
      {
        nom: 'Les nymphes, preuve que la colonie se renouvelle',
        texte: 'Trois millimètres à la naissance, foncées, dépourvues d’ailes. Elles se confondent avec une fourmi ou un petit coléoptère quand on les aperçoit à contre-jour. Leur présence rapproche le refuge : une si petite bête s’éloigne peu. L’université de Californie estime qu’une femelle germanique peut être à l’origine de **plus de 30 000 descendants** en un an. La page [bébé cafard](/blog/bebe-cafard-reconnaitre) montre les étapes en images.',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes** : à cette taille, la photo doit être prise de très près et bien éclairée.' },
      },
    ],
  },
  local: {
    titre: 'Dix villes de l’Essonne comparées : ce que les chiffres du logement changent à la recherche des cafards',
    paras: [
      '**Maison ou appartement : l’écart le plus large.** Rangées de la plus pavillonnaire à la plus verticale, nos villes donnent Savigny-sur-Orge (50,0 % de maisons), Sainte-Geneviève-des-Bois (48,1 %), Vigneux-sur-Seine (42,6 %), Athis-Mons (29,6 %), Viry-Châtillon (29,2 %), Ris-Orangis (26,4 %), Palaiseau (25,2 %), Corbeil-Essonnes (21,1 %), Évry-Courcouronnes (14,5 %) et Massy (9,6 %). En haut de liste, on cherche comment un objet est entré. En bas, on se demande aussi avec quel logement voisin les insectes communiquent. Le traitement découle de cette question bien plus que du code postal.',
      '**Louer ou posséder : qui signe, qui ouvre.** À Corbeil-Essonnes, **60,7 %** des ménages sont locataires ; à Évry-Courcouronnes, **60,5 %** ; à Massy, **59,7 %**. Savigny ferme la marche avec **35,8 %**. Sur l’ensemble du département, la proportion est de 41,0 %. Un locataire doit informer son bailleur avant toute chose, un propriétaire occupant peut commander le jour où il en a envie. Les logements HLM loués vides forment **19,4 %** des résidences principales essonniennes, et jusqu’à **35,0 %** à Vigneux-sur-Seine : dans ces immeubles, le signalement au gestionnaire est le vrai point de départ.',
      '**L’âge des murs : une indication, jamais un verdict.** Le parc essonnien s’est constitué pour un tiers entre 1971 et 1990 (**33,6 %** des résidences principales achevées avant 2021), contre **4,5 %** avant 1919. Ris-Orangis se distingue par l’après-guerre, Évry-Courcouronnes par les années suivantes, Massy et Palaiseau par la construction récente. Nous utilisons ces repères pour prévoir une clé de gaine, un tournevis ou un miroir. Ils ne disent rien du nombre de blattes, que personne ne recense à notre connaissance.',
      '**La taille du logement : plus de pièces, plus de pistes.** Près d’un tiers des ménages essonniens (**32,9 %**) dispose de cinq pièces ou davantage, et **7,0 %** d’une seule. Un studio se contrôle vite, mais on y dort à deux pas de l’évier, ce qui oblige à placer le traitement avec soin. Une grande maison laisse du recul, mais une seconde cuisine au sous-sol ou un réfrigérateur d’appoint peuvent passer inaperçus. Au téléphone, comptez donc les endroits où il y a à la fois de la chaleur et de l’eau, y compris ceux dont vous ne vous servez qu’en été.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards dans l’Essonne (91) : quatre étapes, de la commune au compte rendu',
    etapes: [
      { t: 'Vous situer', x: 'Commune, étage ou maison, statut d’occupation, photo de l’insecte. Ces quatre renseignements suffisent pour un premier avis. Un logement d’une ou deux pièces se traite **dès 120 € TTC** ; tout le reste passe par un devis gratuit, établi avant le déplacement ([lire la page tarifs](/tarifs/cafards)).' },
      { t: 'Vérifier sur place', x: 'Le technicien part de l’endroit signalé et s’en éloigne pièce après pièce : évier, électroménager, passages de tuyaux, puis cave, garage ou palier selon l’habitation. Les pièges collants complètent ce que la lampe n’a pas montré.' },
      { t: 'Appliquer la bonne réponse', x: 'Le **gel appât** constitue la base. La **vapeur sèche** nettoie un joint habité, un **insecticide professionnel** vise une cavité précise, le colmatage ferme un passage. Chaque **traitement** est réalisé par un titulaire du **Certibiocide**.' },
      { t: 'Laisser une trace écrite', x: 'Zones traitées, zones surveillées, gestes à éviter : le compte rendu tient lieu de mode d’emploi. L’attestation sert auprès d’un bailleur, d’un syndic ou d’un contrôleur. Un contrôle est programmé selon ce que prévoit le devis, et la **garantie d’un an** court.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards dans l’Essonne (91) : cinq situations types, d’un bout à l’autre du département',
    cas: [
      { t: 'Exemple type : la maison de famille occupée l’été', x: 'Imaginons une longère du sud, rouverte aux beaux jours. Une blatte noire apparaît près de l’arrière-cuisine. Rien dans les placards, mais un siphon de sol a séché pendant l’hiver. L’eau est remise, la grille changée, un traitement limité au bas des murs, et deux pièges restent en place jusqu’à la fermeture.' },
      { t: 'Exemple type : le studio qui change de mains', x: 'Un propriétaire récupère les clés d’une chambre meublée sur le plateau de Saclay. Le locataire partant parle de petites bêtes la nuit. Contrôler avant la relocation simplifie tout : plaques démontées, réfrigérateur dégagé, gel dans les charnières. Le nouvel occupant arrive avec un compte rendu dans son dossier.' },
      { t: 'Exemple type : le gestionnaire de trois résidences', x: 'Ses immeubles se trouvent dans trois communes et les signalements arrivent en ordre dispersé. Nous lui proposons un même formulaire partout : bâtiment, étage, pièce, date, photo. En rapprochant les réponses, une seule colonne d’eau ressort. On traite d’abord là, au lieu d’envoyer un technicien au hasard.' },
      { t: 'Exemple type : le pavillon et son congélateur d’appoint', x: 'Une famille trouve des insectes bruns dans la cuisine et pense à l’école, aux courses, aux voisins. Le garage, lui, abrite un vieux congélateur dont le moteur reste tiède toute l’année. Les traces sont là. L’appareil est traité, la cuisine protégée par un appât, et la porte de communication reçoit un joint.' },
      { t: 'Exemple type : la boulangerie d’un bourg', x: 'Le laboratoire est impeccable, la réserve à farine aussi. Deux pièges pris derrière la chambre de pousse racontent autre chose. L’**exterminateur** passe après la dernière fournée, applique l’appât hors des zones de préparation et laisse une fiche à ranger avec les relevés d’hygiène. Le commerce ouvre à son heure.' },
    ],
  },
  quiPaie: {
    titre: 'Désinsectisation des cafards dans l’Essonne : à qui la facture, selon que l’on possède, loue ou gère ?',
    paras: [
      'Les propriétaires occupants forment le premier groupe : **315 092 ménages**, soit 57,3 % du total. En maison individuelle, la dépense leur appartient de la cave au grenier. En copropriété, elle s’arrête aux limites du lot : ce qui se passe dans une gaine, un local à vélos ou une cave collective se signale au **syndic**, qui organise l’intervention. Écrivez-lui même si votre propre cuisine est déjà traitée, faute de quoi le passage restera ouvert.',
      'Viennent ensuite **225 474 ménages locataires**. L’article 6 de la loi du 6 juillet 1989 exige du bailleur un logement exempt d’infestation d’espèces nuisibles et parasites. Prévenez-le par un écrit daté, accompagné de photos, et accordez-vous avec lui sur l’entreprise et la date avant d’engager quoi que ce soit. S’il estime que votre usage du logement est en cause, demandez-lui de l’expliquer par écrit. L’**ADIL** renseigne sur les droits de chacun ; un conciliateur de justice peut ensuite faciliter un accord, sans trancher à la place d’un juge.',
      'Les gestionnaires, enfin, ont une règle comptable à connaître : le traitement des parties communes contre les insectes compte parmi les charges récupérables auprès des locataires, selon service-public.fr. Le traitement d’un appartement précis relève d’une autre discussion. Pour préparer un échange serein, partez de notre dossier [locataire, propriétaire, copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie). Il s’adresse aussi aux **9 170 ménages logés gratuitement**, pour qui rien n’est écrit d’avance.',
    ],
  },
  faq: [
    { q: 'Ma commune de l’Essonne n’a pas de page : intervenez-vous quand même ?', a: 'Oui. Le département compte 194 communes et nous n’en avons décrit que dix à ce jour. L’absence de page signifie seulement que le texte n’est pas écrit. Donnez votre adresse et une photo : le devis est gratuit, à Milly-la-Forêt comme à Massy.' },
    { q: 'Quelles villes de l’Essonne disposent d’une page sur les cafards ?', a: 'Au nord, [Massy](/cafards/massy), [Palaiseau](/cafards/palaiseau), [Athis-Mons](/cafards/athis-mons), [Savigny-sur-Orge](/cafards/savigny-sur-orge), [Viry-Châtillon](/cafards/viry-chatillon) et [Vigneux-sur-Seine](/cafards/vigneux-sur-seine). Plus au centre, [Sainte-Geneviève-des-Bois](/cafards/sainte-genevieve-des-bois), [Ris-Orangis](/cafards/ris-orangis), [Évry-Courcouronnes](/cafards/evry-courcouronnes) et [Corbeil-Essonnes](/cafards/corbeil-essonnes).' },
    { q: 'Le tarif augmente-t-il avec la distance dans le département ?', a: 'Non, le palier de départ reste identique : **dès 120 € TTC** pour un T1 ou un T2. Pour une maison, un grand appartement ou un local, le devis gratuit fixe la somme avant notre venue. Il tient compte de la surface, du nombre de points à traiter et de l’ampleur du problème. Rien ne s’ajoute le soir ou le dimanche.' },
    { q: 'Sous quel délai peut-on venir dans le sud de l’Essonne ?', a: 'Nous préférons annoncer un créneau réel au téléphone plutôt qu’une promesse sur une page. Il dépend des rendez-vous déjà pris et de votre disponibilité. Nous travaillons tous les jours, soirs compris. Précisez d’emblée s’il s’agit d’une **urgence** : bébé, personne fragile, commerce alimentaire. Nous en tenons compte dans le planning.' },
    { q: 'Y a-t-il plus de cafards à Évry ou à Corbeil que dans les villes pavillonnaires ?', a: 'Nous n’en savons rien, et aucun relevé public à notre connaissance ne permet de l’affirmer. L’Insee compte des logements, pas des insectes. En immeuble, une colonie dispose de passages vers d’autres cuisines ; en maison, elle dispose d’annexes que l’on visite peu. Le risque existe des deux côtés, sous des formes différentes.' },
    { q: 'Je gère des logements dans plusieurs communes du 91 : peut-on tout regrouper ?', a: 'Oui, avec un modèle de compte rendu identique pour tous vos sites. Transmettez la liste des adresses, le nombre de logements et les signalements déjà reçus. Nous proposons un ordre de passage fondé sur les traces, puis une attestation distincte pour chaque immeuble.' },
    { q: 'Une maison entourée de champs est-elle à l’abri des cafards ?', a: 'Non. La blatte germanique arrive dans un appareil, un carton ou un bagage, et la distance au voisin n’y change rien. L’orientale peut vivre dans une évacuation ou une cave. L’isolement a tout de même un avantage : une fois la maison traitée, aucune gaine commune ne ramène d’insectes.' },
    { q: 'La Seine, l’Orge ou l’Yvette amènent-elles des cafards dans les maisons ?', a: 'Rien ne le démontre. Les blattes de nos cuisines vivent à l’intérieur. Une rive humide compte surtout pour le bâtiment : une cave qui reste mouillée ou un regard mal fermé conviennent à la blatte orientale. C’est la cave qu’il faut examiner, pas la berge.' },
    { q: 'Faut-il s’inquiéter des blattes vues dans un jardin de l’Essonne ?', a: 'Pas forcément. Des espèces de plein air existent et ne colonisent pas les placards, sans compter les carabes que l’on confond avec elles. Prenez une photo du dos avant de traiter la terrasse. Notre comparatif des [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) règle une bonne partie des doutes.' },
    { q: 'Quelle page lire si j’habite entre deux des villes décrites ?', a: 'Choisissez d’après le logement, pas d’après la carte. Une maison de Morsang-sur-Orge se rapproche de la page Savigny-sur-Orge, un appartement de Grigny de celles d’Évry-Courcouronnes ou de Viry-Châtillon. Une chambre meublée renvoie à Palaiseau. Vous gagnerez du temps en vous demandant qui possède les clés des parties communes.' },
    { q: 'Je déménage de Massy vers un pavillon plus au sud : comment ne pas emmener les cafards ?', a: 'Faites faire le traitement avant de charger le camion si vous en avez vu. Videz les cartons alimentaires, démontez le bas du réfrigérateur, inspectez cafetière et micro-ondes. À l’arrivée, laissez un piège près de chaque appareil pendant quelques semaines. Jeter les meubles n’est pas une obligation : un contrôle attentif coûte moins cher.' },
    { q: 'Une colocation étudiante doit-elle prévenir le propriétaire dès le premier cafard ?', a: 'Oui, un message rapide protège tout le monde. Indiquez la date, la pièce et joignez une photo. Un seul insecte ne prouve pas une colonie, mais il ouvre une chronologie utile. Entre colocataires, désignez une personne qui relève les pièges, sinon chacun pensera que l’autre s’en occupe.' },
    { q: 'Comment organiser un traitement dans un hameau où plusieurs maisons se touchent ?', a: 'Le traitement commence par la maison où l’on a trouvé des traces. Les voisins posent deux pièges chacun, de leur côté du mur. S’ils restent vides, un seul logement est concerné. S’ils se remplissent, nous établissons un devis par maison et tâchons de grouper les visites.' },
    { q: 'Les cafards posent-ils un problème de santé pour les enfants ?', a: 'C’est possible. Leurs débris et leurs déjections contiennent des allergènes qui peuvent aggraver un asthme. Cela mérite un traitement sans attendre, surtout dans une chambre proche de la cuisine. Une infestation n’annonce pas une maladie à elle seule. Pour un enfant qui tousse ou respire mal, la bonne adresse reste celle de votre médecin.' },
    { q: 'Le gel est-il aussi efficace dans une grande maison que dans un studio ?', a: 'Oui, à condition de repérer les refuges. L’appât agit là où les blattes passent, pas dans tout le volume d’une pièce. Une maison réclame davantage de points et de temps d’inspection, un studio davantage de prudence autour du couchage. Dans les deux cas, attendez au moins sept jours avant de juger.' },
    { q: 'Puis-je utiliser une bombe insecticide en attendant le rendez-vous ?', a: 'Mieux vaut s’en passer. Les aérosols et fumigènes dispersent les insectes et peuvent souiller l’endroit où l’appât sera posé. Si vous en avez déjà employé un, dites-nous où et quand. Notre article sur [le fumigène anti-cafard](/blog/fumigene-anti-cafard) explique ce qui se passe après la fumée.' },
    { q: 'Faut-il s’absenter du logement pendant l’intervention ?', a: 'Pas pour la pose d’un gel seul, en règle générale. Une pulvérisation impose en revanche de quitter la pièce, le temps que le technicien vous indique. Il adapte la consigne à la présence d’un nourrisson, d’une femme enceinte ou d’un animal. Annoncez-les à la prise de rendez-vous.' },
    { q: 'Une entreprise de l’Essonne peut-elle demander un suivi toute l’année ?', a: 'Oui. Restaurants, hôtels, bureaux, commerces, foyers et Ehpad peuvent prévoir des visites régulières, avec un plan des pièges et un registre. La fréquence se décide après une première inspection. Un petit commerce sans trace n’a pas besoin du même rythme qu’une cuisine qui sert midi et soir.' },
    { q: 'Que faire si les cafards viennent d’un logement où personne ne répond ?', a: 'N’essayez pas d’entrer. Écrivez au syndic, au bailleur ou au propriétaire voisin en décrivant ce que montrent vos pièges et le mur concerné. Faites traiter votre côté sans attendre leur réponse si vous êtes propriétaire ; locataire, voyez-le d’abord avec votre bailleur. Si le blocage dure, l’ADIL peut vous indiquer les recours ouverts à un occupant.' },
    { q: 'Travaillez-vous aussi dans les départements voisins de l’Essonne ?', a: 'Oui. Au nord, la page [Val-de-Marne](/cafards/val-de-marne) couvre notre département d’attache, et la page [Hauts-de-Seine](/cafards/hauts-de-seine) s’adresse surtout à ceux qui vivent en appartement. À l’est, voyez la [Seine-et-Marne](/cafards/seine-et-marne) ; à l’ouest, les [Yvelines](/cafards/yvelines).' },
    { q: 'Quels éléments préparer avant d’appeler le 07 68 07 72 19 ?', a: 'La commune, le type de logement, le nombre de pièces, la date du premier insecte et une photo. Ajoutez votre qualité : occupant, bailleur, gestionnaire ou commerçant. Avec cela, l’échange dure peu et le devis colle à la réalité. Les mêmes informations peuvent arriver par WhatsApp, à toute heure.' },
  ],
  faqComplete: true,
  sources: [
    INSEE,
    COMMUNES,
    GEO,
    WIKI_91,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards dans l’Essonne (91) : la table d’orientation en sept lignes',
      points: [
        '**Vous vivez en maison** : ouvrez [Savigny-sur-Orge](/cafards/savigny-sur-orge) ou [Sainte-Geneviève-des-Bois](/cafards/sainte-genevieve-des-bois).',
        '**Vous vivez en immeuble** : prenez [Massy](/cafards/massy) ou [Évry-Courcouronnes](/cafards/evry-courcouronnes).',
        '**Vous louez un studio** : la page de [Palaiseau](/cafards/palaiseau) part des petites surfaces.',
        '**L’insecte est noir et lent** : [Athis-Mons](/cafards/athis-mons) vous apprend à remonter sa piste.',
        '**Votre budget** : dès 120 € TTC en T1 ou T2, devis gratuit pour toute autre surface.',
        '**Vous louez, vous gérez** : un écrit daté d’abord, l’intervention ensuite.',
        '**Après notre passage** : compte rendu, attestation et garantie d’un an.',
      ],
    },
    barometre: 'Comparer des villes par leur habitat est possible, les comparer par leurs cafards ne l’est pas : nous ne connaissons aucun recensement communal de ces insectes. Les pourcentages de cette page proviennent du recensement de l’Insee (2023) et décrivent les logements. Ce que nous disons des insectes vient d’universités et d’articles cités en bas de page.',
    interventionNote: 'Les clichés de cuisines et de tiroirs présentés sur cette page ont été pris lors de nos interventions en Île-de-France. Pour comprendre ce qui se joue entre deux visites, lisez [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    methodes: {
      titre: 'Quel traitement anti-cafards pour quelle habitation essonnienne ?',
      intro: 'Une technique n’est ni bonne ni mauvaise en soi. Elle convient, ou non, à l’endroit où vivent les insectes. Voici comment nous raisonnons selon le lieu, de l’appartement à la dépendance.',
      items: [
        { t: 'En appartement : l’appât d’abord', x: 'Quelques points de gel, déposés près des charnières et des moteurs, suffisent à atteindre des blattes que l’on ne voit pas. Selon l’université de Californie, cette voie donne de meilleurs résultats qu’une pulvérisation. La cuisine reste utilisable.' },
        { t: 'En maison : l’inspection avant le produit', x: 'Un pavillon compte plus de portes que de refuges. Nous posons des pièges au garage, à la buanderie et près de la chaudière pour écarter de la recherche les pièces sans insecte. L’appât se concentre ensuite là où il sera mangé.' },
        { t: 'En cave et en sous-sol : le pied des murs', x: 'Contre la blatte orientale, un insecticide professionnel peut être appliqué sur une bande étroite, le long d’un passage reconnu. Nous vérifions en parallèle les grilles et les bondes, sans quoi le produit travaille seul.' },
        { t: 'Sur un appareil infesté : la vapeur et la patience', x: 'La chaleur nettoie un joint de porte ou un dessous de plan de travail, insectes et étuis compris lorsqu’elle les touche. Elle ne protège pas pour la suite, d’où un complément d’appât à proximité.' },
        { t: 'Entre deux logements : refermer', x: 'Pourtour de tuyau, plinthe décollée, trappe qui bâille : le colmatage intervient quand l’activité a chuté. Il ralentit une nouvelle arrivée sans remplacer le traitement voisin. Plusieurs causes d’échec sont décrites dans [le gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas).' },
      ],
    },
    pourquoi: {
      titre: 'Une même exigence contre les cafards, de la Beauce aux rives de la Seine : six points à vérifier chez nous',
      items: [
        { t: 'Un devis qui décrit', x: 'Il nomme les pièces, la méthode et les visites prévues. Vous pouvez le comparer à un autre, ligne par ligne.' },
        { t: 'Un tarif qui ignore le calendrier', x: 'Mardi matin ou dimanche soir, le montant affiché est le même. Nous ne facturons pas votre emploi du temps.' },
        { t: 'Un technicien habilité', x: 'Un traitement avec des produits professionnels exige le **Certibiocide**. Tous nos intervenants en sont titulaires, demandez à le vérifier.' },
        { t: 'Un avis avant une vente', x: 'Sur photo, il nous arrive de reconnaître un insecte de jardin. Nous vous le disons et l’échange s’arrête là.' },
        { t: 'Une adresse connue', x: 'Notre base se trouve à Saint-Maurice, dans le Val-de-Marne. Nous ne prétendons pas avoir une agence dans chaque ville du 91.' },
        { t: 'Un document réutilisable', x: 'Le compte rendu sert à l’occupant, au gestionnaire et au prochain technicien. Il évite de reprendre l’enquête à zéro.' },
      ],
    },
    attente: {
      titre: 'Rendez-vous pris dans l’Essonne : comment patienter sans disperser les cafards',
      faire: [
        'Dessiner un **plan rapide** du logement, avec une croix par insecte vu.',
        'Dégager l’accès à la **cave**, au garage et au compteur d’eau.',
        'Placer les denrées ouvertes dans des **boîtes fermées**.',
        'Demander au gardien ou au syndic la **clé des gaines**.',
        'Tenir prêts les **modèles des appareils** encastrés, s’il faut les tirer.',
      ],
      eviter: [
        'Déplacer un appareil suspect **d’une maison à l’autre**.',
        'Traiter **soi-même la cave** pendant que la cuisine attend.',
        'Passer la **serpillière à l’insecticide** dans toutes les pièces.',
        'Reboucher un trou **avant que nous l’ayons vu**.',
        'Annoncer au voisin que **cela vient de chez lui**.',
      ],
      note: 'Vous préférez comprendre les causes avant de nous recevoir ? Commencez par [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions), valable aussi pour une cuisine de pavillon.',
    },
    tarifsIntro: 'Une pièce ou deux : le traitement débute à 120 € TTC. Au-delà, un même nombre de mètres carrés peut recouvrir un trois-pièces à Massy ou une maison sur sous-sol à Savigny, et le travail n’a rien de comparable. D’où un devis gratuit, fondé sur vos photos et sur la liste des endroits à inspecter.',
    garantie: {
      titre: 'Garantie d’un an sur vos cafards : elle vaut dans toutes les communes de l’Essonne',
      paras: [
        'Que votre logement soit à deux rues de la Seine ou au milieu de la Beauce, la règle est identique. Pendant douze mois, si des blattes réapparaissent dans les pièces traitées, vous nous appelez, nous revenons. Gardez l’attestation à portée de main : elle mentionne la date, l’adresse et les zones concernées, et nous permet de reprendre la recherche au bon endroit.',
        'La garantie suit le logement traité, pas les logements d’à côté. En maison, une rechute conduit à examiner ce qui est entré depuis : appareil, meuble, stock de cartons. En immeuble, nous vérifions en plus les murs partagés. Si une partie commune est en cause, le compte rendu l’indique et vous pouvez l’envoyer au syndic ou au bailleur.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, bureaux, Ehpad : organiser la lutte contre les cafards sur un ou plusieurs sites du 91',
      intro: 'L’Insee dénombre **88 hôtels et 6 586 chambres** dans l’Essonne au 1er janvier 2026. Massy en réunit 575 dans cinq établissements, Évry-Courcouronnes 489 dans quatre. Restaurants et métiers de bouche relèvent, eux, du règlement (CE) 852/2004, qui demande des procédures contre les nuisibles.',
      items: [
        { t: 'Hôteliers', x: 'Une chambre signalée se bloque et s’inspecte avec ses voisines de cloison. Nous remettons un relevé par numéro, exploitable par l’équipe d’étage et par la direction.' },
        { t: 'Restaurants, boulangeries, commerces de bouche', x: 'Le passage se cale hors du service. Plan des pièges, constats et actions rejoignent votre dossier d’hygiène, dont notre guide [plan de lutte au restaurant](/blog/restaurant-plan-lutte-nuisibles) décrit le contenu.' },
        { t: 'Bureaux et gestionnaires multi-sites', x: 'Un même modèle de relevé pour toutes vos adresses permet de les comparer. On voit alors quel bâtiment demande une action et lequel se contente d’une surveillance.' },
        { t: 'Foyers et Ehpad', x: 'Les horaires du traitement, les chambres accessibles et les précautions sont décidés avec l’encadrement. Les cuisines collectives font l’objet d’un suivi séparé.' },
      ],
    },
    prevention: {
      titre: 'Vivre sans cafards dans l’Essonne : cinq habitudes à choisir selon votre logement',
      items: [
        { t: 'En pavillon, visiter ses annexes', x: 'Une fois par saison, tirez le congélateur du garage et regardez derrière la chaudière. Trois minutes, une lampe, et l’affaire est entendue.' },
        { t: 'En immeuble, échanger avec l’étage', x: 'Un message au voisin du dessous permet parfois de repérer un foyer plus tôt. Convenez de vous prévenir dès le premier insecte, sans gêne et sans reproche.' },
        { t: 'En location meublée, contrôler entre deux baux', x: 'Le logement vide montre tout. Photographiez l’arrière des appareils et joignez les images à l’état des lieux.' },
        { t: 'En maison de vacances, penser aux siphons', x: 'Un tuyau qui sèche n’arrête plus rien. Faites couler l’eau à chaque passage et posez des grilles fines sur les évacuations de sol.' },
        { t: 'Partout, se méfier des bonnes affaires', x: 'Cafetière, four ou réfrigérateur d’occasion gardent la chaleur, et parfois leurs occupants. Une nuit d’observation dehors, sur un piège, avant l’installation.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards dans l’Essonne (91) : dites-nous où vous êtes et ce qui ne peut pas attendre',
      paras: [
        'Une **urgence** se mesure à ses conséquences : un service qui commence, un lit d’enfant contre la cuisine, un résident asthmatique, une remise de clés prévue demain. Appelez le **07 68 07 72 19** et commencez par là. Précisez ensuite la commune et l’accès, car un digicode oublié ou une cave fermée retardent plus qu’un bouchon.',
        'En attendant, éloignez la nourriture, laissez la pièce au calme et capturez un insecte sous un verre. L’**exterminateur** traite en premier la zone où des personnes dorment ou mangent, puis étend l’inspection. Dans un département aussi varié, nous n’affichons pas de délai uniforme : le créneau vous est donné au téléphone, selon le planning du moment.',
      ],
    },
    mairieNote: 'Nous n’avons pas connaissance d’un service départemental qui viendrait traiter gratuitement les cafards d’un logement privé. La demande s’adresse au **propriétaire**, au **bailleur** ou au **syndic**. Votre mairie, dans chacune des 194 communes, peut en revanche recevoir un signalement écrit sur l’hygiène d’un immeuble laissé sans entretien.',
  },
}

export default fiche
