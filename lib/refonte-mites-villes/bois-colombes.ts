// Mites à Bois-Colombes (25/12/2026). Angle : la maisonnée. Enfant, bébé, aîné, personne allergique, animal : quelles précautions, quelle méthode, pièce par pièce.
// Pas de dossier dératisation : faits repris des pages déjà en ligne (lib/refonte-punaises.ts, lib/refonte-frelons.ts, lib/refonte-guepes.ts ; Insee et Wikipédia) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92009', 'Bois-Colombes')
const VILLE = wiki('Bois-Colombes', 'morphologie urbaine, logement, transports, enseignement, histoire')
const INSEE = { label: 'Insee, comparateur de territoires, Bois-Colombes (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-92009' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le lait en poudre du petit dernier, le châle de la grand-mère, le panier du chat : dans une maison habitée, les mites touchent aux affaires de tout le monde. À Bois-Colombes, nous traitons la cuisine ou la chambre en tenant compte de ceux qui y vivent, des plus jeunes aux plus âgés.',
  societe: {
    titre: 'Société de désinsectisation à Bois-Colombes (92270) : traiter les mites sans bousculer la famille',
    paras: [
      'Avec des mites dans la maison, la première inquiétude peut porter sur la chambre du bébé, sur l’asthme d’un enfant, sur le chien qui dort dans la cuisine, bien avant l’insecte lui-même. C’est une bonne façon de prendre le problème. Le choix d’un traitement dépend des **occupants** aussi bien que des larves, et notre **société de désinsectisation** commence par vous demander qui vit là.',
      'Vient ensuite l’identification. La **mite alimentaire** se développe dans les denrées sèches et ne sort de la cuisine que pour se cacher. La **mite des vêtements** se développe dans la laine, la soie, la fourrure, le feutre, le cuir et les plumes ; on la trouve donc plutôt dans les chambres. L’une oblige à trier ce que l’on mange, l’autre ce que l’on porte. Une photo envoyée sur WhatsApp lève le doute, et cette réponse est gratuite.',
      'Bois-Colombes compte **28 909 habitants** sur **1,93 km²** (Insee), dans une ville que Wikipédia décrit comme principalement pavillonnaire, avec un centre plus dense près de la gare. Nos techniciens **Certibiocide** y viennent de Saint-Maurice, 7 jours sur 7. Si un occupant se plaint de piqûres, les mites n’y sont pour rien : regardez plutôt du côté des [punaises de lit à Bois-Colombes](/punaises-de-lit/bois-colombes).',
    ],
  },
  chiffres: [
    { valeur: '14,1 %', texte: 'des Bois-Colombiens avaient plus de 64 ans en 2023 (Wikipédia) : des armoires bien remplies, qu’un proche peut aider à vérifier.', source: VILLE },
    { valeur: '15 017', texte: 'habitants au kilomètre carré : pavillons et immeubles se touchent, et les fenêtres de cuisine aussi.', source: GEO },
    { valeur: '0', texte: 'piqûre à attendre des mites : ni celle de la cuisine ni celle de la penderie ne s’en prend aux personnes. Des réactions allergiques restent possibles avec la mite des vêtements.', source: WIKI_TINEOLA },
    { valeur: '2 à 14 jours', texte: 'pour que les œufs de la mite alimentaire éclosent : une boîte de céréales oubliée pendant de courtes vacances peut changer d’occupants.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Maisons bourgeoises, villas, résidences neuves : la famille et ses mites selon l’adresse',
    intro: 'La ville distingue Mermoz au nord, le centre et les Bruyères au sud, auxquels s’ajoute le secteur des Vallées. La surface change, le nombre de chambres aussi, et avec eux la manière de protéger chacun pendant le traitement.',
    zones: [
      {
        nom: 'Le centre, entre hôtel de ville et marché',
        texte: 'Autour de l’**hôtel de ville** et de son beffroi, l’habitat est plus dense qu’ailleurs, car la ville a commencé à se bâtir près de la gare. En appartement, on ne peut pas toujours isoler une pièce entière. Nous procédons par zones de traitement : le garde-manger d’abord, la penderie ensuite, avec un coin de vie laissé disponible. Le **marché du centre** est à deux pas, et les denrées neuves attendront le feu vert du technicien pour entrer dans le placard.',
        photo: photoVille('bois-colombes', 'hotel-de-ville.jpg', 'La façade de brique rouge et le beffroi vert de l’hôtel de ville de Bois-Colombes', 'Le beffroi de l’**hôtel de ville** : dans les appartements du centre, on traite les mites par zones pour garder une pièce de vie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Bois-Colombes_(FR92)_-_2022-10-22_-_7.jpg'),
      },
      {
        nom: 'Notre-Dame-de-Bon-Secours et ses maisons bourgeoises',
        texte: 'Les **maisons bourgeoises** et les immeubles de type haussmannien peuvent compter plusieurs chambres, dont une que l’on n’ouvre plus depuis le départ d’un enfant. C’est là que la mite des vêtements a tout son temps : sa larve peut mettre d’**un mois à deux ans** à se développer. Demandez-vous quelle chambre est restée fermée le plus longtemps, et commençons par celle-là.',
        photo: photoVille('bois-colombes', 'notre-dame.jpg', 'La façade claire et le clocher d’ardoise de l’église Notre-Dame-de-Bon-Secours à Bois-Colombes', 'L’église **Notre-Dame-de-Bon-Secours** : alentour, une chambre d’enfant devenue chambre d’amis peut garder des lainages que les mites apprécient.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Bon_Secours_-_Bois-Colombes_(FR92)_-_2022-10-22_-_1.jpg'),
      },
      {
        nom: 'Les villas, ces allées privées bordées de pavillons',
        texte: 'Villa des Peupliers, villa Mimosa, villa des Ifs : ces **voies étroites** desservent des maisons avec jardin. Avec un garage, un abri ou un grenier, les réserves peuvent se répartir un peu partout : jouets en peluche, couvertures, graines pour les oiseaux. Nous vérifions d’abord ce qui est comestible pour une larve : les graines d’un côté, la laine, le feutre et les plumes de l’autre.',
        photo: photoVille('bois-colombes', 'villa-peupliers.jpg', 'Une allée étroite entre des clôtures et des arbres en fleurs, villa des Peupliers à Bois-Colombes', 'La **villa des Peupliers** : dans un pavillon familial, un sac de graines au garage peut entretenir les mites de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Peupliers_-_Bois-Colombes_(FR92)_-_2024-04-01_-_1.jpg'),
      },
      {
        nom: 'Les Bruyères et le parc',
        texte: 'Ancien quartier industriel, les **Bruyères** réunissent aujourd’hui des bureaux et des logements neufs autour d’un parc. Une soufflerie de 1937 y est devenue une école. Dans un appartement récent, la cuisine donne en général sur le séjour : la gamelle, le goûter et les biscottes de l’apéritif partagent le même volume. Le tri doit donc dépasser le meuble à provisions et inclure la caisse à pique-nique ou le tiroir à friandises.',
        photo: photoVille('bois-colombes', 'ecole-cigogne.jpg', 'La façade blanche arrondie et la baie circulaire de l’ancienne soufflerie de Bois-Colombes', 'L’ancienne **soufflerie devenue école** aux Bruyères : après le goûter, un sachet entamé au fond d’un cartable peut aussi héberger des larves de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_Cigogne_-_Bois-Colombes_(FR92)_-_2024-04-01_-_1.jpg'),
      },
      {
        nom: 'Mermoz et Les Vallées',
        texte: 'Au nord, **Mermoz** mêle petits pavillons et immeubles, dans un secteur transformé autour d’un parc agrandi. Aux **Vallées**, des pavillons voisinent avec de petits immeubles d’angle. Deux ambiances, une même vérification : l’endroit où l’on garde les couvertures d’appoint. Pliées pour les visites, elles passent l’année dans l’ombre, tout ce que recherche une mite des vêtements.',
        photo: photoVille('bois-colombes', 'villa-mimosa.jpg', 'Passage entre une grille verte sur muret de brique et un mur couvert de lierre, maison blanche à volets persiennés, villa Mimosa à Bois-Colombes', 'La **villa Mimosa**, ailleurs dans la commune : derrière les volets d’une maison de famille, les couvertures d’appoint en laine se contrôlent en priorité.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Mimosa_-_Bois-Colombes_(FR92)_-_2024-04-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite chez vous à Bois-Colombes ? Quatre portraits à montrer en famille',
    intro: 'Un enfant repère parfois un petit papillon avant tout le monde. Profitez-en : montrez-lui ces quatre images, demandez-lui dans quelle pièce il l’a vu, et envoyez-nous la photo pour confirmation.',
    items: [
      {
        nom: 'Le papillon du petit-déjeuner',
        texte: 'On le remarque en sortant les bols. C’est la **mite alimentaire**, ou pyrale des fruits secs, à l’aile **claire devant, cuivrée derrière**. Ses larves vivent dans les céréales, la farine, le chocolat, les fruits secs et même le **lait en poudre**. Elle n’a aucun intérêt pour les personnes : seulement pour ce que contient le placard.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : c’est elle qui tourne au-dessus de la table du petit-déjeuner.' },
      },
      {
        nom: 'Le papillon immobile sur l’étagère du goûter',
        texte: 'Il ne bouge plus, et c’est l’occasion de bien l’observer. On distingue encore ses **deux zones de couleur**. Avant de passer l’éponge, ouvrez les boîtes voisines : un biscuit relié à un autre par des **fils**, un ver **blanc sale ou rosé** entre deux couches de papier. Mettez la boîte dans un sac noué, hors de portée des petites mains.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : le contenu des boîtes d’à côté mérite d’être vérifié.' },
      },
      {
        nom: 'Le papillon qui se sauve de l’armoire',
        texte: 'Vous dépliez un plaid et un point **doré** court se cacher. La **mite des vêtements** craint la lumière et vole peu à découvert. L’adulte ne mange rien, mais une femelle dépose de **40 à 50 œufs** sur des fibres animales. Couverture, gilet tricoté, chapeau de feutre : tout ce que l’on garde par affection l’intéresse.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : quelques millimètres d’or pâle, vite disparus dans un pli de laine.' },
      },
      {
        nom: 'Le lainage que l’on retrouve abîmé',
        texte: 'Le trou n’a pas de forme régulière, et la surface paraît **rasée** par endroits. Cherchez de petits **étuis de soie** le long d’une couture et des **grains** assortis au tissu. Les larves commencent par les zones marquées par la **transpiration**, col et poignets. Pas de fil, mais des peaux velues ? Montrez-les-nous, ce peut être l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine mangée par des larves** : avant de la jeter, examinez tout ce qui était rangé avec elle.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites profitent d’une maison pleine de monde',
    paras: [
      'Dans une famille, **personne n’a la vue d’ensemble**. L’un achète les céréales, l’autre range, un troisième entame un second paquet. Le premier reste derrière, ouvert. La mite alimentaire n’a besoin que de ce paquet-là. Son cycle complet dure en général une cinquantaine de jours, parfois **vingt-cinq seulement** quand il fait chaud : entre deux grands rangements, elle a le temps de recommencer plusieurs fois.',
      'Les **âges** laissent aussi leurs traces. Une layette en laine conservée pour le prochain, une peluche garnie, un manteau devenu trop petit : ces affaires ne resservent qu’au bout de quelques années. Chez un parent âgé, un tailleur ou une couverture peuvent rester pliés plus longtemps encore. Or un textile que l’on porte régulièrement est rarement attaqué, et un textile oublié l’est sans que personne s’en aperçoive.',
      'Les **animaux** ajoutent leur part. Croquettes, graines pour la perruche ou pour les oiseaux du jardin comptent parmi les denrées que la mite alimentaire apprécie, et elles se rangent parfois à l’écart de la cuisine. Si des papillons reviennent après un tri complet, posez la question autour de vous : qui nourrit quoi, et où est rangé le sac ?',
      'Enfin, la ville est **reliée** : lignes J et L, trois gares, des enfants qui dorment chez l’un puis chez l’autre. Une valise de week-end peut transporter un gilet atteint, un cabas peut contenir un paquet déjà contaminé. Quand un enfant partage sa semaine entre deux foyers et que des trous apparaissent des deux côtés, les deux armoires se contrôlent à la même période.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Bois-Colombes (92270) : comment se passe la visite dans une maison occupée',
    etapes: [
      { t: 'Avant : qui vit ici ?', x: 'Au téléphone ou sur WhatsApp, vous nous montrez l’insecte et vous nous parlez des occupants : nourrisson, femme enceinte, personne allergique, chat, aquarium. Nous proposons un traitement en conséquence. Le prix suit : **dès 120 € TTC** pour une cuisine ou une penderie, devis gratuit pour toute la maison ([nos tarifs contre les mites](/tarifs/mites)).' },
      { t: 'En arrivant : le tour des pièces', x: 'Le technicien ouvre avec vous les placards à provisions, puis les armoires de chacun. Il cherche l’endroit où les larves mangent, pas seulement celui où l’on voit des papillons. Pendant ce temps, enfants et animaux restent dans une pièce que l’on ne traite pas.' },
      { t: 'Pendant : la méthode la plus sobre d’abord', x: '**Aspiration** et **vapeur sèche** passent en premier, car elles ne laissent pas de produit. Le **froid** prend en charge les textiles fragiles. Un **insecticide** ne vient qu’en complément, dans les fentes, si l’infestation s’est étendue ; ni les jouets, ni les lits, ni les vêtements, ni les aliments n’en reçoivent.' },
      { t: 'Après : les consignes pour chacun', x: 'Vous recevez les délais et les gestes à respecter avant de regarnir les placards. Des **pièges à phéromones** sont placés hors d’atteinte des petits pour suivre les mâles restants. La **garantie 1 an** court dès ce jour, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bois-Colombes (92270) : cinq foyers types, cinq précautions',
    cas: [
      { t: 'Une chambre de bébé et un placard à lait en poudre', x: 'Situation type : des larves dans une boîte de céréales infantiles, une autre de lait entamée à côté. Les deux sont écartées, le reste est vérifié. Le meuble est aspiré puis passé à la vapeur sèche. La chambre, elle, n’est traitée que si l’on y trouve des mites des vêtements ; il serait absurde d’y employer un produit par précaution.' },
      { t: 'Une grand-mère et son armoire de famille', x: 'Imaginons une dame qui ne voit plus bien les trous de ses gilets. Un proche nous envoie les photos et reste joignable pendant la visite. Nous sortons les piles une à une, sans rien décider à sa place. Ce qui peut être sauvé est lavé, nettoyé ou passé au froid ; ce qui ne le peut pas lui est montré.' },
      { t: 'Un enfant allergique, une penderie infestée', x: 'La mite des vêtements peut provoquer des réactions allergiques. Dans un tel cas, l’aspiration soigneuse des poussières, des mues et des soies prend encore plus d’importance. L’avis médical revient au médecin ; le nôtre porte sur la source, que l’on retire avant de remettre les vêtements propres en place.' },
      { t: 'Un chat, une perruche, un garage', x: 'Supposons des papillons malgré une cuisine rangée au cordeau. Les croquettes sont dans l’entrée, les graines dans le garage. Les deux sacs sont examinés, le plus atteint quitte la maison. Les animaux attendent dans une autre pièce, et leur nourriture change de contenant.' },
      { t: 'Deux parents, deux adresses', x: 'Un manteau d’enfant troué circule d’un foyer à l’autre. Tant qu’une seule armoire est contrôlée, le doute persiste. Nous pouvons organiser deux visites rapprochées, avec un devis pour chaque parent et des consignes identiques pour les affaires qui voyagent.' },
    ],
  },
  quiPaie: {
    titre: 'Parents, bailleur, enfants majeurs : qui règle un traitement anti-mites à Bois-Colombes ?',
    paras: [
      'Un peu plus de la moitié des ménages bois-colombiens, **52,7 %** en 2023 selon l’Insee, possèdent leur résidence principale. Pour eux, la décision et la dépense vont ensemble. Pour les **locataires**, la règle courante est la suivante : des mites apportées par les courses ou par la garde-robe restent à la charge de celui qui occupe.',
      'Il en va autrement si le logement était déjà infesté. La loi du 6 juillet 1989, article 6, impose au bailleur de remettre un logement **décent et sans infestation** d’espèces nuisibles. Un jeune qui prend son premier studio a tout intérêt à photographier les placards vides le jour de l’état des lieux, avant que ses propres paquets ne brouillent la chronologie.',
      'Reste l’immeuble. Une cave commune, un local à poussettes où dort un vieux tapis, une toiture habitée par les oiseaux : c’est le **syndic** qui agit, et la désinsectisation des parties communes entre dans les charges récupérables. Le détail des situations est dans [notre guide sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie). Nous remettons une attestation à celui qui a commandé.',
    ],
  },
  faq: [
    { q: 'Peut-on traiter des mites avec un bébé à la maison à Bois-Colombes ?', a: 'Oui, en choisissant d’abord les méthodes sans produit : tri, aspiration, vapeur sèche. Le bébé reste dans une autre pièce ou sort avec un proche pendant la visite. Si un insecticide se révèle utile, il se limite aux fentes et nous vous donnons un délai de retour.' },
    { q: 'Quel est le tarif pour une famille à Bois-Colombes ?', a: 'Il dépend des pièces, pas du nombre de personnes. Une cuisine ou une penderie se traite **à partir de 120 € TTC**. Si plusieurs chambres sont concernées, un devis gratuit vous est envoyé après examen de vos photos ([détail des prix](/tarifs/mites)).' },
    { q: 'Mon enfant a mangé des céréales infestées, dois-je m’inquiéter ?', a: 'La mite alimentaire n’est pas connue pour transmettre de maladie. Jetez le paquet, contrôlez les autres et surveillez votre enfant comme vous le feriez pour tout aliment douteux. Au moindre symptôme, ou en cas d’allergie connue, appelez votre médecin.' },
    { q: 'Le lait en poudre peut-il attirer les mites ?', a: 'Oui, il figure dans la liste des denrées citées par l’université du Kentucky. Refermez la boîte après chaque usage, gardez-la dans un contenant à joint et ne laissez pas de poudre au fond du tiroir. Une boîte où apparaissent des fils ne se récupère pas.' },
    { q: 'Ma mère vit seule dans une maison des Vallées : puis-je organiser la visite pour elle ?', a: 'Bien sûr. Envoyez-nous les photos, précisez qui ouvrira et laissez-nous un numéro. Le technicien prend le temps d’expliquer chaque étape à la personne qui habite là, et vous adresse les consignes à vous aussi.' },
    { q: 'Que faire des peluches et des doudous ?', a: 'Une peluche entièrement synthétique n’intéresse guère la mite des vêtements. En laine, en feutre ou garnie de plumes, elle se contrôle. Lavage à chaud si l’étiquette l’autorise, sinon séjour au froid en sac étanche. Aucun insecticide sur un jouet, jamais.' },
    { q: 'La layette gardée au grenier est-elle perdue si elle est trouée ?', a: 'Pas forcément tout entière. Séparez les pièces atteintes, lavez le reste et regardez la boîte elle-même. Un nid d’oiseau vide sous le toit peut avoir servi de point de départ : signalez-le, nous monterons voir si l’accès le permet.' },
    { q: 'Les mites peuvent-elles déclencher une allergie ?', a: 'Des réactions allergiques sont possibles avec la **mite des vêtements**. Une toux ou une gêne au moment de sortir les pulls peut avoir bien d’autres causes, et c’est au médecin d’en juger. De notre côté, l’aspiration retire mues, soies et poussières.' },
    { q: 'Mon chien dort dans la cuisine : où doit-il rester pendant le traitement ?', a: 'Dans une pièce que nous ne traitons pas, ou dehors avec vous. Sa gamelle et ses croquettes sortent du périmètre. Pensez à nous montrer son sac de nourriture : c’est l’un des premiers endroits à inspecter.' },
    { q: 'J’élève des poissons, dois-je vous prévenir ?', a: 'Oui, comme pour tout animal que l’on ne peut pas déplacer facilement. Cette information nous oriente vers une méthode mécanique ou thermique dans la pièce concernée. Le technicien vous explique ce qu’il prévoit avant de sortir son matériel.' },
    { q: 'Faut-il quitter la maison pendant l’intervention ?', a: 'Pas nécessairement. Aspiration et vapeur sèche permettent de rester dans une autre pièce. Lorsqu’un produit est appliqué dans des fentes, le technicien fixe un temps d’attente avant de réutiliser la zone, et vous pouvez en profiter pour sortir.' },
    { q: 'Le cartable de mon fils contenait un vieux goûter plein de fils : que faire ?', a: 'Videz-le dehors, retournez les poches, aspirez les coins et lavez-le s’il le supporte. Vérifiez ensuite le tiroir d’où venait le goûter. Le cartable est rarement la source : c’est le paquet d’origine qu’il faut trouver.' },
    { q: 'Dois-je relaver tout le linge de la maison ?', a: 'Non. Seules les matières d’origine animale présentes dans l’armoire touchée réclament un traitement : laine, soie, plumes, fourrure. Les draps de coton propres peuvent rester en place. Un tri par matière évite des dizaines de lessives.' },
    { q: 'Les boules antimites de ma grand-mère sont-elles encore permises ?', a: 'Celles au **paradichlorobenzène** sont interdites comme biocide dans l’Union européenne depuis 2008. Si vous en retrouvez, ne les laissez ni dans une chambre ni à portée d’un enfant. Elles n’ont plus leur place dans une armoire et ne remplacent pas un traitement.' },
    { q: 'Le cèdre ou la lavande protègent-ils les vêtements d’enfant ?', a: 'On ne peut pas s’y fier. Selon l’université du Kentucky, le cèdre est rarement efficace, et un parfum agréable ne débarrasse pas une armoire de ses larves. Un vêtement propre, sec et enfermé dans une housse close est bien mieux protégé.' },
    { q: 'Combien de temps un pull doit-il rester au congélateur familial ?', a: 'Au moins **deux semaines, entre −18 et −20 °C**, dans un sac hermétique, d’après English Heritage. Le pull est alors traité, l’armoire non : si d’autres larves sont restées dans une fente, il sera repris dès son retour sur l’étagère.' },
    { q: 'Des papillons volent encore la semaine suivante : est-ce un échec ?', a: 'Pas à ce stade. Un cocon formé plus tôt dans un angle peut encore s’ouvrir. Ce sont les **larves nouvelles** qui comptent. Prenez l’insecte en photo, notez la date, et prévenez-nous si le nombre ne baisse pas.' },
    { q: 'Traitez-vous une école, une cantine ou un bureau des Bruyères ?', a: 'Oui, sur devis et en l’absence des enfants ou des équipes. La demande vient du gestionnaire de l’établissement. Réserves sèches, vestiaires, tapis de coin lecture : nous adaptons la visite et laissons un compte rendu ([solutions pour les professionnels](/professionnels)).' },
    { q: 'Vous déplacez-vous aussi chez les grands-parents, dans une ville voisine ?', a: 'Oui, le traitement est le même à [Asnières-sur-Seine](/mites/asnieres-sur-seine), [Colombes](/mites/colombes), [Courbevoie](/mites/courbevoie) et [La Garenne-Colombes](/mites/la-garenne-colombes). Pour comprendre la démarche avant d’en parler à vos proches, ouvrez [notre page service](/services/mites).' },
    { q: 'Que faut-il préparer avant d’appeler ?', a: 'Une photo, le nom de la pièce, et trois mots sur la maisonnée : âges, allergies, animaux. Le numéro est le **07 68 07 72 19**. Vous saurez dès l’appel quoi isoler, qui tenir à l’écart et quel budget prévoir.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    VILLE,
    INSEE,
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites en famille à Bois-Colombes (92270) : 7 repères',
      points: [
        '**Pas de piqûre** : les mites s’en prennent aux aliments ou aux lainages, pas aux occupants.',
        '**Deux espèces** : l’une au garde-manger, l’autre dans les armoires.',
        '**D’abord sans produit** : tri, aspiration, vapeur sèche, froid pour les pièces fragiles.',
        '**Traitement par insecticide** : si besoin seulement, dans les fentes, hors lits, jouets, habits et denrées.',
        '**Enfants et animaux** : une pièce non traitée leur est réservée pendant la visite.',
        '**Budget** : 120 € TTC au départ pour une pièce, devis gratuit ensuite ([prix](/tarifs/mites)).',
        '**Tranquillité** : garantie d’un an, réponse 7j/7, urgence comprise.',
      ],
    },
    barometre: 'Œufs, larves, allergies, températures : chaque donnée de cette page provient d’une université, d’English Heritage ou de Wikipédia, et la liste figure plus bas. À lire en famille : [ce que mangent les mites de cuisine](/blog/mites-alimentaires-cuisine) et [comment protéger ses vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un enfant a rapporté l’insecte dans un pot ? Parfait : comparez-le aux photos de [notre outil d’identification des nuisibles](/identifier-nuisible), puis envoyez-nous un gros plan.',
    methodes: {
      titre: 'Quelle élimination des mites quand on vit avec des enfants, un aîné ou un animal ?',
      intro: 'Nous classons ici les méthodes de la plus légère à la plus encadrée. Votre situation décide jusqu’où il faut aller, et la réponse n’est pas la même dans une nurserie et dans un cellier.',
      items: [
        { t: 'Trier et aspirer', x: 'Convient à tous les foyers. C’est aussi la méthode qui retire les poussières de soie et les mues, un point à ne pas négliger si quelqu’un respire mal près de l’armoire.' },
        { t: 'Passer la vapeur sèche', x: 'De la chaleur, un peu d’humidité, pas de produit. On tient les enfants à distance de l’appareil, puis la surface sèche. Les matériaux sensibles sont écartés.' },
        { t: 'Confier au froid', x: 'Pour un gilet tricoté main, une robe de baptême en soie, un col de fourrure. Patience obligatoire : la durée se compte en semaines.' },
        { t: 'Cibler à l’insecticide', x: 'Réservé au professionnel certifié, dans des interstices que ni une main d’enfant ni un museau n’atteignent. Vous êtes informé du délai avant de reprendre possession de la pièce.' },
        { t: 'Surveiller aux phéromones', x: 'De petits pièges placés hors de portée, qui comptent les mâles. Ils ne remplacent pas le traitement : ils disent s’il a tenu.' },
      ],
    },
    pourquoi: {
      titre: 'Nous confier les mites de votre foyer bois-colombien : six raisons',
      items: [
        { t: 'On vous demande qui habite là', x: 'Âges, allergies, animaux : ces réponses pèsent sur la méthode retenue, pas sur le prix.' },
        { t: 'On explique à tout le monde', x: 'À l’aîné comme à l’adolescent : pourquoi fermer ce bocal, pourquoi laver ce pull.' },
        { t: 'On intervient quand la maison respire', x: 'Pendant l’école, en soirée, le samedi : le créneau suit votre rythme, sans majoration.' },
        { t: 'On épargne les souvenirs', x: 'Un châle, un tapis, un manteau de famille méritent mieux qu’un sac-poubelle. Nous cherchons d’abord à les sauver.' },
        { t: 'On ne fait pas de bruit', x: 'Un véhicule sans marquage peut être demandé. Le voisinage de la villa n’a pas à savoir.' },
        { t: 'On reste joignable un an', x: 'La garantie vaut pour la pièce traitée. Un doute, une photo, et un technicien vous répond.' },
      ],
    },
    attente: {
      titre: 'Mites à la maison : les consignes à afficher sur le réfrigérateur',
      faire: [
        'Montrer le **papillon** à un adulte plutôt que de l’écraser.',
        'Fermer chaque **boîte** après s’être servi, même pour cinq minutes.',
        'Réunir les **pulls troués** dans un sac étanche, à l’écart des autres.',
        'Vider les **cartables**, sacs de sport et poches de manteaux.',
        'Garder les **croquettes** dans un bac à couvercle hermétique.',
      ],
      eviter: [
        'Laisser un enfant manipuler un **piège** ou un paquet infesté.',
        'Vaporiser une **bombe** dans une chambre, sur un lit ou un doudou.',
        'Glisser d’anciennes **boules antimites** dans une commode de bébé.',
        'Prêter des **lainages** à un proche avant de les avoir contrôlés.',
        'Tout **jeter** dans la panique, surtout les pièces de famille.',
      ],
      note: 'Des trous, mais pas la moindre soie ? L’article sur [l’anthrène des tapis et des lainages](/blog/anthrenes-origine-traitement) décrit l’autre suspect. Pour départager les deux mites, voyez [notre comparatif](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    },
    tarifsIntro: 'À Bois-Colombes, une grande maison ne signifie pas un gros devis : si seule la cuisine est touchée, seule la cuisine est facturée. Le prix se précise avec les pièces, les textiles à sauver et les réserves à inspecter. Vous l’avez avant de vous engager.',
    garantie: {
      titre: 'Après le traitement : un an de garantie contre le retour des mites',
      paras: [
        'La vie de famille reprend vite : les placards se remplissent, les armoires aussi. Pendant les premières semaines, demandez à chacun de signaler ce qu’il voit. Un papillon solitaire provient sans doute d’un cocon ancien ; plusieurs, ou une larve dans un paquet neuf, méritent un appel.',
        'Durant **douze mois**, nous revenons si besoin dans les pièces traitées, après examen de vos photos. En échange, nous vous demandons de tenir les denrées fermées, de laver les lainages avant de les ranger et de nous prévenir si un objet venu d’ailleurs, tapis ou carton de vêtements, a rejoint la maison entre-temps.',
      ],
    },
    pros: {
      titre: 'Accueil d’enfants, résidences, commerces : les mites hors du domicile à Bois-Colombes',
      intro: 'Certains lieux reçoivent des publics fragiles toute la journée. Le traitement s’y prépare avec le responsable, se fait hors présence du public et donne lieu à un écrit.',
      items: [
        { t: 'Établissements scolaires et de loisirs', x: 'Réserve de goûters, coin lecture avec tapis de laine, malle de déguisements : nous inspectons ces points avec votre équipe pendant les heures creuses.' },
        { t: 'Résidences pour personnes âgées', x: 'Lingerie, armoires individuelles, fauteuils : chaque chambre est vue avec l’accord de son occupant, à un rythme qui respecte les lieux.' },
        { t: 'Restaurants et boulangeries', x: 'Le règlement (CE) n° 852/2004 impose la maîtrise des organismes nuisibles. Nous contrôlons les matières sèches, traitons les fentes et rédigeons un compte rendu.' },
        { t: 'Bureaux des Bruyères', x: 'Placards partagés, vestiaires, salles de pause : intervention tôt ou tard, avec une note pour les salariés si vous le souhaitez.' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes à partager en famille contre les mites',
      items: [
        { t: 'Une boîte, un responsable', x: 'Céréales, croquettes, biscuits : celui qui ouvre referme. Une règle simple que même les petits retiennent.' },
        { t: 'Un tri à chaque changement de taille', x: 'Le manteau trop court est lavé, puis donné ou emballé hermétiquement. Il ne retourne pas au fond de l’armoire.' },
        { t: 'Une visite chez les aînés', x: 'Ouvrir ensemble la penderie d’un parent une fois par an : on trie, on aère, on repère les trous.' },
        { t: 'Un coup d’aspirateur sous les lits', x: 'Moutons de poussière et fibres de laine s’y rejoignent. Le dessous des tapis d’enfant compte aussi.' },
        { t: 'Un rangement au retour des vacances', x: 'Les restes de pique-nique et les paquets ouverts avant le départ se vérifient avant de refaire les provisions.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bois-Colombes (92270) : quand un proche fragile est concerné',
      paras: [
        'Des larves près des biberons, une armoire infestée chez une personne qui respire difficilement, un placard à revoir avant de recevoir toute la famille : dites-le en premier, nous classerons l’appel en **urgence**. Soir, week-end ou jour férié, le tarif ne bouge pas.',
        'Composez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp, photo à l’appui. Un **exterminateur** vous indique les gestes à faire tout de suite, propose un traitement adapté aux personnes présentes et fixe la visite à Bois-Colombes.',
      ],
    },
    mairieNote: 'La **mairie de Bois-Colombes** ne prend pas en charge les mites d’un foyer. Tournez-vous vers votre **propriétaire**, votre **syndic** ou directement vers un professionnel. Si une personne vulnérable vit dans un logement dégradé, un signalement au service d’hygiène de la ville peut en revanche l’aider.',
  },
}

export default fiche
