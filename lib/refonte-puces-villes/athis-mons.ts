// Puces à Athis-Mons (91200), refonte du 24/12/2026. Fil de la page : une maison à plusieurs niveaux, visitée étage par étage.
// Faits : geo.api (91027), Insee RP 2023 (4 737 maisons, 29,6 % des 16 024 logements, 2 685 résidences principales de 5 pièces ou plus,
// 6 522 ménages installés depuis 10 ans ou plus, 44,2 % de propriétaires, 2 hôtels et 150 chambres), Wikipédia (plateau et coteau,
// altitudes 32 et 92 m, Orge, quartiers). Limitrophes avec page puces : Ablon-sur-Seine, Villeneuve-le-Roi, Vigneux-sur-Seine, Savigny-sur-Orge.
// Écartés : bailleurs et promoteur nommés, projets de pont, surface (8,56 ou 8,61 km²), adresse de l’église Notre-Dame-de-la-Voie.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91027', 'Athis-Mons')
const WIKI_VILLE = wiki('Athis-Mons', 'relief, Orge et Seine, quartiers, pavillons et grands ensembles, communes limitrophes')
const INSEE_ATH = { label: 'Insee, dossier complet, Athis-Mons (91027) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91027' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Le chien dort au rez-de-chaussée, le chat sous les toits, et c’est au premier que l’on se gratte. Dans une maison à étages, les puces ne respectent aucun palier. Voici comment nous visitons un pavillon d’Athis-Mons, du garage aux combles, pour savoir quels niveaux traiter et lesquels laisser tranquilles.',
  societe: {
    titre: 'Société de désinsectisation à Athis-Mons (91200) : des puces cherchées à tous les étages',
    paras: [
      'Athis-Mons est une ville en pente. Le plateau culmine à **92 mètres**, la rive de la Seine se trouve à **32 mètres** (Wikipédia), et entre les deux les rues montent, tournent ou se changent en escaliers. Une partie des habitants vit de la même façon : une marche pour entrer, une volée vers les chambres, une autre vers le sous-sol. L’Insee compte ici **4 737 maisons**, à côté de presque 11 000 appartements.',
      'Un logement sur plusieurs niveaux trompe ses occupants. On est piqué au salon, on traite le salon, et rien ne change parce que l’animal passe ses nuits deux étages plus haut. Ou bien on vide toute la maison par précaution, alors que le grenier n’a jamais vu passer une patte. La bonne réponse se trouve entre ces deux excès : une visite dans l’ordre, un niveau après l’autre, avec une décision prise pour chacun.',
      'C’est le travail de notre **société de désinsectisation**, basée à Saint-Maurice. Les techniciens, titulaires du **Certibiocide**, se déplacent sept jours sur sept, soirées et week-ends inclus. Des photos de chaque étage envoyées par WhatsApp suffisent pour commencer un devis gratuit. Si vos piqûres apparaissent au lit et jamais ailleurs, comparez avec notre page [punaises de lit à Athis-Mons](/punaises-de-lit/athis-mons) avant de déplacer les meubles.',
    ],
  },
  chiffres: [
    { valeur: '2 685', texte: 'résidences principales athégiennes de cinq pièces ou plus, soit 18,1 % du total (Insee, 2023). Le nombre de pièces ne dit rien des insectes, mais il fixe l’ampleur d’une inspection : autant savoir par où commencer.', source: INSEE_ATH },
    { valeur: '43,9 %', texte: 'des ménages d’Athis-Mons vivent dans leur logement depuis dix ans ou davantage. Dans une maison habitée longtemps, l’animal a changé de coin plusieurs fois, et ses anciens lieux de sieste font partie de la visite.', source: INSEE_ATH },
    { valeur: '18 cm', texte: 'c’est la hauteur atteinte par une puce qui saute, pour 33 cm en longueur. Elle peut donc gagner une marche d’escalier, mais c’est surtout le pelage de l’animal qui la transporte d’un étage à l’autre.', source: WIKI_FLEA },
    { valeur: '90 % et 15 à 27 %', texte: 'la première valeur est la part des œufs qu’un aspirateur retire d’une moquette, la seconde celle des larves. La moquette d’un escalier, aspirée chaque semaine, peut donc rester habitée.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Athis-Mons (91200) : maisons du plateau, du coteau et du bord de l’Orge',
    intro: 'Selon la pente, une maison s’ouvre par le haut, par le bas ou par les deux côtés. Cela modifie le trajet de l’animal et l’ordre de notre visite. Les photographies montrent des rues et des paysages de la commune ; aucune n’indique la présence de puces.',
    zones: [
      {
        nom: 'Les pavillons de la rue du Chanoine-Laurent',
        texte: 'Meulière, tuiles, volets bleus : voilà le pavillon tel qu’on l’imagine ici. Devant une maison de ce genre, nous demandons d’abord où se trouve la **porte de l’animal**. Entre-t-il par la cuisine, par le garage, par une fenêtre du premier ? La réponse donne l’étage de départ. Un chat qui rentre par l’arrière et file se coucher dans une chambre d’amis laisse un rez-de-chaussée presque intact. Un chien vieillissant qui ne monte plus fait l’inverse, et la recherche se concentre alors sur le bas.',
        photo: photoVille('athis-mons', 'pavillons-chanoine-laurent.jpg', 'Pavillons de meulière aux toits de tuiles brunes et volets bleus, derrière une haie et des arbres d’alignement', 'La **rue du Chanoine-Laurent** : devant un pavillon à étage, la première question porte sur la porte qu’utilise l’animal.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Chanoine_Laurent_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Le vieil Athis et la rue de la Montagne-d’Athis',
        texte: 'Un mur de moellons d’un côté, un immeuble à balcons de l’autre : le centre mélange les époques. On y rencontre l’appartement sur un seul niveau, mais aussi la maison de village étroite, où chaque pièce occupe un étage. Dans ce second cas, l’escalier devient la pièce la plus empruntée du logement. Nous regardons le dessous des marches, le placard aménagé en dessous et la bande de tapis, quand il y en a une. Trois mètres carrés en apparence, mais tout le monde y passe dix fois par jour.',
        photo: photoVille('athis-mons', 'sente-mur-moellons.jpg', 'Ruelle en pente entre un long mur de moellons couvert de tuiles et un immeuble clair à balcons', 'La **rue de la Montagne-d’Athis** : dans une maison étroite et haute, l’escalier se visite comme une pièce à part entière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Montagne_Athis_-_Athis-Mons_(FR91)_-_2024-04-14_-_3.jpg'),
      },
      {
        nom: 'Le coteau et ses terrains en escalier',
        texte: 'Sur une forte pente, le garage peut se trouver sous le salon et le jardin commencer au niveau du premier étage. L’animal profite de ces **entrées multiples**. Nous vérifions donc deux seuils au lieu d’un, avec leurs paillassons. Dehors, l’ombre portée par un mur de soutènement ou le dessous d’un escalier extérieur conviennent mieux aux jeunes puces que la pelouse ensoleillée, qui les dessèche. Si un chat du voisinage s’y repose, inutile de tout traiter à l’intérieur en lui laissant la place dehors.',
        photo: photoVille('athis-mons', 'escalier-coteau.jpg', 'Allée goudronnée menant à un long escalier de béton, pelouse à l’ombre d’un arbre à gauche et grillage à droite', 'Un **escalier du coteau** : dans une maison en pente, le chien peut avoir deux entrées, et chacune mérite un regard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Montagne_Athis_-_Athis-Mons_(FR91)_-_2024-04-14_-_2.jpg'),
      },
      {
        nom: 'Le Val d’Athis, le long de l’Orge',
        texte: 'Le bras nord de l’Orge parcourt **2,5 kilomètres** dans la commune avant de rejoindre la Seine. Son chemin attire les promeneurs et leurs chiens. Au retour, l’animal traverse l’entrée, se secoue, puis choisit son étage. Une serviette réservée au chien, posée près de la porte et lavée à 60 °C, retient une partie de ce qu’il rapporte. Dans les immeubles voisins de la rivière, un logement au rez-de-chaussée demande une question de plus : y a-t-il des rongeurs en cave ? Ils peuvent, eux aussi, amener des puces.',
        photo: photoVille('athis-mons', 'orge-2015.jpg', 'Rivière calme bordée d’un chemin de promenade, arbres sans feuilles et immeubles clairs sur la rive droite', 'L’**Orge** en fin d’hiver : après la promenade, une serviette près de la porte limite ce que le chien monte à l’étage.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Athis-mons_-_mars_2015_-_rivi%C3%A8re_orge.jpg'),
      },
      {
        nom: 'Mons et la plaine basse',
        texte: 'Vu du ciel, le quartier de Mons s’étire entre la Seine et le plateau, avec des rangées de toits serrés les uns contre les autres. Entre deux maisons mitoyennes, une question se pose vite : les puces traversent-elles le mur ? Leur moyen de transport habituel est un animal, pas la maçonnerie. Un même chat nourri dans deux cuisines explique bien mieux la coïncidence. Parlez-en au voisin avant d’accuser la cloison, puis comparez vos étages : si vous êtes tous deux piqués en bas, il y a sans doute un visiteur commun.',
        photo: photoVille('athis-mons', 'vue-aerienne-mons.jpg', 'Vue aérienne au soleil couchant : boucle de la Seine, quartier de maisons, champs et grands réservoirs blancs', '**Mons vu d’avion**, entre Seine et plateau : d’une maison à l’autre, c’est le chat qui voyage, plus que le mur qui laisse passer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_A%C3%A9rienne_Mons_-_Athis-Mons_%28FR91%29_-_2021-08-25_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À chaque étage son indice : ce que les puces laissent voir dans une maison d’Athis-Mons',
    intro: 'Une maison infestée ne montre pas la même chose en haut et en bas. Au salon, on voit sauter ; sous un lit d’ami, on trouve des grains minuscules que l’on prend pour de la poussière. Ces quatre photos vous serviront pendant votre propre tour des étages.',
    items: [
      {
        nom: 'L’adulte, repéré là où l’on passe',
        texte: 'Il se signale dans les lieux animés : bas de l’escalier, canapé, tapis de l’entrée. Son corps brun foncé, plat sur les flancs, ne dépasse pas **3 mm** et n’a pas d’ailes. Comme il jaillit au passage d’une jambe, on croit que le foyer est là. Or les adultes ne forment qu’environ **5 %** d’une population de puces. La cachette principale se situe peut-être un niveau plus haut, dans la pièce où l’animal reste immobile des heures.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte : vue au bas d’un escalier athégien, elle peut très bien venir de la chambre du dessus.' },
      },
      {
        nom: 'La larve, à l’étage calme',
        texte: 'Elle a besoin de tranquillité et de fibres. Chambre d’amis, bureau sous les toits, palier meublé d’un fauteuil où le chat s’endort : voilà ses adresses probables. Son corps blanc et fin, dépourvu de pattes, disparaît dans l’épaisseur d’un tapis. Les larves pèsent autour de **35 %** de l’ensemble, les œufs environ **50 %**. L’étage le plus silencieux de la maison est donc aussi, parfois, le plus peuplé.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : à chercher dans la pièce où personne ne marche, plutôt que dans l’entrée.' },
      },
      {
        nom: 'Le cocon, au pied des murs et sous les marches',
        texte: 'Il colle à son support et se confond avec la poussière. On en découvre au ras d’une plinthe, dans l’angle d’une marche recouverte ou derrière un meuble qui n’a pas bougé depuis l’emménagement. À l’intérieur, une puce prête à sortir peut patienter jusqu’à **un an** dans un endroit frais. Un sous-sol ou une chambre non chauffée ne sont donc pas des lieux « nettoyés par l’hiver ».',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** contre une plinthe : le même alignement peut se cacher à l’angle des marches.' },
      },
      {
        nom: 'La piqûre, qui donne une heure plus qu’un étage',
        texte: 'De petites marques rouges, proches les unes des autres, au bas des jambes en général. Comme la démangeaison peut arriver après coup, elle ne désigne pas toujours la pièce fautive. Tenez plutôt un relevé : qui est piqué, à quel niveau cette personne a passé la soirée, où l’enfant a joué. En deux ou trois jours, un étage ressort. Si la peau gonfle fortement ou s’infecte, demandez un avis médical.',
        photo: { ...PH_PIQURES, legende: 'Des **boutons de puces** : notez l’étage où vous étiez, pas seulement l’endroit où vous vous êtes gratté.' },
      },
    ],
  },
  local: {
    titre: 'Visite d’un pavillon à Athis-Mons : quatre niveaux, quatre décisions contre les puces',
    paras: [
      '**Sous-sol et garage : on regarde, on ne condamne pas d’avance.** Imaginons une maison type, avec un garage, une buanderie et une cave. Le technicien cherche un vieux panier, une couverture oubliée, un carton éventré, puis des traces de rongeurs. Si le chien n’y descend jamais et que rien n’est trouvé, le niveau peut rester en dehors du traitement. S’il y dort l’été, au frais, la buanderie passe en tête de liste. Des crottes ou des papiers grignotés orientent vers une autre question, celle des [souris à Athis-Mons](/souris/athis-mons).',
      '**Rez-de-chaussée : on suit les pattes.** Entrée, cuisine, salon, baie vitrée. Nous demandons de montrer, sans réfléchir, les trois endroits où l’animal s’allonge : la réponse vient plus vite que la théorie. Le canapé se retourne, les coussins s’ouvrent, le tapis se soulève à un angle. Sur un parquet, les joints peuvent retenir des œufs ; sur un carrelage, c’est le bord du meuble bas qui compte. Au bout de ce tour, on sait si le rez-de-chaussée est un lieu de vie des puces ou un simple couloir.',
      '**Escalier et premier étage : on marche lentement.** Chaque marche garnie de moquette offre un angle où l’aspirateur passe mal. Sur le palier, nous ouvrons toutes les portes, chambres d’enfants et salle de bains comprises. Un lit d’adulte avec un chat au pied n’appelle pas le même travail qu’une chambre dont la porte reste fermée. C’est à cet étage que l’erreur est facile : on traite les lits par réflexe, alors que le foyer se trouve sur la descente de lit.',
      '**Combles et dernier niveau : on n’oublie pas le chat.** Un grenier aménagé, chaud en été, avec un vieux matelas ou une pile de couvertures, a tout pour lui plaire. S’il y monte, on y monte aussi, avec une lampe. S’il n’y a pas accès, on vérifie seulement l’absence de passage d’un animal sauvage ou d’un rongeur. À la fin, chaque étage reçoit une réponse claire : à traiter, à aspirer simplement, ou à laisser fermé. Cette carte de la maison sert aussi à votre ménage des deux semaines suivantes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Athis-Mons (91200) : l’ordre des opérations dans une maison à étages',
    etapes: [
      { t: 'Dessiner la maison', x: 'Un croquis au dos d’une enveloppe fait l’affaire : niveaux, type de sol, lieu de repos de l’animal, pièces où l’on se fait piquer. Photographiez-le et envoyez-le par WhatsApp au **07 68 07 72 19**. Une maison est chiffrée sur devis gratuit ; pour un appartement, les prix partent de **120 € TTC**. Voir les [tarifs du traitement des puces](/tarifs/puces).' },
      { t: 'Parcourir les niveaux', x: 'Lampe en main, le technicien passe des sols aux plinthes, puis aux textiles, étage par étage. Il vous interroge en chemin : depuis quand avez-vous cet animal, une pièce a-t-elle été fermée, un meuble est-il arrivé récemment ? Un accès libre aux placards sous l’escalier et au garage lui évite de laisser une zone sans réponse.' },
      { t: 'Traiter ce qui doit l’être', x: 'Aux niveaux concernés, l’**insecticide professionnel** est posé sur les sols, les bas de murs et les tissus compatibles, avec un **régulateur de croissance** contre les stades immatures. La **vapeur sèche** s’occupe du canapé, d’un matelas ou d’un fauteuil. Le vétérinaire suit l’animal en parallèle ; nous n’appliquons rien sur lui.' },
      { t: 'Remonter l’aspirateur', x: 'Avec plusieurs étages, l’appareil reste facilement en bas. Prévoyez au contraire de passer chaque niveau traité, chaque jour ou un jour sur deux, pendant deux semaines : c’est la période où des puces achèvent de sortir. Un second passage a lieu si besoin, et la garantie court sur un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Athis-Mons (91200) : cinq maisons types, cinq plans de traitement',
    cas: [
      { t: 'Maison type n° 1 : tout se passe en bas', x: 'Un vieux labrador qui ne monte plus, un salon avec tapis, des chambres à l’étage sans animal. Les piqûres touchent la famille devant la télévision. Notre plan : rez-de-chaussée complet, canapé compris, et simple contrôle des premières marches et du palier. L’étage serait aspiré par les occupants, sans produit si l’examen ne révèle rien.' },
      { t: 'Maison type n° 2 : le chat vit sous les toits', x: 'Un bureau mansardé, un plaid sur le radiateur, une litière sur le palier. En bas, quelques puces à peine. On serait tenté de traiter le salon, puisque c’est là qu’on les a vues. L’ordre s’inverse : combles d’abord, escalier ensuite, puis les lieux de passage. Le plaid part en machine à 60 °C.' },
      { t: 'Maison type n° 3 : le garage transformé en chambre', x: 'Un adolescent s’y est installé, sur une moquette posée à même la dalle. La pièce servait auparavant de coin au chien. Piqûres dès les premières nuits, alors que le reste de la maison est calme. Le traitement se concentre sur ce niveau et sur la porte qui le relie à l’escalier, avec un regard sur l’ancien panier rangé dans un coin.' },
      { t: 'Maison type n° 4 : deux ménages, un escalier', x: 'Les parents occupent le bas, leur fille et son chien le haut. Chacun fait le ménage chez soi, personne ne nettoie les marches. Nous proposerions une seule date pour les deux niveaux et pour l’escalier : traiter le haut en mars et le bas en avril laisserait à l’animal le temps de tout redistribuer.' },
      { t: 'Maison type n° 5 : aucun animal, premier étage seulement', x: 'Les occupants viennent d’acheter. L’ancien propriétaire avait des chats, qui dormaient dans la chambre du fond. Moquette en place, plinthes d’origine, piqûres à chaque passage. La pièce est traitée en entier, les pièces du même palier sont inspectées. Retirer la moquette peut se discuter ensuite, une fois le problème réglé, pas en la traînant dans l’escalier.' },
    ],
  },
  quiPaie: {
    titre: 'Maison, étage loué, appartement : qui finance le traitement des puces à Athis-Mons ?',
    paras: [
      'Chez soi, en maison, la question est vite réglée. Les **44,2 %** de ménages propriétaires de la commune (Insee) commandent et financent eux-mêmes le traitement, sauf désaccord avec un vendeur. Sur ce dernier point, restons prudents : des puces découvertes après l’achat ne suffisent pas à démontrer une faute. Rassemblez les photos, les dates et vos échanges, puis demandez conseil au notaire ou à l’ADIL avant toute réclamation.',
      'Pour une maison ou un étage pris en location, le point de départ est la loi du 6 juillet 1989, qui impose au bailleur un logement décent et exempt d’infestation d’espèces nuisibles et parasites. Si les puces étaient là avant vous, signalez-le par écrit dès les premiers jours. Si elles sont venues avec votre animal, la dépense vous reviendra plus logiquement. Entre les deux, il y a la discussion, et elle se passe mieux avec une photo de la chambre qu’avec un souvenir.',
      'Dans les immeubles du Noyer-Renard, d’Ozonville ou du centre, un troisième acteur intervient. Quand un escalier, une cave ou un local commun est en cause, le syndic ou le bailleur organise le traitement, et la désinsectisation des parties communes entre dans les charges récupérables. Votre appartement et le couloir ne relèvent donc pas toujours de la même facture. Un conciliateur de justice peut aider si les échanges s’enlisent.',
    ],
  },
  faq: [
    { q: 'Doit-on traiter toute la maison si les puces ne sont vues qu’au rez-de-chaussée ?', a: 'Non, pas systématiquement. On inspecte tous les niveaux où l’animal peut aller, puis on traite ceux où l’on trouve des indices ou un lieu de repos. Un étage inaccessible à l’animal peut se contenter d’un bon passage d’aspirateur.' },
    { q: 'Les puces montent-elles toutes seules les escaliers d’un pavillon ?', a: 'Elles le peuvent par petits bonds, puisqu’elles sautent jusqu’à 18 cm de haut, mais ce n’est pas leur façon normale de coloniser un étage. Le chat ou le chien les transporte, et surtout il sème des œufs là où il se couche. Suivez l’animal, pas les marches.' },
    { q: 'Notre maison d’Athis-Mons a deux entrées, une en haut et une en bas : laquelle surveiller ?', a: 'Les deux, avec une attention pour celle que l’animal choisit par temps de pluie, car il s’y arrête et s’y secoue. Lavez les deux paillassons textiles, aspirez derrière les portes et regardez si un chat extérieur utilise le même passage.' },
    { q: 'Combien prend-on pour débarrasser une maison de ses puces ?', a: 'Le total dépend du nombre de niveaux à traiter, de la surface et des textiles, c’est pourquoi une maison fait l’objet d’un devis gratuit. Le seul repère fixe concerne l’appartement, **dès 120 € TTC**. Envoyez une photo par étage, elle remplace un long discours.' },
    { q: 'Que faire du tapis d’escalier avant la visite ?', a: 'Laissez-le en place. Aspirez chaque marche avec le petit embout, avec soin dans l’angle, puis sortez le sac. Le technicien dira s’il peut être traité ou s’il vaut mieux le remplacer. Arraché à sec, il ferait pleuvoir la poussière sur tout l’étage du dessous.' },
    { q: 'Le grenier n’est jamais ouvert : peut-il quand même abriter des puces ?', a: 'C’est possible si un rongeur, une fouine ou un chat s’y est glissé. Cherchez des crottes, un nid ou une odeur forte, sans remuer l’isolant. En l’absence d’animal et de passage, un grenier fermé n’est pas la première piste.' },
    { q: 'Les chambres des enfants sont au premier, le chien reste en bas : sont-elles concernées ?', a: 'Peut-être un peu, par les chaussettes, un doudou posé dans le panier ou une couverture qui voyage. Faites le test des chaussettes blanches à cet étage. S’il est négatif et que personne n’est piqué là-haut, l’inspection confirmera et l’on évitera d’y appliquer un produit.' },
    { q: 'Je loue l’étage d’une maison près de l’Orge, le propriétaire habite dessous avec deux chats : qui prévient-on ?', a: 'Le propriétaire, tout de suite et par écrit. Dans cette configuration, ses animaux et l’escalier commun sont des pistes sérieuses, mais il faut les vérifier. Proposez une visite unique des deux niveaux ; un traitement limité au vôtre risquerait de laisser la source intacte.' },
    { q: 'Où installer le chat pendant l’intervention dans une maison à plusieurs niveaux ?', a: 'Hors de la maison de préférence, dans sa caisse, chez quelqu’un que vous aurez averti. L’enfermer « à l’étage qui n’est pas traité » complique le travail si le technicien doit y monter. Il revient quand les sols sont secs et que l’on vous a donné le feu vert.' },
    { q: 'Au Noyer-Renard, notre appartement est sur un seul niveau : votre méthode change-t-elle ?', a: 'Le principe reste identique, le parcours est plus court. Au lieu des étages, on suit les pièces, puis on demande si la cave ou le palier peuvent jouer un rôle. En immeuble, un voisin touché ou un chat qui circule dans l’escalier compte autant que votre propre canapé.' },
    { q: 'La buanderie du sous-sol peut-elle recontaminer le linge propre ?', a: 'Oui, si l’animal y dort ou si le panier de linge sale est posé au sol. Séparez le sale du propre, transportez les deux dans des sacs fermés et lavez à 60 °C ce qui a servi de couchage. Aspirez aussi derrière la machine, là où s’accumulent les fibres.' },
    { q: 'Mon aspirateur robot peut-il s’occuper des étages après le traitement ?', a: 'Il peut aider entre deux passages, sans suffire : il ne monte pas l’escalier et passe mal contre les plinthes. Reprenez à la main les bords, les marches et le dessous des meubles. Videz son petit bac dehors à chaque fois.' },
    { q: 'Est-ce que l’animal attrape des puces au bord de la Seine et de l’Orge ?', a: 'Il en attrape au contact d’autres animaux ou dans un endroit ombragé où l’un d’eux s’est reposé, pas à cause de l’eau. Une promenade au soleil sur un chemin dégagé présente peu d’intérêt pour les jeunes puces. L’avis du vétérinaire sur la protection vaut toute l’année.' },
    { q: 'Une bombe par étage, est-ce que cela remplace un traitement anti-puces professionnel ?', a: 'Non. L’université du Kentucky déconseille les fumigènes pour les puces. Multiplier les étages multiplie surtout le produit dans l’air, tandis que les stades cachés sous les meubles et au fond des tapis restent à l’abri. Gardez vos forces pour l’aspirateur et le vétérinaire.' },
    { q: 'Au bout de combien de jours peut-on relaver les sols de la maison ?', a: 'Le technicien vous le dit avant de partir, selon les surfaces. Retenez l’idée générale : l’aspirateur oui, tous les jours ou un jour sur deux ; la serpillière détrempée sur les zones traitées, non tant qu’il ne vous a pas donné son accord.' },
    { q: 'Le petit dernier rampe au rez-de-chaussée, y a-t-il un risque avec les puces elles-mêmes ?', a: 'Les piqûres sont le désagrément principal. Un ténia, Dipylidium caninum, peut dans de rares cas passer à l’enfant qui avale une puce ; chez l’animal, c’est le vétérinaire qui le recherche. Pour l’enfant, parlez-en au médecin au moindre doute, et tenez-le éloigné du panier.' },
    { q: 'Il reste des puces à un seul étage dix jours après votre visite : dois-je m’alarmer ?', a: 'Pas encore. Pendant environ deux semaines, des adultes quittent les derniers cocons, et l’étage le plus calme peut se vider plus tard que les autres. Marchez-y et aspirez-y chaque jour. Passé quatre semaines d’activité, appelez-nous pour décider d’un nouveau passage.' },
    { q: 'Nous vendons la maison : faut-il parler d’un ancien traitement contre les puces ?', a: 'La transparence évite des ennuis. Conservez l’attestation, qui montre la date et l’adresse de l’intervention, et posez la question au notaire. Si une pièce a servi longtemps aux animaux, aspirez-la à fond avant de rendre les clés, car un logement vide peut retarder la sortie des dernières puces.' },
    { q: 'Traitez-vous les puces dans les hôtels et commerces proches de la RN7 ?', a: 'Oui, sur devis : chambres d’hôtel, réserves, bureaux à l’étage d’un magasin. Dites-nous comment les niveaux communiquent et à quelles heures les lieux sont libres. L’attestation est remise à l’exploitant ou au gérant.' },
    { q: 'Quelles villes voisines d’Athis-Mons ont leur propre page sur les puces ?', a: 'Quatre communes limitrophes : [Savigny-sur-Orge](/puces/savigny-sur-orge) au sud-ouest, [Vigneux-sur-Seine](/puces/vigneux-sur-seine) sur l’autre rive, [Ablon-sur-Seine](/puces/ablon-sur-seine) et [Villeneuve-le-Roi](/puces/villeneuve-le-roi) au nord. Juvisy-sur-Orge, Draveil et Paray-Vieille-Poste sont également desservies. L’ensemble du département figure sur la page [puces dans l’Essonne](/puces/essonne).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_ATH, WIKI_VILLE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces dans une maison à étages d’Athis-Mons (91200) : le plan en sept repères',
      points: [
        '**Suivre l’animal, niveau par niveau** : il désigne les étages à traiter mieux que les piqûres.',
        '**Trois réponses possibles pour chaque étage** : traiter, aspirer, laisser fermé.',
        '**L’escalier compte pour une pièce**, surtout s’il est recouvert de moquette.',
        '**Maison sur devis gratuit**, appartement dès 120 € TTC.',
        '**Une seule date** pour tous les niveaux concernés, et le vétérinaire à la même période.',
        '**Deux semaines d’aspirateur** après le passage, en haut comme en bas.',
        '**Garantie 1 an**, 7 jours sur 7, techniciens Certibiocide.',
      ],
    },
    barometre: 'Altitudes et quartiers viennent de l’article Wikipédia sur Athis-Mons, logements et ménages du recensement de l’Insee, biologie de l’insecte d’organismes universitaires. Aucune de ces données ne mesure des puces par étage ni par quartier. Pour comprendre les délais, voyez [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Avant de parler d’urgence, un doute à lever : un insecte trouvé au grenier n’est pas forcément une puce. Comparez-le sur [identifier un nuisible](/identifier-nuisible), puis seulement videz les étages. Notre page [désinsectisation des puces](/services/puces) décrit la méthode commune à tous les logements.',
    methodes: {
      titre: 'Élimination des puces à Athis-Mons : quel moyen à quel étage ?',
      intro: 'Tout n’est pas utile partout. Un garage bétonné, un salon à tapis et une chambre sous les toits demandent des gestes différents, même si le traitement forme un tout.',
      items: [
        { t: 'Au garage : trier avant de traiter', x: 'Vieilles couvertures et cartons où un animal a dormi s’en vont en sac fermé. Sur une dalle nue, balayage humide et aspiration font déjà une bonne part du travail ; le produit se décide après inspection.' },
        { t: 'Au salon : le traitement complet', x: 'Tapis, bas de canapé, plinthes et joints reçoivent l’insecticide et le régulateur de croissance. C’est l’étage où adultes et stades cachés cohabitent le plus visiblement.' },
        { t: 'Sur les marches : l’embout étroit', x: 'L’aspiration minutieuse des angles précède l’application. Marche par marche, de haut en bas, pour que la poussière ne retombe pas sur une zone propre.' },
        { t: 'Dans les chambres : vapeur et lessive', x: 'La vapeur sèche convient au matelas et à la tête de lit en tissu ; draps, couvertures et jeté de lit vont à 60 °C. Le sol est traité quand l’animal y vient.' },
        { t: 'Sous les toits : la lampe d’abord', x: 'On y cherche un couchage improvisé, un passage d’animal, une moquette ancienne. Sans indice, aucune raison d’y pulvériser quoi que ce soit.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation face à une maison d’Athis-Mons : six façons de faire',
      items: [
        { t: 'Visiter avant d’appliquer', x: 'L’inspection passe avant le produit : on repère d’abord les niveaux concernés, puis on traite.' },
        { t: 'Laisser tranquille ce qui peut l’être', x: 'Une chambre sans animal, sans piqûre et sans indice n’a pas à être traitée pour faire nombre.' },
        { t: 'Chercher la cause hors du salon', x: 'Rongeur au sous-sol, chat étranger sur la terrasse, moquette de l’ancien propriétaire : la piste peut se trouver à l’autre bout de la maison.' },
        { t: 'S’adapter à vos horaires', x: 'Une famille se réunit en fin de journée ou le samedi. Nos rendez-vous ont lieu aussi à ces moments-là.' },
        { t: 'Faire appliquer par des certifiés', x: 'Le Certibiocide est exigé pour l’emploi des biocides professionnels ; nos techniciens l’ont et expliquent les précautions à la maisonnée.' },
        { t: 'Remettre un document', x: 'L’attestation d’intervention trouve sa place dans le dossier de la maison, à côté des factures de chaudière et de toiture.' },
      ],
    },
    attente: {
      titre: 'Préparer chaque étage à Athis-Mons avant la venue du technicien',
      faire: [
        '**Au sous-sol** : dégager un chemin jusqu’au fond et sortir les couvertures oubliées.',
        '**Au rez-de-chaussée** : rouler les petits tapis sur place et décaler le canapé du mur.',
        '**Dans l’escalier** : vider le placard et aspirer les angles.',
        '**Aux chambres** : tout enlever du sol et sous les lits.',
        '**Partout** : ouvrir les portes intérieures et noter les pièces à piqûres.',
      ],
      eviter: [
        '**Descendre un matelas** à la cave pour « l’isoler ».',
        '**Changer l’animal d’étage** d’une nuit à l’autre.',
        '**Secouer un plaid** par-dessus la rampe.',
        '**Traiter une pièce soi-même** la veille de notre passage.',
        '**Oublier la porte du garage** ouverte aux chats du voisinage.',
      ],
      note: 'Pas besoin de déménager les armoires pleines. Un accès aux bas de murs, aux tapis et aux lieux de repos de l’animal suffit au technicien. Pour aller plus loin entre-temps, lisez [notre dossier sur les puces](/blog/puces-tout-savoir).',
    },
    tarifsIntro: 'Pour une maison d’Athis-Mons, le devis dépend du nombre de niveaux à traiter, de la surface de chacun, de l’escalier et des textiles. Il est gratuit et se prépare avec une photo par étage. Pour un appartement, les prix commencent à 120 € TTC.',
    garantie: {
      titre: 'Garantie 1 an sur les puces à Athis-Mons : comment surveiller une maison entière ?',
      paras: [
        'Après le traitement, gardez le croquis de la maison et cochez-le une fois par semaine. Un tour en chaussettes blanches à chaque niveau prend quelques minutes. Les premières semaines, quelques points bruns sur le tissu n’ont rien d’inquiétant : ce sont des puces sorties de cocons plus anciens que notre visite.',
        'La garantie d’un an ouvre droit à un nouveau passage si besoin. Quand vous nous rappelez, indiquez l’étage, la date et ce qui a changé : le chien a repris l’habitude de monter, un chaton est arrivé, une chambre fermée vient d’être rouverte. Avec cette information, nous reprenons au bon niveau au lieu de tout recommencer.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et copropriétés d’Athis-Mons : quand les puces concernent plusieurs niveaux',
      intro: 'L’Insee recense **2 hôtels** et **150 chambres** dans la commune. Pour un immeuble ou un établissement, l’étage est aussi la meilleure façon de classer les signalements : il fait apparaître une logique que la date seule ne montre pas.',
      items: [
        { t: 'Hôteliers', x: 'Indiquez la chambre signalée, celle du dessus, celle du dessous et la présence éventuelle d’un animal pendant le séjour. L’inspection décide des chambres à traiter ; les autres continuent d’accueillir des clients.' },
        { t: 'Copropriétés', x: 'Reportez les plaintes sur un plan de la cage d’escalier. Deux logements superposés ne racontent pas la même histoire que deux logements éloignés, reliés seulement par les caves.' },
        { t: 'Bureaux', x: 'Moquette au premier, réserve en bas : nous regardons par où un rongeur ou un animal a pu entrer, et nous convenons d’une heure où les plateaux sont vides.' },
        { t: 'Foyers et Ehpad', x: 'Les visites avec un animal de compagnie se notent, avec le salon ou la chambre où il est resté. Le traitement est organisé avec la direction, qui prévoit où installer les résidents le temps nécessaire.' },
      ],
    },
    prevention: {
      titre: 'Garder les puces hors des étages à Athis-Mons : cinq habitudes de maison',
      items: [
        { t: 'Un couchage par animal, à un seul niveau', x: 'Plus l’animal change de lit, plus les œufs se dispersent. Une housse lavable, toujours au même endroit, se surveille en trente secondes.' },
        { t: 'Un aspirateur en haut, un en bas', x: 'Ou au moins un appareil léger que l’on accepte de monter. Un étage qui dépend du courage du samedi finit par être oublié.' },
        { t: 'Le dessous d’escalier rangé', x: 'Panier de secours, vieux manteaux, sacs de croquettes : ce recoin sombre plaît aux chats. Des boîtes fermées le rendent moins confortable.' },
        { t: 'Les accès extérieurs vérifiés', x: 'Soupirail, porte de garage, chatière : si votre chat entre par là, un autre peut le faire. Il en va de même pour une souris.' },
        { t: 'Le carnet du vétérinaire à jour', x: 'La protection de tous les animaux de la maison, choisie avec lui, évite de remettre en route tout ce que l’on vient d’arrêter.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Athis-Mons (91200) : tous les étages sont touchés ce soir',
      paras: [
        'Quand on ne sait plus où dormir, commencez par choisir un refuge : la pièce la moins piquante, de préférence sans tapis ni animal. Aspirez-la, mettez des draps propres, fermez la porte. Puis écrivez-nous en indiquant l’**urgence**, le nombre de niveaux et l’âge des occupants. Nous fixons un rendez-vous selon les disponibilités, y compris en soirée ou le dimanche.',
        'Un appel ou un message au **07 68 07 72 19** suffit. L’**exterminateur** qui se déplace apporte produits, pulvérisateur et vapeur. Si la rue est curieuse, demandez un véhicule sans marquage. De votre côté, l’unique devoir du soir : ne pas répartir le problème en faisant dormir le chien dans la seule chambre épargnée.',
      ],
    },
    mairieNote: 'À Athis-Mons, la mairie n’a pas la charge des puces à l’intérieur d’une maison ou d’un appartement. Adressez-vous à elle pour un chat ou un chien errant repéré sur la voie publique, et à votre syndic ou bailleur pour les parties communes d’un immeuble.',
  },
}

export default fiche
