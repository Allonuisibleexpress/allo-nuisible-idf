// Puces à Nogent-sur-Marne : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/nogent-sur-marne.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94052', 'Nogent-sur-Marne')
const WIKI_N = wiki('Nogent-sur-Marne', 'coteau et rues en pente, Marne et port, six conseils de quartier, logement, gares, viaduc, bois de Vincennes')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un chat qui dort sous la terrasse d’une maison du coteau, un chien qui longe la Marne jusqu’au port, un appartement neuf près de la gare, un cabanon de jardin ouvert au printemps : à Nogent-sur-Marne, les puces descendent la pente par bien des chemins. Nous remontons jusqu’à leur source avant de traiter la maison ou l’appartement en entier.',
  societe: {
    titre: 'Puces à Nogent-sur-Marne (94130) : notre société de désinsectisation, du fort jusqu’aux berges',
    paras: [
      'Nogent occupe, selon Wikipédia, le **flanc d’un coteau** tourné vers une boucle de la **Marne** : des rues franchement pentues, le bois de Vincennes pour limite ouest et la rivière au sud. Sur **2,80 km²** vivent **32 455 habitants** (Insee). On y trouve surtout des appartements, mais aussi des maisons, **14,7 %** des logements en 2009 d’après Wikipédia : jardins étagés, terrasses, caves creusées dans la pente. Pour les puces, cela ouvre deux mondes, l’immeuble et la maison avec extérieur.',
      'Un chien qui se gratte n’est que le symptôme. Dans un foyer infesté, l’animal porte à peine un vingtième des puces ; les dix-neuf autres parts, œufs, larves et cocons, sont réparties dans les tapis, les lattes et la corbeille, selon l’article de Wikipédia sur la puce du chat. Cette part cachée relève de notre **société de désinsectisation** ; l’animal, de votre vétérinaire, de préférence à la même date.',
      'Nos techniciens titulaires du **Certibiocide** partent de **Saint-Maurice** et viennent à Nogent sept jours sur sept, tard le soir y compris. Nous y combattons aussi les rongeurs, qui peuvent semer des puces au sous-sol comme au potager ([souris à Nogent-sur-Marne](/souris/nogent-sur-marne), [dératisation à Nogent-sur-Marne](/deratisation/nogent-sur-marne)), et les [punaises de lit à Nogent-sur-Marne](/punaises-de-lit/nogent-sur-marne), dont les piqûres nocturnes sèment parfois le doute.',
    ],
  },
  chiffres: [
    { valeur: '11 597 hab/km²', texte: 'soit 32 455 Nogentais (Insee) pour 2,80 km² : des immeubles denses en bas comme en haut du coteau, et des maisons dont les jardins accueillent les chats du voisinage.', source: GEO },
    { valeur: '14,7 %', texte: 'de maisons individuelles dans le parc de logements en 2009, selon Wikipédia : terrasses, abris et haies y fournissent aux chats de passage l’ombre où s’accumulent les œufs.', source: WIKI_N },
    { valeur: '1 000 à 2 000', texte: 'œufs : la ponte d’une seule femelle de puce du chat sur toute sa vie, à raison d’environ vingt-cinq par jour ; un animal rapporté du jardin peut suffire à lancer une infestation.', source: WIKI_FELIS },
    { valeur: '33 cm', texte: 'c’est la longueur d’un saut de puce, pour 18 cm de hauteur : de quoi passer du tapis à la cheville, d’où ces boutons alignés au bas des jambes.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Nogent-sur-Marne : du port au fort, cinq terrains différents',
    intro: 'Depuis fin 2008, **six conseils de quartier** représentent les habitants : le Port sous la Lune, les Viselets, Nogent Village, Beauté Baltard, le Bois-Porte de Nogent, et Plaisance, qui englobe les Maréchaux. Entre la Marne, en bas, et le **fort de Nogent**, près du point culminant au nord-est, le relief change la manière dont les puces s’installent : berges humides, jardins en terrasses, résidences avec caves, abords de gares. Voici ce que nous examinons dans chacun de ces décors.',
    zones: [
      {
        nom: 'Le port de plaisance et les berges de la Marne',
        texte: 'D’après Wikipédia, le **port de plaisance** nogentais n’est devancé en Île-de-France que par le port parisien de l’Arsenal. Après la Seconde Guerre mondiale, le bras mort de la rivière a été comblé pour accueillir le port et le centre nautique ; les **guinguettes** ont fait la réputation des bords de Marne. Le soleil qui frappe les quais ne réussit pas aux jeunes puces, mais l’ombre des arbres et l’herbe humide des rives leur conviennent (NPIC). Au retour, la corbeille du chien recueille les œufs.',
        photo: photoVille('nogent-sur-marne', 'port-de-nogent.jpg', 'Voiliers et vedettes amarrés dans le port de plaisance de Nogent-sur-Marne à la tombée du jour', 'Le **port de Nogent** au crépuscule : sous les arbres des quais, à l’ombre et au frais, un chien en promenade peut ramasser quelques puces adultes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Port_Nogent_-_Nogent-sur-Marne_(FR94)_-_2021-02-13_-_1.jpg'),
      },
      {
        nom: 'Le coteau, ses rues en pente et ses jardins étagés',
        texte: 'Une bonne part de la ville s’accroche à la pente, au point que Wikipédia cite la déclivité du bas de la rue Bauyn-de-Perreuse. Les maisons anciennes y ont des caves (c’est dans l’une d’elles que la commune mit ses archives à l’abri en 1814) et des jardins en gradins, comme celui qui porte le nom des **Coignard**, imprimeurs du roi. Sous une terrasse ou contre un vieux mur, à l’ombre, le chat de la maison et ceux du voisinage se couchent : les œufs tombent là, et l’animal les rapporte au salon.',
        photo: photoVille('nogent-sur-marne', 'jardin-des-coignard.jpg', 'Sous la neige, une pelouse en gradins, un vieux mur de pierre et une façade ancienne', 'Les gradins du **jardin des Coignard** : au pied des vieux murs, là où le soleil n’entre pas, les jeunes puces trouvent l’humidité qui leur convient.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Coignard_-_Nogent-sur-Marne_(FR94)_-_2021-02-13_-_1.jpg'),
      },
      {
        nom: 'Vers le fort : résidences en hauteur',
        texte: 'Au nord-est, les **Maréchaux** et les abords du **fort de Nogent** portent le sommet de la commune. Sur ces hauteurs, des résidences collectives comme celle des **Vergers-du-Fort**, aux balcons arrondis en brique, partagent caves, parkings et locaux à déchets. Deux scénarios s’y présentent : le chien ou le chat de l’appartement, dont les puces pondent dans le logement, et l’animal errant ou le rongeur réfugié au sous-sol, qui en laisse près des caves. Des boutons au premier étage sans animal font donc descendre le technicien d’un niveau.',
        photo: photoVille('nogent-sur-marne', 'residence-vergers-du-fort.jpg', 'Balcons arrondis en brique d’une résidence collective sur les hauteurs nogentaises', 'Les balcons de brique des **Vergers-du-Fort** : en immeuble, des puces sans animal chez soi orientent vers les caves et les parties communes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Vergers_Fort_-_Nogent-sur-Marne_(FR94)_-_2020-08-25_-_5.jpg'),
      },
      {
        nom: 'La lisière du bois de Vincennes et les parcs',
        texte: 'À l’ouest, la commune touche le **bois de Vincennes**, qui appartient à Paris : réaménagé sous Napoléon III, il offre aux promeneurs, depuis Nogent, le **lac des Minimes** près de la porte Jaune, et des pistes cyclables longent sa bordure. En ville, des parcs comme le **parc Watteau**, dont le nom rappelle le peintre mort à Nogent en 1721, ajoutent allées et massifs. Pour un chien, la différence se joue entre pelouse ensoleillée, peu propice aux puces, et sous-bois humide, où le contact avec d’autres animaux devient possible.',
        photo: photoVille('nogent-sur-marne', 'parc-watteau.jpg', 'Allée bordée d’arbres et de massifs dans un parc municipal de Nogent', 'Les allées du **parc Watteau** : sur l’allée au soleil, peu de risques ; sous les massifs ombragés, le chien peut croiser des puces abandonnées par un autre animal.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Watteau_-_Nogent-sur-Marne_(FR94)_-_2023-03-03_-_2.jpg'),
      },
      {
        nom: 'Les gares, le viaduc et les logements récents',
        texte: 'Nogent compte deux gares : **Nogent-sur-Marne** sur le RER A et **Nogent - Le Perreux** sur le RER E, dont la ligne franchit la vallée sur le **viaduc** de 1854, détruit deux fois puis doté d’arches en béton en 1945. Depuis 2016, un chantier transforme le quartier de la gare du RER A, avec bureaux et logements neufs. Qui dit emménagements dit cartons, meubles d’occasion et animaux qui changent d’adresse : dans un appartement récent, nous cherchons l’origine des puces parmi les affaires apportées, et non dans le béton.',
        photo: photoVille('nogent-sur-marne', 'viaduc-vers-1900.jpg', 'Carte postale du début du XXe siècle : le grand viaduc ferroviaire au-dessus de la vallée', 'Le **viaduc**, sur une carte postale d’autrefois : aujourd’hui, autour des gares, les logements neufs reçoivent leurs puces avec les cartons et les animaux des nouveaux arrivants.', 'Carte postale ancienne, scan Claude Shoshany', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:NOGENT_-_Vue_panoramique_du_Viaduc.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Nogent-sur-Marne : quatre images pour ne pas se tromper d’insecte',
    intro: 'Avant de traiter, encore faut-il être sûr qu’il s’agit de puces. Comparez avec ce que vous voyez sur votre animal, au sol ou sur votre peau ; en cas d’hésitation, une photo par WhatsApp et nous tranchons, gratuitement.',
    items: [
      {
        nom: 'La puce adulte, sauteuse et aplatie',
        texte: 'Un à trois millimètres, une couleur brun sombre, un corps **pincé sur les flancs** qui glisse dans le poil, pas d’ailes : la puce avance par bonds, jusqu’à **18 cm** vers le haut et **33 cm** vers l’avant. Parmi les puces récoltées sur les chiens et les chats, la **puce du chat** dépasse les **90 %**. Avec **5 %** seulement de la population au stade adulte, en voir trois ou quatre signifie qu’il y en a bien plus aux autres stades.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** au stade adulte, présente à Nogent sur le chien des berges comme sur le chat qui sort au jardin.' },
      },
      {
        nom: 'La larve, au fond de la corbeille',
        texte: 'Allongée, translucide à blanchâtre, **dépourvue de pattes**, la larve reste à distance du pelage et vit dans l’obscurité, au fond de la corbeille, sous les coussins, dans les rainures d’un plancher ou l’épaisseur d’un tapis. Elle compte pour **35 %** de la population. Un passage d’aspirateur n’en ramasse que **15 à 27 %** sur une moquette, d’où le produit appliqué sur les sols.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une maison nogentaise, elle se terre sous le coussin du chien ou entre deux lames de parquet.' },
      },
      {
        nom: 'Le cocon, contre les plinthes',
        texte: 'Avant sa dernière mue, la larve se protège d’un **cocon** logé au bas d’une plinthe, sous une commode, au creux d’une encoignure. Ce stade, **10 %** du total, passe facilement inaperçu. D’après l’université de Californie, l’insecte formé y tient **jusqu’à un an** si la pièce reste fraîche. Après un traitement avec régulateur de croissance, des adultes en sortent encore pendant une quinzaine de jours : ce ne sont pas de nouveaux venus.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** au ras d’une plinthe : dans une maison du coteau fermée pendant les congés, ils guettent la première vibration du plancher.' },
      },
      {
        nom: 'Les piqûres, en série au bas des jambes',
        texte: 'Boutons rouges et prurigineux, par petits groupes ou en ligne, sur les chevilles et les mollets : la puce pique à hauteur de son saut. Pour faire la différence avec une punaise de lit ou un moustique, consultez notre guide [puce, punaise ou moustique : reconnaître la piqûre](/blog/piqures-punaise-puce-ou-moustique-difference). Une réaction qui vous paraît forte ou une plaie qui s’infecte : demandez l’avis d’un médecin ou d’un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en série sur la jambe : à Nogent, elles apparaissent après un retour de balade ou une soirée au jardin.' },
      },
    ],
  },
  local: {
    titre: 'Nogent-sur-Marne et les puces : un coteau, une rivière, des maisons et des chantiers',
    paras: [
      'Ce qui distingue Nogent, c’est la maison avec extérieur au milieu d’une ville dense. Un chat qui passe la nuit dehors et rentre au matin, un chien qui creuse sous la haie, une cabane de jardin où le matou voisin fait la sieste : la puce n’a pas besoin de plus. Comme elle aime l’ombre et l’humidité et craint le plein soleil (NPIC), ce sont les dessous de terrasse, les pieds de murs et les recoins de cave qui servent de réserve.',
      'Deuxième particularité : la rivière et le bois encadrent la ville. Les berges de la Marne, le port, la lisière du bois de Vincennes attirent promeneurs et chiens, mais aussi des animaux sauvages et des rongeurs, capables d’apporter des puces selon le NPIC. Un animal sans protection peut en rapporter : au vétérinaire de choisir le produit adapté.',
      'Troisième réalité : une ville qui se renouvelle. Le chantier des abords de la gare du RER A, ouvert en 2016, prévoit bureaux et logements neufs, donc des emménagements. Or un logement repris après un occupant qui avait un chat peut cacher des cocons dans ses sols, et l’université du Kentucky rappelle qu’un local vide peut retenir l’émergence des adultes jusqu’au retour d’une présence. Les réflexes utiles figurent dans notre article sur les [puces après des vacances ou dans un logement inoccupé](/blog/puces-retour-de-vacances-logement-vide).',
      'Quant au calendrier, de l’œuf à l’adulte, il faut aux puces entre 12 et 174 jours, au gré de la température et de l’humidité (Wikipédia, puce du chat). Au jardin, la belle saison les avantage ; dans une maison chauffée, rien ne s’arrête en hiver. Reste l’été : une maison fermée en août, où les puces sont restées au cocon, peut piquer dès le retour.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Nogent-sur-Marne (94130) : notre méthode, de l’appel au suivi',
    etapes: [
      { t: 'Un premier échange', x: 'Un chien, un chat, un jardin ? Une installation récente, un retour de congés, un fauteuil acheté d’occasion ? Ces quelques questions disent déjà où chercher. Une image de l’insecte ou des boutons suffit pour confirmer le diagnostic ; le prix suit : **dès 120 € TTC** pour un appartement, devis pour une maison avec jardin ou un local ([tarif d’un traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection, du grenier à la cave', x: 'Point de départ : la couchette de l’animal. Notre technicien suit ensuite ses parcours : canapé, tapis, chambres, interstices du parquet, plinthes. Dans une maison du coteau, visite de la cave et des combles s’il y en a, puis coup d’œil à la terrasse et à l’abri de jardin ; en résidence, il cherche les indices de rongeurs près des caves.' },
      { t: 'Produit au sol, vapeur sur les tissus', x: 'Sols, bas des plinthes et tissus d’ameublement reçoivent un **insecticide professionnel avec régulateur de croissance** : les adultes meurent, les œufs et les larves cessent de se développer. Canapé, coussins et couchette passent à la **vapeur sèche**. L’animal n’est pas de notre ressort : son vétérinaire le soigne, à une date coordonnée avec la nôtre.' },
      { t: 'Les quinze jours qui suivent', x: 'Des adultes continuent de sortir des cocons pendant environ deux semaines. Aspirez chaque jour ou un jour sur deux, jetez le sac dehors, et ne lavez pas les sols à grande eau. Passé **4 semaines**, si les puces sont toujours là, un nouveau passage a lieu **si besoin**, au titre de la **garantie 1 an**. Vous recevez une attestation à transmettre au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Nogent-sur-Marne (94130) : cinq cas tirés de la vie nogentaise',
    cas: [
      { t: 'La maison du coteau et le chat noctambule', x: 'Le chat passe ses nuits dans les jardins voisins et revient dormir sur le lit. Des boutons apparaissent chez les enfants. Le vétérinaire protège le chat ; nous traitons la maison, chambres et escalier compris, et repérons avec vous ses cachettes dehors, sous la terrasse ou contre le mur, à dégager et à éclairer.' },
      { t: 'Le chien des bords de Marne', x: 'Promenades quotidiennes sur les quais et autour du port ; le chien se gratte chaque semaine un peu plus. Les puces ont eu le temps de pondre dans la corbeille, le paillasson et les coussins du salon. Nous traitons le logement le jour où le vétérinaire traite le chien, faute de quoi l’un recontamine l’autre.' },
      { t: 'Les piqûres d’un appartement neuf près de la gare', x: 'Immeuble livré récemment, aucune trace d’insecte à l’emménagement, puis des boutons au bout de quelques semaines. L’enquête remonte à un tapis récupéré lors du déménagement et au chat de la famille, arrivé avec. Nous traitons l’appartement ; le bâtiment n’y est pour rien.' },
      { t: 'Une cave de maison ancienne et pas d’animal', x: 'Personne n’a d’animal, mais on se fait piquer au rez-de-jardin. À la cave, des signes de rongeurs ou d’un chat qui s’y glisse par un soupirail expliquent ces puces. Nous traitons les pièces touchées et proposons, si besoin, une [dératisation à Nogent-sur-Marne](/deratisation/nogent-sur-marne) pour supprimer la source.' },
      { t: 'Le cabanon des jardins familiaux', x: 'Un cabanon fermé l’hiver, où un chat errant avait trouvé refuge : au printemps, les jambes du jardinier se couvrent de boutons, et le chien qui l’accompagne rapporte des puces à la maison. Nous traitons la maison ; pour le cabanon, aération, aspiration du sol et tri des vieux coussins.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie le traitement des puces à Nogent-sur-Marne : occupant, bailleur ou copropriété ?',
    paras: [
      'D’après Wikipédia, **52,7 %** des résidences principales nogentaises étaient habitées par leur propriétaire. Pour ces foyers, la question est simple : le traitement de la maison ou de l’appartement leur revient. Pour un locataire, c’est différent : l’article 6 de la loi du 6 juillet 1989 exige du bailleur un logement indemne de nuisibles et de parasites, et service-public.fr range l’absence d’animaux nuisibles parmi les critères de décence. Des puces dès l’arrivée, sans animal, relèvent donc en principe du propriétaire.',
      'Si l’infestation vient de votre propre animal en cours de location, le coût vous incombe en général. En revanche, une source collective, rongeurs dans les caves ou chat errant installé dans un local, déplace la responsabilité vers le **bailleur** ou le **syndic**, qui fait traiter les parties communes. Le coût de cette désinsectisation peut ensuite être répercuté sur les locataires, au titre des **charges récupérables**.',
      'Dans les deux cas, notre attestation décrit les pièces traitées et l’origine probable : un appui pour vos échanges avec le propriétaire, l’agence ou la copropriété. Les règles sont détaillées dans [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien prévoir pour un appartement nogentais infesté de puces ?', a: 'Comptez **120 € TTC** au minimum pour un appartement, avec un devis offert avant que nous venions. Maison avec jardin, infestation étendue, local professionnel : le montant est établi sur devis ([tarifs puces](/tarifs/puces)).' },
    { q: 'Intervenez-vous en urgence à Nogent, tard le soir ou le week-end ?', a: 'Oui. Depuis Saint-Maurice, nous intervenons du lundi au dimanche, y compris en soirée. Signalez-nous un bébé piqué ou une personne fragile : nous en tenons compte pour le créneau.' },
    { q: 'Mon chien se promène sur les quais du port de Nogent : peut-il en revenir avec des puces ?', a: 'Oui, surtout s’il fouine dans l’herbe à l’ombre des arbres ou côtoie d’autres animaux ; les quais en plein soleil sont moins favorables aux puces, que la chaleur dessèche. Demandez conseil à votre vétérinaire pour sa protection et surveillez sa corbeille.' },
    { q: 'J’ai une maison sur le coteau avec une terrasse : où les puces se cachent-elles dehors ?', a: 'Sous la terrasse, au pied des murs, dans l’abri de jardin et partout où un chat se couche à l’ombre. Dégager ces recoins et y laisser entrer la lumière les rend moins accueillants. À l’intérieur, nous traitons les sols et les textiles.' },
    { q: 'Le chat du voisin dort dans mon jardin à Nogent : peut-il m’apporter des puces ?', a: 'Oui : il dépose des œufs là où il se couche, et votre propre animal les ramasse puis les rapporte chez vous. Sans animal chez vous, le risque reste au jardin, sauf visite du chat à l’intérieur.' },
    { q: 'Notre maison ancienne a une cave creusée dans la pente : faut-il la traiter ?', a: 'Il faut au moins l’inspecter, en particulier quand on se fait piquer au rez-de-chaussée sans animal à la maison. Rongeurs et chats qui s’y glissent par un soupirail peuvent y laisser des puces. Nous la traitons si besoin, et vous orientons vers une dératisation si des rongeurs sont en cause.' },
    { q: 'J’habite une résidence près du fort de Nogent : les puces peuvent-elles venir des caves ?', a: 'Oui, lorsqu’un rongeur ou un chat errant y séjourne : les logements bas sont alors exposés. Signalez-le au syndic ou au bailleur par écrit, avec photos ; votre appartement sera traité séparément si les puces l’ont gagné.' },
    { q: 'Je viens d’emménager dans un immeuble neuf près de la gare du RER A et je suis piqué : comment est-ce possible ?', a: 'Les puces ne viennent pas du bâtiment neuf, mais de ce qui y est entré : un animal, un tapis, un meuble d’occasion, ou des cartons stockés chez quelqu’un qui avait un chat. Une photo de l’insecte confirme le diagnostic.' },
    { q: 'Des puces dans notre cabanon des jardins familiaux : la maison est-elle menacée ?', a: 'Une cabane close où un chat ou un rongeur a dormi conserve des puces au cocon longtemps, surtout au frais. Le risque concerne surtout le chien qui vous accompagne et les coussins rapportés chez vous. Aérez, aspirez le sol et triez les vieux tissus.' },
    { q: 'Notre maison de Nogent est restée fermée tout l’été : d’où viennent ces piqûres à la rentrée ?', a: 'Des cocons : l’insecte formé y reste, au frais, jusqu’à **12 mois** selon l’université de Californie, et peut attendre le retour des habitants pour sortir (université du Kentucky). Dès le premier jour, aspirez la maison de fond en comble ; si les boutons persistent, contactez-nous.' },
    { q: 'Mon chien se promène au bois de Vincennes, côté lac des Minimes : est-ce un risque ?', a: 'Comme partout en sous-bois : le contact avec d’autres animaux et l’ombre humide sont propices aux puces, contrairement aux clairières ensoleillées. Un antiparasitaire choisi avec le vétérinaire et une corbeille lavée à 60 °C limitent le risque.' },
    { q: 'Faut-il traiter le jardin contre les puces ?', a: 'Rarement en totalité. Une pelouse en plein soleil leur réussit mal, les jeunes puces y séchant ; ce sont les coins ombragés et humides qui posent problème. Les dégager, et traiter l’animal et la maison, suffit en général.' },
    { q: 'Doit-on sortir de chez soi pendant l’intervention, et pour combien de temps ?', a: 'Jusqu’au séchage complet du produit au sol : le technicien vous indique l’heure de retour. Sortez les animaux, protégez l’aquarium d’un couvercle en arrêtant la pompe, et gardez les jeunes enfants hors des pièces traitées d’ici là.' },
    { q: 'À quoi sert l’aspiration quotidienne après l’intervention ?', a: 'L’aspirateur emporte neuf œufs sur dix d’une moquette, et l’université de Californie recommande d’aspirer chaque jour ou un jour sur deux tant que des puces émergent des cocons formés avant le traitement. Videz le sac dans une poubelle extérieure à chaque fois.' },
    { q: 'Le traitement du vétérinaire ne suffit-il pas à lui seul ?', a: 'Non : il protège l’animal, mais laisse en place les œufs, larves et cocons du logement, soit l’essentiel de la population. Sans traitement des sols, de nouvelles puces sortent et remontent sur l’animal dès que son produit faiblit.' },
    { q: 'Les puces exposent-elles mon enfant ou mon chien à des vers ?', a: 'Le ténia **Dipylidium caninum** se transmet par l’ingestion d’une puce : c’est surtout le cas de l’animal qui se toilette, plus rarement celui d’un enfant. Pour l’animal, consultez le vétérinaire ; pour l’enfant, un médecin.' },
    { q: 'Des puces à Nogent en plein hiver, est-ce normal ?', a: 'Oui dans une maison chauffée : dehors, le froid ralentit leur cycle, mais à l’intérieur, les sols restent tièdes et le développement continue. Une infestation de janvier se traite comme celle de juillet.' },
    { q: 'Comment être sûr que ce sont des puces et pas un autre insecte ?', a: 'Attrapez-en une sur un ruban adhésif ou photographiez les boutons, puis transmettez-nous l’image : nous l’identifions sans frais. Vous pouvez aussi utiliser notre outil [identifier un nuisible](/identifier-nuisible). L’**exterminateur** adapte ensuite le traitement.' },
    { q: 'Et autour de Nogent-sur-Marne, venez-vous aussi ?', a: 'Oui : au [Perreux-sur-Marne](/puces/le-perreux-sur-marne), qui se partage l’île des Loups avec Nogent, à [Champigny-sur-Marne](/puces/champigny-sur-marne), de l’autre côté du pont de Nogent, dans le [12e arrondissement](/puces/paris-12), auquel Nogent touche par le bois de Vincennes, et dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que mettre dans ma demande de devis ?', a: 'Des photos (insecte ou boutons, couchette de l’animal, revêtement de sol), la surface, l’existence d’un jardin et votre quartier. Le tout part par WhatsApp, ou bien appelez le **07 68 07 72 19** ; nous ne facturons pas le devis.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_N,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Nogent-sur-Marne (94130) : sept points clés',
      points: [
        '**Prix** : appartement dès 120 € TTC ; maison avec jardin ou local, sur devis ([voir les tarifs](/tarifs/puces)).',
        '**Le cœur du problème est au sol** : œufs, larves et cocons forment l’essentiel de la population.',
        '**Une origine à identifier** : chat qui sort, chien des berges, logement repris, maison fermée, rongeurs de cave.',
        '**Traitement anti-puces** au sol et sur les textiles, régulateur de croissance compris, vapeur sèche sur le couchage.',
        '**Le vétérinaire traite l’animal**, nous la maison, aux mêmes dates.',
        '**Deux semaines d’aspiration** quotidienne, second passage si besoin, garantie un an.',
        '**Urgence** : intervention 7j/7, en soirée et le week-end ; véhicule banalisé sur simple demande.',
      ],
    },
    barometre: 'Les chiffres de cette page sur la biologie des puces (taille, saut, ponte, cycle, stades) proviennent de sources publiques citées en bas. Pour approfondir : [de l’œuf à l’adulte, le cycle de vie de la puce](/blog/cycle-de-vie-puce), et notre page [désinsectisation contre les puces](/services/puces).',
    interventionNote: 'Vous avez un doute sur l’origine, faute d’animal ? L’article [puces à la maison sans animal](/blog/puces-maison-sans-animal) examine les pistes possibles, des rongeurs aux meubles d’occasion.',
    methodes: {
      titre: 'Élimination des puces à Nogent-sur-Marne : nos méthodes, une par une',
      intro: 'Chaque stade a son repaire : l’adulte dans le pelage, l’œuf un peu partout, la larve dans les fentes, le cocon contre les plinthes. D’où une combinaison de moyens, que nous vous expliquons sur place.',
      items: [
        { t: 'Le produit professionnel au régulateur de croissance', x: 'Pulvérisé par nos techniciens Certibiocide sur les sols et les tissus, il tue les adultes et interrompt le développement des œufs et des larves : sans lui, la génération suivante est déjà en route.' },
        { t: 'La vapeur sèche sur les textiles', x: 'Brûlante et peu humide, elle traite sans produit les coussins, le canapé et le panier de l’animal, en complément de la pulvérisation.' },
        { t: 'L’aspirateur, chaque jour', x: 'Neuf œufs sur dix finissent dans le sac, contre une larve sur quatre au mieux : utile avant et après le traitement, insuffisant seul.' },
        { t: 'La machine à 60 °C', x: 'Panier, plaids, housses, draps : tout ce qui supporte la machine tourne à 60 °C la veille ; les autres tissus auront droit à la vapeur.' },
        { t: 'Les fumigènes : non', x: 'Des spécialistes de l’université du Kentucky les déconseillent face aux puces : mieux vaut un traitement ciblé des fentes et du dessous des meubles, où se cachent les cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Six atouts de notre société de désinsectisation face aux puces à Nogent-sur-Marne',
      items: [
        { t: 'Un tarif clair', x: 'Appartement à partir de 120 € TTC ; maison ou local chiffrés gratuitement sur photo, avant de vous déplacer.' },
        { t: 'Une vraie recherche de l’origine', x: 'Jardin, cave, ancien occupant, animal, meuble : tant que la cause demeure, l’infestation repart. Nous la recherchons systématiquement.' },
        { t: 'Toute la surface concernée', x: 'Les pièces où circule l’animal, ses tissus, sa couchette, et un regard sur la cave et l’abri de jardin.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels homologués, gestes sûrs, recommandations claires pour petits et animaux.' },
        { t: 'De la discrétion', x: 'Véhicule banalisé sur demande, pour une rue en pente où tout le monde se connaît.' },
        { t: 'Un suivi écrit', x: 'Douze mois de garantie, nouvelle visite si nécessaire, attestation remise pour votre bailleur ou syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Nogent-sur-Marne : les bons gestes contre les puces',
      faire: [
        'Aspirer **toutes les pièces**, escaliers, plinthes et canapé compris, puis jeter le **sac noué** dans le bac de la rue.',
        'Passer en machine à **60 °C** panier, plaids, housses et draps.',
        'Obtenir du **vétérinaire** un rendez-vous calé sur notre date.',
        'Dégager les **sols** et l’accès à la **cave** et aux combles.',
        'Repérer les **recoins du jardin** où l’animal se couche, pour nous les montrer.',
      ],
      eviter: [
        'Les **fumigènes** et sprays achetés en jardinerie ou en grande surface.',
        'Lessiver les sols à **grande eau** juste avant notre venue.',
        'Déplacer la **corbeille** de l’animal dans une autre pièce.',
        'Laisser l’animal **sans soin vétérinaire**.',
        'Entreposer les textiles infestés dans l’**abri de jardin** ou la cave.',
      ],
      note: 'Pour savoir à quoi vous attendre, parcourez [les puces, tout savoir](/blog/puces-tout-savoir), puis envoyez-nous une photo.',
    },
    tarifsIntro: 'À Nogent-sur-Marne, un traitement anti-puces se chiffre selon le logement (appartement, maison sur plusieurs niveaux), sa surface, les pièces où vit l’animal et le revêtement des sols. Le montant vous est communiqué sur photo ou au téléphone, en amont de la visite.',
    garantie: {
      titre: 'Garantie contre les puces à Nogent-sur-Marne : ce qui se passe après le traitement',
      paras: [
        'Quelques puces dans les jours ou les semaines qui suivent ne signifient pas un échec : de nouveaux adultes quittent leurs cocons durant une quinzaine de jours ; l’université du Kentucky considère d’ailleurs comme normal d’en voir quelques-unes plusieurs semaines. Continuez l’aspiration.',
        'Si les puces sont toujours actives **au-delà de 4 semaines**, il peut falloir traiter à nouveau. La garantie court **un an**, et nous repassons si nécessaire, après avoir identifié ce qui relance l’infestation : animal non protégé, chat du voisinage, rongeurs de la cave, pièce non traitée.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et professionnels de Nogent-sur-Marne : nos interventions contre les puces',
      intro: 'Des résidences du haut de la ville aux commerces des bords de Marne, les infestations dépassent parfois un logement. Chaque intervention donne lieu à un devis, un compte rendu et une attestation.',
      items: [
        { t: 'Syndics et bailleurs', x: 'Recherche de la source dans les caves et les locaux (rongeurs, chats installés), traitement des espaces partagés et des appartements atteints, coordination avec la dératisation.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement d’un appartement quitté par un occupant propriétaire d’un animal, avant l’arrivée du suivant, avec attestation.' },
        { t: 'Hébergements et locations saisonnières', x: 'Dans une ville labellisée commune touristique, traitement entre deux séjours, sur un créneau calé avec vous.' },
        { t: 'Métiers de l’animal', x: 'Toiletteurs, gardiens, pensions : suivi des sols et des textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Nogent-sur-Marne : tenir les puces à distance une fois le traitement fait',
      items: [
        { t: 'Une protection régulière de l’animal', x: 'Choisie avec le vétérinaire et renouvelée sans interruption, elle évite qu’il rapporte des puces.' },
        { t: 'Un jardin sans recoins sombres', x: 'Dessous de terrasse, pieds de murs, abri : rangez, éclairez, ne laissez pas de vieux coussins dehors.' },
        { t: 'L’aspirateur au quotidien', x: 'Sols, escaliers, canapé et corbeille : les œufs partent avant de devenir des larves.' },
        { t: 'Le couchage à 60 °C', x: 'Panier et plaids de l’animal tournent chaque semaine en machine.' },
        { t: 'La cave sous surveillance', x: 'Soupiraux grillagés, traces de rongeurs signalées : une cave saine, c’est une source de puces en moins.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Nogent-sur-Marne (94130) : notre société de désinsectisation répond 7j/7',
      paras: [
        'Un enfant constellé de boutons, une maison inhabitable au retour des congés, un aîné qui ne ferme plus l’œil : ces **urgences** passent avant le reste du planning, week-end et soirées compris.',
        'Une photo via WhatsApp, ou un appel au **07 68 07 72 19**, et vous connaissez le tarif comme l’horaire. Votre **exterminateur de puces** vient de Saint-Maurice muni du pulvérisateur et de l’appareil à vapeur, pour traiter la maison entière en un seul passage.',
      ],
    },
    mairieNote: 'Rongeurs ou chats errants dans un immeuble nogentais, sources de puces ? Alertez en premier le **syndic** ou le **bailleur**. Sur la voie publique ou les quais, tournez-vous vers la **mairie** ; dans le bois de Vincennes, vers la **Ville de Paris**, gestionnaire des lieux.',
  },
}

export default fiche
