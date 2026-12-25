// Mites à Avon (25/12/2026). Angle : zone centrale, zone de transition. La réserve de biosphère de Fontainebleau et du Gâtinais s’organise en zones, et l’on n’y agit pas partout de la même façon ; un logement infesté aussi : un cœur que l’on traite, une couronne que l’on nettoie, un reste que l’on surveille sans le bousculer.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/avon.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77014', 'Avon')
const INSEE = { label: 'Insee, dossier complet, Avon (77014) : logements par type et époque de construction, composition des ménages, capacité hôtelière, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77014' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Autour d’Avon, la réserve de biosphère distingue une zone centrale et une zone de transition : on n’y agit pas partout de la même manière. Une infestation de mites se gère sur ce modèle. Un cœur, petit, que l’on traite à fond. Une couronne, que l’on nettoie. Et tout le reste du logement, que l’on surveille sans le mettre sens dessus dessous.',
  societe: {
    titre: 'Société de désinsectisation à Avon (77210) : délimiter les mites avant de les traiter',
    paras: [
      'Quand un papillon traverse le salon, on a envie de tout laver, du sol au plafond. L’énergie se disperse, le foyer reste. Notre **société de désinsectisation** procède à l’inverse : elle trace d’abord une limite. À l’intérieur, un **cœur** où l’insecte mange. Autour, une **transition** où il se déplace et se transforme. Au-delà, des pièces saines, qui n’ont besoin que d’un œil attentif.',
      'Le cœur change de nature avec l’espèce. Pour la **mite alimentaire**, il tient dans un sachet : semoule, amandes, cacao, croquettes. Pour la **mite des vêtements**, c’est un objet de laine, de soie, de plume, de feutre ou de cuir, que personne n’a touché depuis longtemps. Le premier se jette, le second se soigne. Voilà pourquoi une photo nous est utile avant même de parler de méthode.',
      'Avon et Fontainebleau forment une seule agglomération, cernée par la forêt. La commune compte **13 651 habitants** pour **3,81 km²** (Insee). Nos techniciens **Certibiocide** y viennent de Saint-Maurice par l’A6, week-end inclus. Si l’insecte vous pique pendant la nuit, la page [punaises de lit à Avon](/punaises-de-lit/avon) vous sera plus utile ; pour des bruits de pattes ou des crottes, voyez [dératisation à Avon](/deratisation/avon).',
    ],
  },
  chiffres: [
    { valeur: '77,2 %', texte: 'des logements d’Avon sont des appartements (6 205 en 2023) : la zone de transition y rencontre vite une cloison, une gaine ou un palier.', source: INSEE },
    { valeur: '49,7 %', texte: 'des ménages comptent une seule personne : des paquets entamés qui durent, des vêtements qui restent en place, et personne d’autre pour les remarquer.', source: INSEE },
    { valeur: '20 °C', texte: 'environ : la température à partir de laquelle la mite alimentaire donne des papillons, même en décembre, dans une pièce chauffée.', source: WIKI_PLODIA },
    { valeur: '28 °C', texte: 'le voisinage de cette température est celui qui convient le mieux aux larves de la mite des vêtements : un placard contre un conduit chaud entre dans la zone à vérifier.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Avon : où passe la limite du foyer, de la Butte Montceau à Valvins',
    intro: 'Une limite se trace différemment dans un studio, un pavillon ou une résidence. Cinq secteurs, cinq dessins possibles, à confirmer sur place.',
    zones: [
      {
        nom: 'Autour de la gare de Fontainebleau-Avon',
        texte: 'Immeubles, commerces, logements de passage près de la **ligne R**. Dans un petit appartement, le cœur et la transition se touchent : la penderie est à deux pas de la plaque de cuisson. Les deux mites peuvent alors occuper la même pièce sans avoir le moindre lien. Nous traçons deux limites au lieu d’une, et nous vidons un côté, puis l’autre, pour que vous gardiez de la place.',
        photo: photoVille('avon', 'gare.jpg', 'La façade de la gare de Fontainebleau-Avon', 'La **gare de Fontainebleau-Avon** : dans un petit logement voisin, mites alimentaires et mites des vêtements peuvent partager une même pièce.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Gare-de_Fontainebleau_-_Avon_IMG_8416.jpg'),
      },
      {
        nom: 'La Butte Montceau, les Fougères et Bellefontaine',
        texte: 'Des résidences, donc des voisins au-dessus et au-dessous. Ici la question est de savoir si la couronne **s’arrête à votre porte**. Un piège à phéromones posé loin de la cuisine donne un début de réponse : des mâles dans l’entrée, alors que vos denrées sont saines, orientent vers le palier. Le syndic ou le bailleur peut proposer une vérification des logements proches.',
      },
      {
        nom: 'Les Basses-Loges',
        texte: 'Le nom du **prieuré** est resté au quartier, avec ses jardins et ses murs anciens. Dans une maison de cet âge, la transition est large : lames de plancher, plinthes, placards d’angle, dessous d’escalier. On y trouve de la poussière de laine et parfois des larves, à plusieurs mètres du vêtement troué. L’aspirateur délimite mieux que l’œil : ce qu’il ramène de chaque fente est regardé.',
        photo: photoVille('avon', 'basses-loges.jpg', 'Les bâtiments du prieuré des Basses-Loges à Avon, côté jardin', 'Les **Basses-Loges**, à Avon : dans un bâti ancien, les fentes de plancher élargissent la zone à traiter contre les mites.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Prieur%C3%A9_des_Basses-Loges_%C3%A0_Avon_le_12_septembre_2014_-_3.jpg'),
      },
      {
        nom: 'Bel-Ébat et la lisière de la forêt',
        texte: 'Le manoir occupe un parc de **sept hectares**, et les arbres ne sont jamais loin. Pour les maisons de lisière, la limite se dessine en **hauteur** : un nid abandonné sous le toit contient des plumes, donc de quoi nourrir la mite des vêtements. Le cœur peut alors se trouver dans les combles et les dégâts un niveau plus bas. Une trappe que l’on ouvre fait gagner plusieurs semaines.',
        photo: photoVille('avon', 'bel-ebat.jpg', 'Le manoir de Bel-Ébat et les arbres de son parc, à Avon', 'Le **manoir de Bel-Ébat** : dans les maisons proches des arbres, un vieux nid sous le toit peut être le cœur d’une infestation de mites.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avon_manoir_de_Bel-Ebat.jpg'),
      },
      {
        nom: 'Valvins, côté Seine',
        texte: 'Au bout du pont, des maisons regardent le fleuve. Un abri à bateau, un appentis ou une cave surélevée peuvent former une **seconde zone centrale**, séparée de la première. Un gilet de laine oublié d’un côté, un paquet de biscuits de l’autre : rien ne les relie, et traiter l’un laisse l’autre intact. Dites-nous quelles annexes vous utilisez, même deux fois par an.',
        photo: photoVille('avon', 'valvins.jpg', 'La Seine et le pont de Valvins, à Avon', 'La **Seine à Valvins** : une annexe rarement ouverte peut abriter un second foyer de mites, distinct de celui de la maison.', 'Baidax', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Seine_et_pont_de_Valvins_(1).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites d’Avon en photos : cœur, couronne ou simple passage ?',
    intro: 'Un même insecte n’a pas la même signification selon l’endroit où il se trouve. Pour chaque image, voici ce qu’elle dit de la distance au foyer.',
    items: [
      {
        nom: 'Un papillon bicolore, ailes fermées',
        texte: 'La **mite alimentaire** adulte, claire devant et cuivrée derrière, appartient à la zone de transition. Elle est née ailleurs et s’est déplacée. Sa présence prouve l’espèce, non l’emplacement. Regardez plutôt à quelle heure et dans quelle pièce vous en croisez le plus, puis rapprochez-vous des denrées.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** adulte : elle confirme l’espèce, mais elle peut s’être éloignée du paquet infesté.' },
      },
      {
        nom: 'Un insecte mort entre deux paquets',
        texte: 'Trouvé contre un sachet, il vous rapproche du cœur ; trouvé dans un luminaire, il n’indique rien. Le vrai marqueur du centre est la **soie dans l’aliment**, avec des grains agglomérés et des larves de 12 à 14 mm, blanchâtres ou rosées. Quand vous voyez cela, arrêtez de chercher : vous y êtes. Continuez seulement pour vérifier qu’il n’existe pas un deuxième centre.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** au milieu des provisions : cherchez la soie dans les paquets qui la touchent.' },
      },
      {
        nom: 'Une petite ombre dorée dans les plis',
        texte: 'À l’inverse, la **mite des vêtements** ne s’éloigne guère : elle fuit la lumière et reste près des matières où ses larves mangent. La voir, c’est être presque arrivé. Refermez doucement, puis sortez les pièces une à une, en commençant par celles que l’on ne porte plus. La femelle dépose ses 40 à 50 œufs directement sur la fibre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : parce qu’elle évite la lumière, elle signale en général un foyer tout proche.' },
      },
      {
        nom: 'Un lainage entamé',
        texte: 'Fibre coupée, zones râpées, **grains** de même teinte que le tissu, étuis ou nappes de soie : on est au centre. Contrôlez alors les voisins immédiats, à gauche, à droite et au-dessous. Le col et les coutures sont atteints en premier, surtout si le vêtement a gardé des traces de sueur. Sans soie, avec des peaux poilues, le responsable est l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de larves dans la laine** : les vêtements qui touchaient celui-ci font partie de la zone à contrôler.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites s’étendent dans un logement d’Avon, et jusqu’où',
    paras: [
      'Tout part d’un **point**. Un sachet infesté avant l’achat, un kilim rapporté d’une vente, un bouquet de fleurs séchées. Pendant des semaines, l’infestation tient dans cet objet, et elle serait simple à éliminer. On ne la voit pas, parce que rien n’en sort. L’université du Kentucky le formule autrement : plus on voit d’insectes, plus l’infestation est ancienne.',
      'Vient la **couronne**. La larve de mite alimentaire, une fois nourrie, abandonne son paquet et monte se transformer dans l’angle du mur et du plafond. Celle de la mite des vêtements s’étend plus lentement, d’un pull au suivant, puis au tapis. La taille de cette couronne dépend de la chaleur, du temps écoulé et de l’encombrement. Un placard plein à craquer la rend invisible.',
      'Le **reste du logement** est le plus mal traité. Par peur, on lave des rideaux synthétiques, on vide des bibliothèques, on jette des conserves. Ces objets n’intéressent aucune des deux mites. À Avon, où près d’un ménage sur deux est composé d’une seule personne, ce grand déménagement épuise pour rien. Un piège, une lampe et une semaine de patience en disent davantage.',
      'Enfin, il faut compter avec les **logements vides**. L’Insee en recense 832 à Avon, soit 10,3 % du parc. Une cuisine fermée avec un fond de placard, un appartement en attente de travaux ou de succession : si un foyer s’y trouve, personne ne le remarque. Si des papillons persistent alors que votre propre centre a été éliminé, la question mérite d’être posée au syndic, par écrit.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Avon (77210) : quatre passages de limite',
    etapes: [
      { t: 'Situer', x: 'Vos photos nomment l’espèce, vos réponses dessinent une première zone. Nous vous donnons le prix sur cette base : **120 € TTC au départ pour une pièce**, un devis gratuit quand le périmètre dépasse une pièce ou concerne un professionnel ([tarifs anti-mites](/tarifs/mites)).' },
      { t: 'Confirmer le cœur', x: 'À l’arrivée, le technicien cherche la preuve : soie, larves, crottes. Il ouvre chaque denrée ou retourne chaque lainage du secteur, puis élargit jusqu’à ne plus rien trouver. Un deuxième foyer possible, cave, combles ou appentis, est vérifié le même jour.' },
      { t: 'Traiter selon la zone', x: 'Au centre : retrait, mise en sac, nettoyage ou **froid** pour les textiles. Dans la couronne : **aspiration** des fentes, **vapeur sèche** sur les supports adaptés, **insecticide ciblé** si des larves s’y sont dispersées. Ailleurs : aucun traitement inutile. Vos aliments, vos vêtements et votre literie ne reçoivent pas de produit.' },
      { t: 'Surveiller la frontière', x: 'Des pièges à phéromones sont placés à la limite de la zone, pas en son milieu. Vides, ils confirment le tracé. La **garantie d’un an** permet un nouveau passage si besoin, et l’attestation est délivrée à qui la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Avon (77210) : cinq périmètres, en situations types',
    cas: [
      { t: 'Le studio où tout se touche', x: 'Situation type : cuisine d’angle, lit, tringle à vêtements, le tout dans vingt mètres carrés. Des papillons près du riz, un gilet troué à côté. Deux espèces, deux centres. On traite d’abord les denrées, puis la tringle, sans jamais poser les vêtements sur le plan de travail.' },
      { t: 'La maison de lisière et ses combles', x: 'Imaginons des plaids de laine attaqués dans une chambre mansardée, malgré des lavages. Au-dessus, un nid vide sous la toiture. Le cœur est là-haut. Une fois le nid retiré, hors période de nidification, on aspire les abords et l’on soigne les textiles de la chambre.' },
      { t: 'Le placard partagé d’une colocation', x: 'Trois étagères, trois propriétaires, un paquet infesté dont personne ne veut. Le périmètre est le meuble entier, pas l’étagère du fautif. Chacun ouvre ses denrées devant les autres, le meuble est aspiré et traité vide, et tout revient dans des boîtes à joint.' },
      { t: 'Le tapis hérité', x: 'Déroulé dans le séjour après des années de cave, il perd ses fibres par plaques. Au lieu de le promener de pièce en pièce, on l’isole. Aspiration sur les deux faces, vapeur sèche si les teintures tiennent, sinon froid ; puis contrôle du plancher à l’endroit où il était posé.' },
      { t: 'La réserve d’un hôtel', x: 'Petit déjeuner d’un côté, couvertures de l’autre, deux réserves mitoyennes. Un cas imaginé, où l’on commence par vérifier qu’il s’agit bien d’une seule espèce. Le traitement de chaque réserve se fait vide, à l’heure où le service est terminé.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Avon : chacun paie dans son périmètre',
    paras: [
      '**Dans le logement occupé**, la dépense revient à celui qui l’habite, si les mites proviennent de ses courses, de ses vêtements ou de ses tapis. Avon se partage presque par moitié entre propriétaires (50,1 %) et locataires (47,3 %), selon l’Insee : dans ce cas précis, le statut ne change rien.',
      '**Avant l’entrée dans les lieux**, le périmètre est celui du bailleur. Il doit remettre un logement décent, qui ne soit pas infesté par des espèces nuisibles et parasites, d’après l’article 6 de la loi du 6 juillet 1989. Des cocons dans les meubles de cuisine ou des papillons le jour de l’état des lieux se signalent par écrit, avec photos, sans laisser passer les semaines.',
      '**Entre les logements**, caves communes, couloirs, combles non privatifs : c’est l’affaire du syndic ou du bailleur de l’immeuble. La désinsectisation des parties communes figure parmi les charges récupérables. Pour les cas limites, notre article [qui paie, en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) donne des repères.',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement contre les mites à Avon ?', a: 'Le tarif commence à **120 € TTC** quand une seule pièce est concernée. Si le foyer déborde, ou pour un commerce, le devis est gratuit et précis. Les déplacements du soir et du week-end ne sont pas majorés ([grille des tarifs](/tarifs/mites)).' },
    { q: 'La forêt de Fontainebleau est réputée pour ses papillons : les miens viennent-ils de là ?', a: 'C’est peu probable si vous en voyez plusieurs dans la cuisine ou l’armoire. Un papillon de forêt entré par la fenêtre reste en général isolé. Une mite se répète, au même endroit, en toute saison. L’image de l’aile lève le doute en un coup d’œil.' },
    { q: 'Ma maison est en lisière : dois-je faire vérifier les combles ?', a: 'Oui si des lainages sont troués sans explication, ou si vous avez entendu des oiseaux sous le toit au printemps. Les plumes d’un nid déserté peuvent nourrir des larves. Un nid occupé, lui, reste en place jusqu’au départ des oiseaux.' },
    { q: 'J’habite seul à la Butte Montceau : comment éviter les paquets qui s’éternisent ?', a: 'Achetez petit, transvasez, écrivez la date d’ouverture sur le couvercle. Tous les deux ou trois mois, cuisinez ce qui traîne. Les farines grossières, les fruits secs et les graines sont les premiers à finir ou à écarter.' },
    { q: 'L’appartement au-dessus du mien est vide : peut-il m’envoyer des mites ?', a: 'C’est possible si des denrées ou des textiles y sont restés, mais on ne peut pas le savoir sans l’ouvrir. Vérifiez d’abord chez vous, posez un piège près de l’entrée, puis demandez au syndic de faire contrôler le logement.' },
    { q: 'Ma cuisine d’appartement ne fait que quelques mètres carrés : tient-elle dans le prix d’une pièce ?', a: 'Oui, une cuisine est une pièce, quelle que soit sa taille. Si l’inspection révèle aussi un foyer dans la penderie, nous vous le montrons et nous convenons ensemble de la suite avant de l’inclure.' },
    { q: 'J’ai une annexe à Valvins que j’ouvre l’été : que contrôler à la réouverture ?', a: 'Couvertures, coussins de plume, chapeaux, gilets, puis les biscuits et le café laissés sur une étagère. Sortez les textiles et regardez-les à la lumière du jour. Ce qui est intact se lave et se range fermé ; ce qui est touché reste à part.' },
    { q: 'Faut-il vider toutes les pièces avant votre visite ?', a: 'Surtout pas. Vider brouille la limite du foyer et déplace des larves. Laissez les choses en place, sauf le paquet visiblement infesté, que vous pouvez sortir en sac fermé. Nous vous dirons sur place ce qui doit bouger.' },
    { q: 'Comment reconnaître le centre d’une infestation alimentaire ?', a: 'Par la **soie** dans la denrée. Des fils, des grumeaux, des grains collés à la paroi du sachet, des larves en nombre : ces signes ne se trouvent pas en périphérie. Un papillon ou un cocon isolé, au contraire, peuvent se trouver à l’autre bout de la pièce.' },
    { q: 'Quelle est la différence entre une larve et un ver ?', a: 'Dans une cuisine, le « ver » de la farine est en général une chenille, c’est-à-dire la larve d’un papillon. Elle a mangé, elle grimpe, elle tisse, puis elle devient mite. Tuer le ver que l’on voit n’empêche donc pas les autres de suivre.' },
    { q: 'Quels vêtements examiner en priorité dans une armoire ?', a: 'Ceux qui sont en laine, soie, fourrure, feutre ou cuir, que vous ne portez plus, et qui ont été rangés sans lavage. Ouvrez le col, les revers, les poches et la doublure. Un vêtement mis toutes les semaines est rarement atteint.' },
    { q: 'Puis-je continuer à cuisiner pendant que l’on traite le problème ?', a: 'Oui, avec des denrées contrôlées et conservées en récipients hermétiques. Évitez seulement d’utiliser le placard à traiter jusqu’à notre passage. Après le traitement, le technicien vous donne le moment où vous pouvez le remplir.' },
    { q: 'Une congélation suffit-elle pour mes pulls ?', a: 'Pour les pulls, elle est efficace si elle dure : au moins **deux semaines, entre −18 et −20 °C**, dans un sac étanche. Elle ne protège pas l’armoire où ils retourneront. Les deux doivent être prêts au même moment.' },
    { q: 'À quoi servent les pièges si le traitement est déjà fait ?', a: 'À contrôler le tracé. Ils captent les **mâles** adultes, ce qui renseigne sur l’activité mais ne la supprime pas. Bien placés, ils nous montrent si une zone jugée saine l’est vraiment.' },
    { q: 'Que valent les antimites parfumés et les vieilles boules ?', a: 'Rien contre des larves installées. L’effet du cèdre est rarement au rendez-vous, selon l’université du Kentucky. Les boules au paradichlorobenzène ne sont plus permises comme biocide dans l’Union européenne depuis 2008 : ne les ressortez pas.' },
    { q: 'Un tapis de laine sur parquet est-il plus exposé ?', a: 'Sous ses bords et sous les meubles, oui, car ces parties restent sombres et calmes. Soulevez-le de temps à autre et aspirez aussi le sol. Les larves peuvent se tenir dans les joints des lames, juste au-dessous.' },
    { q: 'Mon bébé ou mon chat craignent-ils quelque chose ?', a: 'Les mites ne piquent ni l’un ni l’autre et ne sont pas connues pour transmettre de maladie. Des allergies existent avec la mite des vêtements ; un médecin saura répondre. Prévenez-nous de leur présence : cela compte dans le choix du traitement.' },
    { q: 'Que faire si des mites sortent de la zone traitée ?', a: 'Prenez une photo, notez l’endroit, appelez. Un adulte tardif ne remet rien en cause. Des larves ou des captures répétées à l’extérieur du périmètre, si. La garantie d’un an sert à cela : nous revenons si besoin et nous retraçons la limite.' },
    { q: 'Assurez-vous aussi le traitement des mites à Fontainebleau ?', a: 'Oui. [Fontainebleau](/mites/fontainebleau) touche Avon, et nos tournées passent d’une ville à l’autre. Pour toutes les communes d’Île-de-France, la page [traitement contre les mites](/services/mites) explique comment nous travaillons.' },
    { q: 'Quelles informations donner au premier appel ?', a: 'La pièce, l’objet ou la denrée suspecte, la date des premières observations et une photo si possible. Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur** vous répond et chiffre l’intervention. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Avon (Seine-et-Marne)', 'réserve de biosphère, forêt, quartiers, gare, Valvins'),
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
      titre: 'Se débarrasser des mites à Avon (77210) : 7 repères pour tracer la bonne limite',
      points: [
        '**Le cœur est petit** : un paquet, un lainage, un tapis, un nid.',
        '**La couronne se nettoie** : fentes, taquets, angles du plafond, plinthes.',
        '**Le reste se surveille**, sans être vidé ni lavé par précaution.',
        '**Deux espèces, deux tracés** : la cuisine et la penderie ne se mélangent pas.',
        '**Le prix suit le périmètre** : dès 120 € TTC pour une pièce ([tarifs](/tarifs/mites)).',
        '**Rien sur vos denrées ni vos textiles** : l’insecticide reste dans les fentes.',
        '**Urgence** : 7j/7, sans supplément le soir ou le dimanche, et garantie 1 an.',
      ],
    },
    barometre: 'Aucune donnée n’est avancée ici sans sa source, à retrouver en fin de page. Pour connaître chaque insecte en détail : [la mite des placards de cuisine](/blog/mites-alimentaires-cuisine), puis [la mite qui troue les vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte de forêt entré par la fenêtre ou une vraie mite ? L’outil [identifier un nuisible](/identifier-nuisible) vous aide à trier avant de nous écrire.',
    methodes: {
      titre: 'Quelle méthode pour quelle zone ? L’élimination des mites sans excès',
      intro: 'Un traitement fort au centre, léger autour, nul ailleurs : c’est ce que permet le choix des outils. Le technicien vous explique le sien avant de commencer.',
      items: [
        { t: 'Au centre : retirer', x: 'Une denrée infestée quitte le logement dans un sac fermé. Un objet textile est isolé, puis lavé, nettoyé à sec ou confié au froid. Sans ce geste, les autres n’ont pas de prise.' },
        { t: 'Au centre aussi : le froid prolongé', x: 'Il convient aux matières que l’eau ou la chaleur abîment. L’emballage doit être hermétique, la durée respectée, et le retour à température ambiante se fait sac fermé.' },
        { t: 'Dans la couronne : l’aspirateur', x: 'Il récupère cocons, œufs et larves en déplacement, et il renseigne. Une fente qui ne ramène rien trois fois de suite n’appartient plus à la zone.' },
        { t: 'Dans la couronne : vapeur ou insecticide', x: 'La vapeur sèche pour les surfaces solides et accessibles. Le produit professionnel pour les interstices profonds, en quantité limitée, pièce préparée et délai de retour indiqué.' },
        { t: 'À la limite : le piège', x: 'Sentinelle plutôt que barrage : il capte des mâles et n’arrête ni femelles ni larves. Sa position compte davantage que leur nombre.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Avon : intervenir juste, pas partout',
      items: [
        { t: 'Moins de désordre', x: 'Vous ne videz que ce qui doit l’être. Dans un petit appartement, cela change la vie pendant les jours qui entourent le traitement.' },
        { t: 'Moins de produit', x: 'Un périmètre bien défini réduit la surface à traiter. Quand l’aspiration et la vapeur suffisent, nous nous en tenons là.' },
        { t: 'Moins de pertes', x: 'Conserves, bocaux clos, vêtements synthétiques : on ne jette pas ce qui n’est pas menacé. Le technicien vous aide à faire la différence.' },
        { t: 'Un prix en rapport avec le traitement', x: 'Une pièce reste facturée comme une pièce. Si la limite s’élargit pendant la visite, vous en êtes informé et vous décidez.' },
        { t: 'Des gens formés', x: 'Techniciens titulaires du Certibiocide, équipés pour la cuisine comme pour les textiles, en véhicule banalisé si vous le demandez.' },
        { t: 'Une année de recul', x: 'La garantie couvre douze mois, le temps de vérifier que la zone est vraiment éteinte. L’attestation est fournie sur demande.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Avon : protéger la limite',
      faire: [
        'Laisser les objets **à leur place**, hors du paquet manifestement infesté.',
        'Fermer la **porte** de la pièce touchée, surtout en soirée.',
        'Mettre sous couvercle les denrées des **étagères voisines**.',
        'Emballer à part le lainage troué et ceux **qui le touchaient**.',
        'Dessiner ou photographier l’endroit, **vue large et vue de près**.',
      ],
      eviter: [
        'Laver **toute la maison** avant d’avoir une identification.',
        'Porter les vêtements suspects sur le **lit** ou le canapé.',
        'Diffuser un insecticide dans une pièce **où l’on prépare à manger**.',
        'Déloger un nid d’oiseaux **encore occupé**.',
        'Remettre au placard un bocal contenant des **fils de soie**.',
      ],
      note: 'La laine est abîmée mais vous ne trouvez aucun fil ? Lisez notre page sur [les anthrènes](/blog/anthrenes-origine-traitement) avant de tracer quoi que ce soit.',
    },
    tarifsIntro: 'À Avon, le prix du traitement dépend du périmètre infesté et non de la surface du logement. Une cuisine reste une pièce, même dans une grande maison. Nous le fixons avant de prendre l’A6.',
    garantie: {
      titre: 'Une mite revient à Avon après le traitement : que couvre la garantie ?',
      paras: [
        'Il faut distinguer le **retardataire** du **retour**. Le retardataire est seul, il sort d’un cocon ancien, il apparaît dans la zone déjà traitée. Le retour se reconnaît à plusieurs insectes, à une larve jeune ou à un nouveau trou. Le premier s’écrase et s’oublie.',
        'Le second nous concerne. Pendant **un an** à compter du traitement, nous revenons si besoin pour comprendre d’où il vient : foyer secondaire, objet nouveau, logement voisin. Nous traitons alors ce qui doit l’être, et nous déplaçons les pièges pour surveiller la nouvelle limite.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Avon : circonscrire les mites sans fermer l’établissement',
      intro: 'Une salle, une réserve, un étage : dans un local professionnel, isoler la zone de traitement permet de continuer à travailler ailleurs. Nos prestations sont présentées sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Hôtels et meublés', x: 'Chambre signalée, chambres contiguës, lingerie : trois contrôles, puis un traitement réservé aux pièces concernées. Le reste de l’établissement demeure ouvert.' },
        { t: 'Restaurants et boulangeries', x: 'Le règlement (CE) n° 852/2004 impose la maîtrise des nuisibles. Nous délimitons les lots atteints dans la réserve et traitons les abords une fois vides.' },
        { t: 'Commerces de la gare', x: 'Dans une petite surface, le stock est derrière le comptoir. L’inspection a lieu avant l’ouverture ou après la fermeture, sans frais supplémentaires.' },
        { t: 'Syndics et bailleurs', x: 'Logement vacant, cave commune, série de signalements : nous vérifions les appartements proches et rendons un relevé, porte par porte.' },
      ],
    },
    prevention: {
      titre: 'Après les mites : garder une zone saine à Avon',
      items: [
        { t: 'Une zone de quarantaine', x: 'Un bac fermé dans l’entrée pour le vêtement chiné, le paquet douteux, le tapis donné. Rien ne passe au placard sans avoir été regardé.' },
        { t: 'Une cuisine compartimentée', x: 'Un contenant hermétique par denrée. Si l’une d’elles est infestée, le cœur reste enfermé et la couronne n’existe pas.' },
        { t: 'Une armoire aérée', x: 'Des vêtements qui se touchent tous cachent les dégâts. Espacez les cintres et donnez ce qui ne sert plus, après lavage.' },
        { t: 'Des lainages lavés avant la pause', x: 'La sueur attire les larves. On lave, on sèche, on ferme la housse, et seulement ensuite on range en hauteur.' },
        { t: 'Un tour des annexes', x: 'Combles, cave, appentis : une visite au printemps et une autre à l’automne, avec une lampe. C’est là que se forment les foyers que l’on ne soupçonne pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Avon (77210) : contenir d’abord, traiter ensuite',
      paras: [
        'Un tapis de valeur qui s’effiloche, une réserve d’hôtel contaminée avant un week-end complet, des larves dans le lait en poudre d’un nourrisson : ce sont des **urgences**. Fermez la pièce, ne déplacez rien, appelez. Nous travaillons tous les jours, soirs et jours fériés compris, au même prix.',
        'Numéro direct : **07 68 07 72 19**, ou WhatsApp pour les photos. Votre **exterminateur de mites** à Avon vous aide à contenir le foyer par téléphone, puis vient le traiter.',
      ],
    },
    mairieNote: 'Les mites d’un logement sont hors du périmètre de la **mairie d’Avon**. Tournez-vous vers votre **bailleur** ou votre **syndic**. Le service communal compétent en matière d’hygiène peut être saisi si un logement insalubre ou abandonné est à l’origine des insectes.',
  },
}

export default fiche
