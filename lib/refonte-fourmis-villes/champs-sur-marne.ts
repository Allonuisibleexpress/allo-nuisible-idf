import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Champs-sur-Marne, refonte du 23/12/2026. Angle : le doute méthodique (une idée reçue, un test, une conclusion).
// Faits : Insee RP 2023 (77083 : types, pièces, périodes, statut, 1 hôtel de 110 chambres), geo.api.gouv.fr, article Wikipédia
// (Cité Descartes, Bords de Marne à partir de 1925, ru du Merdereau, sept étangs, Nesles 1973-1975, Bois de Grâce, climat, sols 2018).
// Limitrophe avec page fourmis : Chelles seulement.
// Écartés : promoteur, architectes et personnalités nommés, emplacement exact des photos de rue, effectifs du campus (chiffres absents).
const GEO = geo('77083', 'Champs-sur-Marne')
const WIKI_VILLE = wiki('Champs-sur-Marne', 'quartiers, Cité Descartes, Bords de Marne, ru du Merdereau, étangs, occupation des sols, climat')
const INSEE_CHA = { label: 'Insee, dossier complet, Champs-sur-Marne (77083) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77083' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: '« Ce sont les étangs qui les amènent. » « Une bombe et c’est réglé. » « Il y en a parce que c’est sale. » Sur les fourmis, chacun a sa certitude. À Champs-sur-Marne, où un quartier entier porte le nom d’un philosophe du doute, nous préférons vérifier : quelle espèce, quelle entrée, quel nid ? La réponse trouvée, l’appât va droit à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Champs-sur-Marne (77420) : douter d’abord, traiter ensuite',
    paras: [
      'Une fourmi sur un évier ne prouve rien, sinon qu’une ouvrière est passée par là. Vient-elle du balcon, d’une gaine, d’une boiserie mouillée ? Tant qu’on l’ignore, traiter revient à parier. Notre travail à Champs-sur-Marne commence donc par trois questions simples : à quoi ressemble l’insecte, où la file disparaît-elle, et que trouve-t-on de l’autre côté du mur ? Trois réponses suffisent en général à désigner l’espèce et à choisir le **traitement**.',
      'La commune se prête à cette prudence, car aucun logement type ne s’y impose. Le recensement de 2023 compte **8 560 appartements** et **3 286 maisons**. Un logement occupé à l’année sur six n’a qu’**une seule pièce**, un sur cinq en a cinq ou davantage. Un studio sans terre alentour, un pavillon ceinturé de haies et un quatre-pièces en résidence ne racontent pas la même histoire de fourmis, même quand la file paraît identique.',
      'Comme **société de désinsectisation**, nous partons de Saint-Maurice et nous répondons sept jours sur sept, soirées et week-ends compris. Le devis est gratuit, sur photo ou au téléphone. Si l’insecte se révèle être tout autre chose, vous trouverez aussi sur ce site nos pages consacrées aux [cafards à Champs-sur-Marne](/cafards/champs-sur-marne), aux [puces](/puces/champs-sur-marne), aux [acariens](/acariens/champs-sur-marne) et aux [punaises de lit](/punaises-de-lit/champs-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '1 877 studios', texte: 'ou logements d’une seule pièce sont habités à l’année à Champs-sur-Marne. Dans si peu de place, la cuisine touche le lit et l’appât doit être posé au centimètre près.', source: INSEE_CHA },
    { valeur: '52,4 %', texte: 'des résidences principales construites avant 2021 datent des années 1971 à 1990. Des joints et des seuils de cet âge se vérifient un par un : c’est là que nous cherchons l’entrée d’une piste.', source: INSEE_CHA },
    { valeur: '5 à 10 jours', texte: 'après la pose d’un appât, le nombre de fourmis baisse nettement, observe l’université de Californie. Juger le résultat le lendemain matin, c’est conclure avant la fin de l’expérience.', source: UC_IPM_FOURMIS },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière pharaon, contre 7 à 15 mm pour une charpentière : avant toute théorie, une simple règle posée à côté de l’insecte écarte déjà une ou deux hypothèses.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Champs-sur-Marne : cinq certitudes de quartier à mettre à l’épreuve',
    intro: 'Le bois de Grâce au centre, le RER A et l’autoroute A199 d’est en ouest : la ville est éclatée, constate Wikipédia, et chaque quartier a fini par forger ses explications. En voici cinq, avec la vérification que nous faisons sur place.',
    zones: [
      {
        nom: 'Cité Descartes : « dans un studio neuf, c’est impossible »',
        texte: 'Le quartier des grandes écoles et de l’université est récent, et ses occupants en déduisent parfois que les fourmis n’y ont pas leur place. Or une colonie ne regarde pas la date du permis de construire : il lui faut un passage et de quoi manger. Dans une chambre ou un studio, nous contrôlons le tour de l’évier, la gaine de la salle d’eau, le bas de la fenêtre et la plinthe derrière le petit réfrigérateur. L’examen est bref, mais il doit être complet.',
        photo: photoVille('champs-sur-marne', 'cite-descartes.jpg', 'Les bâtiments universitaires de la Cité Descartes à Champs-sur-Marne', 'La **Cité Descartes** en hiver : dans un quartier récent comme ailleurs, on cherche le passage avant d’accuser la terre des pelouses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Descartes_-_Champs-sur-Marne_(FR77)_-_2025-01-15_-_1.jpg'),
      },
      {
        nom: 'Les vieux murs : « tout vient du lierre »',
        texte: 'Une sente, un haut mur de pierre, un rideau de lierre : le décor existe à Champs, et le coupable semble tout trouvé. La plante peut en effet servir de passerelle, et l’université de Californie conseille d’écarter la végétation des façades. Mais elle ne fait pas entrer une colonne à elle seule. Encore faut-il un joint creusé ou un appui de fenêtre disjoint. Nous suivons donc les ouvrières jusqu’au trou exact ; parfois le lierre est innocent et la file sort du pied du mur.',
        photo: photoVille('champs-sur-marne', 'sente-meuliere.jpg', 'Sente bétonnée longeant un haut mur de meulière couvert de lierre, à Champs-sur-Marne', 'Une **sente** et son mur de meulière : le lierre est suspect, le joint creusé l’est tout autant, et seule la piste départage les deux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sente_Sables_-_Champs-sur-Marne_(FR77)_-_2023-03-30_-_2.jpg'),
      },
      {
        nom: 'Bords de Marne : « c’est à cause du ru »',
        texte: 'Ce quartier de pavillons s’est construit surtout entre les deux guerres, à partir de terres rachetées en 1925, et le ru du Merdereau le traverse à l’est avant de rejoindre la Marne. L’eau qui coule n’explique pourtant pas une file dans la cuisine. Elle compte pour une seule espèce : la charpentière, qui creuse un bois resté humide. Si votre pavillon est concerné, nous touchons le bas des portes, les poteaux d’abri et les appuis de fenêtre, et nous cherchons de la sciure. Pas de bois mouillé, pas de charpentière : l’hypothèse tombe.',
        photo: photoVille('champs-sur-marne', 'ru-merdereau.jpg', 'Le ru du Merdereau coulant entre deux murets de pierre à Champs-sur-Marne', 'Le **ru du Merdereau** entre ses murets : l’eau n’amène pas les fourmis au sucrier, mais elle invite à contrôler le bois des abris voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%BB_Merderau_-_Champs-sur-Marne_%28FR77%29_-_2023-03-30_-_2.jpg'),
      },
      {
        nom: 'Bois de Grâce, Luzard, Pablo-Picasso : « les ouvriers les ont réveillées »',
        texte: 'Ces quartiers d’habitation sont nés avec la ville nouvelle, et une résidence finit toujours par connaître un ravalement ou des travaux. Quand une file apparaît pendant un chantier, le rapprochement est tentant. Peut-être un percement a-t-il ouvert une voie ; peut-être la colonie passait-elle déjà derrière un meuble. Pour trancher, nous demandons depuis quand, dans quelles pièces et à quels étages les fourmis se montrent. Si plusieurs paliers répondent la même chose, l’affaire concerne le gestionnaire et non un seul appartement.',
        photo: photoVille('champs-sur-marne', 'residence-sentier.jpg', 'Sentier goudronné entre des massifs d’arbustes, devant une résidence blanche sous échafaudages, à Champs-sur-Marne', 'Une **résidence en travaux** à Champs-sur-Marne : une coïncidence n’est pas une preuve, on compare les étages avant de conclure.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Taillis_-_Champs-sur-Marne_(FR77)_-_2023-09-18_-_1.jpg'),
      },
      {
        nom: 'Les rues à haies : « elles viennent de chez le voisin »',
        texte: 'Murets, thuyas au cordeau, trottoir fendu où pousse l’herbe : dans une rue de pavillons, la limite entre deux terrains ne signifie rien pour une fourmi. Il arrive que le nid soit d’un côté et la cuisine de l’autre. Il arrive aussi que l’accusé n’y soit pour rien et que la fourmilière se trouve sous votre propre dalle. Plutôt que d’ouvrir une querelle, nous longeons la clôture à pied, de l’entrée de la maison vers la rue, et nous notons où la file change de sens.',
        photo: photoVille('champs-sur-marne', 'villa-haies.jpg', 'Petite rue en pente bordée de hautes haies de thuyas taillées sur des murets, à Champs-sur-Marne', 'Une rue de **hautes haies** : avant d’accuser le jardin d’à côté, on regarde sous sa propre dalle et le long du muret.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Madeleine_-_Champs-sur-Marne_(FR77)_-_2023-09-15_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis possibles à Champs-sur-Marne, et la preuve qui désigne chacune',
    intro: 'Reconnaître une fourmi ne demande pas un laboratoire. Une mesure, une couleur et un lieu suffisent en général, et le technicien tranche sur place les cas ambigus. Voici la preuve à chercher pour chaque suspecte.',
    items: [
      {
        nom: 'La fourmi noire des jardins : la file qui mène dehors',
        texte: 'Son nom savant est Lasius niger. Ses ouvrières font **3 à 5 mm**, sa société compte **5 000 à 15 000 individus** selon la saison, et sa reine vit environ vingt ans. La preuve : suivez la colonne sans la déranger, elle finit par franchir un seuil, une fenêtre ou une fente donnant sur l’extérieur. Si la file sort bien, le nid est à chercher sous une dalle, au pied d’un mur ou dans un massif. L’appât se pose alors sur le trajet, à l’intérieur, au plus près de l’entrée.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Champs-sur-Marne, sa file a une sortie vers le dehors, et c’est ce qui la trahit.' },
      },
      {
        nom: 'La fourmi pharaon : la présence en plein hiver',
        texte: 'Jaune pâle, **1,5 à 2,5 mm** : on la prend pour une poussière qui bouge. Monomorium pharaonis vit toute l’année dans les **bâtiments chauffés**, immeubles, résidences ou hôpitaux. La preuve : elle circule encore quand il gèle dehors, près d’une canalisation tiède ou derrière une plinthe, loin de toute ouverture sur l’extérieur. Dans une résidence de Champs, ce constat change l’échelle du traitement, car il faut demander aux logements voisins s’ils voient la même chose.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon**, à peine visible : la voir en janvier dans une résidence chauffée est un argument sérieux.' },
      },
      {
        nom: 'La fourmi charpentière : la sciure au pied du bois',
        texte: 'Camponotus ligniperda impressionne : **7 à 15 mm** pour l’ouvrière, près de 19 mm pour la reine. Une promeneuse isolée ne démontre pas grand-chose. La preuve, d’après l’université du Kentucky, est un petit tas de sciure sous une boiserie, car cette fourmi creuse un bois **humide ou abîmé**. Ses ailés s’envolent surtout en mai et juin, parfois jusqu’en août. Sans sciure et sans bois mouillé, nous continuons à chercher avant de prononcer le mot.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : la taille éveille le soupçon, la sciure sous un bois humide le confirme.' },
      },
      {
        nom: 'La fourmi des gazons : le nid qu’on voit sans chercher',
        texte: 'Tetramorium est une petite fourmi brun foncé des **pelouses**, des **dalles** et des **pavés**. La preuve est au sol, juste devant la porte : un peu de terre remontée entre deux dalles, des ouvrières qui vont et viennent sur quelques pas. Tant que ce manège reste dehors, nous ne traitons pas. S’il traverse le seuil d’un rez-de-chaussée ou d’un pavillon, l’appât est posé au point de passage et le joint est repris une fois la colonie éteinte.',
        photo: { ...PH_TETRAMORIUM, legende: '**Tetramorium** : quelques grains de terre entre deux dalles, et la preuve est faite sans démonter quoi que ce soit.' },
      },
    ],
  },
  local: {
    titre: 'Étangs, bois, ménage, étage : quatre idées reçues sur les fourmis à Champs-sur-Marne',
    paras: [
      '**« Avec sept étangs, la ville est condamnée aux fourmis. »** Champs compte bien sept étangs, de celui de Nesles à celui de la Haute-Maison, et le ru du Merdereau en alimente deux. Mais aucune des quatre espèces présentées ici ne vit de l’eau. La noire des jardins loge en terre, la fourmi des gazons sous les dalles, la pharaon au chaud. Seule la charpentière a un lien avec l’humidité, et ce lien passe par le bois : une poutre sèche au bord d’un étang ne l’intéresse pas, un seuil pourri loin de toute rive peut lui convenir.',
      '**« Les bois débordent dans les logements. »** En 2018, les forêts couvraient **29,5 %** du territoire communal et les espaces verts aménagés 15,7 %, rapporte Wikipédia. C’est considérable, et c’est tant mieux : selon l’université du Kentucky, les fourmis du dehors aèrent le sol et recyclent les débris. Elles y ont leur gîte et leur couvert. Pour une file dans une cuisine, notre recherche du nid commence donc au pied de votre mur, pas au fond du bois de Grâce.',
      '**« Il y a des fourmis parce que le logement est mal tenu. »** L’idée blesse et elle est fausse dans sa forme absolue. Une miette aide une éclaireuse à revenir, une cuisine impeccable avec un joint ouvert reste accessible. Nous voyons la propreté comme un moyen de rendre l’appât plus attirant, jamais comme un motif de reproche. Le sucre rangé et l’évier sec servent le traitement ; ils ne le remplacent pas.',
      '**« Au quatrième, je suis tranquille. »** Pas forcément. La pharaon vit à l’intérieur du bâtiment et se moque de la hauteur. La charpentière, elle, regarde l’état du bois, à n’importe quel niveau. L’étage renseigne donc sur l’espèce, il ne protège pas. Notre article sur [le mode de vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) détaille l’organisation d’une colonie, de l’œuf à la reine.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Champs-sur-Marne (77420) : une démonstration en quatre temps',
    etapes: [
      { t: 'Poser le problème', x: 'Vous nous envoyez sur WhatsApp une photo de la fourmi près d’une pièce de monnaie, une autre du trajet, et deux mots sur le logement : étage, balcon, jardin, date des premières ouvrières. Nous formulons une hypothèse et un devis gratuit. Un appartement se traite **dès 120 € TTC** ; pour une maison ou un local, le chiffrage se fait sur devis ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Vérifier sur place', x: 'Le technicien ne croit pas la photo sur parole. Il observe la file, la remonte, ouvre le meuble sous l’évier, examine les plinthes, puis passe côté balcon ou jardin quand il y en a un. L’université du Kentucky recommande la même démarche : suivre les ouvrières jusqu’à leur entrée. Si l’hypothèse de départ est démentie, on en change, et l’appât avec.' },
      { t: 'Appliquer le traitement', x: 'Un **gel appât professionnel**, choisi pour l’espèce confirmée, est déposé en petites touches sur le parcours. Les ouvrières le rapportent au nid et la reine finit par en recevoir : c’est par elle que passe l’élimination de la colonie. Un nid accessible, en terre ou dans une boiserie, reçoit en plus un traitement ciblé. Nos techniciens sont titulaires du **Certibiocide**.' },
      { t: 'Contrôler le résultat', x: 'La baisse se remarque en général sous **48 h**, et la colonie entière peut demander plusieurs semaines. On compare avec les observations du premier jour, on colmate les entrées, on revient pour un second passage si besoin. La garantie d’un an porte sur les zones traitées, et une attestation peut vous être remise pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Champs-sur-Marne (77420) : cinq situations types où la première idée était fausse',
    cas: [
      { t: 'Le paquet de céréales qu’on accuse à tort', x: 'Situation type en studio : des fourmis dans le placard, un paquet jeté, et la file toujours là. Le placard n’était qu’une étape. En suivant la colonne vers le bas, on trouve une fente autour du tuyau d’évacuation. L’appât se place à cet endroit, et le reste des provisions passe en boîtes fermées.' },
      { t: 'Une charpentière soupçonnée, une fourmi noire trouvée', x: 'Une famille repère une grosse fourmi près de la baie et craint pour ses menuiseries. Mesurée, elle fait à peine 5 mm ; le bois est sec, aucune sciure ne traîne. Il s’agit d’une fourmi des jardins qui passe sous le rail. Le gel et un joint neuf règlent l’affaire, sans toucher à la fenêtre.' },
      { t: 'La « poussière » qui marche sur le radiateur', x: 'En février, un occupant essuie chaque soir de petits points jaunes au-dessus d’un radiateur. Ce n’est pas de la saleté : la taille, la couleur et la saison pointent vers la pharaon. Nous posons l’appât dans l’appartement et nous proposons au gestionnaire de questionner les voisins du dessus et du dessous.' },
      { t: 'Le jardin retourné pour rien', x: 'Un propriétaire bêche toute une bordure pour trouver le nid. Les ouvrières, elles, sortaient d’un joint de la terrasse, à deux pas de la porte. Moralité : on part de la cuisine et on suit la file, au lieu de partir du jardin en espérant tomber dessus. Le nid repéré est traité, la terre remise en place.' },
      { t: 'Les fourmis du vendredi dans la salle de pause', x: 'Dans des bureaux, on croit que les fourmis arrivent en fin de semaine. En réalité, c’est la poubelle du goûter qui reste pleine jusqu’au lundi. L’espèce est identifiée, le gel posé derrière le meuble de la machine à café, et le sac descendu chaque soir pendant que l’appât agit.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en location à Champs-sur-Marne : apporter des preuves plutôt que des reproches',
    paras: [
      'Dans **6 557 ménages** de Champs-sur-Marne, on est locataire, soit 56,6 % du total en 2023. La loi du 6 juillet 1989 demande au bailleur de remettre un logement décent, et service-public.fr range l’absence d’animaux nuisibles parmi les critères. Reste à savoir d’où vient la colonie, car c’est ce point qui oriente la discussion : une boiserie pourrie, un défaut du bâtiment ou des fourmis déjà là à l’entrée ne se traitent pas comme un épisode survenu en cours de bail.',
      'Constituez un petit dossier avant d’écrire : photos datées, pièces concernées, trajet de la file, état des joints. Envoyez le tout par courriel ou par courrier et conservez une copie. Si la réponse tarde ou si le désaccord s’installe, l’**ADIL** renseigne gratuitement les deux parties, et un conciliateur de justice peut les réunir. Notre attestation indique l’espèce et le lieu traité ; elle décrit des faits, elle ne désigne pas un responsable.',
      'En résidence, le nid peut se trouver dans une gaine ou un hall. La démarche relève alors du **syndic** ou du **bailleur**, et la désinsectisation des parties communes compte parmi les charges récupérables auprès des locataires. Un studio loué meublé obéit au même bon sens : celui qui constate prévient par écrit, celui qui gère l’immeuble compare les étages. Pour aller plus loin, lisez [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Vrai ou faux : les étangs de Champs-sur-Marne attirent les fourmis dans les appartements ?', a: 'Faux, dans la mesure où aucune espèce courante chez nous ne vit de l’eau. Un étang peut maintenir de l’humidité dans un abri en bois mal entretenu, et cela intéresse la charpentière. Pour une file sur un plan de travail, cherchez plutôt un joint ouvert ou une gaine.' },
    { q: 'Je loge en résidence étudiante à la Cité Descartes : dois-je traiter moi-même ma chambre ?', a: 'Prévenez d’abord le gestionnaire, par écrit et avec une photo, car d’autres chambres sont peut-être touchées. En attendant, mettez sucre, biscuits et céréales sous couvercle, et n’utilisez pas d’aérosol. Si l’on vous laisse la main, nous établissons un devis pour le traitement de votre seule chambre.' },
    { q: 'Quel est le prix d’un traitement des fourmis dans un petit logement à Champs-sur-Marne ?', a: 'Un appartement se traite **dès 120 € TTC**, studio compris. Le devis est gratuit et vous le recevez avant toute décision ; l’espèce, le nombre de pièces et l’accès au nid font varier la somme. Les repères figurent sur la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Comment vérifier que la file vient bien de l’extérieur ?', a: 'Asseyez-vous cinq minutes et regardez dans quel sens vont les ouvrières chargées. Si elles se dirigent vers une fenêtre, un seuil ou une grille, le nid est sans doute dehors. Si elles s’enfoncent derrière une plinthe intérieure ou un tuyau tiède, pensez à une colonie logée dans le bâtiment.' },
    { q: 'Ma maison des Bords de Marne a près de cent ans : est-ce une explication suffisante ?', a: 'Non, l’âge donne des pistes mais pas de verdict. Dans ce quartier bâti surtout entre les deux guerres, nous regardons les joints de pierre, les marches et les bas de portes en bois. Une maison ancienne aux seuils refaits peut être mieux fermée qu’une extension récente.' },
    { q: 'Les immeubles en forme de pyramide du Nesles posent-ils un problème particulier ?', a: 'Leur silhouette ne nous dit rien sur les fourmis. Ce qui compte est la présence d’une terrasse, de bacs plantés, de joints fendus ou d’une gaine commune. Le technicien contrôle ces points un par un, puis demande si les logements d’à côté voient des ouvrières semblables.' },
    { q: 'Une fourmi au bureau, une autre à la maison : puis-je les avoir transportées ?', a: 'Une ouvrière égarée dans un sac ne fonde rien : seule une reine pond et fait vivre une colonie. Deux files dans deux lieux ont donc toutes les chances d’être deux histoires séparées. Photographiez chacune, la comparaison des tailles suffira peut-être à le montrer.' },
    { q: 'Faut-il croire les remèdes comme la craie, le marc de café ou le citron ?', a: 'Nous ne les conseillons pas. Ils n’atteignent pas la reine, et ils peuvent compliquer la recherche du point d’entrée. Gardez votre énergie pour deux gestes utiles : fermer la nourriture et noter l’endroit où les fourmis disparaissent.' },
    { q: 'J’ai utilisé un diffuseur fumigène et les fourmis sont revenues : est-ce normal ?', a: 'Oui. L’université du Kentucky explique que ces appareils n’atteignent pas les insectes cachés. Le nuage retombe sur les surfaces, la colonie reste derrière son mur. Aérez, attendez notre avis avant tout autre produit et dites-nous ce qui a été employé, car cela compte pour le choix de l’appât.' },
    { q: 'Peut-on conclure que tout est fini quand on ne voit plus de fourmis pendant deux jours ?', a: 'C’est trop tôt. Le recul visible sous 48 h est bon signe, mais le nid entier peut demander plusieurs semaines. Gardez les touches de gel en place, laissez le traitement agir, rangez les aliments et refaites un tour de la cuisine le matin et le soir pendant une quinzaine de jours.' },
    { q: 'Mon chat lèche tout : comment prouver que l’appât est hors de sa portée ?', a: 'En vous montrant chaque emplacement avant de repartir. Le gel se met dans les fentes, derrière les meubles ou dans une boîte fermée, jamais au milieu du carrelage. Annoncez la présence de l’animal dès l’appel, et ne déplacez pas les boîtes pendant le traitement.' },
    { q: 'Est-il utile de garder une fourmi morte pour l’identification ?', a: 'Très utile. Glissez-la dans un petit pot ou sous un morceau de ruban adhésif transparent collé sur une feuille blanche. Ajoutez la date et la pièce. Vous pouvez aussi comparer votre photo avec les espèces présentées sur la page [fourmis d’Île-de-France](/fourmis).' },
    { q: 'Des insectes ailés sont sortis de la moulure du salon : fourmis ou autre chose ?', a: 'Une photo de près permet de le dire, et notre [outil d’identification](/identifier-nuisible) donne un premier avis. S’il s’agit de fourmis volantes sorties d’une moulure, le nid est probablement dans la pièce ou juste derrière. L’article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) vous aide à faire le tri.' },
    { q: 'Le ravalement de mon immeuble peut-il régler le problème ?', a: 'En partie seulement. Une façade refaite ferme des fissures, donc des entrées. Elle ne supprime ni une colonie déjà installée dans une gaine ni un nid sous le trottoir. Profitez du chantier pour signaler au syndic les joints par lesquels vous avez vu passer des ouvrières.' },
    { q: 'Venez-vous le week-end si l’urgence se déclare un vendredi soir ?', a: 'Oui, notre équipe travaille 7j/7, soirées comprises. Appelez le **07 68 07 72 19** ou envoyez vos images sur WhatsApp. Dites-nous si un nourrisson dort dans la pièce, si un commerce doit ouvrir ou si des ailés sortent d’un mur : cela nous aide à préparer le matériel.' },
    { q: 'Une cafétéria ou un restaurant du quartier peut-il être traité sans fumée ni pulvérisation ?', a: 'Oui, puisque notre méthode repose sur un gel appât posé en petites quantités, loin des denrées. L’intervention se cale en dehors du service. L’attestation remise aide le responsable à montrer qu’il agit contre les nuisibles, comme le demande le règlement (CE) 852/2004.' },
    { q: 'Des fourmis au pied d’un arbre du mail devant chez moi : est-ce un signe pour la maison ?', a: 'Pas en soi. Elles travaillent la terre et n’ont aucune raison de quitter cet endroit tant que rien ne les conduit à votre porte. Surveillez simplement votre seuil au printemps. Un arbre public se signale à la mairie, qui décide de ce qu’il convient de faire.' },
    { q: 'Pourquoi traiter la reine et pas les ouvrières que je vois ?', a: 'Parce que les ouvrières perdues sont remplacées. Chez la fourmi noire des jardins, la reine vit environ vingt ans, avec un record de 28 ans et 8 mois en laboratoire. Écraser cinquante fourmis ne change donc rien à la ponte. Celles que vous voyez sont précisément nos porteuses d’appât.' },
    { q: 'Quelles villes proches de Champs-sur-Marne avez-vous étudiées pour les fourmis ?', a: 'Sur l’autre rive de la Marne, [Chelles](/fourmis/chelles) a sa propre page. Nous nous déplaçons aussi à Noisiel, Émerainville, Gournay-sur-Marne et Noisy-le-Grand, les autres communes qui touchent Champs. La méthode générale est présentée sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Si les fourmis reviennent six mois après, comment savoir si c’est la même colonie ?', a: 'Nous comparons l’espèce, le point d’entrée et le trajet avec ce qui a été observé la première fois. Dans une zone traitée, la garantie d’**un an** s’applique et nous revenons. Prenez une photo dès les premières ouvrières et laissez la file intacte : elle est notre meilleur indice.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_CHA, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Champs-sur-Marne (77420) : 7 faits établis avant de décider',
      points: [
        '**Le prix se connaît d’avance** : dès 120 € TTC en appartement, sur devis gratuit pour une maison ou un local ([tarifs](/tarifs/fourmis)).',
        '**La taille parle** : 1,5 à 2,5 mm pour la pharaon, 3 à 5 mm pour la noire des jardins, 7 à 15 mm pour la charpentière.',
        '**La saison aussi** : des fourmis actives en plein hiver dans un immeuble chauffé orientent vers la pharaon.',
        '**Une bombe ne prouve rien** : la file s’arrête, le nid continue.',
        '**L’appât travaille en différé** : baisse en général visible sous 48 h, plusieurs semaines parfois pour toute la colonie.',
        '**Garantie d’un an** sur les zones traitées, avec attestation pour le bailleur ou le syndic.',
        '**7j/7, soirs et week-ends**, au départ de Saint-Maurice, par des techniciens Certibiocide.',
      ],
    },
    barometre: 'Sur cette page, une mesure de fourmi ou un délai d’appât renvoie à une source que vous pouvez relire, et les chiffres de logement viennent du recensement. Ils décrivent Champs-sur-Marne, pas le nombre de colonies. Pour comparer les espèces entre elles, ouvrez la page [fourmis](/fourmis).',
    interventionNote: 'Un doute sur l’insecte avant tout traitement ? Le [guide d’identification](/identifier-nuisible) vous aide à formuler votre propre hypothèse, et la page [traitement des fourmis](/services/fourmis) expose toute notre méthode.',
    methodes: {
      titre: 'Traitement anti-fourmis à Champs-sur-Marne : ce qui marche, ce qui en donne l’illusion',
      intro: 'Une bonne méthode se reconnaît à ce qu’elle atteint : l’ouvrière, l’entrée ou la reine. Voici ce que nous retenons, et ce que nous laissons de côté.',
      items: [
        { t: 'Le gel, parce qu’il voyage', x: 'Posé sur la piste, il est prélevé par les ouvrières et partagé au nid. C’est la seule étape qui touche la reine sans que l’on ait besoin de voir où elle se cache. Il demande un peu de patience et une cuisine sans autre nourriture en libre service.' },
        { t: 'Le traitement du nid, quand il est trouvé', x: 'Sous une dalle, dans un pied de mur ou dans un bois creusé, une fourmilière accessible est traitée directement. Nous ne démontons pas une terrasse sur une intuition : il faut une file, de la terre remontée ou de la sciure.' },
        { t: 'Le colmatage, à la bonne date', x: 'Fermer trop tôt ne fait que déplacer la colonne. Quand l’activité a cessé, les seuils, les bords de fenêtre et les passages de tuyaux ou de câbles sont repris, comme le préconise l’université du Kentucky.' },
        { t: 'L’aérosol, une illusion rapide', x: 'Il tue les ouvrières visibles et donne une soirée de calme. L’université de Californie rappelle qu’il n’atteint pas le nid. Employé juste avant notre venue, il gêne aussi la pose de l’appât sur la piste.' },
        { t: 'L’observation, gratuite et sous-estimée', x: 'Deux photos prises à la même heure, deux jours de suite, en apprennent plus qu’un placard de produits. Elles montrent si la file grossit, si elle change de route et si une deuxième pièce est touchée.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des fourmis à Champs-sur-Marne avec une équipe qui explique ses conclusions',
      items: [
        { t: 'Un diagnostic argumenté', x: 'Vous savez quelle espèce est en cause et sur quels indices nous nous appuyons.' },
        { t: 'Un prix écrit avant d’agir', x: 'Le devis gratuit part de vos photos, et la décision vous appartient.' },
        { t: 'Le droit de dire non', x: 'Si les fourmis restent dehors et n’abîment rien, nous vous le disons et nous ne traitons pas.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des produits professionnels ; les doses de gel restent petites et bien placées.' },
        { t: 'Un intérieur respecté', x: 'Un studio se traite sans tout déplacer : évier, plinthe et fenêtre d’abord, le reste si la piste y mène.' },
        { t: 'Une arrivée discrète', x: 'Sur demande, le véhicule ne porte aucun marquage. Votre voisinage n’a pas à tirer ses propres conclusions.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Champs-sur-Marne : relever les indices sans les effacer',
      faire: [
        'Photographier la fourmi près d’une **règle** ou d’une pièce.',
        'Noter l’**heure** et la pièce où la file est la plus dense.',
        'Repérer le **dernier point visible** de la colonne.',
        'Enfermer **sucre, miel et céréales** dans des boîtes.',
        'Demander à un **voisin** s’il voit la même chose.',
      ],
      eviter: [
        'Vaporiser un **insecticide** « pour voir ».',
        'Laver la **piste** juste avant la visite.',
        'Boucher le trou **avant** l’appât.',
        'Multiplier les **remèdes** le même jour.',
        'Jeter la **sciure** trouvée au pied d’un meuble.',
      ],
      note: 'La file traverse le plan de travail ? Notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) décrit les premiers réflexes utiles.',
    },
    tarifsIntro: 'À Champs-sur-Marne, un studio de la Cité Descartes et un pavillon des Bords de Marne ne demandent ni le même temps ni la même recherche. Le devis tient compte de l’espèce, des pièces parcourues, du balcon ou du jardin, et de la facilité d’accès au nid.',
    garantie: {
      titre: 'Un an de garantie à Champs-sur-Marne : la conclusion peut être révisée',
      paras: [
        'Un bon raisonnement accepte la contradiction. Si des fourmis réapparaissent dans une zone traitée au cours de l’année, nous reprenons l’enquête : même espèce ou nouvelle venue, ancienne entrée ou passage récent. Le technicien compare avec vos premières photos, remet de l’appât et complète le colmatage.',
        'La garantie d’un an couvre les zones traitées. Une pièce jamais inspectée la première fois demande un nouvel examen, donc un nouveau devis si un traitement s’impose. Pour nous aider, appelez dès les premières ouvrières, sans aérosol, avec une photo et la date.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtel, restaurants et résidences du campus : fourmis à Champs-sur-Marne, côté professionnels',
      intro: 'Un lieu qui reçoit du public a besoin de faits consignés : quelle espèce, dans quel local, avec quel traitement et à quelle date.',
      items: [
        { t: 'Gestionnaires de résidences', x: 'Donnez-nous la liste des chambres ou des logements signalés, étage par étage. Une pharaon isolée au troisième n’a de sens qu’une fois les voisins interrogés.' },
        { t: 'Restaurants et cafétérias', x: 'Passage hors service, gel à distance des plans de préparation, attestation utile en cas de contrôle au titre du règlement (CE) 852/2004.' },
        { t: 'Hôtel', x: 'L’Insee recense un hôtel de **110 chambres** dans la commune. Pour un établissement de cette taille, on vérifie la chambre signalée et celles qui l’entourent avant de généraliser.' },
        { t: 'Bureaux et laboratoires', x: 'Coin repas, faux plafond, jardinières d’intérieur : l’inspection suit la file et évite d’immobiliser un plateau entier pour une seule colonne.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Champs-sur-Marne : cinq vérifications à refaire chaque printemps',
      items: [
        { t: 'Le test de la feuille', x: 'Glissez une feuille de papier sous la porte-fenêtre : si elle passe sans frotter, une fourmi passe aussi. Un joint neuf corrige cela.' },
        { t: 'Le tour des tuyaux', x: 'Sous l’évier et derrière le lave-linge, un anneau vide autour du tube se comble avec un mastic souple.' },
        { t: 'Le toucher du bois', x: 'Une boiserie molle ou tachée se répare avant l’été. Une charpentière cherche précisément ce défaut.' },
        { t: 'La bande dégagée', x: 'Laissez un espace libre entre la façade, le paillis et les branches. La consigne vient de l’université de Californie, et elle ne coûte qu’un coup de sécateur.' },
        { t: 'Le placard du soir', x: 'Avant d’éteindre, un regard sur la table et l’écuelle du chat : tout ce qui est sucré ou gras dort sous couvercle.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Champs-sur-Marne (77420) : les cas où le doute ne doit pas durer',
      paras: [
        'Prendre le temps de vérifier n’empêche pas d’aller vite. Une file qui atteint le lit d’un enfant, des ailés qui jaillissent d’une cloison, de la sciure fraîche sous une poutre ou une cuisine professionnelle envahie avant l’ouverture : ces **urgences** justifient un appel sans attendre le lendemain.',
        'Le **07 68 07 72 19** répond tous les jours, soirs et week-ends compris, et WhatsApp permet d’envoyer photos et vidéo. En **urgence**, une image nette de la fourmi et une autre du point d’entrée font gagner un temps précieux à l’**exterminateur** qui prépare son matériel à Saint-Maurice.',
      ],
    },
    mairieNote: 'Pour des fourmis dans un parc, au bord d’un étang ou sur un trottoir de Champs-sur-Marne, adressez-vous à la mairie. Dans un logement, le bon interlocuteur est le propriétaire, le bailleur ou le syndic.',
  },
}

export default fiche
