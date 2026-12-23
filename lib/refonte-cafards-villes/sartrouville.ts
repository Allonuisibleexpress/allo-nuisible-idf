// Cafards à Sartrouville (78500) : page écrite le 23/12/2026 pour la ville. Fil conducteur : pavillon ou immeuble, deux enquêtes différentes.
// Faits : geo.api.gouv.fr (78586), Insee RP 2023, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/sartrouville.txt).
// Écartés par prudence : population des quartiers prioritaires et passé social des Indes, marché public de dératisation (hors sujet), unique hôtel (12 chambres).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78586', 'Sartrouville')
const INSEE = { label: 'Insee, dossier complet, Sartrouville (78586) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78586' }
const WIKI_SARTROUVILLE = wiki('Sartrouville', 'ensemble pavillonnaire, Plateau, Vieux-Pays, Seine, RER A')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Pavillon des Dix-Arpents ou appartement du Plateau ? À Sartrouville, cette question change tout. Dans une maison, le cafard est en général entré avec un objet ou par un tuyau. Dans un immeuble, il a peut-être simplement changé d’étage. Dites-nous où vous habitez et ce que vous avez vu : nous saurons par quel bout commencer.',
  societe: {
    titre: 'Société de désinsectisation à Sartrouville (78500) : une ville, deux façons de chercher',
    paras: [
      'Deuxième commune des Yvelines par sa population, Sartrouville rassemble **52 763 habitants** sur **8,47 km²**. Elle possède, selon Wikipédia, le plus important ensemble pavillonnaire du département, et pourtant les appartements y dominent : **15 106** contre **8 105 maisons** en 2023 (Insee). Une seule recette ne peut pas convenir aux deux.',
      'Chez un propriétaire de pavillon, notre **société de désinsectisation** mène une enquête à huis clos : la colonie est dans la maison, il faut trouver la pièce. En immeuble, l’enquête reste ouverte : la cuisine infestée n’est peut-être que la partie visible, et la gaine en dit davantage que l’évier. Le traitement peut être identique, le raisonnement ne l’est pas.',
      'Nos techniciens viennent de **Saint-Maurice**, chaque jour de la semaine, y compris quand vous rentrez du RER à dix-neuf heures. Le tarif reste celui de la journée. Pour les autres intrus de la maison, suivez ces liens : [fourmis à Sartrouville](/fourmis/sartrouville), [souris à Sartrouville](/souris/sartrouville), [punaises de lit à Sartrouville](/punaises-de-lit/sartrouville), [rats à Sartrouville](/deratisation/sartrouville) et [puces à Sartrouville](/puces/sartrouville).',
    ],
  },
  chiffres: [
    { valeur: '15 106 et 8 105', texte: 'appartements et maisons à Sartrouville en 2023. Première donnée utile de votre appel : de quel côté de ce partage vous trouvez-vous ?', source: INSEE },
    { valeur: '51,6 %', texte: 'des ménages sartrouvillois occupent leur logement depuis dix ans ou plus (11 327 sur 21 956). En dix ans, une cuisine reçoit bien des appareils, et chacun laisse un vide derrière lui.', source: INSEE },
    { valeur: '30 000', texte: 'descendants et plus en une année : le potentiel d’une seule femelle de blatte germanique quand tout lui convient. Attendre la fin des vacances est rarement une bonne affaire.', source: UC_IPM },
    { valeur: '15 °C', texte: 'le seuil sous lequel les jeunes blattes germaniques n’atteignent plus l’âge adulte. Un abri de jardin en janvier ne leur convient pas ; un cellier chauffé, si.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Où se cachent les cafards à Sartrouville ? Cinq adresses, cinq réponses',
    intro: 'Du Vieux-Pays au Plateau, de la gare aux quais, le bâti change en quelques rues. Pour chaque secteur, voici la question que nous posons en premier et ce que la réponse nous apprend.',
    zones: [
      {
        nom: 'Le Vieux-Pays et l’église Saint-Martin : « le mur est-il partagé ? »',
        texte: 'C’est ici, autour de la place Nationale, que se trouvait le centre du village. Sartrouville garde peu de logements très anciens : **287 résidences principales** seulement ont été achevées avant 1919. Quand une maison en touche une autre, nous demandons ce que l’on trouve derrière la cloison de la cuisine : un salon, une cave, une autre cuisine ? Dans ce dernier cas, un piège de chaque côté répond mieux qu’un long débat entre voisins.',
        photo: photoVille('sartrouville', 'presbytere.jpg', 'L’église Saint-Martin de Sartrouville et le presbytère voisin, maison haute aux volets gris', 'L’**église Saint-Martin** et son presbytère, au Vieux-Pays : entre deux bâtiments accolés, on place un piège de part et d’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Martin_%26_Presbyt%C3%A8re_-_Sartrouville_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La gare et l’avenue Maurice-Berteaux : « quand avez-vous emménagé ? »',
        texte: 'Le centre s’est déplacé vers la gare avec le chemin de fer, et l’avenue **Maurice-Berteaux** a vu pousser des immeubles neufs. Un bâtiment récent n’a pas d’histoire, mais il a des arrivées : cartons, canapés, réfrigérateurs montés le même mois par plusieurs familles. Si le premier insecte est apparu peu après votre installation, nous regardons vos objets. S’il est apparu trois ans plus tard, nous regardons la gaine.',
        photo: photoVille('sartrouville', 'gare.jpg', 'Le bâtiment de la gare de Sartrouville', 'La **gare**, sur le RER A et la ligne L : dans les immeubles récents du centre, la date d’emménagement est un indice.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sartrouville_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les Dix-Arpents, la Plaine, l’Union : « qu’avez-vous ajouté à la maison ? »',
        texte: 'Le grand tissu pavillonnaire va de Montesson jusqu’à Houilles et Maisons-Laffitte. Une maison y évolue avec la famille : une véranda, une seconde salle d’eau, un garage qui devient chambre d’adolescent. À chaque ajout, un tuyau peut traverser un mur extérieur devenu mur intérieur. Nous cherchons ces anciens percements, puis les endroits tièdes tout proches. Un plan griffonné par le propriétaire, même approximatif, vaut une heure de recherche.',
        photo: photoVille('sartrouville', 'rue-pavillons-poteaux.jpg', 'Longue rue rectiligne de pavillons à toits de tuiles, bordée de poteaux électriques, à Sartrouville', 'La **rue de Bruxelles** : dans un pavillon agrandi, nous suivons les tuyaux de l’extension avant ceux d’origine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bruxelles_-_Sartrouville_(FR78)_-_2025-07-14_-_2.jpg'),
      },
      {
        nom: 'Les immeubles, du centre au Plateau : « qui d’autre en a vu ? »',
        texte: 'Indes, Marinière, Champs-Thiboux, Quatre-Chemins, Trembleaux : le **Plateau** associe des pavillons et des groupes d’immeubles, sociaux ou privés. Dans un bâtiment collectif, la meilleure information se trouve chez les autres. L’appartement du dessous a-t-il reçu un traitement récemment ? Celui du dessus est-il vide ? Nous dessinons la verticale, y plaçons des pièges, et nous parlons au gestionnaire avec un schéma plutôt qu’avec une impression.',
        photo: photoVille('sartrouville', 'immeubles-brique.jpg', 'Rangée d’immeubles anciens en brique aux volets mauves, le long d’une avenue, à Sartrouville', 'L’**avenue de la République** et ses immeubles de brique : en collectif, chaque voisin détient un morceau de la réponse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_R%C3%A9publique_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les quais de Seine : « que se passe-t-il au niveau le plus bas ? »',
        texte: 'Sartrouville longe la Seine sur environ trois kilomètres, et une frange construite, à l’ouest, est exposée aux crues. Après un épisode humide, un sous-sol sèche lentement ; la **blatte orientale** apprécie ces ambiances fraîches, près des canalisations. Nous contrôlons regards, bondes et pied des murs. Sur le fleuve même, une **péniche habitée** possède elle aussi une cuisine, des vides sous plancher et des coins tièdes : elle se visite comme un appartement en longueur.',
        photo: photoVille('sartrouville', 'seine-5.jpg', 'Une péniche amarrée sur la Seine à Sartrouville, avec le pont ferroviaire vers Maisons-Laffitte en arrière-plan', 'Une **péniche** amarrée à Sartrouville : à bord comme à quai, on examine d’abord le point le plus bas et le plus humide.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_-_Sartrouville_%28FR78%29_-_2025-07-14_-_5.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous vu à Sartrouville ? Répondez avec ces quatre images',
    intro: 'Posez votre téléphone à dix centimètres de l’insecte, ou de ce qu’il en reste sous un verre retourné. Comparez ensuite la taille, la teinte et l’allure. En famille, faites deviner les enfants : ils ont l’œil, et cela dédramatise.',
    items: [
      {
        nom: 'Petit, beige et rapide : le cafard des cuisines chauffées',
        texte: 'La **blatte germanique** adulte mesure **13 à 16 mm** et arbore deux traits foncés derrière la tête. Pavillon ou immeuble, elle choisit toujours l’intérieur et ses points chauds. En maison, elle reste en général groupée autour d’un ou deux appareils. En appartement, elle peut suivre un tuyau jusqu’à la salle de bains.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : beige, striée de deux lignes, à chercher près d’un moteur ou d’un tuyau d’eau chaude.' },
      },
      {
        nom: 'Gros, sombre et lent : le cafard des pièces basses',
        texte: 'Entre **18 et 29 mm**, noir ou brun très foncé, l’air vernis : c’est la **blatte orientale**. Elle ne s’envole pas et se déplace au ras du sol. On la rencontre au garage, à la cave, près d’une grille d’évacuation. Vous pensez en avoir vu une au troisième étage ? Envoyez la photo avant toute conclusion ([tout sur le cafard noir](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes et jeunes : leur présence conduit à inspecter le sous-sol et ses évacuations.' },
      },
      {
        nom: 'Une petite gélule brune : les œufs',
        texte: 'Longue d’environ **6 mm** chez la germanique, cette gélule nervurée contient de **18 à 50 œufs**. La mère la garde accrochée jusqu’à la veille de l’éclosion, ou peu s’en faut. L’orientale, elle, la dépose à proximité de quoi manger. Trouver une gélule dans le tiroir à couverts ou derrière le sac de riz ne raconte donc pas la même chose ([identifier une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** d’une blatte germanique, encore portée par la femelle : une trentaine d’insectes en attente.' },
      },
      {
        nom: 'Des virgules qui courent : les petits',
        texte: 'Les jeunes n’ont pas d’ailes, sont foncés et mesurent autour de **3 mm** à la sortie de l’œuf. Les enfants les appellent « les bébés fourmis », à tort. Posez une miette de pain : une fourmi revient avec ses sœurs, une jeune blatte s’enfuit seule vers la fente la plus proche ([bébé cafard ou autre insecte](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : leur présence signifie que des œufs ont éclos dans le logement ou tout à côté.' },
      },
    ],
  },
  local: {
    titre: 'Pavillon contre immeuble à Sartrouville : où le cafard a-t-il la vie la plus facile ?',
    paras: [
      'Avantage au pavillon pour les cachettes. L’Insee relève **3,6 pièces** en moyenne par résidence principale à Sartrouville, et **10 738** d’entre elles ont quatre pièces ou davantage. Cellier, garage, arrière-cuisine, seconde salle d’eau : les recoins ne manquent pas. En contrepartie, la colonie est en général chez vous et nulle part ailleurs. Une fois le foyer supprimé et les accès fermés, il n’existe pas de palier d’où elle pourrait revenir.',
      'Avantage à l’immeuble pour les déplacements. La période la mieux représentée du parc sartrouvillois va de **1971 à 1990**, avec **8 007 résidences principales**. Dans un bâtiment collectif, un conduit vertical peut desservir plusieurs cuisines à la suite. L’insecte n’a pas besoin de sortir sur le palier pour changer de famille. Le traitement d’un seul logement soulage, sans toujours suffire ; c’est pourquoi nous demandons à inspecter la trappe de gaine dès la première visite.',
      'Égalité, en revanche, pour le garde-manger. Biberon, goûter, gamelle, dîner tardif de celui qui rentre par le RER : dans une ville où **6 562 ménages** sont des couples avec enfants et 2 455 des familles monoparentales, la cuisine sert du matin au soir. Nous ne vous demanderons pas une maison de catalogue. Trois points comptent vraiment pendant le traitement : la table essuyée le soir, l’évier sec, la poubelle fermée.',
      'Reste le facteur temps. Plus de la moitié des ménages vivent au même endroit depuis dix ans ou plus. On connaît alors sa maison par cœur, au point de ne plus la voir : le caisson condamné depuis la dernière cuisine, le congélateur posé là « provisoirement ». Faites le tour avec les yeux d’un visiteur, lampe en main. C’est exactement ce que fera notre technicien ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Sartrouville (78500) : qui, où, comment, et après ?',
    etapes: [
      { t: 'Qui ? Nous nommons l’insecte', x: 'Avec votre photo, nous distinguons blatte de cuisine, blatte de sous-sol et simple visiteur du jardin. Dans les deux premiers cas, un devis gratuit suit. Le traitement d’un T1 ou d’un T2 démarre à **120 € TTC** ; un pavillon est chiffré d’après les pièces concernées ([consulter les tarifs](/tarifs/cafards)).' },
      { t: 'Où ? Nous cherchons le foyer', x: 'En maison, le technicien part de la cuisine et descend. En immeuble, il part de la cuisine et regarde au-dessus et au-dessous. Des pièges numérotés complètent ce que la lampe ne montre pas. Le but : un point sur un plan, pas une vague zone.' },
      { t: 'Comment ? Nous choisissons l’outil', x: 'Petites touches de **gel appât** près du foyer, **vapeur sèche** pour les joints et les capots, **insecticide professionnel** en fente quand la colonie est étendue. Cette dernière opération est confiée à un applicateur titulaire du **Certibiocide**. Chaque produit utilisé est noté sur votre fiche.' },
      { t: 'Et après ? Nous fermons la porte', x: 'Nous rebouchons les trous repérés et nous vous laissons un piège témoin par pièce d’eau. Le devis précise s’il y a un contrôle et à quelle échéance. L’attestation vous est remise, la **garantie dure un an** ([comprendre notre méthode](/services/cafards-blattes)).' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Sartrouville (78500) : et si c’était chez vous ? Cinq cas imaginés',
    cas: [
      { t: 'Imaginons un garage devenu chambre', x: 'L’adolescent a son coin, son petit réfrigérateur et ses paquets de gâteaux. Les blattes aussi. La douche ajoutée au fond a son évacuation dans l’ancien mur extérieur, et le trou est resté large. On traite l’appareil et le mur, on referme, et l’on convient d’une règle : on mange dans la cuisine.' },
      { t: 'Imaginons un T3 au quatrième étage', x: 'Des insectes dans la salle de bains, aucun dans la cuisine. Étrange ? Pas si le voisin du cinquième a posé une bombe la semaine précédente. Nous traitons la salle de bains, plaçons des pièges près de la gaine et écrivons au gestionnaire ce que nous avons constaté.' },
      { t: 'Imaginons une boulangerie proche de la gare', x: 'Le fournil est chaud dès quatre heures, la farine vole partout. Le refuge est sous la chambre de pousse, là où le balai ne passe pas. Le passage se fait l’après-midi, fours arrêtés, avec un gel posé loin des plans de travail et un relevé à conserver.' },
      { t: 'Imaginons une péniche habitée', x: 'Pas de cave, mais un plancher avec des trappes. Pas de voisin mitoyen, mais des provisions chargées à quai par cartons entiers. Nous ouvrons les trappes proches de la cuisine, éclairons l’arrière du réfrigérateur et ne posons que des appâts, à l’écart de l’eau.' },
      { t: 'Imaginons un pavillon vendu dans deux mois', x: 'Les visites commencent, un insecte traverse le plan de travail. Les propriétaires veulent être clairs avec l’acquéreur. Le traitement est lancé aussitôt, les pièges sont relevés avant la signature, et l’attestation rejoint les papiers de la maison.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie contre les cafards à Sartrouville : maison, appartement, location ?',
    paras: [
      '**Vous possédez votre maison.** C’est vous, et vous seul, ce qui a un mérite : aucune autorisation à demander. À Sartrouville, 58,0 % des ménages, soit **12 738**, sont propriétaires (Insee, 2023). Demandez un devis de traitement dès les premiers insectes : tant que la colonie tient dans une pièce, le chantier reste modeste.',
      '**Vous possédez un appartement.** Votre cuisine est à votre charge. Le conduit commun, le local à poubelles et le sous-sol dépendent de la copropriété : le **syndic** passe commande. Demandez que les deux traitements aient lieu le même jour, sinon les insectes circuleront de l’un à l’autre. Si vous louez ce bien, la désinsectisation des parties communes figure parmi les charges récupérables, d’après service-public.fr.',
      '**Vous louez.** La ville compte **8 951 ménages locataires**. L’article 6 de la loi du 6 juillet 1989 leur garantit au départ un logement sans infestation de nuisibles ni de parasites. Alertez le bailleur, privé ou social, par un écrit qui porte une date et des photos. Si le dossier s’enlise, l’**ADIL** renseigne sans frais et un **conciliateur de justice** peut proposer une solution amiable. Ne cessez pas de payer le loyer en attendant ([location, copropriété, nuisibles : le point](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les cafards pour un pavillon de Sartrouville ?', a: 'Il est fixé sur devis, gratuit, selon les pièces touchées et non selon la surface du terrain. À titre de repère, un T1 ou un T2 se traite **dès 120 € TTC**. Envoyez trois photos : la cuisine, le garage, l’endroit où vous avez vu l’insecte ([page tarifs](/tarifs/cafards)).' },
    { q: 'J’ai un jardin aux Dix-Arpents : les cafards viennent-ils de dehors ?', a: 'Pour la petite blatte brune, non : elle vit à l’intérieur. La grosse noire peut passer par un regard ou le bas d’une porte. Un insecte trouvé sous un pot de fleurs est, lui, probablement une bête de jardin. Regardez la forme des antennes et envoyez une photo en cas de doute.' },
    { q: 'Mon immeuble du Plateau a déjà été traité, pourquoi les cafards reviennent-ils ?', a: 'Plusieurs explications sont possibles : un logement où personne n’a ouvert, une gaine non traitée, un appareil réintroduit, des œufs éclos après le passage. Demandez au gestionnaire la date et la liste des appartements visités. Le logement manquant est, bien des fois, celui qu’il faut inspecter.' },
    { q: 'Je pars en RER à 7 heures et rentre à 19 heures : comment organiser le rendez-vous ?', a: 'Prenez un créneau de fin de journée ou de week-end, sans supplément. Le petit déjeuner peut attendre : ne nettoyez pas les traces le matin même. Si un proche ouvre à votre place, envoyez-lui nos consignes et indiquez-nous où vous avez posé des pièges.' },
    { q: 'La Seine est montée et ma cave a pris l’humidité : risque-t-elle d’attirer des cafards ?', a: 'Une cave fraîche et humide peut convenir à la blatte orientale, mais une crue n’apporte pas automatiquement d’insectes. Séchez, jetez les cartons mouillés, contrôlez le tampon du regard et posez deux pièges au ras des murs. Un traitement ne se justifie que si l’un d’eux se remplit.' },
    { q: 'Traitez-vous les cafards sur une péniche habitée à Sartrouville ?', a: 'Oui, pour un bateau qui sert de logement. Indiquez-nous où il est amarré, la longueur du passage à parcourir avec le matériel et l’emplacement des trappes. Le gel y est généralement préféré à la pulvérisation, car les volumes sont petits et l’eau toute proche.' },
    { q: 'Notre véranda sert de cuisine d’été : peut-elle héberger une colonie ?', a: 'Oui, si elle reste chauffée et qu’un réfrigérateur y tourne. Fermée et froide l’hiver, elle ne permet pas aux jeunes germaniques d’aller au bout de leur développement. Contrôlez-la tout de même au printemps, avant d’y ranger vaisselle et provisions.' },
    { q: 'Les enfants ont vu un cafard à l’école ou chez un ami, peuvent-ils en rapporter ?', a: 'C’est possible dans un cartable où traîne un goûter, sans que ce soit une fatalité. Videz le sac dehors, secouez-le, lavez la boîte à goûter. Inutile de traiter la maison par précaution : un piège sous l’évier pendant deux semaines suffit pour savoir.' },
    { q: 'J’achète une maison à Sartrouville : comment vérifier qu’il n’y a pas de cafards ?', a: 'Lors de la visite, demandez à ouvrir le meuble sous évier et à regarder derrière le réfrigérateur. Des grains noirs dans les charnières ou des étuis bruns vides justifient une question au vendeur. Vous pouvez aussi nous demander un avis sur photos avant de vous engager.' },
    { q: 'Mon commerce près de la place des Fusillés doit-il avoir un contrat ?', a: 'Aucun texte n’impose un contrat avec une entreprise précise. Si vous manipulez des aliments, le règlement (CE) n° 852/2004 exige en revanche des procédures contre les nuisibles. Un suivi régulier est une façon simple d’y répondre, avec un registre que vous gardez sur place ([exemple de plan pour un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Combien de temps faut-il rester hors de la maison ?', a: 'Pas une minute si nous posons seulement des appâts. Après une pulvérisation, la pièce traitée reste vide quelques heures puis s’aère ; le reste du pavillon demeure utilisable quand il peut être isolé. Le technicien vous donne l’heure de retour avant de commencer.' },
    { q: 'Nous avons un hamster et un aquarium, faut-il les déplacer ?', a: 'Oui pour une pulvérisation, par prudence : installez la cage dans une pièce non traitée, couvrez l’aquarium et arrêtez la pompe à air le temps indiqué. Avec un gel, il suffit qu’ils ne puissent pas l’atteindre. Prévenez-nous dès la prise de rendez-vous.' },
    { q: 'Le robot de cuisine et la machine à pain peuvent-ils être infestés ?', a: 'Oui, une blatte entre facilement par leurs fentes d’aération et y trouve de la farine. Débranchez l’appareil, retournez-le au-dessus d’un évier clair et observez. Ne vaporisez rien à l’intérieur. Nous vous dirons s’il se nettoie à la vapeur ou s’il vaut mieux s’en séparer.' },
    { q: 'Faut-il vider tous les placards avant votre venue ?', a: 'Non. Nous vous demandons seulement de libérer le dessous de l’évier et l’accès aux appareils. Vider toute la cuisine disperse les insectes et déplace peut-être des œufs dans les cartons. S’il faut aller plus loin, le technicien le fera avec vous, meuble par meuble.' },
    { q: 'Peut-on attraper une maladie à cause des cafards ?', a: 'Le risque existe, sans être systématique. Une blatte se promène sur les déchets puis sur la table, et peut y transporter des microbes. Ses allergènes peuvent aussi aggraver l’asthme. Lavez les surfaces avant de cuisiner, jetez les aliments entamés visités, et consultez votre médecin si un symptôme vous inquiète.' },
    { q: 'Les répulsifs à ultrasons fonctionnent-ils contre les cafards ?', a: 'Nous ne les utilisons pas. Pour une cuisine infestée, nous nous appuyons sur ce que l’université de Californie documente : appâts, pièges, nettoyage et fermeture des accès. Gardez votre budget pour ces moyens-là, dont l’effet peut se contrôler.' },
    { q: 'J’ai utilisé un gel du commerce le mois dernier, faut-il l’enlever ?', a: 'Laissez-le et montrez-le-nous. Un gel durci n’attire plus grand monde, mais son emplacement nous dit ce qui a déjà été essayé. Le technicien retirera les restes si nécessaire avant de poser le sien ([les raisons d’un échec](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Un dimanche soir, je découvre des cafards partout : est-ce une urgence ?', a: 'Oui si vous en voyez dans plusieurs pièces, en pleine lumière ou près d’un bébé. Dans ce cas, téléphonez au lieu d’écrire. Si vous n’avez vu qu’un insecte, une photo le soir et un rendez-vous dans la semaine conviennent très bien. Le tarif ne varie pas.' },
    { q: 'Venez-vous aussi à Houilles et dans les villes d’à côté ?', a: 'Oui. [Houilles](/cafards/houilles), qui touche Sartrouville au sud-est, a sa propre page. Pour Montesson, Carrières-sur-Seine ou Maisons-Laffitte, passez par [cafards dans les Yvelines](/cafards/yvelines) ; pour Argenteuil, Bezons et Cormeilles-en-Parisis, par [cafards dans le Val-d’Oise](/cafards/val-d-oise).' },
    { q: 'Comment vous joindre, et que se passe-t-il ensuite ?', a: 'Un message WhatsApp ou un appel au **07 68 07 72 19**. Nous répondons par l’identification de l’insecte, puis par un devis écrit et gratuit. Vous l’acceptez, vous le refusez ou vous le montrez à votre bailleur : la décision vous appartient et nous ne relançons pas à toute heure.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_SARTROUVILLE,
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
      titre: 'Des cafards à Sartrouville (78500) ? Les sept réponses les plus demandées',
      points: [
        '**Combien ?** Dès 120 € TTC pour un T1 ou un T2 ; devis gratuit pour une maison ([tarifs](/tarifs/cafards)).',
        '**En pavillon ?** On cherche une seule pièce, puis l’objet ou le tuyau qui a tout déclenché.',
        '**En immeuble ?** On inspecte la gaine et l’on interroge les étages voisins.',
        '**Avec quoi ?** Gel, vapeur sèche, insecticide ciblé si nécessaire, rebouchage.',
        '**Faut-il partir ?** Non pour un gel, quelques heures pour une pulvérisation.',
        '**Quand voit-on l’effet ?** À partir d’une semaine environ, avec un contrôle selon le devis.',
        '**Et si ça recommence ?** Garantie d’un an, un message suffit pour la faire jouer.',
      ],
    },
    barometre: 'Combien de foyers sartrouvillois ont des cafards ? Personne ne le sait, et nous ne donnerons pas de pourcentage. Les statistiques de cette page concernent les logements et les familles ; la biologie de l’insecte est empruntée à des universités et à l’encyclopédie en ligne, dont les liens sont listés plus bas.',
    interventionNote: 'Avant, pendant, après : la galerie qui suit montre des cuisines de clients photographiées par nos équipes. Vous y verrez que le refuge tient dans un espace étonnamment réduit, en maison comme en appartement.',
    methodes: {
      titre: 'Gel, vapeur ou pulvérisation : que choisir contre les cafards de Sartrouville ?',
      intro: 'Trois techniques de traitement reviennent dans toutes les conversations. Voici, sans jargon, la question à laquelle chacune répond, et les deux compléments que l’on oublie.',
      items: [
        { t: '« Je veux rester chez moi » : le gel appât', x: 'Déposé en points discrets, il est mangé la nuit puis fait effet dans le refuge. Les travaux de l’université de Californie le placent devant les pulvérisations. Il demande de la patience et une cuisine sans miettes concurrentes.' },
        { t: '« Pas de produit près des biberons » : la vapeur sèche', x: 'Elle tue ce qu’elle touche, insectes et capsules, grâce à la seule chaleur. Elle convient au dossier d’un four, aux roulettes d’un chariot, aux joints. Son point faible : elle n’atteint pas une colonie au fond d’un mur.' },
        { t: '« Il y en a dans trois pièces » : la pulvérisation', x: 'Quand l’infestation a pris de l’ampleur, un insecticide professionnel est dirigé dans les fissures, jamais sur les plans de travail. La famille s’absente, on ventile, puis on laisse travailler les appâts restants.' },
        { t: '« D’où viennent-ils ? » : les pièges', x: 'Une plaque collante coûte peu et parle clairement. Numérotées et datées, quatre plaques montrent en une semaine si le flux arrive du garage, de la gaine ou de la cuisine.' },
        { t: '« Et la prochaine fois ? » : le rebouchage', x: 'Collerette autour du tuyau, grille fine sur une aération, bande sous une porte de cave. Dans une maison agrandie en plusieurs fois, c’est le chantier le plus rentable.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler Allo Nuisible IDF pour des cafards à Sartrouville ?',
      items: [
        { t: 'Parce que nous posons les bonnes questions', x: 'Année d’installation, travaux, voisins, animaux : cinq minutes au téléphone évitent une visite mal préparée.' },
        { t: 'Parce que la méthode change avec le toit', x: 'Maison, appartement, commerce ou péniche : le traitement s’adapte, et l’ordre des recherches aussi.' },
        { t: 'Parce que les produits exigent un certificat', x: 'Le **Certibiocide** encadre l’emploi des insecticides professionnels. Nos techniciens l’ont, et peuvent vous le présenter.' },
        { t: 'Parce que vous comprenez ce qui est fait', x: 'Chaque point de gel est montré, chaque trou nommé. Vous pourrez surveiller seul ensuite.' },
        { t: 'Parce que le prix est connu avant', x: 'Aucune ligne ajoutée sur le pas de la porte, ni pour le soir, ni pour le dimanche.' },
        { t: 'Parce que le suivi existe', x: 'Une attestation, une fiche, un an de garantie. Si l’insecte se montre à nouveau, vous parlez à quelqu’un qui connaît votre cuisine.' },
      ],
    },
    attente: {
      titre: 'Que faire en attendant le technicien, si vous avez des cafards à Sartrouville ?',
      faire: [
        'Demander à chaque membre de la famille **où il en a vu**, enfants compris.',
        'Faire un **croquis** de la maison avec les extensions et les pièces d’eau.',
        'Transvaser **céréales, farine et goûters** dans des boîtes rigides.',
        'Sécher l’**évier et la douche** avant d’aller dormir.',
        'En immeuble, repérer la **trappe de gaine** et dégager l’accès.',
      ],
      eviter: [
        'Déplacer le **congélateur du garage** dans la cuisine.',
        'Pulvériser de l’**insecticide pour jardin** à l’intérieur.',
        'Boucher la **ventilation** avec du ruban adhésif.',
        'Confier vos **cartons de cuisine** à un voisin pendant le traitement.',
        'Attendre que **toute la résidence** soit d’accord pour prévenir le gestionnaire.',
      ],
      note: 'On vous a conseillé le bicarbonate ? Voici [ce que valent les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate).',
    },
    tarifsIntro: 'Une maison de six pièces avec un foyer unique peut demander moins de travail qu’un trois-pièces relié à une gaine infestée. Voilà pourquoi nous refusons de donner un chiffre au mètre carré. Décrivez la situation, joignez des photos, et le devis arrive gratuitement, avec le détail des visites.',
    garantie: {
      titre: 'Que couvre la garantie d’un an contre les cafards à Sartrouville ?',
      paras: [
        'Elle couvre les pièces où nous sommes intervenus. Si des blattes s’y montrent de nouveau dans l’année, prévenez-nous avec une photo : nous revenons examiner, puis nous complétons le traitement. En pavillon, le bilan est rapide, quand il n’y a qu’un foyer à surveiller.',
        'En immeuble, elle a une limite honnête à connaître : nous ne pouvons pas répondre d’un appartement que nous n’avons jamais visité. Si vos pièges se remplissent côté gaine, le document que nous rédigeons aide à obtenir l’ouverture du logement d’où viennent les insectes. La garantie reste valable chez vous pendant ce temps.',
      ],
    },
    pros: {
      titre: 'Vous tenez un commerce ou des bureaux à Sartrouville : comment éviter les cafards ?',
      intro: 'Commerces du centre, locaux des zones du Prunay, des Perriers et des Trembleaux, établissement pour personnes âgées : la question n’est pas de savoir si un carton amènera un jour une blatte, mais si quelqu’un la remarquera.',
      items: [
        { t: 'Alimentation et restauration', x: 'Où sont déballées les livraisons ? Nous y mettons le premier piège, puis nous suivons le trajet jusqu’à la cuisson. Un registre conserve les dates et les résultats.' },
        { t: 'Bureaux et zones d’activité', x: 'Distributeur, réfrigérateur collectif, vestiaires : une visite en dehors des horaires suffit pour contrôler ces trois points.' },
        { t: 'Ehpad et foyers', x: 'Nous préparons l’intervention avec les responsables, chambre par chambre, en évitant les pulvérisations quand un appât peut faire le travail.' },
        { t: 'Gestionnaires d’immeubles', x: 'Plan de colonne, mot d’information aux occupants, relevé des portes restées closes : le dossier est complet pour décider de la suite.' },
      ],
    },
    prevention: {
      titre: 'Comment empêcher les cafards de revenir à Sartrouville ? Cinq questions à se poser',
      items: [
        { t: 'Qu’est-ce qui entre dans la maison ?', x: 'Électroménager reconditionné, cartons de cave, sac de croquettes : tout se regarde à la porte, lampe allumée.' },
        { t: 'Qu’est-ce qui reste chaud la nuit ?', x: 'Box, chaudière, congélateur. Dégagez dix centimètres autour et passez l’aspirateur : le recoin devient moins accueillant.' },
        { t: 'Où l’eau stagne-t-elle ?', x: 'Soucoupe de plante, bac de climatiseur, éponge détrempée. Une cuisine sèche à minuit est une cuisine moins visitée.' },
        { t: 'Qui passe derrière les travaux ?', x: 'Vérifiez vous-même le tour des tuyaux avant que l’artisan ne remonte les caissons. Une photo du mur nu servira longtemps.' },
        { t: 'Qui prévient qui ?', x: 'Au pavillon, un mot au voisin en cas de mur commun. À l’immeuble, un message au gardien ou au conseil syndical dès le premier doute.' },
      ],
    },
    urgence: {
      titre: 'Est-ce une urgence ? Cafards à Sartrouville (78500), les signes qui ne trompent pas',
      paras: [
        'Des blattes en pleine journée, plusieurs tailles à la fois, une odeur persistante dans un placard : trois signes d’une colonie à l’étroit. C’est alors une **urgence**, même sans douleur ni dégât visible. Rangez la nourriture, éloignez les enfants de la pièce la plus touchée et résistez à l’aérosol.',
        'Téléphonez au **07 68 07 72 19**, midi, soir ou dimanche. L’**exterminateur** prépare son matériel selon votre réponse à une seule question : maison ou immeuble ? Le traitement débute par le foyer principal, et vous connaissez le programme des jours suivants avant son départ.',
      ],
    },
    mairieNote: 'À qui s’adresser ? Pas à la mairie de Sartrouville pour une cuisine privée : le propriétaire, le **bailleur** ou le **syndic** décide du traitement. La commune peut être alertée lorsqu’un bâtiment présente un vrai problème d’hygiène que ses responsables laissent sans réponse.',
  },
}

export default fiche
