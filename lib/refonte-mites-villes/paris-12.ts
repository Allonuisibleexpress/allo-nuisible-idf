// Mites à Paris 12e (25/12/2026). Angle : de l’étal du marché d’Aligre à l’atelier du faubourg Saint-Antoine.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-12.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75112', 'Paris 12e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'D’un côté le marché d’Aligre et ses denrées, de l’autre le faubourg Saint-Antoine et ses sièges garnis : le 12e a de quoi nourrir les deux sortes de mites. Papillons dans la cuisine ou fauteuil rongé, nous cherchons d’où tout est parti, puis nous traitons cet endroit-là.',
  societe: {
    titre: 'Société de désinsectisation à Paris 12e (75012) : des mites de l’étal à l’atelier',
    paras: [
      'Le 12e arrondissement a deux mémoires. Celle de la **nourriture**, avec le marché d’Aligre ouvert six jours sur sept et les anciens entrepôts de vins de Bercy. Celle du **meuble**, avec les cours d’artisans du bois du **faubourg Saint-Antoine**. Les mites suivent ce partage : la **pyrale des fruits secs** s’installe dans la semoule, les noix ou le chocolat, la **mite des vêtements** dans la laine, le feutre et les plumes d’un siège ancien. Deux insectes, deux façons de travailler pour notre **société de désinsectisation**.',
      'L’arrondissement réunit **138 024 habitants** (Insee). Une fois le bois de Vincennes mis à part, il dépasse **21 000 habitants au km²** : les cuisines se touchent, les paliers sont courts, et l’on hésite vite entre un paquet fautif et un voisin fautif. Notre rôle est de lever ce doute par une inspection, et de réserver le traitement à la bonne pièce. Un **traitement** fait au mauvais endroit n’apporte que du retard.',
      'Le 12e est le voisin direct de notre base de **Saint-Maurice**, juste de l’autre côté du bois. Nos techniciens **Certibiocide** y viennent sept jours sur sept, le soir et le week-end au même tarif. Si vous trouvez de petites larves poilues au lieu de fils de soie, lisez d’abord notre page [anthrènes à Paris 12e](/anthrenes/paris-12) : cet insecte ronge les mêmes lainages, mais se traite autrement.',
    ],
  },
  chiffres: [
    { valeur: '138 024', texte: 'habitants dans le 12e, sur 16,37 km² bois de Vincennes compris : une ville entière de placards à provisions et de penderies.', source: GEO },
    { valeur: '4 jours', texte: 'au congélateur à −18 °C pour assainir un petit sac de graines ou de fruits secs douteux, rapporté du marché.', source: UKY_612 },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, déposés sur la laine, la soie, les plumes ou le feutre d’un siège.', source: UKY_609 },
    { valeur: '50 jours', texte: 'c’est la durée typique du cycle de la mite alimentaire ; elle varie de 30 à 300 jours selon la température et la nourriture.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Où se cachent les mites à Paris 12e : cinq secteurs, cinq points de départ',
    intro: '**Quinze-Vingts, Bercy, Picpus, Bel-Air** : quatre quartiers administratifs, mais des logements très différents. Voici ce que nous regardons en premier selon l’endroit où vous habitez.',
    zones: [
      {
        nom: 'Aligre, le marché Beauvau et les cuisines d’à côté',
        texte: 'Un marché couvert, un marché de plein air, des commerces de bouche : on rentre chez soi avec des **amandes au poids**, des dattes, du riz, des épices. Rien d’anormal, mais la mite alimentaire aime précisément ces produits. Dans les immeubles anciens du quartier, le rangement manque et les sachets s’empilent au-dessus du réfrigérateur, au chaud. Nous reprenons la pile paquet par paquet, à la lampe, en cherchant les **grains collés par de la soie**, puis le traitement commence par les fentes du meuble.',
        photo: photoVille('paris-12', 'marche-beauvau.jpg', 'La halle du marché Beauvau, place d’Aligre, dans le 12e arrondissement de Paris', 'La **halle du marché Beauvau**, place d’Aligre : les fruits secs achetés au poids se versent dans un bocal dès le retour à la maison.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1010871_Paris_XII_Place_Aligre_March%C3%A9_Beauvau_reductwk.JPG'),
      },
      {
        nom: 'Le faubourg Saint-Antoine et le viaduc des Arts',
        texte: 'Le faubourg garde ses **cours d’artisans du bois**, et l’avenue Daumesnil les arches du viaduc. Dans ce coin de l’arrondissement, on aime les meubles à restaurer : fauteuil garni de laine, coussin de plumes, bas de siège en **feutre**. Tout cela figure au menu des larves de la mite des vêtements. Un siège chiné qui attend son tapissier dans l’entrée peut infester la chambre voisine. Nous retournons les assises, ouvrons les toiles de fond et regardons les coutures avant de décider d’un traitement.',
        photo: photoVille('paris-12', 'viaduc-des-arts.jpg', 'Les arches en brique du viaduc des Arts et leurs terrasses, avenue Daumesnil', 'Le **viaduc des Arts**, avenue Daumesnil : un siège ancien garni de laine ou de plumes se contrôle avant d’entrer dans la chambre.', 'David McSpadden', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Viaduc_des_arts,_Paris_23_May_2014.jpg'),
      },
      {
        nom: 'La gare de Lyon et ses logements de passage',
        texte: 'Hôtels, restaurants, bureaux et appartements loués meublés entourent la **gare de Lyon**. Ici les occupants se succèdent et les restes aussi : un fond de céréales dans un placard haut, une couverture en laine au-dessus de l’armoire. Personne ne se sent responsable d’un paquet qui n’est pas à lui, et la mite en profite. Nous établissons un **état des lieux écrit** des pièces atteintes, utile au propriétaire comme au gérant, avant de vider les placards et de lancer le traitement.',
        photo: photoVille('paris-12', 'gare-de-lyon.jpg', 'La façade de la gare de Lyon et sa tour de l’horloge, à Paris', 'La **gare de Lyon** : dans un meublé où les occupants se succèdent, un reste de céréales suffit à entretenir des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_ouest_Gare_Lyon_Paris_10.jpg'),
      },
      {
        nom: 'Bercy, des chais disparus aux résidences récentes',
        texte: 'Le parc a remplacé les entrepôts de vins, et des **résidences** bordent aujourd’hui ses trois jardins. Les logements récents ont une cuisine ouverte sur le séjour : le papillon sorti du placard se retrouve devant la télévision, et l’on accuse à tort le canapé. Nous partons donc de la cuisine, puis remontons les angles du plafond jusqu’au salon. Les **celliers et boxes de parking** méritent aussi un coup d’œil : on y descend le sac de croquettes et les tapis d’hiver.',
        photo: photoVille('paris-12', 'parc-de-bercy.jpg', 'Un bassin et sa passerelle dans le parc de Bercy, devant des immeubles', 'Le **parc de Bercy** et ses résidences : avec une cuisine ouverte, les mites du placard finissent par voler dans le séjour.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pond_in_the_Parc_de_Bercy.jpg'),
      },
      {
        nom: 'Bel-Air, Picpus et la lisière du bois',
        texte: 'À l’est, les rues se calment à l’approche du **bois de Vincennes**. Aux balcons, on accroche une mangeoire ; dans l’entrée, on garde un sac de tournesol. Ces **graines pour oiseaux** comptent parmi les denrées que préfère la mite alimentaire. Sous une corniche, un nid abandonné avec ses plumes peut, lui, nourrir des mites des vêtements. Nous posons donc deux questions à l’arrivée : que donnez-vous aux oiseaux, et où ont-ils niché cette année ?',
        photo: photoVille('paris-12', 'lac-daumesnil.jpg', 'Le lac Daumesnil et ses rives boisées dans le bois de Vincennes', 'Le **lac Daumesnil** : près du bois, le sac de graines pour les mésanges du balcon est une cachette classique de mites alimentaires.', 'Julien Magne', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Le_Lac_Daumesnil_2010.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Paris 12e : le papillon, sa larve et sa trace',
    intro: 'Avant de jeter quoi que ce soit, prenez trente secondes pour regarder. La couleur des ailes, la présence de soie et la matière attaquée suffisent dans bien des cas à mettre un nom sur l’insecte.',
    items: [
      {
        nom: 'Dans la cuisine : la pyrale, bicolore',
        texte: 'Une aile en deux moitiés, **claire et grise près du corps, cuivrée vers la pointe** : c’est le signe de la pyrale des fruits secs. Elle apparaît quand la pièce avoisine **20 °C**, donc en toute saison dans un appartement chauffé. Le papillon ne perce pas vos sachets, il pond près d’eux. Ce sont ses larves qui s’y installent.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs**, ou mite alimentaire : posée, elle montre une aile claire à la base et cuivrée au bout.' },
      },
      {
        nom: 'Au fond du tiroir : le papillon mort',
        texte: 'Un insecte sec, retrouvé derrière les couverts ou dans un plafonnier, raconte une histoire déjà commencée. L’université du Kentucky le résume bien : **plus on voit d’insectes, plus l’infestation est ancienne**. Un seul papillon mort invite à vérifier, dix invitent à appeler. Gardez-en un dans du ruban adhésif, il servira à l’identification.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** vue de près : même desséchée, son aile en deux tons permet de l’identifier.' },
      },
      {
        nom: 'Dans l’ombre d’un siège : la mite des vêtements',
        texte: 'Elle est **dorée, sans dessin, longue de 7 à 10 mm**. Dérangée, elle file se cacher au lieu de tourner autour de la lampe. L’adulte ne mange rien : inutile de guetter ses morsures. Sa larve, **blanc crème**, atteint environ 1,3 cm et vit dans un tube ou sous une plaque de soie, là où personne ne passe la main.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : elle préfère le dessous d’un fauteuil à la lumière du salon.' },
      },
      {
        nom: 'La trace : fibres rasées et grains colorés',
        texte: 'Sur un lainage, la larve laisse des plages rasées, des trous aux bords flous et de minuscules **crottes de la même teinte que le tissu**. Sur un tapis, elle attaque les bords et l’envers. Sur un siège, elle se tient dans les plis. Des peaux vides et velues, sans aucune soie, orientent au contraire vers l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : fibres coupées et petites crottes sombres trahissent les larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui attire les mites dans le 12e : achats au poids, meubles anciens, oiseaux du bois',
    paras: [
      'Commençons par le cabas. Acheter en petite quantité, au poids, est une bonne habitude ; garder ces sachets ouverts six mois l’est moins. La mite alimentaire se développe dans les **fruits secs, les noix, les légumineuses, la semoule, le cacao, le thé et les épices**, avec une préférence pour les farines grossières. Un produit peut arriver déjà contaminé, sans rien laisser paraître : les œufs éclosent en **2 à 14 jours**. Ce n’est la faute ni du marchand ni la vôtre, mais c’est dans votre placard que la suite se joue.',
      'Vient ensuite le mobilier. Un quartier d’ébénistes donne envie de sauver une bergère, un prie-Dieu, une caisse de coupons de velours et de feutre. Avant l’adoption, il y a eu parfois des années de **remise, de cave ou de grenier**, soit exactement le calme et l’obscurité que recherche la mite des vêtements. Son cycle peut s’étirer jusqu’à **deux ans** quand les conditions sont médiocres : un siège qui semblait sain à l’achat révèle alors ses occupants longtemps après.',
      'Le chauffage efface les saisons. On attend l’été pour voir des papillons, et ils arrivent en février, au-dessus d’un évier. Dans les immeubles anciens, un placard adossé à une colonne chaude fait office de couveuse. Dans les résidences récentes, c’est la **tiédeur constante** qui joue. L’ordre de grandeur à retenir : autour de 28 °C, les larves de la mite des vêtements se développent au mieux, et un coin de penderie derrière un radiateur s’en approche.',
      'Reste la vie de l’immeuble. Une fenêtre sur cour, un palier partagé, une cave commune : l’insecte circule, et l’on croit chacun chez soi le problème venu d’en face. Nous conseillons une démarche simple. Une fois vos denrées en bocaux, notez pendant deux semaines **le jour et la pièce** de chaque papillon. Cette petite carte dit si le foyer est chez vous, et elle fait gagner un temps précieux à la **société de désinsectisation** qui interviendra.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 12e (75012) : comment se passe notre venue',
    etapes: [
      { t: 'Vous montrez, nous répondons', x: 'Une photo du papillon, du paquet ou du tissu, envoyée sur WhatsApp, suffit à lancer le dossier. Nous nommons l’insecte et donnons un prix : **dès 120 € TTC pour une pièce**, devis gratuit pour un logement complet ou un commerce ([voir les tarifs mites](/tarifs/mites)).' },
      { t: 'Nous remontons à la source', x: 'Lampe et miroir en main, le technicien inspecte les denrées, les charnières, les trous de taquets et le haut des murs. Pour des textiles, il vérifie l’envers des tapis, les garnitures de sièges, les sacs de vêtements et la cave. Il vous montre ce qu’il trouve.' },
      { t: 'Nous traitons ce qui doit l’être', x: 'D’abord le tri avec vous, puis l’**aspiration** des cocons et la **vapeur sèche** sur les étagères, tapis et tissus qui l’acceptent. Un **insecticide professionnel** complète dans les fentes et derrière les plinthes si nécessaire. Ni les aliments, ni le linge, ni la literie n’en reçoivent.' },
      { t: 'Nous vérifions que tout s’arrête', x: 'Un **piège à phéromones** daté reste en place : il compte les mâles et sert de témoin. Vous gardez les consignes de rangement, une attestation sur demande et notre **garantie 1 an**. En cas de reprise, nous programmons un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 12e (75012) : cinq cas pour vous repérer',
    cas: [
      { t: 'Le bocal de noix qui bouge', x: 'Situation type : un bocal à couvercle posé mais pas vissé, des noix rapportées du marché, et des fils blancs sur la paroi. Le bocal part à la poubelle extérieure, mais ses voisins ont pu être visités. Nous contrôlons l’étagère entière et les **angles du plafond**, où les larves nourries montent tisser.' },
      { t: 'La bergère en attente de tapissier', x: 'Imaginons un fauteuil trouvé en brocante, garni de laine, laissé trois mois dans un couloir. Des papillons dorés sortent quand on le déplace. Le siège est isolé sous plastique, aspiré, puis traité à la vapeur ou au **froid** selon sa garniture. La pièce est contrôlée du tapis jusqu’à l’armoire.' },
      { t: 'La cuisine ouverte de Bercy', x: 'Autre situation type : on voit des papillons près du téléviseur et l’on démonte le canapé, en vain. La source est à six mètres, dans une boîte de thé ou un paquet de croquettes. Le traitement concerne le **meuble de cuisine**, et le séjour ne reçoit qu’un piège de surveillance.' },
      { t: 'Le meublé entre deux locataires', x: 'L’ancien occupant a laissé un placard « garni », le suivant arrive samedi. Nous vidons, aspirons, traitons les fentes et remettons un document daté. Ce créneau, logement vide et étagères nues, est le meilleur moment pour une **élimination** sérieuse des cocons.' },
      { t: 'Le restaurant et sa réserve en sous-sol', x: 'Un sac de farine posé au sol, une lumière chaude, peu de passage : la réserve coche toutes les cases. Nous examinons les lots, séparons ceux qui sont touchés, traitons murs et étagères hors service, puis installons des pièges numérotés. Le compte rendu se présente en cas de **contrôle d’hygiène**.' },
    ],
  },
  quiPaie: {
    titre: 'Facture d’un traitement anti-mites à Paris 12e : qui doit la régler ?',
    paras: [
      'Posons la question dans l’ordre : **d’où vient l’insecte ?** S’il est arrivé dans un sachet de semoule ou sur une couverture que vous avez rangée, la dépense revient d’ordinaire à celui qui occupe les lieux. C’est le cas le plus simple, et le moins discuté.',
      'S’il attendait dans les placards d’un meublé près de la gare de Lyon, la réponse s’inverse. Le bailleur doit remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites** (loi du 6 juillet 1989, article 6), et le service public rappelle qu’un logement décent est sans animaux nuisibles. Écrivez dès les premiers jours, avec photos : au bout de six mois, la preuve devient difficile à établir.',
      'Enfin, si le foyer se trouve dans une **partie commune** (local, combles, corniche avec nid), adressez-vous au syndic. La désinsectisation des parties communes peut figurer parmi les charges récupérables. Pour aider chacun à prendre sa part, nous indiquons par écrit l’espèce trouvée et l’emplacement du foyer. Notre article détaille [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je fais mes courses au marché d’Aligre : dois-je arrêter d’acheter au poids à cause des mites ?', a: 'Non. Versez simplement les fruits secs, le riz ou la semoule dans un **bocal à joint** en rentrant, sans attendre. Pour un petit sac douteux, quatre jours à −18 °C au congélateur règlent la question. Ce sont les sachets oubliés, pas le marché, qui créent un foyer.' },
    { q: 'Quel est le prix d’un traitement contre les mites à Paris 12e ?', a: 'Le tarif démarre à **120 € TTC pour une pièce**, cuisine ou penderie. Pour un appartement entier, une réserve ou une boutique, nous préparons un devis gratuit d’après vos photos. Tout est expliqué sur la page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'J’ai rapporté un fauteuil du faubourg Saint-Antoine : comment vérifier qu’il n’a pas de mites ?', a: 'Retournez-le en plein jour. Cherchez des fils de soie, des grains de la couleur du tissu et de petites larves claires dans les plis de la toile de fond. Au moindre doute, enveloppez-le dans une bâche fermée et envoyez-nous une photo avant de l’installer.' },
    { q: 'Les papillons volent dans mon salon à Bercy, alors que la cuisine est propre : est-ce possible ?', a: 'Oui. La propreté compte peu face à un paquet mal fermé, et le papillon s’éloigne du lieu où il est né. Avec une cuisine ouverte, il traverse le séjour en quelques battements d’ailes. Commencez par le thé, le chocolat, les croquettes et les décorations en fleurs séchées.' },
    { q: 'Je nourris les mésanges près du bois de Vincennes : où ranger les graines ?', a: 'Dans un contenant rigide à couvercle étanche, sur le balcon à l’abri de la pluie, jamais dans le sac d’origine au fond de l’entrée. Achetez de quoi tenir un mois. Un sac de cinq kilos entamé en octobre et retrouvé en mai est un élevage tout prêt.' },
    { q: 'Mon meublé près de la gare de Lyon avait déjà des mites à la remise des clés : quel recours ?', a: 'Signalez-le par lettre ou courriel au propriétaire dès la découverte, photos datées à l’appui. La loi l’oblige à louer un logement sans infestation. Ne traitez pas seul avant d’avoir constitué ce dossier, et demandez une attestation au professionnel qui passera.' },
    { q: 'Un vieil immeuble de Picpus avec parquet est-il plus exposé aux mites des vêtements ?', a: 'Le parquet en lui-même ne les nourrit pas, mais ses joints retiennent des **poussières de laine et des poils**. Un tapis posé dessus crée la zone sombre et calme que cherchent les larves. L’aspirateur le long des plinthes et sous les meubles y change réellement quelque chose.' },
    { q: 'Êtes-vous vraiment proches du 12e arrondissement ?', a: 'Oui, notre base est à **Saint-Maurice**, de l’autre côté du bois de Vincennes. Nous nous déplaçons tous les jours, week-end compris, sans supplément. Pour un traitement en immeuble, dites-nous simplement l’étage, le code et si la cave doit être visitée.' },
    { q: 'Tuer les papillons à la tapette ou à l’aspirateur sert-il à quelque chose ?', a: 'Cela soulage, sans plus. L’université du Kentucky est claire : tant que l’aliment infesté est là, l’insecte se renouvelle. Avec des cycles qui descendent à **25 jours** au chaud, la relève arrive plus vite que la tapette.' },
    { q: 'Comment inspecter un placard sans rien oublier ?', a: 'Videz tout, puis triez en trois tas : intact et étanche, ouvert mais sain, suspect. Regardez les produits à contre-jour, cherchez grumeaux et fils. Terminez par le meuble lui-même : charnières, trous de taquets, dessous d’étagère. Notre guide sur les [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) donne la liste des aliments à ouvrir.' },
    { q: 'Mon chien peut-il manger des croquettes où j’ai vu des larves ?', a: 'Jetez le sac, dans une poubelle extérieure et bien fermé. La mite alimentaire n’est pas connue pour transmettre de maladie, mais un aliment souillé de soie et de crottes n’a plus sa place dans une gamelle. Pour un animal malade, votre vétérinaire est le bon interlocuteur.' },
    { q: 'Faut-il traiter toute la garde-robe pour un seul pull troué ?', a: 'Il faut tout **contrôler**, ce qui n’est pas la même chose. On sépare les fibres animales (laine, soie, fourrure) du coton et du synthétique, on examine cols et coutures, puis on ne lave ou ne congèle que les pièces concernées et leurs voisines.' },
    { q: 'Le nettoyage à sec élimine-t-il les larves ?', a: 'Oui, comme le lavage à chaud et le sèche-linge quand l’étiquette les autorise. Ces solutions traitent le vêtement, pas l’armoire. Si la penderie n’est pas aspirée et traitée pendant ce temps, le manteau revient propre dans un meuble encore habité.' },
    { q: 'Puis-je congeler un coussin de plumes ou un petit tapis ?', a: 'Si le congélateur est assez grand, oui : sac hermétique, **deux semaines au minimum entre −18 et −20 °C**, puis retour progressif à la température de la pièce sans ouvrir le sac. Pour un tapis de salon ou un siège, la vapeur sèche en intervention est plus réaliste.' },
    { q: 'Les mites sont-elles un signe de saleté ?', a: 'Non. On les trouve dans des cuisines impeccables et des garde-robes soignées, car elles voyagent dans un paquet neuf ou un manteau d’occasion. Ce qui compte est le **temps laissé tranquille** : une chose que l’on ne déplace jamais finit par devenir intéressante pour elles.' },
    { q: 'Peut-on être allergique aux mites ?', a: 'Des réactions allergiques sont possibles avec la mite des vêtements. En revanche, ni elle ni la mite alimentaire ne pique. Des boutons alignés au réveil mènent plutôt vers les [punaises de lit à Paris 12e](/punaises-de-lit/paris-12). Pour des symptômes, parlez-en à un médecin.' },
    { q: 'Les bombes et plaquettes vendues en magasin permettent-elles de se débarrasser des mites ?', a: 'Elles touchent ce qui vole et laissent ce qui ronge. Le foyer, lui, est dans un emballage, un pli ou une fente. Vaporiser dans un placard à nourriture est en outre une mauvaise idée. Un **exterminateur** cherche la source d’abord, et ne choisit le produit qu’ensuite.' },
    { q: 'Traitez-vous aussi les mites autour du 12e arrondissement ?', a: 'Oui. Nos pages voisines : [mites à Paris 11e](/mites/paris-11), [mites à Paris 20e](/mites/paris-20), [mites à Paris 4e](/mites/paris-4), [mites à Saint-Mandé](/mites/saint-mande) et [mites à Charenton-le-Pont](/mites/charenton-le-pont).' },
    { q: 'Dois-je quitter l’appartement pendant l’intervention ?', a: 'Pour un tri, une aspiration ou de la vapeur, non. Si un insecticide est appliqué dans les fentes, le technicien vous indique la pièce à laisser fermée et le délai avant de la réutiliser. Avant le traitement, signalez-lui la présence d’un bébé, d’un aquarium ou d’un animal.' },
    { q: 'Que préparer avant votre passage ?', a: 'Laissez les choses **en place** : un placard entièrement rangé avant notre venue efface les indices. Dégagez seulement l’accès aux meubles et à la cave, et gardez une bête ou un paquet suspect dans un sac transparent. Le reste se fait ensemble.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('12e arrondissement de Paris', 'quartiers, faubourg Saint-Antoine, Aligre, Bercy, viaduc des Arts, bois de Vincennes'),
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
      titre: 'Mites à Paris 12e (75012) : ce qu’il faut retenir avant d’agir',
      points: [
        '**Cuisine ou laine** : l’endroit où vous voyez l’insecte donne déjà la moitié de la réponse.',
        '**Au marché, le bon réflexe** : un bocal à joint le soir même, pas la semaine suivante.',
        '**Un meuble chiné** se contrôle avant d’entrer dans une chambre.',
        '**Tarif** : dès 120 € TTC la pièce, devis gratuit au-delà ([détail des prix](/tarifs/mites)).',
        '**Nos moyens** : tri, aspiration, vapeur sèche, froid, produit professionnel dans les seules fentes.',
        '**Après** : piège témoin, attestation sur demande et garantie 1 an.',
        '**Urgence** : une équipe voisine, à Saint-Maurice, disponible 7j/7 sans supplément.',
      ],
    },
    barometre: 'Nous préférons un chiffre vérifiable à une formule : les sources sont listées en bas de page. Pour creuser, voyez comment [distinguer les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et ce que l’on sait de la [mite des vêtements, de son origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Pas de papillon sous la main ? Décrivez la trace : fils, trous, grains, peaux vides. L’outil [identifier un nuisible](/identifier-nuisible) vous aide à comparer avant de nous appeler.',
    methodes: {
      titre: 'Traitement anti-mites à Paris 12e : choisir selon la matière, pas selon l’habitude',
      intro: 'Une étagère de cuisine, une bergère et un manteau n’ont rien en commun, sauf l’insecte. Voici comment nous répartissons les outils.',
      items: [
        { t: 'Pour un siège ou un tapis : la vapeur sèche', x: 'La chaleur pénètre la garniture en surface et détruit œufs et larves au contact, sans laisser de produit. Elle demande une main lente et un tissu qui la tolère : nous essayons d’abord sur une zone cachée.' },
        { t: 'Pour un lainage fin : le froid', x: 'Cachemire, soie et plumes supportent mal la chaleur. Le froid prolongé les respecte, à condition d’un emballage étanche et d’un séjour assez long. C’est aussi la solution des objets que l’on ne peut pas laver.' },
        { t: 'Pour un placard : l’aspiration minutieuse', x: 'Trous de taquets, rainures, dessous de tiroirs : un embout étroit retire les cocons un par un. Une éponge passe au-dessus d’eux sans les voir. C’est le geste le moins spectaculaire et le plus rentable.' },
        { t: 'Pour les fentes : le produit ciblé', x: 'Quand des larves se sont dispersées dans les plinthes ou derrière un meuble fixe, un insecticide professionnel prend le relais. Il est appliqué en points précis, denrées et linge sortis de la pièce.' },
        { t: 'Pour la suite : le piège témoin', x: 'Un piège à phéromones n’attire que des mâles. Il n’arrête donc pas une ponte, mais il répond à la seule question utile après un traitement : en reste-t-il ?' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation voisine du 12e : ce que cela change contre les mites',
      items: [
        { t: 'Nous venons d’à côté', x: 'Saint-Maurice touche au bois de Vincennes. Revenir contrôler un piège ou montrer une pièce oubliée n’est pas une expédition.' },
        { t: 'Nous regardons les meubles', x: 'Assises, toiles de fond, feutres sous les pieds : dans un quartier d’artisans, l’inspection ne se limite pas à l’armoire.' },
        { t: 'Nous parlons d’argent tout de suite', x: 'Le prix vous est annoncé après les photos. Un samedi soir coûte la même chose qu’un mardi matin.' },
        { t: 'Nous expliquons ce que nous utilisons', x: 'Chaque technicien détient le Certibiocide et vous dit où va le produit, pourquoi, et où il ne va pas.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans marquage peut être envoyé si vous le demandez, pour un logement comme pour un restaurant.' },
        { t: 'Nous écrivons', x: 'Compte rendu, attestation, conseils : un dossier clair évite les discussions avec un bailleur ou un syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée dans le 12e : préparer le terrain contre les mites',
      faire: [
        'Garder un **spécimen** sous ruban adhésif ou dans un petit sac transparent.',
        'Sortir de la maison les denrées visiblement **filées de soie**, sac fermé.',
        'Envelopper le **fauteuil ou le tapis** suspect sans le traîner d’une pièce à l’autre.',
        'Regarder l’**angle du plafond** au-dessus des placards et compter les cocons.',
        'Retrouver la **date** des derniers achats au poids ou en brocante.',
      ],
      eviter: [
        'Donner ou revendre un meuble **avant** de savoir ce qu’il contient.',
        'Pulvériser un produit sur une **assise**, un oreiller ou un manteau.',
        'Laver l’étagère à grande eau : les **cocons restent** dans les trous.',
        'Mélanger lainages **atteints et sains** dans la même valise.',
        'Compter sur un **sachet parfumé** pour arrêter des larves déjà installées.',
      ],
      note: 'Les boules antimites d’une vieille malle contiennent parfois du **paradichlorobenzène**, interdit comme biocide dans l’Union européenne depuis 2008 : refermez, aérez et ne les réemployez pas.',
    },
    tarifsIntro: 'Le traitement d’une cuisine près d’Aligre, d’une penderie à Picpus ou d’une réserve de restaurant ne demande pas le même temps. Le tarif suit le nombre de pièces et les objets à traiter ; vous le connaissez avant de réserver.',
    garantie: {
      titre: 'Mites revues après notre passage à Paris 12e : que faire ?',
      paras: [
        'D’abord, distinguer un retardataire d’une reprise. Un papillon né d’un cocon caché dans une moulure peut sortir après le traitement, seul et sans descendance si plus rien n’est accessible. Une **larve fraîche** ou un piège qui se remplit de nouveau veut dire autre chose.',
        'Dans ce second cas, vous nous prévenez et la **garantie d’un an** joue : nous reprenons l’inspection là où elle s’était arrêtée, cave et meubles compris, et nous traitons encore si besoin. De votre côté, l’accord est simple : denrées en contenants fermés, lainages propres, et pas de nouveau meuble chiné sans contrôle.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels du 12e : marché, tables, ateliers, hôtels',
      intro: 'Commerçants d’Aligre, restaurateurs de Bercy, hôteliers de la gare de Lyon, ateliers du faubourg : à chaque métier son point faible.',
      items: [
        { t: 'Commerces d’alimentation', x: 'Fruits secs, graines, farines : nous vérifions les bacs, les fonds de tiroirs et la réserve, puis cadrons la rotation des stocks. L’hygiène des denrées relève du règlement (CE) n° 852/2004.' },
        { t: 'Restaurants', x: 'Passage avant ou après le service, denrées couvertes ou sorties, pièges numérotés et rapport classé avec vos autres documents ([nos services aux professionnels](/professionnels)).' },
        { t: 'Artisans du siège et de la décoration', x: 'Laine, feutre, plumes et coupons stockés au calme : nous inspectons la matière qui entre et traitons l’atelier par zones, pour ne pas arrêter le travail.' },
        { t: 'Hôtels et meublés', x: 'Moquettes, plaids et rideaux doublés de laine sont contrôlés chambre par chambre. Le traitement d’une seule d’entre elles se fait pendant que les autres restent louées, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Garder un appartement du 12e à l’abri des mites : cinq réflexes',
      items: [
        { t: 'Transvaser au retour du marché', x: 'Le sachet en papier est fait pour le trajet, pas pour le stockage. Une étiquette avec la date sur le bocal évite les oublis.' },
        { t: 'Mettre les trouvailles en quarantaine', x: 'Tapis, manteau ou siège d’occasion restent emballés le temps d’un examen sérieux, voire d’un séjour au froid.' },
        { t: 'Bousculer l’ordre établi', x: 'Une mite s’installe là où rien ne bouge. Secouer les couvertures au grand air et retourner les coussins au printemps dérange tout ce petit monde.' },
        { t: 'Ranger propre, ranger fermé', x: 'Une trace de sueur ou de repas suffit à désigner un pull. Lavé, séché, il rejoint une housse à fermeture complète.' },
        { t: 'Faire le tour des oiseaux', x: 'Graines en boîte rigide, corniche surveillée, nid vide retiré par un professionnel après la saison : le balcon cesse d’alimenter l’appartement.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 12e (75012) : appelez, même un dimanche',
      paras: [
        'Des larves sur le plan de travail le matin d’un repas de famille, un lot de laine attaqué dans un atelier, une réserve à sauver avant l’ouverture : certaines **urgences** ne se programment pas. Nous répondons tous les jours, sans majoration de soirée ni de jour férié.',
        'Composez le **07 68 07 72 19** ou envoyez vos images par WhatsApp. Un **exterminateur** vous indique ce qu’il faut sortir, ce qu’il faut laisser en place, puis fixe avec vous le traitement et l’heure de passage dans le 12e.',
      ],
    },
    mairieNote: 'La **mairie du 12e**, inaugurée en 1876, n’intervient pas contre les mites d’un appartement. Adressez-vous à votre **bailleur** pour un logement loué infesté dès l’entrée, à votre **syndic** pour les parties communes, et aux services de la Ville si un logement voisin devient insalubre.',
  },
}

export default fiche
