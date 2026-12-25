// Mites dans les Hauts-de-Seine (92) : page département écrite le 25/12/2026. Fil conducteur : la taille du logement décide de l’étendue de la recherche, du studio à la grande maison.
// Faits : Insee RP 2023 (département et communes), universités et textes publics cités dans lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('92', 'Hauts-de-Seine')
const COMMUNES = { label: 'Insee, dossiers complets par commune : types de logements, nombre de pièces, statut d’occupation et hôtels des villes des Hauts-de-Seine citées ici', url: 'https://www.insee.fr/fr/statistiques/2011101' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Dans un studio de Clichy, la cuisine et la penderie peuvent partager le même mur. Dans une maison de Marnes-la-Coquette, il faut peut-être ajouter un cellier, une lingerie et des combles. Les mites sont les mêmes, la fouille change d’échelle. Repérez la taille de votre logement, puis ouvrez la page de votre ville parmi les 36 communes des Hauts-de-Seine.',
  societe: {
    titre: 'Société de désinsectisation dans les Hauts-de-Seine (92) : une recherche de mites à la mesure du logement',
    paras: [
      'Deux chiffres résument le département. **98 259** résidences principales n’y ont qu’une seule pièce, et **113 091** en ont cinq ou davantage (Insee, 2023). Le même papillon peut donc avoir éclos à deux pas de votre lit ou à l’autre bout d’une maison à étage. Avant de parler produit, notre **société de désinsectisation** vous demande combien de pièces vous occupez, où vous gardez vos provisions et où dorment vos lainages d’hiver.',
      'Ce comptage sert à poser la bonne limite. Trop étroite, la recherche laisse un paquet infesté dans un placard d’appoint. Trop large, elle vous fait vider des chambres qui n’ont rien. La **mite alimentaire** oriente vers tout ce qui contient des denrées sèches, y compris celles du chien ou du canari. La **mite des vêtements** oriente vers la laine, la soie, la fourrure, le feutre, le cuir et la plume. Ces deux itinéraires ne se croisent presque pas.',
      'Nos techniciens titulaires du **Certibiocide** partent de Saint-Maurice, dans le [Val-de-Marne](/mites/val-de-marne), et interviennent dans les 36 communes, tous les jours de la semaine. Si l’insecte qui vous préoccupe n’est ni l’une ni l’autre de ces mites, la page [nuisibles dans les Hauts-de-Seine](/zones/hauts-de-seine) rassemble nos autres services. Pour les mites, la suite se lit par surface : huit secteurs, de la pièce unique à la maison, puis un sud qui réunit toutes les tailles.',
    ],
  },
  chiffres: [
    { valeur: '98 259', texte: 'résidences principales d’une seule pièce dans les Hauts-de-Seine, soit 13,0 % : provisions et vêtements y vivent sous le même plafond.', source: INSEE },
    { valeur: '113 091', texte: 'logements de cinq pièces ou plus, soit 15,0 % : la surface à inspecter peut alors s’étendre sur plusieurs niveaux.', source: INSEE },
    { valeur: '97,9 % et 41,4 %', texte: 'd’appartements : la première part est celle de Levallois-Perret, la seconde celle de Marnes-la-Coquette. Ces taux mesurent des logements, pas des mites.', source: COMMUNES },
    { valeur: '4 jours, 2 semaines', texte: 'au congélateur : la première durée vaut pour un petit sac de graines à −18 °C (université du Kentucky), la seconde, au minimum, pour un lainage.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites dans les Hauts-de-Seine : huit secteurs, de la pièce unique à la maison entière',
    intro: 'Nous avons rassemblé les villes voisines dont les logements posent une question comparable. Les pourcentages viennent de l’Insee et décrivent l’habitat, jamais la présence d’insectes. Choisissez le secteur qui vous ressemble, puis suivez le lien de votre commune pour le détail des quartiers.',
    zones: [
      {
        nom: 'Clichy, Levallois-Perret, Neuilly-sur-Seine : tout sous la main',
        texte: 'La pièce unique y pèse lourd : **19,0 %** des logements à [Clichy](/mites/clichy), la plus forte part du département, 17,0 % à [Neuilly-sur-Seine](/mites/neuilly-sur-seine), 15,8 % à [Levallois-Perret](/mites/levallois-perret). La fouille y est courte, mais elle ne pardonne aucun oubli. Un sachet d’amandes sur l’étagère du bureau, un plaid de laine au bout du lit, un sac de voyage sous le sommier : tout se regarde en une seule visite. L’autre difficulté est de savoir où poser ce que l’on sort. Avant d’ouvrir le premier placard, préparez des sacs que l’on peut nouer.',
        photo: photoVille('neuilly-sur-seine', 'boulevard-bineau.jpg', 'Immeubles et arbres du boulevard Bineau à Neuilly-sur-Seine', 'Le **boulevard Bineau**, à Neuilly-sur-Seine : derrière une même façade, la recherche peut concerner une pièce ou un grand appartement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Bineau_-_Neuilly-sur-Seine_(FR92)_-_2023-04-05_-_1.jpg'),
      },
      {
        nom: 'Courbevoie, Puteaux, Nanterre, Suresnes : le logement, le bureau et l’hôtel',
        texte: 'Autour de La Défense, une même personne peut avoir deux garde-manger : celui de sa cuisine et le tiroir de son poste de travail. Les hôtels ajoutent une troisième adresse : 13 établissements et 2 465 chambres à [Courbevoie](/mites/courbevoie), 13 et 1 436 à [Nanterre](/mites/nanterre), 12 et 1 160 à [Puteaux](/mites/puteaux), 7 et 573 à [Suresnes](/mites/suresnes) (Insee, 2026). Si des papillons volent chez vous alors que vos réserves sont saines, pensez au sac qui fait l’aller-retour. Côté employeur, la visite commence par la salle de pause, puis par les moquettes et les tissus.',
        photo: photoVille('puteaux', 'cours-michelet-la-defense.jpg', 'Le cours Michelet bordé de grands immeubles, sur la partie putéolienne de La Défense', 'Le **cours Michelet**, à Puteaux : un paquet de fruits secs peut attendre dans un tiroir de bureau autant que dans une cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cours_Michelet_-_Puteaux_(FR92)_-_2023-09-16_-_1.jpg'),
      },
      {
        nom: 'Asnières-sur-Seine, Gennevilliers, Villeneuve-la-Garenne : l’appartement et sa cave',
        texte: 'L’immeuble domine dans les trois villes, avec des tailles très inégales. À [Villeneuve-la-Garenne](/mites/villeneuve-la-garenne), les studios ne forment que 5,7 % du parc et seuls 4,6 % des ménages sont arrivés depuis moins de deux ans. À [Asnières-sur-Seine](/mites/asnieres-sur-seine), ces parts montent à 14,2 % et 14,0 %. [Gennevilliers](/mites/gennevilliers) se situe entre les deux pour la taille, avec 12,9 % de studios. Quand un logement dispose d’une cave, elle compte comme une pièce de plus : c’est là qu’un vieux tapis peut nourrir des larves à l’insu de tous. Signalez-la dès l’appel, avec son accès.',
        photo: photoVille('villeneuve-la-garenne', 'caravelle.jpg', 'Barres d’immeubles blanches et pelouse au cœur du quartier de La Caravelle, à Villeneuve-la-Garenne', 'La **Caravelle**, à Villeneuve-la-Garenne : quand il y a une cave, elle entre dans la visite au même titre que la chambre.', 'Mike Clarens', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Quartier_de_La_Caravelle_-_Villeneuve-La-Garenne.jpg'),
      },
      {
        nom: 'Colombes, Bois-Colombes, La Garenne-Colombes : le nom se ressemble, la visite diffère',
        texte: 'Trois communes qui se partagent un nom, trois dosages. [Colombes](/mites/colombes) compte **22,7 %** de maisons, [Bois-Colombes](/mites/bois-colombes) 17,4 %, [La Garenne-Colombes](/mites/la-garenne-colombes) 9,4 %. Dites-nous donc d’emblée si vous avez un jardin, un garage ou des combles. Dans un appartement, la mite alimentaire se cherche dans la cuisine et sur le trajet du plafond. Dans une maison, nous ajoutons la réserve de graines pour les mésanges, la gamelle du chat et l’avant-toit, où un nid vide peut nourrir la mite des vêtements.',
        photo: photoVille('bois-colombes', 'allee-des-passiflores.jpg', 'Allée pavée entre des massifs d’arbustes paillés et des résidences récentes à balcons, allée des Passiflores à Bois-Colombes', 'L’**allée des Passiflores**, à Bois-Colombes : en résidence récente, la recherche porte d’abord sur les denrées et les textiles apportés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Passiflores_-_Bois-Colombes_(FR92)_-_2024-04-01_-_3.jpg'),
      },
      {
        nom: 'Boulogne-Billancourt, Issy, Vanves, Malakoff, Montrouge : la bordure de Paris, des pièces comptées',
        texte: 'Plus de neuf logements sur dix sont des appartements à [Boulogne-Billancourt](/mites/boulogne-billancourt) (96,6 %), [Montrouge](/mites/montrouge) (96,3 %), [Issy-les-Moulineaux](/mites/issy-les-moulineaux) (93,2 %) et [Vanves](/mites/vanves) (92,4 %) ; [Malakoff](/mites/malakoff) garde 13,9 % de maisons. Faute de place, une armoire peut accueillir à la fois des couvertures et un surplus d’épicerie. Dans ce cas, les deux mites sont possibles derrière la même porte. Nous séparons alors denrées et textiles avant d’examiner quoi que ce soit, sinon les indices se mélangent et l’on traite pour la mauvaise espèce.',
        photo: photoVille('malakoff', 'avenue-pierre-larousse.jpg', 'L’avenue Pierre-Larousse à Malakoff, avec ses commerces et ses immeubles', 'L’**avenue Pierre-Larousse**, à Malakoff : logements et boutiques se côtoient, chacun avec ses réserves à vérifier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Pierre_Larousse_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Saint-Cloud, Sèvres, Meudon, Chaville, Ville-d’Avray : le coteau et ses niveaux',
        texte: 'La part des maisons va de 12,4 % à [Saint-Cloud](/mites/saint-cloud) jusqu’à 21,1 % à [Chaville](/mites/chaville), en passant par [Meudon](/mites/meudon) (13,2 %), [Ville-d’Avray](/mites/ville-d-avray) (14,1 %) et [Sèvres](/mites/sevres) (18,5 %). Un logement à plusieurs niveaux se fouille par étage, sans tout ouvrir en même temps. Nous partons de la pièce où l’insecte a été vu, puis nous passons à celle du dessus et à celle du dessous. Un tapis d’escalier, une malle sur un palier ou une pièce sous le toit méritent un regard, même s’ils semblent loin de la penderie.',
        photo: photoVille('saint-cloud', 'belvedere-maison-bourgeoise.jpg', 'Une tour belvédère au toit d’ardoise retroussé et frise rouge sur une maison de Saint-Cloud, au-dessus d’arbres sans feuilles', 'Un **belvédère de Saint-Cloud** : plus une maison monte, plus il y a de recoins à éclairer sous la toiture.', 'Jfda', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Belv%C3%A9d%C3%A8re_sur_une_maison_bourgeoise.jpg'),
      },
      {
        nom: 'Rueil-Malmaison, Garches, Vaucresson, Marnes-la-Coquette : la maison et ses annexes',
        texte: 'À l’ouest, la maison prend de la place : 20,8 % des logements à [Rueil-Malmaison](/mites/rueil-malmaison), 22,5 % à [Garches](/mites/garches), 30,5 % à [Vaucresson](/mites/vaucresson) et **57,6 %** à [Marnes-la-Coquette](/mites/marnes-la-coquette), seule commune du département où elle devance l’appartement. L’atout, c’est de pouvoir isoler une pièce sans gêner personne. L’inconvénient, c’est la distance : un sac de croquettes au garage et un papillon dans la salle à manger ne sont pas rapprochés tout de suite. Tracez un croquis de la maison et cochez chaque endroit où l’on garde de la nourriture ou de la laine.',
        photo: photoVille('rueil-malmaison', 'boulevard-leon-louesse.jpg', 'Le boulevard Léon-Louesse bordé de pavillons et d’arbres à Rueil-Malmaison', 'Le **boulevard Léon-Louesse**, à Rueil-Malmaison : dans un pavillon, le garage et la remise font partie de la recherche.', 'Bretwa', 'CC0', 'https://commons.wikimedia.org/wiki/File:L%C3%A9on_Louesse_Boulevard_in_Rueil-Malmaison_-_2025-12-31.jpg'),
      },
      {
        nom: 'D’Antony à Bagneux : le sud, où l’on trouve toutes les tailles',
        texte: 'Neuf villes, et presque tous les cas. [Antony](/mites/antony) réunit 29,2 % de maisons, [Clamart](/mites/clamart) 25,5 %, [Sceaux](/mites/sceaux) 20,2 %, [Bourg-la-Reine](/mites/bourg-la-reine) 18,6 %. À l’inverse, l’appartement forme l’essentiel du parc à [Bagneux](/mites/bagneux) (89,8 %), [Châtenay-Malabry](/mites/chatenay-malabry) (89,3 %) et [Le Plessis-Robinson](/mites/le-plessis-robinson) (89,1 %). [Fontenay-aux-Roses](/mites/fontenay-aux-roses) monte à 15,7 % de studios et [Châtillon](/mites/chatillon) à 13,9 %. Ici, l’adresse ne suffit pas à prévoir la visite. Annoncez le nombre de pièces, la présence d’une cave et d’un extérieur : ces trois précisions remplacent un long échange.',
        photo: photoVille('antony', 'castors-maison-mitoyenne.jpg', 'Maison mitoyenne de la cité des Castors à Antony', 'Une **maison mitoyenne des Castors**, à Antony : petite surface au sol, mais plusieurs endroits où ranger la laine et les réserves.', 'Arn', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_mitoyenne_de_Castors.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites dans le 92 : quatre images pour savoir quelles pièces ouvrir',
    intro: 'Reconnaître l’espèce raccourcit la fouille et oriente le traitement : l’une vous envoie vers les denrées, l’autre vers les fibres animales. Comparez votre insecte à ces photos avant de vider quoi que ce soit.',
    items: [
      {
        nom: 'Deux couleurs sur l’aile : direction les denrées',
        texte: 'La **pyrale des fruits secs**, notre mite de cuisine, porte des ailes en deux tons, gris pâle près du corps puis cuivre. Une femelle pond entre 100 et 300 œufs. Dans un studio, elle peut se poser au-dessus du lit sans être une mite des vêtements : dans une pièce unique, le lieu de la rencontre trompe et la couleur départage. Vérifiez ensuite riz, noix, cacao, épices et aliments des animaux.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : quand cuisine et chambre ne font qu’un, regardez l’aile plutôt que l’endroit.' },
      },
      {
        nom: 'Un papillon mort loin de la cuisine : un indice de trajet',
        texte: 'On peut le ramasser au pied d’une lampe, dans un couloir ou sur un rebord de fenêtre. Il ne désigne pas la source, il dit seulement qu’elle existe, ou qu’elle a existé. La chenille, elle, est plus bavarde : blanc sale à rosée, longue de 12 à 14 mm, elle abandonne l’aliment une fois repue et monte tisser son cocon dans l’angle du mur et du plafond. Photographiez l’endroit exact, puis redescendez du regard.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans une grande maison, notez la pièce et l’étage où vous l’avez trouvée.' },
      },
      {
        nom: 'Un reflet doré qui file dans le noir : direction la laine',
        texte: 'La **mite des vêtements** mesure 7 à 10 mm. Elle évite la clarté, ne se nourrit pas à l’âge adulte et laisse à ses larves le soin de manger. Chaque ponte compte 40 à 50 œufs. Dans un logement de cinq pièces, le dressing principal n’est pas forcément le bon : la chambre où l’on n’ouvre plus les volets, la housse d’un manteau de cérémonie ou le bord d’un tapis passent avant.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : sa couleur unie et sa fuite devant la lampe mènent vers les lainages au repos.' },
      },
      {
        nom: 'Une fibre rasée : direction la pièce où l’on passe le moins',
        texte: 'Trou net, surface pelée, grains de la teinte du tissu, petits tubes ou plaques de soie : ces marques signent la larve, un ver crème qui peut atteindre environ 1,3 cm. Cols, revers et coutures sont à regarder d’abord. Une larve velue, des mues et aucune soie désignent plutôt l’anthrène, présenté dans notre article [origine et traitement des anthrènes](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites sur la laine** : ils situent le repas des larves, donc la première pièce à examiner.' },
      },
    ],
  },
  local: {
    titre: 'Ce que la taille du logement change face aux mites, du 92 des studios au 92 des jardins',
    paras: [
      '**Une à deux pièces.** Plus d’une résidence principale sur trois est dans ce cas (36,8 %). L’avantage est évident : le foyer n’est jamais loin. La contrainte l’est aussi, car on dort, on cuisine et l’on range au même endroit. La mite alimentaire a besoin d’environ 20 °C pour donner des papillons ; un petit logement chauffé peut donc en voir voler en plein hiver. Il faut trier sans étaler, et sortir les déchets aussitôt.',
      '**Trois ou quatre pièces.** C’est la taille la plus répandue dans le département : 48,2 % des résidences principales. L’enquête s’y divise nettement entre la cuisine et les chambres. L’oubli peut se trouver entre les deux, dans le placard de l’entrée, si s’y côtoient bottes, bonnets de laine, sacs de sport et réserve de farine achetée en promotion. Avant d’ouvrir les armoires des enfants, regardez ce meuble dont personne ne s’occupe.',
      '**Cinq pièces ou plus.** La maison ou le grand appartement laisse aux larves du calme et du temps. Une mite des vêtements boucle son développement en un mois ou en deux ans, selon les conditions : dans une chambre inutilisée, une infestation peut vieillir sans témoin. Un vêtement porté régulièrement est rarement attaqué, une couverture d’appoint l’est davantage. Nous dressons avec vous la liste des pièces fermées, et nous commençons par elles.',
      '**Et ce qui n’est pas une pièce.** Cave, loggia, garage, cabane, coffre de rangement sur le palier : on ne les cite pas quand on annonce le nombre de pièces, et tous peuvent abriter la source. Des graines pour oiseaux dans l’un, un vieux tapis dans l’autre, et la fouille du logement ne donne rien. Quand les papillons persistent malgré des placards sains, c’est vers ces mètres carrés sans nom que nous allons.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites dans les Hauts-de-Seine (92) : un passage calibré en quatre temps',
    etapes: [
      { t: 'Mesurer avant de venir', x: 'Au **07 68 07 72 19** ou sur WhatsApp, vous donnez la ville, le nombre de pièces, les annexes et une photo de l’insecte ou du trou. Une cuisine ou une penderie se traite **dès 120 € TTC**. Pour l’ensemble d’un logement, nous préparons un devis gratuit ([comprendre nos tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Délimiter la zone', x: 'Le technicien vérifie la pièce signalée, puis ses voisines immédiates. Il ouvre les contenants, éclaire les fixations d’étagère, retourne le bord des tapis et suit la jonction du mur et du plafond. Une pièce saine est écartée : inutile d’y déplacer vos affaires.' },
      { t: 'Vider, aspirer, traiter', x: 'Les denrées atteintes sont ensachées et les lainages mis à part. L’aspiration retire larves et cocons, la vapeur sèche passe sur les surfaces qui la tolèrent, un insecticide professionnel est posé dans les fentes si l’état des lieux le demande. Aliments, habits et couchages restent à l’écart du produit.' },
      { t: 'Contrôler toute la surface', x: 'Des pièges à phéromones sont placés là où un retour est plausible, et pas seulement là où l’insecte a été vu. Ils retiennent des mâles et servent donc de témoins. Vous gardez une attestation, des conseils de rangement et une **garantie d’un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites dans les Hauts-de-Seine (92) : cinq logements imaginés, cinq fouilles',
    cas: [
      { t: 'Vingt mètres carrés, une seule porte de placard', x: 'Imaginons un studio où les pâtes voisinent avec les pulls. Des papillons tournent le soir et l’occupant soupçonne sa garde-robe. L’aile bicolore dit le contraire : la source est un sachet de noix ouvert. Le traitement se limite au placard, à ses fixations et au plafond. Les pulls sont contrôlés, puis remis à leur place dans une housse.' },
      { t: 'Un trois-pièces, un placard d’entrée surchargé', x: 'Situation type : un bonnet troué, puis une écharpe. Les deux chambres n’ont rien. L’inspection s’arrête sur le meuble de l’entrée, où un chapeau de feutre attend depuis plusieurs hivers. Le chapeau part au froid, le meuble est vidé, aspiré et traité dans ses rainures. La famille n’a pas eu à démonter ses armoires.' },
      { t: 'Une maison à trois niveaux, un papillon au premier', x: 'Le propriétaire a trié la cuisine du rez-de-chaussée sans succès. Dans ce cas de figure, la question utile porte sur les autres réserves : biscuits dans la salle de jeux, graines dans la buanderie, épis décoratifs sur une cheminée. Le devis couvre les pièces réellement concernées, pas chaque mètre carré de la maison.' },
      { t: 'Un open space et son coin café', x: 'Imaginons un plateau de bureaux dont les tiroirs gardent thé, chocolat et céréales. Un responsable demande un traitement partout. Nous proposons d’abord un tri annoncé à toute l’équipe, une visite de la cuisine partagée, puis un travail dans les fentes en dehors des heures de présence. Des pièges de surveillance complètent l’ensemble.' },
      { t: 'Une chambre d’hôtel sur cinquante', x: 'Un client signale un petit papillon doré près des rideaux. Il serait hasardeux de fermer un étage sur ce seul message. Dans ce scénario, on inspecte la chambre, la moquette sous les meubles, la réserve de couvertures, puis les chambres contiguës. La vapeur sèche convient aux tissus qui la supportent, et la remise en vente suit les consignes du technicien.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location ou en copropriété dans le 92 : la facture suit l’origine, pas la surface',
    paras: [
      'Dans les Hauts-de-Seine, **54,4 %** des ménages sont locataires et 43,0 % propriétaires (Insee, 2023). Les écarts sont nets : 75,5 % de locataires à Bagneux, 26,8 % à Vaucresson. Quand les mites arrivent avec un achat ou se développent dans vos lainages, la dépense revient en principe à celui qui occupe les lieux. Le nombre de pièces modifie le devis, il ne modifie pas ce raisonnement.',
      'La date d’apparition peut le modifier. Un bailleur doit remettre un logement exempt d’infestation par des espèces nuisibles et parasites, d’après l’article 6 de la **loi du 6 juillet 1989**, et la définition du logement décent va dans le même sens (service-public.fr). Des cocons présents à l’état des lieux d’entrée doivent donc être signalés par écrit, images à l’appui, avant d’avoir rempli le moindre placard.',
      'Pour un local partagé, des combles communs ou une cage d’escalier, l’interlocuteur est le syndic ou le gestionnaire. La désinsectisation des parties communes fait partie des dépenses qu’un bailleur peut répercuter sur ses locataires. Nous remettons une attestation qui indique l’insecte identifié et les endroits traités, sans trancher à votre place. Notre guide [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) développe ces situations.',
    ],
  },
  faq: [
    { q: 'Intervenez-vous contre les mites dans les 36 communes des Hauts-de-Seine ?', a: 'Oui, de Villeneuve-la-Garenne au nord jusqu’à Antony au sud, et de Montrouge à Vaucresson. Chaque commune a sa page, accessible depuis les huit secteurs présentés plus haut. Le mode d’emploi reste identique : une photo, le nombre de pièces, puis un devis gratuit.' },
    { q: 'Le prix est-il le même à Neuilly-sur-Seine, à Colombes et à Bagneux ?', a: 'Oui, la commune ne modifie pas le point de départ : 120 € TTC pour une pièce, cuisine ou penderie. Ce qui fait varier le prix du traitement, c’est l’étendue de l’infestation et le nombre de pièces à traiter. Un horaire en soirée ou un dimanche n’entraîne aucune majoration.' },
    { q: 'Dans un studio, faut-il traiter la cuisine et la penderie en même temps ?', a: 'Seulement si les deux espèces sont là, ce qui reste à démontrer. Dans une pièce unique, le papillon de cuisine peut se poser sur un manteau par simple voisinage. L’identification évite de payer pour un problème que vous n’avez pas. Si le doute demeure, nous examinons les deux rangements avant tout traitement.' },
    { q: 'Ma maison compte plusieurs niveaux : devez-vous les traiter tous ?', a: 'Non, pas par principe. Le traitement suit le contrôle, mené dans un ordre logique : le signe le plus net d’abord. Un grenier vide de textiles et de denrées ne reçoit aucun produit. En revanche, un nid d’oiseau abandonné sous la toiture ou une malle de lainages peut justifier de monter, même si les trous ont été vus au rez-de-chaussée.' },
    { q: 'Je gère des logements dans plusieurs villes du 92 : puis-je regrouper ma demande de traitement ?', a: 'Oui, dans un seul message. Envoyez une liste simple : adresse, nombre de pièces, insecte observé, contact sur place. Nous établissons un devis par logement ou pour l’ensemble, selon votre organisation. Chaque intervention donne lieu à sa propre attestation, ce qui facilite le classement et les échanges avec les occupants.' },
    { q: 'Les mites sont-elles plus présentes à La Défense que dans les villes pavillonnaires ?', a: 'Aucune donnée citée ici ne permet de le dire. L’Insee recense des logements et des hôtels, pas des insectes. Ce qui change, c’est la fouille : tiroirs de bureau et cuisines partagées d’un côté, garage et combles de l’autre. Un paquet infesté pose problème dans les deux décors.' },
    { q: 'Pourquoi ai-je des mites alors que mon appartement est neuf ?', a: 'Parce que l’âge des murs compte moins que ce que l’on y apporte. Une denrée contaminée avant l’achat, un tapis de famille ou une couverture ressortie d’un carton peut suffire. Dans les Hauts-de-Seine, 11,8 % des résidences principales construites avant 2021 datent de 2006 à 2020 : elles contiennent, elles aussi, des placards et des lainages.' },
    { q: 'Que faire des affaires sorties quand le logement est tout petit ?', a: 'Triez par petites séries. Une étagère, un sac, puis la suivante. Les paquets condamnés descendent immédiatement à la poubelle extérieure ; les textiles douteux attendent dans une housse close. Évitez de tout poser sur le lit : vous déplaceriez des larves vers un endroit qu’il ne faut pas pulvériser.' },
    { q: 'Un box ou un garde-meuble peut-il être à l’origine des trous dans mes pulls ?', a: 'Oui, si l’on y a laissé un tapis, une couverture ou des vêtements de laine sales, puis rapporté ces objets à la maison. Contrôlez-les avant de les ranger : coutures, revers, dessous du tapis. Un textile suspect se place en sac étanche pendant que vous nous envoyez une image.' },
    { q: 'Comment vérifier un grand dressing sans y passer la journée ?', a: 'Commencez par ce qui ne sort jamais. La laine que l’on porte chaque semaine est rarement touchée, alors que le manteau de réserve et l’étole de cérémonie offrent du calme aux larves. Prenez une lampe, regardez les cols et le fond du meuble. Trois pièces abîmées au même endroit indiquent où concentrer la recherche.' },
    { q: 'Les larves aperçues au plafond viennent-elles de l’étage au-dessus ?', a: 'Pas nécessairement. La larve de mite alimentaire grimpe d’elle-même quand elle a fini de manger, afin de tisser son cocon en hauteur. Cherchez donc d’abord dans votre propre cuisine. Si toutes vos denrées sont saines, interrogez les logements voisins et avertissez le gestionnaire de l’immeuble.' },
    { q: 'Faut-il se débarrasser de toutes ses provisions ?', a: 'Non. Jetez les paquets où l’on voit des fils, des larves ou des grumeaux collés, puis examinez leurs voisins immédiats. Farines, semoules, légumineuses, chocolat, thé et croquettes méritent une ouverture sous une bonne lumière. Ce qui est intact se transvase dans un récipient à joint, clairement daté.' },
    { q: 'Peut-on sauver un petit sac de graines ou un pull avec le congélateur ?', a: 'Oui, à condition de respecter deux durées différentes. Pour un petit sac de graines, l’université du Kentucky indique quatre jours à −18 °C. Pour un textile, English Heritage recommande au moins deux semaines, dans un emballage étanche, à une température comprise entre −18 et −20 °C. Le meuble d’où ils viennent a besoin de son propre traitement.' },
    { q: 'Une mite des vêtements abîme-t-elle les canapés et les tapis ?', a: 'Elle le peut lorsqu’ils contiennent de la laine, de la plume, du feutre ou du cuir. Les bords et l’envers des tapis sont à inspecter en premier, surtout sous un meuble lourd. Selon la matière, le technicien choisit l’aspiration, la vapeur sèche ou le froid.' },
    { q: 'Les pièges à phéromones vendus partout permettent-ils de s’en débarrasser ?', a: 'Non, ils n’attrapent que des mâles. Les femelles et les larves continuent leur cycle. Dans un appartement comme dans une villa, nous nous en servons pour lire l’évolution après l’intervention, pièce par pièce. Leur intérêt est de signaler, le traitement du foyer reste indispensable.' },
    { q: 'Mes boules antimites anciennes sont-elles encore utilisables ?', a: 'Mieux vaut ne pas les employer. Le paradichlorobenzène, présent dans d’anciens produits, n’est plus admis comme biocide dans l’Union européenne depuis 2008. Quant au cèdre, l’université du Kentucky le juge rarement efficace. Gardez ces objets hors des placards et parlez-en au technicien.' },
    { q: 'Les mites sont-elles dangereuses pour un enfant ou un animal ?', a: 'Aucune des deux espèces ne pique et on ne leur connaît pas de maladie transmise. Des réactions allergiques restent possibles avec la mite des vêtements. Un aliment souillé se jette, même s’il semble récupérable. Pour un symptôme, voyez un médecin ; pour votre animal, un vétérinaire.' },
    { q: 'Pouvez-vous intervenir discrètement dans une résidence ou un immeuble de bureaux ?', a: 'Oui, demandez un véhicule banalisé au moment de la prise de rendez-vous. Indiquez aussi les règles d’accès : badge, accueil, parking, ascenseur de service. Si une partie commune est touchée, il faudra cependant prévenir le syndic ou la personne chargée du bâtiment.' },
    { q: 'Quelle garantie avez-vous après un traitement contre les mites ?', a: 'Une garantie d’un an. Si l’activité reprend, contactez-nous et nous revenons chercher ce qui l’explique, avec un nouveau traitement si besoin. Gardez l’attestation à portée de main : elle rappelle la date et les pièces concernées, ce qui fait gagner du temps à chacun.' },
    { q: 'Et si j’habite juste de l’autre côté de la limite du département ?', a: 'Nous intervenons dans toute l’Île-de-France. Les pages [mites à Paris](/mites/paris), [mites en Seine-Saint-Denis](/mites/seine-saint-denis), [mites dans les Yvelines](/mites/yvelines), [mites dans le Val-d’Oise](/mites/val-d-oise) et [mites en Essonne](/mites/essonne) prennent le relais. Pour un logement et un bureau situés dans deux départements, donnez les deux adresses dès le départ.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites dans les Hauts-de-Seine (92) : sept mesures à prendre',
      points: [
        '**Comptez les pièces**, puis ajoutez cave, garage, combles et placard du palier.',
        '**Nommez l’espèce** : aile bicolore pour les denrées, reflet doré pour la laine.',
        '**Partez du signe le plus net**, puis élargissez à la pièce d’à côté.',
        '**Cherchez les larves**, car le papillon adulte ne ronge ni farine ni pull.',
        '**Prévoyez le budget** : dès 120 € TTC pour une pièce, devis gratuit au-delà.',
        '**Protégez l’essentiel** : aucun produit sur la nourriture, les habits ou la literie.',
        '**Gardez un témoin** : pièges de surveillance et garantie d’un an.',
      ],
    },
    barometre: 'Un département de studios et de villas donne envie de classer les villes de la plus exposée à la mieux protégée. Les données publiques ne le permettent pas : elles comptent des pièces, des ménages et des chambres d’hôtel. Servez-vous-en pour préparer la fouille, et de nos articles sur [les mites de la cuisine](/blog/mites-alimentaires-cuisine) ou [les mites de la penderie](/blog/mites-vetements-origine-traitement-prevention) pour comprendre l’insecte.',
    interventionNote: 'Notre méthode générale, sans distinction de département, est décrite sur la page [traitement anti-mites](/services/mites). Et si vous hésitez encore entre plusieurs petites bêtes, l’outil [reconnaître un nuisible en photo](/identifier-nuisible) vous évitera de fouiller au mauvais endroit.',
    methodes: {
      titre: 'Cinq moyens d’élimination des mites, du placard de studio au grenier de villa',
      intro: 'La bonne méthode dépend de la matière et de l’accès. La surface, elle, décide du temps à y consacrer et de l’ordre des pièces.',
      items: [
        { t: 'L’inspection à la lampe', x: 'Une lumière rasante révèle les fils de soie, les grains suspects et les cocons collés sous une tablette. C’est l’étape que l’on abrège quand le logement est grand, alors qu’elle permet d’en écarter une bonne partie.' },
        { t: 'L’embout fin de l’aspirateur', x: 'Trous de taquets, charnières, joints de plinthe, lisière de moquette : il extrait ce que l’éponge pousse plus loin. Le contenu quitte ensuite le bâtiment dans un sac noué, sans séjourner sous l’évier.' },
        { t: 'La vapeur sèche', x: 'Elle traite sans insecticide les supports capables de recevoir de la chaleur. Dans une petite pièce, elle permet d’avancer meuble par meuble. Sur un tissu ancien ou une colle fragile, le technicien vérifie d’abord la matière.' },
        { t: 'Le froid pour les textiles', x: 'Laine fine, plume, soie ou feutre peuvent y passer, en sac hermétique et pour deux semaines au minimum. Quand le volume dépasse un congélateur de cuisine, demandez conseil avant de commencer un roulement.' },
        { t: 'L’insecticide de précision', x: 'Un professionnel certifié le réserve aux fissures, aux rainures et au pied des murs. Il ne remplace ni le tri ni le lavage. Une villa entière n’a pas à en recevoir parce qu’une chambre est touchée.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation pour le 92 : ce que vous gagnez à bien délimiter',
      items: [
        { t: 'Une zone, pas un logement', x: 'Le traitement porte sur les pièces concernées. Celles qui sont saines restent rangées, fermées et utilisables.' },
        { t: 'Un devis lisible', x: 'Pièces, méthode, montant : vous savez ce qui est prévu avant de donner votre accord, et le document est gratuit.' },
        { t: 'Un choix de techniques', x: 'Aspiration, vapeur sèche, froid, application dans les fentes : le technicien peut en combiner plusieurs dans un même traitement.' },
        { t: 'Des horaires larges', x: 'Soirs, samedis et dimanches au même tarif, utile quand on travaille à La Défense et que l’on dort à Chaville.' },
        { t: 'Un écrit pour les tiers', x: 'Bailleur, syndic, contrôle d’hygiène : l’attestation décrit ce qui a été trouvé et ce qui a été fait.' },
        { t: 'Un an de recul', x: 'La garantie couvre les changements de saison, les retours de vacances et la prochaine sortie des pulls.' },
      ],
    },
    attente: {
      titre: 'Avant le passage du technicien dans les Hauts-de-Seine : préparer sans tout retourner',
      faire: [
        'Dessiner **un plan rapide** du logement et y marquer chaque observation.',
        'Réunir **tous les aliments secs** au même endroit, y compris ceux du bureau et du sac de sport.',
        'Mettre **un lainage troué** sous housse, avec un mot indiquant d’où il vient.',
        'Prévoir **l’accès** à la cave, au garage ou aux combles, clés comprises.',
        'Laisser **un cocon ou une larve en place**, le temps d’en prendre une image nette.',
      ],
      eviter: [
        'Vider **toutes les pièces** dans le salon et perdre l’origine des objets.',
        'Traiter **la chambre** alors que l’insecte vient du riz.',
        'Porter **un sac suspect** chez un proche pour gagner de la place.',
        'Remplir **de nouveaux bocaux** avec un aliment non examiné.',
        'Asperger **un matelas ou une armoire pleine** avec un aérosol.',
      ],
      note: 'Pour départager les deux espèces en quelques instants, notre article [mite de cuisine ou mite de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les compare point par point. Vous saurez quelle moitié du logement laisser tranquille.',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites dans les Hauts-de-Seine se calcule à la pièce avant de se calculer au logement : 120 € TTC au départ pour une cuisine ou une penderie. Dès que plusieurs pièces, une maison ou un établissement sont concernés, le devis gratuit fixe l’étendue du travail et le montant.',
    garantie: {
      titre: 'Un an de garantie, du 15 m² au jardin : comment suivre la suite',
      paras: [
        'Le traitement terminé, gardez votre plan. Une croix par papillon aperçu, avec le jour et la pièce, montre en un coup d’œil si l’activité s’éteint ou se déplace. Quelques adultes peuvent encore sortir de cocons anciens. Une larve au milieu d’une réserve saine raconte autre chose, et mérite un appel.',
        'Notre **garantie dure un an**. Vous nous joignez, nous regardons vos notes et vos photos, puis nous revenons si besoin pour reprendre la recherche là où elle s’est arrêtée. Le logement a changé entre-temps, un tapis est arrivé, une chambre a été vidée ? Dites-le simplement, ce sont des pistes à suivre.',
      ],
    },
    pros: {
      titre: 'Entreprises, hôtels et gestionnaires du 92 : traiter les mites sans immobiliser tout un site',
      intro: 'Plus la surface est grande, plus la délimitation compte. Les solutions proposées aux [professionnels](/professionnels) sont chiffrées sur devis, avec des passages possibles tôt, tard ou le week-end.',
      items: [
        { t: 'Hôtels et résidences', x: 'Le département réunit 192 hôtels et 17 532 chambres au 1er janvier 2026 (Insee). On isole la chambre signalée, on contrôle les voisines et la lingerie, puis on suit l’évolution avec des pièges numérotés.' },
        { t: 'Bureaux et espaces partagés', x: 'Tiroirs, distributeurs, cuisines d’étage, moquettes : chaque zone a son responsable. Désignez une personne pour l’accès et prévenez les équipes du tri, faute de quoi un seul paquet oublié relance l’affaire.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Le règlement (CE) n° 852/2004 encadre l’hygiène des denrées. Nous inspectons étagères, dessous de palettes et recoins de la réserve, et nous traitons les fentes sans jamais appliquer de produit sur la marchandise.' },
        { t: 'Bailleurs et syndics multisites', x: 'Un même gestionnaire peut suivre des adresses à Nanterre, Clamart et Antony. Une liste par bâtiment, avec les étages signalés, aide à distinguer un problème isolé d’une source commune.' },
      ],
    },
    prevention: {
      titre: 'Garder les mites dehors dans le 92 : cinq réflexes selon la place dont vous disposez',
      items: [
        { t: 'En studio, une seule réserve', x: 'Regroupez les aliments secs dans quelques récipients à joint, au lieu d’en semer dans trois meubles. Moins d’endroits à surveiller, moins d’oublis.' },
        { t: 'Dans un appartement familial, un tri par saison', x: 'Au moment de sortir ou de ranger les pulls, lavez-les et regardez les coutures. Profitez-en pour vider le placard de l’entrée.' },
        { t: 'Dans une grande maison, un tour des pièces calmes', x: 'Ouvrez les armoires de la chambre d’amis, contrôlez les couvertures, passez l’aspirateur sur l’envers des tapis. Une pièce visitée n’est plus une cachette tranquille.' },
        { t: 'À la cave ou au garage, rien en vrac', x: 'Graines et croquettes vont dans un bidon qui ferme bien. Un tapis de laine se nettoie avant d’être emballé, et se contrôle avant de remonter.' },
        { t: 'Au retour des courses, un coup d’œil', x: 'Un fil dans un paquet de farine ou un grumeau suspect se remarque avant le rangement. Rapporter l’article coûte moins de peine qu’une cuisine à reprendre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites dans les Hauts-de-Seine (92) : dites la surface, nous fixons la priorité',
      paras: [
        'Des larves dans le lait en poudre d’un nourrisson, un manteau de fourrure attaqué, une réserve de restaurant touchée avant un service : voilà ce que nous appelons une **urgence**. Fermez la pièce ou le meuble, isolez ce qui peut l’être et n’ajoutez aucun aérosol. Vous éviterez ainsi d’agrandir la zone à reprendre.',
        'Puis composez le **07 68 07 72 19**, n’importe quel jour, ou écrivez sur WhatsApp. Ville, nombre de pièces, photo : votre exterminateur peut alors vous indiquer la première étagère à condamner et organiser le passage. Pour un logement seulement surveillé, sans dégât qui progresse, l’**urgence** cède la place à un rendez-vous choisi à votre convenance.',
      ],
    },
    mairieNote: 'Dans les Hauts-de-Seine, chaque mairie a ses propres services, mais aucune ne vient trier un placard privé. Tournez-vous vers votre propriétaire, votre syndic ou votre gestionnaire selon le lieu infesté. La commune peut être sollicitée quand un logement très dégradé ou un local à l’abandon pose un problème d’hygiène à tout un immeuble.',
  },
}

export default fiche
