// Puces à Paris 5e (75005) : page refondue le 24/12/2026. Angle : immeubles très anciens, poutres, tomettes, chambres
// d’étudiants. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-5.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75105', 'Paris 5e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 5e Arrondissement (75105) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75105' }
const WIKI_P5 = wiki('5e arrondissement de Paris', 'limites, quatre quartiers administratifs, enseignement supérieur, places, espaces verts')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Des tomettes qui bougent, une poutre au-dessus du lit, un plancher en pente et des chevilles qui grattent : à Paris 5e, les vieux murs ont mille recoins, mais les puces n’en utilisent que quelques-uns. Nous vous aidons à les situer, dans une chambre d’étudiant comme dans un appartement familial, puis nous traitons le sol et les textiles.',
  societe: {
    titre: 'Société de désinsectisation à Paris 5e (75005) : traiter les puces sans maltraiter un logement ancien',
    paras: [
      'Le 5e arrondissement recouvre la plus grande partie du Quartier latin, au bord de la Seine, sur la rive gauche. Il compte **55 252 habitants** pour **2,54 km²**, et un parc de logements qui a vu passer du monde : **57,8 %** des résidences principales construites avant 2021 étaient déjà debout avant 1919. Vivre ici, c’est accepter un mur qui n’est pas droit, un carreau descellé, un placard dont on ne voit pas le fond. Pour chercher des puces, il faut connaître ces défauts et savoir lesquels comptent.',
      'Car tout ne compte pas. La puce est un insecte du sol et du couchage. Elle ne creuse pas le bois, ne niche pas au plafond et ne se nourrit pas de plâtre. Ce qui l’intéresse, c’est la poussière au fond d’un joint, l’épaisseur d’un tapis, le coussin où dort un animal. Notre **société de désinsectisation** concentre donc son travail sur ces quelques centimètres, au lieu de vous annoncer que l’immeuble entier est à refaire parce qu’il a trois siècles.',
      'Notre base se trouve à Saint-Maurice, dans le Val-de-Marne, et nos techniciens détiennent le **Certibiocide**. Ils se déplacent tous les jours de la semaine, soir et week-end compris. Un vieux logement abrite parfois d’autres insectes que l’on confond avec les puces : nos pages [anthrènes à Paris 5e](/anthrenes/paris-5), [punaises de lit](/punaises-de-lit/paris-5) et [cafards](/cafards/paris-5) vous éviteront de partir sur une mauvaise piste.',
    ],
  },
  chiffres: [
    { valeur: '18 101', texte: 'résidences principales du 5e datent d’avant 1919. L’Insee compte des logements, pas leurs sols : à vous de nous dire si vous marchez sur de la tomette, du chêne ou un lino posé par-dessus.', source: INSEE },
    { valeur: '29,1 %', texte: 'des résidences principales de l’arrondissement n’ont qu’une seule pièce, soit 9 130 logements. Le bureau, le lit et la penderie y partagent le même carré de sol.', source: INSEE },
    { valeur: '15 à 27 %', texte: 'des larves seulement sont retirées d’une moquette par l’aspirateur, contre environ 90 % des œufs. Aspirer aide donc réellement, sans pouvoir finir le travail.', source: WIKI_FELIS },
    { valeur: '12 à 174', texte: 'jours pour passer de l’œuf à l’adulte, selon la température et l’humidité. Voilà pourquoi deux chambres du même étage ne se débarrassent pas des puces au même rythme.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Paris 5e : ce que nous regardons de la rue Mouffetard aux quais de Seine',
    intro: 'Saint-Victor, Jardin-des-Plantes, Val-de-Grâce, Sorbonne : l’arrondissement est découpé en quatre quartiers administratifs. Aucune donnée ne les classe selon les puces, et nous n’en ferons pas un palmarès. Voici plutôt cinq décors, avec le détail de construction ou d’usage qui oriente notre recherche.',
    zones: [
      {
        nom: 'Rue Mouffetard : habiter au-dessus des étals',
        texte: 'Fromagers, primeurs, boulangers, terrasses : la rue se vit au rez-de-chaussée et se dort dans les étages. Le commerce alimentaire n’attire pas les puces, qui vivent de sang et non de fruits mûrs. Il peut en revanche intéresser des souris, et ces dernières sont capables d’en transporter. Quand un logement situé au-dessus d’une boutique est touché sans qu’aucun animal n’y vive, nous cherchons donc des crottes de rongeurs derrière l’évier et au pied des gaines avant d’accuser le canapé.',
        photo: photoVille('paris-5', 'rue-mouffetard.jpg', 'Un étal de fruits, des passants et une terrasse à nappes à carreaux dans la rue Mouffetard pavée', 'La **rue Mouffetard** et ses étals : une odeur de fruits n’attire pas les puces, mais des souris peuvent en apporter.', 'LPLT', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mouffetard.JPG'),
      },
      {
        nom: 'Montagne Sainte-Geneviève : la chambre sous le toit',
        texte: 'Autour du Panthéon et de la Sorbonne, les écoles et les facultés donnent son rythme au quartier. On y loue des chambres parfois minuscules, avec une pente de toit qui oblige à se baisser. La place perdue sous la soupente sert de rangement : sacs, duvets, cartons de l’année passée. Personne n’y passe le balai. C’est là que nous glissons la lampe en premier, puis sous le lit et dans l’angle où le revêtement de sol remonte contre le mur.',
        photo: photoVille('paris-5', 'tour-clovis.jpg', 'La tour Clovis en pierre claire, ses baies gothiques, au-dessus d’un toit d’ardoise et de cheminées de brique', 'La **tour Clovis** au-dessus des toits d’ardoise : sous une soupente, le rangement oublié mérite un coup de lampe.', 'Priscille Leroy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Lyc%C3%A9e_Henri_IV,_Tour_Clovis.jpg'),
      },
      {
        nom: 'Arènes de Lutèce et square Capitan : le retour de promenade',
        texte: 'Une allée de terre, des massifs paillés, des bancs : le décor donne envie de s’attarder. Un chien tenu en laisse y croise d’autres chiens, et c’est ce contact qui peut lui valoir des puces, plus que la terre de l’allée. Nous ne prêtons aucun foyer à ce square. Nous vous demandons en revanche où l’animal s’allonge une fois rentré : sur la première marche, sur un tapis d’escalier, contre un radiateur en fonte. Ces haltes comptent davantage que l’itinéraire.',
        photo: photoVille('paris-5', 'square-capitan-allee.jpg', 'Une allée de terre, une clôture de rondins, un banc vert et un immeuble à balcons au square Capitan', 'Le **square Capitan**, en bordure d’immeubles : ce sont les haltes du chien une fois rentré qui nous renseignent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Ar%C3%A8nes_Lut%C3%A8ce_Square_Capitan_-_Paris_V_(FR75)_-_2022-01-15_-_1.jpg'),
      },
      {
        nom: 'Autour du square Théodore-Monod : les bâtisses basses',
        texte: 'Le 5e n’est pas fait que d’immeubles de rapport. L’Insee y recense encore 252 maisons, une rareté au milieu de près de 39 000 appartements. Un logement bas, avec une porte donnant sur l’extérieur, une remise ou un bout de cour plantée, offre à un chat de passage un endroit pour dormir. Si vous habitez de plain-pied, ouvrez la remise et regardez s’il reste un creux garni de poils dans une bâche ou un vieux coussin. Une photo suffit à nous mettre sur la voie.',
        photo: photoVille('paris-5', 'square-theodore-monod.jpg', 'Une allée, une cabane en bois au toit planté, des massifs grillagés et des bâtiments blancs bas au square Théodore-Monod', 'Le **square Théodore-Monod**, bordé de bâtiments bas : de plain-pied, la remise et le pas de porte s’inspectent aussi.', 'Mbzt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:CF1450_Paris_5e_square_Theodore_Monod_rwk.jpg'),
      },
      {
        nom: 'Quais et jardin Tino-Rossi : pique-nique, couverture et sac à dos',
        texte: 'Aux beaux jours, on s’assoit au bord du fleuve sur un plaid qui passe le reste du temps au fond d’un placard. Une berge minérale et ensoleillée n’a rien d’un paradis pour les puces, puisque la lumière directe dessèche les plus jeunes. Le plaid, lui, change la donne quand un chien s’y est couché. Secouez-le sur place, puis glissez-le dans la machine en rentrant plutôt que sur le dossier du fauteuil. Le même conseil vaut pour la couverture que l’on prête à un ami.',
        photo: photoVille('paris-5', 'jardin-tino-rossi.jpg', 'Un grand saule pleureur et un arbre à fleurs roses au bord de la Seine, au jardin Tino-Rossi', 'Le **jardin Tino-Rossi** au bord de la Seine : le plaid partagé avec un chien se lave avant de retourner au placard.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_5e_Jardin_Tino_Rossi_001.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une puce dans un vieil appartement du 5e, où tout tombe du plafond',
    intro: 'Plâtre, éclats de peinture, sciure, graines tombées d’une jardinière : le sol d’un logement ancien est couvert de petits points qui n’ont rien d’inquiétant. Ces quatre images aident à séparer la poussière du bâtiment et les vrais indices.',
    items: [
      {
        nom: 'Le point qui bouge : l’adulte',
        texte: 'Posez le doigt dessus. Un éclat de bois reste, une puce s’en va. L’insecte est brun foncé, long de **1 à 3 mm**, étroit comme une graine de lin que l’on aurait posée sur la tranche. Il n’a pas d’ailes : une bestiole qui vole vers la fenêtre est autre chose. Parfois, on ne garde que l’impression d’avoir vu quelque chose. Un morceau de ruban adhésif transparent, pressé aussitôt sur le tissu, permet de conserver la preuve et de la photographier.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte : sur une tomette rouge sombre elle passe inaperçue, sur un drap blanc elle saute aux yeux.' },
      },
      {
        nom: 'Le fil clair dans la poussière : la larve',
        texte: 'Elle ressemble à un bout de fil à coudre qui se tortille, blanchâtre, **sans pattes**. On la trouve en grattant un joint de carrelage évidé ou en soulevant un carreau qui sonne creux. Ne la confondez pas avec la larve d’anthrène, brune, trapue et couverte de poils, courante dans les placards à lainages. Dans une population de puces, les larves pèsent environ **35 %** et les œufs **50 %** : l’essentiel est donc encore en préparation quand vous repérez le premier adulte.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce**, pâle et lisse : une larve velue trouvée dans un pull est probablement celle d’un anthrène.' },
      },
      {
        nom: 'La peluche qui résiste : le cocon',
        texte: 'Passez un doigt au pied d’une cloison. La poussière roule ; le cocon, lui, accroche, parce que sa soie est collante et prend la couleur de ce qui l’entoure. Poudre de brique, sable de mortier, fibres de laine : il porte les vêtements de votre appartement. À l’intérieur, une puce achevée peut attendre jusqu’à **douze mois** au frais. Cela explique bien des rentrées universitaires agitées, dans des chambres que tout le monde croyait propres.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** contre une plinthe : dans un logement ancien, ils se déguisent en poussière de plâtre.' },
      },
      {
        nom: 'Le bouton du matin : la piqûre',
        texte: 'Deux, trois, cinq points rouges au-dessus de la chaussette, et l’envie de gratter en plein cours. La puce saute à environ **18 cm** de haut, ce qui désigne le pied et le bas de la jambe. Mais lorsque le matelas est posé par terre, comme dans bien des chambres, tout le corps se retrouve à sa portée et l’indice perd de sa valeur. Le bouton oriente, il ne conclut pas. Si la peau gonfle ou suinte, montrez-la à un médecin ou à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : avec un matelas à même le sol, elles ne se limitent plus aux chevilles.' },
      },
    ],
  },
  local: {
    titre: 'Coupe d’un immeuble du 5e, de la cave voûtée à la soupente : où les puces logent, où elles ne logent pas',
    paras: [
      'Partons d’en bas. L’arrondissement conserve des caves voûtées, et l’imagination fait le reste. Pourtant une cave vide, minérale et froide n’a rien pour nourrir des puces. Elle devient suspecte dans trois cas : un chat y entre par un soupirail, des rongeurs y ont leurs habitudes, ou quelqu’un y a remisé le panier d’un animal disparu. Ouvrez votre box avec une torche et cherchez du tissu. S’il y en a, ne le remontez pas chez vous pour l’examiner au salon. Prenez une photo, refermez, et parlez-nous-en au moment du devis.',
      'Montons aux étages, là où l’on marche sur des **tomettes**. Un carreau de terre cuite n’est pas un problème en soi : il est dur, il se balaie. Ce sont ses bords qui trahissent les années. Le joint s’effrite, une pellicule grise s’accumule, un angle se soulève sous le pied. Une larve n’a pas besoin de plus. Évitez surtout de noyer le sol à la serpillière dans l’espoir de déloger quoi que ce soit : l’eau tasse la poussière dans les creux et retarde le séchage. L’aspiration à sec, joint après joint, prépare bien mieux le **traitement anti-puces**.',
      'Levons les yeux vers les **poutres**. Elles inquiètent, et presque pour rien : les petits trous ronds que l’on y remarque sont l’œuvre d’insectes du bois, jamais celle des puces. Une mezzanine appuyée sur ces solives mérite plus d’attention, à cause du matelas, du tapis et du chat qui y grimpe. Dans un appartement ancien, notre technicien passe donc plus de temps à genoux que sur un escabeau. Signalez-nous tout de même une poutre peinte, un sol fragile ou un décor classé, pour que l’application du produit en tienne compte.',
      'Terminons sous les toits, chez les étudiants. Les 15 à 24 ans sont **11 739** dans l’arrondissement, soit 21,2 % de la population. Une chambre occupée de septembre à juin puis fermée tout l’été connaît un calendrier que les puces supportent très bien : le mouvement s’arrête, les cocons patientent, la clé tourne en septembre et tout repart. Ajoutez le linge que l’on rapporte de chez ses parents, où vit le chien de la famille, et vous tenez deux explications sérieuses avant même d’avoir regardé sous le lit ([logement vide et puces](/blog/puces-retour-de-vacances-logement-vide)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 5e (75005) : la méthode dans un logement ancien',
    etapes: [
      { t: 'Le questionnaire des dates', x: 'Quand la première piqûre est-elle apparue, et que s’était-il passé la semaine d’avant ? Emménagement, rentrée, week-end en famille, livraison d’un fauteuil, garde d’un chat : nous notons la chronologie. Trois photos de la pièce, une du sol de près, et le **devis gratuit** peut être établi. Un appartement se traite **dès 120 € TTC** ; les éléments qui comptent sont listés sur notre page [tarifs puces](/tarifs/puces).' },
      { t: 'La lecture du sol', x: 'Tomettes, parquet, dalle de lino, sisal collé : le technicien identifie chaque revêtement et sonde ses bords. Il soulève un coin de tapis, passe la lampe à ras de terre, examine le tour de la cheminée condamnée et la niche sous la fenêtre. Si un carreau est descellé, il vous demande s’il peut le soulever, car un **traitement** posé tout autour manquerait ce qui se trouve dessous.' },
      { t: 'L’application ciblée', x: 'Joints, plinthes, dessous des meubles et tissus reçoivent un **insecticide professionnel avec régulateur de croissance**. Sur le matelas, le futon ou le fauteuil, la **vapeur sèche** complète le traitement. Nous vous indiquons les surfaces à ne pas laver et le moment où vous pouvez revenir. Livres, instruments et papiers restent à l’écart, rangés avant notre arrivée.' },
      { t: 'Les jours d’après', x: 'Marchez, vivez, aspirez : les vibrations font sortir les retardataires, qui rencontrent un sol traité. Des adultes peuvent émerger pendant environ deux semaines. Si l’activité se maintient au-delà de ce qui est attendu, un second passage est programmé **si besoin**. Vous conservez une attestation, utile auprès d’un propriétaire ou d’un syndic, et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 5e (75005) : cinq cas types, entre rentrée des classes et héritage de famille',
    cas: [
      { t: 'Cas type : la chambre rouverte en septembre', x: 'Dix mètres carrés, trois mois de volets clos. L’étudiante pose son sac, dort bien, puis se réveille le surlendemain avec les jambes marquées. L’occupant du printemps gardait parfois un chat. Inutile de tout jeter : on isole le matelas, on vide le dessous du lit, on écrit au bailleur avec des photos. La chambre est petite et facile à dégager, ce qui joue en sa faveur.' },
      { t: 'Cas type : le linge du dimanche soir', x: 'Il rentre chaque week-end chez ses parents et revient avec une valise de linge propre, posé la veille sur le canapé où dort le labrador. À Paris, aucun animal. Voici une origine qu’on ne trouve qu’en posant la question. Il faut agir aux deux adresses, prévenir la famille, et ranger le linge dans un sac fermé dès la sortie du sèche-linge.' },
      { t: 'Cas type : le tapis hérité', x: 'Un grand tapis de laine sort d’une maison fermée depuis des mois et rejoint un salon à tomettes. Quinze jours plus tard, toute la famille se gratte. Nous examinons l’envers, les franges et le sol sur lequel il est posé. S’il a de la valeur, parlez-en avant : le choix entre vapeur, produit et nettoyage par un spécialiste du tapis se décide avec vous.' },
      { t: 'Cas type : le chat de la cage d’escalier', x: 'Tout l’immeuble le nourrit, personne n’en est responsable. Il dort sur le paillasson du deuxième, puis du quatrième. Deux logements sont piqués, un troisième se tait. Avant de lancer un traitement appartement par appartement, une discussion entre voisins et avec le syndic permet de décider qui conduit l’animal chez le vétérinaire et où nous intervenons.' },
      { t: 'Cas type : l’appartement plein de livres', x: 'Un professeur retraité, des piles jusqu’au plafond, un vieux chat sur le bureau. On ne déplace pas trois mille volumes pour quelques puces. Nous dégageons une bande le long des murs, traitons les passages et les couchages du chat, puis vérifions les pièces secondaires. Les livres eux-mêmes n’hébergent pas de puces ; la poussière qui s’accumule derrière, si.' },
    ],
  },
  quiPaie: {
    titre: 'Étudiant, bailleur, copropriété : à qui revient la facture des puces à Paris 5e ?',
    paras: [
      'Dans l’arrondissement, **57,9 %** des ménages sont locataires et 7,9 % logés gratuitement. La question se pose donc à chaque étage. Le texte de référence est l’article 6 de la loi du 6 juillet 1989 : le logement remis au locataire doit être décent et exempt de toute infestation d’espèces nuisibles et parasites. Des piqûres dès les premières nuits, sans animal, plaident pour une origine antérieure. Photographiez, datez, écrivez. Un message envoyé le troisième jour convainc mieux qu’un souvenir raconté en février.',
      'La situation se renverse si votre propre chat est en cause, ou si vous avez gardé celui d’une amie. Le locataire supporte alors en général la désinsectisation. Pour une chambre louée chez l’habitant ou un logement prêté par un proche, relisez d’abord ce qui a été signé ou convenu, puis cherchez un accord écrit. Un étudiant qui se sent dépassé peut demander un avis gratuit à l’ADIL de Paris ; ses parents, s’ils sont garants, ont intérêt à être prévenus tôt.',
      'Et quand la cause est dans l’escalier ? Paliers, caves et cours appartiennent aux parties communes. C’est au **syndic** d’organiser ce qui s’y passe. Le coût de la désinsectisation de ces espaces fait partie des charges récupérables sur les locataires. Notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les cas litigieux. Si chacun campe sur sa position, un conciliateur de justice peut réunir tout le monde autour d’une table.',
    ],
  },
  faq: [
    { q: 'Les puces peuvent-elles vivre sous des tomettes descellées ?', a: 'Oui, si de la poussière s’y est accumulée. Sous un carreau qui bouge, il fait sombre et rien ne dérange les larves. N’arrachez pas le sol pour autant : aspirez les joints, repérez les carreaux instables avec un morceau de ruban et montrez-les au technicien. Une réparation du scellement pourra suivre, une fois le traitement terminé.' },
    { q: 'Y a-t-il des puces dans les poutres apparentes de mon plafond ?', a: 'Non. Une puce ne vit pas dans le bois et n’a rien à faire au plafond. Les trous et la fine sciure évoquent un insecte xylophage, sujet tout différent. Pour les puces, baissez le regard : tapis, plinthes, dessous du lit et panier de l’animal concentrent l’essentiel des recherches.' },
    { q: 'Ma chambre d’étudiant fait neuf mètres carrés : est-ce plus facile à traiter ?', a: 'Oui sur le plan de la surface, moins sur celui du rangement. Peu de sol, mais tout y est posé. L’enjeu consiste à le libérer : valise fermée sur le lit, chaussures dans un bac, cartons empilés sur le bureau. Une heure de préparation dans une chambre bien dégagée vaut mieux qu’une demi-journée de regrets.' },
    { q: 'Je rentre chez mes parents le week-end, puis-je y rapporter des puces ?', a: 'C’est possible dans les deux sens. Un vêtement laissé par terre ou une couverture partagée avec un animal peuvent transporter des œufs ou un adulte. Tant que le problème n’est pas réglé, mettez vos affaires dans un sac bien clos, lavez-les en arrivant et ne posez pas la valise sur le tapis du salon.' },
    { q: 'Combien faut-il prévoir pour une chambre ou un studio dans le 5e ?', a: 'Le prix débute à **120 € TTC** pour le traitement d’un appartement. Le devis, gratuit, dépend ensuite de l’encombrement, des textiles et de l’étendue réelle. Envoyez des photos du sol et du couchage : elles nous en apprennent plus que la superficie inscrite sur le bail. Les détails sont sur la page [prix du traitement](/tarifs/puces).' },
    { q: 'Mon matelas est posé à même le sol : que dois-je faire ?', a: 'Relevez-le contre un mur chaque matin, dès maintenant, et lavez les draps à 60 °C. Un matelas au sol met le dormeur à hauteur de saut et garde l’humidité dessous. Le jour de l’intervention, laissez les deux faces accessibles. Ensuite, un sommier ou quelques lattes surélevées faciliteront l’aspiration tout au long de l’année.' },
    { q: 'Faut-il prévenir le responsable de mon foyer ou de ma résidence étudiante ?', a: 'Oui, sans délai et par écrit. Un gestionnaire est le seul à savoir si une autre chambre se plaint, qui occupait la vôtre et comment circulent les matelas. N’entamez pas un traitement dans votre coin. Nous pouvons échanger directement avec lui, et l’attestation d’intervention pourra rejoindre le dossier du bâtiment.' },
    { q: 'La cheminée condamnée de ma chambre peut-elle cacher des puces ?', a: 'Le conduit, très peu ; le foyer et son tablier, parfois. On y entrepose des paniers, des bûches décoratives ou des couvertures, et la poussière s’y dépose sans que personne la retire. Videz la niche, aspirez-la et laissez-la ouverte pour l’inspection. Des brindilles tombées d’un nid ou des plumes méritent aussi une photo.' },
    { q: 'Mon chien se gratte après une promenade dans le Quartier latin : est-ce le signe de puces ?', a: 'C’est un signe à vérifier, pas une preuve. Écartez les poils à la base de la queue et peignez-les au-dessus d’un papier humide : des grains sombres qui laissent une auréole rougeâtre sont évocateurs. Le vétérinaire confirmera et choisira le soin adapté. De notre côté, nous regardons le logement si un doute sérieux existe.' },
    { q: 'Puis-je laver mes tomettes juste après le traitement ?', a: 'Non, attendez la consigne du technicien. Le produit agit parce qu’il reste sur la surface et dans les joints ; une serpillière le retirerait. Un passage d’aspirateur, lui, est recommandé dès les jours suivants. En cas de tache alimentaire, nettoyez l’endroit précis avec un chiffon peu mouillé, sans rincer toute la pièce.' },
    { q: 'Comment se débarrasser des puces quand on n’a ni machine à laver ni placard ?', a: 'Procédez par sacs. Un premier pour le linge à laver à 60 °C, un deuxième pour le propre, un troisième pour ce qui ne se lave pas et sera montré au technicien. Fermez-les tous. Sur le trajet de la laverie, rien ne doit rester ouvert, et le sac du linge sale ne sert pas au retour.' },
    { q: 'J’ai sous-loué ma chambre cet été et j’ai des puces à mon retour : est-ce lié ?', a: 'Peut-être, surtout si la personne avait un animal. L’hypothèse d’une présence plus ancienne reste ouverte, car un logement calme laisse les cocons en attente. Demandez-lui franchement, sans accuser, si elle a été piquée. Vérifiez également que cette sous-location était autorisée par votre bail avant d’écrire à votre bailleur.' },
    { q: 'Un meuble de famille venu d’une maison de campagne est-il risqué ?', a: 'Une commode, assez peu ; une bergère rembourrée ou une literie, davantage. Demandez si la maison abritait un chien, un chat ou des rongeurs, et depuis combien de temps elle est fermée. Inspectez le meuble avant de le monter, tiroirs sortis. Le bois nu s’essuie, la garniture demande un examen plus attentif.' },
    { q: 'Pouvez-vous intervenir en soirée dans le 5e, après les cours ou le travail ?', a: 'Oui, nos équipes travaillent en soirée, comme le samedi et le dimanche. Prévoyez simplement où passer le temps nécessaire avant de regagner la pièce. Si votre porte cochère est fermée par un code ou une loge, donnez-nous l’accès au moment de la prise de rendez-vous, avec l’étage et la présence éventuelle d’un ascenseur.' },
    { q: 'Les moutons de poussière de mon escalier peuvent-ils contenir des puces ?', a: 'Rarement, sauf si un animal s’y couche. Une marche balayée et traversée toute la journée n’offre pas le calme qui convient aux larves. Un renfoncement sous la première volée, avec une poussette et un vieux tapis, leur conviendrait mieux. Signalez-le au syndic : l’entretien de cet endroit relève des parties communes.' },
    { q: 'Mon logement a plusieurs siècles : aurai-je des puces toute ma vie ?', a: 'Pas du tout. L’âge du bâtiment ne fabrique pas d’insectes, il leur laisse seulement des cachettes. Une fois l’origine supprimée, le sol traité et l’animal soigné, un appartement ancien redevient paisible comme un neuf. Refaire quelques joints et garder un rythme d’aspiration régulier entretient ce résultat.' },
    { q: 'Quels risques pour la santé de mon chat et de mes enfants ?', a: 'Le principal, chez l’animal, est un ver intestinal : le ténia **Dipylidium caninum**, transmis lorsqu’il avale une puce porteuse. Un enfant peut l’attraper par le même geste, plus rarement. Parlez-en au vétérinaire et au médecin. Les démangeaisons gênent aussi le sommeil, ce qui justifie à soi seul de ne pas laisser traîner.' },
    { q: 'Que valent les bombes à déclencher dans une petite chambre ?', a: 'Pas grand-chose contre ce problème : l’université du Kentucky déconseille les fumigènes pour les puces. Dans une pièce ancienne, le nuage se dépose sur le dessus des choses alors que la vie se passe dessous et dans les creux. Ajoutez le détecteur de fumée du couloir et les voisins à prévenir, et l’idée perd son charme.' },
    { q: 'Au bout de combien de temps dois-je vous rappeler si je vois encore des puces ?', a: 'Quelques insectes durant les premières semaines font partie du déroulement normal. Passé quatre semaines, un nouveau traitement peut se justifier. Tenez un petit relevé : date, pièce, nombre. Et n’attendez pas ce délai si la situation s’aggrave franchement ou si une chambre épargnée est atteinte à son tour.' },
    { q: 'Vous déplacez-vous aussi dans les arrondissements qui touchent le 5e ?', a: 'Oui, au sud comme ailleurs dans la capitale. Notre page [puces à Paris 13e](/puces/paris-13) parle des tours et des petites maisons, celle de [Paris 14e](/puces/paris-14) des chats qui ne sortent pas. La liste complète des pages parisiennes se trouve sur [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P5, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 5e (75005) : ce qu’il faut retenir avant de soulever un carreau',
      points: [
        '**Le bon endroit** : joints, plinthes, tapis, dessous du lit. Ni les poutres, ni les murs.',
        '**Le chiffre qui surprend** : environ 95 % des puces d’un foyer vivent dans l’habitat, 5 % sur l’animal.',
        '**Les origines à explorer** : chat ou chien, chambre restée fermée, linge de famille, tapis ancien, rongeurs.',
        '**Notre part** : le sol et les textiles, avec un insecticide professionnel, un régulateur de croissance et la vapeur sèche.',
        '**La part du vétérinaire** : votre animal, au même moment que le logement.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit à partir de vos photos ([voir les tarifs](/tarifs/puces)).',
        '**Le contact en urgence** : 07 68 07 72 19 ou WhatsApp, sept jours sur sept.',
      ],
    },
    barometre: 'Ces chiffres décrivent soit l’insecte, soit les logements de l’arrondissement ; aucun ne dit combien d’appartements du 5e ont des puces, et nous préférons l’écrire clairement. Notre dossier [tout savoir sur les puces](/blog/puces-tout-savoir) complète la lecture, avec les conseils à suivre avant et après un traitement.',
    interventionNote: 'Cette démarche s’adapte à un sol fragile ou protégé, à condition d’en être informés avant le rendez-vous. Le principe général, valable pour toute l’Île-de-France, figure sur la page [désinsectisation des puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces à Paris 5e : quel outil pour quel matériau ?',
      intro: 'Un appartement ancien est un assemblage : terre cuite ici, chêne là, une moquette collée dans la chambre du fond. Voici comment nous répartissons le travail.',
      items: [
        { t: 'Terre cuite et carreaux de ciment', x: 'La surface se traite vite, les joints non. Le produit est appliqué le long des bords et dans les creux, après aspiration. Les carreaux qui bougent sont repérés un par un.' },
        { t: 'Parquet et plancher large', x: 'Un interstice garde poussière, œufs et larves. Le régulateur de croissance, placé avec l’insecticide, bloque la transformation des jeunes stades que l’aspirateur n’a pas atteints.' },
        { t: 'Moquette, sisal et tapis', x: 'Ces fibres épaisses retiennent les larves. Nous traitons les deux faces quand c’est possible, et la zone de sol que le tapis recouvrait.' },
        { t: 'Matelas, futon et fauteuil', x: 'La vapeur sèche pénètre le tissu sans le tremper. Elle rend service dans une pièce où l’on doit dormir le soir venu, une fois passé le temps d’attente indiqué.' },
        { t: 'Machine à 60 °C et sac clos', x: 'C’est votre contribution, et elle pèse lourd. Draps, plaids et housses y passent ; le contenu de l’aspirateur quitte l’immeuble sans attendre le jour des poubelles.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier un vieil appartement à notre société de désinsectisation',
      items: [
        { t: 'Nous ne dramatisons pas l’ancien', x: 'Un plancher de guingois n’est pas une infestation. Nous traitons ce qui est atteint et vous disons ce qui ne l’est pas.' },
        { t: 'Le prix vient avant la visite', x: 'Des photos nettes suffisent généralement pour établir le devis. Vous savez à quoi vous engagez votre budget d’étudiant ou de famille.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des insecticides professionnels. Le vôtre vous explique où il applique le produit et pourquoi.' },
        { t: 'L’enquête sur l’origine', x: 'Sans animal, une infestation a toujours une histoire. Nous la cherchons dans les dates, les objets et les lieux partagés.' },
        { t: 'La discrétion', x: 'Vous pouvez demander un véhicule banalisé. Dans une rue étroite où chacun se connaît, le détail a son importance.' },
        { t: 'Une trace écrite', x: 'L’attestation mentionne l’intervention. Elle accompagne votre garantie d’un an et vos échanges avec le bailleur.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage dans le 5e : préparer une chambre mansardée ou un salon à tomettes',
      faire: [
        '**Vider** la soupente et le dessous du lit, puis poser les affaires en hauteur ou dans des bacs fermés.',
        '**Aspirer** à sec les joints, les plinthes et les replis du matelas, et sortir le sac aussitôt.',
        '**Repérer** au ruban adhésif les carreaux qui sonnent creux et les lames qui se soulèvent.',
        '**Protéger** livres, partitions et ordinateur dans une caisse posée sur une table.',
        '**Appeler** le vétérinaire si un animal vit là ou vient en visite, pour coordonner les soins.',
      ],
      eviter: [
        'Laver le sol à grande eau la veille : les joints **humides** se traitent mal.',
        'Descendre un matelas dans la **cour** ou sur le trottoir sans l’avoir emballé.',
        'Demander l’hospitalité à un ami avec un **sac de vêtements** non lavés.',
        'Décoller soi-même une **moquette** ancienne : sa colle et sa poussière posent d’autres questions.',
        'Acheter une **bombe insecticide** pour patienter : elle peut fausser l’inspection sans traiter le fond.',
      ],
      note: 'Bestiole velue, bestiole plate ou bestiole sauteuse ? Le guide [identifier un nuisible](/identifier-nuisible) vous aide à choisir la bonne page avant de nous écrire.',
    },
    tarifsIntro: 'Une chambre sous les toits presque nue peut demander moins de travail qu’un deux-pièces rempli de tapis. C’est pourquoi nous regardons vos photos avant de chiffrer : type de sol, nombre de couchages, quantité de tissu, animal présent ou non. Le devis est gratuit, et vous connaissez le prix du traitement avant de fixer une date.',
    garantie: {
      titre: 'Après le traitement à Paris 5e : une chambre calme, puis une rentrée sereine',
      paras: [
        'Un logement ancien peut rester frais longtemps, et la fraîcheur allonge l’attente dans les cocons. Attendez-vous donc à quelques sorties isolées après le traitement, sans en tirer de conclusion trop rapide. Le bon indicateur est la tendance. Si les piqûres s’espacent, laissez le traitement travailler et gardez le même rythme d’aspiration.',
        'La **garantie** court pendant un an. En cas de reprise, appelez-nous avec les dates et le nom des pièces atteintes. Nous chercherons ce qui a changé : nouveau colocataire, animal en pension chez vous, meuble arrivé, retour d’un séjour. Selon ce que montre l’examen, le technicien repasse sur les zones encore actives.',
      ],
    },
    pros: {
      titre: 'Hôtels, foyers, commerces et bureaux de Paris 5e : des puces signalées dans un lieu qui reçoit',
      intro: 'L’Insee recense **83 hôtels** et 3 091 chambres dans l’arrondissement, auxquels s’ajoutent boutiques, bureaux et foyers. Ici, tout se règle sur devis, avec un horaire discuté selon votre activité.',
      items: [
        { t: 'Hôtels', x: 'Une chambre au sol ancien, avec tapis et tentures, se neutralise puis s’inspecte. Nous vérifions d’abord l’identité de l’insecte, car le client qui dit « punaise » a parfois vu une puce, et inversement.' },
        { t: 'Foyers et chambres meublées', x: 'Le gestionnaire nous indique les chambres concernées et les mouvements récents de literie. Le traitement porte sur celles qui sont touchées, et sur leurs voisines si l’inspection le justifie.' },
        { t: 'Librairies et boutiques', x: 'Un chat dans la vitrine plaît aux passants. S’il a des puces, le traitement de la réserve et du coin lecture se fait hors ouverture, après mise à l’abri de la marchandise.' },
        { t: 'Syndics d’immeubles anciens', x: 'Cave, cour, renfoncement d’escalier : nous examinons les endroits désignés et remettons une attestation à joindre au dossier de la copropriété.' },
      ],
    },
    prevention: {
      titre: 'Vivre avec de vieux sols sans revoir de puces : cinq réflexes',
      items: [
        { t: 'Refaire les joints qui s’effritent', x: 'Un joint plein ne garde ni poussière ni larves. Commencez par le pourtour du lit et le passage vers la cuisine, avec l’accord du bailleur si vous louez.' },
        { t: 'Vider la chambre avant l’été', x: 'Avant deux mois d’absence, lavez, aspirez et emportez les textiles. Une pièce rendue nette en juin se retrouve plus facilement nette en septembre.' },
        { t: 'Trier le linge qui voyage', x: 'Vêtements et draps circulent entre deux maisons dans un sac fermé. Celui qui a touché le panier du chien repasse par la machine.' },
        { t: 'Interroger l’objet ancien', x: 'D’où vient ce tapis, qui dormait dessus ? La réponse décide s’il entre tout de suite, après lavage, ou pas du tout.' },
        { t: 'Garder le rendez-vous du vétérinaire', x: 'La protection de l’animal se renouvelle selon ses conseils. Un oubli d’un trimestre peut suffire à relancer le cycle dans les joints.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 5e (75005) : une veille d’examen, un bébé qui dort, une visite dimanche',
      paras: [
        'Il y a des semaines où les puces tombent plus mal que d’autres. Dites-nous ce qui presse vraiment : une **urgence** se traite mieux quand on en connaît la raison. Nous répondons au **07 68 07 72 19** et sur WhatsApp tous les jours, y compris en soirée, et cherchons un créneau compatible avec la préparation de la pièce.',
        'En attendant, éloignez le lit du mur, faites tomber les draps en machine et passez l’aspirateur dans les joints. Dormir ailleurs est tentant, mais laissez alors vos vêtements sur place. L’**exterminateur** s’occupe des insectes ; une fièvre, un gonflement important ou un malaise relèvent d’un médecin.',
      ],
    },
    mairieNote: 'La mairie du 5e peut vous orienter vers les services de la Ville, mais la désinsectisation d’une chambre ou d’un appartement reste une affaire privée, entre l’occupant et le propriétaire. Pour un escalier ou une cave, écrivez au syndic. Des rats aperçus sur un quai ou dans un square se signalent avec l’application DansMaRue.',
  },
}

export default fiche
