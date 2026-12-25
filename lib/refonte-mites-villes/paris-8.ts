// Mites à Paris 8e (25/12/2026). Angle : l’arrondissement où l’on travaille plus que l’on n’habite ; bureaux, hôtels, boutiques et logements, hors des heures d’ouverture.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-8.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75108', 'Paris 8e Arrondissement')
const WIKI_8 = wiki('8e arrondissement de Paris', 'emplois, hôtels, commerces, gare Saint-Lazare, parc Monceau')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un vestiaire de bureau, la lingerie d’un hôtel, la réserve d’un traiteur, un portant à manteaux : le 8e est l’arrondissement où une mite dérange autant au travail qu’à la maison. Nous intervenons quand vos portes sont fermées, nous traitons le foyer, et l’activité reprend à l’heure.',
  societe: {
    titre: 'Mites à Paris 8e (75008) : une société de désinsectisation aux horaires de l’arrondissement',
    paras: [
      'Le 8e a un profil à part : **176 116 emplois** recensés en 2023 (Wikipédia) pour **35 317 habitants** (Insee). Autrement dit, cinq postes de travail pour une personne qui y dort. Une mite repérée ici l’est donc aussi bien par une gouvernante, un responsable de boutique ou une assistante de direction que par une famille. Chacun a la même question en tête : comment régler cela sans arrêter la maison ?',
      'Notre **société de désinsectisation** répond d’abord par un nom d’insecte. La **mite alimentaire** occupe les kitchenettes, les économats et les réserves de denrées. La **mite des vêtements** s’en prend aux moquettes de laine, aux tentures, aux stocks de vêtements et aux garde-robes. Dans les deux cas, l’adulte vole et la larve mange. Un **traitement** qui ne vise que les papillons laisse le problème intact pour le lundi suivant.',
      'Ensuite vient l’horaire. Tôt le matin, tard le soir, un dimanche : aucune majoration ne s’ajoute, et l’équipe **Certibiocide** arrive de Saint-Maurice dans un véhicule neutre si vous préférez. Les particuliers du parc Monceau ou de l’Europe profitent des mêmes créneaux. Pour les autres insectes de l’immeuble, consultez nos pages [cafards à Paris 8e](/cafards/paris-8) et [punaises de lit à Paris 8e](/punaises-de-lit/paris-8).',
    ],
  },
  chiffres: [
    { valeur: '176 116', texte: 'emplois dans le 8e en 2023, avec leurs tiroirs à biscuits, leurs vestiaires et leurs salles de réunion où une mite peut passer inaperçue.', source: WIKI_8 },
    { valeur: '35 317', texte: 'habitants sur 3,88 km², soit 9 107 au km² : des logements bien moins serrés que dans l’est de la capitale.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'pour l’éclosion d’un œuf de mite alimentaire : une fermeture de quelques jours suffit à changer de stade.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ : la température à laquelle les larves de la mite des vêtements se développent le mieux. Une réserve chaude les avantage.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Où les mites s’installent à Paris 8e : cinq adresses, cinq métiers',
    intro: 'Champs-Élysées, Faubourg-du-Roule, Madeleine, Europe : derrière les quatre quartiers officiels, l’activité change d’une rue à l’autre. Nous préparons la visite selon ce que l’on y stocke.',
    zones: [
      {
        nom: 'La Madeleine : épiceries fines et fleurs séchées',
        texte: 'Traiteurs, épiceries fines, marché aux fleurs : autour de l’**église de la Madeleine**, on manipule des produits que la mite alimentaire apprécie. Fruits secs, cacao, café, thé, épices en tête. On pense moins aux **bouquets séchés et aux épis** posés en vitrine, qui peuvent eux aussi héberger des larves. Dans ce secteur, le traitement débute par la réserve, puis il inclut le décor.',
        photo: photoVille('paris-8', 'eglise-de-la-madeleine.jpg', 'Les colonnes de l’église de la Madeleine', 'L’**église de la Madeleine** : dans une épicerie fine, la vitrine garnie d’épis se contrôle comme la réserve.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:North_facade_of_%C3%89glise_de_la_Madeleine,_Paris_13_June_2017.jpg'),
      },
      {
        nom: 'Faubourg-Saint-Honoré et avenue Montaigne : les étoffes',
        texte: 'Les boutiques de luxe et de haute couture se succèdent **rue du Faubourg-Saint-Honoré** et **avenue Montaigne**. Laine, soie, plumes, fourrure, cuir : tout ce qu’un portant peut contenir de beau est comestible pour une larve. Un seul article revenu de prêt sans nettoyage peut contaminer la réserve. Nous contrôlons les pièces par lots, puis nous traitons le local vide, jamais la marchandise.',
        photo: photoVille('paris-8', 'theatre-champs-elysees.jpg', 'La façade géométrique en marbre blanc du théâtre des Champs-Élysées et ses bas-reliefs sculptés', 'L’**avenue Montaigne**, ici le théâtre des Champs-Élysées : une réserve de vêtements en laine ou en soie demande un contrôle par lots.', 'Alexander Baranov', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Paris_75008_Avenue_Montaigne_15_Th%C3%A9%C3%A2tre_des_Champs-%C3%89lys%C3%A9es_facade_20130810.jpg'),
      },
      {
        nom: 'Champs-Élysées : hôtels, tables et grands sous-sols',
        texte: 'L’**avenue des Champs-Élysées** et les rues proches additionnent restaurants, hôtels, boutiques et bureaux, avec des sous-sols étendus. Le foyer peut se trouver deux niveaux plus bas que la chambre ou la salle où le papillon a été vu. Nous demandons le parcours des marchandises et celui du linge : ces deux circuits mènent plus vite à la source que l’inspection au hasard de chaque étage.',
        photo: photoVille('paris-8', 'avenue-des-champs-elysees.jpg', 'Les arbres illuminés de l’avenue des Champs-Élysées, la nuit', 'L’**avenue des Champs-Élysées** la nuit : le bon moment pour traiter une réserve ou une lingerie sans gêner la clientèle.', 'Pierre Blaché', 'CC0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Champs-Elys%C3%A9es,_Paris_12_December_2020.jpg'),
      },
      {
        nom: 'Parc Monceau : les logements de famille',
        texte: 'Hôtels particuliers et immeubles cossus entourent le **parc Monceau** et ses 8,25 hectares. Ici, nous retrouvons la clientèle des particuliers : grands volumes, caves profondes, dépendances. Si un manteau est rangé après une seule soirée, la trace de transpiration au col suffit à attirer les larves. La recherche part donc de la penderie, puis elle descend vers les tapis et les textiles gardés en sous-sol.',
        photo: photoVille('paris-8', 'parc-monceau.jpg', 'Une allée ombragée du parc Monceau', 'Le **parc Monceau** : dans les appartements alentour, un manteau rangé sans nettoyage peut lancer une infestation.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Sud_Ouest_Parc_Monceau_-_Paris_VIII_(FR75)_-_2021-09-14_-_1.jpg'),
      },
      {
        nom: 'Saint-Lazare et l’Europe : bureaux, snacks, immeubles anciens',
        texte: 'Aux abords de la **gare Saint-Lazare**, le flux de voyageurs fait vivre la restauration rapide et les commerces. Les immeubles anciens du quartier de l’**Europe** mêlent logements et plateaux de bureaux. Un distributeur de friandises, une armoire de salle de pause, un sachet de noix oublié dans un caisson : une mite alimentaire n’a pas besoin d’une vraie cuisine. Nous passons ces points en revue poste par poste.',
        photo: photoVille('paris-8', 'gare-saint-lazare.jpg', 'La façade de la gare Saint-Lazare et son horloge', 'La **gare Saint-Lazare** : dans les bureaux voisins, un caisson où dort un paquet de noix peut devenir un foyer de mites.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Paris-Saint-Lazare_001.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite dans votre établissement ou votre appartement du 8e ?',
    intro: 'Une équipe de ménage formée à ces quatre images gagne des semaines. Affichez-les en salle de pause ou transmettez-les à la personne qui entretient votre logement.',
    items: [
      {
        nom: 'Mite alimentaire : la voyageuse des réserves',
        texte: 'Bout d’aile **cuivré**, naissance de l’aile **grise** : deux couleurs, une seule espèce, la pyrale des fruits secs. Elle se tient près des denrées sèches, au mur ou sous une étagère. Une femelle laisse derrière elle **100 à 300 œufs**, ce qui explique qu’un incident du vendredi devienne un sujet de réunion un mois plus tard.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : dans un économat ou une kitchenette, c’est elle qu’il faut chercher près des denrées sèches.' },
      },
      {
        nom: 'Sur un piège ou un rebord : l’exemplaire à conserver',
        texte: 'Un papillon mort n’est pas un déchet, c’est une **pièce à montrer**. Glissez-le dans une boîte avec la date et le nom du local. Ses deux teintes restent lisibles une fois sec. Pour un établissement, cette petite collection aide à situer le départ : le local qui en livre le plus est rarement là par hasard.',
        photo: { ...PH_PLODIA, legende: 'Un **papillon de mite alimentaire mort** : daté et rangé dans une boîte, il aide à remonter au local d’origine.' },
      },
      {
        nom: 'Mite des vêtements : l’habituée des vestiaires',
        texte: 'Petite, **couleur paille dorée**, elle reste à l’abri de la lumière : vous la verrez au bas d’une tenture ou derrière un portant, pas sous un spot. Elle ne mange rien elle-même. Une réserve sans fenêtre, un vestiaire à moquette, un placard de service peu ouvert répondent à toutes ses exigences.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle évite les spots de la boutique et se tient dans l’ombre de la réserve.' },
      },
      {
        nom: 'L’étoffe atteinte : la retirer, puis l’examiner',
        texte: 'Tubes soyeux, petits grains colorés, usure en creux le long d’une **couture** ou d’un **revers** : ces indices désignent des larves de mite. Une pièce qui les présente quitte le portant immédiatement, dans un sac fermé. Les articles pendus à côté sont vérifiés dans la foulée. Des larves hérissées de poils indiqueraient plutôt l’anthrène, dont le traitement diffère sur plusieurs points.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves** sur une laine claire : la pièce s’isole, puis on inspecte ses voisines de portant.' },
      },
    ],
  },
  local: {
    titre: 'Bureaux, palaces, dressings : pourquoi les mites passent inaperçues dans le 8e',
    paras: [
      'Parce que **personne n’est tout à fait responsable du placard commun**. Dans une salle de pause, chacun apporte son thé, ses barres de céréales, son mélange de graines, et repart sans vérifier. Le paquet abandonné appartient à tout le monde, donc à personne. La mite alimentaire s’en accommode très bien : son développement peut ne prendre que **25 jours** quand les conditions lui sont favorables. Un responsable désigné et une date sur chaque boîte changent déjà la situation.',
      'Parce que **la nuit efface les témoins**. Un local allumé de neuf à dix-neuf heures ne montre rien d’une mite des vêtements, qui évite la lumière. L’équipe de nettoyage, elle, peut croiser un papillon doré au bas d’un rideau. Demandez-lui de le signaler, et de passer l’aspirateur sous les meubles fixes et au bord des moquettes : ce sont les endroits où l’on marche le moins que les larves préfèrent.',
      'Parce que **les marchandises circulent**. Un lot de tricots, une livraison de farine, un tapis loué pour une réception : chacun peut arriver déjà habité. L’arrondissement compte des hôtels de luxe, des tables renommées, des théâtres et des salles de concert, tous des lieux où des étoffes et des denrées entrent et sortent. La parade tient en un geste : ouvrir et regarder à la **réception**, avant que l’article ne rejoigne les autres.',
      'Chez les **particuliers**, l’explication est plus classique. De belles pièces de laine portées deux fois l’an, un appartement parfois vide, une cuisine où l’on garde des douceurs pour recevoir. La différence tient à la taille : un foyer situé dans une dépendance peut échapper longtemps au regard. Quand un trou apparaît, notez les pièces textiles entrées chez vous dans les douze derniers mois. La liste est courte, et la réponse s’y trouve parfois.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 8e (75008) : quatre temps calés sur vos horaires',
    etapes: [
      { t: 'Le cadrage', x: 'Un interlocuteur, des photos, un plan du local ou de l’appartement. Nous fixons l’horaire, les accès, les produits à déplacer. Une pièce se traite **dès 120 € TTC** ; hôtel, boutique, plateau de bureaux ou logement entier reçoivent un devis gratuit ([voir les tarifs](/tarifs/mites)).' },
      { t: 'La reconnaissance des lieux', x: 'Portes closes, le technicien suit le trajet des denrées ou du linge : quai, réserve, office, chambre, vestiaire. Il marque les points actifs et sépare ce qui doit être détruit, nettoyé ou simplement surveillé. Rien n’est évacué sans l’accord de votre responsable.' },
      { t: 'Le traitement, portes closes', x: 'Aspiration, **vapeur sèche**, puis insecticide professionnel dans les seules fentes où il se justifie. Denrées, linge et vêtements ont été écartés au préalable. Les textiles précieux relèvent du froid. Après le traitement, la remise en service se fait selon le délai annoncé dès le cadrage.' },
      { t: 'La vérification', x: 'Des **pièges à phéromones** numérotés restent en place et sont lus à dates convenues. Une attestation accompagne le passage, utile pour un contrôle d’hygiène, un syndic ou une direction. La garantie court pendant **un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 8e (75008) : cinq scénarios, du bureau à la suite',
    cas: [
      { t: 'La kitchenette du quatrième bureau à gauche', x: 'Scénario type : des papillons en salle de réunion, une moquette neuve, aucune cuisine. On ouvre les caissons un à un, avec l’accord de leurs occupants, et l’on finit par trouver un sachet de graines entamé. Traitement de la fente derrière le meuble, tri général, boîte commune à couvercle.' },
      { t: 'Le retour de prêt d’une robe', x: 'Imaginons une robe en soie revenue d’une séance photo et raccrochée sans contrôle. Deux semaines plus tard, un papillon sort du portant. La pièce est isolée, ses voisines sont vérifiées, le local est vidé puis traité avant l’ouverture. Le passage au froid s’organise à part, sans produit.' },
      { t: 'Le plaid d’une chambre d’hôtel', x: 'Un client montre un trou. Le bon réflexe : retirer le plaid sous sac et bloquer la chambre, pas l’étage. Nous contrôlons le lit, les rideaux, la moquette, puis l’armoire à linge d’où venait le plaid. Si celle-ci est touchée, c’est elle qui reçoit le traitement principal.' },
      { t: 'Le dressing d’un appartement près du parc', x: 'Des chandails percés, tous sur la même étagère. Dans cette situation, le reste du dressing est probablement plus sain qu’on ne le craint. Tri des piles, lavage à chaud ou pressing, vapeur sur les rayonnages, et un examen des tapis de la chambre avant de conclure.' },
      { t: 'La réserve sèche d’un restaurant', x: 'Riz, farine, chocolat de couverture : un sac présente des fils. L’équipe isole la palette, nous inspectons les autres lots un par un, puis les angles du plafond. Le traitement se déroule après le dernier service. Le chef retrouve au matin une réserve classée, avec les sacs douteux à part.' },
    ],
  },
  quiPaie: {
    titre: 'Employeur, exploitant, bailleur : qui prend en charge les mites dans le 8e ?',
    paras: [
      'Dans un **local professionnel**, la question se pose rarement longtemps : celui qui exploite entretient ses réserves, ses vestiaires et ses moquettes. Pour une activité alimentaire, c’est même une obligation d’hygiène posée par le règlement (CE) n° 852/2004. Le bail peut répartir certains travaux, relisez-le avant de commander.',
      'Dans un **logement loué**, tout dépend du moment. À l’entrée, le bailleur doit remettre des lieux sans espèces nuisibles ni parasites (loi du 6 juillet 1989, article 6), condition reprise dans la notion de logement décent sur service-public.fr. En cours de bail, un stock de farine oublié ou un lainage non lavé engage plutôt l’habitant.',
      'Dans un **immeuble mixte**, bureaux en bas et appartements au-dessus, l’affaire se règle à plusieurs. Le syndic s’occupe des caves et des locaux communs, et cette désinsectisation peut entrer dans les charges récupérables ; chaque occupant traite chez lui. Une date commune évite de courir après les papillons d’un étage à l’autre. Les principes sont expliqués dans [notre point sur le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Pouvez-vous traiter des bureaux du 8e un soir ou un week-end ?', a: 'Oui, et au même tarif qu’en semaine. Il nous faut une personne pour l’accès, la liste des pièces et la consigne d’alarme. Les postes sont libérés de toute denrée avant notre arrivée, et vous savez à quelle heure l’équipe peut revenir.' },
    { q: 'Il n’y a pas de cuisine dans nos locaux : d’où viennent ces papillons ?', a: 'D’un tiroir, d’un distributeur, d’une corbeille de fruits secs ou d’un bouquet séché à l’accueil. La mite alimentaire se contente de quantités modestes. Demandez à chacun de vider son caisson, puis envoyez-nous une photo de ce qui paraît suspect.' },
    { q: 'Comment protéger une réserve de vêtements avenue Montaigne ou rue du Faubourg-Saint-Honoré ?', a: 'Contrôlez les articles à leur retour, espacez les portants des murs, gardez le sol visible pour pouvoir aspirer. Un piège à phéromones par réserve donne l’alerte. Au premier signe, on isole le lot, et nous traitons le local vidé.' },
    { q: 'Un client de notre hôtel a trouvé un papillon doré : faut-il fermer l’étage ?', a: 'Non. Bloquez la chambre, mettez les textiles de laine sous sac et prévenez-nous. L’examen des chambres voisines et de la lingerie dira s’il y a lieu d’aller plus loin. En général, l’information la plus utile est l’origine du linge.' },
    { q: 'À quel prix commence le traitement d’un logement du 8e ?', a: 'Une cuisine ou une penderie se traite à partir de **120 € TTC**. Un grand appartement ou un hôtel particulier se chiffre sur devis, gratuitement, d’après vos photos et la liste des pièces ([grille des prix](/tarifs/mites)).' },
    { q: 'Remettez-vous un justificatif pour un contrôle d’hygiène ?', a: 'Oui, une attestation qui mentionne l’espèce recherchée, les locaux visités et les méthodes employées. Elle rejoint vos documents d’hygiène. Les autres prestations destinées aux entreprises sont présentées sur la page [professionnels](/professionnels).' },
    { q: 'Je vis près du parc Monceau et mes tapis sont anciens : quelle méthode choisir ?', a: 'Celle que la fibre tolère. L’aspiration de l’envers convient à presque tous les tapis, la vapeur sèche à une partie d’entre eux, après essai. Pour les petites pièces fragiles, le froid prolongé offre une solution sans chaleur ni produit.' },
    { q: 'Le marché aux fleurs peut-il amener des mites chez moi ?', a: 'Une fleur coupée, non. Une composition **séchée** ou des épis décoratifs, oui, c’est envisageable : ils figurent parmi les refuges possibles de la mite alimentaire. Secouez-les au-dessus d’une feuille blanche et regardez ce qui tombe.' },
    { q: 'Un tapis loué pour une réception peut-il contaminer nos salons ?', a: 'S’il contient de la laine et des larves, oui. Déroulez-le à l’écart, examinez ses bords et son envers avant de l’installer. En cas de doute, refusez-le ou envoyez-nous une image : la réponse est plus simple avant qu’après.' },
    { q: 'Quelle différence entre un trou de mite et un accroc sur un costume ?', a: 'L’accroc est net, isolé, sans rien autour. La larve laisse des **fils de soie**, des grains et une zone amincie, à l’endroit où le tissu garde des traces de sueur. Regardez la couture intérieure du col et le revers du pantalon.' },
    { q: 'Les larves peuvent-elles manger une moquette de bureau ?', a: 'Si elle contient de la laine, oui, surtout sous les meubles et le long des murs. Leur menu, ce sont la laine, le feutre, les plumes. Une fiche technique du revêtement, si vous l’avez, évite un traitement pour rien.' },
    { q: 'Faut-il jeter le contenu entier d’une réserve alimentaire ?', a: 'Non, la décision se prend sac par sac. Fils, grumeaux, larves ou papillons condamnent le produit. Un emballage intact et propre peut rester, après contrôle des plis. Le tri se fait avec vous, car c’est votre maison qui engage sa responsabilité sur les denrées.' },
    { q: 'Quelle est la durée de vie d’une infestation si l’on ne fait rien ?', a: 'Elle n’a pas de fin prévue tant qu’il reste à manger. Le cycle de la mite alimentaire va de **30 à 300 jours** selon les conditions, celui de la mite des vêtements d’un mois à deux ans. Les générations se chevauchent, et l’on finit par voir des papillons en toute saison.' },
    { q: 'Les pièges du commerce peuvent-ils remplacer un exterminateur ?', a: 'Non. Leur appât n’attire que des **mâles**, d’une seule espèce. Une boutique peut en remplir trois par semaine sans avoir touché une larve. Ils ont leur place après le traitement, pour prouver que l’activité cesse.' },
    { q: 'Peut-on pulvériser un insecticide sur des vêtements en stock ?', a: 'Nous ne le faisons pas, et l’université du Kentucky le déconseille. Les étoffes se nettoient ou se refroidissent, selon leur étiquette. Le produit professionnel, lui, est réservé aux interstices du local une fois les portants sortis.' },
    { q: 'Les boules antimites dans un vestiaire, bonne ou mauvaise idée ?', a: 'Mauvaise. Elles laissent une odeur à tout l’étage et n’atteignent pas les larves dans l’épaisseur des tissus. Certaines, très anciennes, contiennent du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Un salarié dit avoir été piqué par des mites : est-ce possible ?', a: 'Non, ni la mite alimentaire ni la mite des vêtements ne piquent. La seconde peut déclencher des **allergies** chez certaines personnes. Une piqûre a une autre cause, qu’il faut chercher, et le salarié peut consulter un médecin.' },
    { q: 'Combien de temps gardez-vous un lainage au froid ?', a: 'Deux semaines au moins, entre −18 et −20 °C, dans un emballage étanche. Ce délai vaut pour les textiles. Les denrées sèches en petit sachet demandent quatre jours à −18 °C. Ne raccourcissez pas ces durées, même si le lainage paraît sain.' },
    { q: 'Couvrez-vous les quartiers qui touchent le 8e ?', a: 'Oui. Nos pages voisines : [mites à Paris 17e](/mites/paris-17), [mites à Paris 9e](/mites/paris-9), [mites à Paris 16e](/mites/paris-16), [mites à Paris 1er](/mites/paris-1) et [mites à Paris 7e](/mites/paris-7), de l’autre côté de la Seine. L’ensemble de l’offre est décrit sur [traitement contre les mites](/services/mites).' },
    { q: 'Que se passe-t-il si des papillons reviennent après la réouverture ?', a: 'Relevez d’abord les pièges : un ou deux retardataires peuvent sortir de cocons anciens. Si les captures augmentent ou si une larve est vue, appelez le **07 68 07 72 19**. Nous revenons si besoin, dans le cadre de la garantie d’un an.' },
  ],
  faqComplete: true,
  sources: [
    WIKI_8,
    GEO,
    WIKI_EN_PLODIA,
    UKY_612,
    REG_852,
    WIKI_PLODIA,
    UKY_609,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites dans le 8e (75008) : la note de synthèse en sept lignes',
      points: [
        '**Horaires** : nuit, matin ou week-end, sans supplément.',
        '**Circuit** : suivre le linge ou les denrées mène au foyer.',
        '**Isoler** : une pièce atteinte sort du portant ou du rayon, sous sac fermé.',
        '**Tarif** : 120 € TTC au départ pour une pièce, devis gratuit pour un établissement ([détails](/tarifs/mites)).',
        '**Interdit chez nous** : tout produit sur des étoffes, un lit ou des aliments.',
        '**Preuve** : attestation après le passage, pièges numérotés, un an de garantie.',
        '**Urgence** : un appel, une photo, et le tri commence avant notre arrivée.',
      ],
    },
    barometre: 'Chaque durée et chaque température renvoie à une référence consultable en bas de page. Pour former une équipe, deux articles se lisent vite : [reconnaître les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [comprendre la mite alimentaire](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Un insecte non identifié circule dans vos locaux ? Notre page [identifier un nuisible](/identifier-nuisible) propose une comparaison en images, à partager avec vos collègues.',
    methodes: {
      titre: 'Quel traitement anti-mites pour un local qui doit rouvrir à l’heure ?',
      intro: 'La contrainte, dans le 8e, est de rendre les lieux au bon moment. Nous choisissons donc la technique selon la matière, mais aussi selon le temps disponible.',
      items: [
        { t: 'Immédiat : aspirer et évacuer', x: 'Rayonnages, moquettes, bas de tentures : l’aspiration retire larves et cocons sans immobiliser le local. Le sac sort avec nous ou part aux déchets fermés.' },
        { t: 'En une soirée : la vapeur sèche', x: 'Elle traite surfaces, joints et sièges compatibles, puis laisse un support sec en peu de temps. Pratique pour une chambre ou un vestiaire à rouvrir le lendemain.' },
        { t: 'Avec un délai de retour : le produit ciblé', x: 'Appliqué dans les fentes d’un local vidé, il impose un temps d’attente. Nous le programmons donc un soir de fermeture, jamais entre deux services.' },
        { t: 'Hors du local : le froid', x: 'Les tricots, soieries et fourrures partent deux semaines sous emballage étanche. L’activité continue sans eux, et ils reviennent sans avoir reçu de chimie.' },
        { t: 'En continu : la surveillance', x: 'Un plan des pièges et une lecture régulière. Le chiffre relevé vaut mieux qu’une impression quand il faut rendre compte à une direction.' },
      ],
    },
    pourquoi: {
      titre: 'Exploitants et particuliers du 8e : ce que nous changeons face aux mites',
      items: [
        { t: 'Vos portes restent ouvertes', x: 'Le traitement se découpe par zones et par créneaux : on ferme une réserve, pas une adresse.' },
        { t: 'Un seul interlocuteur', x: 'La personne qui cadre la visite reste votre contact pour le suivi des pièges et la garantie.' },
        { t: 'Des mots mesurés devant la clientèle', x: 'Véhicule neutre sur demande, arrivée par l’entrée de service, aucun affichage.' },
        { t: 'Un devis lisible', x: 'Les pièces comptées, la méthode envisagée, le montant : tout est posé avant la première minute de travail.' },
        { t: 'Une équipe certifiée', x: 'Le **Certibiocide** est la condition d’emploi des biocides professionnels. Nos techniciens en sont titulaires.' },
        { t: 'Le même soin chez vous', x: 'Un studio de l’Europe et un hôtel des Champs-Élysées reçoivent la même recherche, à leur échelle.' },
      ],
    },
    attente: {
      titre: 'Consignes à transmettre à vos équipes ou à votre famille avant notre visite dans le 8e',
      faire: [
        'Nommer **une personne** qui centralise les observations.',
        'Placer l’article ou le sac touché **sous plastique fermé**, étiqueté.',
        'Relever le **numéro de lot** d’une denrée infestée.',
        'Suspendre les **transferts de linge** entre étages ou réserves.',
        'Libérer l’accès aux **plinthes** et au dos des rayonnages.',
      ],
      eviter: [
        'Déplacer un portant suspect vers la **surface de vente**.',
        'Diffuser un **aérosol** près des denrées ou des étoffes.',
        'Jeter le **papillon** sans l’avoir montré.',
        'Remettre un vêtement **porté** parmi les pièces propres.',
        'Vider un sac infesté dans une **corbeille de bureau**.',
      ],
      note: 'Si les larves observées sont velues, l’auteur des trous n’est peut-être pas une mite : [voir notre dossier sur les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Une penderie du quartier de l’Europe et la lingerie d’un hôtel n’appellent pas la même durée de travail. Nous chiffrons selon le nombre de pièces, l’espèce, l’horaire d’accès, étant entendu que la nuit et le dimanche ne coûtent pas davantage.',
    garantie: {
      titre: 'Après l’élimination des mites : la garantie d’un an, pour un commerce comme pour un logement',
      paras: [
        'Elle s’appuie sur des observations, pas sur une promesse. Les relevés de pièges et vos signalements servent de base : si une **nouvelle activité** est constatée dans les locaux traités au cours de l’année, nous reprenons l’inspection, avec un passage supplémentaire si besoin.',
        'Pour qu’elle garde son sens, la réception des marchandises doit être contrôlée et les textiles usagés tenus à l’écart des propres. Un nouveau lot infesté est une nouvelle entrée, et non un échec du traitement. Nous vous aidons à faire la différence, photos à l’appui.',
      ],
    },
    pros: {
      titre: 'Quatre métiers du 8e et leurs points sensibles face aux mites',
      intro: 'Le nombre de salariés dépasse ici largement celui des habitants. Ce chapitre s’adresse donc aux gérants, aux responsables techniques et aux gouvernantes.',
      items: [
        { t: 'Hôtellerie', x: 'Lingerie, réserve de plaids, moquettes de couloir, coussins de plume. Le circuit du linge est examiné de bout en bout, chambres comprises.' },
        { t: 'Mode et accessoires', x: 'Réserves sans fenêtre, retours de prêt, pièces en cuir ou en feutre. Contrôle à la réception, zone d’isolement, traitement du local vide.' },
        { t: 'Restauration et épicerie fine', x: 'Denrées sèches, chocolat, café, épices, décor végétal. Nous inspectons les stocks avec votre équipe et traitons les fentes après la fermeture.' },
        { t: 'Bureaux et salles de spectacle', x: 'Kitchenettes et caissons d’un côté, rideaux et fauteuils garnis de l’autre. L’un comme l’autre se visitent hors présence du public.' },
      ],
    },
    prevention: {
      titre: 'Cinq règles internes contre le retour des mites à Paris 8e',
      items: [
        { t: 'Contrôler à l’arrivée', x: 'Un tapis, un tricot, un sac de riz : on ouvre, on regarde, puis on range. Une minute à la réception épargne une fermeture.' },
        { t: 'Dater et couvrir', x: 'Toute denrée entamée rejoint une boîte étanche avec sa date. Sans propriétaire connu, elle est jetée en fin de semaine.' },
        { t: 'Séparer le porté du propre', x: 'Deux zones, deux portants. Un vêtement essayé, prêté ou porté passe par le nettoyage avant de rejoindre le stock.' },
        { t: 'Dégager les bords', x: 'Quelques centimètres entre un meuble et le mur, et l’aspirateur peut passer là où les larves aiment se tenir.' },
        { t: 'Lire les pièges', x: 'Un relevé noté, toujours par la même personne. Une hausse, même légère, se signale sans attendre l’inventaire.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 8e (75008) : quand l’ouverture approche',
      paras: [
        'Une chambre réservée pour demain, un défilé à préparer, un contrôle annoncé : l’**urgence** se mesure ici en heures d’ouverture. Appelez le **07 68 07 72 19** et décrivez le local. Pendant l’appel, vous saurez déjà quoi isoler et qui prévenir.',
        'Notre **exterminateur** se cale ensuite sur le premier créneau compatible avec votre activité, nuit et dimanche compris, sans surcoût. Particulier ou entreprise, le devis vous parvient avant le départ de l’équipe, sur simple photo.',
      ],
    },
    mairieNote: 'La **mairie du 8e** n’organise pas de désinsectisation dans les locaux privés. Un exploitant agit pour son établissement, un **syndic** pour les parties communes, un **bailleur** pour un logement remis infesté. Les services d’hygiène interviennent dans leur rôle de contrôle, notamment auprès des métiers de bouche.',
  },
}

export default fiche
