import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Dans une famille de Villiers-sur-Marne, les acariens se traitent d’abord dans la chambre des enfants, là où peluches, matelas et tapis se touchent.",
    "Nous privilégions les méthodes sans biocide (vapeur sèche, neige carbonique) et gardons l’acaricide pour les logements très garnis en textile.",
    "Budget : dès 120 € TTC, fixé par un devis gratuit, et 1 an de garantie sur le traitement.",
    "Ces animaux microscopiques ne mordent pas et ne donnent pas de boutons alignés ; une rhinite ou un asthme se montre à un médecin.",
    "À savoir ici : le sous-sol de marne bouge et fissure certaines maisons, or une fissure qui laisse entrer l’eau entretient l’humidité dont les acariens vivent.",
  ],
  blocs: [
    { t: "h2", x: "Bébé arrive, l’aîné entre à l’école : le calendrier anti-acariens d’une famille villiéraine" },
    { t: "p", x: "Une chambre d’enfant n’est jamais terminée. Elle change à la naissance, au premier grand lit, à l’arrivée d’un frère. Chaque étape ajoute des tissus, rarement en retire. Le plus simple est donc de profiter de ces moments pour **remettre la pièce à zéro**, au lieu d’attendre une nuit de toux. Voici les étapes où un geste, ou un traitement, a le plus d’effet." },
    { t: "table", head: ["Étape", "Ce qui entre dans la chambre", "À faire à ce moment-là"], rows: [
      ["Avant la naissance", "Lit prêté, vêtements reçus en sac", "Matelas neuf, tout laver avant de ranger"],
      ["Vers un an", "Tapis d’éveil, premières peluches", "N’en garder que quelques-unes, lavables"],
      ["Passage au grand lit", "Matelas d’un cousin ou d’un aîné", "Housse intégrale dès la première nuit"],
      ["Entrée en maternelle", "Doudou qui voyage, manteau posé au lit", "Un crochet près de la porte, doudou lavé le vendredi"],
      ["Chambre partagée", "Second lit, moins d’espace", "Garder un passage libre entre lit et mur"],
    ] },
    { t: "p", x: "Un repère pour les peluches : gardez celles qui passent en machine et offrez-leur un **tour de lavage**. Pour une peluche fragile, quelques jours au congélateur dans un sac fermé tuent les acariens, mais les particules allergisantes restent dedans. Il faut donc la dépoussiérer ou la rincer ensuite." },

    { t: "h2", x: "Une fissure, une tache, un mur froid : l’humidité venue du sol de Villiers" },
    { t: "p", x: "Sous Villiers se trouve de la marne, une glaise qui gonfle quand elle se gorge d’eau et se rétracte en période sèche. Des constructions bougent et se fendent, note Wikipédia. Une fissure n’amène pas d’acariens. Mais si la pluie s’y infiltre, la chambre d’en face devient plus humide, et l’équilibre change en faveur des **acariens du matelas**." },
    { t: "h3", x: "Comment vérifier sans outil" },
    { t: "p", x: "Passez la main sur le mur après deux jours de pluie. Comparez avec une cloison intérieure. S’il est nettement plus froid ou humide, éloignez le lit et photographiez la fissure avec une date écrite au crayon à chaque bout. Vous saurez dans quelques mois si elle avance. Le propriétaire s’adresse à un **professionnel du bâtiment**, le locataire à son bailleur. Nous ne réparons pas les murs, mais nous signalons ce que nous constatons dans le rapport." },
    { t: "h3", x: "Dans les grands immeubles" },
    { t: "p", x: "Aux Hautes-Noues ou aux Luats, le terrain compte moins que la vie quotidienne. Quatre personnes qui se douchent, cuisinent et font sécher leur linge rejettent beaucoup de vapeur dans un volume fermé. La parade tient en une phrase : **chaque source d’eau doit avoir sa sortie d’air**. Hotte en marche pendant la cuisson, porte de la salle de bains fermée après la douche, étendoir près de l’extraction." },

    { t: "h2", x: "Reconnaître une chambre qui a besoin d’un traitement" },
    { t: "p", x: "Les signes varient d’un enfant à l’autre, et tous ne viennent pas des acariens. Un enfant qui se frotte le nez au lever, qui respire par la bouche la nuit ou dont les yeux piquent après une bataille de coussins peut réagir à la poussière de sa chambre. Une plaque sèche dans le pli du coude, une fièvre, une toux grasse racontent **une autre histoire**, à confier au pédiatre." },
    { t: "p", x: "Faites l’essai suivant pendant une dizaine de nuits : lit réduit au minimum, tapis roulé dans le couloir, peluches dans une caisse, fenêtre ouverte matin et soir. Si l’enfant dort mieux, la pièce est en cause, et un traitement a de bonnes chances d’être utile. Si rien ne change, gardez votre argent et consultez. Notre article [les acariens du matelas](/blog/acariens-matelas) détaille ces vérifications." },

    { t: "h3", x: "La chambre des parents compte aussi" },
    { t: "p", x: "Un petit qui finit sa nuit entre ses parents passe d’un matelas protégé à un matelas qui ne l’est pas. Même chose pour les siestes sur le canapé ou chez un grand-parent. Avant de traiter une seconde fois sa chambre, faites la liste des endroits où il dort réellement sur une semaine. Il suffit parfois d’une **housse sur le grand lit** pour que les efforts faits ailleurs servent enfin à quelque chose." },

    { t: "h2", x: "Le jour J : comment nous traitons une chambre d’enfants" },
    { t: "p", x: "Choisissez un jour d’école ou de crèche : la pièce est libre et sèche avant le retour. Le technicien se déplace avec un aspirateur filtrant et un générateur de vapeur sèche, et vous demande de l’aider pour une seule chose, porter les matelas. Il commence par **le haut du lit superposé**, descend, puis finit au sol. Les jouets en plastique restent en place, ils n’intéressent pas les acariens." },
    { t: "ul", items: [
      "Matelas et sommiers traités recto verso, coutures ouvertes à la main.",
      "Tapis de jeu aspiré dans deux directions, puis chauffé.",
      "Fauteuil d’allaitement ou pouf : tissu, dessous et fermeture à glissière.",
      "Rideau et voilage traités sur leur tringle ou mis dans votre machine.",
      "Peluches non lavables regroupées et traitées au froid ou à la vapeur.",
    ] },
    { t: "p", x: "Avant de partir, il vous montre l’état de la grille d’aération, note la température et l’humidité, et remplit l’attestation. Ce document peut servir au bailleur ou à la médecine scolaire si l’école vous demande des précisions sur l’environnement de l’enfant. Les prestations hors chambre d’enfant sont présentées sur la page [traitement anti-acariens en Île-de-France](/services/acariens)." },

    { t: "h2", x: "Pourquoi nous évitons les produits là où dort un petit" },
    { t: "p", x: "Un jeune enfant touche tout et porte tout à la bouche. Dans sa chambre, nous utilisons la chaleur, le froid et l’aspiration, **sans aucun biocide** : c’est ce que nous appelons une méthode écologique. Dans le reste du logement, un acaricide professionnel peut se discuter, par exemple pour un salon et un couloir moquettés dans une maison ancienne. Il ne touche ni jouets, ni draps, ni vêtements." },
    { t: "p", x: "Les bombes du commerce posent un autre souci. Leur parfum et leurs gouttelettes irritent les bronches sensibles, et elles restent à la surface du matelas. Même parmi les professionnels, l’université du Kentucky classe l’acaricide **après** la housse, la réduction des tissus et la baisse de l’humidité. Notre entreprise de désinsectisation suit cet ordre et vous le dira, même si cela réduit la facture." },

    { t: "table", head: ["Lieu", "Méthode de départ", "Quand envisager un produit"], rows: [
      ["Chambre de bébé", "Vapeur sèche, froid sur les petits objets", "Jamais proposé d’emblée"],
      ["Chambre d’adolescent", "Vapeur, tri du dessous de lit", "Seulement si toute la pièce est moquettée"],
      ["Salon familial", "Vapeur sur canapé et tapis", "Mobilier ancien très chargé"],
      ["Combles aménagés", "Aspiration filtrée, vapeur", "Logement resté inoccupé"],
    ] },

    { t: "h2", x: "Une nuit de toux : quoi faire avant demain matin" },
    { t: "p", x: "D’abord l’enfant : s’il respire vite, siffle, creuse le ventre ou ne peut plus parler normalement, appelez le **15**. S’il est seulement gêné, installez-le dans une pièce sans moquette, avec une taie propre et une seule couverture. Laissez les doudous de rechange de côté. N’utilisez ni bougie parfumée, ni encens, ni aérosol assainissant : tous chargent l’air." },
    { t: "p", x: "Le lendemain, téléphonez-nous. Nous répondons en cinq minutes, de jour comme de nuit, et nous vous disons si la demande relève vraiment d’une **urgence** ou peut attendre un créneau pratique. Le prix est identique le week-end. Des traces de piqûres sur les bras changent le diagnostic : dans ce cas, direction la page [punaises de lit à Villiers-sur-Marne](/punaises-de-lit/villiers-sur-marne)." },

    { t: "h2", x: "Écoles maternelles, assistantes maternelles, centre de rééducation : les autres chambres de la ville" },
    { t: "p", x: "La commune compte huit écoles maternelles, un conservatoire de musique et de danse et un centre de rééducation fonctionnelle fondé en 1891. Dans tous ces lieux, des textiles servent à plusieurs personnes. Pour une salle de sieste, nous conseillons de numéroter les couchettes et de faire traiter **le lot entier** pendant les vacances, puis de laver les draps par enfant. Le devis est gratuit, le tarif établi selon le nombre de pièces, et un contrat est possible. Les règles d’hygiène utiles sont réunies dans notre page [crèches et petite enfance](/professionnels/creches)." },
    { t: "p", x: "Une assistante maternelle qui reçoit chez elle peut demander un passage pour la seule pièce d’accueil. Pensez au parc, au matelas de voyage et au tapis d’éveil : ces objets légers sont les plus utilisés et les moins lavés." },

    { t: "h2", x: "Tenir toute l’année scolaire sans y passer ses dimanches" },
    { t: "p", x: "**Septembre** : on lave la couette avant de la remettre, on contrôle les grilles. **Vacances d’automne** : on trie les peluches avec l’enfant, trois qui restent, les autres en caisse fermée. **Décembre** : un jouet en tissu qui arrive passe d’abord en machine. **Février** : on vérifie que le chauffage de la chambre ne dépasse pas ce qu’il faut. **Printemps** : on aère davantage, sauf avis contraire du médecin en cas d’allergie aux pollens. **Juillet** : le lit reste nu pendant les départs." },
    { t: "p", x: "Le problème revient le plus souvent par un couchage hérité, un matelas de voyage humide rangé en cave ou une chambre où l’on s’est remis à étendre le linge. Un exterminateur peut revenir, mais corriger ce détail coûte moins cher. Pour comparer avec la ville d’à côté, voyez [acariens à Champigny-sur-Marne](/acariens/champigny-sur-marne)." },
  ],
  faq: [
    { q: "On nous donne un lit de bébé et son matelas : pouvons-nous les utiliser ?", a: "Gardez le lit, remplacez le matelas. La structure en bois se nettoie avec un chiffon humide et sèche vite. Un petit matelas déjà utilisé contient au contraire l’humidité et les résidus d’un autre enfant, sans parler des taches invisibles. Si le budget est serré, posez au minimum une housse intégrale neuve, après un traitement à la vapeur et un séchage complet." },
    { q: "Le chantier de la ligne 15 fait-il venir des acariens dans les logements ?", a: "Non. La terre et le béton ne contiennent pas ce dont ils se nourrissent. La poussière de travaux peut en revanche irriter le nez et les yeux, ce qui prête à confusion. Essuyez les rebords de fenêtre avec un chiffon humide, aérez aux heures calmes et nettoyez les filtres d’aération. Si la gêne persiste loin du chantier, parlez-en à votre médecin." },
    { q: "Mes deux enfants dorment dans 9 m² : comment limiter les dégâts ?", a: "Libérez le sol et le bord du lit. Un lit superposé contre une cloison intérieure, une seule caisse de jouets en tissu et un rangement fermé pour les vêtements suffisent à changer l’air de la pièce. Aérez pendant l’école, laissez la porte ouverte la nuit si vous le pouvez. Faites traiter les deux matelas le même jour, sinon le second recharge la chambre." },
    { q: "Une fissure traverse le mur de la chambre : le traitement sert-il quand même ?", a: "Il soulage, mais il ne tiendra pas si l’eau continue d’entrer. Faites d’abord constater l’origine de la fissure et protégez l’extérieur. En attendant, éloignez le lit, surveillez l’humidité et gardez la housse fermée. Si la commune a été reconnue en état de catastrophe naturelle après une sécheresse, votre assureur vous dira si vous pouvez déclarer le dommage, et dans quel délai." },
    { q: "Le doudou de ma fille ne la quitte jamais : quand le laver ?", a: "Le week-end, pendant la sieste ou une sortie, à 60 °C si l’étiquette le permet et avec un séchage complet. L’idéal est d’en avoir deux identiques, alternés dès le plus jeune âge. Si le lavage est impossible, un passage au froid suivi d’un bon dépoussiérage réduit déjà la charge. Le jour de notre intervention, nous pouvons le traiter en premier pour le lui rendre vite." },
    { q: "La gardienne de l’immeuble dit que les acariens viennent des vide-ordures : est-ce vrai ?", a: "Non, un vide-ordures attire plutôt des blattes, des moucherons ou des souris. Les acariens de la poussière dépendent des textiles et de l’humidité de votre logement. Si vous voyez des insectes sortir de la gaine, c’est un signalement à faire au bailleur, avec photo. Si vous éternuez au lit sans rien voir, commencez par l’oreiller, le matelas et la ventilation." },
    { q: "Acceptez-vous d’intervenir pour une seule chambre dans un grand pavillon ?", a: "Bien sûr, c’est même notre conseil habituel pour débuter. La chambre concernée est traitée à partir de 120 € TTC, et vous observez le résultat pendant quelques semaines avant d’aller plus loin. Rien ne vous oblige à prendre d’autres pièces. Si plus tard vous ajoutez le salon ou une chambre d’amis, nous repartons du premier rapport pour établir un nouveau devis gratuit." },
    { q: "Un parent asthmatique nous garde nos enfants chez lui : que lui recommander ?", a: "Proposez-lui de commencer par la pièce où il se tient le plus : son fauteuil, son lit, le tapis du séjour. Les enfants apportent des peluches, des manteaux et parfois un matelas de voyage ; laissez ces affaires dans une seule pièce. Une aération avant et après la garde aide aussi. Son médecin doit rester informé de toute aggravation, même légère." },
    { q: "Les lingettes ou draps « spécial acariens » sont-ils utiles ?", a: "Aucun ne remplace le trio housse intégrale, lavage chaud et air sec. Un drap traité perd son effet au fil des lavages et peut contenir une substance que vous ne souhaitez pas dans un lit d’enfant ; lisez l’étiquette. Avant d’acheter, regardez si le produit atteint l’intérieur du matelas. Si la réponse est non, l’argent sera mieux placé dans une housse lavable." },
    { q: "Peut-on traiter pendant les vacances, en notre absence ?", a: "Oui, si une personne de confiance nous ouvre et reste joignable. L’absence de la famille est même un avantage : les matelas sèchent tranquillement et la pièce s’aère plus longtemps. Laissez les lits défaits, les étiquettes visibles et une liste de ce que vous voulez faire traiter. Nous envoyons les photos, le rapport et l’attestation à la fin, avec les réglages conseillés pour votre retour." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), Vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Santé.fr, Comment limiter la présence d’acariens dans son logement ?", url: "https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Wikipédia, Villiers-sur-Marne (sous-sol, quartiers, écoles, santé)", url: "https://fr.wikipedia.org/wiki/Villiers-sur-Marne" },
  ],
}

export default fiche
