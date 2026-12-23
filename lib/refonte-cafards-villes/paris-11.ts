// Cafards à Paris 11e (75011) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-11.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75111', 'Paris 11e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 11e Arrondissement (75111) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75111' }
const WIKI_P11 = wiki('11e arrondissement de Paris', 'densité, quartiers, faubourgs, vie nocturne')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le 11e se couche tard, et ses cafards se lèvent à la même heure. Bars d’Oberkampf, ateliers devenus logements, studios serrés les uns contre les autres : dans l’arrondissement le plus dense de Paris, une cloison sépare parfois deux cuisines, et une colonie peut utiliser les deux. Nous traitons votre côté du mur en regardant aussi ce qui se passe de l’autre.',
  societe: {
    titre: 'Société de désinsectisation à Paris 11e (75011) : 37 873 voisins au kilomètre carré',
    paras: [
      'Ce chiffre n’a pas d’équivalent dans la capitale : **138 170 personnes** vivent sur **3,65 km²**, entre la Bastille, la République et la Nation. Pour un insecte qui circule de cuisine en cuisine, une telle proximité vaut tous les moyens de transport. L’évier de l’un peut s’adosser à la douche de l’autre, la hotte du dessous réchauffer le plancher du dessus, et la **blatte germanique** lit ce plan mieux que les occupants.',
      'Cela ne veut pas dire que tout l’immeuble est touché dès la première apparition. Notre rôle consiste précisément à éviter les deux erreurs opposées : traiter un seul appartement quand le mur est habité, ou alarmer un escalier entier pour un insecte isolé. Une **société de désinsectisation** tranche avec des pièges, des ouvertures de trappes et quelques questions aux voisins, pas avec une intuition.',
      'Basés à **Saint-Maurice**, nous rejoignons le 11e tous les jours, et la soirée n’est pas facturée plus cher que la matinée. Vous avez un doute sur l’animal ? Comparez avec nos pages dédiées : [rats et souris à Paris 11e](/deratisation/paris-11), [punaises de lit à Paris 11e](/punaises-de-lit/paris-11) ou [anthrènes à Paris 11e](/anthrenes/paris-11), ces petits coléoptères qui s’en prennent aux tissus.',
    ],
  },
  chiffres: [
    { valeur: '61,7 %', texte: 'des résidences principales du 11e comptent une ou deux pièces : 21 081 d’une pièce et 28 989 de deux, sur un total de 81 200. La cuisine n’y est jamais loin du lit.', source: INSEE },
    { valeur: '58,6 %', texte: 'des ménages de l’arrondissement sont formés d’une personne seule (47 799 sur 81 530). Personne d’autre pour remarquer l’insecte qui passe à trois heures du matin.', source: INSEE },
    { valeur: '30 jours', texte: 'environ entre la formation d’une oothèque de blatte germanique et l’éclosion. Une accalmie de deux semaines ne prouve donc pas que tout est terminé.', source: WIKI_GERMANIQUE },
    { valeur: '18 à 29 mm', texte: 'pour une blatte orientale, contre 13 à 16 mm pour une germanique. Mesurez avec une pièce de monnaie sur la photo : la taille oriente déjà la visite.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Bars, ateliers, tours et squares : la carte des cafards à Paris 11e',
    intro: 'Des quatre quartiers du 11e, **Folie-Méricourt**, **Saint-Ambroise**, **Roquette** et **Sainte-Marguerite**, aucun ne se résume à un seul type d’immeuble. Nous avons donc classé nos points d’inspection par ambiance plutôt que par frontière.',
    zones: [
      {
        nom: 'L’ambiance comptoir : la rue Oberkampf et la Folie-Méricourt',
        texte: 'Un bar n’a pas toujours de cuisine, mais il a du sucre. Fond de verre, bac à glaçons, tireuse, caisse de bouteilles consignées : la blatte y trouve de quoi boire et manger sans quitter le comptoir. Nous démontons les capots des machines à glaçons et des lave-verres, puis nous vérifions le local où attendent les bouteilles vides.',
        photo: photoVille('paris-11', 'rue-oberkampf.jpg', 'La rue Oberkampf, ses commerces et ses immeubles anciens', 'La **rue Oberkampf** : au comptoir, le sucre des boissons attire autant qu’une cuisine.', 'Philipp Hertzog', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rue_Oberkampf.jpg'),
      },
      {
        nom: 'L’ambiance marché : le boulevard Richard-Lenoir',
        texte: 'Le canal Saint-Martin coule sous ce boulevard depuis **1860**, et le **marché Bastille** s’installe au-dessus. Dans les immeubles qui le bordent, une blatte noire vue au sous-sol fait songer au canal ; nous commençons pourtant par la cave, les siphons et les fourreaux du bâtiment, seuls éléments sur lesquels un syndic peut agir. Les courses rapportées du marché, elles, se trient sur la table avant le réfrigérateur.',
        photo: photoVille('paris-11', 'marche-bastille.jpg', 'Les structures du marché Bastille sur le terre-plein du boulevard Richard-Lenoir', 'Le **marché Bastille**, sur le canal couvert : côté immeubles, l’inspection débute au sous-sol.', 'Patrick Nouhailler', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Bastille,_boulevard_Richard-Lenoir,_30_June_2012.jpg'),
      },
      {
        nom: 'L’ambiance atelier : les cours et passages du faubourg Saint-Antoine',
        texte: 'Les anciennes cours des artisans du bois abritent aujourd’hui logements, ateliers et bureaux. Quand un plateau a changé d’usage, nous regardons si la cuisine a été raccordée par un long tuyau, sous une estrade ou derrière un doublage. Un îlot central au milieu d’un grand volume a, lui aussi, son vide technique : c’est la première trappe que nous ouvrons.',
        photo: photoVille('paris-11', 'passage-lhomme-paves.jpg', 'Le passage Lhomme pavé, bordé de façades d’ateliers, de plantes grimpantes et de pots', 'Le **passage Lhomme** : quand un atelier devient logement, nous suivons le tuyau de la nouvelle cuisine.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passage_Lhomme_milieu.jpg'),
      },
      {
        nom: 'L’ambiance résidence : autour du square de la Roquette',
        texte: 'Le 11e n’est pas fait que de pierre ancienne : l’Insee y recense **18 909 résidences principales** achevées entre 1971 et 1990. Dans un bâtiment en hauteur, les cuisines se superposent et les gaines montent droit. Nous plaçons des pièges à plusieurs étages d’une même colonne, ce qui révèle en quelques nuits où se situe le centre de l’infestation.',
        photo: photoVille('paris-11', 'square-roquette-2.jpg', 'Une placette, un arbre, un pavillon bas et une tour d’habitation au square de la Roquette à Paris', 'Au **square de la Roquette** : dans un immeuble haut, la colonne se teste étage après étage.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_de_la_Roquette_@_Paris_(31408392826).jpg'),
      },
      {
        nom: 'L’ambiance faubourg : Sainte-Marguerite et la Nation',
        texte: 'Dans ce sud de l’arrondissement, un même numéro de rue peut rassembler commerce, logements et activité artisanale. Il arrive que chacun ignore ce que fait l’autre, et que personne ne parle du cafard croisé dans l’escalier. Nous proposons un mot simple à glisser dans les boîtes aux lettres : il demande la date, la pièce et la taille de l’insecte. Trois réponses suffisent parfois à dessiner la carte.',
        photo: photoVille('paris-11', 'immeubles-industriels.jpg', 'Les façades identiques, les baies cintrées et les balcons de la rue des Immeubles-Industriels à Paris', 'La **rue des Immeubles-Industriels** : des façades répétées, et derrière elles des voisins à faire parler entre eux.', 'Brunodumaine', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_immeubles_industriels_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Lumière allumée à 3 heures du matin : quel cafard file sous vos yeux à Paris 11e ?',
    intro: 'La rencontre dure deux secondes et vous êtes à moitié réveillé. Retenez l’allure, la couleur et la direction de fuite : ces trois souvenirs, comparés aux images ci-dessous, suffisent en général à nommer l’espèce.',
    items: [
      {
        nom: 'Un trait beige qui disparaît : l’adulte germanique',
        texte: 'Il court très vite vers le premier interstice, jamais au milieu de la pièce. Son corps plat de **13 à 16 mm** affiche deux rayures foncées en arrière de la tête. Suivez-le du regard plutôt que de l’écraser : la fente où il s’engouffre est exactement l’endroit où déposer l’appât.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : sa direction de fuite indique l’emplacement de l’abri.' },
      },
      {
        nom: 'Une tache noire qui prend son temps : l’adulte oriental',
        texte: 'Celui-là avance sans hâte sur le carrelage. Plus grand (**18 à 29 mm**), sombre et brillant, il ne s’envole pas. Dans le 11e, on le cherche côté cave, canalisation ou local en contrebas. Un deuxième exemplaire la même semaine mérite un message au syndic, pas seulement un coup de balai ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : grande, foncée, lente, à rapprocher du sous-sol.' },
      },
      {
        nom: 'Un étui accroché à l’abdomen : la femelle chargée',
        texte: 'Si l’insecte semble traîner une petite valise brune, c’est une femelle avec son oothèque, longue de **6 mm** à peu près. Elle garde cet étui jusqu’aux abords de l’éclosion. L’écraser au milieu du salon ne règle rien : d’autres étuis attendent dans l’abri.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle portant son **oothèque**, l’étui qui prépare la génération suivante.' },
      },
      {
        nom: 'Des points sombres qui s’éparpillent : la génération suivante',
        texte: 'Soulever un grille-pain et voir fuir une poignée de minuscules insectes foncés, sans ailes, longs d’environ **3 mm** : la colonie se reproduit là. Ne nettoyez pas tout de suite. Prenez une photo, reposez l’appareil et appelez, car déplacer l’objet à travers l’appartement disperserait les insectes restants.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : trois millimètres, et déjà la vitesse des adultes.' },
      },
    ],
  },
  local: {
    titre: 'Densité, sorties, murs partagés : ce que le mode de vie du 11e offre aux cafards',
    paras: [
      'Dans un appartement où l’on dîne dehors trois soirs par semaine, la cuisine paraît propre par manque d’usage. C’est trompeur. La gamelle du chat, l’eau du bac à plantes, un sachet de sucre entamé et le moteur du réfrigérateur suffisent à une petite colonie. L’absence d’odeur de cuisine ne la décourage pas, et votre retour à minuit coïncide avec son heure de sortie.',
      'La taille des logements joue aussi. Avec **50 070 résidences principales** d’une ou deux pièces, le 11e est un arrondissement de kitchenettes. Dans vingt ou trente mètres carrés, la blatte n’a pas à choisir entre la cuisine et la salle d’eau : elles se touchent. Un placard au-dessus du lit ou une étagère derrière le canapé peut alors servir d’annexe ([que penser d’un cafard dans la chambre](/blog/cafard-dans-la-chambre)).',
      'Vient la question du mur mitoyen. Deux cuisines dos à dos partagent parfois une réservation, c’est-à-dire le trou ménagé dans la maçonnerie pour faire passer les tuyaux. Quand elle n’a pas été rebouchée, les insectes l’utilisent dans les deux sens. Un locataire qui traite seul voit la situation s’améliorer, puis se dégrader à nouveau, sans comprendre. La solution tient en une phrase : pièges et traitement des deux côtés, la même semaine.',
      'Il reste le rez-de-chaussée. Autour de la Bastille, de la rue de Lappe ou de la rue Saint-Maur, bars et salles animent la nuit. Un établissement sérieux surveille ses machines ; un autre découvre le problème quand le voisin du premier étage se plaint. Plutôt que de chercher un responsable, faites constater par écrit ce que chacun observe. L’exploitant souhaite la même chose que vous : des locaux sans insectes.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 11e (75011) : ce soir, demain, dans une semaine, dans un mois',
    etapes: [
      { t: 'Ce soir : vous observez pour nous', x: 'Éteignez la cuisine une heure, puis rallumez d’un geste et filmez. Cette courte vidéo montre l’espèce, le nombre et la cachette. Envoyez-la : le devis est gratuit, avec un traitement **dès 120 € TTC pour un studio ou un deux-pièces** ([barème complet](/tarifs/cafards)).' },
      { t: 'Le jour de la visite : nous ouvrons', x: 'Capots, plinthes, trappe de baignoire, coffre de tuyaux : le technicien inspecte ce que l’on ne regarde jamais. Il dépose le **gel appât** au contact des refuges et passe la **vapeur sèche** dans les joints. Une pulvérisation ciblée, réservée aux colonies étendues, relève d’un applicateur **Certibiocide**.' },
      { t: 'La semaine suivante : vous laissez agir', x: 'Des insectes ralentis, visibles en plein jour, sont un effet attendu de l’appât. Ne vaporisez rien et n’essuyez pas les points de gel. Chaque matin, regardez les pièges sans les déplacer et prenez-les en photo si quelque chose change.' },
      { t: 'Le mois d’après : nous mesurons', x: 'Les œufs présents le premier jour ont eu le temps d’éclore : c’est la bonne échéance pour juger. Selon les contrôles inscrits au devis, nous comptons, complétons et bouchons les réservations. L’attestation et la **garantie d’un an** accompagnent la fin du traitement.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 11e (75011) : cinq scénarios d’exemple, de la tireuse au loft',
    cas: [
      { t: 'Exemple : le bar et sa machine à glaçons', x: 'Un serveur aperçoit une blatte sur le comptoir pendant le service. Le lendemain, avant l’ouverture, nous retirons le capot de la machine : tiède, humide, sombre. Le traitement se fait au gel dans le compartiment moteur, jamais près du bac. Les caisses de verre vide sont sorties de l’arrière-salle.' },
      { t: 'Exemple : le studio impeccable qui se réinfeste', x: 'Imaginons une occupante méticuleuse, deux gels du commerce et toujours le même filet de blattes sous l’évier. Un piège placé chez le voisin, avec son accord, se remplit en deux nuits. Le foyer est là. Les deux logements sont traités, puis la réservation commune est obturée.' },
      { t: 'Exemple : l’atelier converti en loft', x: 'La cuisine trône au milieu du séjour. L’eau y arrive sous un plancher surélevé dont personne n’a le plan. Nous ouvrons la trappe technique de l’îlot, éclairons le vide et déposons l’appât au plus loin possible, sans démonter le parquet.' },
      { t: 'Exemple : la colocation où chacun a son étagère', x: 'Quatre paquets de pâtes, quatre bouteilles d’huile, une seule poubelle que personne ne descend. Le gel ne tiendra pas face à une telle concurrence. Nous commençons par une heure de rangement collectif, puis nous traitons, et un colocataire devient responsable des pièges.' },
      { t: 'Exemple : l’espace de travail partagé sous verrière', x: 'Café à volonté, micro-ondes, casiers personnels : les insectes viennent de la kitchenette ou d’un déjeuner oublié. Un passage tôt le matin suffit à contrôler le tout. Le gestionnaire envoie aux occupants une consigne unique, vider les casiers chaque vendredi.' },
    ],
  },
  quiPaie: {
    titre: 'Un mur, deux cuisines : qui prend en charge les cafards à Paris 11e ?',
    paras: [
      'Quand la colonie occupe une cloison, chacun pense que c’est à l’autre de payer. Revenons aux textes. La loi du 6 juillet 1989, à son article 6, oblige le propriétaire à louer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Le 11e compte **47 922 ménages locataires** contre 29 442 propriétaires occupants (Insee) : c’est donc avec un bailleur que la conversation commence dans bien des cas.',
      'Envoyez-lui un écrit daté, avec vos photos et, si possible, le constat du voisin. Le bailleur de l’autre appartement a exactement la même obligation envers son propre locataire. Un traitement simultané coûte alors à chacun sa part, sans doublon. En cas de silence ou de contestation, l’**ADIL** vous renseigne gratuitement, et un **conciliateur de justice** peut réunir les parties. Pendant ces démarches, le loyer reste dû.',
      'La gaine, l’escalier et la cave appartiennent à une autre catégorie, celle des parties communes. Le **syndic** y fait intervenir l’entreprise, et le coût peut être réparti dans les **charges récupérables** (service-public.fr). Pour un bar ou un atelier, le bail commercial précise les obligations. Notre attestation mentionne les locaux visités et les pièges relevés, ce qui donne à tous la même base ([guide complet : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget pour se débarrasser des cafards dans un deux-pièces de Paris 11e ?', a: 'Comptez **dès 120 € TTC**, comme pour un studio. Le devis gratuit précise ce qui est inclus et le nombre de visites prévues. Si votre voisin fait traiter son logement à la même date, dites-le : l’organisation est plus simple et le résultat plus durable. Tous les cas figurent dans [nos tarifs](/tarifs/cafards).' },
    { q: 'J’entends la hotte du bar sous mon plancher : les cafards peuvent-ils venir de là ?', a: 'C’est une piste, à vérifier et non à présumer. Une hotte réchauffe les conduits et peut longer votre cuisine. Nous cherchons des traces à l’endroit où ce conduit traverse le plancher. Si rien n’y apparaît, l’origine est probablement ailleurs, et nous vous évitons un conflit inutile.' },
    { q: 'Je tiens un bar rue Oberkampf sans restauration : dois-je quand même un suivi contre les cafards ?', a: 'Oui, la prudence s’impose, car les boissons et la glace sont aussi des denrées alimentaires. Le règlement européen sur l’hygiène demande des procédures de lutte contre les nuisibles. Un plan modeste convient : pièges sous le comptoir, contrôle des machines, traitement si une capture apparaît, relevé daté après chaque passage.' },
    { q: 'Pourquoi les cafards sortent-ils quand je rentre tard dans mon studio du 11e ?', a: 'Parce qu’ils sont nocturnes. Votre retour les surprend au moment où ils se nourrissent. En voir un ou deux à une heure du matin en dit moins que d’en voir en pleine journée, signe possible d’un refuge saturé. Notez l’heure et la lumière au moment de chaque observation.' },
    { q: 'Le logement au-dessus de moi est en travaux : les blattes descendent-elles ?', a: 'Oui, c’est possible : déposer un meuble ou ouvrir une gaine dérange les insectes, qui cherchent un abri proche. Demandez aux artisans de laisser l’espace propre le soir. De votre côté, posez un piège sous l’évier et un autre près de la gaine pendant la durée du chantier.' },
    { q: 'Mon loft est un ancien atelier : comment traiter une cuisine sans mur derrière elle ?', a: 'Par le vide technique de l’îlot, la trappe de visite et le dessous des appareils. Une cuisine ouverte offre moins de coins que l’on croit, donc les refuges sont concentrés. Si le tuyau chemine sous un plancher surélevé, nous plaçons l’appât aux deux extrémités du parcours.' },
    { q: 'Les immeubles des années 1970 et 1980 du 11e sont-ils moins exposés que les anciens ?', a: 'Pas forcément. L’Insee en recense 18 909 dans l’arrondissement pour la période 1971 à 1990, mais aucune statistique ne compare leurs infestations. Le circuit des insectes change : une gaine verticale continue remplace les planchers creux. On teste alors la colonne au lieu de sonder le palier.' },
    { q: 'Le canal qui passe sous le boulevard Richard-Lenoir envoie-t-il des blattes dans les caves ?', a: 'Rien ne nous permet de le dire. La blatte orientale vit dans les caves, les égouts et les canalisations, mais un ouvrage couvert n’est pas une preuve. Avant tout traitement, nous examinons les entrées réelles de votre cave : fourreau ouvert, regard descellé, siphon sec. Ce sont elles que l’on peut fermer.' },
    { q: 'Faut-il prévenir toute la copropriété pour un cafard dans la cage d’escalier ?', a: 'Un message court suffit au début. Signalez le jour, l’étage et la taille au syndic ou au conseil syndical, avec une photo. Si d’autres occupants répondent la même chose, un contrôle des parties communes devient justifié. S’il n’y a aucun écho, une surveillance par pièges est proportionnée.' },
    { q: 'Mon voisin refuse d’admettre qu’il a des cafards : comment avancer ?', a: 'Proposez-lui un piège plutôt qu’un reproche. On peut héberger des blattes sans le savoir, faute de les croiser. Nous pouvons traiter votre logement et consigner les indices relevés contre le mur commun. Ce document, transmis au syndic ou au bailleur, pèse davantage qu’une plainte orale.' },
    { q: 'Le gel appât peut-il attirer les cafards de l’appartement d’à côté ?', a: 'Il n’agit pas comme un aimant à travers les murs. Il est attirant à très courte distance, pour des insectes qui passent déjà par là. Si des blattes du voisin visitent votre cuisine, elles le mangeront et en feront profiter leur refuge, ce qui va dans le bon sens.' },
    { q: 'Peut-on sortir ou recevoir des amis le soir du traitement ?', a: 'Sortir, oui, sans hésiter. Recevoir aussi, après une simple pose de gel, à condition de ne pas toucher aux points indiqués. En cas de pulvérisation, reportez l’invitation : la pièce doit rester inoccupée le temps mentionné par le technicien, puis être aérée.' },
    { q: 'Combien de pièges faut-il pour surveiller un petit appartement ?', a: 'Trois suffisent en général : sous l’évier, derrière le réfrigérateur et dans la salle d’eau. Écrivez la date dessus et ne les bougez plus. Un piège vide pendant plusieurs semaines rassure ; un piège qui se remplit d’un seul côté indique d’où viennent les insectes.' },
    { q: 'Une blatte peut-elle vivre dans une box internet ou une console de jeu ?', a: 'Oui, un appareil tiède, sombre et ventilé lui convient, surtout s’il est posé près de la cuisine. Signalez-le avant la visite. On n’injecte pas de produit dans l’électronique : nous plaçons des appâts autour et des pièges dessous, puis nous suivons les captures.' },
    { q: 'Les colocations sont-elles plus difficiles à traiter ?', a: 'Elles demandent surtout de la coordination. Tout le monde doit fermer ses provisions, y compris dans les chambres. Convenez d’un seul interlocuteur, qui ouvre les pièces et transmet les consignes. L’intervention elle-même ne diffère pas de celle d’un appartement familial.' },
    { q: 'Que risque-t-on en laissant quelques cafards dans la cuisine ?', a: 'Leur nombre peut croître très vite : l’université de Californie évoque plus de 30 000 descendants en un an pour une femelle, dans de bonnes conditions. Ils souillent aussi les aliments et laissent des allergènes susceptibles d’aggraver un asthme. Agir tôt simplifie le traitement.' },
    { q: 'Est-il possible d’avoir un rendez-vous d’urgence un vendredi soir dans le 11e ?', a: 'Oui, selon les disponibilités. Nous répondons tous les jours, vendredi soir compris, sans majoration. L’heure proposée dépend des visites déjà prévues. Pour une **urgence** en établissement, précisez votre heure d’ouverture et l’endroit exact où l’insecte est apparu : nous vous dirons quoi isoler en attendant.' },
    { q: 'Je n’ai vu que des petites crottes noires, pas d’insecte : est-ce un cafard ?', a: 'Peut-être. Des grains proches du poivre moulu, groupés dans un angle ou une charnière, font penser à des blattes. Des crottes allongées de plusieurs millimètres évoquent plutôt une souris. Photographiez-les à côté d’une règle ; nous vous répondrons avant tout déplacement.' },
    { q: 'Où d’autre intervenez-vous autour du 11e pour les cafards ?', a: 'De l’autre côté des boulevards, à [Paris 3e](/cafards/paris-3) et [Paris 4e](/cafards/paris-4) ; au nord, à [Paris 10e](/cafards/paris-10) ; au sud, à [Paris 12e](/cafards/paris-12) ; à l’est, à [Paris 20e](/cafards/paris-20). Pour un autre arrondissement, la liste complète est sur [cafards à Paris](/cafards/paris).' },
    { q: 'Comment prendre rendez-vous si je travaille en horaires décalés ?', a: 'Écrivez-nous sur WhatsApp à l’heure qui vous arrange, avec la photo ou la vidéo, au **07 68 07 72 19**. Donnez vos plages libres sur la semaine, y compris le week-end. Un proche ou un gardien peut ouvrir, à condition que vous nous ayez transmis les consignes et votre accord sur le devis.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P11,
    wiki('Boulevard Richard-Lenoir', 'canal couvert en 1860, marché Bastille'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Vous habitez Paris 11e (75011) et vous avez des cafards : la réponse courte',
      points: [
        '**Observer** : une vidéo prise en rallumant la cuisine vaut mieux qu’une longue description.',
        '**Prix** : dès 120 € TTC pour un T1 ou un T2, sur devis au-delà et pour les établissements ([tarifs](/tarifs/cafards)).',
        '**Mur mitoyen** : si l’insecte revient toujours au même endroit, on piège aussi chez le voisin.',
        '**Bar** : le comptoir, la machine à glaçons et les bouteilles vides, avant même l’arrière-cuisine.',
        '**Atelier ou loft** : suivre l’arrivée d’eau de la cuisine, îlot compris.',
        '**Bilan** : à un mois environ, quand les derniers œufs ont éclos.',
        '**Après** : garantie d’un an, attestation, et trois pièges qui montent la garde.',
      ],
    },
    barometre: 'La densité et la composition des ménages sont des données publiques, reprises ici telles que l’Insee les diffuse. Elles expliquent des conditions de vie, elles ne mesurent pas la présence de blattes. Quand nous parlons de reproduction ou d’efficacité du gel, la source est universitaire et son lien figure en bas de page.',
    interventionNote: 'Les photographies qui suivent proviennent de nos passages dans des cuisines d’Île-de-France. Elles montrent des foyers derrière des appareils ordinaires. Le principe du service est détaillé sur [traitement des blattes et cafards](/services/cafards-blattes).',
    methodes: {
      titre: 'Cinq outils contre les cafards de Paris 11e, et le moment où chacun devient utile',
      intro: 'On nous demande la « meilleure » méthode. Il n’y en a pas une, il y a un ordre. Un outil employé trop tôt gâche le suivant, comme une bombe avant un appât ou un joint avant l’élimination.',
      items: [
        { t: 'En premier, le piège', x: 'Il ne traite pas, il renseigne. Placé contre une cloison avant le traitement, il montre de quel côté arrivent les insectes. Dans un immeuble dense, ces quelques nuits d’observation évitent de travailler au mauvais étage.' },
        { t: 'En deuxième, le gel appât', x: 'L’université de Californie lui reconnaît de meilleurs résultats que la pulvérisation. Nous multiplions les petites gouttes au lieu d’étaler un cordon : l’insecte doit tomber dessus sur son trajet habituel.' },
        { t: 'En renfort, la vapeur sèche', x: 'Utile sur les joints de réfrigérateur, les charnières, les capots de lave-verres. Elle atteint aussi les étuis d’œufs exposés. Nous la passons avant le gel, afin de ne pas l’abîmer.' },
        { t: 'Si la colonie déborde, l’insecticide professionnel', x: 'Pulvérisé en ligne fine dans les fentes, il concerne les colonies installées dans plusieurs pièces ou les blattes orientales de cave. Usage réservé à un titulaire du **Certibiocide**, avec local évacué puis ventilé.' },
        { t: 'Pour finir, le bouchon', x: 'Mousse, mastic ou plaque selon le trou. Entre deux cuisines dos à dos, c’est lui qui empêche la prochaine colonie du voisin de devenir la vôtre. Le poser trop tôt enfermerait les insectes d’un côté.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses cafards de Paris 11e à une société de désinsectisation : ce que vous y gagnez',
      items: [
        { t: 'Un diagnostic des deux côtés du mur', x: 'Avec l’accord du voisin, nous contrôlons l’autre cuisine lors du même déplacement.' },
        { t: 'Un ton neutre', x: 'Personne n’est accusé d’être sale. Nous montrons des indices, et la discussion entre occupants s’en trouve apaisée.' },
        { t: 'Des rendez-vous compatibles avec la nuit', x: 'Bars, salles et restaurants peuvent être visités avant l’ouverture, quand les machines sont à l’arrêt.' },
        { t: 'Le respect des ateliers', x: 'Bois, tissus, tirages, matériel : dites-nous ce qui craint la vapeur ou l’humidité, et nous adaptons le traitement.' },
        { t: 'Un professionnel certifié', x: 'Le **Certibiocide** est exigé pour l’usage des insecticides réservés aux professionnels. Vous pouvez demander à le voir.' },
        { t: 'Une date de bilan fixée d’avance', x: 'Le devis dit quand le résultat sera jugé. Vous ne restez pas seul avec une impression de mieux.' },
      ],
    },
    attente: {
      titre: 'La nuit avant le traitement, dans une cuisine du 11e : à faire, à laisser',
      faire: [
        'Filmer la cuisine **dix secondes** en rallumant la lumière.',
        'Ranger au réfrigérateur le **pain, les fruits et la gamelle** de l’animal.',
        'Rincer les **bouteilles et canettes**, puis les descendre.',
        'Demander au **voisin de palier** s’il a remarqué quelque chose.',
        'Repérer la **trappe de visite** de la baignoire ou de l’îlot.',
      ],
      eviter: [
        'Passer la nuit à **chasser les insectes** un par un.',
        'Sceller les **fentes** au ruban avant l’inspection.',
        'Déplacer un **grille-pain infesté** dans le séjour.',
        'Vaporiser du **vinaigre ou du spray** autour des appareils.',
        'Afficher dans le hall un message **nommant un voisin**.',
      ],
      note: 'Vous aviez déjà posé un gel vous-même ? Dites-nous où, et lisez [pourquoi il a pu échouer](/blog/gel-anti-cafard-ne-marche-pas).',
    },
    tarifsIntro: 'Deux studios voisins, un comptoir de bar, un étage de bureaux dans une cour : la forme du lieu détermine la durée du traitement. Le devis gratuit s’appuie sur vos images et indique les visites comprises. Vous l’acceptez avant toute intervention, ou vous le déclinez sans avoir rien à justifier.',
    garantie: {
      titre: 'Cafard revu à Paris 11e après traitement : la marche à suivre pendant un an',
      paras: [
        'Première chose, regardez la date. Dans les semaines qui suivent, quelques jeunes issus des derniers étuis peuvent encore se montrer avant d’atteindre l’appât. Passé le bilan, une nouvelle observation nous intéresse : envoyez la photo et le numéro du piège. La **garantie d’un an** prévoit alors un contrôle, puis un nouveau traitement si la colonie d’origine est en cause.',
        'Lorsque les captures se concentrent contre la cloison mitoyenne, le problème s’est sans doute déplacé de l’autre côté. Nous vous remettons un relevé clair pour le voisin, son propriétaire ou le syndic. Une garantie couvre les pièces que nous avons traitées, pas celles où l’on ne nous a pas ouvert.',
      ],
    },
    pros: {
      titre: 'Bars, restaurants, hôtels, ateliers et bureaux de Paris 11e : garder les cafards hors de la salle',
      intro: 'L’arrondissement compte **72 hôtels et 3 294 chambres** selon l’Insee, sans parler des comptoirs et des cuisines de quartier. Le règlement (CE) 852/2004 impose à ceux qui manipulent des denrées des procédures contre les nuisibles. Voici où nous plaçons la surveillance.',
      items: [
        { t: 'Bars et salles', x: 'Comptoir, machines à glace, stock de verre, local à fûts. Nous évitons les veilles de grande soirée et remettons un relevé par passage.' },
        { t: 'Restaurants', x: 'Plonge, hotte, chambre froide, vestiaire du personnel. Notre article sur [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles) aide à classer les documents.' },
        { t: 'Hôtels', x: 'La lingerie et les gaines entre étages complètent l’examen des chambres. La réception reçoit une fiche de signalement à remplir.' },
        { t: 'Ateliers et bureaux sur cour', x: 'Coin repas, douche, réserve : peu de surface, mais des usagers qui ne se croisent pas. Un seul référent simplifie tout.' },
      ],
    },
    prevention: {
      titre: 'Vivre près de tout le monde à Paris 11e, sauf des cafards : cinq réflexes',
      items: [
        { t: 'Le dernier verre rincé', x: 'Bière, soda, jus : un fond sucré laissé la nuit est un repas complet. Un passage sous l’eau suffit.' },
        { t: 'Les consignes à la porte', x: 'Bouteilles et canettes s’accumulent vite dans une kitchenette. Fixez un jour, et descendez tout.' },
        { t: 'Le mur sous surveillance', x: 'Laissez un piège contre la cloison partagée. Il vous préviendra avant que vous n’aperceviez le premier insecte.' },
        { t: 'Le tour des câbles', x: 'Box, multiprise, enceinte : dépoussiérez-les et éloignez-les de l’évier, car leur tiédeur attire.' },
        { t: 'La conversation de palier', x: 'Échanger un numéro avec les voisins du dessus et du dessous permet d’agir ensemble dès le premier signe.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 11e (75011) : ouverture dans trois heures, ou nuit déjà gâchée',
      paras: [
        'Un établissement qui ouvre à dix-huit heures n’a pas les mêmes besoins qu’une personne seule qui n’ose plus entrer dans sa cuisine, et le traitement ne s’organise pas de la même façon. Dites-nous d’abord ce qui vous bloque. Dans une **urgence**, notre premier conseil est donné par téléphone : fermer une machine, isoler une pièce, garder un échantillon.',
        'Composez le **07 68 07 72 19** ou envoyez votre vidéo sur WhatsApp, semaine et week-end. Selon les disponibilités, un **exterminateur** se met en route avec pièges, gel et vapeur. S’il ne peut pas venir dans le délai que vous espérez, nous vous le disons tout de suite.',
      ],
    },
    mairieNote: 'La mairie du 11e ne prend pas en charge les cafards d’un appartement ou d’un bar. L’interlocuteur est le **propriétaire** pour le logement, le **syndic** pour la gaine et l’escalier. Un immeuble dont l’état général inquiète, malgré des courriers répétés, peut en revanche lui être signalé pour être orienté.',
  },
}

export default fiche
