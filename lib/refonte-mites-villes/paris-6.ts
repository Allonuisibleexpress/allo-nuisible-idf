// Mites à Paris 6e (25/12/2026). Angle : les fentes du bâti ancien ; parquets, plinthes, moulures, placards muraux, caves voûtées.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-6.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75106', 'Paris 6e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une lame de parquet disjointe, une moulure décollée, un placard taillé dans un mur épais : les vieux immeubles du 6e ont du charme et des fentes. Les larves de mites s’y retirent, hors de portée du chiffon. Nous allons les chercher jusque dans l’interstice, côté cuisine comme côté lainages.',
  societe: {
    titre: 'Société de désinsectisation à Paris 6e (75006) : déloger les mites des murs anciens',
    paras: [
      'Vous avez nettoyé, trié, aéré, et un papillon traverse encore la pièce à la tombée du jour. L’explication tient parfois à quelques millimètres : l’espace entre une étagère et le mur, le jour sous une plinthe, le joint d’un parquet. Le 6e possède des immeubles qui comptent parmi les plus anciens de la rive gauche. Pour une **société de désinsectisation**, cela veut dire travailler avec un embout fin et de la patience : un bon traitement tient à la précision, pas au volume de produit.',
      'Encore faut-il savoir qui se cache. La **mite alimentaire** quitte sa nourriture une fois repue pour tisser son cocon à l’écart, de préférence en hauteur. La **mite des vêtements** laisse ses larves au contact de la laine, de la soie, du feutre ou des plumes, dans l’ombre d’un tapis ou d’un placard profond. La première a mangé dans votre cuisine, la seconde dans vos étoffes. La fente est la même, le traitement ne l’est pas.',
      'L’arrondissement réunit **40 389 habitants** sur **2,15 km²** (Insee), entre la Seine, le Luxembourg et Montparnasse. Notre équipe **Certibiocide** y vient depuis Saint-Maurice, chaque jour de la semaine, le soir au même prix que le matin. Et si ce qui sort de la plinthe court à toutes pattes, il s’agit d’un autre dossier : [cafards à Paris 6e](/cafards/paris-6).',
    ],
  },
  chiffres: [
    { valeur: '40 389', texte: 'personnes habitent le 6e, pour 2,15 km², soit 18 778 au km². Entre deux logements, il n’y a parfois qu’une cloison et ses passages de tuyaux.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'la longueur d’une larve de mite alimentaire prête à se transformer. Assez petite pour disparaître derrière une moulure.', source: WIKI_PLODIA },
    { valeur: '1 mois à 2 ans', texte: 'l’écart possible pour le cycle de la mite des vêtements : une larve peut patienter longtemps sous un tapis que personne ne soulève.', source: UKY_609 },
    { valeur: '30 à 300 jours', texte: 'pour la mite alimentaire, de l’œuf à l’adulte. Un cocon oublié dans un angle peut livrer son papillon bien après le grand ménage.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Paris 6e : à chaque quartier ses recoins',
    intro: 'Monnaie, Odéon, Notre-Dame-des-Champs, Saint-Germain-des-Prés : les quatre quartiers officiels n’ont pas le même bâti. Voici cinq secteurs, et l’endroit que notre lampe éclaire d’abord dans chacun.',
    zones: [
      {
        nom: 'Rue de Seine et quartier de la Monnaie : le parquet',
        texte: 'Galeries, hôtels particuliers et immeubles anciens se suivent **rue de Seine** jusqu’aux quais. Si votre logement a conservé un vieux parquet, ses joints ouverts retiennent ce que l’aspirateur survole. Sous un tapis de laine, des larves de mite des vêtements peuvent s’y replier. Nous roulons le tapis, nous passons l’embout **lame après lame**, puis nous examinons l’envers de la trame avant de la reposer.',
        photo: photoVille('paris-6', 'rue-de-seine.jpg', 'La rue de Seine et ses immeubles anciens', 'La **rue de Seine** : sous un tapis de laine, les joints d’un vieux parquet se nettoient lame après lame.', 'Ralf Treinen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris,_Rue_de_Seine.jpg'),
      },
      {
        nom: 'Rue de Buci : le placard de cuisine sur mesure',
        texte: 'Restaurants, terrasses et commerces de bouche animent la **rue de Buci**, au pied d’immeubles anciens. Un meuble de cuisine ajusté contre un mur irrégulier laisse un vide derrière lui. Des miettes de biscuit y tombent, une larve de mite alimentaire s’y glisse. Quand le fond du placard se démonte sans dommage, nous regardons derrière ; sinon, l’aspiration se fait par les côtés.',
        photo: photoVille('paris-6', 'rue-de-buci.jpg', 'La rue de Buci, ses commerces et ses passants', 'La **rue de Buci** : derrière un placard posé contre un mur irrégulier, un vide suffit à cacher des cocons de mites.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_Buci_(Paris)_2012-09-20.jpg'),
      },
      {
        nom: 'Saint-Germain-des-Prés : la cave voûtée',
        texte: 'Autour de l’**église Saint-Germain-des-Prés**, cafés, hôtels et boutiques occupent des immeubles dont les sous-sols servent de réserve. Une voûte de pierre a mille creux, mais la mite ne mange pas la pierre : ce sont les objets posés dessous qui comptent. Rouleau de moquette, fauteuil garni, sac de denrées. Nous visitons la **cave** avec une seule question : qu’y a-t-il ici qu’une larve puisse consommer ?',
        photo: photoVille('paris-6', 'saint-germain-des-pres.jpg', 'Le clocher de l’église Saint-Germain-des-Prés et la place', '**Saint-Germain-des-Prés** : dans une cave ancienne, on cherche la laine et les denrées, pas les creux de la pierre.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1020882_Paris_VI_Place_Saint-Germain-des-pr%C3%A8s_Eglise_rwk.JPG'),
      },
      {
        nom: 'L’Odéon et les écoles : la chambre d’étudiant',
        texte: 'Près du **théâtre de l’Odéon**, librairies, cinémas et établissements d’enseignement donnent le ton. Dans une petite chambre louée à l’année universitaire, la valise de pulls peut côtoyer le paquet de céréales. Les deux mites y sont possibles, à un mètre l’une de l’autre. Nous séparons les pistes : **étagère, prise d’air, tringle** pour la cuisine de fortune ; dessous de lit et fond de valise pour les tricots.',
        photo: photoVille('paris-6', 'theatre-de-l-odeon.jpg', 'La façade à arcades du théâtre de l’Odéon', 'Le **théâtre de l’Odéon** : dans une chambre d’étudiant du quartier, provisions et lainages demandent deux recherches distinctes.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_de_l%27Od%C3%A9on,_place_Paul-Claudel,_Paris_6e.jpg'),
      },
      {
        nom: 'Autour du Luxembourg : la corniche et le nid',
        texte: 'Rue Guynemer ou rue de Vaugirard, des immeubles bordent le **jardin du Luxembourg** et ses 22,45 hectares. Là où il y a de grands arbres, il y a des oiseaux, et un nid peut finir abandonné sur une corniche ou sous un toit. Ses **plumes** conviennent aux larves de la mite des vêtements. Si les trous apparaissent dans la chambre la plus proche des combles, nous demandons à voir l’extérieur de la fenêtre et le dessous de la toiture.',
        photo: photoVille('paris-6', 'jardin-du-luxembourg.jpg', 'Le grand bassin du jardin du Luxembourg et ses promeneurs', 'Le **jardin du Luxembourg** : un nid vide sur la corniche d’un immeuble voisin peut nourrir des mites des vêtements.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_6e_Jardin_du_Luxembourg_Bassin_127.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Paris 6e : reconnaître la mite sortie de la fente',
    intro: 'Un insecte furtif se laisse rarement photographier du premier coup. Voici quatre points de comparaison, y compris pour celui que vous n’avez trouvé que mort ou deviné à ses traces.',
    items: [
      {
        nom: 'Au mur de la cuisine : la pyrale des fruits secs',
        texte: 'Ailes repliées, elle ressemble à une écharde bicolore : **claire à l’attache, cuivrée à la pointe**. Elle peut se poser loin des aliments, ce qui trompe. Ses larves, elles, étaient dans une denrée sèche avant de gagner un angle. Repérez la fente la plus proche du plafond, puis redescendez vers l’étagère.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée ailes repliées : base claire, pointe cuivrée, facile à confondre avec un éclat de bois.' },
      },
      {
        nom: 'Dans la poussière d’une plinthe : l’adulte desséché',
        texte: 'Glissez une feuille de papier sous un meuble bas, vous ramènerez peut-être un **papillon sec**. La démarcation des couleurs persiste sur l’aile. Sa position a peu de valeur, un courant d’air a pu le pousser ; sa présence en a davantage. Elle confirme que des larves ont mangé ici, et que d’autres mangent peut-être encore.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée**, comme on peut en sortir de dessous un meuble avec une simple feuille.' },
      },
      {
        nom: 'Au bord d’un tapis : la mite des vêtements',
        texte: 'Un reflet d’**or pâle** qui file entre deux lames dès que vous soulevez la laine : voilà notre second papillon, 7 à 10 mm, ennemi de la lumière. Il ne vous a rien mangé, il n’a pas de quoi. Cherchez plutôt sa descendance, logée du côté sombre du tapis, dans un siège garni ou au creux d’un feutre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : d’un or pâle, elle se réfugie dans l’ombre au moindre mouvement du tapis.' },
      },
      {
        nom: 'Sous le meuble : les traces de repas',
        texte: 'Laine rongée au ras du sol, petits **étuis de soie**, granules qui reprennent la couleur du fil : le festin a eu lieu là où l’on ne marche pas. Photographiez avant d’aspirer. Si les seules dépouilles visibles sont hérissées de poils et que la soie manque, l’enquête bascule vers l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **restes de repas de larves** sur une laine : fibres coupées, soie et granules de la couleur du tissu.' },
      },
    ],
  },
  local: {
    titre: 'Vieux immeubles du 6e : comment une fente entretient une infestation de mites',
    paras: [
      'Une fente ne crée pas de mites, elle les **protège**. C’est la nuance que l’on oublie en cherchant à tout reboucher. Sans denrée ni laine à portée, l’insecte ne tient pas. Avec un sachet ouvert ou un tapis immobile dans la même pièce, le moindre interstice devient un vestiaire où la larve se transforme en paix. Le traitement attaque donc les deux bouts : la nourriture d’abord, l’abri ensuite.',
      'En **cuisine**, le trajet va de bas en haut. La larve part du paquet, longe le mur et s’arrête à la rencontre du plafond. Une moulure, un coffrage de tuyau, le rebord supérieur d’un meuble l’accueillent aussi bien. Vous nettoyez l’étagère, elle est deux mètres plus haut. Dans un logement chauffé autour de **20 °C**, le papillon sortira même en plein hiver, et l’on croira à une nouvelle arrivée.',
      'Dans les **pièces de vie**, le trajet est plus court. Les larves de la mite des vêtements restent près de leur repas : bord de tapis, dessous de fauteuil, bas de rideau doublé. Une bibliothèque haute, un piano, un canapé lourd ne bougent guère ; la bande de laine qu’ils recouvrent est la plus menacée de la pièce. Dans une galerie ou un bureau tapissé, le raisonnement est identique.',
      'Reste la question des **absences**. Le 6e est un lieu d’études, avec des écoles et des universités : si une chambre se vide pour l’été, ce qu’elle contient ne bouge plus. Un bonnet au fond d’un tiroir, un fond de muesli sur l’étagère, et la rentrée commence avec des papillons. Avant de fermer, videz, lavez, enfermez. Cela prend moins de temps que d’ouvrir chaque plinthe trois mois plus tard.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 6e (75006) : quatre étapes, du repas à la cachette',
    etapes: [
      { t: 'Repérer sans démonter', x: 'Vos photos montrent l’insecte, la pièce et l’état des boiseries. Nous en tirons un nom et un prix : **dès 120 € TTC pour une pièce**, devis gratuit pour un appartement entier, une galerie ou un restaurant ([prix contre les mites](/tarifs/mites)).' },
      { t: 'Supprimer le repas', x: 'Le technicien trouve la denrée, le tapis ou le lainage qui nourrit les larves. C’est l’étape décisive, et la plus longue dans un logement chargé. Ce qui est perdu quitte la pièce en sac clos, ce qui peut être sauvé suit sa voie : lavage, pressing ou froid.' },
      { t: 'Vider la cachette', x: 'Le traitement passe par un embout étroit dans les joints, derrière les plinthes et au-dessus des moulures, puis **vapeur sèche** là où le bois, l’enduit ou la dorure ne risquent rien. Un **insecticide** en très petite quantité peut terminer le travail dans une fissure profonde, loin de tout aliment et de tout tissu.' },
      { t: 'Surveiller l’ouverture', x: 'Un **piège à phéromones** près de la zone traitée signale les mâles encore actifs. Nous vous indiquons aussi les interstices à faire reboucher. Attestation à la demande, et garantie **un an** avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 6e (75006) : cinq recoins, cinq situations types',
    cas: [
      { t: 'La moulure au-dessus de l’évier', x: 'Situation type : une cuisine refaite, des bocaux neufs, et des papillons qui naissent toujours du même angle. Les cocons étaient antérieurs aux travaux de rangement. Le traitement porte sur la corniche, aspirée, et sur le vide qui la sépare du mur, puis nous vérifions que plus aucune denrée ouverte ne traîne en dessous.' },
      { t: 'Le tapis du bureau d’un universitaire', x: 'Imaginons une pièce tapissée de rayonnages, un kilim que rien ne soulève, un fauteuil de laine. Les livres ne sont pas en danger, le kilim si. On dégage une moitié de la pièce, on traite, on bascule de l’autre côté : inutile de déménager la bibliothèque entière.' },
      { t: 'Le placard creusé dans le mur', x: 'Profond, sombre, sans éclairage, il reçoit les manteaux hors saison. Dans ce cas de figure, le fond n’a peut-être jamais été vu. Nous le vidons, éclairons les angles, aspirons le plancher du placard et sa barre, puis appliquons la vapeur si la peinture le permet. Les manteaux ne rentrent que propres.' },
      { t: 'La galerie et son œuvre textile', x: 'Une tapisserie ou une pièce en feutre présente un amincissement suspect. Aucune initiative sur l’œuvre : elle est isolée, et la décision revient à son propriétaire ou à un restaurateur. De notre côté, nous traitons la salle vide, ses plinthes et sa réserve, et posons des pièges témoins.' },
      { t: 'L’office d’un petit hôtel', x: 'Céréales du petit-déjeuner, sucre, thé, et un papillon au plafond du couloir de service. Supposons que l’office communique avec une gaine : nous vérifions les deux côtés. Les vracs changent de contenant, les fissures sont traitées après le service, et les chambres voisines font l’objet d’un simple contrôle.' },
    ],
  },
  quiPaie: {
    titre: 'Fentes, travaux, traitement : qui paie contre les mites dans un immeuble du 6e ?',
    paras: [
      'Séparons deux dépenses : **traiter** les insectes et **réparer** le bâti. La première revient à l’occupant lorsque les mites viennent de ses provisions ou de ses lainages. La seconde, une plinthe à refixer ou une corniche à reprendre, relève des règles habituelles entre locataire et propriétaire, et se discute à part.',
      'Quand le logement était **déjà touché à l’arrivée**, le bailleur est concerné au premier chef. Il doit remettre des lieux sans infestation de nuisibles ni de parasites (article 6 de la loi du 6 juillet 1989), ce que service-public.fr rappelle à propos du logement décent. Dans une chambre meublée louée pour les études, contrôlez dès le premier jour matelas, tapis et étagères, et envoyez vos constats par écrit.',
      'Si la source se trouve dans une **partie commune**, comble, corniche avec nid abandonné ou cave partagée, le syndic prend la main. Le coût de la désinsectisation peut ensuite figurer dans les charges récupérables. Un même compte rendu sert à tous les échanges : il désigne l’espèce et l’emplacement. Lecture utile avant d’écrire : [nuisibles, qui règle la note ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Des mites peuvent-elles vivre dans un parquet ancien ?', a: 'Elles peuvent s’y **réfugier**, pas s’en nourrir : le bois n’est pas à leur goût. Une larve se glisse dans un joint à proximité d’un tapis ou d’un lainage. Aspirez les lames, mais cherchez surtout la laine toute proche. Sans elle, le joint n’a plus d’intérêt pour l’insecte.' },
    { q: 'Faut-il reboucher toutes les fentes de mon appartement du 6e ?', a: 'Non, et jamais avant le traitement : on enfermerait des cocons. Une fois le foyer éliminé, nous vous signalons les quelques interstices qui méritent un joint, en général près du plafond de la cuisine et derrière le placard aux provisions.' },
    { q: 'Combien coûte une intervention contre les mites à Paris 6e ?', a: 'Le premier palier est de **120 € TTC**, pour une pièce. L’ancienneté de l’immeuble ne crée pas de supplément en soi ; ce sont les pièces à traiter et les textiles à examiner qui comptent. Devis gratuit sur photo ([voir la page tarifs](/tarifs/mites)).' },
    { q: 'La vapeur sèche risque-t-elle d’abîmer des moulures ou un parquet ciré ?', a: 'Elle peut marquer un support sensible, c’est pourquoi nous ne l’appliquons pas partout. Dorure, cire, papier ancien, colle fragile : dans ces cas, le traitement repose sur l’aspiration fine et une application très localisée. Vous validez le choix avant que nous commencions.' },
    { q: 'Mon fils étudie près de l’Odéon et trouve des papillons dans sa chambre : que lui conseiller ?', a: 'De photographier l’aile, puis d’ouvrir ses paquets : céréales, pâtes, fruits secs, chocolat. Si tout est sain, qu’il regarde ses pulls et le dessous du lit. S’il est locataire depuis peu, un message écrit au propriétaire s’impose le jour de la découverte.' },
    { q: 'Mes livres anciens sont-ils menacés par les mites ?', a: 'Le papier ne les attire pas. Une reliure en **cuir** ou un signet de laine pourrait en théorie intéresser la mite des vêtements, mais ce n’est pas là que nous cherchons d’abord. Le tapis de la bibliothèque et le fauteuil de lecture sont bien plus exposés.' },
    { q: 'Je vois des papillons beiges près d’une fenêtre qui donne sur le Luxembourg : viennent-ils du jardin ?', a: 'Les deux espèces de mites dont nous parlons vivent de denrées sèches ou de fibres animales, pas de feuillage. Un papillon de jardin peut entrer par erreur et ressortir. Si vous en voyez plusieurs, à différentes dates, envoyez-nous une image de l’aile.' },
    { q: 'Comment travaillez-vous dans un appartement où l’on ne peut pas pousser les meubles ?', a: 'Avec des embouts plats, une lampe et un miroir, en passant par les côtés et le dessous. Si un meuble cache manifestement le foyer, nous vous disons pourquoi il faut l’avancer, et de combien. Rien n’est forcé sur un sol ancien.' },
    { q: 'À quoi reconnaît-on un cocon de mite alimentaire ?', a: 'À un petit fuseau soyeux et blanchâtre, collé dans un angle, sous un rebord ou à la jonction du mur et du plafond. Il ne se trouve presque jamais au milieu d’une surface lisse. Photographiez-le, puis laissez-le en place : sa position oriente la recherche.' },
    { q: 'Boucher la grille d’aération arrêtera-t-il les mites ?', a: 'Surtout pas : l’aération du logement doit rester libre. Une mite alimentaire peut emprunter ce passage, mais le remède consiste à fermer les **denrées**, pas l’air. Si le conduit vous paraît en cause, le gestionnaire de l’immeuble peut le faire vérifier.' },
    { q: 'Peut-on assainir un plaid en mohair sans le laver ?', a: 'Oui, par le froid : **deux semaines au moins, entre −18 et −20 °C**, dans un sac bien fermé. Le nettoyage à sec est une autre option si l’étiquette l’autorise. Dans tous les cas, ne le reposez pas sur un fauteuil encore infesté.' },
    { q: 'Le congélateur sert-il aussi pour les provisions ?', a: 'Pour un petit volume sain mais exposé, oui : quatre jours à **−18 °C**, puis un contenant étanche. Il ne rend pas mangeable un paquet déjà tissé de soie. Et il ne dispense pas de nettoyer l’étagère sur laquelle le paquet était posé.' },
    { q: 'Un antimite accroché à la tringle protège-t-il un placard profond ?', a: 'Il parfume la tringle. Au fond et au sol, là où tombent les fibres, il ne change rien pour des larves installées. Quant aux boules d’autrefois, celles qui contiennent du paradichlorobenzène ne sont plus admises comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Utilisez-vous un insecticide dans une chambre ?', a: 'Seulement si l’aspiration, la vapeur et le soin des textiles ne suffisent pas, et uniquement dans les fissures. **Ni le lit, ni les vêtements** n’en reçoivent. Le délai avant de réoccuper la pièce vous est donné sur place, avant l’application.' },
    { q: 'Ai-je des mites ou des punaises de lit ?', a: 'Des trous dans la laine et un papillon doré désignent la mite, qui **ne pique pas**. Des marques sur la peau et des traces sur le matelas racontent autre chose : lisez [punaises de lit à Paris 6e](/punaises-de-lit/paris-6). Les deux peuvent se loger près d’une plinthe, d’où la confusion.' },
    { q: 'Une allergie aux mites est-elle possible ?', a: 'Des réactions allergiques sont décrites avec la mite des vêtements. Aucune maladie transmise n’est connue. Si vous éternuez en vidant un placard, laissez la pièce s’aérer et demandez l’avis d’un médecin. Précisez-le-nous aussi, nous choisirons la méthode en conséquence.' },
    { q: 'Pourquoi un seul fauteuil est-il attaqué dans tout le salon ?', a: 'Parce que sa garniture convient aux larves et pas celle des autres, ou parce qu’il est le seul que l’on n’utilise plus. Laine, feutre, plume : la matière prime. Retournez-le, regardez la toile du dessous et les plis de l’assise avant d’accuser le tapis.' },
    { q: 'Vous déplacez-vous aussi dans les arrondissements qui touchent le 6e ?', a: 'Oui. Voyez [mites à Paris 5e](/mites/paris-5), [mites à Paris 14e](/mites/paris-14), [mites à Paris 15e](/mites/paris-15), [mites à Paris 7e](/mites/paris-7) et, sur la rive droite, [mites à Paris 1er](/mites/paris-1). Notre page [traitement des mites](/services/mites) présente le reste de l’Île-de-France.' },
    { q: 'Comment savoir si une vieille trace dans un tapis est encore active ?', a: 'Aspirez la zone, notez la date, attendez quelques semaines. Des grains neufs, de la soie fraîche ou une larve blanc crème signent une activité. Rien de nouveau ? Le dégât est probablement ancien. Nous pouvons trancher plus vite avec de bonnes photos.' },
    { q: 'Quelles informations donner pour un rendez-vous ?', a: 'La pièce, l’endroit précis où l’insecte apparaît, le type de sol et l’existence d’une cave. Ajoutez vos disponibilités et le code d’accès le moment venu. Tout peut passer par WhatsApp ou par téléphone, au **07 68 07 72 19** ; le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('6e arrondissement de Paris', 'quartiers, jardin du Luxembourg, Saint-Germain-des-Prés, enseignement supérieur'),
    WIKI_PLODIA,
    UKY_609,
    WIKI_EN_PLODIA,
    WIKI_TINEOLA,
    UKY_612,
    EH_FROID,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    WIKI_PDB,
    REG_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 6e (75006) : sept choses à savoir sur leurs cachettes',
      points: [
        '**Une fente abrite**, elle ne nourrit pas : il faut trouver le repas.',
        '**En cuisine**, regardez en haut ; dans le salon, regardez dessous.',
        '**Ne rebouchez rien** avant que le foyer soit éliminé.',
        '**Bois, dorures, papiers** : la méthode s’adapte au support ancien.',
        '**Budget** : une pièce dès 120 € TTC, devis gratuit au-delà ([tarifs mites](/tarifs/mites)).',
        '**Étoffes et aliments** ne sont jamais pulvérisés.',
        '**Urgence** possible tous les jours, traitement garanti un an.',
      ],
    },
    barometre: 'Les mesures et durées données sur cette page se vérifient dans les sources du bas. Pour approfondir, choisissez votre pièce : [la cuisine et ses mites](/blog/mites-alimentaires-cuisine) ou [la penderie et les siennes](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte sort d’une plinthe et vous n’arrivez pas à le nommer ? Essayez [notre comparateur de nuisibles](/identifier-nuisible), conçu pour les petites bêtes de la maison.',
    methodes: {
      titre: 'Quel traitement anti-mites pour un parquet, une moulure ou un tapis ancien ?',
      intro: 'Dans l’ancien, le support impose sa loi. Nous partons toujours de la technique la plus douce et n’allons plus loin que si le foyer l’exige.',
      items: [
        { t: 'L’embout plat', x: 'Joints de parquet, dessus de corniche, arrière de plinthe : l’**aspiration** retire larves, œufs et cocons sans mouiller ni chauffer. Elle ouvre chaque chantier.' },
        { t: 'La chaleur sèche', x: 'Sur un carrelage, un stratifié ou une laine solide, la **vapeur** atteint ce que l’aspirateur a laissé. Sur une cire ou une dorure, nous y renonçons.' },
        { t: 'Le grand froid', x: 'Kilim de petite taille, châle, chapeau de feutre : deux semaines sous emballage étanche. La seule contrainte est de savoir attendre.' },
        { t: 'La touche de produit', x: 'Une application de précision dans une fissure inaccessible autrement, faite par un titulaire du **Certibiocide**. Le reste de la pièce n’est pas concerné.' },
        { t: 'Le témoin collant', x: 'Placé près de la cachette, le piège à phéromones retient les mâles de passage. Il renseigne sur le résultat du traitement, il n’en tient pas lieu.' },
      ],
    },
    pourquoi: {
      titre: 'Mites dans l’ancien, à Paris 6e : ce que vous gagnez à nous appeler',
      items: [
        { t: 'Une recherche au millimètre', x: 'Lampe rasante, miroir, embout étroit : nous inspectons ce qu’un ménage, même excellent, ne peut pas atteindre.' },
        { t: 'Le respect du décor', x: 'Boiseries, enduits, tapis : un essai discret précède toute vapeur, et l’on s’abstient au moindre doute.' },
        { t: 'Une explication, pas un jargon', x: 'Vous voyez la larve ou le cocon, vous comprenez son trajet, vous savez quoi modifier.' },
        { t: 'Un montant annoncé', x: 'Il est fixé avant la visite pour une pièce, sur devis pour davantage. Le dimanche ne l’alourdit pas.' },
        { t: 'Une venue sans bruit', x: 'Véhicule neutre si vous le demandez, et les mots « mite » ou « nuisible » restent chez vous.' },
        { t: 'Un suivi réel', x: 'Un an de garantie, un piège à lire, un traitement repris au bon endroit s’il le faut.' },
      ],
    },
    attente: {
      titre: 'Dans l’attente du technicien, dans le 6e : ne pas pousser les mites plus loin',
      faire: [
        '**Marquer** d’un ruban adhésif repositionnable la fente d’où sort l’insecte.',
        '**Fermer** les denrées sèches dans du verre, même celles qui semblent saines.',
        '**Soulever** un coin de tapis et noter ce que l’on y voit.',
        '**Mettre à part**, sous sac, le textile qui porte de la soie.',
        '**Prévoir l’accès** à la cave et au placard le plus profond.',
      ],
      eviter: [
        '**Mastiquer** une plinthe derrière laquelle vivent peut-être des larves.',
        '**Injecter** un aérosol dans un trou en espérant les atteindre.',
        '**Traîner** un tapis infesté d’une pièce à l’autre.',
        '**Gratter** les cocons du plafond avant la photo.',
        '**Inonder** un parquet d’eau ou de détergent.',
      ],
      note: 'Entre deux lames, vous trouvez de minuscules peaux velues ? Avant de conclure à la mite, consultez [cet article sur l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Au 6e, ce n’est pas le prestige de l’adresse qui fait le prix d’un traitement, c’est le travail à fournir : pièces, recoins, tapis, accès à la cave. Vous en connaissez le montant avant de nous ouvrir.',
    garantie: {
      titre: 'Et si une mite ressort du même recoin ? Un an de garantie à Paris 6e',
      paras: [
        'Un papillon isolé qui surgit d’un joint peu après le traitement vient en principe d’un cocon déjà formé. Attrapez-le, datez-le, regardez le piège. S’il reste seul, l’affaire est close. C’est la répétition qui compte, ou la vue d’une **larve jeune** dans un paquet neuf ou sur une laine nettoyée.',
        'Dans ce cas, la garantie s’applique durant **un an** : nous repartons du point traité, nous élargissons au mur voisin ou à la pièce d’à côté, avec un nouveau passage si besoin. En contrepartie, gardez vos provisions closes et évitez d’installer un tapis non contrôlé sur la zone assainie.',
      ],
    },
    pros: {
      titre: 'Galeries, tables, hôtels, écoles du 6e : les mites en bâtiment ancien',
      intro: 'Tenir un établissement dans un immeuble ancien, c’est composer avec des réserves basses, des caves et des placards dérobés. Nous dressons le plan des recoins et nous l’utilisons à chaque visite.',
      items: [
        { t: 'Cafés, brasseries, restaurants', x: 'Réserves en sous-sol, étagères scellées, plafonds bas : les denrées sèches sont contrôlées et les fissures traitées service terminé. Le règlement (CE) n° 852/2004 encadre l’hygiène de ces lieux.' },
        { t: 'Hôtels de charme', x: 'Tapis d’escalier, têtes de lit garnies, couvre-lits de laine. Chambre par chambre, avec un ordre de passage convenu avec la réception.' },
        { t: 'Galeries et ateliers', x: 'Feutre, laine, plume, cuir entrent dans la composition d’œuvres ou de décors. Nous traitons les murs et les sols, le propriétaire décide pour les pièces.' },
        { t: 'Établissements d’enseignement', x: 'Cuisines, réserves, salles tapissées : le traitement se cale hors présence des élèves et des étudiants, attestation à la clé.' },
      ],
    },
    prevention: {
      titre: 'Vivre dans l’ancien sans mites : cinq précautions pour le 6e',
      items: [
        { t: 'Priver la fente de repas', x: 'Des denrées en verre et des étagères sans miettes : la cachette existe toujours, mais elle ne sert plus à rien.' },
        { t: 'Passer l’embout plat', x: 'À chaque changement de saison, un tour de plinthes, de joints de parquet et de dessus de placard.' },
        { t: 'Décoller les tapis du sol', x: 'Un coin soulevé, un envers aspiré, un quart de tour : la bande cachée sous le meuble n’est jamais la même.' },
        { t: 'Éclairer le fond des placards', x: 'Une petite lampe et des étagères moins chargées. L’ombre et l’immobilité sont les deux alliées de la mite des vêtements.' },
        { t: 'Reboucher, mais au bon moment', x: 'Une fois la pièce saine, un joint propre au ras du plafond ou de la plinthe retire une cachette à la prochaine larve.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 6e (75006) : quand elles sortent du mur par dizaines',
      paras: [
        'Un nuage de petits papillons au plafond, un vernissage dans la semaine, un tapis de famille en train de se dégarnir : voilà une **urgence** légitime. Gardez la pièce fermée et résistez à l’aérosol. Notez seulement d’où ils sortent, c’est l’information qui nous fera gagner le plus de temps.',
        'Composez le **07 68 07 72 19**, y compris un soir ou un jour férié, sans supplément. Un **exterminateur** de l’équipe étudie vos images, chiffre l’intervention et choisit l’outillage adapté à un intérieur ancien avant de prendre la route.',
      ],
    },
    mairieNote: 'La **mairie du 6e** ne traite pas les insectes d’un appartement. Parlez-en à votre **propriétaire** si le problème précède votre arrivée, au **syndic** pour une cave, une corniche ou des combles. Les services d’hygiène de la Ville de Paris s’adressent aux cas de salubrité, pas à une penderie touchée.',
  },
}

export default fiche
