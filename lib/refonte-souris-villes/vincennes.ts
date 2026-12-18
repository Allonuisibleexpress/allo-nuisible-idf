import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Vincennes : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/vincennes.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94080', 'Vincennes')
const WIKI = wiki('Vincennes', 'densité, quartiers, logement, château, jardins sur le RER A, place Diderot, transports, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Deuxième commune la plus dense de France, Vincennes pose ses appartements sur des caves voûtées qui se touchent d’un immeuble à l’autre, entre le marché de la place Diderot, les jardins bâtis sur le RER A et les douves du château. La souris y voyage sans jamais sortir dans la rue. Nous retrouvons son nid, la capturons, puis fermons ses trous de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Vincennes (94300) : la deuxième ville la plus dense de France, vue par une souris',
    paras: [
      'Vincennes loge **48 193 habitants** sur **1,90 km²**, soit plus de **25 000 habitants au km²** (Insee) ; Wikipédia la classe deuxième commune la plus densément peuplée du pays, juste derrière Levallois-Perret. Le logement raconte la même histoire : **93,7 % d’appartements** et à peine **4,8 % de maisons**. Pour une souris domestique, une telle ville ressemble à un seul grand bâtiment. Caves contiguës, cours intérieures, colonnes d’eau, planchers anciens et locaux à poubelles forment un réseau presque continu, du **bois de Vincennes** au sud jusqu’à la limite de Montreuil au nord.',
      'Ce réseau lui convient d’autant mieux qu’elle se déplace peu. L’université de Californie estime qu’elle reste en général dans un rayon de **9 mètres** autour de son nid, et qu’un trou d’environ **6 mm** lui suffit pour changer de pièce. À Vincennes, ces 9 mètres franchissent sans peine une cloison mitoyenne ou un plancher : la souris aperçue derrière votre four peut très bien dormir chez le voisin du dessous. Notre **société de dératisation** commence donc par reconstituer le trajet de l’animal, avant de poser le moindre piège.',
      'Nos techniciens **Certibiocide** rejoignent Vincennes depuis notre base de **Saint-Maurice** en traversant le bois, chaque jour de la semaine, en soirée comme le dimanche. Si les crottes sont grosses et les dégâts plus lourds, il s’agit sans doute d’un rat : la [dératisation à Vincennes](/deratisation/vincennes) traite ce cas. Un chien qui se gratte relève plutôt des [puces à Vincennes](/puces/vincennes), et un logement saturé d’objets, où les souris nichent entre les piles, se dégage parfois d’abord par un [nettoyage Diogène à Vincennes](/nettoyage-diogene/vincennes).',
    ],
  },
  chiffres: [
    { valeur: '25 319 hab/km²', texte: 'à Vincennes selon les données Insee : un tissu urbain parmi les plus serrés du pays, où caves, cours et colonnes techniques passent d’un immeuble au suivant sans interruption.', source: GEO },
    { valeur: '93,7 %', texte: 'C’est la part des appartements dans le parc vincennois, selon Wikipédia : ici, la souris voyage par les parties communes et les planchers bien plus que par les jardins.', source: WIKI },
    { valeur: '6 mm', texte: 'd’ouverture et une souris domestique entre, selon l’université de Californie : le jour qui entoure un tuyau de radiateur dans un immeuble ancien lui suffit largement.', source: UC_IPM_SOURIS },
    { valeur: '40', texte: 'sorties quotidiennes au maximum pour une souris, avec un pic juste avant le lever du jour et au crépuscule (université du Nebraska) : c’est le soir que l’on entend gratter derrière les plinthes.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Vincennes : des douves du château au marché Diderot, cinq terrains à part',
    intro: 'Wikipédia découpe la commune en **sept quartiers** : Domaine du bois, Diderot, Centre-ville, Sorano, République, Vignerons et Saint-Louis. Pour suivre une souris, nous les regroupons en cinq ensembles qui n’offrent ni les mêmes abris ni les mêmes portes d’entrée.',
    zones: [
      {
        nom: 'Domaine du bois : le château, les douves et la lisière',
        texte: 'Côté sud, les immeubles s’arrêtent au pied du **château de Vincennes**, longtemps demeure royale, et du **bois**, propriété de la Ville de Paris. Lierre, talus, pelouses des douves : la souris trouve là un couvert végétal collé aux résidences. Dehors, elle vit moins d’un an, contre deux à trois ans à l’abri (Wikipédia) ; les **soupiraux** et les grilles de caves en lisière l’intéressent donc dès que les nuits fraîchissent. Nous vérifions ces grilles une par une.',
        photo: photoVille('vincennes', 'douve-du-donjon.jpg', 'L’angle de la douve au pied du donjon de Vincennes, couvert de lierre', 'La **douve du donjon**, envahie de lierre : un couvert idéal pour une souris, à quelques dizaines de mètres des caves du Domaine du bois.', 'Chatsam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Vincennes_-_douve_donjon_1.JPG'),
      },
      {
        nom: 'Centre-ville : la rue de Fontenay et l’ancienne Pissotte',
        texte: 'La **rue de Fontenay** occupe le site de l’ancien **hameau de la Pissotte**, qui s’était formé au pied de la basse-cour aménagée en 1373 pour loger les domestiques du château. Autour de la mairie s’alignent aujourd’hui des immeubles anciens, des rez-de-chaussée commerçants et des caves reprises maintes fois au fil des siècles. Chaque reprise de maçonnerie laisse des joints creux, des fourreaux de câbles et des traversées de tuyaux mal refermées : de quoi offrir à la souris des dizaines d’entrées. Dans les boutiques de la rue, nous travaillons rideau baissé.',
        photo: photoVille('vincennes', 'rue-de-fontenay.jpg', 'Immeubles et commerces le long de la rue de Fontenay à Vincennes', 'La **rue de Fontenay** : sous les commerces du rez-de-chaussée, des caves anciennes dont chaque joint creusé peut laisser passer une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Fontenay_-_Vincennes_(FR94)_-_2021-04-22_-_1.jpg'),
      },
      {
        nom: 'Quartier Diderot : une place, un marché',
        texte: 'Le « Projet de ville » engagé par la commune en 2011 a transformé la **place Diderot** en zone 30 pensée pour le **marché** et la vie du quartier. Un marché, pour une souris, ce sont des cagettes, des cartons, des miettes de pain ou de fromage coincées entre les dalles, puis les réserves des commerces de bouche tout autour. Elle n’a même pas besoin d’eau : l’université de Californie précise que l’humidité de sa nourriture lui suffit. Les arrière-boutiques qui donnent sur la place se protègent avec des postes numérotés et un registre ; nous examinons de près les seuils des portes de service.',
        photo: photoVille('vincennes', 'place-diderot.jpg', 'Les structures métalliques du marché sur la place Diderot, à Vincennes', 'Sous les **structures du marché Diderot** : cagettes et cartons des jours de vente attirent les souris vers les réserves voisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Diderot_-_Vincennes_(FR94)_-_2021-01-22_-_2.jpg'),
      },
      {
        nom: 'Les jardins bâtis sur le RER A : Levant, Midi et Couchant',
        texte: 'De 2004 à 2006, une couverture a été posée sur les voies du **RER A** pour atténuer le bruit, et trois jardins y ont vu le jour : le **Levant**, à l’ouest du pont de la Pépinière, le **Midi**, à l’est du cours Marigny, et le **Couchant**, à l’ouest du pont de l’avenue de la République. Massifs, haies et paillage forment un bon terrain de nidification au pied des immeubles riverains. Une souris installée dans un massif finit par chercher la tiédeur d’un hall ou d’une cave : bas de porte, grille de ventilation, gaine de câbles.',
        photo: photoVille('vincennes', 'jardin-du-levant.jpg', 'Une allée éclairée du jardin du Levant à Vincennes, le soir', 'Le **jardin du Levant**, à la nuit tombée : l’heure où la souris sort le plus, entre les massifs et les halls des immeubles riverains.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Levant_-_Vincennes_(FR94)_-_2021-12-17_-_1.jpg'),
      },
      {
        nom: 'Saint-Louis, Vignerons, République et Sorano : les rues d’immeubles',
        texte: 'Ces quatre quartiers résidentiels alignent des **immeubles anciens**, des constructions plus récentes et de rares maisons avec cour. C’est là que se présente le cas le plus courant : la souris dans la cuisine d’un appartement. Elle chemine dans l’épaisseur des **planchers**, le long des colonnes d’eau et derrière les plinthes, puis débouche par le jour qui entoure l’évacuation de l’évier. Nous inspectons le logement puis, avec l’accord du syndic, la cave et le local à poubelles.',
        photo: photoVille('vincennes', 'jardin-exotique.jpg', 'L’aire de jeux, les palmiers et les bancs du jardin exotique de Vincennes entourés de résidences', 'Le **jardin exotique**, cerné de résidences : goûters oubliés et corbeilles pleines nourrissent les souris qui logent dans les caves alentour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Exotique_-_Vincennes_(FR94)_-_2021-01-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Vincennes : la reconnaître, elle et ses traces, en 4 photos',
    intro: 'Dans un appartement vincennois, on croise rarement la souris en plein jour. On découvre plutôt ses traces, un matin, au fond d’un tiroir ou derrière la poubelle. Comparez avec les quatre photos ci-dessous, puis envoyez-nous la vôtre sur WhatsApp : nous vous dirons s’il s’agit d’une souris ou d’un rat.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Elle mesure au total **13 à 18 cm**, dont **7,5 à 10 cm** pour la seule queue (université de Californie), et pèse de **11 à 30 g** (Wikipédia). Elle saute à **environ 25 cm** de hauteur (université du Nebraska). Plus gros ? Une photo tranche entre [rat et souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : c’est elle qui longe la plinthe le soir, dans un appartement de la rue de Fontenay comme dans une résidence du Domaine du bois.' },
      },
      {
        nom: 'Les crottes, l’indice à chercher en premier',
        texte: 'Longues de **3 à 6 mm**, elles s’alignent le long des murs, sous l’évier, au fond du placard à épices : l’université du Nebraska en compte **50 à 75 par jour** et par souris. Ne les balayez pas. Santé publique France range la souris parmi les rongeurs qui entretiennent la **leptospirose**, et l’université de Californie cite en plus **salmonellose** et **chorioméningite lymphocytaire**. Pour les distinguer de celles d’un rat : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes de souris** et deux pièces : la bonne échelle pour la photo que vous nous enverrez depuis Vincennes.' },
      },
      {
        nom: 'La réserve pillée et le nid',
        texte: 'Paquet de riz entamé par un coin, sachets de biscuits troués, copeaux de carton : quand une **odeur musquée** s’échappe du placard en plus, l’animal y a ses habitudes. Il garnit son nid de fibres déchiquetées, papier, isolant ou tissu, et le cache derrière le tiroir du bas, dans un doublage de mur ou entre deux cartons à la cave ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** semé de crottes : à Vincennes, nous vérifions dans la foulée l’arrière du lave-vaisselle et du réfrigérateur.' },
      },
      {
        nom: 'Les passages par les fentes',
        texte: 'Une fente de **6 mm** suffit : jour autour d’un tuyau de radiateur, gaine électrique qui traverse un plancher, grille de soupirail tordue, joint creusé dans le mur d’une cave voûtée. L’université du Nebraska conseille de fermer ces ouvertures au **treillis de cuivre**, à la **fibre d’inox**, au **grillage à mailles de 6 mm** ou au **mortier** ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris glissée dans une fente** entre mur et pierre : dans les caves anciennes de Vincennes, chaque joint abîmé peut devenir une porte.' },
      },
    ],
  },
  local: {
    titre: 'Vincennes côté souris : caves partagées, logements vides, hiver et commerces',
    paras: [
      'Sous Vincennes court un second étage que personne ne voit : les **caves**. Dans une ville bâtie aussi serré, elles se touchent d’un immeuble à l’autre, séparées par des murs anciens percés pour des canalisations ou des câbles. Une souris peut ainsi visiter plusieurs adresses sans mettre le nez dans la rue. C’est pourquoi un traitement limité à un seul logement donne ici des résultats fragiles : sans contrôle des parties communes, une autre souris reprend le même chemin quelques semaines plus tard.',
      'Le parc compte aussi **6,5 % de logements vacants** (Wikipédia). Un appartement inoccupé pendant des mois offre un lieu calme, sans piège ni chat, où une souris s’installe avant de passer chez les voisins. Or une femelle peut mettre bas 5 à 10 fois dans l’année, environ 5 ou 6 petits à chaque fois ; la gestation dure 18 à 21 jours et les jeunes se reproduisent à leur tour vers 5 ou 6 semaines, selon l’université de Californie. Si vos souris semblent arriver d’un logement vide, signalez-le au syndic : c’est par là que le traitement doit commencer.',
      'Météo-France classe le climat local en océanique altéré, avec un hiver froid (Wikipédia) : la souris recherche alors tout ce qui reste tiède, chaufferies, cuisines, gaines de chauffage. Et dans une ville qui fête chaque juin **le pain et la boucherie**, boulangeries, boucheries et restaurants ont intérêt à fermer leurs déchets.',
      'Vincennes est enfin un carrefour : la **ligne 1** y dessert Saint-Mandé, Bérault et son terminus, Château de Vincennes ; s’y ajoutent la **gare du RER A** et un faisceau de lignes de bus au terminus du métro. Ce trafic va de pair avec des livraisons quotidiennes. Un carton oublié une nuit dans une réserve fait un abri tout prêt : déballez sans attendre et sortez les emballages chaque soir.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Vincennes (94300) : notre intervention en 4 temps',
    etapes: [
      { t: 'Le devis sur photo', x: 'Envoyez par WhatsApp la photo des crottes posées près d’une pièce, ou téléphonez au **07 68 07 72 19**. Nous confirmons qu’il s’agit bien d’une souris et non d’un rat ; un appartement vincennois se traite **dès 120 € TTC**, un commerce, une maison ou des parties communes sur devis ([tarifs de la dératisation](/tarifs/deratisation)).' },
      { t: 'L’enquête, de la cuisine à la cave', x: 'Premier arrêt : la cuisine, puis la salle de bains. Dessous d’évier, coffrages, plinthes, arrière de l’électroménager : le technicien remonte la piste des crottes jusqu’au nid, puis descend si possible à la cave, dans la cour et au local à poubelles, avec l’accord du syndic. Chaque ouverture de 6 mm ou plus est notée.' },
      { t: 'Le dispositif de capture', x: 'Pièges mécaniques ou connectés posés **par paires**, à **3 mètres** d’écart au plus le long des trajets (université de Californie), plaques engluées posées contre les murs sur les passages, ainsi que des **postes d’appâtage verrouillés**, chargés d’un produit biocide réservé aux professionnels. Sans aucun raticide, c’est le [piège multicapture Ekomille](/services/deratisation-ecologique) qui travaille.' },
      { t: 'Le rebouchage, puis le contrôle', x: 'Quand les captures cessent, nous fermons les passages relevés au mortier, à la fibre d’inox, au treillis ou au grillage fin selon le support. Nous revenons ensuite contrôler, avec un second passage si besoin ou selon les termes du devis. Vous recevez une attestation, utile au syndic, au bailleur ou à l’inspecteur d’hygiène, et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Vincennes (94300) : les cinq demandes qui reviennent',
    cas: [
      { t: 'La cuisine d’un appartement ancien', x: 'Crottes dans le tiroir à couverts, grattements le soir derrière une plinthe : le nid se loge en général dans un doublage, au fond du meuble sous l’évier ou derrière le coffrage qui cache les tuyaux. Nous traitons l’appartement, refermons le pourtour des canalisations et indiquons par écrit au syndic si la souris semble monter de la cave ou de la gaine.' },
      { t: 'La cave voûtée d’une copropriété', x: 'Cartons humides, vieux meubles, sacs de linge : une cave encombrée fournit tout le nécessaire pour un nid. Nous y plaçons des postes verrouillés, chacun avec son numéro, contrôlés au fil des visites, et nous grillageons les soupiraux. Si les crottes dépassent nettement le centimètre, c’est un rat : voyez la [dératisation à Vincennes](/deratisation/vincennes).' },
      { t: 'Un commerce de bouche près de la place Diderot', x: 'Boulangerie, boucherie, primeur ou restaurant : selon le règlement (CE) 852/2004, toute entreprise du secteur alimentaire doit disposer de procédures contre les nuisibles. Nous installons un dispositif numéroté, tenons le registre des contrôles et remettons une attestation lisible par l’inspecteur, le tout boutique fermée.' },
      { t: 'Un appartement voisin d’un logement vide', x: 'Les souris arrivent par le mur mitoyen ou le plancher alors que votre logement est tenu. Nous traitons chez vous, localisons le point de passage et vous aidons à rédiger la demande au syndic, pour que le logement inoccupé soit visité à son tour.' },
      { t: 'Des fils rongés derrière un meuble ou dans un placard technique', x: 'Gaines entaillées, petites crottes près de la box internet : selon l’université de Californie, une souris qui ronge des fils électriques peut provoquer un incendie. Nous posons les pièges sur le trajet, refermons le passage des câbles et vous signalons ce qu’un électricien devrait vérifier.' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans un immeuble de Vincennes : locataire, propriétaire ou copropriété, qui paie ?',
    paras: [
      'À Vincennes, près de la moitié des résidences principales sont occupées par leur propriétaire (**48,1 %**, Wikipédia) ; les autres sont louées. Si vous êtes locataire, la loi du 6 juillet 1989 (article 6) tranche : le bailleur doit fournir un logement où l’on ne trouve aucune infestation de nuisibles ni de parasites. Service-public.fr ajoute qu’un logement décent n’héberge pas d’animaux nuisibles. Des souris présentes dès l’entrée dans les lieux justifient une demande écrite au propriétaire, photos datées à l’appui.',
      'Le sous-sol, la cour, le local à poubelles et les gaines appartiennent aux **parties communes**. C’est donc au syndic de commander le traitement, et service-public.fr classe cette dépense parmi les charges récupérables. Dans une ville où les caves communiquent, traiter un appartement sans traiter le sous-sol ne règle que la moitié du problème : prévenez le syndic et vos voisins de palier en même temps.',
      'Commerçant, vous répondez de votre local et de votre réserve ; propriétaire occupant, de votre appartement. Le document que nous remettons liste les entrées repérées et chaque pièce traitée, de quoi appuyer une demande en assemblée générale. Toutes les règles sont expliquées ici : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’intervention contre les souris dans un appartement de Vincennes ?', a: '**Dès 120 € TTC** pour un appartement. Pour une boutique, une maison avec cour ou les caves d’une copropriété, comptez sur un devis gratuit, établi d’après vos photos ou une visite et connu avant le traitement ([tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris dans la chambre d’un enfant un dimanche soir à Vincennes : venez-vous en urgence ?', a: 'Oui. Notre équipe tourne tous les jours de la semaine, dimanche et soirées compris. Expliquez-nous par téléphone ou sur WhatsApp ce que vous voyez : un créneau et un prix vous sont proposés aussitôt. En attendant, fermez la porte de la chambre.' },
    { q: 'Mon immeuble donne sur le bois de Vincennes : les souris viennent-elles du bois ?', a: 'Certaines, oui : talus, lierre et pelouses abritent des rongeurs, et les immeubles en lisière sont les premiers visités par ceux qui cherchent un abri chauffé. Mais une souris installée dans votre cave peut tout aussi bien venir de l’immeuble voisin. Nous contrôlons les soupiraux côté bois avant le traitement des passages intérieurs. Pour le bois lui-même, l’interlocuteur est la Ville de Paris.' },
    { q: 'Les caves de mon immeuble communiquent avec celles du voisin : faut-il traiter les deux ?', a: 'Idéalement, oui. Une souris ignore les limites de copropriété et franchit un mur percé de 6 mm. Nous traitons votre sous-sol, refermons les percements accessibles et remettons au syndic un constat écrit qu’il peut transmettre à l’immeuble voisin pour coordonner les deux traitements.' },
    { q: 'J’habite au bord du jardin du Levant, du Midi ou du Couchant : est-ce plus exposé ?', a: 'Ces jardins posés sur la couverture du RER A offrent massifs, haies et paillage au pied des façades : une souris peut y nicher à la belle saison et chercher un hall ou une cave quand il fait froid. Vérifiez que les bas de portes et les grilles de ventilation du rez-de-chaussée sont jointifs ; s’il y a des traces à l’intérieur, nous intervenons.' },
    { q: 'Je tiens un commerce de bouche près du marché de la place Diderot : que dois-je prévoir ?', a: 'En tant qu’exploitant alimentaire, vous devez appliquer des procédures contre les nuisibles (règlement CE 852/2004) : postes numérotés, contrôles réguliers, registre et attestation à montrer lors d’une inspection. Les jours de marché, cagettes et cartons s’accumulent : sortez-les dès la fermeture. Nos visites se calent sur vos horaires, boutique fermée.' },
    { q: 'J’habite un immeuble ancien de la rue de Fontenay : par où la souris entre-t-elle ?', a: 'Par le bâti lui-même : planchers anciens, coffrages de colonnes, pourtour des tuyaux de chauffage, plinthes décollées. Les reprises successives des vieux immeubles laissent des vides que la souris emprunte. Nous cherchons ces ouvertures à la lampe, puis les refermons une fois les captures terminées.' },
    { q: 'Un logement vide au-dessus de chez moi semble m’envoyer des souris : que faire ?', a: 'Écrivez au syndic en joignant vos photos : il peut joindre le propriétaire et organiser une visite. Chez vous, nous traitons et refermons les passages par le plafond, les colonnes et les plinthes. Si le logement vide n’est jamais contrôlé, une nouvelle souris risque de reprendre le même chemin.' },
    { q: 'Je loue un studio meublé à Vincennes et mon locataire signale des souris : qui doit agir ?', a: 'Vous, en principe : la loi du 6 juillet 1989 vous oblige à louer un logement sans nuisibles. Faites intervenir un professionnel, gardez l’attestation et vérifiez avec le syndic que la cave et la gaine de l’immeuble sont traitées, sans quoi les souris reviendront chez votre locataire.' },
    { q: 'Des souris dans un cabinet médical ou un bureau du Centre-ville : intervenez-vous hors des horaires ?', a: 'Oui, tôt le matin, le soir ou le week-end, pour ne gêner ni l’activité ni les patients. Faux plafonds, goulottes et kitchenette sont inspectés, les pièges posés hors de portée, et un compte rendu écrit vous est remis.' },
    { q: 'Une souris peut-elle tenir dans ma cave sans aucun point d’eau ?', a: 'Oui : selon l’université de Californie, l’eau de sa nourriture lui suffit, une cave sèche ne protège donc de rien. Ce qui compte : n’y laisser rien de comestible (croquettes, graines, conserves abîmées) et ranger cartons et textiles dans des bacs fermés.' },
    { q: 'Puis-je relâcher dans le bois de Vincennes une souris capturée vivante ?', a: 'Mieux vaut pas : d’après l’université de Californie, une souris lâchée à 800 mètres environ sait revenir, et le bois touche les immeubles du Domaine du bois. Un piège vivant n’a d’intérêt que si vous fermez les trous aussitôt après la capture.' },
    { q: 'Faut-il vraiment poser les pièges par deux ?', a: 'C’est la recommandation de l’université de Californie : deux pièges côte à côte, espacés de 3 mètres au plus le long des murs où passe la souris. Un piège isolé posé au milieu de la cuisine n’a guère de chances de fonctionner ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Comment désinfecter un placard plein de crottes de souris ?', a: 'Aérez 30 minutes, enfilez des gants, pulvérisez un mélange d’eau de Javel et d’eau (1 pour 9), laissez agir 5 minutes, puis essuyez avec un essuie-tout que vous enfermez dans un sac. Les centres américains de contrôle des maladies déconseillent de balayer ou d’aspirer à sec ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Combien de souris y a-t-il quand on n’en voit qu’une ?', a: 'Impossible à dire sans inspection. L’université du Nebraska note jusqu’à 40 sorties quotidiennes par souris, et une femelle a 5 à 10 portées par an (université de Californie) : l’animal croisé dans le couloir peut appartenir à un groupe déjà installé.' },
    { q: 'Le boîtier à ultrasons acheté en magasin peut-il suffire ?', a: 'Non. Selon l’université de Californie, ces appareils n’apportent qu’un bénéfice très limité ([notre article sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). Un boîtier branché dans la prise ne remplace ni la recherche du nid, ni les pièges, ni le rebouchage des passages.' },
    { q: 'Combien de temps dure le traitement contre les souris ?', a: 'Les premières captures arrivent en général vite ; l’appât des postes sécurisés, lui, met plusieurs jours à agir (université de Californie). Nous revenons contrôler, puis effectuons un second passage si besoin ou selon le devis. La durée réelle dépend du nombre de souris, de l’accès aux caves et du rebouchage.' },
    { q: 'Je n’ai jamais vu de souris mais j’entends gratter au plafond : que faire ?', a: 'Notez l’heure : la souris s’active surtout à l’approche de l’aube et dans la soirée (université du Nebraska). Des bruits à ces moments, de petites crottes sur le haut des placards ou une odeur musquée orientent vers elle. Envoyez-nous ce que vous avez constaté ; un piège de surveillance contre le mur lève le doute en quelques nuits.' },
    { q: 'Intervenez-vous dans les communes qui touchent Vincennes ?', a: 'Oui : à [Saint-Mandé](/souris/saint-mande), à [Fontenay-sous-Bois](/souris/fontenay-sous-bois) et dans le [12e arrondissement de Paris](/souris/paris-12), auquel appartient le bois, ainsi que dans le reste de [Paris](/souris/paris) et partout dans le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que couvre la garantie d’un an et comment obtenir un devis ?', a: 'Si des souris réapparaissent dans l’année dans les lieux traités, nous repassons, trouvons la faille et refaisons le traitement. Pour le devis gratuit, un appel au **07 68 07 72 19** suffit, ou une photo envoyée par WhatsApp. Sur demande, nous venons en véhicule banalisé, pour rester discrets devant l’immeuble.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Vincennes (94300) : sept choses à savoir',
      points: [
        '**Le traitement d’un appartement : dès 120 € TTC** ; boutique, maison et caves de copropriété sur devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**Neuf logements sur dix ou presque** sont des appartements : la souris passe de l’un à l’autre par les caves et les planchers.',
        '**Un trou de 6 mm** lui ouvre la porte ; nous refermons chaque passage après les captures.',
        '**Son nid se trouve à quelques mètres**, rarement au-delà de 9 m du lieu où vous la voyez.',
        '**Le sous-sol et le local à poubelles** se traitent à la demande du syndic : écrivez-lui.',
        '**Pièges par paires, plaques, postes verrouillés**, ou piège Ekomille sans raticide.',
        '**Tous les jours, soirs et week-ends compris**, avec des techniciens Certibiocide, une attestation et une garantie d’un an.',
      ],
    },
    barometre: 'Aucun chiffre de cette page n’est inventé : chacun renvoie à une source publique, université de Californie ou du Nebraska, Santé publique France, Insee ou Wikipédia. Pour nos méthodes en détail : [les souris en Île-de-France](/services/souris).',
    interventionNote: 'Pour voir une vraie capture : [le récit d’un chantier souris à la plaque engluée, à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et pour comprendre d’où viennent les souris d’un vieil immeuble : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
    methodes: {
      titre: 'Contre les souris à Vincennes : quel traitement pour quel lieu ?',
      intro: 'Une cave voûtée, une arrière-boutique de la place Diderot et une cuisine au quatrième étage n’appellent pas le même dispositif. Voici ce que nous utilisons pour l’élimination des souris à Vincennes.',
      items: [
        { t: 'Les pièges mécaniques et connectés', x: 'Toujours en binôme sur les trajets, jamais à plus de 3 m l’un de l’autre. La version connectée prévient dès qu’une souris est prise, ce qui évite de descendre chaque jour à la cave.' },
        { t: 'Les plaques engluées', x: 'Posées à plat contre la plinthe, sur la route de l’animal, et vérifiées à chaque passage ; jamais là où un enfant ou un animal peut les atteindre.' },
        { t: 'Les postes d’appâtage sécurisés', x: 'Des boîtes verrouillées qui renferment un biocide professionnel, mises en place par un technicien **Certibiocide**. Comptez plusieurs jours avant que l’appât agisse : un bon choix pour les caves et les locaux à poubelles.' },
        { t: 'Le piège multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) fonctionne sans le moindre raticide. Une option pour une crèche, une école ou une famille avec chat.' },
        { t: 'Le rebouchage des passages', x: 'La dernière étape et la plus durable : mortier, fibre d’inox, treillis de cuivre ou grillage de 6 mm, les matériaux conseillés par l’université du Nebraska.' },
      ],
    },
    pourquoi: {
      titre: 'Vincennes : pourquoi confier ce traitement à notre société de dératisation',
      items: [
        { t: 'Le prix connu d’avance', x: 'Il vous est communiqué avant tout déplacement : dès 120 € TTC pour un appartement, devis gratuit pour le reste.' },
        { t: 'Un dératiseur qui enquête d’abord', x: 'Le nid, les trajets et ce qui nourrit la souris : le traitement se décide après ce diagnostic, pas avant.' },
        { t: 'Des techniciens certifiés', x: 'Tous détiennent le Certibiocide, obligatoire pour manipuler les biocides des professionnels.' },
        { t: 'Des trous bouchés', x: 'Les ouvertures relevées sont fermées après les captures, faute de quoi d’autres souris prennent la place.' },
        { t: 'Un document utile', x: 'Une attestation qui liste entrées et pièces traitées, à transmettre au syndic, au bailleur ou à l’inspecteur.' },
        { t: 'Une équipe toute proche, même en urgence', x: 'Seul le bois sépare Vincennes de notre base de Saint-Maurice ; véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Vincennes : ce qui aide, ce qui gêne',
      faire: [
        'Ranger aliments secs et croquettes dans des **contenants fermés** (verre, métal, plastique épais).',
        'Sortir les **ordures** tous les soirs.',
        'Prendre en photo les **crottes** avec une pièce à côté.',
        'Repérer **les heures** des grattements ou des passages.',
        'Dégager le **dessous de l’évier**, les placards bas et l’accès à la **cave**.',
      ],
      eviter: [
        'Aspirer ou balayer les **crottes**.',
        'Colmater les trous **trop tôt** : ils nous montrent le trajet.',
        'Disperser du **raticide en grains** dans la cuisine.',
        'Laisser des **croquettes** dans la gamelle la nuit.',
        'Miser sur un appareil à **ultrasons**.',
      ],
      note: 'Vous hésitez encore entre souris et rat ? Lisez [rat ou souris : comment les reconnaître](/blog/rat-ou-souris-comment-reconnaitre).',
    },
    tarifsIntro: 'Le prix à Vincennes tient compte du type de lieu (appartement, boutique, maison avec cour, sous-sol de copropriété), des pièces concernées et du rebouchage à prévoir. Un appartement se traite dès 120 € TTC ; pour tout le reste, devis gratuit.',
    garantie: {
      titre: 'Souris de retour à Vincennes : comment joue notre garantie',
      paras: [
        'Quand une souris réapparaît, c’est presque à coup sûr qu’un passage est resté ouvert : derrière un meuble encastré, dans une gaine commune, par un soupirail ou depuis une cave voisine que personne n’a traitée.',
        'Notre garantie dure **un an** : nous repassons, trouvons la faille et reprenons le traitement des lieux prévus au devis. Si elle se situe dans les parties communes, notre constat sert de pièce à joindre à votre courrier au syndic ou au bailleur.',
      ],
    },
    pros: {
      titre: 'Boulangeries, cabinets, copropriétés : le suivi des souris pour les professionnels de Vincennes',
      intro: 'Chez un professionnel, la souris abîme des stocks, ronge des câbles et peut faire échouer un contrôle d’hygiène. Le suivi s’adapte à l’activité.',
      items: [
        { t: 'Boulangeries, boucheries et restaurants', x: 'Postes numérotés, registre et attestation, visites hors service : ce que demande le règlement 852/2004.' },
        { t: 'Cabinets et bureaux', x: 'Faux plafonds, goulottes et kitchenettes inspectés en dehors des consultations.' },
        { t: 'Syndics de copropriété', x: 'Le traitement du sous-sol complet en une fois, avec un relevé par zone remis au conseil syndical.' },
        { t: 'Écoles et crèches', x: 'Dispositifs fermés ou sans raticide, posés hors de portée et contrôlés pendant les vacances ou le soir.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : tenir les souris loin de votre appartement vincennois',
      items: [
        { t: 'Les trous', x: 'Un coup d’œil de temps en temps au bas des murs et autour des canalisations ; tout jour de 6 mm ou plus se referme.' },
        { t: 'Les provisions', x: 'Contenants fermés, plan de travail dégagé le soir, gamelle vidée avant la nuit.' },
        { t: 'Les ordures', x: 'Sacs noués ; un bac fendu dans le local se signale au syndic.' },
        { t: 'La cave', x: 'Étagères et bacs à couvercle plutôt que cartons posés au sol.' },
        { t: 'Un piège témoin', x: 'Laissé derrière le frigo ou à la cave, il révèle tout de suite une nouvelle venue.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Vincennes (94300) : notre exterminateur intervient le soir et le week-end',
      paras: [
        'Des crottes dans le lit d’un enfant, une souris dans la vitrine d’une boulangerie avant l’ouverture, des câbles grignotés derrière le tableau électrique : ces situations sont traitées comme des **urgences**, à toute heure de la soirée et le week-end.',
        'Téléphonez au **07 68 07 72 19** ou envoyez votre photo : prix et heure de passage vous sont donnés dans la foulée. Le technicien quitte Saint-Maurice avec tout le nécessaire (pièges, postes verrouillés, mortier et grillage) pour démarrer l’élimination dès sa première visite.',
      ],
    },
    mairieNote: 'Dans un immeuble vincennois, le premier interlocuteur reste le syndic ou le bailleur. Pour des rongeurs sur la voie publique ou dans un square, adressez-vous à la mairie de Vincennes ; pour le bois, à la Ville de Paris.',
  },
}
export default fiche
