import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95637',
  signes: {
    titre: 'Punaises de lit à Vauréal : six photos pour en avoir le cœur net',
    intro: 'On croit voir l’insecte partout dès que l’on en a entendu parler. Ces six repères ramènent l’enquête à des faits. Travaillez à genoux, au niveau du sommier : c’est de là que l’on voit le mieux.',
    items: [
      'Un petit ovale plat, brun chaud, de 5 à 7 mm. Il marche, ne saute pas, et disparaît sous la première latte. Aux **Toupets**, sondez aussi la glissière du volet roulant près du lit.',
      'Plus petites que leurs aînées, de 1,5 à 4,5 mm, et d’un beige qui se confond avec le bois clair. Éclairez de côté : leur ombre les trahit avant leur couleur.',
      'Des grains pâles, soudés au support. Dans une maison de pierre du **Village**, les fissures d’une poutre basse et l’arrière d’un volet de bois sont à voir en priorité.',
      'Du noir mat, sur la toile du sommier ou au dos du chevet. Une tache isolée intrigue, une rangée de taches raconte un passage répété vers le dormeur.',
      'Sur un bras, trois boutons à la suite ; sur l’autre, rien. La peau informe mal, le lit informe bien. Prenez la photo des deux et laissez le technicien les rapprocher.',
      'Le regroupement complet, avec mues et déjections, est le signe d’une présence qui dure. S’il se trouve dans un canapé, continuez à vivre ailleurs dans la pièce, sans le déplacer.',
    ],
  },
  chiffres: {
    titre: 'Vauréal en neuf chiffres : où chercher les punaises de lit dans une ville de grandes maisons',
    intro: 'La commune comptait 385 logements en 1982, puis 3 309 en 1990. En une poignée d’années, le plateau s’est couvert de foyers. Ces habitants ont vieilli avec leurs murs, et les pièces ont changé d’usage.',
    lignes: [
      { i: 'Maisons', v: '4 002, soit 61,6 % des logements', x: 'La recherche s’y organise par niveau. Un étage pour les chambres, un autre pour le salon : on finit le premier avant de passer au suivant.' },
      { i: 'Bâtis de 1971 à 1990', v: '3 008, soit 49,7 % des résidences principales', x: 'Une construction sur deux environ partage les mêmes doublages de murs, coffres et huisseries.' },
      { i: 'Bâtis de 2006 à 2020', v: '1 415, soit 23,4 %', x: 'Des logements récents, où un meuble apporté compte bien plus que l’état des plinthes.' },
      { i: 'Cinq pièces ou plus', v: '2 631, soit 43,2 %', x: 'Au moins quatre portes de chambre possibles. L’inspection complète prend du temps, le traitement peut rester partiel.' },
      { i: 'Deux-pièces', v: '906, soit 14,9 %', x: 'Ils étaient 539 en 2012. Un premier logement pour deux signifie aussi deux literies qui se rencontrent.' },
      { i: 'Habitants de 65 à 79 ans', v: '1 754, contre 546 en 2012', x: 'Les parents des années 1980 sont devenus grands-parents, avec des chambres d’enfants vides.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '16,6 ans', x: 'Moquettes, armoires et sommiers ont parfois le même âge : ils méritent une vraie révision.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '526, soit 8,6 %', x: 'Un groupe réduit, mais celui dont les cartons, les canapés et les matelas viennent de changer d’air.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'La famille de passage occupe la chambre d’un enfant parti, un lit que personne ne regarde plus.' },
    ],
    note: 'Références : Insee, recensement 2023 (avec rappel des années 1982, 1990 et 2012) et hôtellerie au 1er janvier 2026. On y lit l’histoire d’un plateau bâti très vite. On n’y lit pas le nombre de logements infestés : aucun organisme ne le publie pour Vauréal.',
  },
  logements: {
    titre: 'Votre adresse à Vauréal, votre méthode contre les punaises de lit',
    intro: 'Entre le bord de l’Oise et le Cœur de ville, la pente change tout, y compris la façon de conduire un traitement des punaises de lit. En bas, on suit les fentes du bois ; en haut, on suit les meubles et les habitudes de ceux qui les utilisent.',
    lignes: [
      { l: 'Pavillon des Toupets ou du Boulingrin', risque: 'Chambres sur palier, volet roulant, ancien lit d’enfant', methode: 'Visite de tous les couchages, **neige carbonique** sur ceux qui sont touchés', preparer: 'Rouvrir les chambres fermées, y mettre de la lumière' },
      { l: 'Maison du Village', risque: 'Poutres, plancher, murs épais', methode: '**Vapeur sèche** au plus près du bois, froid sur les tissus', preparer: 'Écarter les meubles légers, sans les monter à l’étage' },
      { l: 'Appartement du Cœur de ville', risque: 'Banquette, lit coffre, plinthes du séjour', methode: 'Protocole **mixte**, voisins immédiats contrôlés', preparer: 'Prévenir le syndic avant de fixer la date' },
      { l: 'Deux-pièces d’un jeune couple', risque: 'Sommier d’occasion, valises sous le lit, plaid', methode: 'Froid sur la chambre et le canapé, recherche au bas des murs', preparer: 'Séparer les affaires de chacun dans des sacs distincts' },
      { l: 'Maison mitoyenne rue des Marais', risque: 'Mur partagé, combles aménagés', methode: 'Vapeur sur les boiseries, contrôle proposé au voisin accolé', preparer: 'Lui laisser un mot avec notre numéro' },
      { l: 'Studio ou T1', risque: 'Couchage, penderie et bureau dans la même pièce', methode: '**Cryogénie** du convertible, puis des textiles qui restent', preparer: 'Faire partir une seule machine à 60 °C, bien triée' },
    ],
    fin: 'Seul le studio ou le T1 a un prix de départ fixe, **290 € TTC** avec deux passages compris. Les autres logements sont chiffrés gratuitement, sur photos. Voyez ce que recouvre le [tarif d’un traitement des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vauréal, du bord de l’Oise au plateau : guide de survie d’une maison sans punaises de lit',
    intro: 'Sept épisodes de la vie vauréalienne, choisis parce qu’ils font voyager un matelas, un manteau ou une couverture.',
    blocs: [
      {
        t: 'La chambre de l’enfant parti : musée, débarras ou piège',
        paras: [
          'Aux Toupets, quartier ouvert en 1984, bien des chambres ont vu grandir quelqu’un puis partir. Les posters sont restés, le lit d’une place aussi. On y range un sèche-linge, une valise, trois couettes. Un neveu y passe une nuit en août. Cette pièce-là cumule un couchage, des textiles et l’absence de regard, soit à peu près tout ce qui permet à un insecte de rester inaperçu.',
          'Rendez-lui un usage clair. Si elle devient un bureau, enlevez le lit au lieu de le couvrir de coussins. Si elle reste une chambre, faites le lit avec des draps clairs et changez-les entre deux occupants, même après une seule nuit. Aérer la pièce ne la vide pas de ses occupants : une punaise adulte tient plusieurs mois sans repas, et un matelas nu contre un mur la protège très bien.',
          'Une fois par saison, donnez dix minutes à cette pièce. Lampe sous le sommier, coup d’œil dans les tiroirs, inspection de la couette de réserve. Pour savoir où insister, relisez la page [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit). Notez la date au crayon sur le bois du sommier, elle vous dira l’an prochain si vous avez tenu parole. Si vous trouvez des taches, ne videz pas la chambre dans le couloir : refermez la porte et prenez des photos. Commencer un **traitement des punaises de lit** par la pièce la moins habitée étonne parfois, mais c’est elle qui réensemence les autres.',
        ],
      },
      {
        t: 'Emménager à deux dans 40 m² : deux passés, un seul lit',
        paras: [
          'Le nombre de deux-pièces habités est passé de 539 à 906 depuis 2012. Tout s’y joue le premier week-end : son canapé à lui, sa commode à elle, un matelas acheté à une connaissance. Avant la grande installation, posez-vous chacun la question sans détour. Quelqu’un a-t-il eu des boutons inexpliqués ces derniers mois ? Dans l’immeuble précédent, un voisin a-t-il parlé d’insectes ?',
          'Gardez les deux mobiliers séparés pendant la première inspection. Une moitié du séjour pour l’un, l’autre moitié pour l’autre. S’il y a une trace, vous saurez à qui elle appartient, et surtout où elle était avant. Cette information aide le propriétaire du logement quitté autant que vous. Choisissez ensuite le meilleur des deux lits, le plus simple à examiner, pas le plus décoratif. L’autre se donne ou se vend après un contrôle honnête, jamais dans la précipitation d’un dernier trajet.',
          'Les studios et les petits logements ont un avantage : tout s’inspecte en une heure. Profitez-en avant de visser les étagères. Démontez la tête de lit, passez la lampe dans les perçages, remontez. Mettez les couvertures anciennes à 60 °C, ou au congélateur à −20 °C pendant 72 heures au moins quand elles craignent l’eau chaude. Vous commencerez à deux, et seulement à deux.',
        ],
      },
      {
        t: 'Vingt invités, vingt manteaux sur le lit : la soirée anniversaire',
        paras: [
          'Dans un pavillon, le vestiaire est toujours le même : le lit des parents. Doudounes, sacs à main et écharpes s’y empilent pendant quatre heures, puis repartent. Le danger reste modeste, car la punaise préfère un meuble tranquille à un manteau que l’on secoue. Il n’est pourtant pas nul, et il s’évite avec un simple portant installé dans l’entrée ou au garage.',
          'Si vous êtes vous-même en plein traitement, prenez le problème dans l’autre sens. Vous pouvez recevoir à déjeuner, à condition que personne ne dorme sur place et que les affaires restent loin des chambres. Dites-le aux plus proches ; ils comprendront pourquoi le lit n’est pas disponible. Reportez les nuits d’enfants après la seconde visite, puis quelques semaines de calme.',
          'Le lendemain d’une fête, une vérification légère suffit. Passez la main sur la couverture, regardez les coutures du dessus-de-lit, aspirez le canapé. Inutile de laver toute la maison parce qu’un invité s’est gratté le poignet. Un drap clair, observé pendant une semaine, donnera une réponse plus fiable qu’un souvenir de conversation. S’il se tache, vous aurez une date précise à nous indiquer, et la liste des personnes à prévenir sera courte.',
        ],
      },
      {
        t: 'Village et plateau : une même famille, trois adresses, une seule machine à laver',
        paras: [
          'Les grands-parents en bas près de la rivière, un fils au Boulingrin, une fille dans un appartement du Cœur de ville : la commune est assez petite pour que les familles se partagent tout. La machine de l’un dépanne l’autre, les lits de camp tournent, les plats à gratin voyagent dans des sacs isothermes. L’insecte profite des deux premiers, jamais du troisième.',
          'Quand une des trois maisons est touchée, réunissez-vous par téléphone plutôt qu’autour d’un repas. Listez ce qui a circulé depuis deux mois : draps, duvets, poussette, siège d’appoint. Chaque foyer inspecte ce qu’il a reçu. Le linge du logement infesté ne va plus chez les autres, sauf enfermé dans un sac, versé directement dans le tambour, et lavé à 60 °C.',
          'Traiter les trois adresses par précaution n’a pas de sens si deux d’entre elles sont saines. Les contrôler en a un. Envoyez-nous des photos de chaque literie en précisant laquelle vient d’où ; nous vous dirons où une visite s’impose. Chaque logement a son propre devis, donc chacun garde la main sur sa décision et sur ses horaires. En parallèle, chacun garde son lit : partir dormir chez sa sœur « en attendant » est la manière la plus rapide d’écrire une quatrième adresse sur la liste.',
        ],
      },
      {
        t: 'Dimanche soir, la tentation de la bombe insecticide',
        paras: [
          'Il est vingt-deux heures, vous venez d’en écraser une, et l’armoire du garage contient un vieil aérosol. Reposez-le. Ces produits font fuir les adultes vers d’autres pièces et laissent les œufs en place. Vous aurez l’illusion d’un succès pendant quelques nuits, puis des piqûres dans une chambre jusque-là tranquille. Le technicien, lui, devra chercher deux fois plus loin.',
          'Votre soirée peut servir autrement. Photographiez l’insecte, même écrasé, avec un repère de taille. Notez l’heure et l’endroit. Tirez le lit à dix centimètres du mur, sans changer de pièce, et mettez les draps dans un sac fermé pour la machine du lendemain. Voilà ce que nous vous demanderions au téléphone, avant même de parler de surface ou de prix. Le reste peut attendre qu’il fasse jour.',
          'Méfiez-vous aussi des recettes qui circulent entre amis, poudres et parfums compris. Avant d’en répandre dans une chambre d’enfant, lisez ce que nous écrivons sur la [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit) et sur les [répulsifs](/blog/repulsif-punaises-de-lit). Dites-nous toujours ce que vous avez utilisé, sans craindre un reproche : cette information modifie la préparation de la visite et parfois le choix de la méthode.',
        ],
      },
      {
        t: 'Au bureau, à Cergy ou ailleurs : en parler au travail ?',
        paras: [
          'Vous avez mal dormi, vos bras sont marqués, et la réunion commence à neuf heures. Rien n’oblige à raconter sa vie. Une précaution, en revanche, a du sens : accrocher sa veste à une patère au lieu de la jeter sur le fauteuil commun, et garder son sac fermé au pied du bureau. Un lieu où personne ne dort convient mal à cet insecte, mais un vêtement peut en transporter un.',
          'Le cas change si vous trouvez une punaise sur votre poste, dans une salle de repos avec lit ou dans un foyer où vous assurez des nuits. Prévenez alors le responsable, avec une photo et une date. Il fera vérifier l’endroit. Prévenez-le par un message sobre, sans mise en copie générale : la rumeur va plus vite que l’inspection, et elle désigne toujours quelqu’un. Si vous avez un doute sur vos propres affaires, videz votre casier et regardez-en le fond avec la lampe du téléphone.',
          'De retour à Vauréal, changez-vous dans l’entrée ou la salle de bains les soirs de doute. Les vêtements partent en machine, les chaussures restent sur le carrelage. Cette routine n’a d’intérêt que pendant quelques semaines ; au-delà, elle entretient l’inquiétude plus que la prudence. Nos réponses pour les salariés sont réunies dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Ce que l’on touche en dernier : canapé, jeux vidéo et panier du chat',
        paras: [
          'Une fois les chambres vues, on s’arrête par fatigue. Or le séjour est la deuxième pièce où l’on s’endort. Dans les maisons du plateau, un grand canapé d’angle fait face à l’écran, avec un plaid, trois coussins et une manette entre deux assises. Retirez tout, soulevez chaque coussin, éclairez la toile du dessous. Les coutures arrière, contre le mur, méritent un second passage. Prenez une photo du dessous avant de le reposer : la toile agrafée est l’endroit que l’on regarde le moins, et elle en dit long.',
          'Demandez qui s’y assoupit et de quel côté. Un adolescent qui joue tard, un père qui s’endort devant le match, un bébé que l’on berce : ces habitudes dessinent la zone à inspecter. Regardez aussi le fauteuil où le chat a ses quartiers. Son coussin se déhousse et se lave à 60 °C ; l’animal, lui, n’a pas besoin d’un traitement contre un insecte qui cherche avant tout les humains endormis.',
          'Si le canapé est touché, il ne part pas pour autant à la déchetterie. Le froid convient aux tissus, la vapeur au châssis de bois. Laissez-le à sa place, ne le recouvrez pas d’un drap « pour les empêcher de sortir », et signalez les parties qui se démontent. Tout ce qu’il faut vérifier figure dans [punaises de lit et canapé](/blog/punaises-de-lit-canape). Le technicien vous dira si l’assise se récupère, avant que vous n’en ayez choisi une nouvelle.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Vauréal : le récit d’un pavillon des Toupets',
    intro: 'Exemple type : des grands-parents, cinq pièces, un petit-fils venu passer une semaine et reparti avec des boutons. La chambre concernée était inoccupée depuis des mois.',
    etapes: [
      { t: 'L’appel des parents', x: 'Le petit-fils se gratte. Sa grand-mère soulève le matelas de l’ancienne chambre, voit des points noirs et nous écrit sur WhatsApp, photo à l’appui.' },
      { t: 'Le devis gratuit', x: 'Une chambre certaine, une autre à vérifier. Nous envoyons un prix par écrit, avec les deux passages compris, sans attendre une première visite. Les grands-parents le relisent avec leur fille avant de donner leur accord.' },
      { t: 'La remise en ordre', x: 'On vide les tiroirs sous le lit dans la pièce, on lave la literie à 60 °C, on dégage les plinthes. Les cartons du couloir ne bougent pas. Le grand-père note sur chaque sac ce qu’il contient et la date du lavage.' },
      { t: 'Le technicien sur place', x: 'Il commence par la chambre du petit-fils, poursuit par celle des grands-parents, le bureau et le canapé. Le traitement se concentre sur les zones où il trouve des traces.' },
      { t: 'Le rendez-vous suivant', x: 'Dix à quinze jours plus tard, il revient. Les parents, de leur côté, ont contrôlé le lit de l’enfant et envoyé une photo rassurante. Leur logement n’a donc pas besoin d’un traitement des punaises de lit, seulement d’un œil attentif.' },
      { t: 'Avant les prochaines vacances', x: 'La garantie d’un an est en cours. La grand-mère remplace le couvre-lit épais par un drap clair et inspecte le sommier avant chaque séjour.' },
    ],
  },
  choisir: {
    titre: 'Faire venir une entreprise contre les punaises de lit à Vauréal : six points à ne pas négliger',
    intro: 'Prenez l’appel dans la chambre, devant le lit. Vous répondrez mieux aux questions, et vous jugerez mieux celles que l’on vous pose.',
    criteres: [
      { t: 'La curiosité', x: 'Un exterminateur attentif veut savoir qui dort où, depuis quand, et ce qui est entré dans la maison. S’il ne demande rien, il ne cherchera rien. Préparez vos réponses avant l’appel, elles accélèrent le devis.' },
      { t: 'La transparence du tarif', x: 'Vous devez obtenir un total écrit et gratuit avant la visite. Un appartement ou une maison se chiffre sur photos et description.' },
      { t: 'La formation', x: 'Le Certibiocide est exigé pour appliquer un insecticide professionnel. Demandez une copie lisible, avec sa date. Le technicien doit aussi pouvoir vous dire où il emploiera ce produit, et où il s’en passera.' },
      { t: 'Le respect de vos meubles', x: 'Jeter ne doit pas être la première réponse. Une société de désinsectisation équipée pour le froid et la vapeur examine d’abord ce qui se conserve. Un lit gardé, c’est aussi un déménagement de matelas en moins dans l’escalier.' },
      { t: 'La deuxième venue', x: 'Date envisagée, pièces revues, coût déjà compris : ces trois éléments doivent figurer sur le devis que vous signez.' },
      { t: 'Le recours', x: 'Que se passe-t-il si une chambre traitée se réinfeste ? Notre garantie écrite répond pendant un an, attestation à l’appui.' },
    ],
  },
  faq: [
    { q: 'Mon fils a dormi chez ses grands-parents, infestés : que laver ?', a: 'Lavez à 60 °C tout ce qui était dans la chambre avec lui : pyjama, vêtements portés ou non, doudou si l’étiquette l’autorise. Ouvrez le sac sur un sol carrelé et inspectez ses coutures. Contrôlez ensuite son lit chaque semaine pendant un mois. Sans trace nouvelle, aucun traitement n’est nécessaire.' },
    { q: 'Les punaises de lit peuvent-elles vivre dans un volet roulant ?', a: 'Elles peuvent se cacher dans un coffre ou une glissière si le lit est tout proche, car elles recherchent des fentes étroites près du dormeur. N’ouvrez pas le mécanisme vous-même. Prenez une photo des bords et des taches éventuelles : le technicien l’inspectera après la literie et les plinthes.' },
    { q: 'Peut-on dormir dans le canapé si la chambre est infestée ?', a: 'Non, il vaut mieux garder son lit habituel. Les insectes cherchent le dormeur et risqueraient de le suivre jusqu’au séjour, qu’il faudrait alors traiter aussi. Laissez la literie en place, changez les draps à 60 °C et notez vos observations. Notre équipe peut intervenir en soirée ou le week-end sans majoration. Dites-nous s’il y a urgence, par exemple un nourrisson dans la chambre voisine.' },
    { q: 'Un pavillon récent de Vauréal est-il mieux protégé ?', a: 'Non, l’âge du bâtiment ne fait pas barrière. Un mur neuf offre moins de fissures, mais un cadre de lit, une tête capitonnée ou une valise suffisent à l’insecte. La différence se fait sur la recherche, plus rapide quand les murs sont lisses. Les bagages et les meubles restent à contrôler partout.' },
    { q: 'Que faire d’une punaise morte trouvée sous un lit ?', a: 'Gardez-la dans un petit bocal ou sur du ruban adhésif, puis photographiez-la. Elle peut dater d’une ancienne infestation comme d’une présence actuelle. Cherchez autour d’elle des taches fraîches, des mues ou des insectes vivants. En l’absence d’autre indice, surveillez le lit plusieurs semaines ; sinon, demandez-nous un avis gratuit.' },
    { q: 'La piste cyclable et la nature proche présentent-elles un risque ?', a: 'Non, ni les coteaux boisés ni les chemins ne servent d’habitat à la punaise de lit. Elle vit à l’intérieur, près des personnes qui dorment. Une promenade ne justifie aucune précaution particulière contre elle. Les moments à surveiller sont les nuits passées ailleurs, les meubles d’occasion et les literies prêtées.' },
  ],
}
export default plus
