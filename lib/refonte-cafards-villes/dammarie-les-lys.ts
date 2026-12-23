// Cafards à Dammarie-les-Lys (77190) : page écrite le 23/12/2026 pour la ville. Fil conducteur : la seconde tentative, quand un premier traitement (bombe, gel du commerce, passage isolé) n’a pas suffi.
// Faits : geo.api.gouv.fr (77152), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/dammarie-les-lys.txt).
// Écartés par prudence : position de la Seine et de la forêt par rapport au centre (indications contradictoires), anciennes entreprises (sociétés), parts de logement de 2016.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77152', 'Dammarie-les-Lys')
const INSEE = { label: 'Insee, dossier complet, Dammarie-les-Lys (77152) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77152' }
const WIKI_DAMMARIE = wiki('Dammarie-les-Lys', 'hameaux, quartiers, Plaine du Lys, abbaye du Lys, gare de Vosves')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Vous avez déjà essayé. Une bombe, puis un tube de gel, peut-être même un passage de professionnel, et les cafards sont revenus. À Dammarie-les-Lys comme ailleurs, un échec a une cause précise : un refuge ignoré, un produit gâché par un autre, un appartement voisin oublié. Trouvons laquelle avant de recommencer.',
  societe: {
    titre: 'Société de désinsectisation à Dammarie-les-Lys (77190) : reprendre un traitement qui n’a pas tenu',
    paras: [
      'Il y a une phrase que l’on nous dit avec un soupir : « on a déjà traité ». Elle nous intéresse. Un traitement raté laisse des indices, des gouttes sèches encore intactes, un aérosol vide sous l’évier, une date sur une facture. À Dammarie-les-Lys, où **6 675 logements sur 10 320** sont des appartements (Insee, 2023), il faut ajouter une question : qu’a-t-on fait de l’autre côté du mur ?',
      'Notre **société de désinsectisation** reprend l’affaire depuis le début, sans critiquer ce qui a été tenté. Nous cherchons le maillon manquant, nous retirons ce qui gêne, nous repartons avec une méthode écrite. Il arrive que le premier traitement ait été bon et simplement interrompu trop tôt. Dans ce cas, inutile de tout refaire, il faut le mener à son terme.',
      'Nous sommes installés à **Saint-Maurice** et nous roulons vers le secteur de Melun tous les jours, soirées et week-ends inclus, au tarif de semaine. Si votre premier essai visait en réalité un autre insecte, voici de quoi vérifier : [punaises de lit à Dammarie-les-Lys](/punaises-de-lit/dammarie-les-lys), [puces à Dammarie-les-Lys](/puces/dammarie-les-lys), [fourmis à Dammarie-les-Lys](/fourmis/dammarie-les-lys), [souris à Dammarie-les-Lys](/souris/dammarie-les-lys).',
    ],
  },
  chiffres: [
    { valeur: '64,7 %', texte: 'des logements de Dammarie-les-Lys sont des appartements. Cela ne mesure pas les insectes, mais dit pourquoi un traitement limité à une seule porte peut rater sa cible.', source: INSEE },
    { valeur: '11,8 ans', texte: 'd’ancienneté moyenne pour les ménages en logement HLM loué vide. Quand on reste si longtemps, on se souvient des traitements passés : cette mémoire nous est utile.', source: INSEE },
    { valeur: '30 000', texte: 'descendants, voire davantage, en un an à partir d’une femelle germanique : l’ordre de grandeur que donne l’université de Californie. Une poignée de rescapées suffit à annuler un premier effort.', source: UC_IPM },
    { valeur: '12 à 18', texte: 'œufs dans un étui de blatte orientale, posé au ras du sol près de la nourriture. On traite la cuisine, l’étui reste à la cave, et tout paraît recommencer.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Cinq secteurs de Dammarie-les-Lys, cinq façons de rater un traitement contre les cafards',
    intro: 'Le village est né de plusieurs hameaux, Dammarie, Vosves et Farcy, avant de devenir une ville. On y compte aujourd’hui 3 582 maisons et 6 675 appartements (Insee, 2023), et l’on ne s’y trompe pas partout de la même façon. Voici, secteur par secteur, le piège dans lequel il est facile de tomber.',
    zones: [
      {
        nom: 'Le centre et l’église : l’étage traité, le rez-de-chaussée ignoré',
        texte: 'Autour de **Notre-Dame-de-la-Visitation**, commerces et logements se côtoient. L’erreur classique : l’habitant traite son deux-pièces, le local du dessous reste hors de l’histoire. Nous ne présumons pas que le commerce soit fautif. Nous demandons simplement si une conduite relie les deux, et nous posons un piège à l’endroit où elle traverse le plancher. Si l’insecte s’y présente, on parle à deux. Sinon, le commerçant n’aura pas été dérangé pour rien.',
        photo: photoVille('dammarie-les-lys', 'eglise-visitation.jpg', 'Le clocher-porche de l’église Notre-Dame-de-la-Visitation à Dammarie-lès-Lys sous un ciel bleu', 'Le **clocher de la Visitation** : au centre, une reprise de traitement commence par la conduite commune, s’il y en a une.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_%C3%A9glise.jpg'),
      },
      {
        nom: 'La Plaine du Lys : un appartement soigné, la colonne oubliée',
        texte: 'Entre 1965 et 1973, **2 359 logements** sont sortis de terre à la Plaine du Lys, d’après Wikipédia. Dans un grand ensemble, une désinsectisation peut réussir au troisième et échouer pour l’immeuble, parce que la gaine n’a pas été ouverte ou que le quatrième était absent ce jour-là. Nous reprenons la liste des portes, avec trois mentions : traité, non traité, jamais contacté. C’est à la dernière catégorie que nous nous intéressons en premier.',
        photo: photoVille('dammarie-les-lys', 'abbaye-parterres.jpg', 'Parterres de buis taillés devant les ruines de l’abbaye du Lys, à Dammarie-les-Lys', 'Les **jardins de l’abbaye du Lys** : du côté des grands immeubles, la liste des portes non traitées éclaire la rechute.', 'Remi Mathis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Abbaye_Notre-Dame_du_Lys_from_gardens.jpg'),
      },
      {
        nom: 'La Croix-Saint-Jacques et la Justice : le mélange de produits',
        texte: 'On commence par une bombe, on ajoute une poudre, on termine par un gel acheté en ligne. Chaque produit, pris seul, a peut-être un intérêt. Ensemble, ils se neutralisent : l’aérosol rend l’appât répulsif, la poudre recouvre les passages. Avant toute reprise à la **Croix-Saint-Jacques**, à la **Justice** ou ailleurs, nous demandons donc la liste complète, emballages compris. Les surfaces concernées sont nettoyées, puis on laisse un peu de temps avant de poser un nouvel appât.',
        photo: photoVille('dammarie-les-lys', 'croix-saint-jacques-ancien.jpg', 'Carte postale ancienne du pavillon à colombages de la Croix-Saint-Jacques à Dammarie-lès-Lys', 'Le **pavillon de la Croix-Saint-Jacques** sur une carte ancienne : avant de reprendre, on fait l’inventaire des produits déjà employés.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys.Pavillon_de_la_Croix-Saint-Jacques.jpg'),
      },
      {
        nom: 'Les Bouillants et Soubiran : la bonne maison, la mauvaise espèce',
        texte: 'Du côté des châteaux des **Bouillants** et de **Soubiran**, parcs et plans d’eau voisinent avec des habitations. Dans une maison, un insecte sombre peut être une blatte orientale, un carabe ou un simple visiteur du jardin. Poser du gel de cuisine pour une bête venue par la bonde n’aboutit à rien. Nous repartons donc de l’identification, photo à l’appui, et nous visitons le niveau le plus bas avant de toucher aux placards.',
        photo: photoVille('dammarie-les-lys', 'soubiran.jpg', 'Le château de Soubiran et son plan d’eau à Dammarie-les-Lys', 'Le **château de Soubiran** : près des parcs, on identifie l’insecte avant de reprendre un traitement.', 'Lys77190', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Soubiran_-_Dammarie-l%C3%A8s-Lys.jpg'),
      },
      {
        nom: 'Vosves et Farcy : l’arrêt trop rapide',
        texte: 'Anciens hameaux, **Vosves** et sa gare du RER D, **Farcy** et ses rues : ici comme ailleurs, on tente d’abord de régler l’affaire soi-même. Le gel est posé, les blattes diminuent, on nettoie tout au bout de dix jours. Or les étuis encore cachés n’ont pas fini leur incubation, qui dure à peu près un mois chez la germanique. Les nouveau-nées trouvent une cuisine propre et plus une goutte d’appât. Notre règle : on n’essuie rien avant la date écrite.',
        photo: photoVille('dammarie-les-lys', 'lavoir-vosves.jpg', 'Le lavoir de Vosves à Dammarie-lès-Lys, toit moussu et bassin de pierre', 'Le **lavoir de Vosves** : côté cuisine, le grand lavage attendra que les derniers étuis aient éclos.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_Vosves_lavoir.jpg'),
      },
    ],
  },
  especes: {
    titre: 'S’est-on trompé de cafard ? Les quatre vérifications avant de reprendre le traitement à Dammarie-les-Lys',
    intro: 'Un échec se comprend mieux en regardant l’insecte de près : son espèce, son âge, la présence d’étuis, l’endroit où il se montre. Voici ce que chaque observation change à la suite du travail.',
    items: [
      {
        nom: 'C’est une blatte germanique : l’appât était le bon choix',
        texte: 'Brun clair, **13 à 16 mm**, deux lignes sombres derrière la tête, elle vit entre cuisine, salle de bains et appareils. Le gel lui convient. S’il n’a rien donné, on cherche du côté de la pose, de la fraîcheur du produit ou d’une source voisine. Notre article [pourquoi le gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas) passe ces raisons en revue.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : si l’appât a échoué contre elle, c’est son emplacement que l’on réexamine en premier.' },
      },
      {
        nom: 'C’est une blatte orientale : on regardait trop haut',
        texte: 'Foncée, luisante, **18 à 29 mm**, elle occupe caves, égouts et canalisations. Un gel dans les charnières de la cuisine ne la rencontrera peut-être jamais. La reprise se fait en bas : siphon, regard, trappe, seuil de garage. On ferme l’accès autant que l’on traite, sinon une autre prendra le même chemin.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : un traitement de cuisine l’ignore, il faut descendre la chercher.' },
      },
      {
        nom: 'Il reste des étuis : le travail n’était pas fini',
        texte: 'Une capsule d’environ **6 mm** protège ses œufs jusqu’à l’éclosion. Si vous en trouvez après un premier passage, ce n’est pas la preuve d’une erreur, c’est un délai. Il fallait que l’appât soit encore là un mois plus tard. Nous notons l’endroit, traitons la rainure à la vapeur et reprogrammons une surveillance.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** : tant qu’il en reste une, on ne déclare pas la partie gagnée.' },
      },
      {
        nom: 'Il n’y a plus que des jeunes : c’est peut-être bon signe',
        texte: 'Les adultes ont disparu, de petites blattes sombres de **3 mm** prennent la suite. Elles viennent d’éclore, elles sont sans ailes et mangeront l’appât à leur tour si on leur en laisse. À ce stade, une bombe ruinerait tout. Apprenez à les distinguer avec l’article sur les [bébés cafards](/blog/bebe-cafard-reconnaitre).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** après un traitement : une génération à attendre de pied ferme, sans changer de méthode.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les cafards reviennent : quatre causes d’échec, éclairées par les logements de Dammarie-les-Lys',
    paras: [
      '**La porte restée close.** Dans la commune, **3 183 ménages** occupent un logement HLM loué vide, presque un sur trois (32,6 %, Insee 2023). Quand un bailleur organise un passage, il suffit d’un locataire au travail, d’un avis perdu, d’une serrure changée, et un appartement échappe au traitement. Ce n’est la faute de personne. Nous proposons de lister les absents le soir même et de fixer pour eux un second créneau, soir ou samedi compris.',
      '**L’appartement vide.** L’Insee dénombre **447 logements vacants** à Dammarie-les-Lys en 2023. Aucun chiffre ne dit s’ils abritent des insectes. Mais une cuisine vide n’est ni surveillée ni appâtée, et personne ne se plaint. Si vos cafards reviennent toujours par le même mur, demandez au gestionnaire ce qu’il y a derrière. Une ouverture de porte vaut parfois mieux qu’un troisième tube de gel.',
      '**La cuisine changée, le trou conservé.** Les résidences principales achevées de 1946 à 1970 sont **2 583**, celles de 1971 à 1990 **3 358**. En un demi-siècle, un évier peut être remplacé plusieurs fois. Nous regardons si le perçage de l’ancien tuyau a été rebouché derrière les nouveaux caissons. Quand il ne l’a pas été, traiter la pièce sans fermer ce passage revient à vider une barque sans boucher la fuite.',
      '**Le découragement.** C’est la cause dont on parle le moins. Après deux essais, on s’habitue, on allume avant d’entrer, on ne prévient plus le bailleur. Pendant ce temps, la colonie gagne du terrain. Si vous en êtes là, commencez petit : un piège sous l’évier, daté. Le nombre de captures donnera un point de départ, et la semaine suivante un point de comparaison. On sort mieux de l’impuissance avec deux chiffres.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Dammarie-les-Lys (77190) : l’autopsie du premier essai, puis la reprise en quatre actes',
    etapes: [
      { t: 'Acte 1 : raconter ce qui a été fait', x: 'Produit, date, pièce, résultat au bout d’une semaine, puis d’un mois. Joignez l’ancienne facture si vous en avez une, et une photo d’insecte. Pour un T1 ou un T2, la reprise démarre **dès 120 € TTC** ; un logement plus grand, une maison ou un local reçoivent un devis gratuit ([nos tarifs](/tarifs/cafards)).' },
      { t: 'Acte 2 : comprendre l’échec', x: 'Le technicien examine les anciennes gouttes, cherche les zones pulvérisées, déplace ce qui ne l’avait pas été. Il pose des pièges de part et d’autre des murs partagés. Il vous dit alors ce qui a manqué : un emplacement, du temps, un voisin, la bonne espèce.' },
      { t: 'Acte 3 : traiter autrement', x: 'Les restes d’aérosol sont essuyés, la **vapeur sèche** nettoie rails et joints, un **gel appât** frais est placé à d’autres endroits que la première fois. Une pulvérisation ciblée d’**insecticide professionnel** complète le traitement dans un vide avéré, sous la main d’un technicien **Certibiocide**.' },
      { t: 'Acte 4 : aller au bout', x: 'Une date d’arrêt est inscrite dès le départ, avec les contrôles prévus au devis. Nous fermons les accès une fois les captures à zéro. Vous gardez l’attestation, la liste des points traités et une **garantie d’un an**, pour ne plus repartir de rien.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Dammarie-les-Lys (77190) : cinq exemples fictifs de reprise réussie',
    cas: [
      { t: 'Exemple fictif : les trois bombes du mois d’août', x: 'Un locataire vide un aérosol par semaine avant ses congés. Au retour, les blattes ont quitté la cuisine pour la salle de bains et l’entrée. On lave les surfaces, on attend, on pose un appât dans les trois pièces. Le plus difficile est de le convaincre de ne plus rien vaporiser.' },
      { t: 'Exemple fictif : le gel posé au milieu', x: 'Une famille a bien choisi son produit et l’a étalé en longs traits sur l’étagère, loin des charnières. Les insectes passent à côté. Le technicien le retire et dépose de petites gouttes au bord des fentes, là où les traces noires s’accumulent. Même outil, autre endroit, autre résultat.' },
      { t: 'Exemple fictif : le passage annuel de l’immeuble', x: 'Tous les printemps, les parties communes sont traitées. Tous les étés, les cafards réapparaissent au même étage. La comparaison des signalements montre un appartement jamais ouvert depuis trois ans. Le gestionnaire obtient un rendez-vous avec l’occupant, les logements contigus sont traités ensemble.' },
      { t: 'Exemple fictif : le restaurant qui change de prestataire', x: 'Le classeur contient des attestations, mais aucun plan. Impossible de savoir où étaient les pièges. Nous dessinons la cuisine, numérotons les points, et découvrons que l’arrière du tour réfrigéré n’a jamais été contrôlé. Le suivi repart sur une base vérifiable, avant l’ouverture.' },
      { t: 'Exemple fictif : la maison et son grillon', x: 'Deux traitements sans effet dans un sous-sol. À la première photo, l’erreur apparaît : l’insecte a de grandes pattes arrière et il saute, ce n’est pas une blatte. Aucun troisième traitement n’est vendu. Un joint de porte et un peu d’aération suffisent.' },
    ],
  },
  quiPaie: {
    titre: 'Un deuxième traitement contre les cafards à Dammarie-les-Lys : qui le finance ?',
    paras: [
      'La réponse dépend du bail, pas du nombre de tentatives. **5 393 ménages** sont locataires à Dammarie-les-Lys et la loi du 6 juillet 1989, dans son article 6, demande au bailleur un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Un premier passage sans résultat ne fait pas disparaître cette obligation. Le bailleur peut néanmoins invoquer un accès refusé ou un défaut d’entretien, s’il l’établit.',
      'Relancez donc avec des éléments nouveaux : la date du premier traitement, ce qui a été fait, les captures depuis, une photo récente. Un ton factuel aide. En cas de blocage, l’**ADIL** vous informe sans frais, puis le **conciliateur de justice** peut rapprocher les points de vue, sans décider à votre place. Gardez chaque avis de passage, y compris ceux où vous étiez absent : ils expliquent parfois tout.',
      'Pour les **4 232 ménages propriétaires**, vérifiez d’abord si le premier contrat comportait une garantie. Dans une copropriété, demandez au **syndic** si les gaines ont été comprises. La désinsectisation des parties communes compte parmi les charges qu’un bailleur peut récupérer, indique service-public.fr, et un traitement coordonné évite de payer plusieurs fois un travail incomplet ([location et copropriété : qui paie](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'J’ai déjà fait traiter et les cafards sont revenus : par quoi commencer ?', a: 'Par une chronologie. Notez la date du passage, la technique employée, le moment où vous avez cessé de voir des insectes et celui où ils sont réapparus. Un retour au bout de quelques semaines évoque des œufs éclos ou un voisin touché ; un retour après de longs mois, plutôt une nouvelle arrivée. Nous partirons de là.' },
    { q: 'Le bailleur a traité toute ma cage à la Plaine du Lys, pourquoi en reste-t-il chez moi ?', a: 'Plusieurs explications sont possibles : un logement fermé ce jour-là, une gaine non ouverte, un refuge dans un de vos appareils. Signalez-le par écrit en indiquant la date du passage et l’étage. Un contrôle ciblé de votre cuisine et des murs voisins sera plus utile qu’un second passage identique au premier.' },
    { q: 'Combien coûte une reprise de traitement à Dammarie-les-Lys ?', a: 'Le même prix de départ qu’une première intervention, soit **120 € TTC pour un T1 ou un T2**. Un échec antérieur n’entraîne pas de supplément automatique. Pour un appartement plus grand, une maison ou un commerce, nous étudions vos informations et envoyons un devis gratuit ([tous les prix cafards](/tarifs/cafards)).' },
    { q: 'Faut-il enlever l’ancien gel avant d’en remettre ?', a: 'Oui, s’il est sec, poussiéreux ou couvert de produit ménager. Un vieil appât occupe les bonnes places sans plus attirer personne. Ne le grattez pas vous-même : photographiez-le, laissez-le et montrez-le au technicien. Son état lui apprend s’il a été mangé, évité ou simplement oublié.' },
    { q: 'J’ai utilisé un fumigène la semaine dernière, pouvez-vous venir quand même ?', a: 'Oui. Dites-nous la marque, la date et les pièces concernées. Aérez, essuyez les surfaces de cuisine et n’ajoutez rien d’autre. Selon l’état des lieux, nous poserons d’abord des pièges et l’appât un peu plus tard. L’article [fumigène contre les cafards](/blog/fumigene-anti-cafard) explique pourquoi les insectes se déplacent.' },
    { q: 'Les cafards sont-ils devenus résistants aux produits ?', a: 'Ce n’est pas la première piste à suivre chez vous. Une pose mal placée, un appât souillé ou un logement non traité expliquent déjà bien des échecs. En changeant d’emplacement et de technique, on lève en général le doute.' },
    { q: 'Mon voisin refuse d’ouvrir, le traitement sert-il encore à quelque chose ?', a: 'Oui. Il réduit la colonie de votre côté et limite les allées et venues si les passages sont ensuite fermés. Il sera toutefois moins durable. Informez le bailleur ou le syndic de ce refus sans forcer la porte ni le dialogue : c’est à eux d’organiser l’accès aux autres logements.' },
    { q: 'Après combien de jours peut-on parler d’échec ?', a: 'Pas avant une semaine complète, puisque l’université de Californie situe la baisse nette à sept jours ou plus. À un mois, les captures doivent avoir fortement diminué. Si elles restent stables, on change quelque chose. Si elles baissent lentement, on continue. Un piège daté tranche mieux que l’impression du soir.' },
    { q: 'La proximité de l’abbaye du Lys ou de vieux murs favorise-t-elle les blattes ?', a: 'Non, des ruines et des jardins n’offrent ni évier ni moteur tiède à la blatte des cuisines. L’ancienneté d’un quartier n’est pas un diagnostic. Dans votre logement, ce sont les trous, les fuites et les appareils qui comptent, qu’il soit voisin d’un monument ou d’un rond-point.' },
    { q: 'À Vosves, près de la Seine, l’insecte de mon garage est-il un cafard ?', a: 'La photo le dira. Près de l’eau et des arbres, des carabes, des grillons ou des cloportes entrent facilement au ras d’une porte. Une blatte orientale se reconnaît à ses antennes très longues, son corps plat et luisant et sa marche lente. Sans certitude, ne lancez aucun traitement.' },
    { q: 'Pourquoi les cafards apparaissent-ils maintenant dans la salle de bains ?', a: 'Un déplacement suit parfois l’usage d’un aérosol dans la cuisine. Les insectes contournent la zone traitée et trouvent de l’eau dans la pièce voisine. Ce peut être aussi un second refuge, sous la baignoire. Nous traitons les deux pièces ensemble pour ne pas organiser un va-et-vient.' },
    { q: 'La terre de diatomée répandue partout gêne-t-elle votre travail ?', a: 'Oui, si elle couvre les fentes où nous devons placer l’appât. Aspirez l’excédent sur les surfaces accessibles sans soulever de poussière, et laissez le reste. Dites-nous où vous en avez mis. Notre point sur les [remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate) aborde ces poudres et leurs limites.' },
    { q: 'Je viens d’emménager et l’ancien locataire avait traité : que demander ?', a: 'Demandez au bailleur la date, la nature du traitement et l’attestation éventuelle. Inspectez ensuite les charnières, l’arrière du four et le meuble évier. Des traces sèches ne prouvent pas une infestation active. Posez trois pièges pendant deux semaines, puis transmettez le résultat, quel qu’il soit.' },
    { q: 'Mon enfant a touché l’ancien gel : que faire ?', a: 'Appelez un centre antipoison sans attendre, avec le nom du produit, et suivez ses consignes. Un appât est un biocide qui doit rester hors de portée. Lors d’une reprise, nous retirons les anciens points accessibles et plaçons les nouveaux dans des fentes ou des boîtes fermées.' },
    { q: 'Une société m’a promis zéro cafard en une nuit, est-ce crédible ?', a: 'Non, pas pour une colonie installée. Les étuis éclosent pendant des semaines et les insectes cachés ne rencontrent pas tous le produit le premier soir. Méfiez-vous d’une promesse sans contrôle, sans document et sans date. Un calendrier réaliste protège mieux votre logement qu’un slogan.' },
    { q: 'Dois-je changer mes meubles de cuisine pour en finir ?', a: 'Non, sauf s’ils sont très abîmés pour d’autres raisons. Des meubles neufs posés devant un mur percé retrouveront les mêmes occupants. Traitez, fermez les passages, puis décidez. Si vous prévoyez des travaux, prévenez-nous : le moment où les caissons sont démontés est idéal pour reboucher.' },
    { q: 'Le retour des cafards justifie-t-il un appel en urgence ?', a: 'Oui, si la situation touche un jeune enfant, une personne fragile ou une activité alimentaire. Dans les autres cas, quelques jours permettent de poser des pièges et de préparer une meilleure reprise. Expliquez votre situation au **07 68 07 72 19** : nous vous dirons sincèrement si l’**urgence** est réelle.' },
    { q: 'Mon assurance ou mon ancien prestataire peut-il me demander des preuves ?', a: 'C’est possible, relisez vos contrats. Conservez factures, attestations, photos datées et échanges écrits. Nous pouvons constater par écrit ce que nous voyons le jour de la visite : traces, espèce, emplacements. Nous ne jugeons pas le travail d’un autre, et ce document reste purement descriptif.' },
    { q: 'Quelles sont les autres communes où vous reprenez des traitements ?', a: 'La voisine directe est [Melun](/cafards/melun), avec sa page dédiée. Un peu plus au nord, consultez [Savigny-le-Temple](/cafards/savigny-le-temple). Pour La Rochette, Le Mée-sur-Seine, Boissettes ou Villiers-en-Bière, contactez-nous. L’ensemble est présenté dans [cafards, département de la Seine-et-Marne](/cafards/seine-et-marne).' },
    { q: 'Que vous envoyer pour analyser un échec à distance ?', a: 'Trois photos : l’insecte, les anciens points de gel ou de pulvérisation, la zone où les cafards réapparaissent. Ajoutez vos deux dates, début du traitement et retour des insectes. Adressez le tout au **07 68 07 72 19** sur WhatsApp. Notre avis est gratuit, le devis également.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_DAMMARIE,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards de retour à Dammarie-les-Lys (77190) : ce qu’il faut savoir avant un nouvel essai',
      points: [
        '**Arrêter** les bombes et les mélanges : ils éloignent les insectes de l’appât.',
        '**Dater** le premier traitement et la réapparition, c’est la clé du diagnostic.',
        '**Identifier** l’insecte : cuisine pour la brune, sous-sol pour la noire.',
        '**Regarder** derrière le mur : voisin absent, logement vide, gaine fermée.',
        '**Tenir** : au moins sept jours pour une vraie baisse, des semaines de surveillance.',
        '**Compter** dès 120 € TTC pour un T1 ou un T2, sinon devis gratuit ([détails](/tarifs/cafards)).',
        '**Conserver** l’attestation et la garantie d’un an, elles serviront de point de départ.',
      ],
    },
    barometre: 'Quel est le taux d’échec des traitements contre les cafards à Dammarie-les-Lys ? Nous l’ignorons, et aucune source publique consultée ne le donne. Les statistiques de cette page portent sur les logements et leurs occupants. Les causes de rechute décrites ici viennent de la biologie de l’insecte et de la logique des bâtiments.',
    interventionNote: 'Ancien appât desséché, refuge derrière un moteur, passage de tuyau à refermer : les photos suivantes, faites au cours de nos déplacements en Île-de-France, illustrent ce que l’on cherche lors d’une reprise. Tout le déroulement se trouve sur [traitement des cafards, notre service](/services/cafards-blattes).',
    methodes: {
      titre: 'Ce qui a pu clocher, ce que nous changeons : cinq techniques anti-cafards revues à Dammarie-les-Lys',
      intro: 'Reprendre ne veut pas dire répéter plus fort. Pour chaque technique, voici l’erreur la plus courante et la correction que nous apportons.',
      items: [
        { t: 'Le gel : le déplacer, le rafraîchir', x: 'Erreur : trois grosses noisettes au milieu d’une étagère. Correction : de petites gouttes réparties en plusieurs points, au contact des fentes. L’UC IPM lui attribue de meilleurs résultats qu’aux pulvérisations, à condition qu’il reste appétent.' },
        { t: 'La pulvérisation : la restreindre', x: 'Erreur : arroser toutes les plinthes. Correction : traiter un vide identifié, puis laisser le reste de la pièce propre pour l’appât. Le technicien consigne la zone exacte, afin qu’aucun gel n’y soit posé par la suite.' },
        { t: 'La vapeur : ne pas lui demander l’impossible', x: 'Erreur : croire qu’une cuisine passée à la vapeur est protégée. Correction : l’utiliser pour les étuis et les insectes visibles dans un joint, puis installer un dispositif qui dure. Elle rend aussi service pour nettoyer avant un nouveau départ.' },
        { t: 'Les pièges : les lire', x: 'Erreur : les jeter dès qu’ils sont pleins. Correction : les photographier, inscrire date et lieu, comparer d’une semaine à l’autre. Une courbe qui descend rassure ; une courbe plate oblige à revoir le plan.' },
        { t: 'Le rebouchage : attendre le bon moment', x: 'Erreur : fermer le trou le premier jour et enfermer la colonie chez soi, ou chez le voisin. Correction : traiter, constater l’arrêt des captures, puis colmater avec un matériau durable.' },
      ],
    },
    pourquoi: {
      titre: 'Reprendre avec nous un traitement de cafards à Dammarie-les-Lys : ce que vous pouvez attendre',
      items: [
        { t: 'Une écoute sans reproche', x: 'Vous avez vidé cinq bombes ? Dites-le. L’information vaut plus que la gêne, et elle change notre façon de faire.' },
        { t: 'Une cause nommée', x: 'À la fin de la visite, vous savez pourquoi le premier essai a échoué, ou ce qui reste à vérifier.' },
        { t: 'Une date d’arrêt', x: 'Le traitement a un début, des contrôles et une fin écrite. Personne ne décide au jugé que c’est terminé.' },
        { t: 'Un technicien habilité', x: 'Le **Certibiocide** est requis pour les produits professionnels ; nos intervenants en sont titulaires.' },
        { t: 'Une coordination possible', x: 'Bailleur, syndic, voisins : nous transmettons les mêmes informations à tous, avec votre accord.' },
        { t: 'Un prix sans pénalité', x: 'L’échec d’hier ne majore pas le devis. Le soir et le dimanche non plus.' },
      ],
    },
    attente: {
      titre: 'Avant la reprise : cinq choses utiles, cinq à ne surtout pas refaire',
      faire: [
        'Rassembler les **emballages** de tous les produits déjà utilisés.',
        'Retrouver la **facture ou l’avis de passage** du premier traitement.',
        'Laisser les **anciennes gouttes** en place pour que nous les examinions.',
        'Poser deux **pièges neufs** et écrire la date au stylo.',
        'Demander au **palier** qui a été traité, et qui ne l’a pas été.',
      ],
      eviter: [
        'Tester un **quatrième produit** en attendant.',
        'Laver les **charnières** à grande eau.',
        'Combler les **fissures** où passent encore les insectes.',
        'Déménager le **four** ou le réfrigérateur dans une autre pièce.',
        'Annuler la visite parce que l’on n’en voit plus depuis **trois jours**.',
      ],
      note: 'Un doute sur l’état de votre appât ? Les défauts de pose les plus répandus sont décrits dans [gel anti-cafard : les raisons d’un échec](/blog/gel-anti-cafard-ne-marche-pas).',
    },
    tarifsIntro: 'Après des dépenses inutiles, on veut savoir où va son argent. Le devis gratuit distingue le diagnostic, le traitement, les contrôles et le rebouchage. Si une partie du travail déjà réalisé peut être conservée, le devis en tient compte. Vous avez le temps de le lire et d’interroger votre bailleur.',
    garantie: {
      titre: 'Cette fois, une garantie d’un an contre les cafards à Dammarie-les-Lys',
      paras: [
        'Un traitement sans suite vous laisse seul devant le premier insecte. Le nôtre s’accompagne de **douze mois de garantie** sur les zones traitées. Une réapparition ? Vous envoyez une photo, nous reprenons nos notes et nous nous déplaçons pour comprendre. L’objectif n’est pas de repasser la même goutte au même endroit, mais de corriger ce qui a permis le retour.',
        'La garantie demande peu de choses : respecter la date avant laquelle on ne nettoie pas les points d’appât, ne pas ajouter d’aérosol, nous signaler une fuite, des travaux ou un nouvel occupant à côté. Si l’insecte arrive d’un logement que nous n’avons pas pu voir, nous l’écrivons noir sur blanc afin que le gestionnaire puisse agir.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, foyers de Dammarie-les-Lys : reprendre un suivi anti-cafards qui tourne à vide',
      intro: 'Un classeur bien rempli ne prouve pas que la cuisine est saine. Le règlement (CE) 852/2004 impose aux exploitants alimentaires des procédures contre les nuisibles, et une procédure se mesure à ses résultats.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Relecture du plan existant, points morts ajoutés, pièges renumérotés. Le guide [plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles) aide à préparer l’échange avec votre équipe.' },
        { t: 'Commerces du centre et des zones d’activités', x: 'Une visite avant ouverture, un relevé par local, une seule page de synthèse. Si la source est mitoyenne, le bailleur commercial en est averti.' },
        { t: 'Hôtels', x: 'Reprise de l’historique, contrôle des pièces jamais ouvertes comme la lingerie ou le local technique, consignes simples pour le personnel.' },
        { t: 'Foyers, Ehpad et bureaux', x: 'Traitement organisé unité par unité, avec un référent. Les résidents fragiles sont signalés avant le choix de la technique.' },
      ],
    },
    prevention: {
      titre: 'Ne pas avoir à recommencer une troisième fois : cinq garde-fous contre les cafards',
      items: [
        { t: 'Un carnet d’une page', x: 'Traitement, dates, emplacements. Collé à l’intérieur du placard, il servira aussi au prochain occupant.' },
        { t: 'Un rendez-vous avec le piège', x: 'Le premier du mois, on regarde. Zéro capture, on le remplace. Une capture, on prend une photo.' },
        { t: 'Un trou, une réparation', x: 'Chaque tuyau changé laisse un vide. Le reboucher aussitôt évite d’avoir à l’expliquer plus tard.' },
        { t: 'Un appareil, une inspection', x: 'Machine reconditionnée, cafetière donnée, console d’occasion : la lampe d’abord, le branchement après.' },
        { t: 'Un palier qui se parle', x: 'Quand un traitement est prévu, chacun prévient celui qui est absent. C’est lui qui fait la différence.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Dammarie-les-Lys (77190) : quand la rechute tombe au pire moment',
      paras: [
        'Ils étaient partis, les voilà sur la table à langer ou dans la vitrine réfrigérée. La colère pousse à tout pulvériser. Respirez : mettez d’abord la nourriture et la personne fragile à l’écart, fermez la porte, attrapez un insecte dans un bocal. Composez ensuite le **07 68 07 72 19** et dites que c’est une reprise.',
        'L’**exterminateur** arrive avec un but limité pour cette première heure : rendre la pièce utilisable sans compromettre la suite. L’analyse de l’échec, les murs communs, le courrier au bailleur seront traités après l’**urgence**. Nous répondons du lundi au dimanche, et vous donnons un horaire réaliste plutôt qu’une promesse.',
      ],
    },
    mairieNote: 'La ville de Dammarie-les-Lys ne reprend pas à sa charge un traitement qui a échoué dans un logement privé. Retournez vers le **bailleur**, le **syndic** ou le premier prestataire. Si l’hygiène d’un immeuble entier se dégrade et que vos écrits restent lettre morte, vous pouvez en informer la mairie.',
  },
}

export default fiche
