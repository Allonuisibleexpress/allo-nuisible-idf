// Mites à Massy (25/12/2026). Angle : le toit de tuiles. Massy eut une tuilerie dès 1640 : une couverture tient parce que chaque tuile recouvre le joint de la précédente. Contre les mites, chaque geste laisse un joint que le suivant doit couvrir.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/massy.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91377', 'Massy')
const INSEE = { label: 'Insee, dossier complet, Massy (91377) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91377' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Massy a eu sa tuilerie, dont un parc garde le nom. Un couvreur le sait : une tuile seule n’arrête pas la pluie, c’est le recouvrement qui protège. Contre les mites, même règle. Jeter un paquet, laver un pull ou poser un piège laisse toujours un joint ouvert. Nous assemblons les gestes jusqu’à ce que plus rien ne passe.',
  societe: {
    titre: 'Société de désinsectisation à Massy (91300) : couvrir les mites rang par rang',
    paras: [
      'Prenez un placard à farine. Vous jetez le sachet touché : bonne tuile, mais les larves déjà parties sur le mur passent à côté. Vous lavez les étagères : deuxième tuile, et les perçages restent secs. Vous posez un piège : troisième tuile, et les femelles volent toujours. Pris un par un, ces gestes sont justes et insuffisants. Le métier de notre **société de désinsectisation** consiste à les faire se chevaucher, dans le bon ordre et sans oublier de rang.',
      'La toiture à couvrir est vaste : **51 729 habitants** sur **9,40 km²** (Insee), logés à **88,7 %** en appartement. Près d’un tiers des résidences principales ont été achevées entre 1946 et 1970, et presque autant entre 2006 et 2020. Les logements n’ont donc pas tous le même âge ni les mêmes faiblesses : plinthes décollées et placards maçonnés d’un côté, dressings lisses et cloisons fines de l’autre. Les joints à surveiller changent, le principe reste.',
      'Nos techniciens **Certibiocide** arrivent de Saint-Maurice par l’A86 puis l’A6, sept jours sur sept. Ils vérifient aussi que le toit est posé sur la bonne maison : si l’insecte court au ras du sol la nuit, il s’agit peut-être de [cafards à Massy](/cafards/massy) ; si rien ne se voit et que l’on éternue au lit, la page [acariens à Massy](/acariens/massy) sera plus utile.',
    ],
  },
  chiffres: [
    { valeur: '88,7 %', texte: 'des 25 297 logements de Massy sont des appartements : derrière une cloison, une autre cuisine et d’autres paquets.', source: INSEE },
    { valeur: '29,6 %', texte: 'des résidences principales ont été construites entre 2006 et 2020. Le neuf a moins de fentes, il n’a pas moins de placards.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion chez la mite alimentaire : un œuf oublié après le ménage relance très vite l’affaire.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au moins entre −18 et −20 °C pour un textile, en sac étanche. Un froid plus court laisse un joint ouvert.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Massy : le point faible de la couverture, quartier par quartier',
    intro: 'De la Bièvre au Pileu, Massy juxtapose un vieux centre, des pavillons, un grand ensemble et des îlots tout neufs. Nous commençons par l’endroit où, dans chaque type d’habitat, la protection risque de céder.',
    zones: [
      {
        nom: 'Massy-Opéra et ses tours',
        texte: 'Les barres et les tours de **Massy-Opéra** datent du début des années 1960. Dans ces cuisines conçues sur le même plan, le joint faible se trouve entre les logements : gaine technique, porte palière, fenêtre ouverte. Vous avez tout mis en bocaux et des papillons entrent encore ? Votre rang est posé, il manque celui du voisin. Nous proposons au bailleur un contrôle des cuisines contiguës plutôt qu’un deuxième passage chez vous.',
        photo: photoVille('massy', 'massy-opera.jpg', 'Immeubles de grande hauteur rue des États-Unis à Massy-Opéra', '**Massy-Opéra** : d’une cuisine à l’autre, la mite alimentaire profite des gaines et des portes ouvertes.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Etats-Unis_Massy.jpg'),
      },
      {
        nom: 'Le centre et la rue de Versailles',
        texte: 'Meulière, brique, petites fenêtres rondes : les pavillons anciens de la **rue de Versailles** ont de vrais toits, avec de vrais combles dessous. Un oiseau peut y avoir niché, un tapis y avoir été monté. Le rang oublié est alors le plus haut. Une chambre traitée avec soin sera de nouveau visitée si les larves disposent de **plumes** ou de laine juste au-dessus du plafond. Nous levons la trappe avant de toucher à l’armoire.',
        photo: photoVille('massy', 'pavillon-meuliere.jpg', 'Un pavillon en meulière et brique avec des fenêtres rondes, rue de Versailles à Massy', 'Un pavillon de la **rue de Versailles** : les combles font partie du traitement quand des mites trouent les lainages de l’étage.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_en_meuli%C3%A8re_rue_de_Versailles_%C3%A0_Massy.jpg'),
      },
      {
        nom: 'Villaine, autour du kiosque',
        texte: 'Près du kiosque à musique de **Villaine**, les immeubles ont pris la place d’une zone autrefois inondable, au bord de la Bièvre. Cave et cellier méritent ici une question simple : qu’y a-t-il en bas ? Un carton de couvertures, un tapis roulé, un sac de riz de secours, et voilà une réserve que personne n’inspecte. Couvrir l’appartement sans couvrir la cave, c’est poser des tuiles sur la moitié du toit.',
        photo: photoVille('massy', 'kiosque-villaine.jpg', 'Le kiosque à musique métallique du quartier de Villaine à Massy, entouré d’arbres', 'Le **kiosque de Villaine** : dans les immeubles du quartier, une cave garnie de laine peut entretenir des mites à l’étage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Villaine_-_Massy_%28FR91%29_-_2025-04-19_-_1.jpg'),
      },
      {
        nom: 'Vilmorin et les résidences récentes',
        texte: 'Le long du **mail de Vilmorin**, haies taillées et façades nettes donnent l’impression que rien ne peut s’infiltrer. Les murs, en effet, se défendent bien. Les affaires, moins : la commode d’une grand-mère, le plaid d’un canapé précédent, un paquet de quinoa apporté dans les cartons. Dans un logement neuf, le point faible est **ce que l’on y fait entrer**. L’inspection porte d’abord sur les objets, ensuite sur les fentes.',
        photo: photoVille('massy', 'mail-vilmorin.jpg', 'Allée bordée d’une haie taillée, de massifs et d’arbres en fleurs entre des immeubles, mail de Vilmorin à Massy', 'Le **mail de Vilmorin** : dans une résidence récente, les mites arrivent plutôt avec un paquet ou un textile que par les murs.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vilmorin_mail_Vilmorin_3.jpg'),
      },
      {
        nom: 'Le Pileu, au sud-ouest',
        texte: 'Sur les hauteurs, vers Palaiseau, le **Pileu** est un secteur de maisons. Un pavillon a davantage de versants : cuisine, garage, buanderie, chambres, abri. Une infestation peut y avoir deux sources qui ne se connaissent pas, des **croquettes** près de la porte du garage et un manteau de laine dans le dressing. Deux espèces, deux toitures. Nous les traitons au cours de la même visite, mais jamais avec les mêmes gestes.',
        photo: photoVille('massy', 'square-pileu-escalier.jpg', 'Escalier à rampe métallique descendant entre des massifs vers une esplanade sablée entourée d’arbres, square du Pileu à Massy', 'Le **square du Pileu** : dans les maisons alentour, garage et dressing peuvent cacher deux infestations de mites distinctes.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Pileu_square_vu_d%27en_haut.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Massy : quatre portraits avant de commencer le chantier',
    intro: 'On ne choisit pas une couverture sans connaître la pente. Pour les mites, la pente est l’espèce : elle dicte la pièce, les gestes et l’ordre dans lequel on les pose.',
    items: [
      {
        nom: 'Vivante sur un mur de cuisine',
        texte: 'Posée, elle montre une moitié **gris clair** et une moitié **cuivrée**, nettement séparées. C’est la mite alimentaire, amatrice de farines, de noix et de chocolat sous sa forme de larve. Dans un logement où il fait environ **20 °C**, elle devient adulte en toute saison : la voir en février n’a rien d’étrange.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : l’aile en deux couleurs oriente tout le chantier vers les denrées sèches.' },
      },
      {
        nom: 'Morte dans un rail de placard',
        texte: 'Un rail, une rainure, le dessus d’un meuble : voilà ce que l’éponge saute. Y trouver ce papillon sec signale un **rang manquant** dans le nettoyage. L’endroit s’aspire, puis se traite. Regardez aussi si une soie blanchâtre court d’un trou à l’autre, elle indique des cocons.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : là où elle est restée, l’éponge n’est pas passée.' },
      },
      {
        nom: 'Dorée, au fond du dressing',
        texte: 'Pas de motif, pas de contraste, une envergure modeste et **7 à 10 mm** de long : la mite des vêtements ne tournera pas autour de votre plafonnier. Elle évite la lumière. L’adulte ne prend aucun repas ; il pond sur la laine, la soie, le feutre ou la fourrure, et ce sont les larves qui entament le tissu.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet doré qui disparaît dans un pli dès que la porte s’ouvre.' },
      },
      {
        nom: 'La fuite dans la toiture : le trou',
        texte: 'Un trou visible est l’équivalent d’une tache au plafond : l’eau passait depuis longtemps. Avant lui, il y a eu une zone amincie, un **étui de soie**, des crottes assorties au tissu. Inspectez les coutures et les cols, plus exposés. Si vous trouvez des peaux poilues et aucune soie, l’insecte est un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage percé** par des larves : quand le trou apparaît, l’attaque n’est plus récente.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un seul geste ne vient pas à bout des mites à Massy',
    paras: [
      'Le tri est la première tuile, et la plus large. Sans lui, rien ne tient : l’université du Kentucky rappelle que l’aliment infesté doit être trouvé et détruit. Mais il s’arrête à ce que vous avez en main. Une larve sortie du paquet la veille est déjà au plafond, et le sachet jeté ne l’emporte pas avec lui. Après le tri, il faut donc **monter sur un escabeau**.',
      'Le nettoyage recouvre une partie de ce vide. L’aspirateur prend les cocons à découvert, la vapeur sèche atteint ceux qui affleurent. Reste ce qui se trouve derrière un caisson vissé ou sous une plinthe collée. Dans les immeubles d’après-guerre, ces espaces peuvent courir sur toute la longueur d’un mur ; dans le récent, ils se limitent à quelques perçages. C’est là, et là seulement, qu’un insecticide appliqué par un professionnel trouve sa place.',
      'Côté penderie, l’ordre change. Laver un pull le débarrasse de ses larves ; le reposer sur une étagère non aspirée le leur rend. Aspirer l’étagère sans soulever le tapis laisse vivre celles du tapis. À Massy, **40,3 %** des ménages comptent une seule personne (Insee) : quand un petit logement réunit tout dans une pièce, lainages, tapis et canapé se traitent **ensemble**, le même jour.',
      'Enfin, la surveillance recouvre l’ensemble. Un traitement réussi ressemble à un traitement raté pendant quelques jours, car des adultes tardifs peuvent encore sortir. Seul un relevé régulier fait la différence. Le piège à phéromones a ce rôle : il n’étanche rien, il indique où il pleut encore. Le retirer trop tôt revient à démonter l’échafaudage sans avoir regardé sous les combles.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Massy (91300) : quatre rangs qui se recouvrent',
    etapes: [
      { t: 'Premier rang : reconnaître', x: 'Montrez-nous l’insecte, le paquet ou le trou en photo. Nous en déduisons l’espèce, la pièce à préparer et le montant : **120 € TTC et plus** selon l’étendue, le premier prix valant pour une pièce. Un appartement complet ou un local d’activité passe par un devis ([tarifs du traitement](/tarifs/mites)).' },
      { t: 'Deuxième rang : retirer', x: 'Les aliments contaminés sortent en sac fermé, les textiles atteints sont mis de côté. Le technicien poursuit la recherche au-delà de la pièce signalée, jusqu’au cellier ou au garage. Ce rang couvre ce que la photo ne pouvait pas montrer.' },
      { t: 'Troisième rang : traiter', x: 'Aspirateur dans les fentes, **vapeur sèche** sur les surfaces résistantes, **froid** pour les étoffes délicates, **insecticide** dans les vides inaccessibles. Aucun produit sur ce qui se mange, se porte ou sert à dormir. Ce rang couvre ce que le tri a laissé.' },
      { t: 'Quatrième rang : vérifier', x: 'Un piège à mâles reste en place et vous nous signalez ce qu’il capture. Attestation remise si on vous la demande, **garantie d’un an**, nouveau traitement si besoin. Ce rang couvre ce que personne n’a pu voir.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Massy (91300) : cinq toits types, cinq fuites',
    cas: [
      { t: 'Le tri était parfait, sauf les épices', x: 'Situation type : farines en bocaux, pâtes neuves, et une boîte de paprika entamée depuis des années. Les larves de mite alimentaire mangent aussi des épices et du thé. Le tiroir est vidé, ses glissières aspirées et vaporisées. Le reste de la cuisine n’a besoin que d’un contrôle.' },
      { t: 'Le costume de scène', x: 'Dans une ville d’opéra, imaginons une troupe amateur et sa malle : velours, feutre, plumes, une cape de laine. Une seule pièce atteinte menace les autres. Nous vidons la malle, orientons chaque matière vers le lavage, le nettoyage à sec ou le froid, puis traitons le local qui l’abritait.' },
      { t: 'Le dressing traité, le tapis oublié', x: 'Supposons des pulls lavés, une armoire nettoyée, et de nouveaux trous au bout de deux mois. Au pied du lit, un tapis de laine n’a pas été retourné. Son envers porte des plaques de soie. Il reçoit aspiration et vapeur sur les deux faces si sa teinture la supporte, et la chaîne s’arrête.' },
      { t: 'Le meublé entre deux locataires', x: 'Un propriétaire récupère un studio et découvre des papillons dans une cuisine vide. Ce cas se traite facilement : aucun aliment à trier, des meubles accessibles. Aspiration des perçages, vapeur, fissures traitées, piège témoin, puis attestation à joindre au dossier de location.' },
      { t: 'Le rayon vrac d’un magasin', x: 'Prenons un commerce qui vend graines et céréales au poids. Un silo est touché, les voisins sont suspects. Nous isolons les lots avec l’équipe, démontons ce qui se démonte et intervenons rideau baissé. Le contrôle est répété ensuite, sur devis, au rythme convenu.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Massy : la facture suit-elle le toit ou l’occupant ?',
    paras: [
      'Pour une infestation née dans vos placards ou vos lainages, elle suit **l’occupant**. Peu importe que vous soyez propriétaire ou locataire : le contenu du logement est à vous, le **traitement** des mites qu’il abrite aussi.',
      'Pour une infestation antérieure à votre arrivée, elle remonte au **bailleur**. L’article 6 de la loi du 6 juillet 1989 lui impose de délivrer un logement sans infestation d’espèces nuisibles ni parasites, et la notion de logement décent, expliquée par service-public.fr, va dans le même sens. **59,7 %** des ménages massicois sont locataires (Insee). Un tour des placards vides le jour de l’état des lieux, téléphone en main, leur évite une discussion plus tard.',
      'Pour le vrai toit, celui de l’immeuble, elle va au **syndic** : nid abandonné dans des combles communs, local partagé encombré de denrées. La désinsectisation des parties communes fait partie des charges qu’un bailleur peut récupérer. Voyez [comment se partagent ces frais](/blog/nuisibles-location-copropriete-qui-paie) avant d’écrire à qui que ce soit.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Massy ?', a: 'Le premier palier est à **120 € TTC**, pour une cuisine ou une penderie. La suite dépend du nombre de pièces et de l’espèce : nous l’établissons gratuitement sur devis. Tous les repères figurent dans nos [tarifs mites](/tarifs/mites).' },
    { q: 'À Massy-Opéra, des papillons entrent par ma fenêtre : est-ce possible ?', a: 'Oui, la mite alimentaire vole et peut venir d’une cuisine proche. Avant de conclure, ouvrez tous vos paquets, croquettes et tisanes comprises. Aucune larve chez vous ? Signalez-le au bailleur : la source est sans doute dans un autre logement de la colonne.' },
    { q: 'Je possède une maison ancienne rue de Versailles : faut-il inspecter le grenier ?', a: 'Oui si des lainages sont troués. Plumes d’un nid vide, tapis roulé, vieux chapeaux : tout cela nourrit des larves de mites des vêtements. Nous y montons si l’accès est praticable. Pour des mites de cuisine, le grenier n’entre en jeu que s’il contient des denrées.' },
    { q: 'Mon appartement neuf près d’Atlantis a déjà des mites, comment l’expliquer ?', a: 'Par un achat ou un objet, dans presque tous les scénarios. Un paquet de céréales contaminé au magasin, un tapis d’occasion, un carton de lainages : le bâtiment n’a pas besoin d’être vieux pour que l’un d’eux passe la porte.' },
    { q: 'Je garde des costumes en feutre et en laine : comment les ranger ?', a: 'Propres et secs d’abord, dans des housses qui ferment vraiment ensuite. Évitez les malles que l’on n’ouvre qu’une fois par an. Sortez-les de temps en temps, regardez les coutures, aspirez le fond du contenant.' },
    { q: 'Ma cave de Villaine contient des tapis : dois-je les remonter ?', a: 'Pas avant de les avoir examinés. Déroulez-en un sur place : soie, crottes ou zones rasées indiquent des larves. Un tapis atteint se traite avant de rejoindre une chambre ; un tapis sain se nettoie, puis s’emballe hermétiquement.' },
    { q: 'Au Pileu, nous nourrissons les oiseaux : où mettre le sac ?', a: 'Dans un bac rigide à couvercle étanche, loin de la porte de la cuisine. Les graines pour oiseaux plaisent à la mite alimentaire. Si un petit sac vous paraît louche, quatre jours à −18 °C règlent la question avant de le transvaser.' },
    { q: 'Vous déplacez-vous dans les bureaux et les hôtels de Massy ?', a: 'Oui. Moquettes, couvertures, distributeurs et salles de pause sont inspectés selon vos horaires, tôt, tard ou le week-end. Ces interventions se font sur devis, avec un compte rendu ; la page [professionnels](/professionnels) en présente le cadre.' },
    { q: 'Dans quel ordre agir contre des mites de cuisine ?', a: 'Identifier, trier, sortir les déchets, aspirer, traiter les fentes, ranger en bocaux, surveiller. Inverser deux étapes coûte cher : des courses neuves posées sur une étagère non traitée seront visitées à leur tour.' },
    { q: 'Et contre des mites des vêtements ?', a: 'Videz la penderie, séparez les matières animales, faites passer les textiles par la chaleur ou le froid, aspirez meuble, tapis et plinthes, puis rangez dans des housses closes. Le meuble et le linge se traitent en même temps, sinon l’un recontamine l’autre.' },
    { q: 'Pourquoi le ménage de printemps ne suffit-il pas ?', a: 'Parce qu’il vise les surfaces. Les larves se transforment dans les trous d’étagère, les charnières et le haut des murs ; celles de la laine vivent sous les meubles et dans les plis. Un ménage soigné aide, il ne remplace pas une recherche.' },
    { q: 'La vapeur sèche abîme-t-elle les tapis ?', a: 'Elle convient à ceux qui supportent la chaleur et une légère humidité. Le technicien examine la matière et y renonce au moindre doute. Laine fine, soie et cuir relèvent plutôt du froid ou d’un nettoyage à sec.' },
    { q: 'Le bois de cèdre protège-t-il une penderie ?', a: 'Rarement, d’après l’université du Kentucky. Sa seule présence ne couvre donc aucun joint. Un vêtement propre dans une housse fermée est bien mieux gardé qu’un vêtement porté, suspendu à côté d’un bloc parfumé.' },
    { q: 'Que valent les anciennes boules blanches retrouvées dans une armoire ?', a: 'Elles n’ont plus leur place chez vous. Le paradichlorobenzène, qu’elles peuvent contenir, est interdit comme biocide dans l’Union européenne depuis 2008. Ne les redistribuez pas entre les vêtements et aérez l’armoire.' },
    { q: 'Un aliment infesté peut-il être mangé après cuisson ?', a: 'Nous vous conseillons de le jeter : soie, mues et déjections restent dans le produit. L’insecte n’est pas connu pour transmettre de maladie, il n’y a donc pas lieu de s’alarmer si vous en avez avalé. Pour un symptôme, parlez-en à un médecin.' },
    { q: 'Une mite peut-elle faire des trous dans du coton ?', a: 'Ses larves se nourrissent de matières animales. Un tee-shirt en coton percé a probablement une autre cause. Regardez en revanche un mélange laine et coton, ou un vêtement doublé de soie. Les boutons sur la peau, eux, ne viennent jamais d’une mite : voyez les [puces à Massy](/puces/massy).' },
    { q: 'À quel moment peut-on dire que c’est terminé ?', a: 'Quand le piège reste vide, que les aliments neufs restent propres et que les lainages ne perdent plus de fibres, tout cela plus longtemps qu’un cycle typique de cinquante jours. Un papillon seul, au début, ne remet pas en cause le travail.' },
    { q: 'Le traitement demande-t-il plusieurs visites ?', a: 'Une seule peut faire l’affaire quand la source est trouvée et les cachettes accessibles. Une nouvelle visite s’organise si besoin, dans le cadre de la garantie d’un an. Nous ne prévoyons pas de passage sans raison.' },
    { q: 'Traitez-vous les mites à Antony et à Palaiseau ?', a: 'Oui, ces deux voisines ont leur page : [mites à Antony](/mites/antony) et [mites à Palaiseau](/mites/palaiseau). Pour une autre commune, partez de notre page [traitement des mites](/services/mites), qui couvre l’Île-de-France.' },
    { q: 'Comment joindre un technicien pour Massy ?', a: 'Au **07 68 07 72 19**, ou sur WhatsApp avec une photo nette de l’insecte et une vue de la pièce. Indiquez ce que vous avez déjà jeté, lavé ou traité : nous saurons quels rangs sont posés et lesquels manquent. Devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Massy (Essonne)', 'histoire, tuilerie, quartiers, transports'),
    UKY_612,
    UKY_609,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Massy (91300) : la couverture en 7 tuiles',
      points: [
        '**Un nom** : mite alimentaire ou mite des vêtements, jamais « des mites » tout court.',
        '**Une source** : le paquet, le tapis, le nid ou le lainage que mangent les larves.',
        '**Un tri** : ce qui est perdu sort du logement le premier.',
        '**Un traitement** : aspiration, vapeur, froid, insecticide dans les seules fentes.',
        '**Un rangement** : bocaux à joint pour le sec, housses closes pour la laine.',
        '**Un prix** : premier palier à 120 € TTC, devis pour les grandes surfaces ([voir](/tarifs/mites)).',
        '**Un recours** : garantie d’un an, et une ligne ouverte 7j/7 en cas d’urgence.',
      ],
    },
    barometre: 'Aucun nombre n’est posé ici sans son lien, à retrouver en bas de page. Pour aller plus loin sur chaque versant : [mites alimentaires, origine et solutions](/blog/mites-alimentaires-cuisine), [mites des vêtements, prévention et traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte trouvé dans la farine n’est pas toujours une mite. Vérifiez avec les photos de la page [identifier un nuisible](/identifier-nuisible) avant de vider toute la cuisine.',
    methodes: {
      titre: 'Méthodes d’élimination des mites : ce que chacune couvre, ce qu’elle laisse',
      intro: 'Un bon outil mal placé ne sert à rien. Pour chacun, voici sa force et son joint faible, celui que nous comblons avec le suivant.',
      items: [
        { t: 'Aspiration', x: 'Force : elle retire tout de suite larves, cocons et miettes. Joint faible : elle s’arrête à l’entrée des fentes profondes.' },
        { t: 'Vapeur sèche', x: 'Force : elle agit par la chaleur, sans produit. Joint faible : certains supports la refusent, et son effet cesse dès que la surface refroidit.' },
        { t: 'Froid', x: 'Force : il respecte la soie, la fourrure et le feutre. Joint faible : il demande deux semaines au moins, et ne traite que ce qui entre dans un congélateur.' },
        { t: 'Insecticide ciblé', x: 'Force : il rejoint les vides derrière les plinthes et les meubles fixes. Joint faible : il ne remplace pas la suppression de l’aliment, et ne touche jamais denrées, habits ou literie.' },
        { t: 'Piège à phéromones', x: 'Force : il révèle une activité avant que l’œil ne la voie. Joint faible : il ne prend que les mâles, il mesure sans protéger.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Massy : six engagements qui se tiennent',
      items: [
        { t: 'Pas de traitement à l’aveugle', x: 'La source est cherchée avant que l’on ne branche le moindre appareil.' },
        { t: 'Pas de surprise sur le montant', x: 'Il est fixé d’après vos photos et ne grimpe pas parce que nous sommes dimanche.' },
        { t: 'Pas de méthode unique', x: 'Le support décide : on ne traite pas un plan de travail comme un manteau d’astrakan.' },
        { t: 'Pas d’amateur', x: 'Chaque technicien détient le Certibiocide, exigé pour les produits professionnels.' },
        { t: 'Pas de publicité involontaire', x: 'Le véhicule banalisé se demande au téléphone, sans avoir à se justifier.' },
        { t: 'Pas d’abandon après la visite', x: 'Une attestation, des consignes de rangement et douze mois de garantie prennent le relais.' },
      ],
    },
    attente: {
      titre: 'D’ici au rendez-vous à Massy : poser une bâche provisoire',
      faire: [
        'Sortir les **aliments infestés** dans un sac noué.',
        'Mettre les produits intacts dans des **boîtes à joint**.',
        'Isoler le **textile troué** de ses voisins de cintre.',
        'Passer l’aspirateur le long du **plafond** et des tablettes.',
        'Dire à la famille **ce qui a été trié**, pour ne pas mélanger de nouveau.',
      ],
      eviter: [
        'Refaire les **stocks** avant que les meubles soient traités.',
        'Employer une **bombe** dans la cuisine ou la chambre.',
        'Compter sur un **piège seul** pour clore l’affaire.',
        'Descendre un tapis suspect dans une **cave partagée**.',
        'Boucher les **trous d’étagère** sans les avoir aspirés.',
      ],
      note: 'Deux insectes différents dans le même logement ? Notre article [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à attribuer chaque photo à la bonne espèce.',
    },
    tarifsIntro: 'Le devis d’un traitement à Massy ressemble à celui d’un couvreur : la surface, l’accès et l’état de départ. Un placard isolé se situe au premier palier ; une maison avec combles, cave et garage demande un chiffrage à part.',
    garantie: {
      titre: 'Une fuite après les travaux ? Ce que prévoit la garantie à Massy',
      paras: [
        'Une couverture se juge à la première averse. Après un traitement, l’averse s’appelle un papillon : il peut provenir d’un cocon ancien ou d’un rang mal posé. Dites-nous **où** il se trouvait et s’il était seul, nous saurons vite dans quel cas vous êtes.',
        'Si l’activité reprend, nous revenons si besoin remplacer la tuile qui manque : une source ignorée, un meuble non démonté, un textile resté à l’écart. Cela vaut pendant **un an**, pour les deux espèces de mites, en appartement comme en maison.',
      ],
    },
    pros: {
      titre: 'Professionnels de Massy : opéra, bureaux, restaurants, chacun sa charpente',
      intro: 'Massy accueille un opéra, des entreprises et des commerces. Textiles d’un côté, denrées de l’autre : les deux mites peuvent y trouver un emploi. Chaque traitement fait l’objet d’un devis.',
      items: [
        { t: 'Lieux de spectacle et réserves de costumes', x: 'Laine, plume, feutre et longues périodes de repos : l’inspection porte sur les malles, les portants du fond et les tentures. Le froid ménage les pièces fragiles.' },
        { t: 'Restauration d’entreprise', x: 'Les sacs de farine et de riz sont vérifiés par lot, les rayonnages vidés et traités hors service. Le règlement européen 852/2004 encadre l’hygiène de ces locaux.' },
        { t: 'Hôtels et logements de passage', x: 'Couvertures, tapis de couloir, têtes de lit garnies : nous passons chambre par chambre, entre deux arrivées, à la vapeur sèche de préférence.' },
        { t: 'Copropriétés et bailleurs', x: 'Un logement signalé, puis ceux qui le touchent : le contrôle s’étend aussi loin que les larves, et chaque occupant reçoit une consigne claire.' },
      ],
    },
    prevention: {
      titre: 'L’entretien du toit : cinq gestes contre de nouvelles mites',
      items: [
        { t: 'Vérifier à l’entrée', x: 'Retournez le paquet avant de le ranger : une toile fine contre le plastique suffit à le refuser.' },
        { t: 'Doubler la protection', x: 'Un sachet dans un bocal vaut deux barrières. Le verre retient les larves, le sachet garde l’étiquette.' },
        { t: 'Laver les lainages en fin de saison', x: 'Sans trace de sueur, l’étoffe attire moins. Ajoutez une housse hermétique et le rang est complet.' },
        { t: 'Soulever ce qui ne bouge jamais', x: 'Bord de tapis, socle de canapé, carton du haut : quelques minutes d’aspirateur à chaque saison.' },
        { t: 'Trier avant de déménager', x: 'Un départ est l’occasion de laisser derrière soi la farine périmée et le tapis mité, pas de les emporter.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Massy (91300) : le seau d’abord, la réparation ensuite',
      paras: [
        'Quand l’eau tombe dans le salon, on place un seau avant d’appeler le couvreur. Une **urgence** mites se gère pareil : isoler la denrée ou l’étoffe tout de suite, puis nous joindre. Réserve d’un restaurant, trousseau d’un nouveau-né, costumes à la veille d’une représentation : ces situations-là n’attendent pas.',
        'Le **07 68 07 72 19** répond aussi le week-end et en soirée, au tarif habituel. Notre **exterminateur** vous indique le geste provisoire adapté, chiffre le traitement et convient avec vous de l’heure.',
      ],
    },
    mairieNote: 'À l’intérieur d’un logement privé, les mites ne sont pas l’affaire de la **mairie de Massy**. Écrivez au **bailleur** si elles vous ont précédé, au **syndic** si la source est commune ; les services municipaux interviennent sur l’insalubrité, pas sur un paquet de semoule.',
  },
}

export default fiche
