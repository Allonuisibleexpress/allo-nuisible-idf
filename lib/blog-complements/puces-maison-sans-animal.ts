import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Combien de temps une puce peut-elle vivre sans animal ?" },
    { t: 'p', x: "**De quelques jours à un an, selon qu'elle est sortie ou non de son cocon.** Tant qu'elle reste enfermée, la jeune puce économise ses réserves. L'université de Californie donne jusqu'à **12 mois** d'attente quand il fait frais. L'université d'État du Mississippi parle elle aussi de nombreux mois, voire d'un an. Une fois dehors, elle doit piquer." },
    { t: 'table', head: ["Stade", "A-t-il besoin d'un animal ?", "Durée possible", "Où le trouver"], rows: [
      ["Œuf", "Non", "Éclosion en 2 à 5 jours environ", "Au sol, sous les coussins, là où l'hôte se couche"],
      ["Larve", "Non, mais il lui faut du sang séché laissé par les adultes", "8 à 15 jours, bien plus au frais", "Fond des tapis, dessous de meubles"],
      ["Cocon", "Non", "1 à 4 semaines, jusqu'à 12 mois au frais", "Plinthes, fentes, moquette"],
      ["Adulte sorti du cocon", "Oui, pour se nourrir et pondre", "Peut tenir plusieurs mois sur ses réserves", "Au sol, puis sur vos chevilles"],
    ] },
    { t: 'p', x: "Ce tableau donne une réponse rassurante à une question fréquente : **sans animal, une infestation finit par manquer de carburant**, car les larves se nourrissent surtout des déjections de puces adultes gorgées de sang. Le problème est le délai. Des cocons déjà formés peuvent libérer des puces pendant des mois, une par une, à chaque passage dans la pièce." },
    { t: 'p', x: "L'université du Maryland cite le cas de logements de vacances restés **vides six mois** et encore infestés. Celle du Mississippi décrit une maison inoccupée depuis cinq mois où les nouveaux arrivants, sans animal, se font piquer dès l'installation. Si votre situation ressemble à la première, lisez [puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide)." },
    { t: 'img', src: '/blog/cocons-puces-plinthe.jpg', alt: "Cocons de puces couverts de poussière sur une moquette le long d'une plinthe, à côté d'une règle graduée", legende: "Des **cocons de puces** au pied d'une plinthe, à côté d'une règle en millimètres. Habillés de poussière, ils ressemblent à de simples peluches.", credit: 'Auguste Le Roux', licence: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Ctenocephalides_felis,_cocons_le_long_d%27une_plinthe.JPG' },

    { t: 'h2', x: "Retrouver la source en 20 minutes : l'enquête pièce par pièce" },
    { t: 'p', x: "**L'endroit où vous êtes piqué donne souvent la direction à suivre.** Une puce du chat saute à une quinzaine de centimètres de haut (université du Kentucky) : elle ne traverse pas un appartement d'un bond. Mettez des chaussettes claires montantes, passez deux minutes dans chaque pièce et notez où les premières apparaissent." },
    { t: 'table', head: ["Où elles apparaissent", "Piste à vérifier en premier", "Le geste qui confirme"], rows: [
      ["Dans toutes les pièces, dès l'emménagement", "Animal de l'occupant précédent", "Demander au bailleur ou au vendeur si un chat ou un chien vivait là"],
      ["Près d'une cheminée ou sous une trappe", "Animal sauvage dans le conduit ou les combles", "Écouter le soir, chercher crottes et poils"],
      ["Contre une fenêtre ou une porte de balcon", "Nid de pigeon sur le rebord ou le balcon", "Regarder dehors, sous l'appui et derrière les pots"],
      ["Cuisine, bas des placards", "Souris ou rats", "Chercher des crottes derrière le réfrigérateur"],
      ["Autour d'un seul meuble", "Fauteuil, tapis ou canapé d'occasion", "Retourner les coussins, examiner les coutures"],
      ["Au rez-de-chaussée, près d'une bouche d'aération", "Chat errant sous le bâtiment", "Regarder le vide sanitaire depuis la trappe, sans y entrer"],
      ["À l'entrée seulement", "Puces rapportées sur le bas du pantalon", "Penser au lieu fréquenté la veille : cave, jardin, logement avec animaux"],
    ] },
    { t: 'p', x: "Deux pistes se croisent parfois. Un logement ancien peut avoir gardé des cocons du chat précédent et abriter des souris. Dans ce cas, occupez-vous d'abord des rongeurs encore présents, puis des sols, sans laisser traîner entre les deux : une source active réinfeste un logement propre. Notez aussi la date des premières piqûres et ce qui a changé juste avant (meuble livré, travaux, visite, dératisation) : cette date désigne souvent la cause." },

    { t: 'h2', x: "Puce de chat, de rat ou de pigeon : est-ce que ça change quelque chose ?" },
    { t: 'p', x: "**Pour vos chevilles, peu ; pour le traitement, beaucoup.** À l'œil nu, toutes se ressemblent : brunes, plates sur les côtés, longues de 1 à 3 mm. L'identification sûre se fait sous une loupe binoculaire. L'important est de savoir quel animal les nourrit, car c'est lui qu'il faudra éloigner en plus du traitement des sols." },
    { t: 'table', head: ["Puce", "Hôte habituel", "Quand y penser sans animal domestique"], rows: [
      ["Puce du chat", "Chat, chien, mais aussi chats errants et petits mammifères sauvages", "Emménagement, retour d'absence, vide sanitaire ouvert"],
      ["Puce du rat", "Rat surmulot, à défaut souris, chien, chat ou humain", "Bruits de rongeurs, ou dératisation terminée depuis peu"],
      ["Puces d'oiseaux", "Pigeons et autres oiseaux, dans la litière du nid", "Nid abandonné sur un balcon ou dans un conduit"],
    ] },
    { t: 'p', x: "La puce du rat a mauvaise réputation, car elle transmet la peste et le typhus murin dans les régions tropicales et subtropicales où ces maladies circulent. Inutile de vous alarmer pour un appartement francilien. Fièvre, éruption étendue ou piqûres qui s'infectent : appelez votre médecin et parlez-lui des puces. Pour les boutons eux-mêmes, voyez [piqûre de puce, la reconnaître et la soulager](/blog/piqure-de-puce-reconnaitre-soulager)." },
    { t: 'img', src: '/blog/ancien-nid-pigeon-fientes-balcon.jpg', alt: "Angle de balcon couvert de fientes sèches et de brindilles d'un ancien nid de pigeon", legende: "Un **ancien nid de pigeon** dans un angle de balcon. Quand les oiseaux partent, les parasites du nid perdent leur hôte : c'est une piste à vérifier.", credit: 'HTO', licence: 'domaine public', page: 'https://commons.wikimedia.org/wiki/File:Pigeons%27_balcony.JPG' },

    { t: 'h2', x: "Un animal dans la cheminée ou sous le toit : la source que personne ne voit" },
    { t: 'p', x: "**Sans animal domestique, pensez à un animal sauvage installé dans la structure.** Les universités du Kentucky et du Maryland le signalent toutes deux : un animal logé dans un comble, un conduit ou un vide sanitaire peut fournir des puces à toute la maison. Leurs exemples sont américains, ratons laveurs et opossums. En Île-de-France, cherchez plutôt un chat errant, une fouine, un lérot, des rats ou des pigeons." },
    { t: 'ul', items: [
      "**Des pas lourds la nuit** au plafond, suivis de silences : un animal de la taille d'un chat.",
      "**Des courses légères et rapides** : souris, rat noir ou [lérot dans le grenier](/blog/lerot-grenier-combles).",
      "**Des roucoulements** dans un conduit : un pigeon, avec son nid.",
      "**Une odeur forte** au même endroit : latrines, ou animal mort.",
    ] },
    { t: 'callout', tone: 'info', title: "Ne chassez pas n'importe quel animal", x: "Les chauves-souris et la plupart des oiseaux sauvages sont protégés, nids compris pour les oiseaux. Avant de fermer un accès ou de retirer un nid, faites identifier l'occupant. Une photo ou un enregistrement du bruit suffit souvent." },
    { t: 'p', x: "L'ordre compte. On fait partir l'animal dans les règles, on nettoie son gîte, on traite les puces, puis on ferme l'accès. Fermer trop tôt enferme la source. Traiter le salon sans toucher au comble la laisse intacte. En immeuble, le comble et les conduits peuvent être des parties communes : prévenez le syndic avant toute intervention. Notre guide [rats dans les combles](/blog/rats-dans-les-combles) détaille la recherche des entrées par le toit." },

    { t: 'h2', x: "Appartement : les puces peuvent-elles venir du voisin ou de la cave ?" },
    { t: 'p', x: "**Oui, mais surtout transportées, rarement par leurs propres moyens.** Les puces ne volent pas et ne suivent pas les tuyaux comme les cafards. Elles montent sur ce qui passe. L'université du Kentucky précise qu'elles s'accrochent aux chaussures et au bas des pantalons. Une cave où dort un chat errant, un palier fréquenté par un chien infesté ou un local à vélos suffisent." },
    { t: 'ol', items: [
      "**Faites le test des chaussettes claires dans la cave** avant d'accuser un voisin. Deux minutes d'arrêt près des box donnent souvent la réponse.",
      "**Demandez sans reprocher** si d'autres occupants sont piqués aux chevilles. Trois logements touchés sur deux étages orientent vers une partie commune.",
      "**Prévenez le syndic ou le gardien par écrit** si la cave, le hall ou la cour est concerné, en indiquant la date et le lieu exacts.",
      "**Traitez les zones le même jour** quand c'est possible, sinon le va-et-vient recommence.",
    ] },
    { t: 'p', x: "Vous êtes locataire et vous n'avez jamais eu d'animal ? Gardez vos échanges et vos photos : la question du paiement se posera. Les règles sont expliquées dans [nuisibles en location, qui paie](/blog/nuisibles-location-copropriete-qui-paie)." },
    { t: 'img', src: '/blog/cave-immeuble-couloir.jpg', alt: "Couloir de caves d'immeuble avec portes de box et canalisations au plafond", legende: "Un **couloir de caves**. Si un chat errant y dort, les habitants peuvent remonter des puces sur leurs chaussures sans jamais posséder d'animal.", credit: 'Globetrotter19', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:N%C3%A1ndor_Stra%C3%9Fe_4,_Keller,_Korridor,_2022_Budapest.jpg' },

    { t: 'h2', x: "Existe-t-il un « nid de puces » à trouver et à détruire ?" },
    { t: 'p', x: "**Non, les puces ne construisent pas de nid.** Les œufs, lisses, roulent et tombent là où l'hôte s'est reposé. Ce que l'on appelle un nid est un **foyer** : quelques zones abritées où se concentrent œufs, larves et cocons. Les larves ne se développent que dans des endroits protégés avec au moins **75 % d'humidité relative**, indique l'université de Californie." },
    { t: 'p', x: "Cette exigence vous aide à chercher. Le milieu d'un carrelage sec et ensoleillé n'est presque jamais un foyer. Concentrez vos efforts là où l'air circule mal et où l'aspirateur ne passe jamais. Regardez sous un tapis épais, derrière un canapé collé au mur, dans un placard en soupente, sous un lit bas ou dans un cellier frais. Aérer et chauffer normalement un logement humide rend ces recoins moins favorables, sans régler seul une infestation." },
    { t: 'p', x: "Autre indice : de minuscules grains noirs en virgule, semblables à du poivre. Déposez-les sur un papier absorbant mouillé. S'ils laissent une auréole **brun rouge**, il s'agit de déjections de puces, donc de sang digéré, et une source nourrie se trouve tout près." },
    { t: 'img', src: '/blog/excrements-de-puces.jpg', alt: "Excréments de puces vus au microscope, en forme de virgules sombres", legende: "Des **excréments de puces** fortement grossis. Sans animal chez vous, en trouver sous un meuble indique qu'un hôte est passé, ou passe encore.", credit: 'Auguste Le Roux', licence: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Ctenocephalides_felis_excr%C3%A9ments.jpg' },

    { t: 'h2', x: "Piqué, mais aucune puce en vue : les autres suspects" },
    { t: 'p', x: "**Des « puces invisibles », cela n'existe pas : une puce adulte se voit à l'œil nu.** Si dix jours de recherche, chaussettes claires comprises, ne donnent rien, changez d'hypothèse avant de traiter. Un insecticide appliqué contre le mauvais insecte coûte de l'argent et retarde la solution." },
    { t: 'ul', items: [
      "**Piqûres au réveil sur les bras, le cou ou le dos** : cherchez d'abord des punaises de lit, matelas et sommier compris.",
      "**Boutons sous les élastiques et la ceinture après une sortie dans l'herbe**, en été ou en automne : pensez aux [aoûtats](/blog/aoutats-piqures-boutons-se-debarrasser).",
      "**Un seul gros bouton, plutôt le soir** : le moustique reste le premier suspect.",
      "**Démangeaisons sans piqûre visible, surtout la nuit et chez plusieurs personnes** : consultez un médecin.",
    ] },
    { t: 'p', x: "Notre comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) vous aide à trancher avec des photos. Et si vous avez capturé un insecte, collez-le sous un ruban adhésif transparent : un technicien l'identifie sur une simple photo." },

    { t: 'h2', x: "Votre plan sur quatre semaines quand il n'y a pas d'animal à soigner" },
    { t: 'p', x: "**Sans animal, tout se joue au sol et sur la source.** L'université de Californie conseille d'aspirer sols, tapis, meubles rembourrés et plinthes **chaque jour ou un jour sur deux**. Après une pulvérisation, comptez environ deux semaines de sorties de cocons ; l'université du Kentucky parle de quelques semaines ou plus. Voir encore quelques puces à ce stade est donc prévisible." },
    { t: 'table', head: ["Période", "À faire", "Ce qui est normal"], rows: [
      ["Jours 1 à 3", "Enquête, aspiration complète, lavage des textiles, appel au technicien", "Davantage de puces après l'aspirateur : il les réveille"],
      ["Traitement", "Libérer les sols, sortir pendant l'application, attendre le séchage complet", "Des pièces fermées pendant quelques heures"],
      ["Semaines 1 et 2", "Aspirer sans lessiver les zones traitées", "Des puces isolées, de moins en moins nombreuses"],
      ["Semaines 3 et 4", "Refaire le test des chaussettes dans chaque pièce", "Plus rien, ou une exception"],
      ["Au-delà de 4 semaines", "Rappeler l'entreprise, rechercher une source oubliée", "Ce n'est plus normal"],
    ] },
    { t: 'p', x: "Pourquoi faire venir une société de désinsectisation plutôt que répéter les aérosols ? Parce que l'insecticide n'atteint pas la puce dans son cocon, quel que soit le flacon. Le résultat dépend du choix des zones, de l'association avec un produit qui bloque le développement des larves et du contrôle qui suit. Notre [traitement contre les puces](/services/puces) comprend un second passage si nécessaire, et la garantie d'un an." },
    { t: 'callout', tone: 'warn', title: "Bébé, grossesse, asthme, aquarium : dites-le avant", x: "Prévenez le technicien au téléphone. Il adapte la méthode, les pièces traitées et le délai de retour. N'entrez jamais pieds nus sur un sol encore humide de produit, et n'associez pas un aérosol du commerce au traitement en cours." },

    { t: 'h2', x: "Quand faut-il appeler en urgence ?" },
    { t: 'p', x: "**Dès que les piqûres touchent un nourrisson, plusieurs personnes ou plusieurs logements.** Une puce isolée après une visite chez des amis ne demande qu'un bon coup d'aspirateur et quelques jours de surveillance. Trois puces par jour sur vos chaussettes pendant une semaine signalent un foyer installé, et chaque semaine d'attente laisse mûrir de nouveaux cocons." },
    { t: 'p', x: "Nous intervenons 7j/7 dans toute l'Île-de-France, à partir de 120 € TTC, avec un devis gratuit avant l'intervention. Si l'enquête révèle des rongeurs ou des pigeons, le technicien vous le dit et chiffre séparément ce qui doit l'être. Le détail se trouve sur la page [prix d'un traitement contre les puces](/tarifs/puces)." },
  ],
  faq: [
    { q: "Les puces partent-elles toutes seules s'il n'y a pas d'animal ?", a: "Elles finissent par s'épuiser, mais les cocons peuvent libérer des adultes pendant des mois, jusqu'à un an dans un endroit frais. Mieux vaut agir que patienter." },
    { q: "Une puce peut-elle vivre et pondre sur un humain ?", a: "La puce du chat pique l'homme faute de mieux, sans s'y installer : elle vit dans le pelage d'un animal, où elle pond 20 à 50 œufs par jour." },
    { q: "Les puces volent-elles ?", a: "Non, elles n'ont pas d'ailes. Un insecte minuscule qui vole près des plantes ou de l'évier est plutôt un moucheron." },
    { q: "Peut-on ramener des puces sur ses vêtements ?", a: "Oui, une puce adulte peut voyager sur des chaussures ou un bas de pantalon. Lavez les vêtements et aspirez l'entrée après une visite dans un lieu infesté." },
    { q: "Les puces de pigeon peuvent-elles entrer dans la maison ?", a: "C'est possible lorsqu'un nid proche d'une fenêtre est abandonné. Il faut alors s'occuper du nid dans le respect des règles de protection, puis du logement." },
    { q: "Faut-il jeter un canapé d'occasion infesté ?", a: "Pas forcément. Aspirez coutures et dessous des coussins, isolez-le des autres pièces et demandez un avis avant de le descendre au trottoir, où il infesterait quelqu'un d'autre." },
    { q: "Un sol carrelé peut-il héberger des puces ?", a: "Rarement en pleine surface. Les plinthes, les joints creux, le dessous des meubles et les tapis posés dessus restent en revanche des abris possibles." },
    { q: "Pourquoi suis-je le seul piqué dans la famille ?", a: "La réaction de la peau varie beaucoup d'une personne à l'autre. Quelqu'un d'autre peut être piqué sans avoir de bouton visible." },
    { q: "Peut-on dormir dans une chambre où il y a des puces ?", a: "Oui en attendant le traitement, à condition d'aspirer autour du lit, de laver les draps et d'empêcher la couette de toucher le sol." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), fiche Fleas : œufs, humidité, cocon jusqu'à 12 mois, aspiration", url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7419.html' },
    { label: "Université du Kentucky, Flea Control and Prevention : saut, transport sur les vêtements, animaux sauvages", url: 'https://entomology.ca.uky.edu/ef602' },
    { label: "Université d'État du Mississippi, Cat Flea : maison vide depuis cinq mois, attente dans le cocon", url: 'https://extension.msstate.edu/newsletters/bugs-eye-view/2019/cat-flea-vol-5-no-19' },
    { label: "Université du Maryland, Fleas : logements vides six mois, animaux dans les combles et conduits", url: 'https://extension.umd.edu/resource/fleas' },
    { label: "Wikipedia (en), Oriental rat flea : hôtes de la puce du rat, maladies en zone tropicale", url: 'https://en.wikipedia.org/wiki/Oriental_rat_flea' },
  ],
}
export default complement
