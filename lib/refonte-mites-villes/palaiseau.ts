// Mites à Palaiseau (25/12/2026). Angle : le radar. L’ancien radar du plateau sert d’image : un tour complet du logement, des échos à interpréter, des zones d’ombre à aller voir à pied. De la chambre d’étudiant à la villa de Lozère.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/palaiseau.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91477', 'Palaiseau')
const INSEE = { label: 'Insee, dossier complet, Palaiseau (91477) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91477' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sur le plateau de Palaiseau, la tour blanche de l’ancien radar se voit de loin. Un radar balaie tout l’horizon et ne s’arrête pas au premier signal. C’est ainsi qu’il faut chercher des mites : un tour complet du logement, puis une visite à pied dans les zones d’ombre. Le papillon aperçu n’est qu’un écho.',
  societe: {
    titre: 'Société de désinsectisation à Palaiseau (91120) : un tour complet avant de traiter les mites',
    paras: [
      'Vous avez vu passer un papillon. C’est un signal, pas une position. Il a pu naître dans ce placard, dans celui d’à côté ou dans un sac laissé près de la porte. Si l’on fonce sur le premier point qui clignote, on vide un meuble sain. Notre **société de désinsectisation** effectue d’abord un tour d’horizon : cuisine, chambre, entrée, annexes. Elle ne pose son matériel qu’une fois la source située.',
      'À Palaiseau, l’horizon est large. La commune monte de **47 mètres** au bord de l’Yvette à **159 mètres** sur le plateau de Saclay (Wikipédia) et loge **37 471 habitants** sur **11,66 km²** (Insee). On y trouve des villas de villégiature, un grand ensemble, des pavillons, des écoles sur le plateau, et une part notable de petits logements : **18,9 %** des résidences principales n’ont qu’une seule pièce. Balayer un studio prend peu de temps. Balayer une villa avec combles et sous-sol, c’est une autre portée.',
      'Le trajet depuis Saint-Maurice passe par l’A86, l’A6 et l’A10. Nos techniciens, titulaires du **Certibiocide**, le font tous les jours, y compris le dimanche. Quand le signal vient d’ailleurs, nous changeons de fréquence : de petites marques groupées sur la peau conduisent à la page [punaises de lit à Palaiseau](/punaises-de-lit/palaiseau), une colonne d’ouvrières sur l’évier à celle des [fourmis à Palaiseau](/fourmis/palaiseau).',
    ],
  },
  chiffres: [
    { valeur: '18,9 %', texte: 'des résidences principales de Palaiseau ont une seule pièce : provisions, manteaux et lit y tiennent dans le même rayon.', source: INSEE },
    { valeur: '17,7 %', texte: 'des ménages ont emménagé depuis moins de deux ans. Un placard qui change de mains garde parfois les cocons du précédent.', source: INSEE },
    { valeur: '20 °C', texte: 'environ : le seuil à partir duquel la mite alimentaire devient papillon. Un logement chauffé l’atteint en plein hiver.', source: WIKI_PLODIA },
    { valeur: '4 jours', texte: 'à −18 °C pour assainir un petit sac de graines douteux, selon l’université du Kentucky.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Palaiseau : cinq secteurs à balayer, de la vallée au plateau',
    intro: 'Maisons de bourg dans la vallée, villas sur le coteau, pavillons et campus sur la hauteur. Les zones d’ombre ne se trouvent pas au même endroit dans une maison de bourg et dans une résidence de campus.',
    zones: [
      {
        nom: 'La rue de Paris et le vieux centre',
        texte: 'L’ancienne route de Chartres traverse le bourg, avec ses maisons serrées et ses ruelles pavées. Zone d’ombre principale : **l’épaisseur**. Placards pris dans les murs, planchers doublés, caves anciennes : les cachettes peuvent s’y superposer. Un tour rapide donne un bon écho sur les étagères, aucun derrière elles. Nous déposons les tablettes, aspirons les niches et descendons à la cave si des lainages ou des denrées y sont gardés.',
        photo: photoVille('palaiseau', 'rue-pie-voleuse.jpg', 'Rue pavée du vieux centre bordée de maisons anciennes aux volets bleus et d’une lanterne, à Palaiseau', 'Le **vieux centre** de Palaiseau : dans un placard mural ancien, les cocons de mites se logent derrière les tablettes.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_la_Pie_voleuse.jpg'),
      },
      {
        nom: 'Lozère, ancienne villégiature',
        texte: 'Le long du coteau boisé, des villas ont été bâties pour les beaux jours, avec un grand jardin autour. Zone d’ombre : **le haut**. Une chambre d’amis fermée tout l’hiver, une malle de couvertures, un nid resté sous l’avant-toit. La mite des vêtements s’accommode très bien de pièces où personne n’entre. Commencez le balayage par la porte que vous ouvrez le moins, elle a le plus à dire.',
        photo: photoVille('palaiseau', 'lac-lozere.jpg', 'Lac de Lozère aux eaux calmes, avec des arbres sur la rive et de petits pontons de bois, à Palaiseau', 'Le **lac de Lozère** : dans une villa du coteau, la chambre inoccupée se contrôle avant la penderie de tous les jours.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:LacLozerePalaiseau.JPG'),
      },
      {
        nom: 'Le campus et les logements étudiants du plateau',
        texte: 'Autour du grand lac artificiel, écoles et résidences forment presque une ville à part. Zone d’ombre : **l’occupant précédent**. Quand un logement change de locataire après chaque année d’études, un paquet de céréales oublié au fond d’un meuble haut suffit à transmettre l’insecte. Faites le tour à vide, le jour de l’arrivée : perçages, rails, dessus de placard, angle du plafond. Quelques minutes de lampe torche avant de poser les cartons.',
        photo: photoVille('palaiseau', 'plateau-lac.jpg', 'Le grand lac artificiel et les bâtiments d’un campus sur le plateau de Saclay à Palaiseau', 'Le **campus du plateau** : dans une chambre qui change d’occupant, les mites alimentaires peuvent venir du placard, pas des courses.', 'David Monniaux', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecole_Polytechnique_France_seen_from_lake_DSC03389.JPG'),
      },
      {
        nom: 'Le Plateau pavillonnaire, au pied du radar',
        texte: 'Pavillons et quartiers neufs voisinent avec les champs. Faut-il accuser la moisson ? Rien ne permet de l’affirmer pour des mites : elles vivent de denrées stockées et de laines rangées, celles de la maison. Zone d’ombre : **le garage**. Sac de croquettes, graines à semer, bottes doublées de laine, tapis de voiture en réserve. Faites passer le faisceau par là avant de vider le moindre tiroir de cuisine.',
        photo: photoVille('palaiseau', 'ancien-radar.jpg', 'La coupole blanche de l’ancien radar sur le plateau de Saclay à Palaiseau', 'L’**ancien radar** : contre les mites aussi, on balaie toute la maison, garage compris, avant de désigner un placard.', 'JordanHouet', 'CC0', 'https://commons.wikimedia.org/wiki/File:Ancien_radar_de_Palaiseau.jpg'),
      },
      {
        nom: 'Les Garennes, le Pileu et les Joncherettes',
        texte: 'Les **Hautes et Basses-Garennes** forment le grand ensemble de la ville, le **Pileu** et les **Joncherettes** ses secteurs résidentiels. Zone d’ombre : **la cloison**. En immeuble, un signal peut venir de l’autre côté du mur. On le vérifie en comparant : papillons partout, larves dans une seule cuisine, la source est là, et le traitement s’y concentre. En résidence, un simple échange sur le palier vaut parfois mieux qu’un deuxième grand ménage.',
        photo: photoVille('palaiseau', 'vallee-yvette.jpg', 'La vallée de l’Yvette vue depuis les hauteurs de Palaiseau, champs, toits et viaduc au loin', 'La **vallée de l’Yvette** vue des hauteurs : en maison comme en immeuble, la recherche des mites s’étend au-delà de la première pièce.', 'M. Henrot', 'CC0', 'https://commons.wikimedia.org/wiki/File:Palaiseau_-_Vall%C3%A9e_de_l%27Yvette_vue_de_la_vall%C3%A9e_haute_de_Palaiseau.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Palaiseau : quatre signaux et leur interprétation',
    intro: 'Un écho n’a de valeur que si l’on sait le lire. Pour chaque image, ce qu’elle prouve, et la direction dans laquelle elle envoie.',
    items: [
      {
        nom: 'Signal mobile, deux teintes',
        texte: 'Il traverse la cuisine le soir et se pose, ailes jointes : **claires en haut, cuivrées en bas**. C’est la mite alimentaire. Direction : les produits secs, dans la pièce ou à côté. Attendez-vous à trouver des larves plutôt qu’un nid ; leur mère a semé **100 à 300 œufs** à même la denrée ou tout près.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : un signal qui envoie vers les farines, les noix et les croquettes.' },
      },
      {
        nom: 'Signal éteint',
        texte: 'L’insecte mort ne bouge plus, mais il fixe un point sur la carte. Sur le dessus d’un meuble haut, il désigne la **ligne du plafond** ; au fond d’une boîte, il désigne la boîte. Ses deux couleurs restent visibles en éclairant de côté. Laissez-le en place le temps d’une photo d’ensemble.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : sa position dans la pièce aide à retrouver les cocons.' },
      },
      {
        nom: 'Signal furtif',
        texte: 'Un éclat doré, un pli qui bouge, puis rien. La mite des vêtements, **7 à 10 mm**, se dérobe à la lumière et ne traverse guère une pièce éclairée. Direction : laine, soie, plume, feutre, dans un rayon très court. L’adulte ne mange pas ; ce sont ses larves, invisibles depuis la porte, qu’il faut débusquer.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée et fuyante, elle se montre rarement loin de la laine.' },
      },
      {
        nom: 'Signal fixe, sur l’étoffe',
        texte: 'Une plage amincie, un trou aux bords rongés, des **fourreaux de soie** accrochés près d’une couture : ici, la position est exacte. Les larves étaient là, peut-être y sont-elles encore. Les crottes ont pris la couleur du fil. Si la soie manque et que des peaux velues la remplacent, l’appareil indique un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites** sur un lainage : le seul signal qui donne la position précise des larves.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi l’on détecte trop tard des mites à Palaiseau',
    paras: [
      'Parce qu’on regarde quand elles volent, et qu’elles volent en dernier. Avant le premier papillon de cuisine, il y a eu des œufs, éclos en **deux à quatorze jours**, puis des larves occupées à manger dans l’obscurité d’un sachet. Le signal arrive donc à la fin de l’histoire. Plus vous voyez d’insectes, plus l’infestation est ancienne, relève l’université du Kentucky. Une quinzaine de papillons ne datent pas d’hier.',
      'Parce que le studio brouille les ondes. **46,9 %** des ménages palaisiens comptent une seule personne (Insee), et dans une pièce unique, le bureau, la penderie et les étagères à pâtes se touchent. Un papillon posé sur un manteau n’est pas forcément une mite des vêtements. Regardez ses ailes avant de laver toute la garde-robe : deux couleurs, et c’est le placard à provisions qu’il faut ouvrir.',
      'Parce que l’on s’absente. Vacances universitaires, stage à l’étranger, résidence secondaire : **5,4 %** des logements de la commune sont occasionnels ou secondaires (Insee). Un paquet de semoule ouvert et un chauffage maintenu offrent plusieurs semaines tranquilles à une génération complète. Avant un départ, la règle est simple : rien d’entamé hors d’un bocal, aucun lainage porté laissé en tas.',
      'Parce que l’écran reste vide, enfin, du côté de la laine. Les mites des vêtements **fuient le jour**, et leur cycle peut s’étaler sur deux ans. Personne ne les voit, donc personne ne cherche. Un contrôle programmé fait ce que le hasard ne fera pas : à l’automne et au printemps, on décroche le vêtement du fond, on retourne un coin de tapis, on ouvre la valise. Deux tours par an, et un traitement éventuel reste limité à un meuble au lieu de gagner tout l’étage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Palaiseau (91120) : détecter, situer, traiter, suivre',
    etapes: [
      { t: 'Détecter', x: 'Tout commence par votre signal : une photo, une vidéo, une description. Nous identifions l’insecte et annonçons le prix du **traitement**, **120 € TTC au plus bas** pour une seule pièce. Au-delà, ou pour un local professionnel, un devis est établi ([nos tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Situer', x: 'Le technicien fait le tour, sans sauter de pièce. Denrées, textiles, tapis, dessus de meubles, cellier, garage : chaque lieu est déclaré sain ou suspect. À la fin, il reste un foyer, quelquefois deux, et l’on sait où porter l’effort.' },
      { t: 'Traiter', x: 'La source est retirée. Les cocons partent à l’**aspirateur**, les surfaces solides reçoivent la **vapeur sèche**, les étoffes précieuses un séjour au **froid**. Pour les vides hors de portée, un **insecticide** de professionnel, posé en filet dans la fente. Nourriture, vêtements et literie n’en reçoivent jamais.' },
      { t: 'Suivre', x: 'Un **piège à phéromones** reste en veille et signale les mâles. S’il se tait, tout va bien. S’il reprend, la **garantie d’un an** permet de revenir si besoin. Une attestation est remise sur demande au locataire, au propriétaire ou au gestionnaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Palaiseau (91120) : cinq signaux types, cinq sources',
    cas: [
      { t: 'La chambre meublée de la rentrée', x: 'Situation type : l’étudiant pose ses valises, trois papillons décollent. Rien n’a encore été cuisiné. La source est antérieure : débris dans un meuble haut, cocons dans les perçages. Photos au bailleur, placards aspirés et traités à vide, puis premières courses.' },
      { t: 'La villa rouverte au printemps', x: 'Imaginons une maison peu habitée en hiver. Les rideaux de laine sont clairsemés du bas, un fauteuil perd son garnissage de plumes. Le tour complet montre deux pièces atteintes sur sept. Nous les traitons, et contrôlons les cinq autres sans y appliquer de produit.' },
      { t: 'Le pavillon au chien', x: 'Supposons des papillons dans la cuisine et rien dans les placards. L’écho vient de la buanderie, où le sac de croquettes reste ouvert contre la machine à laver, au chaud. Le sac est jeté, la niche technique aspirée, les fentes traitées. Le nouveau sac va dans un bac fermé.' },
      { t: 'Deux signaux dans la même pièce', x: 'Un studio imaginaire, des ailes cuivrées près de l’évier et des trous dans un bonnet. Coïncidence, mais elle existe : deux espèces, deux sources à trois mètres. Nous traitons le meuble à provisions et la penderie le même jour, avec des méthodes différentes.' },
      { t: 'La cafétéria d’un site de recherche', x: 'Prenons un point de restauration qui trouve des larves dans une boîte de muesli. Contrôle des produits secs, mise à l’écart du lot, aspiration des rayonnages, traitement des fissures après la fermeture. Les distributeurs voisins sont inspectés, car un biscuit écrasé y compte comme une réserve.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Palaiseau : étudiant, propriétaire, résidence, qui paie le traitement ?',
    paras: [
      'La date du premier signal décide de presque tout. **Après** votre installation, avec une source dans vos courses ou vos textiles, le coût vous incombe. Cela vaut pour un bail de neuf mois comme pour une maison achetée il y a vingt ans.',
      '**Avant** votre installation, le propriétaire est concerné. L’article 6 de la loi du 6 juillet 1989 lui demande un logement exempt de toute infestation d’espèces nuisibles et parasites ; un logement envahi par des animaux nuisibles n’est pas décent, précise service-public.fr. À Palaiseau, où **53,9 %** des ménages louent (Insee), le tour à la lampe le jour de l’état des lieux est la meilleure des assurances. Notez, photographiez, envoyez par écrit.',
      'Quand le signal traverse les murs, il faut remonter au **gestionnaire** de la résidence ou au **syndic**. La désinsectisation des parties communes peut être comprise dans les charges récupérables auprès des locataires. Notre article [qui paie contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) donne le détail, situation par situation.',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement anti-mites à Palaiseau ?', a: 'Une chambre, une cuisine ou une penderie se traite **dès 120 € TTC**. Villa, plusieurs pièces, commerce : le devis est gratuit et se prépare sur photo. Le détail est accessible sur la page [prix des mites](/tarifs/mites).' },
    { q: 'Je suis étudiant sur le plateau : que faire contre des mites avec un petit budget ?', a: 'Commencez par savoir si elles étaient là avant vous ; si oui, écrivez au bailleur avec des photos. Sinon, limitez l’étendue : jetez l’aliment touché, enfermez les autres, aspirez les angles. Une seule pièce à traiter reste au premier palier du tarif.' },
    { q: 'La cuisine commune de ma résidence est infestée, à qui le dire ?', a: 'Au gestionnaire, tout de suite et par écrit. Une cuisine partagée demande une action d’ensemble : casiers vidés le même jour, denrées triées par chacun, fentes traitées. Un seul étage de placard oublié peut relancer les papillons. Tant que les casiers ne sont pas tous vérifiés, gardez vos propres provisions dans votre chambre, en boîtes fermées.' },
    { q: 'Les champs du plateau de Saclay amènent-ils des mites dans les maisons ?', a: 'Rien ne permet de l’affirmer. Les mites alimentaires d’un logement vivent de produits secs stockés, et celles des vêtements de matières animales. Cherchez la source sous votre toit : garage, cellier, dressing.' },
    { q: 'Ma maison de Lozère reste vide une partie de l’année : quelles précautions ?', a: 'Aucune denrée entamée hors bocal, des textiles en laine propres et sous housse étanche, des tapis aspirés sur les deux faces. À chaque retour, faites le tour des pièces avant de défaire les bagages, une lampe à la main. Un foyer repéré tôt se limite à un sachet ou à une malle ; laissé jusqu’aux vacances suivantes, il peut gagner une deuxième pièce.' },
    { q: 'Je pars six mois en stage : comment laisser mon studio ?', a: 'Videz le placard à provisions ou transvasez tout en bocaux. Lavez les lainages avant de les enfermer. Passez l’aspirateur dans les rainures. Demandez aussi à la personne qui garde les clés d’y jeter un œil. Laisser un sachet ouvert derrière soi, c’est offrir une demi-année à des larves.' },
    { q: 'Aux Garennes, mes papillons viennent-ils du voisin ?', a: 'Vérifiez d’abord l’absence de larves dans vos propres paquets. Si tout est net, la source peut être ailleurs, car une mite alimentaire vole d’un logement à l’autre. Le bailleur est alors le mieux placé pour organiser un contrôle.' },
    { q: 'Intervenez-vous dans les résidences et les entreprises du plateau ?', a: 'Oui, sur devis, avec un créneau choisi selon l’occupation des lieux : tôt, le soir, le week-end. Compte rendu et attestation sont prévus. Les conditions sont exposées sur la page [professionnels](/professionnels).' },
    { q: 'Combien de papillons faut-il voir avant d’appeler ?', a: 'Il n’y a pas de seuil. Un seul individu bien identifié justifie d’ouvrir les paquets. Deux ou trois par semaine signifient qu’une source fonctionne. Au-delà, l’installation est ancienne, et un traitement évite de repartir pour un cycle.' },
    { q: 'Où regarder en premier dans une cuisine ?', a: 'Au plafond, puis en bas. Les larves repues montent y tisser leur cocon : un angle garni de soie indique la bonne pièce. Redescendez ensuite vers les paquets les plus proches et les plus anciens.' },
    { q: 'Où regarder en premier dans une chambre ?', a: 'Au bout de la penderie, là où pend ce qui ne sert plus. Continuez par le dessous du lit, les bords du tapis, le dessus de l’armoire. Les larves évitent les endroits où l’on passe et ceux que l’on éclaire.' },
    { q: 'Quels aliments peuvent cacher des larves ?', a: 'Farines, semoule, riz, pâtes, noix, fruits secs, légumineuses, chocolat, cacao, café, thé, épices, lait en poudre, croquettes, graines. Les produits frais ne sont pas concernés. Notre article sur [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) les passe en revue.' },
    { q: 'La mite est-elle un risque pour la santé ?', a: 'Elle ne pique pas, et aucune transmission de maladie n’est connue. Les personnes sensibles peuvent réagir à la mite des vêtements par une allergie. Un avis médical s’impose si vous toussez ou si votre peau réagit.' },
    { q: 'Les mites reviennent chaque automne : est-ce la saison ?', a: 'C’est plutôt le moment où vous rouvrez les pulls. Les larves ont travaillé sans être vues pendant les mois chauds. Déplacez le contrôle : regardez aussi en juillet, et ne rangez que du linge propre.' },
    { q: 'Mon piège à phéromones n’attrape rien : suis-je tranquille ?', a: 'Pas tout à fait. Il est conçu pour une espèce et pour ses mâles. Placé dans la mauvaise pièce ou prévu pour l’autre mite, il reste vide quoi qu’il arrive. Il complète un examen, il ne le remplace pas.' },
    { q: 'Le froid du balcon peut-il tuer les larves dans un pull ?', a: 'Non, il n’est ni assez bas ni assez constant. Pour un textile, il faut au moins deux semaines entre −18 et −20 °C, dans un sac fermé. Un congélateur domestique convient aux petites pièces.' },
    { q: 'Que penser des plaquettes de cèdre et des boules antimites ?', a: 'Les premières sont rarement efficaces, selon l’université du Kentucky. Les secondes, lorsqu’elles contiennent du paradichlorobenzène, relèvent d’un biocide interdit dans l’Union européenne depuis 2008. Ni les unes ni les autres ne suppriment un foyer.' },
    { q: 'Mes animaux doivent-ils sortir pendant l’intervention ?', a: 'Parlez-nous d’eux lors du devis. L’aspiration, la vapeur et le froid n’emploient pas de produit. Si une fissure est traitée à l’insecticide, le technicien précise la durée pendant laquelle la pièce reste fermée.' },
    { q: 'Traitez-vous aussi les mites dans les communes proches ?', a: 'Oui, à commencer par la voisine du nord-est : [mites à Massy](/mites/massy). Le reste de l’Île-de-France est couvert par notre [service de désinsectisation des mites](/services/mites).' },
    { q: 'Quelles informations donner lors du premier appel ?', a: 'La pièce, le nombre d’insectes, la date du premier et votre statut, locataire ou propriétaire. Une photo complète le tout. Le **07 68 07 72 19** est joignable tous les jours, WhatsApp aussi, et le devis ne vous coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Palaiseau', 'relief, quartiers, plateau de Saclay'),
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    UKY_612,
    UKY_609,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Palaiseau (91120) : le relevé en 7 points',
      points: [
        '**Le papillon** donne l’alerte, la larve donne la source.',
        '**Ailes bicolores** : cap sur les produits secs, où qu’ils soient rangés.',
        '**Éclat doré** : cap sur la laine, la soie, la plume et les tapis.',
        '**Un tour complet** vaut mieux que trois fouilles du même placard.',
        '**Traitement** : aspirer, chauffer, refroidir, et n’employer un insecticide que dans les vides.',
        '**Coût** : à compter de 120 € TTC par pièce unique, sinon devis ([page tarifs](/tarifs/mites)).',
        '**Urgence** : aucun jour fermé, aucun supplément le soir, douze mois de garantie.',
      ],
    },
    barometre: 'Chaque valeur citée est reliée à son origine, tout en bas de la page. Si vos lainages sont touchés, poursuivez avec [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Signal illisible ? Notre galerie [identifier un nuisible](/identifier-nuisible) rassemble les insectes que l’on confond avec des mites, photos à l’appui.',
    methodes: {
      titre: 'Élimination des mites : adapter la portée de chaque méthode',
      intro: 'Chaque technique a un rayon d’action. En connaître la limite évite d’attendre d’un outil ce qu’un autre fait mieux.',
      items: [
        { t: 'Portée immédiate : l’aspirateur', x: 'Il prend ce qui est à découvert ou au bord d’une fente. Rapide, il allège tout de suite l’infestation et prépare la suite. Son sac est éliminé en fin de visite.' },
        { t: 'Portée de surface : la vapeur sèche', x: 'Elle couvre une étagère, un bord de tapis, une assise. Sous sa chaleur, œufs et larves accessibles meurent. Les matières sensibles en sont dispensées.' },
        { t: 'Portée de cœur : le froid', x: 'Il pénètre toute l’épaisseur d’un lainage, à condition d’y mettre le temps : quatorze jours au moins, dans un emballage étanche, à −18 °C ou en dessous.' },
        { t: 'Portée cachée : l’insecticide', x: 'Quelques applications précises derrière un coffrage ou sous une plinthe. Utile quand les larves se sont dispersées, superflu quand la source tient dans une boîte. Ce choix se discute avec vous avant le traitement, jamais après.' },
        { t: 'Portée de veille : le piège', x: 'Il ne traite rien. Il guette les mâles pendant des semaines et vous dit si le silence est réel.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses mites à une société de désinsectisation à Palaiseau : ce que vous y gagnez',
      items: [
        { t: 'Une lecture juste', x: 'Nous distinguons un visiteur isolé d’une installation, et une mite d’un anthrène, avant d’engager vos frais.' },
        { t: 'Un tour sans angle mort', x: 'Combles, cave, garage, dessus de placard : la visite suit un ordre et ne s’arrête pas au premier résultat.' },
        { t: 'Un prix donné à distance', x: 'Vous l’avez avant la visite, et il est le même à midi qu’à vingt heures.' },
        { t: 'Des moyens variés', x: 'Chaleur, froid, aspiration, produit certifié : la matière commande, le technicien s’adapte.' },
        { t: 'Un passage discret', x: 'Dans une résidence ou une petite rue, le véhicule banalisé évite les questions. Il suffit de le demander.' },
        { t: 'Une preuve à transmettre', x: 'L’attestation, utile à la fin d’un bail étudiant comme devant un syndic, complète la garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Avant le technicien à Palaiseau : garder le signal lisible',
      faire: [
        'Relever **où** le papillon s’est posé, avec une photo de la pièce.',
        'Ouvrir un à un les **produits secs**, au-dessus de l’évier.',
        'Enfermer séparément **denrées douteuses** et textiles troués.',
        'Éclairer les **angles du plafond** avec une lampe, de côté.',
        'Prévenir le **propriétaire** si vous venez d’emménager.',
      ],
      eviter: [
        'Saturer la pièce d’**aérosol** : il souille les aliments sans atteindre les larves.',
        'Déménager un carton de lainages **sans l’ouvrir**.',
        'Laver le mur avant d’avoir **photographié les cocons**.',
        'Se contenter d’**un seul placard** parce qu’il était touché.',
        'Laisser des provisions ouvertes pendant une **longue absence**.',
      ],
      note: 'Une hésitation entre les deux espèces ? Le comparatif [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) sert de légende à vos photos.',
    },
    tarifsIntro: 'Un studio du plateau et une villa du coteau n’ont pas la même surface à balayer. Le devis d’un traitement palaisien tient compte du nombre de pièces, de l’espèce et des objets fragiles ; il vous parvient avant que l’on fixe une heure.',
    garantie: {
      titre: 'Un nouveau signal après le traitement à Palaiseau ? La garantie d’un an',
      paras: [
        'L’écran ne se vide pas toujours d’un coup. Un cocon fermé avant notre visite peut livrer son papillon après elle. Ce signal-là s’affaiblit de lui-même : un individu, puis plus rien. Envoyez-nous une photo si vous préférez en avoir le cœur net.',
        'Un signal qui se renforce est différent. De jeunes larves, des captures en hausse, un lainage propre de nouveau entamé : nous reprenons le balayage si besoin, en commençant par les zones que la première visite avait déclarées saines. La garantie vous accompagne **douze mois**, quelle que soit la mite en cause.',
      ],
    },
    pros: {
      titre: 'Écoles, laboratoires, restaurants de Palaiseau : une veille contre les mites',
      intro: 'Grandes écoles, centres de recherche, commerces de la rue de Paris : chaque lieu a ses horaires, ses règles d’accès et sa manière de stocker. Le traitement s’organise autour d’eux. Nous établissons un devis après échange.',
      items: [
        { t: 'Résidences pour étudiants', x: 'Un contrôle entre deux années, logement vide, détecte cocons et débris. Le traitement des meubles se fait alors sans rien déplacer.' },
        { t: 'Restauration collective', x: 'Inspection des lots secs, des palettes et des fissures. La réglementation européenne sur l’hygiène (CE n° 852/2004) impose de tenir les nuisibles à distance.' },
        { t: 'Commerces de la rue de Paris', x: 'Épicerie, prêt-à-porter, retouche : le stock est vérifié rideau tiré, et les articles suspects sont isolés avant d’en toucher d’autres.' },
        { t: 'Collections et matériel en feutre ou en laine', x: 'Réserves, panneaux acoustiques, tapis : les textiles oubliés d’un bâtiment se contrôlent comme une garde-robe, avec un traitement par le froid pour les pièces rares.' },
      ],
    },
    prevention: {
      titre: 'Rester en veille : cinq habitudes contre les mites à Palaiseau',
      items: [
        { t: 'Deux balayages par an', x: 'Au printemps et à l’automne, un tour complet, du plafond de la cuisine au fond de la valise.' },
        { t: 'Des contenants transparents', x: 'Un bocal en verre bien fermé laisse voir la première larve et l’empêche de sortir.' },
        { t: 'Des lainages propres au repos', x: 'Sans sueur ni taches, puis sous housse close : le vêtement cesse d’émettre.' },
        { t: 'Un départ préparé', x: 'Avant des vacances ou un stage, on termine les paquets ouverts et l’on vide la poubelle.' },
        { t: 'Un arrivage contrôlé', x: 'Meuble d’occasion, tapis donné, carton d’un ancien logement : on examine à la lumière avant d’installer.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Palaiseau (91120) : transmettre, puis agir',
      paras: [
        'État des lieux de sortie imminent, denrées contaminées dans une cuisine collective, robe de famille déjà entamée : une **urgence** se reconnaît à son échéance. Donnez-nous cette date dès les premiers mots. Nous travaillons le soir, le week-end et les jours fériés, au tarif ordinaire.',
        'Par téléphone au **07 68 07 72 19** ou par WhatsApp, notre **exterminateur de mites** interprète votre photo, vous indique quoi isoler et propose un rendez-vous. Le traitement anti-mites commence déjà par ce premier geste.',
      ],
    },
    mairieNote: 'La **mairie de Palaiseau** n’a pas de rôle à jouer pour des mites dans un studio ou une villa. Selon la source, contactez le **bailleur**, la **résidence** ou le **syndic** ; l’administration communale reste compétente pour les logements insalubres.',
  },
}

export default fiche
