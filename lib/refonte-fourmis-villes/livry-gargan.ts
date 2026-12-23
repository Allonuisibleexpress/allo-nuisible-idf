// Fourmis à Livry-Gargan (93190) : page refondue le 23/12/2026, écrite pour la ville. Angle : suivre l’eau (pente, ru canalisé, bois mouillés).
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/livry-gargan.txt).
// Aucune mention de Tapinoma. Pas de lien vers la page département (absente). Voisines citées : celles que le dossier confirme.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('93046', 'Livry-Gargan')
const INSEE = { label: 'Insee, dossier complet, Livry-Gargan (93046) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93046' }
const WIKI_LG = wiki('Livry-Gargan', 'coteau, plaine de France, ru du Rouailler, lac de Sévigné, zones humides, anciennes carrières de gypse, parc de la Poudrerie, formation des quartiers, espaces verts')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Livry-Gargan, l’eau descend du coteau, passe par le lac de Sévigné et rejoint le canal de l’Ourcq sous terre. Chez vous, elle suit d’autres chemins : une gouttière percée, un bas de porte trempé, un siphon qui goutte. La plus grande de nos fourmis recherche justement le bois mouillé. Suivre l’eau, c’est retrouver une partie des nids.',
  societe: {
    titre: 'Société de désinsectisation à Livry-Gargan (93190) : pour les fourmis, nous regardons aussi les gouttières',
    paras: [
      'Livry-Gargan compte **47 228 habitants** sur **7,37 km²**. La commune est bâtie sur le versant nord du coteau de gypse qui porte la forêt de Bondy, puis s’étale dans la plaine de France jusqu’au canal. Wikipédia situe les zones humides principalement sur les pentes, et signale celles qui entourent les plans d’eau du parc Lefèvre et du parc de la Mairie.',
      'Pourquoi parler d’eau sur une page consacrée aux fourmis ? Parce que l’une d’elles, la charpentière, ne s’installe que dans un bois humide ou abîmé. Les trois autres n’ont pas cette exigence, mais une façade qui se dégrade leur ouvre des fentes. Une **société de désinsectisation** qui traite sans chercher la fuite travaille à moitié. Nous faisons les deux : traiter la colonie, puis vous montrer les bois à assécher ou à réparer.',
      'Nos techniciens partent de **Saint-Maurice** et se rendent à Livry-Gargan tous les jours de la semaine, soir et week-end compris. Pour un autre visiteur indésirable, voyez la [dératisation à Livry-Gargan](/deratisation/livry-gargan), les [punaises de lit à Livry-Gargan](/punaises-de-lit/livry-gargan), les [nids de guêpes](/destruction-nid-guepes/livry-gargan) ou les [nids de frelons](/destruction-nid-frelon/livry-gargan).',
    ],
  },
  chiffres: [
    { valeur: '7 569', texte: 'maisons en 2023, soit 36,8 % des logements livryens. Ce nombre décrit des toits et des murs, pas des colonies ; chaque maison a toutefois ses gouttières et ses bois extérieurs, à contrôler par son occupant.', source: INSEE },
    { valeur: '12 870', texte: 'appartements, soit 62,6 % du parc. En étage, l’eau à surveiller est celle des siphons, des joints de baignoire et des soucoupes de plantes.', source: INSEE },
    { valeur: '19 mm', texte: 'environ : la taille d’une reine de fourmi charpentière. Une ouvrière mesure 7 à 15 mm. Si votre fourmi tient à peine sur l’ongle du petit doigt, cherchez un bois mouillé.', source: WIKI_CAMPONOTUS },
    { valeur: '5 000 à 15 000', texte: 'individus dans une colonie de fourmis noires des jardins, selon la saison. Essuyer la file du matin ne pèse donc presque rien dans la balance.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Livry-Gargan : du haut du coteau à la gare de Gargan, cinq endroits où suivre l’eau',
    intro: 'La ville culmine au sud-est, au contact de la forêt de Bondy, et s’abaisse vers le canal. Nous vous proposons cinq arrêts. Chacun montre un détail que l’on retrouve chez soi : une marche, un lac, un mur taché, un balcon. Aucun de ces lieux n’est présenté ici comme infesté.',
    zones: [
      {
        nom: 'Le Grand Sentier : des marches, du lierre, une clôture',
        texte: 'Quelques marches, une bordure de pierres moussues, un grillage que le lierre a couvert : ce passage piéton résume les abords d’un jardin en pente. Quand la terre se trouve plus haut que la maison, la pluie s’écoule vers le mur. Un poteau de clôture ou une marche en bois y sèche mal. Nous tâtons ces pièces du bout d’un outil : ferme, le bois est sain ; molle, la pièce mérite un examen, avec ou sans fourmis.',
        photo: photoVille('livry-gargan', 'grand-sentier.jpg', 'Le Grand Sentier à Livry-Gargan : chemin étroit avec quelques marches, bordure de pierres moussues, arbustes denses et grillage couvert de lierre', 'Le **Grand Sentier** : la mousse et le lierre signalent un coin qui reste frais, comme au pied de certaines clôtures de jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grand_Sentier_-_Livry-Gargan_(FR93)_-_2022-11-13_-_2.jpg'),
      },
      {
        nom: 'Le lac de Sévigné : l’eau que l’on voit',
        texte: 'Quatre sources y ont été découvertes en 1864, et la commune a même demandé son classement en station thermale en 1912, sans succès. Le lac sert aujourd’hui de bassin de retenue. Habiter à proximité n’attire pas les fourmis par principe : c’est l’état du bâtiment qui décide. Pour une maison basse avec jardin, nous vérifions les volets, la porte du garage et la face cachée de l’abri, celle que le soleil ne touche jamais.',
        photo: photoVille('livry-gargan', 'lac-sevigne-saule.jpg', 'Le lac de Sévigné à Livry-Gargan, bordé d’un garde-corps vert, avec un grand saule pleureur, des platanes et des maisons basses à l’arrière-plan', 'Le **lac de Sévigné** et ses platanes : les fourmis de la rive n’ont rien à faire dans une cuisine, sauf si un seuil leur ouvre la voie.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Lac_Sevigne.jpg'),
      },
      {
        nom: 'L’allée de l’Espérance : l’eau qui laisse des traces',
        texte: 'Regardez un mur crépi après des années de pluie : des coulures sombres descendent du sommet, la végétation prend au pied, une descente d’eau longe la façade voisine. Ces traces sont une carte. Là où l’enduit s’est décollé, une colonie de fourmis noires peut s’abriter ; là où l’eau éclabousse une porte en bois, la charpentière peut suivre. Dans une ruelle de ce genre, nous commençons par le bas des descentes et par le seuil des portails.',
        photo: photoVille('livry-gargan', 'allee-esperance.jpg', 'L’allée de l’Espérance à Livry-Gargan : ruelle étroite entre un mur crépi taché de coulures, des portails verts et une façade claire avec une descente d’eau', 'L’**allée de l’Espérance** : coulures sur le crépi, herbes au pied des murs, descente d’eau. Trois indices à relever chez vous aussi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Esp%C3%A9rance_-_Livry-Gargan_(FR93)_-_2022-11-12_-_2.jpg'),
      },
      {
        nom: 'Le parc Vincent-Auriol : l’eau dans les tuyaux',
        texte: 'Au bord des pelouses se dressent de grands immeubles aux longs balcons. Dans un logement collectif, l’eau circule derrière les cloisons, à travers les étages, dans des conduits que personne ne voit. Une petite fourmi jaune pâle qui sort près d’un lavabo toute l’année évoque la fourmi pharaon, qui vit dans les bâtiments chauffés. L’appartement du dessous et celui du dessus ont alors leur mot à dire.',
        photo: photoVille('livry-gargan', 'parc-vincent-auriol.jpg', 'Le parc Vincent-Auriol à Livry-Gargan : pelouse, saule pleureur doré et immeubles clairs à longs balcons', 'Le **parc Vincent-Auriol** et ses immeubles : sur un balcon, pensez à la soucoupe des pots ; dans la salle de bains, au tour du siphon.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Livry-Gargan_Parc_Vincent-Auriol.jpg'),
      },
      {
        nom: 'La gare de Gargan : l’eau que l’on a fermée',
        texte: 'Le quartier de Gargan est né à la fin du XIXe siècle ; le tramway T4 le dessert aujourd’hui. Autour des voies, des immeubles à combles et à petits balcons. En bas de la ville, le ru du Rouailler coule désormais dans une canalisation. Pour un logement de ce secteur, les points d’entrée probables sont ordinaires : une porte-fenêtre dont le joint a durci, une évacuation mal rebouchée, une jardinière qui repose sur le béton.',
        photo: photoVille('livry-gargan', 'gare-gargan.jpg', 'Un tram-train bleu de la ligne T4 en gare de Gargan à Livry-Gargan, devant des immeubles à combles mansardés et petits balcons', 'La **gare de Gargan** et ses immeubles à balcons : en étage, une file part parfois d’un simple pot de fleurs.', 'Oxam Hartog', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:U_25500_Gargan_station_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi vit chez vous à Livry-Gargan ? Au sec, à l’humide, au chaud ou sous l’herbe',
    intro: 'Nous comparons quatre espèces, et chacune a son milieu. Observez donc l’endroit en même temps que l’insecte : un mur sec, un bois qui s’effrite, une salle de bains chauffée ou une pelouse. Avec une photo prise à côté d’une pièce de monnaie, nous aurons presque tout.',
    items: [
      {
        nom: 'Lasius niger, la fourmi noire : au pied du mur',
        texte: 'Ouvrière brun-noir de **3 à 5 mm**. Son nid est creusé en terre, sous une dalle, une bordure ou un seuil. Elle vient chercher du sucre dans la cuisine et repart par le même chemin, ce qui nous rend service. Sa reine peut vivre une vingtaine d’années ; en laboratoire, l’une d’elles a tenu **28 ans et 8 mois**. Voilà pourquoi nous visons le nid, et pas seulement la file.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une maison livryenne, son nid se trouve en général dehors, contre un soubassement.' },
      },
      {
        nom: 'Monomorium pharaonis, la pharaon : au chaud',
        texte: 'Entre **1,5 et 2,5 mm**, jaune pâle, active en toute saison. Elle a besoin d’un bâtiment chauffé : immeuble, hôpital, résidence. Le froid du jardin ne lui convient pas. Quand elle est identifiée, nous écartons toute pulvérisation et nous parlons tout de suite des logements voisins, parce qu’une colonie peut s’étendre derrière plusieurs cloisons.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble de Livry-Gargan, notez à quel étage et dans quelle pièce elle apparaît.' },
      },
      {
        nom: 'Camponotus ligniperda, la charpentière : à l’humide',
        texte: 'C’est l’espèce qui donne son fil à cette page. Grande, sombre, **7 à 15 mm**, elle creuse des galeries dans le bois **humide ou abîmé**, sans le manger. Une sciure fine au sol la trahit. Les individus ailés sortent surtout en mai et en juin, parfois jusqu’en août. Sa présence est une information utile : quelque part, une pièce de bois ne sèche plus.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **charpentière** : à Livry-Gargan, inspectez les volets, les pieds de poteau et les abris côté nord.' },
      },
      {
        nom: 'Tetramorium, la fourmi des gazons : sous l’herbe',
        texte: 'Brun foncé et petite, elle habite les pelouses, les dalles et les pavés. Près de 22 % du territoire livryen est en espaces verts : elle ne manque pas de place. Dans une allée de garage, elle soulève un peu de sable et c’est tout. Nous ne la traitons que si elle passe la porte, avec un appât posé à cet endroit précis.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : elle a sa place dans l’herbe des parcs livryens et entre les pavés d’une allée.' },
      },
    ],
  },
  local: {
    titre: 'Le chemin de l’eau à Livry-Gargan, et ce qu’il apprend sur les fourmis',
    paras: [
      'La ville avait autrefois plusieurs rus. Le Rouailler a été canalisé : il conduit les eaux de pluie du lac de Sévigné et de l’étang Verchain jusqu’au canal de l’Ourcq. Un grand bassin, en service depuis 2019 dans le parc Pierre-Bérégovoy, retient et filtre les eaux pluviales. Ces ouvrages protègent les rues. Ils ne peuvent rien pour une gouttière bouchée ou pour un terrain qui penche vers votre mur, et c’est à cette échelle que les insectes nous occupent.',
      'Faites l’exercice un jour de pluie. Mettez-vous dehors et regardez où l’eau tombe du toit, où elle rebondit, où elle stagne. Notez ce qui est en bois dans un rayon d’un mètre : marche, bardage, poteau, tas de bûches. Le lendemain, revenez voir ce qui est resté mouillé, en particulier du côté que le soleil n’éclaire pas. Cette petite liste désigne les endroits où une charpentière pourrait creuser. Elle désigne aussi ceux où une peinture ou un joint sont à refaire avant l’hiver. En appartement, le même exercice se fait à l’intérieur : passez la main sous l’évier, derrière la machine à laver, au bord de la baignoire. Un papier absorbant posé une nuit sous un raccord révèle une goutte que l’œil ne voit pas.',
      'Un mot sur le sous-sol. Le gypse a longtemps été extrait dans la commune, en surface et en galeries. Les fourmis ne viennent pas des carrières. En revanche, une fissure nouvelle dans un mur ou un dallage ne doit pas être mastiquée à la va-vite parce qu’une file en sort : faites-la d’abord regarder par un professionnel du bâtiment, car notre métier s’arrête à l’insecte et à son passage.',
      'Enfin, la forêt. Le parc de la Poudrerie, classé Natura 2000, s’étend en partie sur Livry-Gargan, et la forêt de Bondy borde le haut de la ville. Dans un bois, les fourmis aèrent la terre et recyclent les débris, rappelle l’université du Kentucky. On ne les y combat pas. Ce que l’on peut éviter, c’est de rapporter une bûche habitée dans son salon. Pour comprendre la vie d’une colonie, de la reine aux ouvrières, voyez [tout savoir sur les fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Livry-Gargan (93190) : la piste d’abord, la fuite ensuite',
    etapes: [
      { t: 'La photo et la météo', x: 'Envoyez-nous la fourmi en gros plan par WhatsApp, puis dites si la file se renforce après la pluie ou par temps sec. Ajoutez le type de logement. Le prix part de **120 € TTC** pour un appartement ; pour une maison, un jardin ou un local, le devis est gratuit. Les cas courants sont expliqués dans nos [tarifs contre les fourmis](/tarifs/fourmis).' },
      { t: 'La file, puis le bois', x: 'Le technicien remonte la file jusqu’à la fente où elle s’efface. Si la fourmi est grande, il change d’outil : il tapote les boiseries, cherche la sciure, sonde les parties sombres. Il vérifie aussi l’évier, la baignoire et le pied des façades.' },
      { t: 'Le gel, ou le nid', x: 'Le **gel appât professionnel**, choisi pour l’espèce, est placé sur le trajet des ouvrières, qui le ramènent à la reine. Une colonie logée dans un poteau, une porte ou sous une dalle accessible reçoit un traitement ciblé sur place. Nos techniciens sont titulaires du **Certibiocide** et vous montrent chaque point de pose.' },
      { t: 'Le passage fermé, le bois au sec', x: 'On observe en général une baisse sous **48 h**. Nous colmatons les petites entrées et nous vous désignons les bois à réparer. Un contrôle et un second passage ont lieu si besoin. L’attestation et la **garantie d’un an** portent sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Livry-Gargan (93190) : cinq situations types, de la plus humide à la plus sèche',
    cas: [
      { t: 'Situation type n° 1 : le volet du rez-de-chaussée', x: 'La peinture cloque, le bas du volet s’enfonce sous le doigt et une grande fourmi sombre en sort. Le traitement des galeries vise la colonie. Le volet, lui, doit être changé : un bois ramolli ne redevient pas dur, et une couche de peinture ne ferait que cacher le problème.' },
      { t: 'Situation type n° 2 : le caillebotis de la douche', x: 'Dans une salle d’eau mal aérée, une file longe le receveur et disparaît sous la plinthe. Avant de conclure, on regarde la taille. Très petite et jaune, la fourmi oriente vers la pharaon et vers l’immeuble ; sombre et grande, vers un plancher qui a pris l’eau.' },
      { t: 'Situation type n° 3 : les bûches contre la façade', x: 'Un tas de bois est appuyé au mur de la cuisine depuis deux hivers. Des fourmis noires passent entre la dernière rangée et la fenêtre. On déplace la réserve, on la surélève, on pose l’appât au point d’entrée, et l’ouverture est refermée quand plus rien ne circule.' },
      { t: 'Situation type n° 4 : la jardinière du troisième étage', x: 'Une colonie vit dans la terre d’un grand bac arrosé chaque soir. Les ouvrières passent sous la porte-fenêtre. Pas besoin de vider le bac dans l’urgence : l’appât est placé à côté, puis le bac est éloigné du seuil et posé sur des cales.' },
      { t: 'Situation type n° 5 : la dalle de garage bien sèche', x: 'De petites fourmis brunes remontent du sable par une fissure du sol. Aucune ne va vers la maison. Nous ne facturons pas un traitement inutile : un balai, un joint de ciment, et un appel si elles franchissent la porte de communication.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis et fuites à Livry-Gargan : ce qui revient au bailleur, au locataire ou au syndic',
    paras: [
      'Un peu plus d’un ménage livryen sur deux possède son logement (**52,5 %**), et 45,0 % sont locataires. Chez soi, on décide et on paie. En location, l’article 6 de la loi du 6 juillet 1989 veut que le logement soit décent, donc sans nuisibles ni parasites. Un locataire qui découvre des fourmis doit prévenir son bailleur par écrit, avec la date et des images.',
      'Quand un bois mouillé est en cause, photographiez l’eau autant que les fourmis : une tache au plafond, un joint noirci, une gouttière qui déborde. L’origine de l’humidité éclaire la discussion sur la facture, car un défaut du bâtiment ne se règle pas comme une miette sur une table. Si le désaccord dure, l’ADIL donne une information gratuite, et un conciliateur de justice peut intervenir.',
      'Dans une copropriété, une descente d’eau commune, une cave ou une gaine concernent le syndic. La désinsectisation des parties communes fait partie des dépenses qui peuvent être récupérées dans les charges. Notre article [location, copropriété : qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les cas les plus discutés.',
    ],
  },
  faq: [
    { q: 'Je vis près du lac de Sévigné : l’humidité attire-t-elle les fourmis chez moi ?', a: 'Le lac, non ; un bois mouillé dans votre maison, peut-être. Seule la charpentière recherche l’humidité, et elle la cherche dans le bois. Contrôlez vos volets, vos portes et vos poteaux avant d’accuser le plan d’eau.' },
    { q: 'Quel est le coût d’un traitement contre les fourmis à Livry-Gargan ?', a: 'Un appartement se traite à partir de **120 € TTC**. Pour une maison avec jardin, une copropriété ou un commerce, le devis est gratuit et repose sur vos photos : les détails sont sur la page [prix contre les fourmis](/tarifs/fourmis).' },
    { q: 'Mon jardin est en pente vers la maison : que faut-il surveiller ?', a: 'Le mur qui reçoit l’eau, et tout ce qui est en bois à son contact. Dégagez une bande au pied de la façade, sans paillage ni terre accumulée. Si une file entre à cet endroit, notez si elle grossit après la pluie.' },
    { q: 'Les anciennes carrières de gypse abritent-elles des fourmilières qui remontent ?', a: 'Rien ne permet de le dire. Pour des fourmis qui entrent chez vous, nous cherchons bien plus près : dans la terre du jardin, sous une dalle, au pied du mur ou dans une boiserie. Si la file sort d’une fissure récente, montrez-la aussi à un professionnel du bâtiment.' },
    { q: 'J’ai un abri de jardin adossé à la forêt : dois-je le faire traiter tous les ans ?', a: 'Non. Un traitement sans colonie active n’a pas d’intérêt. Une fois par an, videz l’abri, regardez le plancher et cherchez de la sciure. Surélever l’abri de quelques centimètres le protège mieux qu’un produit.' },
    { q: 'Mes bûches viennent du bois : puis-je faire entrer une colonie dans la maison ?', a: 'Une bûche humide peut contenir des fourmis charpentières. Rentrez seulement ce que vous brûlez dans la soirée, secouez dehors, et stockez le reste loin du mur. Quelques fourmis tombées d’une bûche ne signifient pas que votre charpente est touchée.' },
    { q: 'Notre immeuble près de la gare de Gargan a des fourmis au cinquième : par où commencer ?', a: 'Par le balcon et par la salle d’eau. Une fourmi noire oriente vers un bac de plantes, une fourmi jaune vers les gaines et les voisins. Envoyez une photo de chaque endroit : nous saurons si l’affaire concerne un logement ou plusieurs.' },
    { q: 'Traitez-vous les commerces et les restaurants livryens ?', a: 'Oui, en dehors du service. Le gel ne se pose ni sur un plan de travail ni près des denrées. L’attestation peut rejoindre les documents d’hygiène que demande le règlement (CE) 852/2004.' },
    { q: 'Il y a de la sciure sous ma porte de garage après l’hiver : que faire en premier ?', a: 'Balayez, puis revenez voir deux jours plus tard. Si la sciure est de retour, prenez-la en photo avec le bas de la porte et cherchez une grande fourmi à proximité, à plusieurs moments de la journée. Ne rebouchez pas les trous : ils nous indiquent où traiter.' },
    { q: 'Un dégât des eaux au plafond peut-il amener des fourmis plusieurs mois après ?', a: 'C’est possible si une solive ou un parquet est resté humide sous le plâtre. Faites réparer la fuite et vérifier le séchage. Si de grosses fourmis apparaissent ensuite, la zone du dégât est la première que nous contrôlerons.' },
    { q: 'Une colonne de fourmis dans la chambre de mon bébé : est-ce un motif d’urgence ?', a: 'Oui, appelez le **07 68 07 72 19**, tous les jours, soirées comprises. Éloignez le lit du mur et ne pulvérisez rien dans la pièce. Nous convenons d’un horaire et d’un traitement au gel, placé hors de portée.' },
    { q: 'Peut-on noyer une fourmilière au tuyau d’arrosage ?', a: 'Mieux vaut s’en passer. Rien ne garantit que l’eau atteigne la reine, alors que le mur, lui, risque de prendre l’humidité. Vous risquez de déplacer la colonie vers la maison et de mouiller un bois qui était sain.' },
    { q: 'Ma terrasse en bois risque-t-elle d’accueillir la charpentière ?', a: 'Pas si les lames sèchent entre deux pluies. Le danger vient du dessous : une lambourde posée sur la terre, des feuilles coincées entre deux lames, un angle toujours à l’ombre. Soulevez une lame par an à cet endroit, brossez, et remplacez le bois qui s’enfonce sous le tournevis.' },
    { q: 'Combien de temps le gel met-il à agir sur toute la colonie ?', a: 'Avec un appât, l’université de Californie parle d’une nette diminution en 5 à 10 jours, et parfois de plusieurs semaines pour la colonie entière. Les premiers effets se remarquent en général sous 48 h. Laissez les points de gel en place jusqu’au bout.' },
    { q: 'Puis-je laver le sol après votre passage ?', a: 'Oui, au milieu de la pièce. Évitez les bords, les angles et les fentes où l’appât est posé, que le technicien vous aura montrés. Une serpillière trop généreuse emporte le gel, et avec lui la réussite du traitement.' },
    { q: 'Des fourmis volantes sont sorties du parquet en juin : est-ce la charpentière ?', a: 'La saison correspond, mais il faut mesurer l’insecte. Au-delà d’un centimètre, avec de la sciure à proximité, l’hypothèse est sérieuse. Gardez-en deux dans un bocal et comparez avec notre [aide à l’identification](/identifier-nuisible).' },
    { q: 'Faut-il s’inquiéter pour la solidité de la maison ?', a: 'Une galerie récente dans un volet n’a pas les mêmes conséquences qu’une poutre restée humide des années. Nous repérons la colonie et nous la traitons. Pour juger de la résistance d’une pièce porteuse, il faut l’avis d’un charpentier.' },
    { q: 'La garantie tient-elle si la gouttière n’est pas réparée ?', a: 'Elle dure un an sur les zones traitées, et nous revenons si les fourmis y réapparaissent. Cela dit, un bois qui reste trempé peut tenter une nouvelle colonie. Réparer la gouttière est dans votre intérêt autant que dans le nôtre.' },
    { q: 'Vous déplacez-vous à Aulnay-sous-Bois, à Vaujours ou à Clichy-sous-Bois ?', a: 'Oui, ces trois communes touchent Livry-Gargan, comme Les Pavillons-sous-Bois. Pour la première, lisez [fourmis à Aulnay-sous-Bois](/fourmis/aulnay-sous-bois). La façon de travailler est décrite sur la page [désinsectisation des fourmis](/services/fourmis).' },
    { q: 'Que regarder autour de la maison avant de vous écrire ?', a: 'Les gouttières, les bas de porte, les volets, les tas de bois et le pied des murs. Prenez en photo ce qui est mouillé, puis la fourmi. Envoyez ces images par WhatsApp ou appelez le **07 68 07 72 19** : le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_LG,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Livry-Gargan (93190) : ce qu’il faut vérifier, du toit au siphon',
      points: [
        '**La gouttière** : si elle déborde, regardez le bois juste en dessous.',
        '**Le volet et la porte** : un bas mou et de la sciure évoquent la charpentière.',
        '**Le pied du mur** : la fourmi noire y creuse son nid, à l’abri d’une dalle.',
        '**La salle de bains** : une fourmi jaune en hiver concerne peut-être tout l’immeuble.',
        '**Le traitement** : un gel appât que les ouvrières portent à la reine, ou un traitement ciblé du nid.',
        '**Le tarif** : dès 120 € TTC en appartement, devis gratuit pour les autres lieux.',
        '**La garantie** : un an sur les zones traitées, avec attestation.',
      ],
    },
    barometre: 'Tailles, durée de vie, effet des appâts : chaque valeur de cette page renvoie à une source listée plus bas. Les données de l’Insee portent sur les logements de Livry-Gargan et ne disent rien du nombre de fourmis. Vous pouvez comparer davantage d’espèces sur la page [les fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Un doute entre une fourmi et un autre insecte du bois ? Notre page [traitement contre les fourmis](/services/fourmis) détaille ce que nous contrôlons lors d’une visite.',
    methodes: {
      titre: 'Assécher, appâter, reboucher : le traitement anti-fourmis complet à Livry-Gargan',
      intro: 'Tuer les ouvrières visibles prend une minute et ne sert à rien si le reste demeure. Voici l’ordre que nous suivons, et la raison de chaque geste.',
      items: [
        { t: 'Repérer', x: 'La file se suit jusqu’à la fente, comme le conseille l’université du Kentucky. Sans ce point précis, l’appât est posé au hasard et l’on perd des jours.' },
        { t: 'Appâter', x: 'Le gel est réparti en petites quantités, à l’abri de l’eau et des éponges. S’il est noyé ou lavé, les ouvrières s’en détournent.' },
        { t: 'Traiter les galeries', x: 'Chez la charpentière, le nid est dans le bois. Quand la pièce est accessible, un traitement ciblé y est appliqué, en complément de l’appât.' },
        { t: 'Assécher', x: 'Aération, joint, gouttière, cales : cette partie vous appartient, ou relève de votre bailleur. Elle retire à la charpentière ce qu’elle cherchait.' },
        { t: 'Refuser les raccourcis', x: 'Un fumigène ne touche pas les insectes cachés, selon l’université du Kentucky. Un aérosol sur la file élimine les porteuses d’appât.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation à Livry-Gargan quand les fourmis s’installent',
      items: [
        { t: 'Nous traitons une cause', x: 'Fente, seuil ou bois mouillé : vous saurez ce qui a permis l’entrée.' },
        { t: 'Nous connaissons les limites du produit', x: 'Un gel n’assèche pas un mur, et nous ne prétendrons pas le contraire.' },
        { t: 'Nous annonçons le prix', x: 'Devis gratuit avant la visite, sur la base de vos photos.' },
        { t: 'Nous avons la certification', x: 'Les techniciens disposent du **Certibiocide**, obligatoire pour ces produits.' },
        { t: 'Nous savons attendre', x: 'Une fourmilière au jardin, loin de la maison, n’appelle aucune dépense.' },
        { t: 'Nous passons inaperçus', x: 'Un véhicule banalisé peut être demandé lors de la prise de rendez-vous.' },
      ],
    },
    attente: {
      titre: 'D’ici notre venue à Livry-Gargan : garder la piste des fourmis au sec',
      faire: [
        'Vider les **soucoupes** des pots placés près des fenêtres.',
        'Ramasser un peu de **sciure** dans un sachet, si vous en trouvez.',
        'Écarter le **tas de bois** du mur de la maison.',
        'Photographier la file **avant et après** la pluie.',
        'Fermer les **sacs de croquettes** et les bocaux de sucre.',
      ],
      eviter: [
        'Arroser le **nid** au jet d’eau.',
        'Repeindre un **bois mou** pour cacher les trous.',
        'Vaporiser un **aérosol** sur les ouvrières.',
        'Mettre du **silicone** sur la fente encore active.',
        'Jeter le **bocal témoin** avant l’identification.',
      ],
      note: 'Si la file s’arrête au garde-manger, notre article [comment chasser les fourmis de la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) indique ce qu’il faut ranger ou laisser en place.',
    },
    tarifsIntro: 'Pour une maison livryenne, l’espèce compte autant que la surface : un point de gel au bas d’une porte n’a pas le même prix que le traitement des galeries d’une charpentière. Vos photos nous permettent de le dire avant la visite, gratuitement.',
    garantie: {
      titre: 'Garantie un an à Livry-Gargan : quand les fourmis reviennent sur une zone traitée',
      paras: [
        'Vous conservez l’attestation, nous conservons l’engagement : pendant **un an**, si des fourmis réapparaissent dans une zone traitée, nous revenons. Prenez une photo au premier signe et comparez-la à celle du début. Même taille et même couleur, c’est sans doute la même histoire ; un autre profil appelle un nouveau diagnostic.',
        'Quelques ouvrières isolées dans les jours qui suivent la visite ne doivent pas vous alarmer : l’appât circule encore. Attendez aussi avant de reboucher vous-même un trou que le technicien a laissé ouvert, il a une raison. Une fois la piste éteinte, tout peut être refermé et repeint.',
      ],
    },
    pros: {
      titre: 'Commerces, foyers et copropriétés de Livry-Gargan : des fourmis traitées au bon moment',
      intro: 'Pour un site professionnel, nous demandons deux choses : une personne qui connaît les arrivées d’eau, et un créneau pendant lequel les pièces sont libres.',
      items: [
        { t: 'Restaurants et boulangeries', x: 'Plonge, réserve et sortie d’eau sont vérifiées en dehors du service. L’attestation complète votre dossier d’hygiène.' },
        { t: 'Foyers et Ehpad', x: 'Gel posé hors d’atteinte, emplacements communiqués à l’encadrement, aucune pulvérisation dans les chambres.' },
        { t: 'Syndics', x: 'Une fuite en gaine peut expliquer un bois abîmé dans un placard palier : nous le signalons, le plombier s’en charge.' },
        { t: 'Bureaux', x: 'Kitchenette, fontaine à eau et plantes vertes sont examinées tôt le matin ou en soirée.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement à Livry-Gargan : cinq gestes pour une maison sèche et des fourmis dehors',
      items: [
        { t: 'En octobre, les gouttières', x: 'Retirez les feuilles. Une descente bouchée arrose le mur et les volets tout l’hiver.' },
        { t: 'En janvier, la cave', x: 'Aérez et décollez les étagères de bois du mur extérieur.' },
        { t: 'En mars, les joints', x: 'Fenêtres, seuils, passages de câbles : remplacez ce qui est fendu avant les premières files.' },
        { t: 'En juin, les boiseries', x: 'Cherchez la sciure et les insectes ailés au pied des poteaux et des portes.' },
        { t: 'Toute l’année, les bacs', x: 'Surélevez les pots et ne laissez pas d’eau dormir contre une baie vitrée.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Livry-Gargan (93190) : ce qui mérite un appel dès ce soir',
      paras: [
        'Trois cas ne supportent pas d’attendre : une file qui atteint un lit, un commerce alimentaire envahi, une nuée d’insectes ailés sortie d’un plafond ou d’un plancher. Le **07 68 07 72 19** répond sept jours sur sept. WhatsApp convient aussi, avec une vidéo courte. Si de l’eau coule en même temps, fermez l’arrivée et prévenez d’abord un plombier.',
        'Pour le reste, une **urgence** ressentie se calme avec une bonne information. L’**exterminateur** vous dira au téléphone si votre fourmi est de celles qui creusent le bois ou de celles qui passent chercher un peu de confiture. Dans les deux cas, vous connaîtrez le prix avant de décider.',
      ],
    },
    mairieNote: 'Les fourmis d’un parc livryen ne demandent pas de signalement. En revanche, si un logement loué reste humide et dégradé malgré vos courriers au propriétaire, contactez la mairie de Livry-Gargan : elle peut vous indiquer à qui vous adresser.',
  },
}

export default fiche
