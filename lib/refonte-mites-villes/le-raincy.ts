// Mites au Raincy (25/12/2026). Angle : le mot juste. Dans la ville où aucune voie ne s’appelle « rue », on met le bon nom sur chaque chose : mite, ver, papillon, cocon, fourreau, foyer, antimite. Un mot précis mène au bon traitement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-raincy.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93062', 'Le Raincy')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Au Raincy, on habite une allée, une avenue ou une villa, jamais une rue. Le mot juste compte aussi pour les mites : « ver », « papillon », « cocon », « antimite » désignent des choses bien différentes, et les confondre fait traiter la mauvaise pièce. Décrivez-nous ce que vous voyez, avec vos mots et une photo. Nous traduisons, puis nous intervenons.',
  societe: {
    titre: 'Société de désinsectisation au Raincy (93340) : dire « mites », c’est déjà trop vague',
    paras: [
      'Un seul mot français recouvre deux insectes. La **mite alimentaire**, ou pyrale des fruits secs, se développe dans la farine, le riz, les noix ou le chocolat. La **mite des vêtements**, appelée Tineola par les spécialistes, se développe dans la laine, la soie, la fourrure et les plumes. Quand on nous appelle « pour des mites », notre **société de désinsectisation** répond toujours par la même question : dans la cuisine ou dans la penderie ?',
      'La commune a, elle aussi, le goût du vocabulaire. Créée en **1869** dans le parc d’un château disparu, elle a gardé ses allées et ses avenues, et Wikipédia précise que **pas une voie n’y porte le nom de rue**. On raconte même qu’un domestique s’y déguisait en ermite pour dire la bonne aventure aux invités. Les mites jouent un peu ce jeu-là : un papillon anodin d’apparence, et derrière lui des larves que personne n’a remarquées.',
      'Nos techniciens sont **certifiés Certibiocide** et partent de Saint-Maurice, en semaine comme le week-end, sans supplément pour une visite en soirée. Si le mot que vous cherchiez était « piqûre », il ne s’agit pas de mites : consultez [notre page sur les punaises de lit au Raincy](/punaises-de-lit/le-raincy).',
    ],
  },
  chiffres: [
    { valeur: '14 735', texte: 'Raincéens sur 2,23 km², soit 6 616 au km² : une petite commune où villas et résidences se touchent.', source: GEO },
    { valeur: '31,8 %', texte: 'de maisons parmi les logements du Raincy en 2009, et 67,7 % d’appartements : deux façons de stocker, deux façons de chercher.', source: wiki('Le Raincy', 'logement : maisons et appartements en 2009') },
    { valeur: '1,3 cm', texte: 'la longueur que peut atteindre la larve de la mite des vêtements : c’est elle, et non le papillon, qui mérite le mot « mangeuse ».', source: UKY_609 },
    { valeur: '4 jours', texte: 'à −18 °C pour un petit sac de graines : le mot « congeler » a un sens précis, un passage d’une nuit ne compte pas.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites au Raincy : de la gare au Plateau, ce que chaque allée nous apprend',
    intro: 'Le plan de la ville suit celui d’un parc, avec ses courbes et ses perspectives. Notre inspection suit celui de votre logement. Cinq secteurs, et pour chacun le terme qui nous guide.',
    zones: [
      {
        nom: 'Autour de Notre-Dame : le mot « résidence »',
        texte: 'Élevée en **1923**, l’église **Notre-Dame du Raincy** fut la première bâtie entièrement en béton, avec des murs presque faits de verre. Dans les logements alentour, une résidence signifie des cloisons, des gaines, des paliers. Un papillon de cuisine peut circuler par là. Si vous en voyez sans jamais trouver de larve chez vous, retenez cette nuance : votre appartement les reçoit peut-être, sans les produire.',
        photo: photoVille('le-raincy', 'notre-dame-21.jpg', 'Les claustras de béton garnis de verres colorés de l’église Notre-Dame du Raincy', 'Les verres colorés de **Notre-Dame du Raincy** : dans un immeuble voisin, « voir des papillons » ne veut pas dire « avoir le foyer ».', 'Binche', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_du_Raincy_-_Le_Raincy_-_Seine-Saint-Denis_-_France_-_M%C3%A9rim%C3%A9e_PA00079948_(21).jpg'),
      },
      {
        nom: 'Saint-Louis et l’ancienne ferme : le mot « grange »',
        texte: 'En **1858**, on aménagea l’**église Saint-Louis** dans la grange de la ferme du château. Le grain et la mite alimentaire vont bien ensemble, et une maison d’aujourd’hui a parfois sa grange miniature : le cellier, l’appentis, le coin sous l’escalier. Si vous y tenez de la farine complète, des noix ou des graines, c’est là qu’il faut plonger la main avant de démonter la cuisine.',
        photo: photoVille('le-raincy', 'saint-louis-1.jpg', 'L’église Saint-Louis du Raincy, clocher pointu et pignon clair entre de grands arbres dénudés', 'L’**église Saint-Louis**, ancienne grange de la ferme du château : à la maison, le cellier joue le même rôle de réserve.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Louis_Raincy_1.jpg'),
      },
      {
        nom: 'Les allées de meulière : le mot « grenier »',
        texte: 'Platanes alignés, murs de **meulière**, grilles : l’allée des Hêtres montre ces demeures anciennes qui peuvent réunir une cave, un étage et un grenier. Une boîte à chapeaux, un tapis de laine, un nid sous le toit, et la mite des vêtements dispose d’un domaine à elle. Dans ces maisons, « j’ai fait le tour de la penderie » ne suffit pas : nous vous demandons si vous avez fait le tour de la maison.',
        photo: photoVille('le-raincy', 'allee-hetres.jpg', 'L’allée des Hêtres au Raincy, platanes alignés, murs de meulière et maison derrière sa grille', 'L’**allée des Hêtres** : dans une maison en meulière, l’enquête sur les mites va de la cave au grenier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_H%C3%AAtres_Raincy_1.jpg'),
      },
      {
        nom: 'Le Plateau : le mot « laine »',
        texte: 'Le **Plateau** culmine à 120 mètres. Une importante usine, à la fois filature et fabrique de filtres, y a tourné de **1876 à 1969**. Le fil a disparu, les pavillons sont restés. Pour les larves, « laine » s’entend au sens large : pull, tapis, feutre de chaises, rembourrage d’un vieux siège, garniture d’une boîte à couture. Faites l’inventaire du mot, pas seulement celui de l’armoire, et regardez l’envers de chaque objet avant de le déclarer intact.',
        photo: photoVille('le-raincy', 'allee-espaliers.jpg', 'L’allée des Espaliers au Raincy, clôtures de bois, haies et pavillons', 'L’**allée des Espaliers** : dans un pavillon, la laine se cache aussi dans un siège ancien ou une boîte à couture.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Espaliers_-_Le_Raincy_(FR93)_-_2021-04-03_-_2.jpg'),
      },
      {
        nom: 'Le centre et la gare : le mot « vrac »',
        texte: 'Près de la gare du **RER E**, le centre concentre commerces et services, et Wikipédia y signale un marché qui se tient tous les jours de la semaine. Acheter en vrac des amandes, du thé ou des lentilles est un plaisir. L’expression à retenir est « transvaser en rentrant » : un sachet de papier n’arrête rien, un bocal à joint arrête une larve dans les deux sens.',
        photo: photoVille('le-raincy', 'gare.jpg', 'L’horloge sculptée de la gare du Raincy-Villemomble-Montfermeil', 'L’horloge de la **gare du Raincy** : en rentrant du marché, le vrac passe directement du sachet au bocal.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Raincy_Villemomble_Montfermeil_-_Le_Raincy_(FR93)_-_2025-01-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Petit lexique illustré des mites que l’on rencontre au Raincy',
    intro: 'Quatre images, quatre définitions. Avec elles, votre description au téléphone vaudra presque une visite.',
    items: [
      {
        nom: 'Pyrale : le papillon de la cuisine',
        texte: 'Nom usuel : **mite alimentaire**. Signe particulier : une aile en deux parties, la base **gris clair**, le bout **cuivré**. Ce que l’on dit à tort : « elle mange mon riz ». Ce qui est exact : elle y pond, et une seule femelle dépose entre **100 et 300 œufs**. Ses larves mangent à sa place, et elles en font des grumeaux.',
        photo: { ...PH_PYRALE, legende: '**Pyrale**, nom exact de la mite alimentaire : aile claire à la base, cuivrée au bout.' },
      },
      {
        nom: 'Dépouille : ce qu’il reste du papillon',
        texte: 'Un insecte mort sur une étagère se reconnaît encore à son **contraste de couleurs**. Il nous apprend deux choses, l’espèce et l’ancienneté probable du problème, sans indiquer le foyer. Ajoutez sa photo à votre message, même s’il lui manque une aile.',
        photo: { ...PH_PLODIA, legende: 'Une **dépouille** de mite alimentaire : l’espèce reste lisible, le foyer reste à trouver.' },
      },
      {
        nom: 'Tineola : le papillon de la penderie',
        texte: 'Nom usuel : **mite des vêtements**. Signe particulier : une robe **dorée** unie, 7 à 10 mm, et l’habitude de **fuir le jour**. On la croit gourmande de cachemire ; l’adulte ne prend en fait aucune nourriture. Elle confie **40 à 50 œufs** à une matière animale, et le cycle prend d’un mois à deux ans.',
        photo: { ...PH_TINEOLA, legende: '**Tineola**, la mite des vêtements : dorée, unie, discrète.' },
      },
      {
        nom: 'Fourreau : le tube de soie sur la laine',
        texte: 'Ni ver, ni peluche : le petit cylindre collé au tissu est un **fourreau**, tissé par une larve. À côté, des grains de la couleur du vêtement sont ses **crottes**. On les trouve sous les cols, dans les revers et au creux des coutures, plus encore quand l’habit garde des traces de **sueur**. Une dépouille velue sans soie porte un autre nom : anthrène.',
        photo: { ...PH_DEGATS, legende: 'Lainage percé et grains sombres : le mot à employer est **dégâts de larves**, pas « usure ».' },
      },
    ],
  },
  local: {
    titre: 'Cinq mots mal compris qui font durer les mites dans une maison raincéenne',
    paras: [
      '**« Vers ».** On dit « j’ai des vers dans la farine » et l’on pense à un aliment avarié. Ce sont des larves, blanchâtres ou rosées, au milieu d’un cycle. Jeter le paquet est nécessaire et ne remplace pas un traitement : certaines sont peut-être déjà parties vers l’**angle du plafond** pour s’y transformer. Le mot « larve » rappelle qu’il y a une suite ; le mot « ver » la fait oublier. Dans la laine, l’erreur est inverse : on parle de « trous » sans penser qu’un insecte vivant se trouve encore dans le pli.',
      '**« Invasion ».** Trois papillons n’en sont pas une, dix par soir en disent davantage. L’université du Kentucky donne un repère utile : plus on voit d’insectes, plus l’infestation est ancienne. Quant à **« foyer »**, il ne désigne pas la pièce où l’on voit voler, mais l’objet où les larves se nourrissent. Dans une villa à deux étages, ces deux points peuvent se trouver loin l’un de l’autre. Un papillon au salon peut être né dans l’office, et un pull percé à l’étage peut avoir son explication au grenier.',
      '**« Hiver ».** On suppose que le froid du dehors règle le problème. La mite alimentaire vit à la température de votre cuisine : autour de **20 °C**, le papillon apparaît, en décembre comme en juin. Dans un appartement bien chauffé, la saison des mites n’a pas de fin, et compter sur janvier revient à lui laisser une génération de plus. Dans la penderie, les larves apprécient une chaleur plus forte encore, proche de **28 °C**, que l’on trouve derrière un meuble adossé à un radiateur.',
      '**« Antimite ».** Le terme évoque une solution et couvre des produits sans rapport entre eux : cèdre, sachets parfumés, vieilles boules, plaquettes collantes. Le cèdre est **rarement efficace** d’après l’université du Kentucky, les plaquettes ne prennent que des mâles, et certaines boules anciennes contiennent une substance interdite comme biocide en Europe. Aucun de ces objets ne retire le lainage où vivent les larves. Le mot « traitement » commence avec cette étape, et pas avant.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites au Raincy (93340) : nommer, localiser, traiter, contrôler',
    etapes: [
      { t: 'Nommer', x: 'Vous décrivez, vous photographiez, et nous mettons un nom sur l’insecte. Le prix suit : **dès 120 € TTC** pour une pièce, cuisine ou penderie, et un devis gratuit pour une villa entière ([tarifs anti-mites](/tarifs/mites)).' },
      { t: 'Localiser', x: 'Nous cherchons le foyer au sens strict : le paquet, le tapis, le nid, la doublure. Tout ce qui pourrait l’être est ouvert ou retourné, des étagères de l’office jusqu’au coffre du grenier. Les pièces sans indice restent hors du traitement. Si la piste mène chez un voisin ou dans une partie commune, nous vous le disons avec les mots exacts à transmettre au syndic.' },
      { t: 'Traiter', x: 'La source partie, nous **aspirons** œufs et cocons, puis nous passons la **vapeur sèche** sur les supports adaptés. Les étoffes précieuses prennent la voie du **froid**. L’**insecticide**, appliqué dans les fentes, vient en complément, à distance des denrées, du linge et des lits.' },
      { t: 'Contrôler', x: 'Un **piège à phéromones** compte les mâles encore présents, relevé après relevé. L’attestation que nous vous remettons emploie les bons termes : espèce, pièces concernées, méthode. La **garantie** est d’un an, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Raincy : cinq appels types, traduits par nos techniciens',
    cas: [
      { t: '« Il y a des asticots au plafond »', x: 'Traduction type : des larves de mite alimentaire ont fini de manger et cherchent où tisser leur cocon. Nous vous ferions regarder les placards situés juste en dessous. Le paquet coupable part, l’angle du plafond est aspiré, les étagères passent à la vapeur.' },
      { t: '« Mon tapis s’use d’un seul côté »', x: 'Une usure touche les zones de passage. Une bande rase sous un bahut, là où personne ne marche, évoque des larves. Dans cette situation type, nous traiterions les deux faces du tapis et la plinthe, après essai de la vapeur sur un coin caché.' },
      { t: '« J’ai déjà tout traité »', x: 'Imaginons une cuisine où l’on a vaporisé deux fois un produit acheté. Des papillons sont morts, le sac de semoule est toujours là. Nous reprendrions au début : ouvrir, trier, sortir, et seulement ensuite traiter les fentes.' },
      { t: '« Des mites dans un fauteuil, c’est possible ? »', x: 'Oui, si son garnissage contient de la laine ou des plumes. Pour un siège de famille, nous proposerions l’aspiration des plis et de la toile du dessous, puis la vapeur ou le froid selon l’étoffe et la fragilité du bois.' },
      { t: '« C’est pour une réserve de magasin »', x: 'Derrière ces mots, il y a un stock, des clients et un contrôle possible. Nous viendrions avant l’ouverture, isolerions les lots suspects avec le gérant, et le traitement se limiterait aux rayonnages et aux fentes, denrées sorties.' },
    ],
  },
  quiPaie: {
    titre: '« À la charge de » : qui règle un traitement contre les mites au Raincy ?',
    paras: [
      'L’expression « à la charge du locataire » vise l’**entretien** et l’usage du logement. Des mites venues d’un paquet de noix ou d’un manteau vous reviennent donc, comme à un propriétaire occupant. Personne d’autre n’a accès à vos placards.',
      'L’expression « **logement décent** » vise l’état du bien au départ. Un bailleur doit livrer un logement sans infestation de nuisibles ni de parasites, d’après l’article 6 de la loi du 6 juillet 1989. Si des cocons tapissent déjà le meuble de cuisine le jour des clés, écrivez « présence de larves » sur l’état des lieux, avec une photo : ces trois mots auront du poids.',
      'L’expression « **parties communes** » vise la cave collective, le toit, les gaines. C’est au syndic d’y agir, et la désinsectisation figure parmi les charges que le bailleur peut répercuter. Pour les situations mixtes, notre [guide des frais en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille qui fait quoi.',
    ],
  },
  faq: [
    { q: 'Dit-on « mite » ou « pyrale » pour le papillon de la cuisine ?', a: 'Les deux. « Pyrale des fruits secs » est le nom exact, **Plodia interpunctella** le nom scientifique, « mite alimentaire » le nom courant. Nous employons le dernier, qui indique où chercher : dans ce qui se mange.' },
    { q: 'Quel est le tarif d’un traitement contre les mites au Raincy ?', a: 'Il part de **120 € TTC** pour une pièce. Dans une maison à plusieurs niveaux ou un commerce, nous établissons gratuitement un devis, sur photos ou après un échange téléphonique ([voir les tarifs](/tarifs/mites)).' },
    { q: 'Un ver, une larve, une chenille : est-ce la même chose ?', a: 'Dans une cuisine infestée, oui : ces trois mots désignent le stade qui mange, entre l’œuf et le cocon. Si la bête monte au mur, elle a fini de se nourrir. Photographiez-la avant de l’écraser, puis cherchez le paquet d’où elle est partie : un traitement bien conduit remonte toujours jusqu’à lui.' },
    { q: 'Ma maison de meulière a une cave et un grenier : par où débuter ?', a: 'Par l’étage où vous voyez les dégâts, puis par les deux extrémités. Cherchez une denrée à la cave, une étoffe ou un nid au grenier. Notez ce que vous trouvez, étage par étage et photos à l’appui, avant de déplacer quoi que ce soit. Le technicien reprendra ce parcours et n’inclura dans le traitement que les niveaux où il voit de vrais indices.' },
    { q: 'J’achète du vrac au marché du Raincy : comment éviter les mites ?', a: 'Versez vos achats dans un plat clair, regardez, puis remplissez un bocal à joint. Farine, semoule, amandes, thé et épices sont concernés. Un petit sachet de graines douteuses peut passer quatre jours à −18 °C.' },
    { q: 'Mon grand-père travaillait la laine : que faire de ses pelotes et de ses échantillons ?', a: 'Examinez-les un à un, au-dessus d’un drap clair. Les pièces saines vont dans une boîte hermétique. Les pièces suspectes passent **deux semaines au congélateur**, entre −18 et −20 °C, dans un sac étanche, si vous souhaitez les garder.' },
    { q: 'J’habite une résidence près de la gare : « gaine technique » et mites, quel rapport ?', a: 'Une gaine relie des cuisines entre elles. La mite alimentaire, qui vole, peut l’emprunter. Ce n’est pas la première hypothèse : on vérifie d’abord ses propres placards. Si rien ne s’y trouve, le gestionnaire doit être informé, par écrit, avec le nombre de papillons vus, les dates et la copie de vos photos, pour qu’il puisse interroger les autres étages.' },
    { q: 'Un nid d’oiseau sous mon toit peut-il être un « foyer » ?', a: 'Une fois vide, oui, au sens exact : des plumes et des débris nourrissent les larves de la mite des vêtements. Tant que les oiseaux l’occupent, on n’y touche pas. Le retrait se fait hors de la période de nidification.' },
    { q: 'Que veut dire « infestation ancienne » ?', a: 'Que plusieurs générations se sont succédé. On le devine au nombre de papillons, à la quantité de soie et à la variété des tailles de larves. Une infestation ancienne se traite, avec une recherche plus large et un suivi plus long.' },
    { q: '« Phéromone » : le piège attire-t-il des mites de tout le quartier ?', a: 'Il diffuse une odeur qui trompe les mâles d’une espèce. Il sert à suivre ce qui se passe dans la pièce où il est posé. Il ne prend ni femelles ni larves, et ne constitue donc pas un traitement.' },
    { q: 'Les mites mordent-elles la peau ?', a: 'Non. Aucune des deux espèces ne mord ni ne pique. La mite des vêtements peut provoquer des réactions allergiques chez des personnes sensibles ; dans ce cas, le bon interlocuteur est un médecin.' },
    { q: 'Que signifie « denrée souillée » : puis-je tamiser ma farine ?', a: 'Tamiser retire les larves visibles, pas les œufs ni les crottes. Une farine qui contient des fils ou des insectes se jette, dans un sac fermé que l’on sort de la maison le soir même.' },
    { q: 'Un pull « 30 % laine » risque-t-il quelque chose ?', a: 'Oui, la part de laine peut suffire à attirer une ponte. Le coton, le lin ou le synthétique purs n’apportent pas la matière animale que cherchent les larves. Rangez les mélanges comme de la vraie laine : propres, dans une housse fermée.' },
    { q: 'Que veut dire « traitement ciblé » ?', a: 'Que l’on agit sur l’objet et sur les fentes qui l’entourent, au lieu de pulvériser une pièce. Le produit, s’il en faut, est déposé là où les larves se retirent. Vos aliments et vos habits n’en reçoivent pas.' },
    { q: '« Nettoyage à sec » : cela tue-t-il les larves ?', a: 'Oui, tout comme le lavage à chaud et le passage au sèche-linge, quand le textile les accepte. Signalez au pressing que le vêtement a été atteint et transportez-le dans un sac clos.' },
    { q: 'Les boules blanches de nos grands-mères portent quel nom ?', a: 'Certaines contiennent du **paradichlorobenzène**, interdit comme biocide dans l’Union européenne depuis 2008. Si vous en trouvez dans une malle, ne les remettez pas en service, et surtout pas dans une chambre. Un lainage propre dans une housse fermée est mieux protégé.' },
    { q: 'Que faut-il entendre par « garantie un an » ?', a: 'Que nous revenons examiner et traiter de nouveau, si besoin, la pièce concernée lorsque des larves ou des papillons y réapparaissent. Un papillon tardif, né d’un cocon oublié, ne suffit pas à parler d’échec.' },
    { q: 'Traitez-vous une allée du Raincy et une avenue de Villemomble le même week-end ?', a: 'C’est possible, les communes se touchent. Voici nos pages voisines : [Villemomble](/mites/villemomble), [Gagny](/mites/gagny), [Livry-Gargan](/mites/livry-gargan), [Clichy-sous-Bois](/mites/clichy-sous-bois) et [Les Pavillons-sous-Bois](/mites/les-pavillons-sous-bois).' },
    { q: 'Pouvez-vous venir sans que le voisinage le sache ?', a: 'Oui, demandez un **véhicule banalisé** lors de l’appel. Des mites n’ont rien d’un reproche : elles entrent avec un paquet ou un lainage, dans une villa soignée comme ailleurs.' },
    { q: 'Quels mots employer au téléphone pour gagner du temps ?', a: 'La pièce, la couleur des ailes, la matière ou l’aliment atteint, et depuis quand. Au **07 68 07 72 19** ou sur WhatsApp, un exterminateur fait le reste et vous donne un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Le Raincy', 'voies, parc du château, églises, Plateau, commerces'),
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
      titre: 'Mites au Raincy : sept définitions à garder en tête',
      points: [
        '**Mite alimentaire** : papillon à deux tons, larves dans les denrées sèches.',
        '**Mite des vêtements** : papillon doré, larves dans la laine, la soie et la plume.',
        '**Foyer** : l’objet où mangent les larves, pas la pièce où volent les papillons.',
        '**Traitement** : retrait de la source, aspiration, vapeur sèche, froid, produit dans les fentes.',
        '**Piège** : un outil de contrôle, jamais une solution à lui seul.',
        '**Prix** : dès 120 € TTC par pièce, devis gratuit pour le reste.',
        '**Urgence** : joignables 7j/7, sans majoration, avec garantie d’un an.',
      ],
    },
    barometre: 'Un mot précis ne va pas sans un chiffre vérifiable : les nôtres sont rattachés à une source que vous pouvez consulter en fin de page. Pour prolonger, deux lectures : [les mites alimentaires et leur origine](/blog/mites-alimentaires-cuisine), [les mites des vêtements et leur prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le mot vous manque pour décrire l’insecte ? Parcourez les photos de notre [outil d’identification](/identifier-nuisible) et dites-nous simplement laquelle lui ressemble le plus.',
    methodes: {
      titre: 'Se débarrasser des mites au Raincy : ce que recouvre vraiment chaque méthode',
      intro: 'Les mêmes termes reviennent dans tous les devis. Voici ce que nous mettons derrière, et dans quel cas nous choisissons l’un plutôt que l’autre.',
      items: [
        { t: '« Tri »', x: 'Ouvrir, regarder, décider. Trois destinations : garder, assainir, jeter. Tant que l’objet nourricier reste dans la pièce, aucune des méthodes suivantes ne tient. Nous le faisons à côté de vous, pour que rien d’utile ne parte à la poubelle.' },
        { t: '« Aspiration »', x: 'Non pas un ménage, mais un travail à l’embout étroit dans les perforations, les charnières et l’envers des tapis, suivi de l’évacuation du sac.' },
        { t: '« Vapeur sèche »', x: 'Sèche, parce qu’elle dépose très peu d’eau. Sa chaleur convient aux étagères, plinthes, sièges et tapis robustes. Une soie ancienne ou un placage fragile en sont exclus.' },
        { t: '« Froid »', x: 'Une congélation tenue dans la durée, réservée aux textiles, en emballage étanche. Pour une fourrure ou un feutre, c’est la voie la plus douce.' },
        { t: '« Insecticide »', x: 'Un produit réglementé, manié par un technicien Certibiocide, posé dans les fissures. Le mot ne devrait jamais rimer avec garde-manger ni avec oreiller.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation au Raincy qui parle clairement',
      items: [
        { t: 'Des explications avant les gestes', x: 'Nous vous disons ce que nous avons identifié, sur quels indices, et ce que nous allons faire.' },
        { t: 'Un devis sans jargon', x: 'Une pièce, une méthode, un prix. Si une ligne vous échappe, nous la réécrivons.' },
        { t: 'Le respect des belles matières', x: 'Boiseries, tapis noués, sièges garnis : la méthode s’adapte à l’objet, et nous signalons celui qu’il vaut mieux confier à un nettoyeur.' },
        { t: 'Des visites aux heures qui vous conviennent', x: 'Soir, samedi, dimanche : le créneau change, pas le tarif.' },
        { t: 'Une attestation lisible', x: 'Votre bailleur, votre syndic ou un contrôleur y trouvent l’espèce, le lieu et le traitement, sans avoir à nous rappeler.' },
        { t: 'Un engagement dans le temps', x: 'La garantie d’un an s’accompagne de conseils écrits pour la cuisine et pour la penderie.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien au Raincy : ce qu’il est utile de noter',
      faire: [
        'Décrire l’**aile** : unie ou en deux couleurs ?',
        'Compter les **papillons** vus en une soirée.',
        'Recopier la **composition** du vêtement troué.',
        'Isoler le paquet douteux dans un **sachet transparent** noué.',
        'Faire la liste des **annexes** : cave, grenier, garage, abri.',
      ],
      eviter: [
        'Appeler « usure » un **trou** entouré de soie.',
        'Étiqueter « sain » un paquet que l’on n’a **pas ouvert**.',
        'Brosser un **manteau atteint** au-dessus du lit.',
        'Fumiger ou vaporiser la **penderie pleine**.',
        'Replacer une **réserve neuve** dans un meuble non contrôlé.',
      ],
      note: 'Le doute porte sur l’espèce ? Une page entière est consacrée à [ce qui distingue la mite de cuisine de celle des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference). Le doute porte sur un anthrène ? Lisez [celle-ci](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Derrière le mot « tarif », trois éléments au Raincy : le nombre de pièces, la présence d’annexes à fouiller, et les objets qui demandent une méthode douce. Nous vous les énumérons avant de donner la somme.',
    garantie: {
      titre: '« Garanti un an » : la définition que nous en donnons au Raincy',
      paras: [
        'Le mot n’a de valeur que s’il est précis. Il commence le jour du traitement et porte sur la pièce traitée. Il ne promet pas qu’aucun papillon ne volera le lendemain : un cocon fermé avant notre venue peut encore s’ouvrir.',
        'Il signifie que, si l’infestation repart au cours des **douze mois**, vous nous écrivez, nous revoyons ensemble les relevés du piège et nous repassons si besoin. Il suppose, de votre côté, des bocaux qui ferment et des lainages propres sous housse. À ces conditions, le mot tient.',
      ],
    },
    pros: {
      titre: 'Mites et professionnels du Raincy : commerces, écoles et cabinets',
      intro: 'Le centre du Raincy est dense en commerces, services et cabinets médicaux. Pour ces lieux, nous travaillons sur [devis professionnel](/professionnels) et en dehors des horaires d’accueil.',
      items: [
        { t: 'Commerçants du marché et épiceries fines', x: 'Vrac, fruits secs, chocolat, thé : nous inspectons les bacs et les réserves, puis nous séparons les lots avec vous avant de traiter les rayonnages.' },
        { t: 'Restaurants, glaciers, pâtissiers', x: 'Poudre d’amandes, cacao, farine : le texte européen n° 852/2004 sur l’hygiène exige une réserve protégée des insectes. Notre attestation décrit le travail accompli.' },
        { t: 'Établissements scolaires', x: 'Cuisine, salle de théâtre, vestiaires : trois lieux où l’une ou l’autre mite peut entrer. Nous planifions le traitement pendant les vacances ou le week-end.' },
        { t: 'Salles d’attente et bureaux', x: 'Un tapis de laine, des fauteuils garnis, un meuble à café : l’inspection est rapide et la salle est rendue pour la reprise des rendez-vous.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites au Raincy : cinq verbes à conjuguer',
      items: [
        { t: 'Transvaser', x: 'Du sachet au bocal, le jour de l’achat, étiquette comprise. Une date écrite à la main vaut tous les pense-bêtes.' },
        { t: 'Tourner', x: 'Le paquet le plus vieux vient devant. Une réserve qui circule ne laisse pas le temps à une génération de se former.' },
        { t: 'Laver', x: 'Écharpe, gilet, couverture : propres et secs avant de rejoindre une housse. La sueur est une invitation.' },
        { t: 'Soulever', x: 'Tapis, coussin de siège, rideau qui touche le sol. Un coup d’aspirateur dessous, plusieurs fois dans l’année.' },
        { t: 'Vider', x: 'La boîte à chapeaux, le coffre du grenier, le carton jamais ouvert. Ce que l’on ne veut plus, on le donne une fois nettoyé.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Raincy (93340) : le mot n’est pas trop fort',
      paras: [
        'Une fourrure en cours de destruction, des larves dans la réserve d’un traiteur, un enfant allergique dans une chambre infestée : employez le mot **urgence** sans gêne, il nous aide à classer les appels. Nous répondons tous les jours, y compris le soir.',
        'Composez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp. Un **exterminateur de mites** vous indique ce qu’il faut mettre à l’abri, annonce le prix et organise le traitement au Raincy, depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'Au Raincy, la **mairie** n’est pas compétente pour des mites chez un particulier. Le mot clé est « responsable » : l’**occupant** pour ses affaires, le **bailleur** pour l’état du logement, le **syndic** pour les communs. Un immeuble insalubre, lui, se signale à la commune.',
  },
}

export default fiche
