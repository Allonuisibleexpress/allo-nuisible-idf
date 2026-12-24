// Puces à Melun, refonte du 24/12/2026. Angle : l’enquête, trouver le foyer pièce par pièce, y compris sans animal.
// Faits sur la ville : geo.api.gouv.fr (77288 : 45 995 habitants, 8,00 km²), Insee RP 2023 (types de logements, ancienneté d’emménagement,
// périodes d’achèvement, ménages, hébergements) et article Wikipédia (Seine, Almont, île Saint-Étienne, Saint-Aspais, Saint-Liesne,
// Montaigu, Almont, Schuman, Saint-Ambroise, gare RER D et ligne R, communes limitrophes).
// Calculs : 45,2 % = (3 182 + 5 730) / 19 724 ménages installés depuis moins de cinq ans.
// Limitrophe avec page puces : Dammarie-les-Lys. Savigny-le-Temple citée comme ville du RER D, sans la dire voisine.
// Écartés : centre de détention, ancien hôpital, cité démolie, crues, personnes, projets de la gare, caves et locaux communs non sourcés
// (écrits comme des vérifications), quartier exact du chemin des Trois-Moulins.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77288', 'Melun')
const WIKI_VILLE = wiki('Melun', 'Seine et Almont, île Saint-Étienne, quartiers Saint-Aspais, Saint-Liesne, Montaigu, Almont et Saint-Ambroise, gare, communes limitrophes')
const INSEE_MELUN = { label: 'Insee, dossier complet, Melun (77288) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77288' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Vous êtes piqué, mais vous n’avez pas de chat. Ou bien le chat est soigné, et pourtant cela saute encore près du canapé. Une infestation de puces a toujours un foyer : un endroit précis où les œufs tombent, où les larves mangent, d’où les adultes repartent. À Melun, notre travail commence par le trouver, une pièce après l’autre.',
  societe: {
    titre: 'Société de désinsectisation à Melun (77000) : chercher le foyer des puces avant de pulvériser',
    paras: [
      'Traiter partout sans comprendre, c’est arroser un jardin les yeux fermés. Une puce adulte se voit au milieu du salon alors que sa famille grandit derrière la porte de la chambre. L’animal, s’il existe, n’abrite que **5 %** de la population. Le reste est dans le logement : au pied d’un lit, sous une assise, dans une rainure. Notre **société de désinsectisation** cherche ces points de concentration, puis règle le traitement sur ce qu’elle a trouvé.',
      'Ce travail d’indices convient à Melun. La préfecture de Seine-et-Marne rassemble **45 995 habitants** sur **8 km²** (Insee), et plus de huit logements sur dix sont des appartements. Vivre en immeuble multiplie les hypothèses : un ancien occupant, un voisin, un local où dort un chat, une souris derrière une gaine. Un pavillon en propose d’autres, du garage à la terrasse. On ne devine pas, on élimine les pistes une à une, en gardant pour la fin celles qui demandent l’accord d’un voisin ou d’un gestionnaire.',
      'Nos techniciens **Certibiocide** se déplacent depuis Saint-Maurice, y compris le soir et le dimanche. Si l’insecte trouvé n’est pas une puce, l’enquête change simplement de dossier : [punaises de lit à Melun](/punaises-de-lit/melun) pour des traces sur le matelas, [cafards à Melun](/cafards/melun) pour des silhouettes qui filent sous l’évier. Le diagnostic honnête passe avant le produit.',
    ],
  },
  chiffres: [
    { valeur: '95 %', texte: 'des puces d’un logement infesté se trouvent hors de l’animal, sous forme d’œufs, de larves et de cocons. C’est ce qui justifie de fouiller les sols.', source: WIKI_FELIS },
    { valeur: '84,4 %', texte: 'des logements de Melun sont des appartements (Insee, 2023). Quand les murs sont partagés, l’origine peut se situer de l’autre côté de la porte.', source: INSEE_MELUN },
    { valeur: '33 cm', texte: 'en longueur et 18 cm en hauteur : la portée d’un saut. L’adulte que vous voyez n’est donc pas toujours très loin de son point de départ.', source: WIKI_FLEA },
    { valeur: '45,2 %', texte: 'des ménages melunais ont emménagé il y a moins de cinq ans (Insee, 2023). L’histoire du logement avant eux fait partie de l’enquête.', source: INSEE_MELUN },
  ],
  quartiers: {
    titre: 'Puces à Melun : cinq terrains, cinq hypothèses de départ',
    intro: 'Le quartier ne donne jamais la réponse, il suggère où regarder d’abord. Du centre commerçant aux maisons des bords de route, voici les pistes que nous gardons en tête avant de sonner chez vous, et celles que nous laissons tomber dès que les indices disent le contraire.',
    zones: [
      {
        nom: 'Saint-Aspais : interroger le plancher',
        texte: 'C’est le centre-ville : mairie, commerces, quelques rues piétonnes, et des maisons très anciennes du côté de la rue du Presbytère (Wikipédia). À Melun, **866 résidences principales** datent d’avant 1919 (Insee). Dans un logement de cette époque, notre premier témoin est le sol. Les joints creux, les seuils usés et les trappes gardent la poussière dont vivent les larves. Une lampe posée à plat contre les lames en révèle plus qu’un long regard debout.',
        photo: photoVille('melun', 'hotel-de-ville-facade.jpg', 'La façade de pierre de l’hôtel de ville de Melun avec ses tourelles, son horloge et ses jardinières fleuries', 'L’**hôtel de ville**, dans le quartier Saint-Aspais : dans les logements anciens du centre, le plancher est le premier endroit à éclairer.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Melun_H%C3%B4tel_de_Ville_68.JPG'),
      },
      {
        nom: 'L’île Saint-Étienne : suivre le chat de la maison',
        texte: 'Entre les bras de la Seine, l’île réunit la collégiale, le musée installé dans l’hôtel de la Vicomté, la médiathèque et un jardin botanique. Un chat qui sort dans un secteur calme a son circuit et ses haltes. Nous demandons où il entre, où il se toilette, où il dort l’après-midi. Ces trois réponses dessinent déjà la carte du logement, bien mieux qu’un plan : un rebord de fenêtre, un fauteuil, un coin de couette. Les œufs, eux, tombent à chacune de ces étapes.',
        photo: photoVille('melun', 'hotel-vicomte.jpg', 'La façade de l’hôtel de la Vicomté à Melun avec ses lucarnes de pierre et ses volets gris', 'L’**hôtel de la Vicomté**, sur l’île Saint-Étienne : dans les logements alentour, le parcours du chat guide la recherche.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vicomt%C3%A9_de_melun.jpg'),
      },
      {
        nom: 'Montaigu et le plateau nord : compter les paliers touchés',
        texte: 'Les premiers logements de **Montaigu** remontent à la fin des années 1950 ; barres et tours ont suivi sur le plateau. Dans un grand immeuble, nous posons vite la question des voisins. Une seule porte concernée ? Le foyer est sans doute chez vous. Deux ou trois, sans animal commun ? Il faut examiner les passages partagés avec l’accord du bailleur. Une feuille affichée dans le hall en apprend parfois davantage qu’une heure de lampe torche.',
        photo: photoVille('melun', 'plateau-barres.jpg', 'Deux longs immeubles d’habitation à loggias et balcons, avec des arbres et des voitures à leur pied, sur le plateau nord de Melun', 'De grands **immeubles du plateau nord** : savoir combien de paliers sont piqués oriente la recherche vers un logement ou vers un local commun.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Avenue_pompidou_melun_2006.jpg'),
      },
      {
        nom: 'Saint-Liesne et l’Almont : relire les promenades',
        texte: 'L’**Almont** longe la côte de Saint-Liesne avant de rejoindre la Seine ; plus loin, le quartier qui porte son nom aligne des barres et des tours construites entre 1962 et 1976. Des berges ombragées sont un milieu où la petite faune peut circuler, et certains rongeurs ou animaux sauvages portent des puces (NPIC). Pour nous, ce n’est qu’une question à poser : le chien fouille-t-il les fourrés, ou marche-t-il sur le chemin ? Le brossage du retour apporte la réponse.',
        photo: photoVille('melun', 'almont-pont.jpg', 'L’Almont entre deux berges plantées de grands arbres, avec un pont en arrière-plan, à Melun', 'L’**Almont** sous ses grands arbres : l’ombre et la fraîcheur se trouvent dans les fourrés, d’où l’utilité de brosser le chien au retour.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Almontmelun.jpg'),
      },
      {
        nom: 'Les maisons melunaises : sortir de la maison pour y revenir',
        texte: 'Elles ne sont que **3 105**, soit 14,2 % des logements (Insee, 2023), mais leur enquête est la plus longue. Le foyer peut se cacher dans une niche, une véranda, un appentis, un vide sous la terrasse. Nous faisons le tour par l’extérieur, puis nous entrons par la porte qu’utilise l’animal. Suivre son trajet dans le même ordre que lui évite de fouiller dix endroits pour rien.',
        photo: photoVille('melun', 'trois-moulins.jpg', 'Route qui tourne devant une maison en moellons, avec un accotement de gravier et des potelets en bois, à Melun', 'Une **maison en moellons** au bord d’un virage, à Melun : pour un pavillon, la recherche commence dehors, là où l’animal se repose.', 'Nemesis 12', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Trois_Moulins.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Melun : les quatre indices qui mènent au foyer',
    intro: 'Un indice isolé trompe. Croisés, ces quatre-là racontent une histoire cohérente. L’adulte indique la présence, les boutons donnent la pièce, la larve et le cocon livrent l’emplacement. Cherchez-les dans cet ordre, une lampe à la main.',
    items: [
      {
        nom: 'L’adulte : il dit « ici », rarement « d’ici »',
        texte: 'Un point brun foncé qui disparaît quand le doigt approche : 1 à 3 mm, pas d’ailes, le corps comprimé sur les flancs. La **puce du chat** représente plus de 90 % des puces relevées sur nos chiens et nos chats, et elle pique aussi les humains. Notez l’endroit où vous l’avez vue, mais ne concluez pas trop vite : elle a pu voyager sur un pantalon, une couverture ou un pelage.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : repérer où elle saute donne une première direction, pas encore l’adresse du foyer.' },
      },
      {
        nom: 'La larve : l’adresse exacte',
        texte: 'Voilà l’indice que nous préférons. Sans pattes, elle s’éloigne peu de l’endroit où l’œuf est tombé. Un petit ver clair dans la poussière d’un angle signifie que le foyer est **là**, à portée de main. Elle craint la lumière : soulevez doucement le bord d’un tapis ou la housse d’un panier. La moquette la retient bien, au point que l’aspirateur en laisse au moins 73 % derrière lui.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : sa présence sous un tapis désigne le lieu où l’infestation se développe.' },
      },
      {
        nom: 'Le cocon : la preuve d’un ancien séjour',
        texte: 'Un grain gris, légèrement ovale, camouflé par la saleté qui adhère à sa soie. On le trouve contre une plinthe, dans l’angle d’un placard, sous un radiateur. Lorsqu’il y en a dans une pièce où l’animal n’entre jamais, la piste d’un **précédent occupant** se renforce, car une puce peut y rester enfermée jusqu’à un an. C’est l’indice clé des logements sans chien ni chat.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** contre une plinthe : dans une pièce sans animal, ils orientent vers l’ancien occupant du logement.' },
      },
      {
        nom: 'Les piqûres : une carte des pièces',
        texte: 'Elles se groupent aux chevilles et grattent. Une seule habitude permet de les faire parler : pendant quatre soirs, chacun note la pièce où il s’est assis et compte les nouveaux boutons le lendemain. Si la même pièce revient, commencez par elle. Pour les distinguer d’autres piqûres, comparez avec [ces photos de boutons](/blog/piqures-punaise-puce-ou-moustique-difference). Fièvre, plaque qui s’étend, gêne marquée : consultez un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : relevées pièce par pièce, elles aident à désigner l’endroit à inspecter d’abord.' },
      },
    ],
  },
  local: {
    titre: 'Trouver un nid de puces à Melun : la fouille, pièce après pièce',
    paras: [
      '**Le salon.** On y passe la soirée, l’animal aussi. Retirez les coussins du canapé et regardez la fente du fond, puis la zone de tapis juste devant : c’est là que l’on se gratte et que l’on secoue les plaids. Un fauteuil de seconde main mérite d’être retourné. Sous le tissu tendu du dessous, la poussière reste à l’abri de tous les aspirateurs. Regardez aussi l’arrière du meuble de télévision, tiède et rarement déplacé. Rien trouvé ? Le salon n’est peut-être qu’un lieu de passage, et non le foyer.',
      '**Les chambres.** Pour des punaises, on examinerait les coutures du matelas. Pour des puces, cherchez plus bas : la descente de lit, le dessous du sommier, le tapis de jeu, le coin où le chat s’invite la nuit. À Melun, **41,9 % des ménages** se composent d’une seule personne (Insee, 2023). Dans un petit logement, chambre et salon ne font qu’un, et le couchage se trouve à un saut du tapis : la fouille y est plus courte, le traitement forcément complet.',
      '**L’entrée, la cuisine, la salle de bains.** L’entrée parle par son paillasson et ses chaussures : si les puces s’y concentrent, regardez le palier. La cuisine carrelée retient peu les larves, sauf derrière les plinthes démontables, où les miettes et une éventuelle souris changent la donne. Des crottes à cet endroit déplacent l’enquête vers les [souris à Melun](/souris/melun). La salle de bains, elle, ne compte que par son tapis et par le panier à linge.',
      '**Tout ce qui n’est pas une pièce.** Placard sous l’escalier, trappe, cagibi, cave si vous en avez une, sac de transport du chat : ces endroits oubliés expliquent bien des échecs. Terminez par eux, et n’en sautez aucun. Demandez aussi aux enfants : ils connaissent les cachettes du chat mieux que personne, du carton de jouets jusqu’au sommet de l’armoire. Si la fouille ne donne rien chez vous mais que les piqûres continuent, le foyer se trouve sans doute au-delà du seuil. Notre article [des puces sans animal à la maison](/blog/puces-maison-sans-animal) prolonge cette recherche.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Melun (77000) : une recherche en quatre temps',
    etapes: [
      { t: 'L’interrogatoire', x: 'Qui se fait piquer, où, depuis quand ? Un animal est-il passé, même le temps d’un week-end ? Avez-vous rapporté un meuble ? Que savez-vous de l’occupant d’avant ? Vos réponses, une photo et la surface permettent d’établir le prix : **dès 120 € TTC** en appartement, devis gratuit dans les autres cas ([comment se calcule le tarif](/tarifs/puces)).' },
      { t: 'La fouille', x: 'Lampe rasante, chaussettes claires, lame fine pour les joints : le technicien inspecte les pièces une à une, à commencer par celle que votre relevé désigne. Il soulève, retourne, compare. Dans un logement sans animal, il cherche aussi les traces de rongeurs et les passages de tuyaux. À la fin, vous savez quelles pièces sont concernées et pourquoi.' },
      { t: 'Le traitement ciblé', x: 'Un **insecticide réservé aux professionnels**, combiné à un **régulateur de croissance**, est appliqué sur le foyer et sur les zones de circulation. La **vapeur sèche** prend en charge les textiles qui ne se lavent pas. Cibler ne veut pas dire traiter à moitié : les pièces voisines du foyer sont incluses, car les larves n’ont pas toutes été vues.' },
      { t: 'La contre-vérification', x: 'Pendant une quinzaine de jours, continuez votre relevé et passez l’aspirateur presque quotidiennement. Les dernières puces quittent leurs cocons et le nombre de boutons doit fondre. Si la courbe remonte après un mois, un élément nous a échappé : la **garantie 1 an** sert à rouvrir l’enquête. Une attestation vous est remise pour votre bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Melun (77000) : cinq cas types et leur solution',
    cas: [
      { t: 'Pas d’animal, des puces dans une seule chambre', x: 'Cas type : la chambre d’amis, moquette d’origine, porte fermée depuis l’emménagement. Les piqûres commencent quand un cousin y dort. Les cocons étaient là, sous le radiateur et dans le placard. La pièce est traitée avec le couloir attenant, et le locataire prévient son bailleur par écrit, photos des cocons jointes : l’ancien occupant avait un chien.' },
      { t: 'Le chat est protégé, mais cela continue', x: 'Imaginons un chat vu par le vétérinaire, impeccable. Son arbre à chat, recouvert de moquette, n’a jamais été nettoyé, pas plus que le haut de l’armoire où il fait la sieste. Le foyer est en hauteur, là où personne ne passe l’aspirateur. Vapeur sur l’arbre, lavage de la couverture, traitement des sols : la boucle se ferme.' },
      { t: 'Les puces suivent la tuyauterie', x: 'Situation type en immeuble : des piqûres dans la cuisine, un petit trou autour d’une canalisation, des crottes foncées. Le logement se traite, mais la source est le rongeur. La [dératisation à Melun](/deratisation/melun) et le rebouchage du passage viennent compléter l’élimination des puces.' },
      { t: 'La maison du bord de rivière', x: 'Exemple type d’un pavillon avec chien. Le salon est propre, la véranda aussi. Reste le vieux canapé d’extérieur, à l’ombre, où l’animal passe ses après-midi. On jette la mousse, on dégage l’endroit pour que le soleil y entre, puis on traite la pièce où le chien rentre dormir.' },
      { t: 'Le bureau piqué le lundi matin', x: 'Cas type d’un local fermé le week-end. Personne n’y amène d’animal. La moquette du coin d’accueil a pourtant gardé la trace d’un fauteuil récupéré quelques semaines plus tôt. Traitement en dehors des heures d’ouverture, retrait du fauteuil, consignes au personnel d’entretien.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Melun : quand l’enquête désigne celui qui doit payer',
    paras: [
      'Dans une ville où **68,5 % des ménages** sont locataires (Insee, 2023), l’emplacement du foyer a une portée très pratique. Des cocons sous une moquette ancienne, chez quelqu’un qui n’a pas d’animal, plaident pour une infestation antérieure au bail. Le propriétaire est alors concerné : la loi du 6 juillet 1989 (article 6) exige un logement décent, où ne prolifèrent ni nuisibles ni parasites.',
      'Un foyer sous le panier du chat raconte autre chose, et l’occupant prend en général le traitement à son compte. Si les indices mènent à un local partagé, la main passe au syndic ou au bailleur de l’immeuble. Les frais de désinsectisation des parties communes peuvent ensuite entrer dans les charges récupérables, selon la fiche officielle sur le sujet.',
      'L’enquête n’est pas un jugement. Elle fournit des éléments : pièces touchées, stade des insectes trouvés, traces relevées. Joignez-les à un courrier daté et proposez une solution avant de chercher un coupable. Faute d’accord, prenez conseil auprès de l’ADIL, puis d’un conciliateur de justice. D’autres situations sont expliquées dans [nuisibles et location : la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment savoir où se trouve le foyer de puces dans mon appartement ?', a: 'Marchez en chaussettes blanches, pièce par pièce, deux minutes dans chacune, en changeant de paire entre chaque. Comptez les points bruns accrochés. La pièce gagnante n’est pas toujours la bonne, mais elle dit par où commencer. Cherchez ensuite des larves sous les tapis et des grains gris près des plinthes.' },
    { q: 'Je n’ai jamais eu d’animal à Melun : d’où sortent ces puces ?', a: 'Quatre pistes dominent : l’ancien occupant du logement, un meuble d’occasion, un rongeur, un chat qui circule dans l’immeuble. S’y ajoute l’ami venu avec son chien. L’inspection les départage selon l’endroit où l’on trouve larves et cocons.' },
    { q: 'Les puces peuvent-elles venir de l’appartement du dessus ?', a: 'Directement, c’est peu probable : elles ne creusent pas et sautent à 18 cm de haut environ. Un animal, un tapis secoué au balcon ou un rongeur peuvent en revanche faire le lien. Parlez-en au voisin avant d’accuser le plafond.' },
    { q: 'Montaigu, plusieurs voisins piqués : qui doit organiser la recherche ?', a: 'Le bailleur ou le syndic, dès lors que des espaces partagés sont en cause. Rassemblez les dates et les étages sur une même feuille, puis transmettez-la par écrit. Nous pouvons ensuite inspecter les logements volontaires et les locaux dont on nous ouvre la porte.' },
    { q: 'Quel est le tarif d’un exterminateur de puces à Melun ?', a: 'Un appartement se traite **à partir de 120 € TTC**. Pour une maison, un bureau ou un commerce, le devis est gratuit et chiffré sur la surface réellement concernée. Les critères sont expliqués dans [nos tarifs puces](/tarifs/puces).' },
    { q: 'Faut-il traiter toutes les pièces si une seule est infestée ?', a: 'Pas systématiquement. Nous traitons le foyer, les pièces attenantes et les trajets de l’animal. Une salle de bains carrelée à l’autre bout du logement peut rester en dehors du périmètre. Dans un studio, la question ne se pose pas : tout est traité. Ce choix est discuté avec vous sur place, indices à l’appui, avant la première application.' },
    { q: 'Le jardin botanique et les bords de Seine sont-ils à éviter avec mon chien ?', a: 'Aucune raison de les éviter. Une puce peut se ramasser dans n’importe quel coin ombragé, sans qu’un lieu soit en cause. Tenez le chien hors des fourrés, passez le peigne au retour et faites suivre sa protection par le vétérinaire.' },
    { q: 'Je viens d’emménager près de la gare de Melun : que vérifier le premier soir ?', a: 'Le fond des placards, le dessous des radiateurs, la moquette s’il y en a une, le cagibi. Photographiez avant de nettoyer. Si vous êtes piqué dans les jours qui suivent, ces images aideront à montrer que les puces étaient là avant vous.' },
    { q: 'Les rongeurs peuvent-ils vraiment apporter des puces dans un logement ?', a: 'Oui, le centre américain d’information sur les pesticides les cite parmi les porteurs possibles, avec les animaux sauvages. C’est pourquoi nous cherchons des crottes et des passages. Tant que le rongeur reste, les puces peuvent revenir, même après un bon traitement.' },
    { q: 'Mon parquet vient d’être vitrifié : les larves peuvent-elles encore s’y cacher ?', a: 'Moins, si les joints ont été comblés. Il reste les bords, sous les plinthes, et les seuils entre deux pièces. Signalez la date des travaux : le technicien choisira l’application adaptée et vous dira quand marcher de nouveau sur le sol.' },
    { q: 'J’ai vu une puce dans le panier à linge : est-ce le foyer ?', a: 'C’est plutôt un relais. Un pantalon ou une couverture a pu la transporter depuis le salon ou la chambre. Lavez ce panier et son contenu à 60 °C, quand le tissu le supporte, puis cherchez où ces vêtements ont traîné la veille. Un tas de linge posé longtemps au sol, en revanche, mérite une vraie inspection : l’ombre et la poussière y sont réunies.' },
    { q: 'Le chat du voisin entre par mon balcon : suffit-il de fermer la fenêtre ?', a: 'Cela coupe l’arrivée, pas ce qui est déjà tombé sur votre tapis. Aspirez, observez une semaine, et faites inspecter si les piqûres se répètent. Prévenez le voisin gentiment : son animal a peut-être besoin d’une visite chez le vétérinaire, et son logement d’un contrôle.' },
    { q: 'Pourquoi une bombe insecticide ne trouve-t-elle pas le foyer à ma place ?', a: 'Parce qu’elle diffuse au hasard, du haut vers le bas, et s’arrête aux surfaces exposées. Dessous de meubles, fibres et joints restent à l’écart. L’université du Kentucky déconseille d’ailleurs les fumigènes contre les puces. Un foyer se cherche, puis se traite.' },
    { q: 'Combien de temps une population peut-elle passer inaperçue ?', a: 'Des mois, parfois. Le cycle entier s’étend de 12 à 174 jours suivant la température et l’humidité, et le stade du cocon se prolonge au frais. Une pièce peu utilisée peut abriter des puces sans que personne ne le remarque avant d’y marcher.' },
    { q: 'Vais-je devoir démonter mes meubles pour l’inspection ?', a: 'Non. Videz seulement le bas des placards, dégagez les plinthes accessibles et prévenez-nous si un meuble est fixé au mur. Le technicien n’a besoin que de regarder dessous et derrière. N’essayez pas de déplacer seul une armoire chargée : nous adaptons l’application à ce qui doit rester en place.' },
    { q: 'Un hébergement collectif de Melun peut-il faire contrôler ses chambres ?', a: 'Oui. Foyers, hôtels et résidences peuvent demander une inspection, puis un traitement des seules chambres concernées quand cela suffit. Le devis se fait après échange sur le nombre de lits, la nature des sols et les plages où les chambres sont libres.' },
    { q: 'Une cage de lapin ou de furet peut-elle être le point de départ ?', a: 'Oui, surtout sa litière et le tapis posé dessous. Changez la litière dans un sac fermé, lavez ce qui peut l’être et consultez le vétérinaire : certains soins destinés au chien ne conviennent pas à d’autres espèces.' },
    { q: 'Les puces transmettent-elles un ver aux animaux ?', a: 'Un chien ou un chat qui avale une puce infestée peut attraper **Dipylidium caninum**, un ténia ; pour l’enfant, c’est rare. Si vous voyez de petits segments clairs dans le couchage, montrez-les au vétérinaire et faites traiter le logement en parallèle.' },
    { q: 'Intervenez-vous à Dammarie-les-Lys et dans les communes qui touchent Melun ?', a: 'Oui. [Dammarie-les-Lys](/puces/dammarie-les-lys) possède sa page ; Le Mée-sur-Seine, Vaux-le-Pénil, La Rochette, Rubelles, Maincy, Voisenon et Vert-Saint-Denis sont aussi desservies. Plus au nord, sur le RER D, voyez [Savigny-le-Temple](/puces/savigny-le-temple), ou la page [puces en Seine-et-Marne](/puces/seine-et-marne).' },
    { q: 'Et si vous ne trouvez aucune puce ?', a: 'Alors nous ne traitons pas les yeux fermés. Moustiques, punaises et autres insectes laissent des marques voisines. Gardez un échantillon sur un adhésif, poursuivez votre relevé et utilisez l’outil [identifier un insecte](/identifier-nuisible) pour orienter la suite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    INSEE_MELUN,
    NPIC_PUCES,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    KENTUCKY_602,
    UC_IPM_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces à Melun (77000) : l’enquête résumée en sept indices',
      points: [
        '**La question de départ** : dans quelle pièce les piqûres reviennent-elles ?',
        '**Le meilleur indice** : une larve, car elle reste près du foyer.',
        '**Sans animal** : ancien occupant, meuble d’occasion, rongeur ou chat de passage.',
        '**Avec un animal** : le logement est traité par nous, l’animal par son vétérinaire.',
        '**Le coût** : 120 € TTC au minimum pour un appartement, devis offert ([barème](/tarifs/puces)).',
        '**La suite** : relevé des piqûres et aspirateur pendant deux semaines.',
        '**En urgence** : nous répondons aux demandes tous les jours, week-end compris, avec une garantie d’un an.',
      ],
    },
    barometre: 'Une enquête s’appuie sur des faits vérifiables. Portée du saut, part des larves, durée du cycle : chaque mesure renvoie à une source publique, en bas de page. Le guide [les puces de A à Z](/blog/puces-tout-savoir) en propose une lecture complète.',
    interventionNote: 'Les étapes du [traitement des puces à domicile](/services/puces) restent identiques d’une ville à l’autre ; c’est la fouille qui change. Pour comprendre ce que l’on trouve sous un tapis, gardez à portée de main [les stades de la puce](/blog/cycle-de-vie-puce).',
    methodes: {
      titre: 'Se débarrasser des puces à Melun : à chaque cachette sa technique',
      intro: 'Une fois le foyer localisé, reste à l’atteindre. Un joint de parquet, un coussin et un carrelage ne se traitent pas de la même façon.',
      items: [
        { t: 'Moquettes et tapis fixes', x: 'Aspiration lente dans les deux sens, puis insecticide professionnel et régulateur de croissance, qui empêche les jeunes de devenir adultes.' },
        { t: 'Parquets et plinthes', x: 'Application précise au ras des fentes, là où la poussière s’accumule, après dépoussiérage au suceur plat.' },
        { t: 'Canapés, arbres à chat, matelas de panier', x: 'Vapeur sèche, coutures comprises, avec un temps d’arrêt sur les angles et les replis.' },
        { t: 'Textiles amovibles', x: 'Machine à 60 °C. Transportez-les dans un sac noué, pour ne pas semer d’œufs entre la chambre et la buanderie.' },
        { t: 'Vides et passages', x: 'Inspection des trous autour des tuyaux. Si un rongeur les emprunte, la fermeture des accès fait partie de la solution.' },
      ],
    },
    pourquoi: {
      titre: 'Notre façon de travailler contre les puces à Melun',
      items: [
        { t: 'On cherche avant d’appliquer', x: 'Le temps passé à inspecter réduit les zones oubliées, et donc les mauvaises surprises trois semaines plus tard.' },
        { t: 'On vous montre', x: 'Une larve sous un tapis, un cocon dans un angle : vous voyez ce que nous voyons.' },
        { t: 'On annonce le prix', x: 'Le devis gratuit arrive avant l’intervention, à partir de photos et de quelques réponses.' },
        { t: 'On connaît les produits', x: 'Les techniciens ont le Certibiocide et adaptent l’application à la présence d’enfants ou d’animaux.' },
        { t: 'On reste discrets', x: 'Un véhicule sans marquage est possible si vous le souhaitez.' },
        { t: 'On reprend l’enquête au besoin', x: 'Pendant un an, la garantie permet de revenir sur un foyer qui aurait échappé à la première fouille.' },
      ],
    },
    attente: {
      titre: 'Aider l’enquête : ce que vous pouvez faire à Melun avant notre arrivée',
      faire: [
        'Tenir le **relevé des piqûres** par pièce, quatre soirs de suite.',
        'Conserver un **insecte** sur du ruban adhésif.',
        'Lister les **siestes** de l’animal, même les plus étranges.',
        'Retrouver la date d’achat des **meubles d’occasion**.',
        'Aspirer **la veille**, sac sorti du logement, puis laisser les sols secs.',
      ],
      eviter: [
        'Tout **déplacer** : les indices partent avec les meubles.',
        'Changer de **chambre** chaque nuit et brouiller le relevé.',
        'Pulvériser un produit **par précaution**.',
        'Oublier de parler du **cagibi** ou de la cave.',
        'Poser un **collier** au chat en pensant clore l’affaire.',
      ],
      note: 'Votre logement est resté inoccupé avant que tout commence ? Une absence peut expliquer un réveil brutal : voyez [puces après les vacances](/blog/puces-retour-de-vacances-logement-vide).',
    },
    tarifsIntro: 'À Melun, une chambre infestée et un logement entier ne coûtent pas la même chose. Le devis gratuit s’appuie sur vos indices : nombre de pièces concernées, type de sol, présence d’un animal, accès aux annexes.',
    garantie: {
      titre: 'Des puces reviennent à Melun ? La garantie rouvre l’enquête',
      paras: [
        'Pendant les deux premières semaines, quelques sauts ne remettent rien en cause : les cocons formés avant le traitement finissent de se vider. Votre relevé doit montrer une baisse nette, jour après jour.',
        'Au-delà de quatre semaines, l’université du Kentucky admet qu’un nouveau traitement peut être nécessaire. Nous revenons si besoin, avec une question simple : qu’avons-nous manqué ? Une pièce fermée, un second animal, un rongeur, un meuble déplacé après coup. Votre carnet devient alors très utile, car il montre la date et la pièce où les piqûres ont repris. La garantie dure **un an**.',
      ],
    },
    pros: {
      titre: 'Bureaux, commerces et immeubles de Melun : retrouver l’origine des puces dans un lieu partagé',
      intro: 'Ville de préfecture, Melun compte des lieux où des dizaines de personnes se croisent chaque jour. Personne ne se sent responsable des puces, et chacun soupçonne l’autre. Une recherche menée de l’extérieur apaise les esprits.',
      items: [
        { t: 'Bureaux et administrations', x: 'Moquettes, sièges d’accueil, salles de pause : inspection et traitement quand les équipes sont absentes.' },
        { t: 'Hôtels et hébergements collectifs', x: 'Contrôle chambre par chambre, puis traitement limité aux zones où des indices sont trouvés.' },
        { t: 'Bailleurs et syndics', x: 'Recherche dans les locaux ouverts par le gardien, articulation avec la lutte contre les rongeurs si nécessaire.' },
        { t: 'Commerces de Saint-Aspais', x: 'Réserve, cabine, arrière-boutique : passage avant l’ouverture ou après la fermeture, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement à Melun : garder l’œil d’un enquêteur',
      items: [
        { t: 'Un coin par semaine', x: 'Choisissez un endroit oublié, éclairez-le, aspirez-le. En deux mois, tout le logement est passé en revue.' },
        { t: 'Le test des chaussettes', x: 'Au retour d’un séjour ou après la visite d’un chien, faites le tour des tapis en chaussettes claires.' },
        { t: 'Un carnet pour l’animal', x: 'Notez les dates de protection données par le vétérinaire : un oubli de quelques semaines suffit.' },
        { t: 'Des trous bouchés', x: 'Autour des tuyaux, sous l’évier, derrière la machine : moins de rongeurs, donc une source de puces en moins.' },
        { t: 'La règle du seuil', x: 'Aucun fauteuil ni tapis d’occasion n’entre avant d’avoir été retourné et examiné sur le palier.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Melun (77000) : quand il faut un exterminateur sans tarder',
      paras: [
        'Une enquête n’a pas besoin d’être lente. Si un bébé, une personne âgée ou un malade vit dans la pièce touchée, si un lieu accueille du public, dites-le tout de suite : ces **urgences** guident l’organisation de la journée. Nous travaillons aussi en soirée, le samedi et le dimanche.',
        'Envoyez votre photo et votre relevé par WhatsApp, ou appelez le **07 68 07 72 19**. En quelques échanges, l’**exterminateur** sait déjà quelle pièce ouvrir en premier et quel équipement emporter depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'À Melun, si la recherche mène à un local commun, prévenez par écrit le bailleur ou le syndic, vos interlocuteurs pour ces espaces. La mairie peut être sollicitée quand un risque pour la salubrité persiste malgré ces démarches.',
  },
}

export default fiche
