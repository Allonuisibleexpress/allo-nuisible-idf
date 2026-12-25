// Mites à Colombes (25/12/2026). Angle : garder, soigner ou jeter. La page aide à décider pour chaque paquet, chaque textile, chaque meuble, du pavillon au grand ensemble.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/colombes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92025', 'Colombes')
const WIKI_VILLE = wiki('Colombes', 'habitat pavillonnaire, quartiers, logement, bords de Seine')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Jeter la farine ou toute l’étagère ? Sauver le manteau ou lui dire adieu ? À Colombes, une invasion de mites oblige à trancher vite, parfois trop. Envoyez une photo : nous identifions l’espèce, nous vous aidons à trier ce qui se garde, ce qui se soigne et ce qui se jette, puis nous traitons le foyer.',
  societe: {
    titre: 'Société de désinsectisation à Colombes (92700) : contre les mites, trier juste avant de traiter',
    paras: [
      'Devant des vers dans le riz, deux réactions opposées se défendent mal : tout vider dans la benne, ou retirer le seul paquet visible. La première coûte cher, la seconde laisse le problème en place. Le rôle de notre **société de désinsectisation** est de vous donner un tri raisonné, puis d’appliquer un **traitement** là où les insectes se trouvent, et pas ailleurs.',
      'Colombes est la **première commune pavillonnaire de la petite couronne**. Un pavillon offre de la place, et la place peut appeler le stock : conserves au sous-sol, bagages au garage, linge d’hiver sous la pente du toit. Dans les grands ensembles du nord, la question porte davantage sur la cave et le voisinage. Dans les deux cas, la **mite alimentaire** vise les denrées sèches et la **mite des vêtements** les fibres animales.',
      'Notre équipe **Certibiocide** arrive de **Saint-Maurice**, dans le Val-de-Marne, en semaine comme le samedi, le dimanche et en soirée. Si le ravageur de vos lainages se révèle être un anthrène, le tri n’est pas le même : [notre article sur les anthrènes](/blog/anthrenes-origine-traitement) explique ce qui change.',
    ],
  },
  chiffres: [
    { valeur: '25,2 %', texte: 'des logements de Colombes sont des maisons : davantage de rangements, donc davantage de paquets et de lainages à passer en revue.', source: WIKI_VILLE },
    { valeur: '91 053', texte: 'habitants répartis sur 7,78 km², avec 11 706 habitants par km² : pavillons et immeubles s’y côtoient, et les solutions diffèrent.', source: GEO },
    { valeur: '40 à 50', texte: 'œufs pour une femelle de mite des vêtements : une seule pièce oubliée peut contaminer ses voisines de tringle.', source: UKY_609 },
    { valeur: '20 °C', texte: 'environ : la température à partir de laquelle la mite alimentaire donne des papillons. Une réserve chauffée ne connaît pas de pause.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Colombes : que trier d’abord, selon votre quartier et votre logement',
    intro: 'Le sud repose sur un plateau, le nord descend vers la Seine, et l’habitat change avec le relief. Nous n’ouvrons pas les mêmes portes dans un pavillon et dans une tour. Pour chaque secteur, voici l’endroit par lequel commencer et la décision qui s’y pose.',
    zones: [
      {
        nom: 'Le Plateau et ses pavillons',
        texte: 'Rues de **pavillons**, jardins, garages. Une maison peut accumuler plusieurs réserves : celle de la cuisine, celle du sous-sol, celle que l’on prévoit « au cas où ». Lors d’une attaque de **mite alimentaire**, il faut les ouvrir toutes le même jour, sinon la plus ancienne recontamine les autres. Le verre et le métal intacts se gardent. Les sachets fins, même neufs, s’inspectent un à un, surtout s’ils touchaient un paquet infesté.',
        photo: photoVille('colombes', 'quartier-du-plateau.jpg', 'Vue sur les toits des pavillons du quartier du Plateau à Colombes', 'Le **quartier du Plateau** : dans un pavillon, toutes les réserves alimentaires se trient le même jour.', 'AL', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Colombesplateau.JPG'),
      },
      {
        nom: 'Le Centre-ville et les abords des gares',
        texte: 'Un habitat serré, bâti autour des **gares** au début du siècle dernier, avec des commerces à portée de panier. Dans une petite cuisine, le tri va vite, mais le meuble demande plus d’attention que son contenu : trous de taquets, fond en contreplaqué, joint de crédence. On ne jette pas un placard pour des cocons. On le vide, on l’aspire, on le passe à la **vapeur sèche**, et l’on ne remplit qu’après.',
        photo: photoVille('colombes', 'ancienne-eglise.jpg', 'Le clocher à toit d’ardoise et les arcades de l’ancienne église Saint-Pierre-Saint-Paul de Colombes', 'L’ancienne **église Saint-Pierre-Saint-Paul** : dans les immeubles du centre, le placard se soigne, il ne se jette pas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_%C3%89glise_Saints_Pierre_Paul_-_Colombes_(FR92)_-_2022-10-22_-_1.jpg'),
      },
      {
        nom: 'Les Grèves et les Côtes d’Auty',
        texte: 'Sur les pentes d’anciennes carrières, des **grands ensembles** avec caves. Un tapis roulé, des rideaux de laine ou des sacs de vêtements peuvent y attendre une décision. S’ils restent là, les larves de la **mite des vêtements** ont de quoi en vivre. La règle est simple : ce qui ne servira plus s’en va dans un sac fermé ; ce qui a de la valeur se nettoie, puis remonte sous housse ; rien ne reste « pour voir ».',
        photo: photoVille('colombes', 'cite-cotes-d-auty.jpg', 'Les immeubles de la cité des Côtes d’Auty à Colombes', 'La cité des **Côtes d’Auty** : une cave à trier est le bon point de départ contre les mites des vêtements.', 'AL', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_c%C3%B4te_d%27Auty.JPG'),
      },
      {
        nom: 'Europe, Île-Marante et le stade Yves-du-Manoir',
        texte: 'Un quartier en **rénovation** peut entraîner des relogements, donc des cartons. Emballer sans regarder, c’est emmener ses mites avec soi. Avant un départ, ouvrez les denrées et les malles, écartez ce qui porte des fils, et ne scellez que du propre. À l’arrivée, laissez les placards vides le temps d’un examen des charnières. Un traitement dans un logement sans meubles est plus simple que le même après l’emménagement.',
        photo: photoVille('colombes', 'stade-yves-du-manoir.jpg', 'Les tribunes et la pelouse du stade Yves-du-Manoir à Colombes', 'Le stade **Yves-du-Manoir** : dans ce secteur, un déménagement est l’occasion de trier avant de sceller les cartons.', 'Dr.Clint.Beans', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Stade_Yves_du_Manoir_Colombes6.jpg'),
      },
      {
        nom: 'Le Petit-Colombes et le parc Lagravère',
        texte: 'À l’ouest, de modestes maisons issues de l’entre-deux-guerres voisinent avec des immeubles, le long du **T2**. Si la place manque, un appentis peut recevoir à la fois les graines du jardin et les vieux manteaux. Séparez d’abord les deux familles, car elles n’obéissent pas aux mêmes règles : quatre jours de congélateur pour un petit sachet de graines, deux semaines au moins pour un lainage. Le reste dépend de ce que révèle la lampe.',
        photo: photoVille('colombes', 'parc-lagravere.jpg', 'Une allée, des pelouses et de grands arbres nus dans le parc Pierre-Lagravère à Colombes', 'Le **parc Pierre-Lagravère** : dans les maisons de l’ouest, graines et manteaux ne se rangent pas ensemble.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Parc_Pierre_Lagrav%C3%A8re.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avant de jeter quoi que ce soit : reconnaître vos mites à Colombes',
    intro: 'Un mauvais nom entraîne un mauvais tri. Des provisions finissent à la poubelle pour une mite de penderie, ou des pulls sains pour une mite de garde-manger. Deux minutes devant ces images peuvent vous épargner un caddie entier.',
    items: [
      {
        nom: 'Aile bicolore : triez les denrées',
        texte: 'La **mite alimentaire** se reconnaît à la cassure de teinte au milieu de l’aile, d’un **gris pâle** à un **brun cuivre**. Vos vêtements n’ont rien à craindre d’elle. Ouvrez les farines grossières, les fruits secs, le chocolat, les croquettes. Les conserves et les bocaux bien vissés, eux, restent sur l’étagère.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : si vous la voyez, triez les provisions et laissez la penderie tranquille.' },
      },
      {
        nom: 'Insecte sec sur l’étagère : ouvrez le paquet voisin',
        texte: 'Un adulte mort garde assez de couleur pour être reconnu. Il désigne une zone, pas un coupable précis. Prenez les trois paquets les plus proches et cherchez une **toile légère**, une poudre anormale, une larve **blanchâtre à rosée**. Un emballage percé mérite la même méfiance qu’un emballage ouvert.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : un bon prétexte pour contrôler les paquets qui l’entouraient.' },
      },
      {
        nom: 'Aile dorée et unie : triez les lainages',
        texte: 'Petite, **blonde**, pressée de retrouver l’ombre, la **mite des vêtements** laisse votre cuisine indifférente. Le tri porte sur la laine, la soie, la fourrure, la plume, le feutre et le cuir. Le polyester pur et le coton propre passent en dernier. Ne vous fiez pas au nombre d’adultes : ils se montrent peu.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : sa présence concerne la laine et la plume, pas les paquets de pâtes.' },
      },
      {
        nom: 'Tissu mangé : évaluez avant de renoncer',
        texte: 'Étalez la pièce à la lumière du jour. Des trous rares, une trame solide : elle se soigne. Des plaques entières rasées, des **étuis de soie** partout, une étoffe qui cède sous le doigt : mieux vaut la laisser partir. Les **crottes colorées** indiquent seulement le passage des larves, un nettoyage les enlève.',
        photo: { ...PH_DEGATS, legende: 'Une **laine attaquée par les mites** : la solidité de la trame décide si la pièce peut être sauvée.' },
      },
    ],
  },
  local: {
    titre: 'Garder, soigner, jeter : le tri anti-mites expliqué aux Colombiens',
    paras: [
      '**Ce qui se jette sans hésiter.** Une denrée où l’on voit des larves, des fils ou des grumeaux. L’université du Kentucky insiste : détruire les papillons ne résout rien, c’est l’aliment infesté qu’il faut trouver et éliminer. Nouez le sac avant qu’il traverse la maison. Même sort pour un bouquet d’épis plein de toiles ou un vieux feutre réduit en dentelle.',
      '**Ce qui se met en attente.** Les paquets fermés qui touchaient la source. Vous ne voyez rien, mais un œuf échappe à l’œil et peut éclore en **2 à 14 jours**. Isolez-les dans un contenant transparent, à l’écart, puis regardez-les de nouveau. Un petit sachet de graines peut passer par le congélateur à **−18 °C**, quatre jours durant. Ce purgatoire évite un gaspillage inutile.',
      '**Ce qui se soigne.** Un pull avec deux trous, un tapis dont le bord est atteint, un fauteuil familial. Lavage à chaud, nettoyage à sec, sèche-linge, vapeur ou grand froid : l’étiquette et la fibre décident. Le traitement arrête les larves, il ne reconstitue pas la laine. La couture ou la restauration viennent après, une fois l’insecte éliminé.',
      '**Ce qui se garde tel quel.** Les conserves, les bocaux étanches, les vêtements portés chaque semaine, les textiles synthétiques propres. Les examiner reste utile, les jeter n’apporte rien. Dans un pavillon colombien où trois pièces servent de réserve, cette quatrième catégorie est celle qui allège la facture et le moral.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Colombes (92700) : quatre décisions prises avec vous',
    etapes: [
      { t: 'Décider s’il faut venir', x: 'Votre photo nous dit s’il s’agit d’une mite, d’un autre ravageur ou d’un visiteur de passage. Si une intervention se justifie, le prix est donné tout de suite pour une pièce, **dès 120 € TTC**, ou sur devis gratuit pour une maison ([voir les tarifs mites](/tarifs/mites)).' },
      { t: 'Décider où chercher', x: 'Nous dressons avec vous la carte des réserves : placards, sous-sol, garage, cave, combles, armoires. Le technicien les visite dans un ordre logique, du plus suspect au moins probable, et marque chaque découverte. Vous voyez la même chose que lui.' },
      { t: 'Décider quoi garder', x: 'Chaque objet rejoint un groupe : jeter, surveiller, soigner, garder. L’**aspiration**, la **vapeur sèche** et le **froid** concernent le troisième. L’**insecticide professionnel**, lui, ne s’applique qu’au bâti, dans des fentes précises, et jamais aux provisions, au linge ou aux matelas.' },
      { t: 'Décider quand c’est terminé', x: 'Pas au premier jour sans papillon. Un piège à phéromones et votre propre surveillance fournissent la réponse. Le traitement est **garanti un an** : si l’activité persiste, le technicien revient si besoin. Une attestation est rédigée lorsqu’un tiers en veut une.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Colombes (92700) : cinq dilemmes types, cinq réponses',
    cas: [
      { t: 'Faut-il jeter toutes les provisions du sous-sol ?', x: 'Imaginons un pavillon du Plateau avec deux étagères pleines et des chenilles au plafond. Une dizaine de sachets portent des fils, le reste est en boîtes métalliques. Les sachets partent, les boîtes s’essuient et reviennent. Entre les deux, nous traitons les montants et l’angle du mur.' },
      { t: 'Faut-il se séparer du tapis de famille ?', x: 'Situation type : bord rasé, centre superbe, attachement certain. Nous vérifions la trame, puis nous retirons larves et poussière sur les deux faces. Selon les teintures, la vapeur ou le froid termine le travail. Le tapis reste, mais il ne retourne pas sous le même meuble sans nettoyage du sol.' },
      { t: 'Faut-il emporter la penderie dans le nouveau logement ?', x: 'Imaginons un relogement et une armoire où deux vestes sont trouées. Le meuble peut suivre s’il est vidé, aspiré et traité avant le camion. Les lainages voyagent lavés, en sacs étanches. On évite ainsi de payer deux fois, dans l’ancien appartement et dans le nouveau.' },
      { t: 'Faut-il prévenir les voisins de cave ?', x: 'Oui, dans cette situation type où un box ouvert déborde de couvertures infestées. Une affichette neutre et un mot au gestionnaire suffisent. Nous examinons les boxes accessibles et proposons une élimination commune, plus logique qu’une série de petites actions isolées.' },
      { t: 'Faut-il fermer le restaurant pour un sac de semoule ?', x: 'Cas imaginé : une larve découverte à la mise en place. Le sac est retiré, les lots du même rayon mis de côté, le responsable décide selon l’étendue. Nous inspectons la réserve hors service, traitons les joints et remettons un écrit à classer avec les documents d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Payer, partager, contester : les frais d’un traitement contre les mites à Colombes',
    paras: [
      '**Vous payez** si l’insecte vient de votre stock ou de votre garde-robe. C’est la règle la plus simple, que l’on soit propriétaire de son pavillon ou locataire d’un trois-pièces. Aucun bailleur ne peut être tenu pour responsable d’un paquet de noix oublié.',
      '**Le bailleur prend en charge** ce qui existait avant la remise des clés. La loi du 6 juillet 1989, article 6, le contraint à louer un logement décent, exempt de nuisibles et de parasites. Pour contester, il faut des preuves : photos datées, état des lieux, lettre envoyée sans tarder. Notre compte rendu peut appuyer votre dossier en décrivant l’ancienneté apparente du foyer.',
      '**La dépense se partage** quand l’origine se situe dans les parties communes. Le syndic ou l’organisme gestionnaire commande la désinsectisation, laquelle figure au nombre des charges que le propriétaire peut récupérer. Pour chaque combinaison, reportez-vous à [ce qui revient au locataire, au bailleur et au syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Dois-je jeter toute ma nourriture à cause des mites alimentaires ?', a: 'Non. Jetez ce qui contient larves, soie ou grumeaux. Isolez et surveillez les sachets qui les touchaient. Conservez les boîtes métalliques et les bocaux hermétiques après les avoir essuyés. Si le doute persiste sur un produit bon marché, s’en séparer reste plus simple.' },
    { q: 'Combien coûte l’élimination des mites dans un pavillon de Colombes ?', a: 'Une seule pièce, cuisine ou penderie, commence à **120 € TTC**. Pour un pavillon avec sous-sol et combles, le devis est gratuit et tient compte des volumes à inspecter. Les explications se trouvent sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Mon sous-sol du Plateau contient des mois de provisions : par quoi commencer ?', a: 'Par les produits secs les plus anciens et les emballages souples. Sortez-les étagère par étagère, sans tout mélanger. Notez où se trouvent les fils : la répartition nous montre le foyer. Ne remettez rien en place avant que les montants aient été aspirés et traités.' },
    { q: 'Je suis relogé dans le cadre de travaux au quartier Europe : comment ne pas emporter de mites ?', a: 'Triez avant d’emballer. Lavez les lainages, fermez-les en sacs étanches, écartez les denrées entamées. Examinez le dos et les pieds des meubles capitonnés. Si une pièce est déjà touchée, appelez-nous avant le déménagement plutôt qu’après.' },
    { q: 'Peut-on sauver un manteau en laine déjà troué ?', a: 'Oui, si le tissu reste solide. Un nettoyage à sec ou un froid prolongé tue les larves présentes, puis un retoucheur peut intervenir. Pendant ce temps, traitez l’armoire : y raccrocher un vêtement sain sans rien changer le remettrait en danger.' },
    { q: 'Ma cave des Côtes d’Auty est pleine de vieux textiles : dois-je tout envoyer à la benne ?', a: 'Gardez ce qui compte, après nettoyage, et débarrassez-vous du reste dans des sacs clos. Évitez de transporter des tissus infestés à découvert dans l’ascenseur. Si plusieurs caves sont touchées, informez le gestionnaire de la résidence.' },
    { q: 'J’ai trouvé une seule mite dans ma cuisine colombienne : faut-il s’inquiéter ?', a: 'Vérifiez sans dramatiser. Une demi-heure d’inspection des farines, des fruits secs et des croquettes suffit pour un premier avis. Si rien n’apparaît et que vous n’en voyez plus, ce papillon n’était peut-être que de passage. S’il est suivi d’autres, il existe une source.' },
    { q: 'Les graines de mon jardin du Petit-Colombes sont-elles à jeter ?', a: 'Seulement si elles portent des toiles ou des larves. Un petit sachet douteux peut rester **quatre jours à −18 °C**. Pour les semences destinées au potager, renseignez-vous d’abord sur leur résistance au gel. Rangez ensuite chaque variété dans une boîte étanche.' },
    { q: 'Comment distinguer un paquet sain d’un paquet infesté ?', a: 'Versez-en un peu sur une assiette foncée. Le produit doit couler librement ; des grains soudés, une toile fine ou une poussière agglomérée trahissent les larves. Inspectez aussi les plis de l’emballage et le dessous du rabat.' },
    { q: 'La vapeur peut-elle abîmer mon fauteuil ?', a: 'Oui, certains velours, soies ou colles anciennes la supportent mal. Un essai discret précède donc tout traitement. Si le résultat ne convient pas, nous nous tournons vers l’aspiration approfondie et le froid, lorsque la taille de l’objet le permet.' },
    { q: 'Faut-il jeter un placard de cuisine infesté ?', a: 'Presque jamais pour cette raison. Les cocons occupent des trous, des joints et des charnières que l’on peut nettoyer et traiter. Un meuble gonflé par l’humidité ou décollé pose une autre question, celle de son état général.' },
    { q: 'Les vêtements synthétiques sont-ils épargnés ?', a: 'Un tissu entièrement synthétique ne nourrit pas les larves. Attention aux mélanges avec de la laine, et aux doublures, cols ou garnitures en matière animale. La composition cousue à l’intérieur tranche la question en quelques secondes.' },
    { q: 'Le cèdre, les sachets et les boules antimites valent-ils un traitement ?', a: 'Non. Le cèdre est rarement efficace selon l’université du Kentucky. Les parfums ne suppriment ni œufs ni larves. Et les anciennes boules au paradichlorobenzène sont proscrites : l’Union européenne a interdit cette substance comme biocide en 2008.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'Aucune transmission n’est connue, et aucune des deux espèces ne pique. Une personne sensible peut toutefois réagir aux mites des vêtements par une allergie. Si ce sont des boutons qui vous alertent, la page [punaises de lit à Colombes](/punaises-de-lit/colombes) décrit une cause plus plausible.' },
    { q: 'Pourquoi le problème revient-il après un grand tri ?', a: 'Un tri retire la nourriture, pas toujours les larves parties se transformer dans un angle. Un objet a aussi pu être oublié : tisane, chocolat, coussin de plume, couverture de voiture. Le traitement des fentes et une seconde vérification des oubliés complètent le travail.' },
    { q: 'Un piège à phéromones m’aide-t-il à choisir ce que je dois jeter ?', a: 'Pas directement. Il signale des mâles dans une pièce et indique si leur nombre baisse. Déplacé d’une réserve à l’autre, il oriente la recherche. Il ne remplace ni l’ouverture des paquets ni le traitement du foyer.' },
    { q: 'Pouvez-vous intervenir sans produit insecticide ?', a: 'Oui lorsque la source est identifiée et accessible : tri, aspiration, vapeur, lavage, froid. Si des larves subsistent derrière un élément fixe, nous vous proposons une application localisée et vous en expliquons l’intérêt. Vous décidez en connaissance de cause.' },
    { q: 'Combien de temps attendre avant de remplir les placards ?', a: 'Le technicien vous le précise selon la méthode utilisée. Après une aspiration et une vapeur, il faut surtout que tout soit sec. Après un insecticide ciblé, un délai s’applique. Dans tous les cas, les denrées reviennent en contenants fermés.' },
    { q: 'Allez-vous aussi à Bois-Colombes ou à La Garenne-Colombes pour des mites ?', a: 'Oui. Nous intervenons autour de Colombes, à [Bois-Colombes](/mites/bois-colombes), [La Garenne-Colombes](/mites/la-garenne-colombes), [Asnières-sur-Seine](/mites/asnieres-sur-seine), [Gennevilliers](/mites/gennevilliers), [Nanterre](/mites/nanterre) et, de l’autre côté du fleuve, à [Argenteuil](/mites/argenteuil).' },
    { q: 'Que dire à votre exterminateur au premier appel ?', a: 'Le type de logement, le nombre de réserves et ce que vous hésitez à jeter. Ne sortez pas encore les poubelles : une photo du contenu peut nous éclairer. Le **07 68 07 72 19** et WhatsApp fonctionnent chaque jour, et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Colombes (92700) : l’aide-mémoire du tri en sept lignes',
      points: [
        '**Identifier** : aile en deux teintes, on trie la cuisine ; aile dorée, on trie les lainages.',
        '**Jeter** : toute denrée avec larves ou soie, dans un sac noué.',
        '**Surveiller** : les paquets voisins, enfermés à part dans du transparent.',
        '**Soigner** : textiles et tapis solides, par lavage, nettoyage à sec, vapeur ou froid.',
        '**Garder** : bocaux, conserves, synthétiques propres, vêtements portés chaque semaine.',
        '**Prévoir** : dès 120 € TTC pour une pièce, devis gratuit pour un pavillon ([nos tarifs](/tarifs/mites)), garantie d’un an.',
        '**Appeler** : en **urgence** comme pour un conseil, 7 jours sur 7, soirées et week-ends au même prix.',
      ],
    },
    barometre: 'Seuils de température, nombre d’œufs, durées de congélation : chaque repère de tri s’appuie sur une source citée au bas de cette page. Pour compléter, voyez [ce qui attire les mites alimentaires](/blog/mites-alimentaires-cuisine) et [comment protéger ses lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous hésitez entre les deux espèces ? Comparez-les dans [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference), ou retrouvez la démarche générale sur la page [traitement des mites](/services/mites).',
    methodes: {
      titre: 'Traitement anti-mites : quelle méthode pour sauver quoi ?',
      intro: 'Chaque objet que vous voulez conserver impose ses limites. Voici comment nous associons une technique à une matière, sans promettre que tout peut être récupéré.',
      items: [
        { t: 'Pour sauver un meuble : aspirer', x: 'Tiroirs retournés, rails dégagés, trous de vis nettoyés avec un embout fin : l’armoire perd ses cocons sans perdre son vernis. Le sac d’aspiration est scellé puis évacué.' },
        { t: 'Pour sauver un tapis ou un canapé : chauffer', x: 'La vapeur sèche pénètre la surface des tissus robustes et tue les larves qu’elle rencontre. Le séchage est rapide. On traite les deux faces, sans oublier la sangle et le dessous.' },
        { t: 'Pour sauver une étoffe fragile : refroidir', x: 'Soie, cachemire, fourrure ou plume patientent sous emballage, à une température de −18 °C au plus chaud, pendant quinze jours ou plus. C’est long, mais la fibre n’est ni frottée ni mouillée.' },
        { t: 'Pour sauver une pièce entière : cibler', x: 'Quand des larves se sont dispersées sous les plinthes, un insecticide professionnel est placé dans ces seuls interstices, par un technicien Certibiocide. Le linge et la nourriture ont quitté la pièce auparavant.' },
        { t: 'Pour sauver du temps : piéger', x: 'Un piège à phéromones par réserve permet de savoir laquelle reste active. Il ne capture que des mâles, et ne dispense pas du reste. Il évite en revanche de refaire tout le tri à chaque papillon.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Colombes : six choix que nous assumons',
      items: [
        { t: 'Moins de poubelles', x: 'Nous vous faisons conserver ce qui peut l’être. Un bon tri limite le gaspillage autant que l’infestation.' },
        { t: 'Un nom avant une solution', x: 'La photo est examinée gratuitement. Pas d’espèce identifiée, pas de traitement proposé.' },
        { t: 'Un chiffre avant un rendez-vous', x: 'Le montant est communiqué à l’avance, qu’il s’agisse d’un mardi matin ou d’un dimanche soir.' },
        { t: 'Des conseils réalistes', x: 'Nous partons de vos rangements réels, pas d’une cuisine de catalogue. Trois bocaux bien utilisés valent mieux que trente promesses.' },
        { t: 'De la réserve', x: 'Voiture banalisée possible, échanges confidentiels : ce que contiennent vos armoires ne regarde personne.' },
        { t: 'Une preuve du travail', x: 'Pièces inspectées, méthode et recommandations sont consignées. La garantie d’un an s’y ajoute.' },
      ],
    },
    attente: {
      titre: 'Avant la venue du technicien à Colombes : commencer le tri sans se tromper',
      faire: [
        'Prévoir **trois sacs** ou bacs : à jeter, à surveiller, à montrer.',
        'Commencer par les **emballages souples** les plus anciens.',
        'Lire la **composition** des vêtements avant de les isoler.',
        'Photographier l’objet que vous **hésitez** à sauver.',
        'Laisser les **étagères vides** et accessibles pour l’inspection.',
      ],
      eviter: [
        'Tout jeter dans la **panique**, y compris les bocaux étanches.',
        'Déposer un tapis infesté sur le **trottoir** ou dans le hall.',
        'Donner des **lainages** à une association avant de les avoir contrôlés.',
        'Déplacer les provisions du sous-sol vers la **chambre**.',
        'Traiter soi-même un **vêtement** avec un insecticide.',
      ],
      note: 'Un insecte inconnu apparaît pendant le tri ? Notre outil [identifier un nuisible](/identifier-nuisible) vous aide à savoir s’il faut le compter parmi les coupables.',
    },
    tarifsIntro: 'À Colombes, l’écart de prix entre un studio près de la gare et un pavillon à trois niveaux tient au nombre de réserves à ouvrir. L’espèce et les textiles à conserver comptent aussi. Décrivez-les-nous : le traitement est chiffré avant la visite.',
    garantie: {
      titre: 'Que se passe-t-il si les mites reviennent ? La garantie à Colombes',
      paras: [
        'Regardez d’abord dans le bac « à surveiller ». S’il contient désormais des fils ou des larves, l’explication est là, et le contenant fermé a rempli son office. Débarrassez-vous-en et prévenez-nous. Si tout y est propre mais que des insectes volent, une source nous a échappé.',
        'Le technicien reprend alors la carte des réserves et complète le traitement si besoin, pendant **un an** après l’intervention. Un petit nombre d’adultes tardifs ne remet pas en cause le résultat. Une augmentation, si. Rangez les denrées en bocaux et les lainages propres : cette discipline rend la garantie vraiment utile.',
      ],
    },
    pros: {
      titre: 'Stocks, réserves, vestiaires : les mites chez les professionnels de Colombes',
      intro: 'Pour une entreprise, trier signifie aussi chiffrer une perte. Nous aidons à délimiter les lots touchés avant toute destruction, puis nous intervenons sur devis, à des horaires compatibles avec l’activité.',
      items: [
        { t: 'Restaurants et cantines', x: 'Un lot infesté est retiré, ses voisins isolés, la réserve inspectée. Ces mesures s’inscrivent dans les obligations du règlement (CE) n° 852/2004 sur l’hygiène alimentaire.' },
        { t: 'Épiceries et grossistes', x: 'Riz, semoule, légumes secs : nous contrôlons par palette et par date d’arrivée. L’objectif est de sauver le stock sain sans prendre de pari sur le reste.' },
        { t: 'Clubs et associations', x: 'Vestiaires, costumes, drapeaux, matériel en feutre : des textiles sortis rarement et rangés en malles. Un tri annuel suivi d’un traitement du local évite la perte d’une collection.' },
        { t: 'Bailleurs et gestionnaires', x: 'Entre deux locations ou avant des travaux, une inspection des placards et des caves empêche l’insecte de suivre les cartons. Le compte rendu est remis par logement.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites à Colombes : moins stocker, mieux ranger',
      items: [
        { t: 'Une seule réserve, bien tenue', x: 'Regroupez les denrées dispersées entre cuisine, garage et sous-sol. Un endroit unique se surveille ; trois se négligent.' },
        { t: 'Une date sur chaque bocal', x: 'Une étiquette avec le mois d’ouverture suffit. Ce qui dépasse la saison se consomme en premier, ou s’élimine.' },
        { t: 'Une revue de la garde-robe', x: 'À chaque changement de saison, sortez tout, secouez dehors, lavez ce qui a été porté. Ce que vous ne mettez plus depuis longtemps peut partir, propre.' },
        { t: 'Une place dégagée au sol', x: 'Un tapis visible et aspiré jusqu’au bord attire peu les larves. Évitez d’empiler des coffres sur sa bordure.' },
        { t: 'Une quarantaine pour les trouvailles', x: 'Vide-greniers, dons, héritages : tout textile ancien attend dans un sac fermé, le temps d’être nettoyé et contrôlé.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Colombes (92700) : trancher vite, sans tout perdre',
      paras: [
        'Un déménagement qui approche, une réception avec un buffet, un stock de commerce menacé : l’**urgence** pousse à jeter à l’aveugle. Appelez avant. En quelques questions, nous séparons ce qui doit sortir immédiatement de ce qui peut attendre la visite. Le service fonctionne tous les jours, au tarif habituel le soir et le week-end.',
        'Notre ligne est le **07 68 07 72 19**, complétée par WhatsApp pour les photos. Un **exterminateur de mites** vous répond, vous indique le coût du traitement et rejoint Colombes depuis Saint-Maurice à l’heure convenue.',
      ],
    },
    mairieNote: 'La mairie de Colombes n’a pas vocation à désinsectiser une cuisine ou une penderie privée. Pour une cave collective, le **gestionnaire** ou le **syndic** est votre interlocuteur ; pour un logement reçu infesté, c’est le **bailleur**. Le service d’hygiène s’occupe des situations d’insalubrité.',
  },
}

export default fiche
