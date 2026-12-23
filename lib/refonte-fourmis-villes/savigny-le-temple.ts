import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Savigny-le-Temple, refonte du 23/12/2026. Angle : les repas d’une ville de familles (petit déjeuner, goûter, gamelle,
// apéritif, pique-nique) : ce qui nourrit la colonie, et l’appât qui doit devenir son seul repas.
// Faits : Insee RP 2023 (77445 : 24,0 % de moins de 15 ans, 40,5 % de couples avec enfants, 5 701 maisons, 5 389 appartements,
// statut, pièces, périodes), geo.api.gouv.fr, article Wikipédia (quartiers, habitat individuel en 1995, lacs artificiels, RD 346,
// zone d’activité à l’est de la voie ferrée, occupation des sols 2018, climat, ru de Balory, distances sans valeur écartées).
// 78,9 % = (5 093 + 3 165) / 10 471 résidences principales achevées de 1971 à 2005.
// Aucune commune limitrophe n’a de page fourmis : Combs-la-Ville et Melun sont citées comme proches, sans les dire limitrophes.
// Écartés : zone de sécurité prioritaire, emplacement exact des photos de rue, régime alimentaire détaillé des espèces (non sourcé ici).
const GEO = geo('77445', 'Savigny-le-Temple')
const WIKI_VILLE = wiki('Savigny-le-Temple', 'ville nouvelle de Sénart, sept quartiers, habitat individuel et collectif, lacs artificiels, occupation des sols, zone d’activité, climat')
const INSEE_SLT = { label: 'Insee, dossier complet, Savigny-le-Temple (77445) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77445' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Tartines à sept heures, goûter à seize heures trente, croquettes du chat toute la journée : à Savigny-le-Temple, un habitant sur quatre environ a moins de quinze ans, et une maison pleine d’enfants laisse des miettes. Les fourmis n’en demandent pas plus. Nous trouvons leur passage, puis nous glissons sur leur route un repas préparé pour elles, qu’elles porteront à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Savigny-le-Temple (77176) : regarder la table avant de regarder le nid',
    paras: [
      'Savigny-le-Temple réunit **31 148 habitants** sur 12,02 km² (geo.api.gouv.fr). Village rural devenu ville nouvelle, elle abrite des familles : **4 368 couples avec enfants** et **1 750 familles monoparentales** en 2023, d’après l’Insee. Nous n’allons pas demander à ces foyers de vivre dans une cuisine de catalogue. Il suffit de comprendre ce que les ouvrières viennent chercher, où elles le trouvent et comment les en priver quelques jours.',
      'Cette question de menu est au cœur du métier. Un gel appât est une nourriture. Si un pot de confiture ouvert se trouve à trente centimètres, il a de la concurrence. Notre **société de désinsectisation** examine donc la pièce avec l’œil d’une ouvrière : le dessous du grille-pain, le siège du petit, le fond du sac de croquettes, la poubelle sans couvercle. Le technicien suit ensuite la file en sens inverse pour savoir d’où elle vient.',
      'L’équipe part de **Saint-Maurice**, tous les jours, y compris le soir après l’école et le week-end. Ses techniciens ont le **Certibiocide**. Des paquets percés par des dents appellent un autre traitement : voyez [souris à Savigny-le-Temple](/souris/savigny-le-temple). Des insectes bruns qui fuient la lumière sous le four relèvent de la page [cafards à Savigny-le-Temple](/cafards/savigny-le-temple).',
    ],
  },
  chiffres: [
    { valeur: '24,0 %', texte: 'des habitants de Savigny-le-Temple avaient moins de quinze ans en 2023 (Insee). L’âge n’attire aucune fourmi ; les goûters mangés debout dans le salon, un peu plus.', source: INSEE_SLT },
    { valeur: '5 701', texte: 'maisons, pour 5 389 appartements en 2023 (Insee). La moitié des repas de la ville se prend donc de plain-pied ou presque, l’autre moitié dans un immeuble : la fourmi n’arrive pas par le même côté.', source: INSEE_SLT },
    { valeur: '5 000 à 15 000', texte: 'convives : voilà l’effectif d’une colonie de Lasius niger selon la saison. La colonne aperçue sur la nappe n’est que l’équipe chargée des courses.', source: WIKI_LASIUS },
    { valeur: '20 ans', texte: 'environ de vie pour la reine de cette espèce, avec un record de 28 ans et 8 mois en laboratoire. C’est à elle que notre appât doit parvenir, pas à la première ouvrière venue.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Savigny-le-Temple : cinq repas, cinq endroits de la ville',
    intro: 'Wikipédia partage la commune en **sept quartiers**, du Centre-Ville à Noisement. Plutôt que de les réciter, nous avons choisi cinq moments où l’on mange, chacun dans un décor savignien. Ce sont des exemples de vérification, sans rapport avec une présence de fourmis constatée à ces adresses.',
    zones: [
      {
        nom: 'Le petit déjeuner au Centre-Ville',
        texte: 'Le logement collectif domine dans ce quartier : il y représentait **85 %** du total en 1995, selon Wikipédia. Le matin, la cuisine d’un appartement réunit miel, jus renversé et céréales sur un mètre carré. Nous commençons par la table, puis par ce qui l’entoure : plinthe, prise, bouche d’aération, porte-fenêtre du balcon. Des ouvrières noires font regarder dehors. Des ouvrières jaune pâle, elles, nous conduisent vers l’évier et la gaine de l’immeuble.',
        photo: photoVille('savigny-le-temple', 'residence-centre.jpg', 'Long immeuble de briques roses à balcons arrondis, avec une haie et des jardinets au pied, dans le centre de Savigny-le-Temple', 'Un **immeuble du centre** et ses balcons : au petit déjeuner, la fourmi peut venir de la jardinière comme de la gaine.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Avenuejeanjaures.jpg'),
      },
      {
        nom: 'Le goûter dans les quartiers de maisons',
        texte: 'À **Plessis-la-Forêt**, l’habitat individuel formait 73 % des logements en 1995 ; il dominait aussi à Noisement et au Bourg (Wikipédia). Aux beaux jours, le goûter s’y prend sur la terrasse, avec son lot de compote et de biscuits écrasés. Une colonie de fourmis noires installée sous une dalle n’a alors qu’à lever la tête. Tout se joue après : la table rentrée, la file doit s’interrompre. Si elle poursuit jusqu’à la cuisine, nous cherchons le joint qui la laisse entrer.',
        photo: photoVille('savigny-le-temple', 'avenue-haies-pavillons.jpg', 'Avenue longée d’une pelouse et de pavillons cachés derrière de hautes haies, à Savigny-le-Temple', 'Des **pavillons derrière leurs haies** : une fois le goûter rangé, une file qui continue vers la porte mérite notre visite.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:AvCDG_SLT.jpg'),
      },
      {
        nom: 'Le sandwich de midi au Bourg',
        texte: 'Près de l’église **Saint-Germain**, un banc de vieilles dalles s’appuie contre un muret de pierre, un massif de fleurs juste derrière. On y poserait bien un déjeuner. Ce que l’on voit là existe aussi dans les jardins : pierre, terre et petites fentes, un décor qui convient à la fourmi noire comme à la fourmi des gazons. Dehors, elles nettoient les miettes et personne ne s’en plaint. Dans une maison ancienne, nous vérifions en revanche si un joint creusé mène jusqu’à la cuisine.',
        photo: photoVille('savigny-le-temple', 'banc-pierre.jpg', 'Banc formé de vieilles dalles de pierre au pied d’un muret, devant un massif fleuri, près de l’église de Savigny-le-Temple', 'Le **banc de pierre** du Bourg : quelques miettes laissées ici ne regardent que les fourmis du muret.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Dallesslt.jpg'),
      },
      {
        nom: 'L’apéritif au balcon, à Sciences et Techniques',
        texte: 'Ce secteur de **Plessis-le-Roi** aligne des résidences à toits d’ardoise autour d’un rond-point fleuri. Sur un balcon ou une terrasse d’étage, les verres sucrés restent parfois jusqu’au lendemain. Une fourmi qui s’y trouve n’a pas forcément grimpé la façade : elle peut habiter un bac de plantes. Avant d’accuser l’immeuble, soulevez les pots un par un. Une fourmilière dans une jardinière se règle sur place, sans déranger les voisins.',
        photo: photoVille('savigny-le-temple', 'sciences-techniques.jpg', 'Résidences à toits d’ardoise et enduits pastel autour d’un rond-point fleuri, quartier Sciences et Techniques à Savigny-le-Temple', 'Le quartier **Sciences et Techniques** : sur un balcon, le premier suspect est le bac à fleurs.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quartier_sctech.jpg'),
      },
      {
        nom: 'Le pique-nique au bord du lac du Couleuvrain',
        texte: 'La ville possède plusieurs **lacs artificiels**, et celui du Couleuvrain renvoie l’image du clocher les jours sans vent. Une nappe dans l’herbe peut y recevoir des fourmis, c’est la règle du jeu. En rentrant, secouez la couverture et videz la glacière dehors. Quelques ouvrières ramenées dans un panier ne sont pas une colonie : leur reine est restée au bord de l’eau. Si une file régulière apparaît chez vous le lendemain, sa cause est à chercher à la maison.',
        photo: photoVille('savigny-le-temple', 'lac-couleuvrain.jpg', 'Le lac du Couleuvrain à Savigny-le-Temple, rives boisées et flèche de l’église en reflet', 'Le **lac du Couleuvrain** : la nappe se secoue avant de rentrer, les fourmis de la rive y restent.', 'Tej', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Laccouleuvrain.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui s’invite à table à Savigny-le-Temple ? Quatre fourmis à ne pas confondre',
    intro: 'Un appât refusé est un traitement perdu. Avant de poser quoi que ce soit, nous devons donc connaître l’invitée. Sa taille, sa couleur et la pièce où elle se montre donnent déjà de bonnes indications, surtout si vous la photographiez à côté d’un grain de riz.',
    items: [
      {
        nom: 'L’habituée du sucrier : la fourmi noire des jardins (Lasius niger)',
        texte: 'Brun foncé à noire, l’ouvrière mesure **3 à 5 mm**. Sur la photo ci-contre, elle s’occupe de cochenilles posées sur une tige : au jardin, ses ressources ne manquent pas. La cuisine n’est pour elle qu’un supplément commode. Privez-la de confiture et elle viendra moins ; elle ne disparaîtra pas pour autant, car la colonie vit ailleurs, sous une dalle ou contre une bordure.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** et ses cochenilles : dans une maison savignienne, elle passe du rosier au pot de miel.' },
      },
      {
        nom: 'La convive de l’hiver : la fourmi pharaon (Monomorium pharaonis)',
        texte: 'Avec **1,5 à 2,5 mm** et une robe jaune pâle, elle se confond avec une miette de brioche. Elle passe l’année entière dans les immeubles chauffés, les résidences et les hôpitaux. Une fourmi vue en janvier dans un appartement du Centre-Ville doit nous y faire penser. L’insecticide en aérosol est la pire réponse : il atteint les ouvrières visibles et laisse intactes celles des cloisons.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : si la miette avance toute seule sur le carrelage, prenez une photo.' },
      },
      {
        nom: 'Celle qui ne vient pas pour le goûter : la charpentière (Camponotus ligniperda)',
        texte: 'De **7 à 15 mm** pour l’ouvrière, 19 mm environ pour la reine : on la remarque. Nettoyer la table ne la fera pas partir, car le sujet est ailleurs. Elle creuse un bois **humide ou abîmé**, et un peu de sciure tombe sous la pièce atteinte. Porte de cellier, volet, abri de jardin, solive près d’une fuite : nous sondons ces endroits. L’essaimage se produit surtout en mai et en juin.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : quand elle traverse le salon, on regarde les boiseries plutôt que les miettes.' },
      },
      {
        nom: 'La cliente de la terrasse : la fourmi des gazons (Tetramorium)',
        texte: 'Petite et brun foncé, elle occupe les pelouses, les joints entre pavés et le dessous des dalles. Elle profite des restes tombés de la table de jardin, et cela peut lui être accordé. Si elle passe sous la porte et rejoint le carrelage, l’intervention se borne au seuil. Le gazon où jouent les enfants n’a pas besoin d’être traité.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : elle débarrasse la terrasse, tant mieux ; elle entre, on ferme le seuil.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des fourmis dans une ville de familles ? Miettes, terrasses, animaux et maisons de quarante ans',
    paras: [
      'Prenons d’abord les volumes. À Savigny-le-Temple, **36,4 %** des résidences principales ont cinq pièces ou plus (Insee, 2023). On y mange dans la cuisine, devant un écran, dans une chambre d’adolescent. Nous ne jugeons pas, nous dressons la liste. Chaque lieu de repas secondaire est un endroit que l’aspirateur visite moins, et une file peut s’y installer plusieurs jours sans témoin.',
      'Viennent ensuite les murs. Près de huit résidences principales sur dix, **78,9 %**, ont été achevées entre 1971 et 2005 (Insee). Une maison de quarante ans a pu connaître des travaux : baie changée, terrasse agrandie, climatisation posée. Une fourmi se contente d’un joint rétracté ou du tour d’un câble. L’université du Kentucky recommande de suivre les ouvrières jusqu’à ces passages, puis de calfeutrer seuils, fenêtres et percements.',
      'Il y a aussi le paysage. Une partie du territoire est encore cultivée, avec **20,8 %** de terres arables et 13,2 % de forêts en 2018, et le sud de la RD 346 garde un caractère rural (Wikipédia). Ni les champs ni la forêt de Rougeau ne sont responsables de votre file. Au jardin, d’ailleurs, l’université du Kentucky décrit les fourmis comme des auxiliaires qui aèrent le sol et recyclent les débris.',
      'Reste le compagnon à quatre pattes. Une gamelle servie en continu est un buffet permanent, et le sac de croquettes posé dans l’entrée en est la réserve. Servir une ration, relever le bol, fermer le sac : ce trio règle parfois l’affaire mieux qu’un produit. Si la file se maintient, la page du blog [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aidera à préparer la suite.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Savigny-le-Temple (77176) : un repas piégé en quatre services',
    etapes: [
      { t: 'La commande', x: 'Une photo de la fourmi, une photo de ce qu’elle mange, un mot sur la pièce : WhatsApp suffit. Nous donnons un premier avis et un tarif. L’appartement se traite **dès 120 € TTC** ; la maison, le jardin et les locaux professionnels reçoivent un devis gratuit. Les explications sont sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'La mise en place', x: 'Le technicien identifie l’espèce, retire ce qui ferait concurrence à l’appât et remonte la file jusqu’à son trou. Il cherche ensuite le nid : dalle, bordure, bac de plantes, boiserie humide ou gaine d’immeuble. Les enfants peuvent montrer où elles passent, ils l’ont en général remarqué avant tout le monde.' },
      { t: 'Le service', x: 'Le **gel appât professionnel** adapté à l’espèce est déposé en petites touches sur la piste, dans des fentes hors de portée. Les ouvrières en emportent au nid et la reine finit par en recevoir : l’élimination de la colonie passe par ce partage. Un nid accessible peut être traité directement en complément.' },
      { t: 'La fin du repas', x: 'La file diminue en général sous **48 heures**. L’extinction complète peut prendre des semaines, et le colmatage se fait quand plus rien ne circule. Contrôle et second passage si besoin. Une attestation vous est remise et la garantie couvre les zones traitées pendant **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Savigny-le-Temple (77176) : cinq situations types autour d’une assiette',
    cas: [
      { t: 'Cas type 1 : la chaise haute', x: 'Une file monte chaque midi vers un siège de bébé. Le siège est lavé, le coussin retiré, et les repas ont lieu dans une autre pièce le temps du traitement. Le gel va dans la fente de la plinthe, jamais sur le mobilier de l’enfant.' },
      { t: 'Cas type 2 : la gamelle du chat dans la buanderie', x: 'Les ouvrières ont suivi un tuyau depuis le jardin. La gamelle migre sur une étagère, le sac est transvasé dans une caisse fermée. L’exterminateur appâte autour du tuyau, puis le passage est calfeutré une fois la circulation arrêtée.' },
      { t: 'Cas type 3 : le tiroir à bonbons d’une chambre', x: 'Au premier étage, aucune miette dans la cuisine, mais une colonne derrière le bureau. Le tiroir est vidé avec l’accord de son propriétaire. La piste redescend le long d’un câble jusqu’à la façade, où une fissure est repérée.' },
      { t: 'Cas type 4 : le lavabo d’un appartement', x: 'Des points jaune pâle tournent autour d’un gobelet de brosses à dents. Rien à manger, pourtant ils reviennent. Nous confirmons la pharaon, traitons au gel et conseillons d’alerter le bailleur ou le syndic pour les logements voisins.' },
      { t: 'Cas type 5 : le plancher de la cabane', x: 'De grosses fourmis sombres et un petit tas de sciure sous une cabane de jardin. Les enfants jouent ailleurs. La galerie de la charpentière est traitée, les planches ramollies sont remplacées et la structure est isolée du sol.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Savigny-le-Temple : qui paie, la famille, le propriétaire ou la résidence ?',
    paras: [
      'Six ménages sur dix environ, **59,8 %**, possèdent leur logement (Insee, 2023). Pour une maison, la dépense leur revient, jardin compris. Bonne nouvelle : une partie du travail est gratuite. Fermer les réserves, dégager la façade, relever la gamelle, voilà ce que le devis n’a pas à compter. Il porte sur l’identification, le traitement anti-fourmis et les accès que nous fermons.',
      'Chez les **39,1 %** de ménages locataires, tout dépend de l’origine. L’article 6 de la loi du 6 juillet 1989 oblige le bailleur à remettre un logement **décent**, exempt d’infestation de nuisibles et de parasites. Un mur fendu, une boiserie pourrie ou une colonie déjà installée à la remise des clés orientent vers lui. Des denrées laissées ouvertes peuvent orienter vers l’occupant. Écrivez vite, avec des photos datées.',
      'Le logement social représente **24,4 %** des résidences principales savigniennes. Dans ce cas, adressez votre demande à l’organisme qui gère la résidence et gardez-en une copie. Si une gaine ou un hall est concerné, la désinsectisation des parties communes fait partie des charges récupérables, indique service-public.fr. Un doute persiste ? L’ADIL donne un avis gratuit. Voir aussi [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les fourmis viennent-elles à cause d’une maison mal tenue ?', a: 'Non, et cette idée culpabilise des parents pour rien. Une colonie voisine envoie des ouvrières explorer, et trois gouttes de sirop suffisent à les retenir. Un foyer très soigné peut être visité si un joint est ouvert. Le ménage aide le traitement, il ne le remplace pas.' },
    { q: 'Que donner au goûter pour ne pas attirer les fourmis à Savigny-le-Temple ?', a: 'Gardez les biscuits ! Changez plutôt le lieu et la fin du repas : une seule table, une assiette par enfant, un coup d’éponge ensuite. Dehors, rapportez les pots de compote à la cuisine et fermez la poubelle. La file perdra vite son intérêt pour l’endroit.' },
    { q: 'Quel est le prix d’un traitement des fourmis à Savigny-le-Temple ?', a: 'Le traitement d’un appartement est facturé **à partir de 120 € TTC**. Une maison de cinq pièces avec terrasse, une cabane en bois ou un commerce sont chiffrés **sur devis**, gratuitement. Vos photos servent de base ; vous connaissez le montant avant que nous prenions la route.' },
    { q: 'Mon bébé rampe et porte tout à la bouche : peut-on quand même traiter ?', a: 'Oui, en choisissant les emplacements. Le gel est logé dans une fente, derrière une plinthe ou un meuble fixe. Montrez au technicien les endroits où votre enfant passe et demandez-lui de vous indiquer chaque point traité. Un moment de sieste facilite la visite.' },
    { q: 'Mon adolescent mange dans sa chambre : les fourmis peuvent-elles monter à l’étage ?', a: 'Oui, par une cloison, une façade ou un passage de câble. Une assiette oubliée sous un lit peut alors fixer la file loin de la cuisine. Négociez le retour de la vaisselle, puis cherchez le point où les ouvrières sortent du mur : c’est là que le traitement commencera.' },
    { q: 'J’habite Plessis-la-Forêt : les fourmis viennent-elles de la forêt de Rougeau ?', a: 'Rien ne l’indique, et il est plus simple de regarder à vos pieds. Une colonie peut loger dans la pelouse, sous une dalle ou contre une bordure, à quelques mètres de la table. La forêt voisine a ses propres fourmilières et elles n’ont pas à être détruites.' },
    { q: 'Au Bourg, ma vieille maison a des joints creusés : faut-il tout refaire ?', a: 'Pas tout, et pas tout de suite. Le technicien vous montre la fente empruntée par les ouvrières. Le mortier se reprend après la disparition de la file, sur la zone utile. Un artisan peut ensuite s’occuper du reste du mur, sans rapport avec l’urgence du moment.' },
    { q: 'Les lacs de Savigny augmentent-ils le risque de fourmis chez moi ?', a: 'Rien ne permet de l’affirmer. Un plan d’eau n’explique pas une file sur un évier. En revanche, un cabanon ou une palissade qui reste humide mérite d’être sondé, où que vous habitiez, parce que la charpentière s’installe dans un bois mouillé.' },
    { q: 'Des fourmis dans la boîte à goûter de ma fille : d’où viennent-elles ?', a: 'Peut-être d’une piste qui passe près du cartable. Regardez où il est posé le soir : au sol, contre une porte ou une plinthe, il est facile à atteindre. Lavez la boîte, suspendez le sac et surveillez le mur. Si des ouvrières continuent d’y passer, photographiez-les.' },
    { q: 'Puis-je poser de la cannelle, du vinaigre ou de la craie ?', a: 'Nous vous le déconseillons. Une odeur ou une poudre peut déranger une file un moment, elle n’atteint pas la reine. Gardez surtout ces essais loin du gel : une trace nettoyée ou parfumée peut détourner les ouvrières de l’appât.' },
    { q: 'Les boîtes-appâts du supermarché font-elles la même chose que votre gel ?', a: 'Le principe est voisin : une nourriture rapportée au nid. La différence tient au choix du produit, à l’identification de l’espèce et à l’emplacement. Une boîte posée loin du passage sera ignorée. N’ajoutez rien de votre côté si nous avons déjà appâté la pièce.' },
    { q: 'Pourquoi y a-t-il plus de fourmis juste après la pose du gel ?', a: 'Parce qu’elles viennent se servir. Un appât accepté peut concentrer les ouvrières au même endroit, ce qui surprend, mais correspond au but recherché. Ne les écrasez pas et ne nettoyez pas. La baisse arrive ensuite, en général dès les deux premiers jours.' },
    { q: 'Que faut-il jeter dans un placard envahi ?', a: 'Jetez les aliments entamés où vous voyez des insectes, gardez les bocaux et boîtes restés fermés après les avoir essuyés. Videz l’étagère, puis laissez la piste visible derrière le meuble. Le placard se remplit de nouveau une fois la file arrêtée, avec des contenants étanches.' },
    { q: 'Combien de temps durera le traitement dans une grande maison ?', a: 'La durée de la visite dépend du nombre d’endroits où l’on mange et du trajet à suivre. Pour l’effet, l’université de Californie retient cinq à dix jours avant une nette diminution, et parfois plusieurs semaines pour toute la colonie. Cinq pièces ne signifient pas cinq traitements.' },
    { q: 'Mes enfants ont trouvé des fourmis avec des ailes : que faire ?', a: 'Mettez-en une dans un pot et notez où elles étaient. Au jardin, laissez-les partir. Près d’une fenêtre, elles ont pu entrer par hasard. Sorties d’une plinthe ou d’une boiserie, elles justifient un appel. Notre article [fourmis volantes](/blog/fourmis-volantes-maison) explique la différence.' },
    { q: 'Une école ou une crèche de la ville peut-elle vous solliciter ?', a: 'Oui, si la demande vient du gestionnaire du site. Le passage a lieu hors présence des enfants, et l’appât est placé dans des interstices qu’ils ne peuvent atteindre. Réfectoire, salle de goûter et local à poubelles sont examinés avec la personne responsable.' },
    { q: 'Peut-on vous appeler en urgence un samedi à Savigny-le-Temple ?', a: 'Oui, nous sommes joignables sept jours sur sept, soirs compris. Une file dans un berceau, dans la cuisine d’un restaurant ou des ailées qui sortent d’un mur se signalent par téléphone. Pour une colonne sur la terrasse, envoyez plutôt une photo et finissez votre déjeuner.' },
    { q: 'Nous avons un potager : le traitement va-t-il toucher les légumes ?', a: 'Nous ne traitons pas un carré de légumes pour des fourmis qui y circulent. Le produit reste au point d’entrée de la maison ou dans le nid qui l’alimente. Signalez-nous vos cultures, vos poules et vos ruches éventuelles : le choix de l’emplacement en tient compte.' },
    { q: 'Quelles sont les autres villes desservies autour de Savigny-le-Temple ?', a: 'Cesson, Nandy, Lieusaint, Moissy-Cramayel, Réau et Seine-Port, qui touchent la commune, peuvent nous appeler. Un peu plus loin, [Melun](/fourmis/melun) et [Combs-la-Ville](/fourmis/combs-la-ville) ont leur page. Le déroulement commun est décrit sur [traitement des fourmis](/services/fourmis).' },
    { q: 'Si elles reviennent aux prochaines vacances, que prévoit la garantie ?', a: 'Pendant **un an**, une reprise dans une zone traitée se signale avec une photo, et nous revenons compléter. Une nouvelle colonie arrivée par la chambre alors que nous avions appâté la cuisine demande un nouveau diagnostic. Conservez l’attestation avec vos papiers de maison.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SLT, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Savigny-le-Temple (77176) : à coller sur le réfrigérateur',
      points: [
        '**Les miettes** attirent les ouvrières, mais le nid est ailleurs.',
        '**Les enfants** peuvent aider : ils montrent la file, ils ne touchent pas au gel.',
        '**Les croquettes** se servent par ration et se gardent en caisse fermée.',
        '**L’appât** est un repas : rien de meilleur ne doit traîner à côté.',
        '**La bombe** est à éviter, elle supprime les porteuses et épargne la reine.',
        '**Le tarif** commence à 120 € TTC en appartement ; maison sur devis gratuit ([voir les tarifs](/tarifs/fourmis)).',
        '**La garantie** couvre un an les zones traitées.',
      ],
    },
    barometre: 'Les chiffres sur les fourmis viennent de publications universitaires et encyclopédiques, ceux sur la ville du recensement et de Wikipédia. Le nombre d’enfants ou de maisons ne permet pas d’en déduire un nombre de colonies, et nous ne le faisons pas.',
    interventionNote: 'Fourmi, petit coléoptère des farines ou miette qui bouge ? Vérifiez avec l’[outil d’identification](/identifier-nuisible). Les plus curieux de la famille aimeront la page [les fourmis d’Île-de-France](/fourmis), avec ses photos agrandies.',
    methodes: {
      titre: 'Se débarrasser des fourmis à Savigny-le-Temple : changer le menu, puis fermer la cuisine',
      intro: 'Le traitement anti-fourmis tient en une phrase : l’appât doit être le meilleur repas disponible, au bon endroit, assez longtemps. Les cinq actions suivantes servent toutes ce but.',
      items: [
        { t: 'Supprimer la concurrence', x: 'Sucre, miel, fruits mûrs, croquettes et poubelle sont mis hors d’accès avant la pose. Inutile de récurer la maison entière : ce sont les abords de la piste qui comptent, sur deux ou trois mètres.' },
        { t: 'Servir le bon appât', x: 'Le gel professionnel est choisi selon l’espèce identifiée. S’il est ignoré, le technicien reprend son diagnostic au lieu d’en ajouter partout. Une ouvrière qui repart chargée vaut mieux que dix ouvrières mortes sur le carrelage.' },
        { t: 'Aller voir la cuisine de la colonie', x: 'Bac de plantes, dalle de terrasse, bordure ou bois humide : quand le nid est accessible, il reçoit un traitement localisé. Au jardin, nous ne touchons pas aux colonies qui n’entrent pas chez vous.' },
        { t: 'Retirer les échelles', x: 'Une haie appuyée contre la façade ou un paillis collé au mur offre un accès discret. L’université de Californie invite à éloigner végétation et paillage des murs. Un samedi matin et un sécateur suffisent.' },
        { t: 'Fermer à la fin du service', x: 'Joint souple sous la baie, mousse ou mastic adapté autour d’un câble, plinthe recollée : la fermeture intervient quand la file a cessé. Fermer plus tôt laisserait l’appât sans clientes.' },
      ],
    },
    pourquoi: {
      titre: 'Allo Nuisible IDF chez les familles de Savigny-le-Temple : notre façon de faire',
      items: [
        { t: 'Aucune leçon de ménage', x: 'Nous cherchons un passage et une colonie. L’état de la cuisine un mercredi soir ne nous étonne plus.' },
        { t: 'Des emplacements expliqués', x: 'Chaque point de gel est montré aux adultes, pour que personne ne l’essuie ni ne le découvre par hasard.' },
        { t: 'Un prix avant la visite', x: 'Vos photos permettent un chiffrage gratuit. Appartement à partir de 120 € TTC.' },
        { t: 'Des techniciens certifiés', x: 'Ils détiennent le Certibiocide et adaptent l’appât à la fourmi, pas l’inverse.' },
        { t: 'Des créneaux après l’école', x: 'Soir, samedi, dimanche : le rendez-vous se cale sur la vie du foyer, en véhicule sans marquage si vous le souhaitez.' },
        { t: 'Un papier utile', x: 'L’attestation nomme l’espèce et les zones traitées. Elle sert au bailleur, au syndic ou à un commerce.' },
      ],
    },
    attente: {
      titre: 'Fourmis dans la cuisine à Savigny-le-Temple : la soirée avant notre venue',
      faire: [
        'Dîner à **une seule table** et la débarrasser aussitôt.',
        'Enfermer **sucre, céréales et compotes** dans des boîtes à clip.',
        'Relever la **gamelle** pour la nuit.',
        'Demander aux enfants de **dessiner** le chemin des fourmis.',
        'Sortir la **poubelle** et rincer le bac.',
      ],
      eviter: [
        'Pulvériser un **insecticide** dans une pièce où l’on mange.',
        'Laisser un **verre de sirop** comme piège improvisé.',
        'Déclencher un **diffuseur automatique**.',
        'Laver au **vinaigre** la plinthe où passe la file.',
        'Donner une **loupe** aux petits près d’un gel déjà posé.',
      ],
      note: 'Envie de savoir ce qui se passe dans le nid pendant ce temps ? L’article [mode de vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) se lit très bien à deux, le soir, avec un enfant curieux.',
    },
    tarifsIntro: 'Pour établir un devis à Savigny-le-Temple, nous avons besoin de quatre informations : appartement ou maison, pièces où les fourmis se montrent, animaux ou jeunes enfants présents, terrasse ou bois concerné. Ajoutez la photo de l’insecte et nous vous répondons avec un montant.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Savigny-le-Temple, goûters compris',
      paras: [
        'Vous n’aurez pas à surveiller chaque miette pendant douze mois. La garantie s’applique aux **zones traitées** : si la même fourmi reprend le passage que nous avions appâté, nous revenons contrôler et compléter. Nous vous demandons de ne pas avoir pulvérisé d’insecticide par-dessus et de nous prévenir dès le retour de la file.',
        'Elle ne transforme pas le jardin en zone interdite aux insectes. Une colonie laissée dans la pelouse continuera de vivre, et des ouvrières pourront visiter la table dehors. La limite est la maison : à l’intérieur, dans ce que nous avons traité, une reprise nous concerne pendant **un an**.',
      ],
    },
    pros: {
      titre: 'Commerces de bouche, bureaux et résidences de Savigny-le-Temple : protéger les lieux où l’on mange',
      intro: 'Les repas professionnels ont leurs fourmis eux aussi : fournil, salle de pause, office d’étage. Nous intervenons avant l’ouverture, après le service ou entre deux, selon ce que l’activité permet.',
      items: [
        { t: 'Restaurants, boulangeries, épiceries', x: 'Le règlement (CE) 852/2004 demande de maîtriser les nuisibles. L’appât est posé à l’écart des aliments et des plans de travail, et l’attestation rejoint votre dossier d’hygiène.' },
        { t: 'Bureaux et zone d’activité', x: 'À l’est de la voie ferrée, une zone accueille usines et commerces (Wikipédia). Dans ce type de locaux, nous commençons par le distributeur, l’évier de la salle de pause et le sol sous les tables.' },
        { t: 'Foyers et Ehpad', x: 'Plateaux en chambre, tisanes, biscuits du soir : les points de nourriture sont dispersés. L’équipe nous indique les chambres concernées et le gel est posé hors d’atteinte des résidents.' },
        { t: 'Syndics et bailleurs', x: 'Quand plusieurs cuisines superposées sont visitées, nous examinons la gaine commune. Le gestionnaire obtient un avis sur les logements à traiter et sur les passages à reboucher.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Savigny-le-Temple : cinq rituels de famille',
      items: [
        { t: 'Le tour de table', x: 'Après chaque repas, un enfant ramasse les miettes, un autre passe l’éponge. Deux minutes, et la récompense des ouvrières disparaît.' },
        { t: 'La règle de la caisse', x: 'Tout paquet ouvert va dans une boîte fermée. Cela vaut pour les biscuits, la semoule, les graines et le sac de croquettes.' },
        { t: 'Le cartable vidé le vendredi', x: 'Une banane oubliée passe le week-end avec vous. Vider les sacs dans la cuisine évite une piste vers les chambres.' },
        { t: 'La terrasse rincée', x: 'Un seau d’eau claire après le barbecue, puis les restes à la poubelle. Vérifiez au passage le joint sous la baie.' },
        { t: 'La cabane inspectée au printemps', x: 'Planches molles, sciure au sol, pieds dans la terre humide : ces trois signes se contrôlent avec les enfants avant la saison des jeux.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Savigny-le-Temple (77176) : le lit du bébé passe avant la nappe',
      paras: [
        'Sur la table du jardin, un coup de torchon règle la question. Dans un berceau, sur un biberon, dans une cuisine de restaurant ou au sortir d’une cloison, c’est une **urgence**. Déplacez l’enfant ou les aliments, laissez la file intacte et prenez une photo avant de téléphoner.',
        'Numéro direct : **07 68 07 72 19**, chaque jour de la semaine, ou WhatsApp pour les images. L’exterminateur vient de Saint-Maurice avec plusieurs appâts, puisqu’il ne sait pas encore laquelle des quatre espèces l’attend. Votre photo l’aide à gagner du temps dès l’arrivée.',
      ],
    },
    mairieNote: 'Une fourmilière dans un parc ou au bord d’un lac de Savigny-le-Temple fait partie du lieu : aucun signalement n’est nécessaire. Dans une résidence, parlez-en d’abord au gestionnaire. Les cantines et les bâtiments publics relèvent de la collectivité qui en a la charge.',
  },
}
export default fiche
