// Mites au Mée-sur-Seine (25/12/2026). Angle : aider un proche. Parent âgé, étudiant, voisin de palier : comment repérer, trier et faire traiter des mites dans un logement qui n’est pas le sien, sans tout décider à la place de l’autre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-mee-sur-seine.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77285', 'Le Mée-sur-Seine')
const INSEE = { label: 'Insee, dossier complet, Le Mée-sur-Seine (77285) : logements par type et époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77285' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vous passez voir votre père à Plein Ciel et un petit papillon sort du placard. Il dit que ce n’est rien. Votre voisine de la Croix-Blanche vous montre un châle troué et n’ose pas demander d’aide. Au Mée-sur-Seine, cette page s’adresse à celui ou celle qui veut rendre service : quoi regarder, quoi dire, et quand nous confier le traitement.',
  societe: {
    titre: 'Société de désinsectisation au Mée-sur-Seine (77350) : des mites chez un proche, comment l’aider',
    paras: [
      'Aider commence par bien nommer. Dans une cuisine, il s’agit de la **mite alimentaire**, dont les larves grandissent dans la farine, le riz, les gâteaux secs, le chocolat ou les croquettes. Dans une chambre, il s’agit de la **mite des vêtements**, dont les larves consomment laine, soie, fourrure, plumes, feutre et cuir. L’une et l’autre se traitent, mais pas au même endroit. Une **société de désinsectisation** peut faire ce premier diagnostic sur une simple photo prise pendant votre visite.',
      'Au Mée, l’ancienneté compte : **52,2 % des ménages** occupent leur logement depuis dix ans au moins (Insee). Avec le temps, les placards du haut deviennent difficiles à atteindre, une armoire garde les manteaux d’une autre époque, un paquet se perd derrière les autres. Rien de cela ne justifie un reproche. L’insecte profite d’un endroit que l’on n’ouvre plus, et une paire de bras supplémentaire suffit parfois à le débusquer.',
      'Depuis Saint-Maurice, nos techniciens **Certibiocide** rejoignent la ville par la N104 puis l’A5a, tous les jours. Vous pouvez être présent au rendez-vous ou nous mettre en relation avec la personne. Si votre proche se plaint de piqûres, regardez d’abord [les punaises de lit au Mée-sur-Seine](/punaises-de-lit/le-mee-sur-seine). S’il entend gratter la nuit, consultez [la dératisation au Mée-sur-Seine](/deratisation/le-mee-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '52,2 %', texte: 'des ménages méens sont dans leur logement depuis dix ans ou davantage. Des affaires y dorment, et l’on ne les sort pas toujours seul.', source: INSEE },
    { valeur: '73,5 %', texte: 'des logements sont des appartements, 6 466 en 2023. Un voisin attentif peut donc signaler des papillons avant la famille.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire en fin de croissance. Assez pour être vue sur un mur clair, si l’on pense à lever les yeux.', source: WIKI_PLODIA },
    { valeur: '1 mois à 2 ans', texte: 'la durée du cycle de la mite des vêtements. Entre deux visites familiales, une armoire peut se dégrader sans que personne ne s’en doute.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites au Mée-sur-Seine : ce que l’on peut vérifier pour un proche, quartier par quartier',
    intro: 'Quatre quartiers officiels, auxquels nous ajoutons les coteaux. Pour chacun, une vérification courte, faisable pendant une visite, et ce que nous prenons ensuite en charge.',
    zones: [
      {
        nom: 'Plein Ciel, la tour et la résidence pour seniors',
        texte: 'Le quartier se reconnaît à sa **tour de 18 étages**, et une résidence pour seniors s’y trouve également. Pendant votre visite, proposez de préparer le café : c’est une bonne raison d’ouvrir le placard aux biscuits. Regardez les plis des sachets et l’angle du plafond. Si des fils apparaissent, ne videz pas tout devant la personne. Photographiez, refermez dans un sac, puis expliquez calmement. Nous traitons ensuite les fentes de la cuisine, sans déplacer plus d’objets que nécessaire.',
        photo: photoVille('le-mee-sur-seine', 'plein-ciel.jpg', 'La tour et les immeubles de Plein Ciel au bord de la voie rapide', 'Le quartier **Plein Ciel** : lors d’une visite à un parent, un coup d’œil aux sachets de biscuits permet de repérer les mites tôt.', 'Popolon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Le_M%C3%A9e-sur-Seine.Plein_ciel.jpg'),
      },
      {
        nom: 'La Croix-Blanche et le chauffage géothermique',
        texte: 'Un centre géothermique chauffe une bonne partie du quartier depuis le début des années **1980**. Une chaleur égale est agréable pour une personne frileuse, et elle permet aussi à la mite alimentaire de donner des papillons en plein hiver, dès 20 °C environ. Inutile de toucher au chauffage de votre proche. Déplacez les farines loin de la source de chaleur, versez-les dans des boîtes faciles à ouvrir et vérifiez-les à la visite suivante.',
      },
      {
        nom: 'Les Courtilleraies et la gare',
        texte: 'Construit dans les années **1980 et 1990**, le quartier entoure la gare du RER D. Si vous aidez un étudiant ou un jeune travailleur, proposez un geste à sa portée : un seul bac pour toutes les denrées sèches. Un studio se contrôle en une seule visite, tapis et manteaux compris. Le marché du samedi après-midi se tient allée de la Gare ; un sachet de noix rapporté de n’importe quel commerce se verse dans un bocal dès l’arrivée.',
        photo: photoVille('le-mee-sur-seine', 'gare.jpg', 'La passerelle de la gare du Mée et les immeubles roses des Courtilleraies', 'La **gare du Mée**, aux Courtilleraies : dans un premier logement, une boîte à denrées bien fermée évite la mite alimentaire.', 'poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_du_Mee_IMG_0255.JPG'),
      },
      {
        nom: 'Le Mée Village, le quartier historique',
        texte: 'Près de la mairie et de son parc, le vieux quartier compte des maisons anciennes avec cave ou grenier. Pour une personne qui ne monte plus l’escalier, ces espaces deviennent invisibles. Offrez d’y aller à sa place, avec une lampe et un sac. Cherchez un tapis roulé, un nid d’oiseau déserté, une malle de lainages. Ne descendez rien dans les pièces habitées avant de nous avoir montré l’objet en photo : c’est ainsi que des larves changent d’étage.',
        photo: photoVille('le-mee-sur-seine', 'etang-parc.jpg', 'L’étang bordé d’arbres du parc de la mairie, au Mée Village', 'Le **parc de la mairie**, au Mée Village : dans une maison ancienne, un proche peut vérifier le grenier à la place de l’occupant.', 'Popolon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Le_M%C3%A9e-%C3%A9tang_du_parc_de_la_mairie.jpg'),
      },
      {
        nom: 'Les coteaux de la Seine',
        texte: 'Un peintre du XIXe siècle a représenté Melun depuis ces hauteurs. Dans un salon décoré, la mite ne s’intéresse pas à la peinture, mais aux tentures de laine, aux coussins de plume et aux tapis. Quand vous aidez à remettre de l’ordre dans un salon, soulevez les textiles posés contre un mur. Les larves aiment la bordure et l’envers. Un passage d’aspirateur sur ces deux zones rend plus de services qu’un grand ménage du milieu de la pièce.',
        photo: photoVille('le-mee-sur-seine', 'cezanne.jpg', 'Tableau du XIXe siècle : Melun et la Seine vus depuis les hauteurs du Mée', '**Melun peinte depuis Le Mée-sur-Seine** : autour d’un tableau, ce sont les tentures et les tapis de laine que visent les mites.', 'Paul Cézanne', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Melun_vu_depuis_Le_M%C3%A9e-sur-Seine,_par_Paul_C%C3%A9zanne.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Aider un proche à reconnaître ses mites : quatre images à regarder ensemble',
    intro: 'Agrandissez la photo sur votre téléphone et montrez-la à la personne. « Est-ce que cela ressemblait à cela ? » donne de meilleures réponses que « Tu as des mites ? ».',
    items: [
      {
        nom: '« C’est une petite chose grise et marron »',
        texte: 'Votre proche décrit sans doute la **mite alimentaire**. Le début de l’aile est gris clair, la fin tire sur le cuivre. Demandez-lui dans quelle pièce il la voit et à quel moment. Si la réponse est « le soir, dans la cuisine », cherchez une denrée sèche. Chaque femelle peut y laisser de 100 à 300 œufs, invisibles pour une vue fatiguée.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une image à montrer à la personne pour confirmer ce qu’elle a vu voler.' },
      },
      {
        nom: '« Il y en avait une morte dans le bol »',
        texte: 'Gardez-la, dans un petit sac transparent. Un insecte mort reste identifiable et se photographie mieux qu’un insecte en vol. Rincez la vaisselle, puis inspectez l’étagère juste au-dessus et celle du dessous. Fils, amas ou petites chenilles pâles à reflet rosé indiqueraient que la cuisine abrite encore des larves.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, conservée dans un sachet, permet un diagnostic à distance.' },
      },
      {
        nom: '« Quelque chose brille quand j’ouvre l’armoire »',
        texte: 'Ce reflet doré est celui de la **mite des vêtements**, longue de 7 à 10 mm. Elle s’abrite dès qu’il fait clair, et votre proche peut croire à une poussière. Prenez le relais : ouvrez la porte doucement, écartez deux manteaux, observez les plis. Une femelle dépose 40 à 50 œufs sur une matière animale, rarement sur ce qui est porté régulièrement.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré que l’on prend facilement pour une poussière.' },
      },
      {
        nom: '« Mon gilet s’est usé tout seul »',
        texte: 'Peut-être, ou peut-être pas. L’usure touche les coudes ; les larves préfèrent le **col**, le revers et la couture. Cherchez des fils de soie, puis des grains minuscules de la couleur de la laine. Proposez de vérifier les autres lainages plutôt que de commenter celui-ci. Des peaux velues, sans soie, évoquent l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé par des mites** : l’attaque commence au col et aux coutures, l’usure plutôt aux coudes.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des mites chez une personne seule ou âgée ? Quatre explications sans jugement',
    paras: [
      '**Les provisions durent plus longtemps.** Un kilo de farine disparaît vite dans une grande famille ; chez une personne seule, il attend. Les chocolats reçus en fin d’année, les tisanes, les biscuits offerts connaissent le même sort. Le commerce ou le donateur n’y est pour rien : c’est le temps passé dans un emballage fragile qui expose la denrée. Acheter de petites quantités et transvaser reste la meilleure aide, surtout avec des boîtes que des mains fatiguées peuvent ouvrir.',
      '**Certains endroits ne sont plus accessibles.** Le haut du placard, le dessous du lit, la cave, le fond de l’armoire : on n’y va plus, par prudence. La mite des vêtements y trouve l’ombre et le calme. Une visite de deux heures, avec une lampe et un aspirateur léger, rend un vrai service à l’occupant et prépare le traitement s’il en faut un. Fixez d’avance une seule zone par visite, sinon la journée devient épuisante pour tous les deux.',
      '**Les signes passent inaperçus.** Un papillon doré de moins d’un centimètre, des fils presque transparents, un trou au revers : il faut de bons yeux et de la lumière. Rien n’oblige à attendre une plainte. Quand vous venez, regardez l’angle du plafond de la cuisine, puis les manteaux d’hiver. Si vous remarquez quelque chose, dites ce que vous avez vu et non ce que vous en pensez.',
      '**On n’ose pas en parler.** Une personne peut craindre d’être jugée négligente. Dites-lui que des mites entrent chez les gens les plus soigneux, dans un paquet déjà contaminé ou un lainage donné. Le chauffage du logement permet à celles de la cuisine de se reproduire toute l’année. Présentez le traitement comme une réparation ordinaire, au même titre qu’une fuite, et laissez-la choisir le jour.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites au Mée-sur-Seine (77350) : comment se passe un rendez-vous pris pour un proche',
    etapes: [
      { t: 'Vous appelez, la personne est d’accord', x: 'Donnez son prénom, son quartier et envoyez vos photos. Nous identifions la mite et annonçons le tarif, **dès 120 € TTC** pour une cuisine ou une penderie, à la personne qui réglera. Au-delà, un devis gratuit est établi ([les tarifs contre les mites](/tarifs/mites)). S’il existe un curateur ou un tuteur, le devis lui est adressé.' },
      { t: 'Le technicien se présente et explique', x: 'Avant tout traitement, il s’adresse à l’occupant, pas seulement à son accompagnateur. Il demande où il peut ouvrir, montre ce qu’il découvre et remet chaque objet sain à sa place. Sa recherche va de la denrée au plafond, ou du lainage au tapis, selon l’espèce.' },
      { t: 'Le traitement privilégie la douceur', x: 'Chez une personne fragile, l’**aspiration**, la **vapeur sèche** et le **froid** viennent en premier. Si un **insecticide professionnel** se révèle nécessaire, il est limité à des fentes, loin des aliments, du linge et du lit, et le délai de retour est noté sur papier.' },
      { t: 'Chacun repart avec les mêmes consignes', x: 'L’occupant garde l’attestation, vous en gardez une photo. Des **pièges à phéromones** aident à suivre la situation entre deux visites. La garantie d’**un an** s’applique au logement traité : nous repassons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Mée-sur-Seine (77350) : cinq façons de rendre service, situations types',
    cas: [
      { t: 'La fille qui vit loin', x: 'Situation type : au téléphone, sa mère parle de « petits papillons depuis l’automne ». Elle ne peut pas venir avant deux semaines. Une aide à domicile ou un voisin prend trois photos. Nous donnons l’espèce, le prix et un créneau. La fille règle à distance, la mère garde la main sur l’heure de passage.' },
      { t: 'Le voisin de palier', x: 'Imaginons un retraité et une jeune famille au même étage. La famille voit des papillons chez lui en rapportant un colis. Elle propose de vérifier les denrées avec lui, puis chacun regarde chez soi. Une seule cuisine est atteinte : elle reçoit le traitement anti-mites, l’autre des bocaux et une surveillance.' },
      { t: 'Le petit-fils et l’armoire de famille', x: 'Cas imaginé : on lui demande de « jeter tout ça ». Il s’arrête en voyant un manteau de fourrure et un châle de soie. Bonne idée, car certains se sauvent. Nous trions avec la famille, orientons les pièces délicates vers le froid et traitons l’armoire vide. Les souvenirs gardés rentrent dans des housses neuves.' },
      { t: 'L’étudiante aidée par ses parents', x: 'Dans cette situation type aux Courtilleraies, les provisions maternelles remplissent un placard minuscule. Un sac de semoule ouvert entretient les larves. Les parents réduisent les quantités, l’étudiante adopte un seul bac fermé, et nous traitons les perçages de l’étagère. La solidarité continue, en portions plus petites.' },
      { t: 'L’association qui distribue des denrées', x: 'Supposons un local où l’on prépare des colis solidaires. Un carton de légumes secs montre des fils. Les bénévoles l’isolent et contrôlent les cartons reçus le même jour. Nous inspectons les rayonnages, traitons les fentes une fois l’espace vidé et laissons des témoins. La distribution reprend sur un stock vérifié.' },
    ],
  },
  quiPaie: {
    titre: 'Mites chez un proche au Mée : qui paie, qui signe, qui prévenir ?',
    paras: [
      'La règle ordinaire désigne l’occupant : des mites liées à ses provisions ou à ses lainages restent à sa charge. Un enfant peut offrir le traitement, mais le devis porte clairement le nom de la personne qui paie. Cela évite les malentendus et rend l’attestation utile en cas de demande ultérieure.',
      'Pour un locataire, regardez la date d’arrivée. Si les insectes étaient déjà dans le logement, le propriétaire est concerné, car la **loi du 6 juillet 1989** (article 6) lui interdit de louer un bien infesté. Un logement envahi par des nuisibles ne répond pas non plus aux critères de décence. Aidez votre proche à écrire la lettre, joignez vos photos, gardez-en un double.',
      'Au Mée, **36,8 %** des résidences principales sont des logements HLM loués vides (Insee, 2023). Le bailleur ou le **syndic** répond des caves, des combles et des locaux partagés, dont la désinsectisation peut figurer dans les charges. L’article [qui paie contre les nuisibles, en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) vous servira de support pour en discuter avec la personne.',
    ],
  },
  faq: [
    { q: 'Puis-je commander un traitement pour ma mère qui habite au Mée ?', a: 'Oui, avec son accord. Vous pouvez envoyer les photos, recevoir le prix et organiser le rendez-vous. Nous préférons toutefois lui parler avant de venir, pour expliquer la visite et convenir de l’heure. Si une mesure de curatelle ou de tutelle existe, adressez-nous le contact de la personne désignée.' },
    { q: 'Combien cela va-t-il coûter à mon proche ?', a: 'Le premier prix est de **120 € TTC**, pour une seule pièce infestée. Un appartement entier ou une maison avec cave se chiffre sur devis, sans frais. Aucun supplément ne s’ajoute le soir ou le week-end, quand la famille est disponible.' },
    { q: 'Il refuse que l’on jette ses paquets : comment faire ?', a: 'Ouvrez-en un devant lui, au-dessus d’une assiette blanche. Les fils et les larves parlent mieux que nous. Proposez de remplacer chaque denrée jetée, en plus petit format. Ce qui est fermé et sain reste. Avancez étagère par étagère, et arrêtez-vous quand il est fatigué.' },
    { q: 'Les mites sont-elles risquées pour une personne âgée ?', a: 'Aucune des deux ne pique, et aucune transmission de maladie n’est connue. Une réaction allergique à la mite des vêtements reste possible. Si votre proche tousse, se gratte ou a mangé un produit souillé et s’en inquiète, demandez conseil à son médecin ou à son pharmacien.' },
    { q: 'Mon père habite la tour de Plein Ciel : les mites peuvent-elles venir d’en dessous ?', a: 'Une mite alimentaire vole et peut entrer depuis un autre logement. Vérifiez cependant ses propres placards en premier. Si tout est net et que les papillons persistent, signalez-le au gestionnaire en précisant l’étage et les dates. Il pourra faire contrôler les appartements voisins et décider d’un traitement commun.' },
    { q: 'Le chauffage géothermique de la Croix-Blanche attire-t-il les mites ?', a: 'Non, ce mode de chauffage n’a pas d’effet particulier. C’est la température intérieure qui compte, quelle que soit l’énergie. Dans un logement tenu à 20 °C ou plus, la mite alimentaire peut se reproduire en hiver. La réponse se trouve dans le garde-manger, pas dans le radiateur.' },
    { q: 'Ma grand-mère a reçu des chocolats pour les fêtes : à surveiller ?', a: 'Le chocolat fait partie des aliments de la mite alimentaire. Une boîte neuve et bien fermée se garde sans inquiétude. Une boîte ouverte se termine en quelques semaines ou se transvase. Pensez à regarder sous les alvéoles, où des fils peuvent se cacher.' },
    { q: 'Je ne peux pas venir : une aide à domicile peut-elle faire les vérifications ?', a: 'Oui, si votre proche et elle sont d’accord. Demandez-lui trois photos : l’insecte, l’intérieur d’un paquet suspect, l’angle du plafond. Le tri complet et le traitement ne font pas partie de sa tâche. Nous prenons le relais avec ces images.' },
    { q: 'Où ranger les lainages d’une personne qui en porte peu ?', a: 'Dans une housse étanche, après lavage, à hauteur de main. Gardez dehors les deux ou trois pièces qu’elle met vraiment : un vêtement qui sert est rarement attaqué. Notez le contenu sur la housse, cela évite de tout déplier pour chercher un gilet.' },
    { q: 'Peut-on traiter sans insecticide chez quelqu’un de fragile ?', a: 'C’est la première option étudiée. Tri, aspiration, vapeur sèche et froid sont utilisés d’abord. Si des larves restent dans une fente inaccessible, un produit peut être envisagé en application réduite. Nous en discutons avant, avec l’occupant et avec vous.' },
    { q: 'Doit-il quitter son appartement pendant le passage ?', a: 'Pas pour l’aspiration, la vapeur ou le tri : il peut rester assis dans une autre pièce. Pour un produit, le technicien indique la durée pendant laquelle la pièce doit rester vide. Dites-nous d’avance si la personne se déplace difficilement ou reçoit des soins.' },
    { q: 'Comment lui expliquer que tuer les papillons ne suffit pas ?', a: 'Une image simple : le papillon est la feuille qui tombe, l’arbre est dans le paquet. L’université du Kentucky confirme que l’infestation continue si l’aliment touché reste en place. Montrez-lui la larve plutôt que l’adulte, l’explication devient évidente.' },
    { q: 'Il a rempli ses armoires de boules antimites : que faire ?', a: 'Ouvrez la fenêtre et lisez les emballages, s’ils existent encore. Le paradichlorobenzène, présent dans certaines boules anciennes, est interdit en Europe comme biocide depuis 2008. Retirez-les avec son accord. Les larves peuvent être toujours là : examinez les lainages avant de les remettre.' },
    { q: 'Son tapis est lourd, comment vérifier l’envers ?', a: 'Soulevez un coin après l’autre, à deux si possible, et éclairez en biais. Les bords et la partie sous les meubles suffisent pour un premier contrôle. Ne le portez pas dans l’escalier. Le technicien l’examinera entièrement et dira si la vapeur sèche convient.' },
    { q: 'Mon proche a jeté l’insecte : pouvez-vous quand même nous aider ?', a: 'Oui. La pièce, l’heure et le comportement donnent déjà une piste. Laissez-lui un petit pot et demandez-lui d’y glisser le prochain. Entre-temps, photographiez les denrées ouvertes et les lainages. Le guide [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) peut aussi guider la conversation.' },
    { q: 'À quel rythme repasser après un traitement ?', a: 'Un contrôle toutes les deux ou trois semaines est raisonnable pour une cuisine, le temps d’un cycle courant d’environ 50 jours. Pour une armoire, espacez davantage mais continuez plusieurs mois. À chaque visite, notez les captures du piège et regardez un lainage au hasard.' },
    { q: 'Puis-je emporter son linge troué pour le laver chez moi ?', a: 'Oui, dans un sac fermé que vous ouvrirez au-dessus de la machine. Suivez l’étiquette : lavage à chaud si elle l’autorise, pressing ou froid dans les autres cas. Secouez le sac dehors et ne le posez pas sur votre propre pile de pulls.' },
    { q: 'Un simple piège acheté lui suffirait-il ?', a: 'Non. Le piège prend des mâles d’une seule espèce et laisse les larves dans leur nourriture. Il donne une information, utile entre deux visites. La personne pourrait croire le problème réglé, alors qu’une denrée infestée reste à portée de main.' },
    { q: 'Ma tante vit à Melun et mon oncle à Dammarie-les-Lys : y allez-vous ?', a: 'Oui, ces deux communes touchent Le Mée. Voyez [mites à Melun](/mites/melun) et [mites à Dammarie-les-Lys](/mites/dammarie-les-lys). Pour un parent installé plus loin en Île-de-France, la page [traitement des mites](/services/mites) réunit la méthode et les villes.' },
    { q: 'Quelles informations vous donner quand j’appelle pour quelqu’un d’autre ?', a: 'Le quartier, l’étage, la pièce, les photos, et ce qui peut compliquer la visite : mobilité réduite, allergie, animal. Précisez qui ouvrira et qui paiera. Le **07 68 07 72 19** fonctionne pour les appels comme pour WhatsApp, et le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Le Mée-sur-Seine', 'quartiers, tour de Plein Ciel, géothermie, marché, logements sociaux'),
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
      titre: 'Se débarrasser des mites au Mée-sur-Seine (77350) : aider en 7 gestes',
      points: [
        '**Demander avant d’ouvrir** : c’est sa cuisine, c’est son armoire.',
        '**Photographier** l’insecte, le paquet ou le trou.',
        '**Choisir une seule zone** par visite, à commencer par la plus suspecte.',
        '**Remplacer ce que l’on jette**, en petites quantités et en boîtes closes.',
        '**Laver et mettre sous housse** les lainages qu’il ne porte plus.',
        '**Faire établir le prix** à son nom : dès 120 € TTC pour une pièce ([prix du service](/tarifs/mites)).',
        '**Nous appeler** quand cela le dépasse ou vous dépasse, urgence ou non, 7j/7.',
      ],
    },
    barometre: 'Pour convaincre quelqu’un, mieux vaut une source qu’une impression. Les nôtres sont données en fin de page, chiffre par chiffre. Vous pouvez aussi imprimer nos articles sur [les mites dans les aliments](/blog/mites-alimentaires-cuisine) et sur [les mites dans la laine](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre proche décrit « une bête » sans plus de détails ? Parcourez avec lui [les photos de nuisibles à comparer](/identifier-nuisible). La conversation devient un jeu, et le résultat nous est utile.',
    methodes: {
      titre: 'Élimination des mites : ce que chaque méthode demande à la personne',
      intro: 'Efficace ne suffit pas, il faut aussi que ce soit supportable pour l’occupant. Voici ce que chacune des cinq méthodes implique comme préparation et comme gêne.',
      items: [
        { t: 'Trier et aspirer', x: 'Demande un peu de place et de la patience. Le technicien vide une étagère, la nettoie en profondeur et la rend avant de passer à la suivante.' },
        { t: 'Appliquer la vapeur sèche', x: 'Dégage de la chaleur sur le moment, sans odeur de produit. Le support doit être robuste et la pièce libre le temps du travail.' },
        { t: 'Passer au froid', x: 'Demande de se séparer d’un vêtement pendant deux semaines au minimum. Prévenez la personne et notez la date de retour, surtout si elle y tient.' },
        { t: 'Poser un insecticide localisé', x: 'Impose de vider le meuble et de respecter un délai. Il est écarté du linge, des repas et de la literie, et n’est retenu qu’après discussion.' },
        { t: 'Laisser des pièges', x: 'Ne demande rien, sinon de ne pas les déplacer. Vous les regardez en venant ; ils disent si des mâles volent encore, sans faire disparaître les larves.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que les familles attendent d’une société de désinsectisation au Mée',
      items: [
        { t: 'De la patience', x: 'Nous parlons à l’occupant, à son rythme, et nous répétons si besoin.' },
        { t: 'De la transparence', x: 'Le prix est communiqué avant, à la personne qui paie, et reste le même le dimanche.' },
        { t: 'Du respect pour les objets', x: 'Aucun vêtement, aucune denrée n’est jeté sans l’avis de son propriétaire.' },
        { t: 'Des méthodes adaptées', x: 'Chaleur et froid passent avant le produit quand une personne fragile vit dans le logement.' },
        { t: 'De la retenue', x: 'Un véhicule banalisé est proposé à ceux qui craignent le regard du voisinage.' },
        { t: 'Un relais écrit', x: 'Attestation et consignes tiennent sur papier, pour que la famille, le bailleur ou une aide s’y retrouvent.' },
      ],
    },
    attente: {
      titre: 'Avant la venue du technicien au Mée : préparer le logement d’un proche',
      faire: [
        'Prévenir la personne de l’**heure** et de la durée de la visite.',
        'Dégager un **passage** jusqu’au placard ou à l’armoire.',
        'Regrouper les **paquets ouverts** dans un sac fermé.',
        'Poser l’**insecte conservé** bien en vue.',
        'Écrire le **numéro** de la personne à joindre en cas de question.',
      ],
      eviter: [
        'Faire un **grand vide** en son absence.',
        'Vaporiser un **insecticide** acheté en chemin.',
        'Emporter ses lainages **sans sac fermé**.',
        'Monter sur une **chaise** pour atteindre le plafond.',
        'Lui demander de **tout laver** en une journée.',
      ],
      note: 'La laine est trouée et de petites larves poilues se promènent sur la plinthe ? Faites lire à votre proche notre page sur [l’anthrène, que l’on prend pour une mite](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Quand on paie pour un parent, on veut savoir pour quoi. Au Mée, notre prix indique la pièce traitée, l’espèce visée et la méthode retenue ; rien n’est ajouté sans votre accord ni le sien.',
    garantie: {
      titre: 'Un an de garantie au Mée-sur-Seine, même si vous n’êtes pas sur place',
      paras: [
        'Votre proche vous appelle, inquiet : il a revu un papillon. Demandez-lui combien, où, et s’il y a des fils ou des larves. Un adulte isolé peut provenir d’un cocon ancien et ne remet pas en cause le traitement.',
        'Si le doute subsiste, l’un de vous nous contacte. La garantie est attachée au logement traité pendant **une année**, quelle que soit la personne qui téléphone. Le technicien revient chercher ce qui a échappé à la première visite et traite encore si besoin.',
      ],
    },
    pros: {
      titre: 'Résidences, associations et commerces du Mée : protéger des mites ceux que vous accueillez',
      intro: 'Résidence pour seniors, écoles, associations, commerces au pied des immeubles : dans ces lieux, un responsable agit pour d’autres. Nous convenons avec lui des horaires, des accès et des personnes à informer.',
      items: [
        { t: 'Résidences pour personnes âgées', x: 'Vapeur sèche et froid sont proposés en premier. Nous passons chambre par chambre, avec l’accord des résidents, puis par la lingerie et l’office.' },
        { t: 'Restauration des écoles et des associations', x: 'Nous vérifions les réserves sèches en dehors des repas. L’hygiène des denrées, encadrée par le règlement (CE) n° 852/2004, inclut la maîtrise des nuisibles.' },
        { t: 'Commerces de quartier', x: 'Un client fidèle signale un paquet abîmé : isolez le lot, notez son arrivage, appelez-nous. La réserve et le rayon se contrôlent ensemble.' },
        { t: 'Bailleurs et gestionnaires', x: 'Un locataire isolé n’appelle pas toujours. Notre compte rendu vous indique les pièces vues et les logements voisins qu’il serait utile de contacter.' },
      ],
    },
    prevention: {
      titre: 'Cinq attentions régulières pour éviter le retour des mites chez un proche',
      items: [
        { t: 'Offrir des boîtes plutôt que des paquets', x: 'Un couvercle à joint simple à manipuler est un cadeau utile. Remplissez-le ensemble la première fois.' },
        { t: 'Faire les courses en petit', x: 'Cinq cents grammes de farine valent mieux que deux kilos entamés. Le garde-manger se renouvelle et les larves n’ont pas le temps.' },
        { t: 'Prévoir un rendez-vous lainages', x: 'Au printemps, emmenez manteaux et pulls au pressing ou lavez-les, puis refermez les housses avec lui.' },
        { t: 'Passer l’aspirateur où il ne peut plus', x: 'Sous le lit, derrière l’armoire, au bord des tapis : ces trois zones méritent quelques minutes à chaque visite.' },
        { t: 'Laisser une feuille sur la porte', x: 'Il y écrit ce qu’il voit et la date. Vous la lisez en arrivant, sans interrogatoire.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Mée-sur-Seine (77350) : quand un proche ne peut pas attendre',
      paras: [
        'Une personne seule a trouvé des larves dans son petit déjeuner, un logement doit être vidé avant la fin du mois, une réserve solidaire est touchée : voilà une **urgence**. Nous répondons le soir, le samedi et le dimanche, sans prix majoré, et nous pouvons parler directement à l’occupant pour le rassurer.',
        'Au **07 68 07 72 19**, par téléphone ou WhatsApp, un **exterminateur** vous indique ce qu’il faut mettre de côté. Il vous donne le tarif du traitement et fixe un passage au Mée-sur-Seine à une heure qui convient à la personne concernée.',
      ],
    },
    mairieNote: 'Les mites d’un logement privé ne sont pas traitées par la **mairie du Mée-sur-Seine**. Si l’état du logement d’une personne vous inquiète au-delà des insectes, ses services peuvent vous orienter ; pour les parties communes, voyez le **bailleur** ou le **syndic**.',
  },
}

export default fiche
