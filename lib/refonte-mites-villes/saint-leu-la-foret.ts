// Mites à Saint-Leu-la-Forêt (25/12/2026). Angle : la pause. Sur une fontaine de la ville, un faucheur doré s’arrête pour boire. Devant une mite, le réflexe est de tout jeter, tout laver, tout vaporiser ; la page défend l’arrêt de quelques instants qui permet de regarder, d’isoler, puis d’agir dans le bon ordre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-leu-la-foret.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95563', 'Saint-Leu-la-Forêt')
const INSEE = { label: 'Insee, comparateur de territoires, Saint-Leu-la-Forêt (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95563' }
const WIKI = wiki('Saint-Leu-la-Forêt', 'relief, forêt, sentes, gare, place de la Forge')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sur la place de la Forge, à Saint-Leu-la-Forêt, un faucheur doré a laissé sa besogne pour boire. Devant un papillon dans la farine ou un trou dans un pull, faites comme lui : une courte pause. Regardez, isolez, photographiez. Puis laissez-nous trouver le foyer des mites et le traiter, sans gestes perdus.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Leu-la-Forêt (95320) : s’arrêter, puis traiter les mites',
    paras: [
      'Les premières minutes qui suivent la découverte d’une **mite** sont celles où l’on se trompe le plus. On secoue le manteau au-dessus du lit, on vide trois placards dans le même sac, on asperge une étagère de produit. Le geste soulage, la piste disparaît. Une pause bien employée fait l’inverse : elle garde l’insecte, le fil de soie et le paquet à leur place, c’est-à-dire tout ce qui permet de choisir un traitement.',
      'Que regarder pendant cet arrêt ? D’abord la pièce. Dans la cuisine, la **mite alimentaire** a pondu dans un produit sec. Dans une chambre, la **mite des vêtements** vise la laine, la soie, la fourrure ou les plumes. Ensuite, la larve, parce que c’est elle qui mange. Notre **société de désinsectisation** part de ces deux constats, que vous habitiez une villa de meulière près de la gare ou un appartement au bord de la plaine.',
      'Les techniciens, titulaires du **Certibiocide**, quittent **Saint-Maurice** et empruntent l’A86 puis l’A115, y compris le samedi et le dimanche. Si la pause vous montre autre chose qu’un papillon, par exemple des piqûres au réveil, voyez notre page [punaises de lit à Saint-Leu-la-Forêt](/punaises-de-lit/saint-leu-la-foret) : aucune mite ne pique.',
    ],
  },
  chiffres: [
    { valeur: '56 %', texte: 'des logements saint-loupiens sont des maisons et 43,6 % des appartements, selon l’Insee en 2023. Deux façons d’habiter, et deux longueurs de recherche.', source: INSEE },
    { valeur: '22,2 %', texte: 'des résidences principales ont été construites avant 1946. Plinthes hautes, planchers de bois, combles : les fentes n’y manquent pas.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire. Une pause de dix minutes ne lui fait donc rien gagner.', source: WIKI_EN_PLODIA },
    { valeur: '4 jours', texte: 'à −18 °C viennent à bout des insectes d’un petit sac de graines. Le congélateur remplace la poubelle quand le contenu en vaut la peine.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Saint-Leu-la-Forêt : cinq lieux, cinq raisons de marquer un arrêt',
    intro: 'La commune grimpe d’environ **65 mètres** dans la plaine à **190 mètres** en forêt. À chaque palier, une autre sorte de logement, et une autre erreur à éviter dans les premières minutes.',
    zones: [
      {
        nom: 'Le centre et la place de la Forge',
        texte: 'Autour de la fontaine au **moissonneur**, les maisons anciennes et les logements au-dessus des boutiques se touchent. Des papillons de cuisine peuvent passer d’un palier à l’autre. L’erreur serait d’accuser le commerce du rez-de-chaussée ou la voisine avant d’avoir ouvert ses propres paquets. Arrêtez-vous, comptez les insectes, notez la pièce où ils volent, puis comparez avec l’étage : la source se situe là où l’on trouve des larves.',
        photo: photoVille('saint-leu-la-foret', 'place-forge.jpg', 'La statue dorée d’un faucheur qui boit, au-dessus d’un bassin, devant un mur de verdure, place de la Forge à Saint-Leu-la-Forêt', 'Le faucheur de la **place de la Forge** s’accorde une pause : devant une mite, c’est le premier bon geste.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Saint-Leu-la-Foret_-_Place_de_la_Forge_01.jpg'),
      },
      {
        nom: 'Le quartier de la gare',
        texte: 'Le bâtiment à pans de bois des années 1920 accueille les trains de la **ligne H**. Alentour, pavillons et petits immeubles. Celui qui rentre tard peut avoir envie de tout régler avant de dormir : un lainage troué, une machine à chaud, au lit. Or un lavage à chaud peut feutrer un pull en laine et n’ôte rien au tapis d’où viennent les larves. Lisez l’étiquette, mettez la pièce en sac fermé, le reste attendra le jour.',
        photo: photoVille('saint-leu-la-foret', 'gare-colombages.jpg', 'Les toits de tuiles orangées et les pans de bois de la gare de Saint-Leu-la-Forêt', 'La **gare de Saint-Leu-la-Forêt** : le soir de la découverte, un sac fermé vaut mieux qu’une lessive au hasard.', 'ndoduc', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_-_Saint-Leu-la-For%C3%AAt_-_Val-d%27Oise.jpg'),
      },
      {
        nom: 'Les villas de meulière',
        texte: 'Près d’un quart des résidences principales datent d’avant 1946. Certaines maisons de cette époque alignent un bow-window, une cage d’escalier en bois, un grenier et une cave. La tentation est de commencer par le grenier, parce qu’il fait peur. Commencez plutôt par l’endroit où l’adulte a été vu, puis élargissez. Un tapis d’escalier, un coussin de banquette ou un rideau de laine se trouvent parfois plus près que l’on ne croit.',
        photo: photoVille('saint-leu-la-foret', 'villa-meuliere.jpg', 'Villa de meulière et de brique avec un bow-window blanc et une glycine, à Saint-Leu-la-Forêt', 'Une **villa saint-loupienne** : plus la maison est grande, plus l’ordre de la recherche compte.', 'Gaylussac8937', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Propri%C3%A9t%C3%A9_de_Wanda_Landowska_%C3%A0_Saint-Leu-la-For%C3%AAt_(Val-d%27Oise).jpg'),
      },
      {
        nom: 'La Chaumette',
        texte: 'Derrière sa grille, le château de 1869 rappelle un ancien hameau. Une propriété avec dépendances peut avoir des remises où peuvent dormir de vieilles couvertures, des sièges garnis de laine, des coussins de jardin en plumes. L’erreur courante consiste à rapatrier ces textiles à l’intérieur pour mieux les voir. Laissez-les dehors, sous abri, chacun emballé : c’est nous qui allons vers eux.',
        photo: photoVille('saint-leu-la-foret', 'chaumette.jpg', 'Grille de fer forgé entre deux piliers de pierre, sous des marronniers en fleur, à la Chaumette, Saint-Leu-la-Forêt', 'La **grille de la Chaumette** : un textile suspect trouvé dans une remise n’entre pas dans la maison.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Saint-Leu-la-Foret_-_Grille_du_chateau_de_la_Chaumette.jpg'),
      },
      {
        nom: 'Les hauteurs et la lisière',
        texte: 'Vers la Châtaigneraie, on approche de la **forêt de Montmorency**, qui couvre 146 des 526 hectares de la commune. On peut y nourrir les oiseaux l’hiver, y ramasser des noix, y trouver un nid vide sous le toit. Trois sources possibles, deux espèces de mites. Avant de descendre l’échelle avec le nid à la main, arrêtez-vous : ses plumes peuvent être habitées par des larves, et le couloir n’a pas à les recevoir.',
        photo: photoVille('saint-leu-la-foret', 'val-soutoureux.jpg', 'Chemin forestier entre des arbres aux feuilles d’automne, route du Val Soutoureux, à Saint-Leu-la-Forêt', 'La **route du Val Soutoureux** : en lisière, graines, noix et nids abandonnés méritent un coup d’œil avant l’armoire.', 'P.poschadel', 'CC BY-SA 2.0 fr', 'https://commons.wikimedia.org/wiki/File:Saint-Leu-la-For%C3%AAt_(95),_route_du_Val_Soutoureux,_for%C3%AAt_de_Montmorency.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Saint-Leu-la-Forêt : une minute devant ces images avant de sortir l’aspirateur',
    intro: 'C’est la pause la plus rentable. Posez un verre sur le papillon, approchez une lampe, comparez. Une minute d’observation évite de nettoyer la mauvaise pièce.',
    items: [
      {
        nom: 'Ailes en deux tons : la cuisine est en cause',
        texte: 'Le haut de l’aile est **gris clair**, le bas tire sur le **cuivre**. Vous tenez une mite alimentaire. L’erreur classique est de l’écraser en croyant l’affaire réglée : l’université du Kentucky rappelle que tuer les adultes ne change rien tant que l’aliment infesté demeure. Gardez-la sous le verre et ouvrez les paquets.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : ne l’écrasez pas tout de suite, son aile dit déjà quelle pièce inspecter.' },
      },
      {
        nom: 'La même espèce, sèche et immobile',
        texte: 'Un papillon mort au fond d’un tiroir mérite d’être regardé, pas balayé. Est-il seul ? Voit-on des **fils** entre les grains de riz ? Une petite chenille de 12 à 14 mm circule-t-elle près du plafond ? Si oui, d’autres suivront, car la reproduction se poursuit dès que la pièce approche les 20 °C.',
        photo: { ...PH_PLODIA, legende: 'Un **papillon sec** dans un placard : photographiez-le sur place, avec le paquet le plus proche dans le cadre.' },
      },
      {
        nom: 'Un éclat doré qui se sauve : la garde-robe est en cause',
        texte: 'La mite des vêtements est petite, 7 à 10 mm, et toute d’une **teinte dorée**. Elle évite la lumière et gagne l’ombre dès que vous bougez un cintre. L’erreur serait de secouer tout le rang pour la retrouver. Refermez l’armoire et prenez le vêtement le plus proche : ses cols et ses coutures vous en apprendront davantage.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si elle disparaît dans un pli, laissez le pli tranquille et photographiez-le.' },
      },
      {
        nom: 'Un tissu rongé : le dégât parle',
        texte: 'Fibres coupées, creux à la surface, petites crottes de la même couleur que la laine, tubes ou plaques de soie. Les larves mangent aussi le feutre et le cuir. Ne lavez pas avant d’avoir une image nette : l’eau efface la **soie**, qui permet justement de séparer la mite de l’anthrène, dont la larve velue laisse des peaux et aucun tissage.',
        photo: { ...PH_DEGATS, legende: 'Des **traces sur la laine** : à photographier avant la lessive, sinon l’indice part avec l’eau.' },
      },
    ],
  },
  local: {
    titre: 'Trop vite, trop tard, dans le désordre : les faux pas qui font durer les mites à Saint-Leu-la-Forêt',
    paras: [
      '**Trop vite.** Un sac-poubelle, tout le placard dedans, et l’on respire. Seulement, les larves prêtes à se transformer avaient déjà quitté la semoule. Elles montent, se logent à la jonction du mur et du plafond ou dans un perçage d’étagère, y filent un cocon. Le placard vidé en un quart d’heure rend des papillons plus tard, et l’on ne sait plus quel paquet était en cause. Un arrêt pour lever la tête aurait montré les cocons.',
      '**Trop tard.** La pause n’est pas l’oubli. La mite alimentaire peut boucler son cycle en **25 jours** dans de bonnes conditions, d’après l’université du Kentucky. La mite des vêtements prend d’un mois à deux ans. Regarder dix minutes, c’est utile ; se promettre d’y penser après les fêtes, c’est offrir une génération de plus à l’une comme à l’autre.',
      '**Dans le désordre.** On traite le mur, puis l’on trie. On lave les pulls, puis l’on découvre le tapis. On range en bocaux, puis l’on essuie l’étagère. Chaque geste est bon et la suite ne tient pas, parce que l’insecte repasse de la zone sale à la zone propre. L’ordre qui marche est toujours le même : isoler, trouver, retirer, nettoyer, traiter les fentes, et ne ranger qu’à la fin.',
      '**Au mauvais endroit.** La ville a gardé ses **sentes**, ces passages entre jardins que l’on ne remarque pas depuis la rue. Un logement a les siens : l’espace derrière la plinthe, le jour sous une porte de placard, le vide derrière un tiroir. Une larve y chemine pendant que l’on frotte la façade du meuble. La moitié des ménages saint-loupiens, 49,9 %, habitent leur logement depuis dix ans ou plus : de quoi croire que l’on connaît tous ses recoins, alors qu’un seul meuble jamais déplacé suffit à tromper.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Saint-Leu-la-Forêt (95320) : quatre étapes, chacune à son heure',
    etapes: [
      { t: 'Avant de bouger : l’image', x: 'Envoyez la photo de l’insecte, puis celle de la pièce. Nous répondons par un nom, un avis sur ce qu’il faut laisser en place et un prix : la cuisine seule ou la penderie seule se traite **à partir de 120 € TTC**. Pour plusieurs niveaux, un devis est établi sans frais ([voir la page des prix](/tarifs/mites)).' },
      { t: 'Avant de traiter : la source', x: 'Le technicien commence là où vous avez vu l’insecte, puis s’écarte par cercles. Il ouvre, soulève, démonte une tablette si nécessaire. Tant qu’aucun aliment, aucun textile, aucun nid n’est désigné, le produit reste dans la mallette.' },
      { t: 'Pendant : la main légère', x: '**Aspirateur** dans les joints, **vapeur sèche** sur le bois, le carrelage et les tissus résistants, **froid** pour ce qui ne supporte ni l’eau ni la chaleur. L’**insecticide** vient en appoint, au fond des fentes. Il ne touche ni le garde-manger, ni la garde-robe, ni les draps.' },
      { t: 'Après : regarder encore', x: 'Une nouvelle pause, de quelques semaines cette fois. Des **pièges à phéromones** captent les mâles et disent si l’activité retombe. La **garantie d’un an** couvre un retour si besoin, et vous gardez une attestation si un propriétaire ou un syndic la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Leu-la-Forêt (95320) : cinq gestes trop rapides, cinq situations types',
    cas: [
      { t: '« J’ai tout mis à la machine »', x: 'Situation type : dix pulls lavés en une soirée, trois ont rétréci, les papillons dorés sont toujours là. Le tapis de la chambre n’avait pas été soulevé. Nous partons du tapis, et nous indiquons pour les lainages restants lequel supporte la chaleur et lequel demande le froid.' },
      { t: '« J’ai vidé une bombe dans le placard »', x: 'Imaginons un placard à provisions encore humide de produit. Avant tout traitement, il faut l’aérer, le laver et écarter les denrées exposées. Les cocons du plafond, eux, n’ont rien reçu. Nous reprenons depuis le début, dans l’ordre, sans pulvériser près des aliments.' },
      { t: '« J’ai jeté le mauvais paquet »', x: 'La farine est partie, les papillons continuent. Dans ce scénario, le foyer est une guirlande d’épis séchés accrochée au-dessus de la fenêtre. Personne ne la rangeait parmi les aliments, la larve si. Elle est retirée, le mur aspiré, les bords du plafond traités.' },
      { t: '« J’ai descendu le fauteuil à la cave »', x: 'Un fauteuil au rembourrage de laine quitte le salon pour débarrasser la vue. En bas, il fait sombre, personne ne passe : les larves y sont mieux qu’avant. Nous traitons le siège là où il se trouve, puis l’endroit du salon qu’il occupait.' },
      { t: '« J’ai rangé les courses neuves tout de suite »', x: 'Le placard semblait propre. Des larves sorties d’un trou de cheville rejoignent les paquets frais, et tout recommence. La bonne séquence laisse les achats sur la table, en boîtes fermées, tant que les perçages et les joints n’ont pas été aspirés et traités.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Saint-Leu-la-Forêt : une pause aussi avant de payer, qui doit régler le traitement ?',
    paras: [
      'La commune compte **71,4 %** de ménages propriétaires. Chez eux, pas de débat : le logement, les provisions et les vêtements leur appartiennent, la facture également. Un locataire dont les mites sont venues d’un achat ou d’un tapis personnel est dans la même position.',
      'Un locataire qui trouve des papillons en posant ses valises a, lui, de bonnes raisons de ne pas avancer l’argent sans écrire d’abord. Le bailleur doit remettre un logement décent, exempt de toute infestation de nuisibles et de parasites, dit la **loi du 6 juillet 1989** en son article 6 ; la fiche de service-public.fr sur la décence va dans le même sens. Une lettre, deux photos datées, une réponse attendue : la pause est ici administrative.',
      'Dans un immeuble, demandez-vous si le foyer se trouve chez quelqu’un ou dans une partie commune. Dans le second cas, le **syndic** fait intervenir une entreprise, et la dépense de désinsectisation des communs peut être répercutée dans les charges. Notre attestation mentionne l’emplacement exact de la source. À lire aussi : [qui paie quand un logement a des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je viens de voir une mite dans ma cuisine à Saint-Leu-la-Forêt : quel est le tout premier geste ?', a: 'Ne rien jeter. Emprisonnez-la sous un verre, photographiez-la, puis regardez en l’air : des larves ou des cocons dans l’angle du plafond indiquent que le foyer est proche. Ensuite seulement, ouvrez les paquets un par un.' },
    { q: 'Quel est le prix d’un traitement contre les mites à Saint-Leu-la-Forêt ?', a: 'Il démarre à **120 € TTC** pour une seule pièce. Une villa avec grenier, une copropriété ou un commerce reçoivent un devis gratuit. Les critères sont détaillés sur notre page [tarifs des traitements anti-mites](/tarifs/mites).' },
    { q: 'Ma villa de meulière a un grenier et une cave : dans quel ordre inspecter ?', a: 'Partez de la pièce où vous avez vu le papillon ou le trou, puis des pièces qui la touchent. Le grenier vient ensuite, pour les nids et les couvertures, la cave en dernier, pour les tapis roulés. Suivre cet ordre évite de promener l’insecte dans l’escalier.' },
    { q: 'J’habite près de la forêt : les mites viennent-elles des arbres ?', a: 'Non, elles viennent de ce qu’elles mangent. La proximité des bois joue autrement, par un nid abandonné sous une tuile, des graines données aux oiseaux ou des noix rapportées en panier. Contrôlez ces trois points avant d’incriminer la forêt.' },
    { q: 'J’ai des noix et des châtaignes dans un panier : est-ce un risque ?', a: 'Les noix figurent parmi les aliments de la mite alimentaire. Regardez si des fils ou de la poussière apparaissent au fond du panier. Une récolte saine se garde dans un contenant fermé ; une récolte tissée de soie sort de la maison.' },
    { q: 'Mon immeuble est récent, près de la plaine : suis-je à l’abri ?', a: 'L’âge du bâtiment n’entre pas dans le menu. Environ 13,6 % des résidences principales de la ville ont été bâties entre 2006 et 2020, et un paquet de semoule contaminé s’y installe comme ailleurs. Un appartement neuf a seulement moins de fentes, ce qui raccourcit la recherche.' },
    { q: 'Faut-il prévenir les voisins de palier avant de vous appeler ?', a: 'Appelez d’abord, prévenez ensuite. Une fois l’espèce connue, la conversation est plus simple. S’il s’agit de la mite alimentaire, qui vole d’un logement à l’autre, proposez à vos voisins de vérifier leurs réserves la même semaine.' },
    { q: 'Pourquoi me demandez-vous de ne pas laver le pull troué ?', a: 'Parce que la lessive emporte la soie et les crottes, qui servent à reconnaître le coupable. Une fois la photo prise, le lavage à chaud redevient une bonne idée si l’étiquette le permet. Entre-temps, le pull patiente dans un sac fermé.' },
    { q: 'Au bout de combien de temps une petite infestation devient-elle grosse ?', a: 'Une femelle de mite alimentaire pond de 100 à 300 œufs, et un cycle typique dure 50 jours. Deux générations peuvent donc se succéder en une saison. La mite des vêtements avance moins vite, avec 40 à 50 œufs, mais elle travaille cachée.' },
    { q: 'Les larves au plafond tombent-elles dans la nourriture ?', a: 'Elles ne cherchent pas à redescendre : elles ont fini de manger et veulent se transformer. Retirez-les à l’aspirateur plutôt qu’au chiffon, qui les écrase et laisse la soie. Le vrai problème reste le paquet d’où elles sont parties.' },
    { q: 'Un aliment infesté que j’ai cuit est-il dangereux ?', a: 'Aucune maladie connue n’est attribuée à la mite alimentaire. Cela ne rend pas appétissant un riz plein de fils et de crottes : jetez-le. Si quelqu’un se sent mal ou se sait allergique, un médecin ou un pharmacien répondra mieux que nous.' },
    { q: 'Est-ce que les mites des vêtements provoquent des allergies ?', a: 'Des réactions allergiques sont possibles, les sources disponibles le signalent. Elle ne pique pas et ne transmet rien de connu. En cas de gêne, évitez de secouer les textiles atteints et parlez-en à votre médecin.' },
    { q: 'Peut-on se débarrasser des mites sans produit chimique ?', a: 'Dans un certain nombre de situations, oui. Retirer la source, aspirer, passer la vapeur sèche et mettre au froid suffisent quand le foyer est unique et bien délimité. Un insecticide dans les fentes se justifie lorsque les larves se sont éparpillées.' },
    { q: 'Combien de temps laisser un manteau au congélateur ?', a: 'Deux semaines au minimum, à une température comprise entre −18 et −20 °C, dans un emballage étanche. Sortez-le encore emballé et n’ouvrez qu’une fois le manteau revenu à la chaleur de la pièce. Une nuit de gel ne donne aucune certitude.' },
    { q: 'Les pièges vendus pour les mites peuvent-ils régler le problème ?', a: 'Non. Ils capturent des mâles, une partie seulement, pendant que les femelles déjà fécondées pondent. Nous en posons, mais après le traitement, pour lire une tendance. Un piège plein annonce un foyer, il ne l’éteint pas.' },
    { q: 'J’ai retrouvé un sachet d’antimite d’autrefois, puis-je le réutiliser ?', a: 'Laissez-le de côté. Les anciens produits à base de paradichlorobenzène ne sont plus admis comme biocides dans l’Union européenne depuis 2008. Quant aux blocs de cèdre, leur efficacité est rare selon l’université du Kentucky.' },
    { q: 'Mon chat dort sur la couverture de laine attaquée : que faire ?', a: 'Retirez la couverture, enfermez-la dans un sac et donnez-lui un autre couchage. Les mites ne s’en prennent pas à l’animal. Pensez en revanche à son sac de croquettes, qui attire l’autre espèce. Dites-nous qu’il vit dans la pièce avant le traitement.' },
    { q: 'Dois-je arrêter de cuisiner pendant le traitement ?', a: 'Pendant le passage, oui. Ensuite, le technicien précise quand la cuisine peut resservir, selon la méthode employée. Les denrées saines restent en boîtes closes, loin des étagères traitées, jusqu’à ce moment.' },
    { q: 'Couvrez-vous aussi Taverny et Ermont ?', a: 'Oui, ces deux communes touchent Saint-Leu-la-Forêt : voyez [les mites à Taverny](/mites/taverny) et [les mites à Ermont](/mites/ermont). La page [traitement professionnel des mites](/services/mites) présente la méthode commune à toute la région.' },
    { q: 'Que vous dire au téléphone pour gagner du temps ?', a: 'Quatre choses : la pièce, la couleur du papillon, ce qui est abîmé, et ce que vous avez déjà fait. Ce dernier point compte, un placard lavé ne se lit plus comme un placard intact. Composez le **07 68 07 72 19**, ou écrivez sur WhatsApp avec une image.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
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
      titre: 'Mites à Saint-Leu-la-Forêt (95320) : l’essentiel, le temps d’une pause',
      points: [
        '**Stop** : ne jetez rien, ne lavez rien avant une photo.',
        '**Où ?** Cuisine, une pyrale ; chambre ou salon, une mite de la laine.',
        '**Qui mange ?** La larve, toujours. Le papillon ne fait que pondre.',
        '**Combien ?** À partir de 120 € TTC pour une pièce, devis offert pour le reste ([détail des prix](/tarifs/mites)).',
        '**Dans quel ordre ?** Isoler, trouver, retirer, nettoyer, traiter les fentes, ranger.',
        '**Et ensuite ?** Une garantie d’un an et des pièges pour surveiller.',
        '**Une urgence ?** Réponse tous les jours, tarif identique le soir et le dimanche.',
      ],
    },
    barometre: 'Nous avons marqué l’arrêt sur chaque chiffre : l’Insee pour la ville, des universités et des fiches encyclopédiques pour les insectes. Pour prolonger la lecture, [reconnaître la mite de la cuisine et celle du dressing](/blog/mites-alimentaires-ou-mites-des-vetements-difference) ou [chasser les mites d’une cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Votre photo ne ressemble à aucune des quatre images ? Essayez l’outil [reconnaître un nuisible](/identifier-nuisible) : quelques questions suffisent à sortir de la famille des mites si besoin.',
    methodes: {
      titre: 'Quel traitement anti-mites à Saint-Leu-la-Forêt ? Chaque méthode a son moment',
      intro: 'Une bonne méthode employée trop tôt ne vaut guère mieux qu’une mauvaise. Voici à quel moment du chantier chacune trouve sa place.',
      items: [
        { t: 'Au début : le retrait', x: 'On sort ce qui est perdu, on met de côté ce qui se soigne, on laisse en vue ce qui est sain. Tant que la nourriture des larves n’a pas quitté la pièce, aucune autre étape ne sert.' },
        { t: 'Juste après : l’aspiration', x: 'Le suceur plat longe les plinthes et visite les perçages. Il ramasse œufs, cocons et poussière de laine, puis son sac est fermé et porté dehors. C’est l’étape que l’on oublie facilement, et celle qui manque ensuite.' },
        { t: 'Quand la place est nette : la vapeur', x: 'Sèche et très chaude, elle tue par contact sur les bois, les joints, les sièges solides. Un support encombré ou poussiéreux la gêne, d’où son rang. Une fois le passage terminé, elle ne protège plus.' },
        { t: 'En parallèle : le froid', x: 'Pendant que nous nous occupons des murs, le cachemire, la fourrure ou le coussin de plumes suivent leur propre calendrier : quinze jours au moins entre −18 et −20 °C, bien emballés.' },
        { t: 'En dernier : l’insecticide et les pièges', x: 'Une application précise dans les fentes, si l’infestation est étendue, puis des pièges à phéromones pour savoir où l’on en est. Inverser ces deux temps reviendrait à compter les insectes avant de les traiter.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous appeler pour des mites à Saint-Leu-la-Forêt',
      items: [
        { t: 'Nous vous freinons au bon moment', x: 'Un conseil par téléphone avant la première lessive sauve parfois un pull et toujours un indice.' },
        { t: 'Nous partons de l’insecte', x: 'Pas de traitement sans nom d’espèce, pas de produit sans foyer repéré.' },
        { t: 'Vous savez ce que vous paierez', x: 'Le montant est donné sur photo, avant le déplacement, week-end compris.' },
        { t: 'La maison entière nous intéresse', x: 'Combles, cave, remise de jardin : l’inspection s’étend quand les signes le demandent.' },
        { t: 'Vos textiles gardent leur chance', x: 'Vapeur, froid ou nettoyage à sec, le choix dépend de l’étoffe et non de nos habitudes.' },
        { t: 'Vous n’êtes pas exposé aux regards', x: 'Un véhicule sans marquage peut être demandé, et l’attestation ne va qu’à vous.' },
      ],
    },
    attente: {
      titre: 'Pendant la pause : bien attendre le technicien à Saint-Leu-la-Forêt',
      faire: [
        'Mettre l’insecte sous un **verre** ou dans un petit bocal.',
        'Noter l’**heure** et la pièce de chaque apparition.',
        'Glisser les paquets douteux dans un **sac bien clos**, sans les mélanger.',
        'Laisser le **tapis** en place et photographier son bord.',
        'Garder les **courses neuves** en boîtes hermétiques, hors du placard.',
      ],
      eviter: [
        '**Secouer** un manteau, un plaid ou un nid au-dessus du parquet.',
        'Lancer une **lessive** avant d’avoir lu l’étiquette.',
        'Asperger une étagère où sont posés des **aliments**.',
        '**Déplacer** un fauteuil ou un carton atteint vers une autre pièce.',
        'Décrocher les **cocons** au chiffon, qui les étale sur le mur.',
      ],
      note: 'Le trou est là, la soie n’y est pas ? Prenez encore deux minutes pour lire [l’origine des anthrènes et leur traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Saint-Leu-la-Forêt, nous annonçons le prix du traitement après vos photos, jamais sur le pas de la porte. Le nombre de pièces, la nature des textiles et l’accès aux combles sont les trois points qui le font varier.',
    garantie: {
      titre: 'Mites revenues à Saint-Leu-la-Forêt : la garantie, sans précipitation',
      paras: [
        'Le lendemain du traitement, un papillon vole encore ? Accordez-vous une dernière pause. Un cocon déjà formé, tapi derrière une plinthe, peut s’ouvrir après notre départ. Relevez la date et la pièce, regardez le piège, et comparez la semaine suivante.',
        'En revanche, une larve vivante sur un aliment ou un lainage neuf appelle un coup de fil sans délai. La garantie court pendant **un an** : nous revenons si besoin, nous cherchons ce qui a échappé au premier examen et nous reprenons le traitement à l’endroit utile.',
      ],
    },
    pros: {
      titre: 'Commerces et métiers de Saint-Leu-la-Forêt : quand une mite interrompt le travail',
      intro: 'Avenue de la Gare, boutiques du centre, accueils d’enfants : un professionnel n’a pas le loisir d’une longue pause. Nous préparons donc la visite à l’avance pour que l’arrêt soit bref.',
      items: [
        { t: 'Boulangers et restaurateurs', x: 'Pas de service suspendu sans raison : les lots suspects sont mis à part, la réserve inspectée hors du coup de feu, les fentes traitées loin des denrées. La maîtrise des nuisibles fait partie des obligations du règlement (CE) n° 852/2004.' },
        { t: 'Épiciers et marchands de graines', x: 'Un sac percé dans une pile, et la poussière de farine descend sur ceux du dessous. Nous suivons la pile de haut en bas et repérons le premier sac atteint.' },
        { t: 'Lieux d’accueil de la petite enfance', x: 'Doudous, tapis, coins lecture en coussins : froid et vapeur passent avant toute autre solution, lorsque les enfants sont absents.' },
        { t: 'Couturiers, costumiers et dépôts-vente', x: 'Une pièce de laine reçue le matin peut attendre en housse fermée avant de rejoindre le portant. Le cadre de nos interventions est décrit pour les [clients professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Cinq petites pauses pour ne pas revoir de mites à Saint-Leu-la-Forêt',
      items: [
        { t: 'La pause du cabas', x: 'Avant de ranger, un regard sur chaque sachet : une perforation, un fil, une poussière au fond. Les produits secs rejoignent un bocal qui ferme vraiment.' },
        { t: 'La pause du cintre', x: 'Avant de pendre un manteau pour l’été, on le nettoie. Les larves apprécient les cols marqués par la sueur, moins la laine propre sous housse.' },
        { t: 'La pause du seuil', x: 'Un tapis chiné, une couverture d’occasion, un coussin de brocante attendent dans l’entrée d’être examinés sur les deux faces.' },
        { t: 'La pause du dimanche', x: 'Une fois de temps en temps, le canapé avance, l’aspirateur passe dessous et derrière. Ce que l’on dérange régulièrement n’intéresse pas les mites.' },
        { t: 'La pause de l’automne', x: 'Un coup d’œil sous la toiture quand les oiseaux sont partis, un tri des graines au cabanon, une lampe dans le fond de la penderie. Et l’on referme, tranquille.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Leu-la-Forêt (95320) : quand la pause doit être courte',
      paras: [
        'Une cuisine professionnelle avant l’ouverture, un costume de cérémonie grignoté la veille, un nourrisson dans la pièce infestée : l’**urgence** existe. Même là, trente secondes pour une photo font gagner du temps à tout le monde, et le traitement peut se tenir un soir ou un dimanche sans supplément.',
        'Votre **exterminateur de mites** est au bout du fil, au **07 68 07 72 19**, et sur WhatsApp. Il vous dit quoi laisser en place, donne le prix du traitement et retient un créneau à Saint-Leu-la-Forêt.',
      ],
    },
    mairieNote: 'Une mite dans un placard privé ne se signale pas à la **mairie** de Saint-Leu-la-Forêt. Tournez-vous vers votre **bailleur** ou votre **syndic**, ou décidez vous-même si vous êtes propriétaire. Les services municipaux n’entrent en jeu que pour un immeuble laissé sans entretien, avec un problème d’hygiène qui dépasse un seul logement.',
  },
}

export default fiche
