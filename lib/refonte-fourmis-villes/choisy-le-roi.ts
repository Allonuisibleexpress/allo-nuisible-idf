// Fourmis à Choisy-le-Roi (94600) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94022) et dossier maquettes/outils/derat-blocs/dossiers/choisy-le-roi.txt (extrait Wikipédia).
// Voisines (Wikipédia, « Communes limitrophes ») : Alfortville, Créteil, Valenton, Villeneuve-Saint-Georges, Orly, Thiais, Vitry-sur-Seine.
// Photos : aucune de celles prises par les pages cafards et puces de Choisy-le-Roi (vérifié le 19/12).
// Écartés par prudence : hauteur de la tour du Parc et seuil de hauteur des « huit autres immeubles » (valeurs manquantes dans
// l’extrait, présentes seulement sur notre ancienne page), nom de la tour de bureaux et des sociétés citées (réseau électrique,
// faïencerie, compagnie de théâtre), personnalités, situation des zones pavillonnaires « vers Thiais et Orly » (ancienne page,
// non recoupée), situation des squares photographiés dans un quartier (non précisée).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94022', 'Choisy-le-Roi')
const WIKI_VILLE = wiki('Choisy-le-Roi', 'Seine sur les deux rives, communes limitrophes, climat, RER C et D, tramway T9, routes, dalle et immeubles de grande hauteur, secteur Barbusse, château et parc de la Mairie, cimetière, parcs')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Choisy-le-Roi a un trait que seule Paris partage dans la petite couronne : la Seine la traverse de part en part. Tours de la dalle chauffées tout l’hiver, squares au pied des résidences, rives boisées, parcs hérités du château royal, rues de pavillons : une fourmi peut sortir de chacun de ces décors, et ce n’est jamais la même. Nous la reconnaissons, retrouvons sa fente d’accès et lui confions un appât qu’elle portera jusqu’à sa reine.',
  societe: {
    titre: 'Société de désinsectisation à Choisy-le-Roi (94600) : des fourmis de part et d’autre de la Seine',
    paras: [
      '**45 946 Choisyens** se partagent **5,42 km²**, ce qui donne une densité de **8 475 habitants au km²** (Insee, geo.api.gouv.fr). Wikipédia signale une singularité : hormis la capitale, aucune autre commune de la petite couronne ne s’étend sur les deux rives de la Seine. Le bourg s’est d’abord serré contre la berge, puis Louis XV, qui achète le château en 1739 pour chasser en forêt de Sénart, renomme le village et y projette un nouveau centre. La ville actuelle juxtapose quais, parcs, tours d’habitation et rues pavillonnaires.',
      'Pour une fourmilière, cette mosaïque pèse plus que l’histoire royale : le pied chauffé d’une tour, la pelouse d’un square, le mur d’un quai et le jardinet d’un pavillon n’offrent pas du tout le même abri. Les ouvrières qui filent vers le sucrier travaillent pour un nid dissimulé ; le supprimer exige de savoir quelle espèce l’occupe et par quelle fissure elle passe. Voilà le métier de notre **société de désinsectisation** : nommer l’insecte, remonter sa trace, puis lui faire transporter un gel jusqu’à la reine.',
      'Depuis **Saint-Maurice**, nous rejoignons Choisy en passant par Créteil, voisine directe, puis par l’A86 ou les départementales 5 et 86 qui la traversent ; nos créneaux couvrent la semaine entière, soirées incluses. Dans la commune, nos équipes traitent également les [puces](/puces/choisy-le-roi), les [anthrènes](/anthrenes/choisy-le-roi), les [guêpes](/destruction-nid-guepes/choisy-le-roi), les [punaises de lit](/punaises-de-lit/choisy-le-roi) et les rongeurs ([dératisation à Choisy-le-Roi](/deratisation/choisy-le-roi)).',
    ],
  },
  chiffres: [
    { valeur: '8 475 hab/km²', texte: 'à Choisy-le-Roi selon geo.api.gouv.fr. Dans des immeubles aussi rapprochés, prévenir ses voisins d’une colonne de fourmis fait partie du traitement : la colonie ignore les cloisons.', source: GEO },
    { valeur: '88 m', texte: 'pour la tour de l’Église, la plus élevée des trois tours de la dalle, devant la tour de la Seine (81 m), d’après Wikipédia. Chauffés en hiver, ces immeubles de grande hauteur sont le type de bâtiment où la pharaon peut s’établir.', source: WIKI_VILLE },
    { valeur: '28 ans et 8 mois', texte: 'c’est l’âge atteint en laboratoire par une reine de Lasius niger, la petite fourmi noire des pelouses ; à l’état sauvage, compter environ deux décennies (Wikipédia). Tuer les ouvrières sans toucher la reine revient à vider une baignoire robinet ouvert.', source: WIKI_LASIUS },
    { valeur: '1,5 à 2,5 mm', texte: 'tout au plus pour une ouvrière de pharaon, couleur miel pâle, qui vit toute l’année dans les bâtiments chauffés. Si votre piste persiste en plein décembre au huitième étage, pensez à elle avant la fourmi du square.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Choisy-le-Roi : du fleuve aux squares, cinq lieux observés à la loupe',
    intro: 'Wikipédia recense quatre grands espaces verts (parc interdépartemental des sports, parc des Gondoles, parc de la Mairie, parc Maurice-Thorez), un cimetière, la dalle et ses tours, le secteur Barbusse au nord de l’avenue Jean-Jaurès. Les cinq photos ci-dessous en montrent des facettes bien différentes.',
    zones: [
      {
        nom: 'La Seine et ses rives boisées, vers le pont',
        texte: 'Le fleuve coupe la commune en deux, et le **pont de Choisy-le-Roi** relie les rives ; une **piste cyclable** suit l’eau jusqu’à Paris. Sur les berges arborées, troncs abattus, racines et branches tombées qui ne sèchent jamais forment le milieu où une charpentière peut creuser. Pour une maison proche de l’eau, la surveillance porte sur les bois extérieurs : lame de terrasse, abri, palissade dont le pied baigne dans l’herbe mouillée. Une sciure fine au bas d’une planche, et des fourmis sombres de plus d’un centimètre alentour, appellent une inspection.',
        photo: photoVille('choisy-le-roi', 'seine-vers-le-pont.jpg', 'La Seine entre deux rives boisées, vue vers le pont de Choisy-le-Roi', 'La **Seine** et ses rives boisées : pour une maison proche du fleuve, les bois extérieurs restés humides sont à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_-_Choisy-le-Roi_(FR94)_-_2025-10-18_-_1.jpg'),
      },
      {
        nom: 'Le parc des Gondoles et son plan d’eau',
        texte: 'Dans le **quartier des Gondoles**, le parc entoure un **plan d’eau** tranquille sous de grands arbres, et la **ferme pédagogique** du quartier présente des animaux et une aire de jeux. Pelouses, bordures et allées : c’est le domaine de la fourmi noire des jardins et de la fourmi des gazons, qui y remuent la terre sans nuire à personne. Pour les immeubles et maisons d’alentour, le risque se situe au ras du sol : une colonie logée sous un massif emprunte sans peine un soupirail, un seuil ou une fissure de façade.',
        photo: photoVille('choisy-le-roi', 'gondoles-plan-d-eau.jpg', 'Le plan d’eau calme du parc des Gondoles bordé de grands arbres à Choisy-le-Roi', 'Le **plan d’eau du parc des Gondoles** : pelouses et massifs abritent des colonies utiles, à tenir à distance des seuils voisins.', '1quidam', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Parc_des_Gondoles_2.JPG'),
      },
      {
        nom: 'Le parc de la Mairie, vestige du château royal',
        texte: 'Du château ne subsiste que l’entrée (saut-de-loup, fossé sec, deux pavillons de gardiens), devenue décor de l’hôtel de ville dans un **parc paysager de style Napoléon III**, plus une aile de communs. Statue de marbre, massifs fleuris, vieux arbres : les plates-bandes arrosées accueillent des colonies de pelouse, et les maçonneries anciennes peuvent offrir des fissures sèches. Dans un jardin de ville, la même combinaison se retrouve : un massif collé à une façade ancienne mérite un coup d’œil dès avril.',
        photo: photoVille('choisy-le-roi', 'parc-de-la-mairie.jpg', 'Une statue de marbre au milieu des massifs du parc de la mairie de Choisy-le-Roi', 'Le **parc de la Mairie** et ses massifs : chez soi, une plate-bande contre un vieux mur est un point de départ classique pour une colonne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Statue_Fortune_Parc_Mairie_-_Choisy-le-Roi_(FR94)_-_2021-03-09_-_1.jpg'),
      },
      {
        nom: 'Le square Saint-Louis : des graminées au pied des immeubles',
        texte: 'Des **bacs de graminées** au pied de façades d’habitation : le square Saint-Louis montre un décor que l’on retrouve au pied de résidences choisyennes. La ville compte, selon Wikipédia, onze immeubles de grande hauteur, dont les trois tours de la dalle. Un bac ou une jardinière de pied d’immeuble peut héberger une colonie de fourmis noires, qui vise alors les logements du rez-de-chaussée. En étage, une ouvrière couleur miel d’un millimètre et demi ne monte pas du bac : la pharaon vit dans le bâtiment chauffé, et son traitement passe par chaque logement touché.',
        photo: photoVille('choisy-le-roi', 'square-saint-louis.jpg', 'Les bacs de graminées du square Saint-Louis au pied des immeubles de Choisy-le-Roi', 'Le **square Saint-Louis** : au rez-de-chaussée, les fourmis arrivent des bacs ; en étage, une fourmi blonde vient du bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Saint_Louis_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg'),
      },
      {
        nom: 'Le cimetière, ouvert en 1851 : gravier et pierres plates',
        texte: 'Ouvert en **1851**, le **cimetière** déroule ses allées de gravier entre les tombes. Gravillons, pierres posées à plat et bordures composent le milieu de la fourmi des gazons, qui creuse sous les dalles et entre les pavés. Dans ce décor, elle ne fait aucun tort. Au jardin d’un pavillon, une allée gravillonnée ou un dallage posé sur sable recrée exactement ces conditions ; si la colonie passe de là sous la porte d’entrée, c’est au seuil que nous déposons l’appât.',
        photo: photoVille('choisy-le-roi', 'allee-cimetiere.jpg', 'Une allée de gravier entre les tombes du cimetière de Choisy-le-Roi', 'Une **allée du cimetière** : gravier et pierres plates, l’univers de la fourmi des gazons, sans gravité tant qu’elle reste dehors.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_-_Choisy-le-Roi_(FR94)_-_2021-03-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Choisy-le-Roi : quatre espèces, quatre façons de les traiter',
    intro: 'Taille, teinte et lieu d’apparition suffisent en général à mettre un nom sur votre fourmi, et ce nom commande le choix du gel. Une photo prise de près, sur fond clair et avec une pièce de monnaie pour l’échelle, vaut mieux que toute description.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Noirâtre et luisante, l’ouvrière fait de **3 à 5 mm**. La colonie, de **5 000 à 15 000 têtes** selon la période, dépend d’une reine dont la vie avoisine **vingt ans**. Elle niche en terre (gazon, massif, bac, fente de dallage) et rentre dans les maisons en colonne serrée, attirée par le sucré.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Choisy, celle qui monte d’un bac de pied d’immeuble ou d’un jardin vers une cuisine de plain-pied.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Blond pâle, **1,5 à 2,5 mm** : on la prend d’abord pour une poussière qui bouge. Elle vit toute l’année dans les **bâtiments chauffés** (immeubles, hôpitaux, résidences), cachée dans les doublages, les colonnes techniques et autour des points d’eau. Aucun aérosol ne la déloge ; il faut un gel qui lui convienne, déposé dans tous les logements où elle circule, et un peu de patience.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une tour chauffée de Choisy, une piste blonde au huitième étage vient de l’immeuble, pas des squares.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'De loin la plus imposante : **7 à 15 mm** pour l’ouvrière, autour de **19 mm** pour la reine. Elle habite le bois sans s’en nourrir et choisit uniquement des pièces **mouillées ou déjà abîmées**. Les sexués s’envolent pour l’essentiel en **mai-juin**, quelquefois jusqu’en août. Un petit cône de copeaux fins au bas d’une poutre, d’une huisserie ou d’une palissade la dénonce.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : près du fleuve ou dans une maison ancienne de Choisy, elle signale une boiserie gorgée d’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite, d’un **brun très foncé**, elle peuple pelouses, **dallages** et **pavés**. Ses monticules de sable fin le long des joints la trahissent. Elle reste en général à l’extérieur, mais peut se glisser sous un seuil de porte-fenêtre ou dans une véranda bâtie sur dalle.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : dans une allée gravillonnée ou un dallage de pavillon à Choisy, ses petits tas de sable la signalent.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Choisy-le-Roi au fil de l’année : hivers froids, berges humides et bâtisses anciennes',
    paras: [
      'Choisy possède sa propre station météorologique, et Météo-France la rattache au climat **océanique altéré** : pluies faibles, au printemps notamment, et **hiver froid**. Dehors, les fourmilières s’engourdissent dès les premières gelées pour se réveiller au retour de la douceur. Les tours et résidences, elles, restent chauffées : une colonne active en février dans un appartement oriente vers une espèce d’intérieur, la pharaon en premier lieu.',
      'Entre mai et juin, les reines ailées et les mâles de charpentière prennent leur envol, et d’autres espèces essaiment au fil de la belle saison. Une nuée au-dessus des pelouses des Gondoles ou du parc interdépartemental des sports ne dit rien de votre logement. Des ailés qui naissent d’un placard, d’une gaine ou d’un plancher, jour après jour, indiquent au contraire un nid sous votre toit : mettez-en quelques-uns dans un bocal pour l’identification.',
      'Le passé de Choisy a laissé des bâtisses anciennes : la **cathédrale Saint-Louis-et-Saint-Nicolas**, élevée sous Louis XV pour remplacer une église jugée trop petite et trop proche de la Seine, la **Maison des Pages** de 1792, l’**ancienne gare** de 1875 ornée de céramiques locales, la chapelle ouvrière de 1931. Dans les maisons de cette époque comme dans les pavillons plus récents, l’humidité peut gagner une solive de cave, un dormant de fenêtre ou une marche d’escalier. C’est ce bois-là que la charpentière creuse : nous le sondons pendant la visite.',
      'Au jardin, les fourmis ne sont pas des ennemies : d’après l’université du Kentucky, elles aèrent la terre et éliminent les débris. Un traitement anti-fourmis n’a de sens que si elles entrent dans le logement, la remise ou la véranda, ou si elles dégradent une installation. Le geste préventif qui compte le plus est gratuit : écarter des murs paillis, jardinières et branchages, ces passerelles qui mènent tout droit aux fenêtres, comme le recommande l’université de Californie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Choisy-le-Roi (94600) : notre protocole en quatre gestes',
    etapes: [
      { t: 'Identifier à distance', x: 'Votre photo, prise de près avec une pièce pour l’échelle, nous dit en général à quelle fourmi nous avons affaire, et donc quel gel prévoir. Vous connaissez la somme avant que nous venions : **120 € TTC** minimum en appartement, sur devis gratuit ailleurs ([combien coûte un traitement fourmis](/tarifs/fourmis)).' },
      { t: 'Suivre la colonne', x: 'Sur place, le technicien laisse les ouvrières le guider jusqu’à leur porte d’entrée : jour sous une plinthe, gaine électrique, percement d’évacuation, rail de baie, interrupteur. À l’extérieur, il retourne une pierre, inspecte bacs et massifs, longe les soubassements et sonde les bois.' },
      { t: 'L’appât porté jusqu’au cœur du nid', x: 'Par petites touches, nous jalonnons le passage d’un **gel appât professionnel** assorti à l’espèce. Les fourmis s’en chargent et le redistribuent à la colonie, reine comprise. Un nid accessible, sous une pierre, dans un bac ou dans une boiserie, est traité en direct en complément. Chacun de nos techniciens détient le **Certibiocide**.' },
      { t: 'Boucher, revenir, garantir', x: 'Les accès trouvés sont obturés ou vous sont désignés. Le résultat s’observe en général sous **48 h**, la colonie pouvant mettre plusieurs semaines à disparaître complètement. Un contrôle suit, et un second traitement si besoin. **Garantie 1 an**, attestation remise sur simple demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Choisy-le-Roi (94600) : cinq scènes de terrain',
    cas: [
      { t: 'Une file sombre au rez-de-chaussée d’une résidence', x: 'Partie d’un bac de graminées, elle rase le mur jusqu’à la porte-fenêtre de la cuisine. Appât en pointillé jusqu’à la baie, joint refait, et un mot au gestionnaire sur la jardinière en cause.' },
      { t: 'Des fourmis couleur miel dans une tour', x: 'Au dixième étage, elles tournent autour de l’évier et de la baignoire, insensibles aux aérosols. Tout indique la pharaon. Gel exclusivement, logement par logement si les voisins sont touchés, et note écrite pour le syndic.' },
      { t: 'De la sciure sous la terrasse d’une maison proche du fleuve', x: 'Des copeaux s’amassent sous une lame de bois, et de grosses fourmis noires s’y faufilent : signature d’une charpentière. Les galeries reçoivent un traitement direct, puis nous vous expliquons quelle pièce changer et comment l’aérer.' },
      { t: 'Des ailés qui sortent d’un placard au printemps', x: 'Trois matins de suite, des fourmis ailées émergent du même meuble de cuisine. Le nid est à l’intérieur, derrière le doublage ou sous le plancher. Identification, recherche de la cavité, traitement localisé à cet endroit.' },
      { t: 'Un dallage de jardin couvert de petits monticules', x: 'Des cônes de sable entre les dalles, quelques fourmis brunes sur la terrasse. Dehors, nous conseillons de les tolérer. Si elles entrent, l’appât se pose au seuil et les joints de la porte-fenêtre sont refaits.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Choisy-le-Roi : qui finance le traitement, de la tour au pavillon ?',
    paras: [
      'Le bailleur doit fournir un logement **décent** (loi du 6 juillet 1989, article 6), notion qui, pour service-public.fr, exclut nuisibles et parasites. Une colonie présente dès votre emménagement, ou entretenue par un défaut de l’immeuble (boiserie gorgée d’eau, joint qui baille, fissure ancienne), engage donc en principe le **propriétaire**. Prévenez-le par lettre en y joignant vos clichés datés.',
      'Si les fourmis surgissent après votre arrivée et ne concernent que vous, leur traitement relève en général de l’entretien courant, donc du locataire. Dès que plusieurs logements d’une même tour ou résidence sont touchés, schéma possible avec la pharaon, ou que les fourmis viennent des couloirs et locaux communs, la décision revient au **bailleur** ou au **syndic** ; la désinsectisation des parties communes peut ensuite être refacturée dans les charges.',
      'Chez soi, en maison, on finance son propre traitement ; le commerçant de l’alimentation, lui, doit pouvoir justifier qu’il tient les nuisibles à distance. Sur notre attestation figurent l’espèce, les zones traitées et les passages relevés : de quoi étayer un courrier au bailleur ou au syndic ([nuisibles en location ou en copropriété : la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À Choisy-le-Roi, quel prix pour débarrasser un appartement de ses fourmis ?', a: 'Un traitement en appartement revient à **120 € TTC** au minimum. Maison, jardin, résidence ou boutique font l’objet d’un chiffrage gratuit, établi sur vos images sans visite préalable ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Je loge au quinzième étage d’une tour de la dalle : des fourmis si haut, comment est-ce possible ?', a: 'Si elles sont blondes et minuscules, elles ne viennent pas du sol : la pharaon vit dans les immeubles chauffés et se déplace par les gaines et les doublages. Si elles sont noires, cherchez plutôt une jardinière de balcon. Envoyez une photo, nous saurons laquelle des deux vous héberge.' },
    { q: 'Fourmis dans plusieurs logements de notre résidence du secteur Barbusse : à qui revient le traitement ?', a: 'Le bailleur, que chaque locataire alerte par écrit. Une colonie qui circule dans le bâtiment se traite logement par logement puis dans les parties communes ; une intervention isolée ne ferait que la déplacer chez le voisin. Nous remettons une attestation par appartement.' },
    { q: 'Ma maison est proche de la Seine : ma terrasse en bois risque-t-elle les charpentières ?', a: 'Le risque existe si le bois reste humide : la charpentière ne creuse que des pièces mouillées ou abîmées. Vérifiez les lames posées au ras du sol, les pieds de poteaux et l’abri de jardin. Une sciure fine sous une planche, avec de grosses fourmis noires, mérite une photo.' },
    { q: 'Des fourmis sortent d’un bac à plantes au pied de notre immeuble : faut-il traiter le bac ?', a: 'Si elles restent dehors, non. Si elles entrent dans les logements du rez-de-chaussée, nous posons le gel sur leur trajet, traitons le bac quand le nid y est visible et demandons au gestionnaire d’écarter la plantation de la façade.' },
    { q: 'Ma boulangerie se trouve près de la gare RER C : comment organisez-vous le traitement ?', a: 'Le règlement (CE) 852/2004 impose aux professionnels de l’alimentation de maîtriser les nuisibles. Notre exterminateur passe hors des heures d’ouverture, place les appâts à l’écart des denrées, vient en voiture banalisée si vous le préférez et vous laisse une attestation, y compris en urgence avant une inspection.' },
    { q: 'Ma maison ancienne, près de la cathédrale, a des solives en bois : comment repérer des charpentières ?', a: 'Cherchez de petits tas de copeaux au pied des boiseries et des fourmis noires de 7 à 15 mm. Elles signalent un bois humide : fuite de toiture, cave sans ventilation, remontée par un mur. Une photo des copeaux suffit pour un premier avis.' },
    { q: 'J’habite rive droite, ma sœur rive gauche : la Seine protège-t-elle de l’une ou l’autre fourmi ?', a: 'Non, la rive ne change rien. Une colonie de fourmis fourrage à quelques mètres de son nid ; c’est votre bâtiment qui compte : immeuble chauffé, rez-de-jardin, maison avec boiseries anciennes. Les critères d’identification sont les mêmes sur les deux rives.' },
    { q: 'Au printemps, des ailés envahissent notre balcon face au parc des Gondoles : faut-il traiter ?', a: 'Pas forcément. Ces reines et mâles en vol nuptial peuvent venir des pelouses du parc. Un traitement s’impose seulement s’ils naissent à l’intérieur, d’une plinthe, d’un coffrage ou d’un placard, plusieurs jours de suite.' },
    { q: 'Un dimanche soir, à Choisy-le-Roi, l’urgence est-elle possible ?', a: 'Oui, nos rendez-vous couvrent aussi les dimanches, jours fériés et soirées. Une cuisine de restaurant ou une chambre de nourrisson colonisées sont prioritaires. Le **07 68 07 72 19** ou une photo par WhatsApp suffisent pour caler un horaire.' },
    { q: 'Pourquoi les fourmis reviennent-elles après la bombe ou le fumigène ?', a: 'D’après l’université de Californie, l’aérosol ne frappe que les ouvrières visibles ; d’après celle du Kentucky, le fumigène n’atteint pas ce qui se cache. Le nid, lui, reste intact, et l’insecticide resté sur le trajet rend ensuite le gel suspect aux yeux des fourmis.' },
    { q: 'Combien de temps faut-il pour voir la différence ?', a: 'Les premiers effets du traitement se voient en général sous **48 h**. Une baisse franche demande de cinq à dix jours selon l’université de Californie, et la disparition totale du nid parfois davantage. Un attroupement autour du gel au début prouve qu’il est apprécié.' },
    { q: 'Que dois-je faire pendant que le gel fait son effet ?', a: 'Rien de spectaculaire : ni lavage de la piste, ni vaporisation, ni déplacement des gouttes. Videz simplement le plan de travail de tout ce qui est sucré, et fermez croquettes et céréales, pour que l’appât reste la seule nourriture disponible.' },
    { q: 'Avec un nourrisson ou un chien, le gel est-il un souci ?', a: 'Les gouttes, de la taille d’une tête d’épingle, se cachent dans des fentes, sous les meubles bas ou dans des boîtiers clos. Parlez-nous de votre enfant ou de votre animal au téléphone : les emplacements seront choisis en conséquence.' },
    { q: 'Fourmis ou jeunes cafards dans la cuisine : comment les départager ?', a: 'La fourmi a la taille étranglée, les antennes en coude et se déplace en file. Le jeune cafard, plus large et sans taille, fuit la lumière dès qu’on entre dans la pièce. Pour des cafards, la méthode n’est plus la même : voir notre page [cafards à Choisy-le-Roi](/cafards/choisy-le-roi).' },
    { q: 'Que prévoit la garantie après votre passage ?', a: 'Elle dure **un an**. Une rechute de la même espèce là où nous sommes passés donne lieu à un nouveau déplacement. Condition : aucun spray sur l’appât, et un appel dès les premières ouvrières revenues.' },
    { q: 'Dois-je débarrasser ma cuisine avant la visite du technicien ?', a: 'Non. Mettez à l’abri ce qui est sucré et libérez le dessous de l’évier ainsi que l’arrière des appareils, endroits où les colonnes s’évanouissent. Le technicien a besoin de voir les plinthes, pas de cuisiner.' },
    { q: 'Pourquoi ne traitez-vous pas toute la pelouse de mon jardin ?', a: 'Parce que, selon l’université du Kentucky, les fourmis du jardin aèrent le sol et recyclent les débris : les supprimer partout n’apporte rien. Nous visons la colonie qui entre chez vous, avec un appât sur son trajet, et laissons les autres faire leur travail.' },
    { q: 'Couvrez-vous les villes qui touchent Choisy-le-Roi ?', a: 'Oui, toutes les sept. Côté ouest : [Vitry-sur-Seine](/fourmis/vitry-sur-seine), [Thiais](/fourmis/thiais) et [Orly](/fourmis/orly). Côté est et sud-est : [Alfortville](/fourmis/alfortville), [Créteil](/fourmis/creteil), [Valenton](/fourmis/valenton) et [Villeneuve-Saint-Georges](/fourmis/villeneuve-saint-georges). Le reste du Val-de-Marne est desservi de la même manière.' },
    { q: 'Quelle démarche pour un devis fourmis à Choisy-le-Roi ?', a: 'Deux options : un cliché de la fourmi et de son chemin sur WhatsApp, ou un appel au **07 68 07 72 19**. En retour, un nom d’espèce, une estimation de la colonie et un montant écrit, gratuit et sans obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Choisy-le-Roi (94600) : l’essentiel en sept lignes',
      points: [
        '**Coût** : à partir de 120 € TTC pour un appartement ; maison, jardin ou commerce sur devis gratuit ([détail](/tarifs/fourmis)).',
        '**Quatre espèces** à départager : noire des jardins, pharaon des tours chauffées, charpentière du bois mouillé, fourmi des gazons sous les dalles.',
        '**Le chemin avant le produit** : la colonne est suivie jusqu’à sa brèche avant toute pose de gel.',
        '**Cap sur la reine** : un appât professionnel adapté, partagé dans le nid par les ouvrières.',
        '**Pas de bombe** en attendant : elle laisse le nid intact et fait fuir les fourmis devant le gel.',
        '**Un an de garantie**, attestation pour bailleur, syndic ou services d’hygiène.',
        '**Disponibles chaque jour**, soirées comprises, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Mensurations, longévité des reines, délai d’efficacité des appâts : chaque donnée chiffrée renvoie à une source citée en bas de page (universités de Californie et du Kentucky, encyclopédie). Photos et critères de chaque espèce : [notre guide des fourmis](/fourmis).',
    interventionNote: 'Si vous ignorez encore de quel insecte il s’agit, [notre outil d’identification](/identifier-nuisible) vous guide pas à pas ; la méthode est détaillée sur la page [traitement anti-fourmis](/services/fourmis).',
    methodes: {
      titre: 'Comment nous traitons les fourmis à Choisy-le-Roi : appât, nid, accès, abords',
      intro: 'Une colonne au rez-de-chaussée d’une résidence, une pharaon installée dans une tour, des charpentières dans une terrasse en bois près de l’eau : la même boîte à outils, utilisée dans un ordre différent.',
      items: [
        { t: 'Le gel adapté à la colonie', x: 'Sucre, protéines ou graisses : la colonie change de besoins au fil des saisons, et l’appât suit. Posé en touches discrètes, il est rapporté au nid puis redistribué jusqu’à la reine et au couvain.' },
        { t: 'Le nid traité quand on l’atteint', x: 'Sous une pierre de jardin, au fond d’un bac, contre un soubassement ou dans une poutre, un nid accessible est traité directement par notre technicien **Certibiocide**, en plus de l’appât.' },
        { t: 'La fermeture des passages', x: 'L’université du Kentucky recommande de colmater seuils, menuiseries et percements de tuyaux et de câbles, une fois le chemin des fourmis identifié. Nous vous désignons chaque point à traiter.' },
        { t: 'Le bois et les plantations', x: 'Bois sec, charpentière absente ; façade dégagée, fourmis privées de pont. Nous signalons fuites, gouttières et plantations à reculer, suivant les recommandations de l’université de Californie.' },
        { t: 'Les solutions écartées', x: 'Brumisation sur la piste pendant l’action du gel et fumigènes : effet de vitrine sur quelques jours, puis retour de la colonne par une autre fente.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Choisy-le-Roi : six atouts de notre société de désinsectisation',
      items: [
        { t: 'Le prix avant la visite', x: '120 € TTC minimum en appartement, devis écrit et gratuit sur photo pour tout autre lieu.' },
        { t: 'Le bon diagnostic', x: 'Pharaon, noire des jardins, charpentière ou fourmi des gazons : la nommer conditionne la réussite.' },
        { t: 'La reine en ligne de mire', x: 'L’élimination de la colonie est l’objectif, pas un plan de travail propre pour un week-end.' },
        { t: 'Des gestes de professionnels', x: 'Techniciens Certibiocide, produits homologués, doses minimes posées hors de portée.' },
        { t: 'Le bâtiment examiné', x: 'Joints, seuils, bois humide, bacs collés aux façades : nous expliquons d’où viennent les fourmis.' },
        { t: 'Une base toute proche', x: 'De Saint-Maurice, nous revenons contrôler à Choisy sans attendre, d’une rive à l’autre.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Choisy-le-Roi : à faire, à éviter',
      faire: [
        'Mettre **miel, sucre et biscuits** dans des contenants étanches.',
        'Retirer la **gamelle** dès que l’animal a mangé.',
        'Noter **où apparaît** la colonne et où elle s’éclipse.',
        'Faire une photo d’une fourmi posée à côté d’une **pièce**.',
        'Repérer un éventuel tas de **copeaux** ou des fourmis à ailes.',
      ],
      eviter: [
        'Vider une **bombe** sur le passage des fourmis.',
        'Lancer un **diffuseur automatique** dans l’appartement.',
        'Lessiver la piste au **vinaigre** la veille de notre visite.',
        'Multiplier les **appâts de grande surface** dans les pièces.',
        'Reboucher la fissure avant que nous l’ayons vue.',
      ],
      note: 'Invasion limitée à la cuisine ? Nos conseils pratiques : [chasser les fourmis de la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Choisy-le-Roi, le coût d’un traitement anti-fourmis tient à trois choses : l’espèce, la surface à couvrir et la présence d’un extérieur (jardin, terrasse, dallage). Nous l’annonçons sur photo, avant de venir.',
    garantie: {
      titre: 'Retour des fourmis à Choisy-le-Roi : comment joue notre garantie',
      paras: [
        'Trois scénarios expliquent un retour : une colonie voisine qui a trouvé une autre voie (bac, dalle, appartement contigu), une charpentière dont le bois n’a jamais séché, ou une bombe utilisée sur le trajet, qui a décimé les ouvrières chargées du gel avant leur retour au nid.',
        'La garantie couvre **douze mois** : même espèce, mêmes pièces, et le traitement est complété après constat. Lorsque l’origine se situe dans une gaine collective ou chez un voisin, notre compte rendu donne du poids à votre réclamation.',
      ],
    },
    pros: {
      titre: 'Commerçants, bailleurs et gestionnaires de Choisy-le-Roi : un plan anti-fourmis',
      intro: 'Desservie par le RER C et le tramway T9, la ville réunit commerces de gare, tours d’habitation et équipements publics. À chaque lieu son protocole, et à chaque passage son compte rendu.',
      items: [
        { t: 'Commerces de bouche et restaurants', x: 'Autour de la gare du RER C et des stations du T9 : intervention entre deux services, appâts loin des aliments, attestation conforme au règlement (CE) 852/2004.' },
        { t: 'Bailleurs de grands ensembles', x: 'Tours de la dalle, secteur Barbusse : visite de chaque logement signalé puis des parties communes, ordre décisif face à la pharaon.' },
        { t: 'Syndics de copropriété', x: 'Courrier type aux résidents, passage groupé, compte rendu par appartement et conseils de colmatage pour les parties communes.' },
        { t: 'Écoles, crèches et équipements', x: 'Locaux chauffés et cuisines collectives : gel discret, horaires hors présence du public, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Une fois les fourmis parties : nos conseils pour Choisy-le-Roi',
      items: [
        { t: 'Joints et percements', x: 'Refaites les joints de seuil et de carrelage abîmés, comblez le pourtour des tuyaux sous l’évier.' },
        { t: 'Bacs et massifs', x: 'Reculez jardinières, bacs et paillis d’au moins quelques dizaines de centimètres par rapport à la façade.' },
        { t: 'Bois et humidité', x: 'Supprimez fuites et condensation, remplacez la planche pourrie : la charpentière n’investit qu’un bois humide ou abîmé.' },
        { t: 'Hygiène de cuisine', x: 'Pas de miettes sous le grille-pain, pas de fruits trop mûrs à l’air, poubelle sortie chaque soir.' },
        { t: 'Vigilance d’avril', x: 'Au retour des beaux jours, un tour des seuils et des terrasses permet de stopper une nouvelle colonne dès ses débuts.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Choisy-le-Roi (94600) : notre société de désinsectisation intervient vite',
      paras: [
        'Restaurant envahi à quelques heures d’un contrôle sanitaire, fourmis dans un berceau, ailés qui s’échappent d’un mur par dizaines : ces **urgences** bousculent notre planning, dimanche et soirée inclus.',
        'Message WhatsApp ou appel au **07 68 07 72 19**, et l’horaire est calé avec le tarif. L’**exterminateur** quitte Saint-Maurice avec de quoi traiter les quatre espèces que l’on croise des deux côtés de la Seine.',
      ],
    },
    mairieNote: 'À Choisy-le-Roi, des fourmis issues des couloirs, caves ou locaux communs concernent le gestionnaire : une lettre recommandée est la première étape. Si rien ne bouge et que la salubrité est atteinte, la mairie peut ensuite être alertée.',
  },
}

export default fiche
