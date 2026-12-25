// Mites à Asnières-sur-Seine (25/12/2026). Angle : les animaux de la maison. Croquettes, graines, litière, plumes, cuir : leurs réserves nourrissent aussi les mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/asnieres-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92004', 'Asnières-sur-Seine')
const WIKI_VILLE = wiki('Asnières-sur-Seine', 'toponymie, quartiers, demi-sous-sols, cité-jardin, Hauts d’Asnières')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le sac de croquettes, les graines de la perruche, le panier garni de laine : à Asnières-sur-Seine, les mites peuvent manger à la table de vos animaux avant de passer à la vôtre. Une photo du papillon ou de la larve nous permet de nommer l’espèce, puis notre technicien traite le foyer sans oublier la gamelle.',
  societe: {
    titre: 'Société de désinsectisation à Asnières-sur-Seine (92600) : quand les mites suivent l’animal de la maison',
    paras: [
      'Une ville qui possède un **cimetière des Chiens** et dont le nom évoquerait des élevages d’**ânes** porteurs de sacs de farine (Wikipédia) mérite une page sur les mites et les bêtes. Car l’animal domestique est le grand absent des conseils habituels. On vide le placard à farine, on oublie le bac à croquettes. Or l’université du Kentucky range les aliments pour animaux et les graines pour oiseaux parmi les denrées attaquées.',
      'La **mite alimentaire** s’installe dans ces réserves. La **mite des vêtements**, elle, s’intéresse au plaid du panier, au cuir d’une vieille selle, aux plumes d’un coussin. Même un foyer sans animal est concerné par les deux espèces, avec d’autres sources : semoule, chocolat, manteau, tapis. Notre **société de désinsectisation** passe en revue l’ensemble avant de choisir un traitement.',
      'Nous nous déplaçons depuis **Saint-Maurice**, chaque jour de la semaine, avec des techniciens **Certibiocide**. Signalez toujours la présence d’un chat, d’un chien, d’un oiseau ou d’un aquarium : cela oriente la méthode. Et si votre compagnon se gratte, la mite n’y est pour rien ; notre page [puces à Asnières-sur-Seine](/puces/asnieres-sur-seine) sera plus utile.',
    ],
  },
  chiffres: [
    { valeur: '93 941', texte: 'habitants sur 4,82 km² à Asnières-sur-Seine, soit 19 485 au km² : dans des logements serrés, la réserve de l’animal voisine avec celle de la famille.', source: GEO },
    { valeur: '1934', texte: 'l’année de construction des immeubles en brique de la cité-jardin asniéroise, d’après Wikipédia : des bâtiments anciens, avec leurs fentes et leurs caves.', source: WIKI_VILLE },
    { valeur: '2 à 14 jours', texte: 'pour l’éclosion des œufs de la mite alimentaire : un sac de graines laissé ouvert pendant des vacances peut être envahi au retour.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la longueur d’une mite des vêtements : elle disparaît sans peine dans le pelage d’un plaid ou d’un tapis.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Asnières-sur-Seine : où dort la réserve de l’animal, quartier par quartier',
    intro: 'La ville est plate, dense, et mêle **maisons de ville, pavillons et immeubles**. La première question du technicien est donc très simple : où rangez-vous les sacs que vous n’ouvrez pas chaque jour ? La réponse diffère selon que l’on habite un quai, une cité-jardin ou une rue de Bécon.',
    zones: [
      {
        nom: 'Les quais et l’ancienne île Robinson',
        texte: 'Près du fleuve, des immeubles reposent sur des **demi-sous-sols** pris dans d’anciens remblais. Un local bas et sombre paraît commode pour un grand sac de litière, de graines ou de croquettes. S’il reste entamé, la **mite alimentaire** peut s’y reproduire loin des regards, puis ses papillons remontent par l’escalier. Nous examinons ce niveau avant la cuisine, avec un traitement des fentes et du bas des portes si des cocons s’y trouvent.',
        photo: photoVille('asnieres-sur-seine', 'parc-robinson-kiosque.jpg', 'Kiosque à musique octogonal sous de grands platanes, bancs et allées de terre battue au parc de l’Île-Robinson à Asnières-sur-Seine', 'Le **parc de l’Île-Robinson** : dans les immeubles proches de la Seine, un sac de croquettes au demi-sous-sol peut nourrir des mites.', 'G.Garitan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:KioSque_parc_Robinson_1509502.jpg'),
      },
      {
        nom: 'La Mairie, le château et Voyer-d’Argenson',
        texte: 'Aux abords du **château d’Asnières**, secteur protégé, l’habitat ancien peut conserver des tapis, des fauteuils et des objets en cuir. Un chien qui dort toujours sur le même tapis protège, sans le vouloir, le centre de ce tapis : les larves de **mite des vêtements** préfèrent les coins où rien ne bouge. Elles s’installent sous le meuble voisin, là où poils et fibres s’accumulent. L’aspiration de cette bande est notre premier geste.',
        photo: photoVille('asnieres-sur-seine', 'chateau.jpg', 'Le château d’Asnières, façade classique du XVIIIe siècle', 'Le **château d’Asnières** : dans un intérieur ancien, les mites textiles se cachent au bord du tapis, pas là où l’animal se couche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Asni%C3%A8res_-_Asni%C3%A8res-sur-Seine_(FR92)_-_2022-10-22_-_2.jpg'),
      },
      {
        nom: 'Les Grésillons et la cité-jardin',
        texte: 'De la **brique**, des pelouses, des arbres entre les immeubles : un cadre où des oiseaux peuvent nicher contre un mur ou dans une aération. Un nid abandonné garde ses plumes, et les larves de la mite des vêtements s’en nourrissent. Si vos pulls sont troués et qu’un nid vide se trouve à la hauteur de votre fenêtre, dites-le. Quand il touche la façade commune, le bailleur ou le gestionnaire doit être associé à son retrait.',
        photo: photoVille('asnieres-sur-seine', 'cite-gresillons-allee.jpg', 'Allée intérieure de la cité-jardin des Grésillons, immeubles de brique et pelouses', 'La **cité-jardin des Grésillons** : un nid vide en façade peut être une source de mites des vêtements.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_jardins_des_Gr%C3%A9sillons_int%C3%A9rieur.jpg'),
      },
      {
        nom: 'Alma, les Philosophes et le boulevard Voltaire',
        texte: 'Au cœur historique, on trouve des commerces au pied des immeubles et des appartements où un même placard peut servir à plusieurs choses. Friandises pour chien, millet et biscuits peuvent alors partager une étagère. Une larve ne fait pas la différence : elle perce un sachet mince et passe au suivant. Nous séparons les deux réserves dès la visite, denrées humaines d’un côté, animales de l’autre, afin de savoir laquelle a contaminé l’autre.',
        photo: photoVille('asnieres-sur-seine', 'boulevard-voltaire.jpg', 'Immeubles et commerces le long du boulevard Voltaire à Asnières-sur-Seine', 'Le **boulevard Voltaire** : friandises animales et biscuits rangés ensemble facilitent le passage des mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Voltaire_-_Asni%C3%A8res-sur-Seine_(FR92)_-_2024-04-06_-_1.jpg'),
      },
      {
        nom: 'Bécon-Flachat et Champs-Magenta',
        texte: 'Le sud de la ville, vers la **gare de Bécon-les-Bruyères**, est le plus anciennement bâti. Certaines maisons y ont un jardinet, une buanderie, un appentis. Une cage de rongeur, une volière ou une mangeoire suppose foin, graines et épis de millet, tous intéressants pour la pyrale. Le technicien vérifie le fond des seaux, l’envers des couvercles et la tringle du rideau voisin, où les larves montent parfois se transformer.',
        photo: photoVille('asnieres-sur-seine', 'gare-de-becon.jpg', 'Le bâtiment voyageurs de la gare de Bécon-les-Bruyères', 'La **gare de Bécon-les-Bruyères** : dans les maisons du quartier, buanderie et appentis font partie de l’inspection.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_B%C3%A9con-les-Bruy%C3%A8res_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Gamelle ou garde-robe ? Identifier vos mites à Asnières-sur-Seine',
    intro: 'Un papillon posé près de la cage à oiseaux et un autre blotti dans la couverture du chat n’appartiennent pas à la même espèce. Le support vous donne une première piste, la couleur la confirme. Voici de quoi comparer.',
    items: [
      {
        nom: 'Près des graines : la mite alimentaire',
        texte: 'Ailes **gris clair** à l’avant, **rousses et métalliques** à l’arrière : ce contraste est son meilleur signe distinctif. Elle naît dans les graines de tournesol, le millet, les croquettes, mais aussi dans les noix ou la semoule. L’animal ne risque pas d’être piqué, elle n’a rien d’un parasite.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : près d’une cage ou d’un bac à croquettes, ses deux couleurs la trahissent.' },
      },
      {
        nom: 'Au fond du bac : un adulte mort',
        texte: 'Videz le bac sur une feuille claire. Un papillon sec, des grains **collés par des fils**, une chenille **blanc rosé** : ces trois éléments réunis signent l’infestation. Un adulte seul peut être tombé là par hasard. Dans le premier cas, l’aliment est perdu et le bac doit être nettoyé dans ses moindres rainures.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, comme on peut en découvrir au fond d’un seau de graines.' },
      },
      {
        nom: 'Dans le plaid : la mite des vêtements',
        texte: 'Un reflet **blond**, une fuite rapide vers la couture : l’adulte n’aime pas être découvert. Il vit sans manger, le temps de se reproduire, et laisse **40 à 50 œufs** sur une matière animale. Le plaid en laine que l’on secoue tous les matins l’attire peu ; celui qui attend dans un placard le retour des froids lui convient mieux.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclair doré dans une couverture de laine peu utilisée.' },
      },
      {
        nom: 'Sur le tissu : trou de mite ou coup de dent ?',
        texte: 'Un chiot arrache, un chat tire des fils. Une larve, elle, **rase** puis perce, sans déchirer. Elle abandonne des **fuseaux de soie** et de minuscules crottes assorties à la couleur de la laine. Si le trou se trouve sous un col ou dans un revers, votre animal est innocent.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de larves de mites** : une fibre coupée net, sans trace d’arrachement.' },
      },
    ],
  },
  local: {
    titre: 'Croquettes, graines, plumes : le circuit possible des mites dans un foyer asniérois',
    paras: [
      'Un **grand sac** est économique, mais il reste ouvert longtemps. Pour une femelle de mite alimentaire, c’est une nourriture abondante et peu dérangée. Elle y dépose de **100 à 300 œufs**. Les larves mangent au milieu des grains, hors de vue, et ne sortent qu’une fois prêtes à se métamorphoser. Le propriétaire de l’animal ne voit donc rien avant les premiers cocons au plafond.',
      'Vient ensuite la **redistribution**. La pelle passe du sac à la gamelle, la gamelle voyage de la cuisine au balcon, quelques graines roulent sous le réfrigérateur. Chaque reste peut entretenir une petite population. C’est la raison pour laquelle jeter le sac n’arrête pas toujours les vols : il faut retrouver aussi les miettes tombées sous le meuble, derrière la cage ou dans le panier de transport.',
      'Côté **textile**, la logique est celle de la fourrure et de la plume. Poils accumulés sous une commode, coussin garni, vieux harnais de cuir, chapeau en feutre : la larve de la mite des vêtements digère ces matières. Elle a besoin de calme plus que d’abondance. Un panier lavé chaque semaine présente peu d’intérêt, le coussin d’un animal disparu, gardé par affection dans un placard, en présente bien davantage.',
      'Enfin, la **température**. Une pièce maintenue tiède pour un oiseau ou un reptile convient très bien à la pyrale, dont les adultes apparaissent autour de **20 °C**. Le cycle le plus court rapporté est de **25 jours**. Il n’est pas question de refroidir la pièce de votre animal ; on agit sur la réserve, les fentes et la fermeture des récipients.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Asnières-sur-Seine (92600) : une visite pensée avec vos animaux',
    etapes: [
      { t: 'Le premier échange', x: 'Une photo de l’insecte, la liste des animaux présents et l’emplacement des sacs : voilà ce qu’il nous faut. Nous annonçons un prix **dès 120 € TTC** pour une cuisine ou une penderie. Un logement entier ou un local commercial relève d’un devis gratuit ; les repères figurent sur la page [tarifs des mites](/tarifs/mites).' },
      { t: 'L’inspection des deux réserves', x: 'Nourriture de la famille, nourriture de l’animal, puis textiles. Nous sortons les bacs, soulevons les paniers, regardons sous la cage et derrière l’électroménager. Dans la penderie, chaque lainage immobile est examiné. À la fin, vous savez quelle espèce est présente et d’où elle part.' },
      { t: 'Le traitement, animal hors de la pièce', x: '**Aspirateur** pour les grains, les cocons et les poils ; **vapeur sèche** pour les fonds de placard et les tissus solides ; **froid** pour les textiles sensibles. L’**insecticide professionnel** n’intervient qu’en appoint, dans des fentes ciblées. Gamelles, jouets, couchages, aliments et vêtements n’en reçoivent jamais.' },
      { t: 'Le retour à la normale', x: 'Nous vous indiquons quand ramener l’animal, quoi laver et comment stocker le prochain sac. Un piège à phéromones, placé hors de portée des pattes, surveille les mâles. L’intervention est garantie **1 an**, avec un nouveau passage si besoin et une attestation sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Asnières-sur-Seine (92600) : cinq histoires types de poils, de plumes et de grains',
    cas: [
      { t: 'La perruche et les papillons du salon', x: 'Imaginons une cage près de la fenêtre, un paquet de millet posé dessous, et de petits papillons autour du rideau. La cuisine n’a rien. Les larves ont quitté le millet pour la tringle. L’oiseau change de pièce, le millet part dans un sac noué, le traitement se concentre sur le rideau, la plinthe et le meuble.' },
      { t: 'Le chien, le tapis et le coin intact', x: 'Situation type : le propriétaire accuse son chien d’avoir abîmé un tapis de laine. Le trou est pourtant sous le buffet, bien trop bas pour un museau. Des fourreaux de soie confirment la mite. Le tapis est aspiré des deux côtés, puis passé à la vapeur ou au froid selon sa fabrication.' },
      { t: 'Le stock de croquettes au demi-sous-sol', x: 'Imaginons un immeuble proche des quais et trois sacs achetés d’avance. Le premier, entamé, grouille de larves ; les deux autres semblent intacts. Nous les ouvrons avec vous, gardons ce qui est sain dans des bacs fermés et traitons les angles du local.' },
      { t: 'Le vieux matériel d’équitation', x: 'Dans cette situation type, une selle, un tapis de feutre et une couverture de cheval attendent dans un coffre. Cuir, feutre, laine : tout ce que la larve apprécie. On brosse et on aspire, on isole les pièces fragiles pour un passage au froid, et le coffre reçoit son propre traitement.' },
      { t: 'La boutique qui vend des graines au détail', x: 'Cas imaginé d’un commerce : un bac de graines ouvert et des clients qui voient voler des insectes. Le bac est retiré, les lots voisins vérifiés un par un, les joints du mobilier traités après la fermeture. Un compte rendu complète l’intervention.' },
    ],
  },
  quiPaie: {
    titre: 'Un animal, un bail, des mites à Asnières-sur-Seine : qui règle le traitement ?',
    paras: [
      'Si l’infestation part du sac de graines ou du panier de votre compagnon, elle découle de l’usage que vous faites du logement. La dépense est alors pour **vous**, locataire ou propriétaire. Posséder un chien n’aggrave rien en soi : une farine oubliée conduirait à la même réponse.',
      'Autre situation : vous entrez dans les lieux, et la moquette garde les poils et les larves de l’occupant précédent. Le **bailleur** doit délivrer un logement décent, sans infestation d’espèces nuisibles ou parasites, selon l’article 6 de la loi du 6 juillet 1989. Faites constater les traces à l’état des lieux, avec photos, et demandez le traitement par écrit.',
      'Dans la cité-jardin comme en copropriété, un nid en façade, une cave collective ou un local commun relèvent du **gestionnaire** ou du **syndic**. La désinsectisation de ces parties peut être récupérée dans les charges. L’attestation que nous rédigeons précise si la source est privée ou commune. Le détail des règles est dans [notre dossier sur la prise en charge des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les croquettes de mon chat peuvent-elles être à l’origine des mites de ma cuisine à Asnières ?', a: 'Oui, c’est une piste à vérifier très tôt. Videz le sac sur un support clair et cherchez des fils, des grumeaux ou des chenilles. S’il est touché, nouez-le dans un autre sac et sortez-le ; lavez et séchez le bac avant d’y remettre un aliment neuf.' },
    { q: 'Quel est le prix d’une intervention contre les mites à Asnières-sur-Seine ?', a: 'Il part de **120 € TTC** pour une pièce, que vous ayez ou non des animaux. Si le foyer s’étend à plusieurs pièces ou à une boutique, un devis gratuit est préparé d’après vos photos ([en savoir plus sur les prix](/tarifs/mites)).' },
    { q: 'Mon chien a avalé des croquettes avec des larves : est-ce grave ?', a: 'La mite alimentaire ne pique pas et n’est pas connue pour transmettre une maladie. Cessez tout de même de donner cet aliment, souillé de soie et de déjections. Si votre chien a des symptômes, appelez un vétérinaire : nous traitons les insectes, pas les animaux.' },
    { q: 'Faut-il sortir l’aquarium ou la cage pendant le traitement ?', a: 'Prévenez-nous dès la prise de rendez-vous. Selon la méthode retenue, l’animal change de pièce ou une solution sans insecticide est privilégiée. Le technicien vous donne ses consignes avant de commencer, et le moment du retour après avoir terminé.' },
    { q: 'J’habite la cité-jardin des Grésillons, un nid est vide près de ma fenêtre : dois-je l’enlever ?', a: 'Signalez-le au gestionnaire, surtout s’il est en façade ou en hauteur. Un nid abandonné peut alimenter la mite des vêtements par ses plumes. S’il est encore visité par des oiseaux, on attend. Vérifiez entre-temps les lainages rangés près de cette fenêtre.' },
    { q: 'Puis-je stocker un sac de graines dans mon demi-sous-sol près de la Seine ?', a: 'Uniquement dans un bac rigide au couvercle étanche, posé en hauteur, et en petite quantité. Un sac ouvert dans un local où l’on passe peu laisse aux larves tout le temps de se développer. Contrôlez le fond du bac à chaque remplissage.' },
    { q: 'Les mites vivent-elles sur les animaux comme les puces ?', a: 'Non. Aucune des deux espèces ne vit sur un chat ou un chien, ni ne se nourrit de sang. La mite des vêtements consomme des fibres tombées ou tissées, la mite alimentaire des denrées sèches. Un animal qui se gratte appelle un autre diagnostic.' },
    { q: 'Comment traiter le panier en laine de mon chien à Bécon ?', a: 'Retirez les poils à l’aspirateur, puis lavez à chaud la housse si l’étiquette l’autorise, avec un passage au sèche-linge. Un modèle non lavable peut aller au grand froid, bien emballé, pendant au moins deux semaines. Nous n’appliquons pas de produit sur un couchage.' },
    { q: 'Combien de temps garder des graines au congélateur ?', a: 'L’université du Kentucky indique **quatre jours à −18 °C** pour un petit sac. Cela concerne un aliment suspect mais encore consommable par l’oiseau. Si vous voyez des toiles et des chenilles, jetez-le.' },
    { q: 'Pourquoi des chenilles grimpent-elles au rideau du salon ?', a: 'Elles ont fini de manger et cherchent un pli ou un angle élevé pour leur cocon. La nourriture se trouve dans les environs : cage, paquet de noix, bol décoratif, sachet de friandises. Retirez les cocons à l’aspirateur, et cherchez surtout ce qui les a nourries.' },
    { q: 'Quels textiles sont les plus exposés dans un appartement ?', a: 'Les pièces en laine, soie, fourrure, feutre ou cuir que l’on ne touche jamais, et les objets garnis de plumes. Un vêtement porté régulièrement est rarement atteint. Commencez par les housses du fond de l’armoire et par les couvertures d’appoint.' },
    { q: 'Mite alimentaire et mite des vêtements : peut-on avoir les deux en même temps ?', a: 'Oui, sans que l’une soit la cause de l’autre. Il faut alors deux recherches et deux traitements distincts, réalisables au cours d’une même visite. Notre comparatif [des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) montre comment les séparer.' },
    { q: 'Un piège collant acheté en magasin viendra-t-il à bout des papillons ?', a: 'Non. Les modèles à phéromones attirent les mâles d’une espèce donnée. Les femelles et les larves poursuivent leur vie dans la réserve. Placé après un vrai nettoyage du foyer, le piège sert de témoin ; placé seul, il donne une fausse impression de progrès.' },
    { q: 'Et si l’insecte qui troue le tapis n’est pas une mite ?', a: 'L’anthrène est l’autre suspect. Ses larves velues laissent des peaux vides mais aucune soie, et profitent aussi des poils accumulés. Consultez [notre article sur les anthrènes](/blog/anthrenes-origine-traitement) ou l’outil [identifier un nuisible](/identifier-nuisible), puis envoyez votre photo.' },
    { q: 'Les bombes insecticides sont-elles compatibles avec un chat ?', a: 'Évitez-les, pour lui comme pour vos aliments. Un aérosol vidé dans une pièce atteint mal une larve logée dans un grain ou un tube de soie, et dépose du produit là où l’animal se lèche les pattes. Demandez plutôt un avis professionnel.' },
    { q: 'Un tapis infesté est-il perdu ?', a: 'Pas nécessairement. Si la trame tient, une aspiration minutieuse suivie d’un traitement par la chaleur ou le froid peut arrêter les dégâts. Les parties mangées ne repoussent pas ; un restaurateur de tapis pourra vous dire si la réparation en vaut la peine.' },
    { q: 'Quand saurai-je que les mites ont disparu ?', a: 'Lorsque le piège reste vide et qu’aucune larve n’apparaît dans les denrées ou sur les lainages. Un papillon tardif peut encore sortir d’un cocon. Un cycle typique de mite alimentaire dure une cinquantaine de jours : la surveillance se compte donc en semaines.' },
    { q: 'Venez-vous le soir ou le week-end à Asnières-sur-Seine ?', a: 'Oui, sept jours sur sept et sans majoration. Précisez vos contraintes, par exemple une personne pour garder l’animal ou un code d’immeuble. Le montant annoncé avec le devis ne change pas selon le créneau.' },
    { q: 'Traitez-vous les mites dans les communes qui touchent Asnières ?', a: 'Oui : [Courbevoie](/mites/courbevoie), [Bois-Colombes](/mites/bois-colombes), [Colombes](/mites/colombes), [Gennevilliers](/mites/gennevilliers), ainsi que [Clichy](/mites/clichy) et [Levallois-Perret](/mites/levallois-perret) sur l’autre rive.' },
    { q: 'Que préparer pour l’exterminateur ?', a: 'Rassemblez les sacs entamés, montrez l’emplacement de la cage ou du panier, et laissez les cocons visibles. Un appel au **07 68 07 72 19** ou un message WhatsApp avec photo suffit pour recevoir un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Asnières-sur-Seine (92600) : sept points, animaux compris',
      points: [
        '**La réserve à ouvrir d’abord** : croquettes, graines, millet, friandises, avec la farine et les noix.',
        '**Le textile à soulever** : plaid, coussin de plumes, feutre, cuir, bord caché du tapis.',
        '**L’animal n’est pas porteur** : les mites ne vivent pas sur lui et ne le piquent pas.',
        '**La dépense** : 120 € TTC au départ pour une pièce, devis gratuit au-delà ([tarifs mites](/tarifs/mites)).',
        '**La méthode** : aspirateur, vapeur, froid, et insecticide dans les fentes uniquement.',
        '**La suite** : garantie d’un an, piège témoin, attestation si besoin.',
        '**L’urgence** : appel possible tous les jours, sans surcoût le week-end.',
      ],
    },
    barometre: 'Les données de cette page proviennent de sources publiques, énumérées après les questions. Pour prolonger la lecture : [comment les mites alimentaires entrent en cuisine](/blog/mites-alimentaires-cuisine) et [traiter les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Notre page générale sur le [traitement des mites](/services/mites) présente les étapes communes à toute l’Île-de-France, avec ou sans animaux au foyer.',
    methodes: {
      titre: 'Quelle élimination des mites quand on vit avec un chat, un chien ou un oiseau ?',
      intro: 'La présence d’un animal ne bloque pas le traitement, elle en change l’ordre. Nous épuisons d’abord les solutions mécaniques, puis thermiques, avant d’envisager un produit.',
      items: [
        { t: 'Faire le vide autour de la gamelle', x: 'Grains, miettes et poils disparaissent à l’aspirateur, sous le meuble comme derrière la cage. Le sac de l’appareil est fermé puis sorti. Ce travail prive les larves de nourriture avant même tout autre geste.' },
        { t: 'Utiliser la vapeur sèche', x: 'Elle ne laisse aucun dépôt sur le sol où l’animal marche. On l’emploie dans les rainures des placards, sur un tapis résistant ou un panier rigide. La pièce est aérée, puis rendue à ses occupants.' },
        { t: 'Mettre au froid les matières délicates', x: 'Coussin de plume, laine fine, couverture de cheval : ces objets sont emballés, puis soumis à une température de −18 à −20 °C pendant **deux semaines au minimum**.' },
        { t: 'Réserver l’insecticide aux fentes', x: 'Un technicien Certibiocide l’applique derrière une plinthe ou un caisson, hors de portée d’une langue ou d’une patte. Vous connaissez l’emplacement traité et le moment où la pièce peut rouvrir.' },
        { t: 'Surveiller avec un piège en hauteur', x: 'La plaque collante se place loin d’un chat curieux ou d’une aile. Elle capture des mâles et nous dit si la population baisse. L’infestation, elle, se règle à la source.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à Asnières-sur-Seine attentive à toute la maisonnée',
      items: [
        { t: 'La question que l’on oublie', x: 'Nous demandons où est rangée la nourriture des animaux. Elle change parfois tout le diagnostic.' },
        { t: 'Un traitement ajusté', x: 'Enfant, chat, poisson ou personne allergique : ces informations décident du choix entre vapeur, froid et produit ciblé.' },
        { t: 'Un tarif annoncé tôt', x: 'Vous recevez le montant avant la visite, pour la pièce ou pour l’ensemble, et il vaut aussi le dimanche.' },
        { t: 'Des explications claires', x: 'Le technicien vous montre la larve, le cocon, la source. Vous savez ce que vous devrez surveiller.' },
        { t: 'Une présence discrète', x: 'Véhicule sans inscription si vous le souhaitez, et un rendez-vous convenu à l’avance.' },
        { t: 'Un engagement dans le temps', x: 'La garantie couvre une année. Elle s’accompagne d’un document utile au bailleur, au syndic ou à un contrôleur.' },
      ],
    },
    attente: {
      titre: 'Dans l’attente du technicien à Asnières : protéger l’animal et la réserve',
      faire: [
        'Isoler la **nourriture animale** dans un récipient clos, à part.',
        'Photographier les **grumeaux** et les fils au fond du sac.',
        'Installer la **cage** ou le panier dans une pièce saine.',
        'Enfermer les **plaids troués** dans un sac, sans les secouer.',
        'Noter les **allergies** et les traitements vétérinaires à nous signaler.',
      ],
      eviter: [
        'Mélanger le **fond de l’ancien sac** au nouveau.',
        'Donner les graines infestées aux **oiseaux du parc**.',
        'Employer un **antiparasitaire** pour animaux contre des mites.',
        'Poser un piège collant à portée du **chat**.',
        'Laver la gamelle et oublier le **dessous du meuble**.',
      ],
      note: 'Un doute entre un trou de larve et une bêtise de chiot ? Photographiez l’envers du tissu : la présence ou l’absence de soie nous renseigne.',
    },
    tarifsIntro: 'Le tarif d’un traitement contre les mites à Asnières-sur-Seine tient compte de l’espèce, des pièces touchées et des textiles à sauver. Signalez vos animaux dès le premier message : la visite se prépare alors autrement.',
    garantie: {
      titre: 'Garantie d’un an : que surveiller autour de la gamelle et de la penderie',
      paras: [
        'Après notre départ, contrôlez deux endroits : le fond du bac à graines et le textile le moins utilisé du logement. Si ces deux points restent propres, vous êtes sur la bonne voie, même si un dernier papillon se montre.',
        'Si une toile réapparaît, ne videz pas tout : prenez une photo et téléphonez. La garantie nous fait revenir **au cours de l’année**, avec une nouvelle inspection et un nouveau traitement si besoin. Elle repose sur une condition raisonnable, garder les aliments, y compris ceux des animaux, dans des contenants fermés.',
      ],
    },
    pros: {
      titre: 'Animalerie, restaurant, bureau : les mites en milieu professionnel à Asnières-sur-Seine',
      intro: 'De Seine Est aux rues commerçantes du centre, les activités sont variées. Nous établissons un devis selon les stocks, la surface et les horaires, et nous remettons un compte rendu.',
      items: [
        { t: 'Animaleries et toilettage', x: 'Graines, foin, friandises et poils coupés réunissent de quoi nourrir les deux espèces. Nous contrôlons les lots, puis traitons les rayonnages vides, sans exposer les animaux.' },
        { t: 'Restaurants et boulangeries', x: 'La réserve de farine se surveille sac par sac. Le règlement (CE) n° 852/2004 impose une hygiène des denrées qui comprend la lutte contre les nuisibles ; nos documents aident à la démontrer.' },
        { t: 'Bureaux et résidences hôtelières', x: 'Moquettes, assises en laine, cuisine partagée : une visite hors des heures de présence permet d’inspecter chaque zone calmement.' },
        { t: 'Ateliers du cuir et du textile', x: 'Feutre, crin, peaux et lainages en rouleaux doivent rester isolés à la réception. Nous traitons les fentes et les rayonnages, jamais la marchandise avec un produit.' },
      ],
    },
    prevention: {
      titre: 'Nourrir ses animaux sans nourrir les mites : cinq règles à Asnières',
      items: [
        { t: 'Acheter à la mesure de l’appétit', x: 'Un petit sac terminé vite vaut mieux qu’un grand sac qui s’attarde. Le temps d’ouverture est le vrai facteur de risque.' },
        { t: 'Choisir un bac qui ferme pour de bon', x: 'Couvercle à joint, parois épaisses, pas de sac roulé à l’intérieur. Le bac se vide et se lave avant chaque remplissage.' },
        { t: 'Balayer la zone de repas', x: 'Les grains projetés sous la cage ou le réfrigérateur nourrissent des larves. Un coup d’aspirateur régulier supprime ce buffet.' },
        { t: 'Laver ou aérer les couchages', x: 'Un tissu manipulé et propre intéresse peu la mite des vêtements. Les couvertures de rechange se rangent lavées, dans une housse étanche.' },
        { t: 'Trier les souvenirs', x: 'Collier de cuir, plaid ou panier d’un compagnon disparu : gardez-les dans une boîte close, et regardez leur état de temps à autre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Asnières-sur-Seine (92600) : protéger vite les provisions et les animaux',
      paras: [
        'Des chenilles dans une volière, une réserve de commerce contaminée, des larves sur un tapis de grande valeur : voilà des **urgences** qui méritent un appel sans attendre. Écartez l’aliment ou le textile, fermez la pièce, et laissez les pulvérisateurs au placard. Nous sommes joignables 7j/7, au même tarif en soirée et le week-end.',
        'Téléphonez au **07 68 07 72 19** ou écrivez-nous sur WhatsApp. L’**exterminateur** vous demande quels animaux vivent chez vous, vous indique le prix du traitement et organise sa venue depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'L’hôtel de ville d’Asnières-sur-Seine ne traite pas les mites des particuliers, et un vétérinaire non plus. Tournez-vous vers votre **bailleur** ou votre **syndic** si l’origine dépasse votre logement. Une situation d’insalubrité, en revanche, se signale au service d’hygiène.',
  },
}

export default fiche
