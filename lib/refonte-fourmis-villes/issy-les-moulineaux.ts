// Fourmis à Issy-les-Moulineaux (92130) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : une ville en pente, où le sol n’est pas au même niveau d’un côté et de l’autre d’un bâtiment (côté haut, côté bas).
// Faits sur la ville : geo.api.gouv.fr (92040 : 67 669 habitants, 4,24 km², 15 941 hab/km²) ; Insee RP 2023 (types, construction,
// ancienneté d’emménagement, statut, résidences secondaires, hôtels, résidences de tourisme) ; Wikipédia (rive gauche, île Saint-Germain,
// fort dénivelé, sept grands quartiers, fort d’Issy en écoquartier achevé en 2013, Val de Seine, parcs, voisines, climat).
// Écartés par prudence : montants et surfaces d’Issy Cœur de Ville, hauteurs des tours, sociétés citées, expérimentations numériques,
// extraits aux chiffres manquants (altitudes, pluviométrie).
// Page département fourmis absente : aucun lien. Paris 15e : pas de page fourmis, cité sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92040', 'Issy-les-Moulineaux')
const WIKI_ISSY = wiki('Issy-les-Moulineaux', 'rive gauche de la Seine, île Saint-Germain, dénivelé, grands quartiers, écoquartier du Fort, Val de Seine, parcs et jardins, climat, communes limitrophes')
const INSEE_ISSY = { label: 'Insee, dossier complet, Issy-les-Moulineaux (92040) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92040' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Issy-les-Moulineaux grimpe : de la Seine jusqu’au Fort, la ville change nettement de niveau. Sur un terrain incliné, le jardin peut frôler une fenêtre à l’arrière alors que la porte d’entrée se trouve un niveau plus bas. Pour trouver des fourmis, il faut donc savoir où passe vraiment la terre. C’est par là que commence notre visite.',
  societe: {
    titre: 'Société de désinsectisation à Issy-les-Moulineaux (92130) : lire la pente pour comprendre les fourmis',
    paras: [
      'La commune s’étend sur **4,24 km²**, rive gauche, aux portes du 15e arrondissement. geo.api.gouv.fr y compte **67 669 habitants**, soit **15 941 par km²**. Wikipédia souligne son relief : un fort dénivelé sépare les bords de Seine du sud-ouest de la ville. En bas, le fleuve et l’île Saint-Germain ; en haut, les Épinettes et les Hauts d’Issy.',
      'Cette inclinaison a une conséquence très concrète. Un appartement annoncé au premier étage côté rue peut se retrouver au ras d’un talus côté cour, et un garage enterré d’un côté s’ouvrir de plain-pied de l’autre. Une fourmi noire des jardins n’a que faire du numéro d’étage : elle entre là où le terrain touche le mur. Une **société de désinsectisation** qui l’oublie risque de chercher longtemps au mauvais niveau.',
      'Notre base est à **Saint-Maurice** et nos techniciens se déplacent à Issy toute la semaine, soirs, samedis et dimanches compris. Ils y traitent aussi les [puces](/puces/issy-les-moulineaux), les [punaises de lit](/punaises-de-lit/issy-les-moulineaux), les [nids de guêpes](/destruction-nid-guepes/issy-les-moulineaux) et les rongeurs, sujet de notre page [dératisation à Issy-les-Moulineaux](/deratisation/issy-les-moulineaux).',
    ],
  },
  chiffres: [
    { valeur: '35 049 appartements', texte: 'et 2 025 maisons au recensement de 2023. L’Insee compte ici des logements, non des jardins ; mais un appartement posé contre un talus pose les mêmes questions qu’un pavillon.', source: INSEE_ISSY },
    { valeur: '5 749', texte: 'résidences principales isséennes ont été achevées de 2006 à 2020, soit 18,2 % de celles construites avant 2021. Un bâtiment jeune a lui aussi des joints, des terrasses et des traversées de réseaux à vérifier.', source: INSEE_ISSY },
    { valeur: '7 à 15 mm', texte: 'pour une ouvrière de fourmi charpentière, environ 19 mm pour sa reine. Si une fourmi de cette taille sort d’une terrasse en lames ou d’un châssis, c’est l’état du bois qu’il faut regarder.', source: WIKI_CAMPONOTUS },
    { valeur: 'Environ 20 ans', texte: 'de vie pour une reine Lasius niger. Une fourmilière installée dans un talus peut donc se rappeler à vous printemps après printemps, tant que le passage vers la maison reste ouvert.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Issy-les-Moulineaux, du petit bras de Seine au Fort : cinq haltes à explorer',
    intro: 'Les Îles, le Val-de-Seine, le Centre-ville, les Varennes, la Ferme, les Épinettes, les Hauts d’Issy : l’Insee découpe la commune en **sept grands quartiers**. Voici cinq haltes choisies comme le ferait un promeneur, du bord de l’eau jusqu’aux hauteurs, et ce qui peut, à chacune, conduire des fourmis à l’intérieur.',
    zones: [
      {
        nom: 'Au niveau du fleuve : les péniches du petit bras',
        texte: 'Sur le petit bras de la Seine, des péniches amarrées font face à des immeubles récents. À bord d’un bateau habité, le terrain se réduit à quelques jardinières et à des boiseries exposées à l’humidité. La visite porte sur les pots, la passerelle, les amarres, puis les encadrements et les planchers. Une sciure fine sous une pièce de bois mérite une photo : la fourmi charpentière s’intéresse au bois mouillé. Nous intervenons sur les péniches habitées comme dans un logement, avec un appât posé en petits points.',
        photo: photoVille('issy-les-moulineaux', 'petit-bras-de-seine.jpg', 'Le petit bras de la Seine à Issy-les-Moulineaux, ses péniches amarrées, ses berges boisées et ses immeubles récents', 'Le **petit bras de la Seine** : sur une péniche habitée, on examine d’abord les bacs de terre et les bois qui peuvent prendre l’eau.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Petit_Bras_de_Seine_@_Issy-les-Moulineaux_@_Paris_(30184037683).jpg'),
      },
      {
        nom: 'L’île Saint-Germain : une terrasse entre les massifs',
        texte: 'Parasols, haies, allée sablée et structure de bois tressé : au parc de l’île Saint-Germain, le mobilier de plein air côtoie les plantes de très près. Cette proximité existe aussi sur bien des terrasses privées. Elle appelle deux gestes, garder un espace libre entre feuillage et façade, et ne pas laisser un bois au contact de la terre détrempée. Dans les allées, les fourmis n’ont pas à être combattues ; l’université du Kentucky rappelle qu’elles aèrent le sol et recyclent les débris.',
        photo: photoVille('issy-les-moulineaux', 'ile-saint-germain-terrasse.jpg', 'Bâtiment blanc à galerie de bois, terrasse aux parasols repliés, haie et treillage tressé au parc de l’île Saint-Germain à Issy-les-Moulineaux', 'Parasols, haie et bois tressé sur l’**île Saint-Germain** : dès que plantes et boiseries se touchent, on vérifie l’humidité.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Issy-les-Moulineaux_(92)_%C3%8Ele_Saint-Germain_Parc_de_l%27Europe_209.jpg'),
      },
      {
        nom: 'Le parc de la Ferme : une résidence autour d’un sol vivant',
        texte: 'Pelouse, terre nue sous les arbres, bordure de pavés, petite estrade en arrondi, puis une haie et les premiers balcons : au parc de la Ferme, les transitions sont courtes. Dans une résidence dessinée de la sorte, une fourmi peut avoir son nid sous un pavé et son garde-manger dans une cuisine de plain-pied. Nous cherchons alors le dernier obstacle franchi, un bas de baie, une grille, un seuil. C’est ce point que l’on traite, puis que l’on ferme ; la pelouse, elle, reste tranquille.',
        photo: photoVille('issy-les-moulineaux', 'parc-de-la-ferme.jpg', 'Pelouse, bordure de pavés, ganivelle et arbres du parc de la Ferme au pied d’immeubles à balcons, à Issy-les-Moulineaux', 'Le **parc de la Ferme** : pavés, terre et haie se succèdent jusqu’aux façades. Le seuil est la vraie frontière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ferme_-_Issy-les-Moulineaux_(FR92)_-_2023-08-29_-_1.jpg'),
      },
      {
        nom: 'Sur le coteau : le parc Henri-Barbusse et ses murets',
        texte: 'Une allée qui descend, une pelouse inclinée, une rue en contrebas retenue par de petits murs : le parc Henri-Barbusse montre le coteau isséen en une seule image. Un muret qui retient la terre a deux visages. D’un côté il est enterré, de l’autre il est à l’air, et ses joints relient les deux. Si vous avez un ouvrage semblable derrière la maison, suivez la file du regard : disparaît-elle dans une fente ou passe-t-elle par-dessus ? La réponse change l’emplacement de l’appât.',
        photo: photoVille('issy-les-moulineaux', 'barbusse-pelouse-coteau.jpg', 'Allée en pente entre des pelouses et de grands arbres, au-dessus d’une rue bordée de murets, parc Henri-Barbusse à Issy-les-Moulineaux', 'Au **parc Henri-Barbusse**, la rue passe plus bas que l’herbe : sur un coteau, le sol n’a pas le même niveau des deux côtés d’un mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Henri_Barbusse_-_Issy-les-Moulineaux_(FR92)_-_2023-09-01_-_2.jpg'),
      },
      {
        nom: 'Sur les hauteurs : le Fort, ses talus plantés et ses loggias',
        texte: 'L’ancien fort d’Issy est devenu un écoquartier, achevé en 2013 selon Wikipédia. Escaliers clairs, talus plantés, clôtures de lattes et immeubles blancs à loggias y composent un paysage encore jeune. Dans des bâtiments de cette génération, nous vérifions le relevé d’étanchéité des terrasses, les bacs plantés, les coffrets techniques et le bas des coulissants. Si une file apparaît sur une loggia, le pot de fleurs voisin est interrogé avant la façade.',
        photo: photoVille('issy-les-moulineaux', 'fort-talus-plante.jpg', 'Immeubles blancs à loggias dorées, talus planté, escalier, clôture de lattes et chemin de l’écoquartier du Fort à Issy-les-Moulineaux', 'L’**écoquartier du Fort** : talus, escalier et immeubles à loggias. Le neuf se contrôle aux joints et dans les bacs.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Fort_d%27Issy-les-Moulineaux_(35115268275).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Issy-les-Moulineaux : quatre espèces entre talus, dalles, bois et chauffage',
    intro: 'Avant de choisir un traitement, il faut mettre un nom sur l’insecte. Deux questions font gagner du temps : quelle taille fait-il, et d’où vient-il, de la terre, du bois ou du mur ?',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'C’est la fourmi du talus et de la plate-bande. Brun-noir, **3 à 5 mm**, elle appartient à une colonie qui peut réunir de 5 000 à 15 000 membres selon la saison. Sur un terrain en pente, nous la cherchons du côté le plus haut, à l’endroit où la terre arrive au niveau d’une fenêtre, d’une ventilation ou d’un joint. L’appât fait ensuite le chemin inverse, de votre plinthe jusqu’à la reine.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : sur le coteau d’Issy, cherchez-la là où le talus rejoint le mur.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Ici, la pente ne compte plus. Cette fourmi jaune pâle de **1,5 à 2,5 mm** vit douze mois sur douze dans des immeubles **chauffés**, des hôpitaux ou des résidences. Nous la cherchons près d’un point d’eau, d’une plinthe ou d’un passage de tuyau. Traiter un seul appartement ne suffit pas toujours, puisque d’autres logements du même bâtiment peuvent en abriter : la recherche s’étend alors aux voisins, avec l’accord de chacun.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** ne dépend ni du talus ni du jardin : en immeuble chauffé, elle circule toute l’année.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Terrasse en lames, bardage, abri, volet, pièce de pont : tout bois qui **reste mouillé ou s’abîme** peut l’accueillir. Elle y creuse des galeries et rejette une sciure que l’on retrouve au pied de l’ouvrage. Ses essaimages se produisent surtout en mai et en juin, parfois jusqu’en août. Dans une ville tournée vers la Seine et ses jardins, elle rappelle une règle de bon sens : un bois qui sèche vieillit mieux.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sur une terrasse en bois ou une péniche isséenne, la sciure est l’indice à photographier.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé et discrète, elle loge sous les pavés, les dalles et l’herbe rase. Une marche de jardin, un pas japonais, un dallage posé sur sable peuvent la dissimuler. Dehors, elle ne justifie pas de traitement. Nous agissons seulement si sa file franchit le seuil d’une pièce, en appâtant au plus près de l’ouverture.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous une marche ou un pavé d’Issy, on la laisse ; dans l’entrée, on la traite.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Issy-les-Moulineaux : côté haut, côté bas, comment inspecter une maison sur un coteau',
    paras: [
      'Commencez par le **côté haut**, celui où le terrain monte vers la construction. La terre y est parfois plus élevée que le plancher intérieur, et le mur en garde l’humidité. Grille d’aération, soupirail, bas de fenêtre, joint de terrasse : dressez la liste de ce qui se trouve à moins d’une main du sol. Une file qui entre par là peut descendre le long de la cloison au lieu de monter du sol, ce qui déroute au premier abord.',
      'Passez ensuite au **côté bas**. C’est celui des garages, des caves semi-enterrées, des portes de service. Le sol y est dallé ou goudronné, la fourmi des gazons peut s’y loger sous un pavé descellé. Une porte de garage qui ferme mal laisse un jour continu au ras du sol. Entre ce garage et la cuisine, un tuyau ou un escalier suffit à tracer la route.',
      'Regardez enfin **ce qui traverse** : descente d’eaux pluviales, gaine électrique, conduite d’arrosage. L’université du Kentucky recommande de calfeutrer le pourtour des tuyaux et des câbles une fois l’entrée identifiée. Sur une pente, vérifiez aussi où s’écoule la pluie : une gouttière qui se déverse contre un poteau ou une terrasse en bois prépare le terrain de la charpentière.',
      'Et l’appartement du centre, loin de tout talus ? Il se lit autrement, par ses balcons, ses canalisations et ses cloisons. À Issy, **42,0 %** des ménages occupent leur logement depuis dix ans ou plus, indique l’Insee : votre mémoire est alors un outil précieux. Dites-nous en quel mois, dans quelle pièce et après quels travaux les fourmis se sont montrées les fois précédentes. Les insectes ailés, eux, font l’objet d’un article : [fourmis volantes à la maison](/blog/fourmis-volantes-maison).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Issy-les-Moulineaux (92130) : quatre étapes, du terrain au mur',
    etapes: [
      { t: 'Situer le logement', x: 'Au téléphone ou sur WhatsApp, nous vous demandons trois choses : une photo de la fourmi, l’étage de chaque côté du bâtiment et la présence éventuelle d’un talus, d’une terrasse ou d’un garage. Le devis qui en découle est gratuit, avec un traitement **dès 120 € TTC** pour un appartement et un montant étudié au cas par cas pour une maison ou un local ([détail des tarifs](/tarifs/fourmis)).' },
      { t: 'Faire le tour, dedans et dehors', x: 'Sur place, le technicien part de la file visible et remonte vers son origine. S’il y a un extérieur, il longe la façade à hauteur de terre et compare avec l’intérieur, pièce par pièce. Cette double lecture permet de savoir si l’on a affaire à un nid du sol, à une galerie dans le bois ou à une colonie abritée par le bâtiment.' },
      { t: 'Nourrir pour atteindre la reine', x: 'Un gel appât professionnel, retenu en fonction de l’espèce, est placé sur la route des ouvrières. Elles s’en chargent, regagnent le nid et le distribuent. Lorsqu’une fourmilière est accessible sous une dalle, dans un muret ou dans une boiserie, le technicien, titulaire du **Certibiocide**, y applique en plus un traitement ciblé.' },
      { t: 'Fermer le passage, puis juger', x: 'Un résultat se constate en général sous **48 h**, mais l’extinction complète peut demander plusieurs semaines. Quand la file a cessé, les entrées sont colmatées. Si l’activité persiste, un second passage est organisé. Vous bénéficiez d’**un an** de garantie sur les zones traitées et, sur demande, d’une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Issy-les-Moulineaux (92130) : cinq situations types sur un terrain en pente',
    cas: [
      { t: 'La chambre adossée au talus', x: 'Situation type : côté rue, la chambre est à l’étage ; côté jardin, sa fenêtre affleure l’herbe. Une file sombre descend du cadre vers la moquette. Le nid est dehors, à la jonction de la terre et du mur. Gel à l’intérieur, traitement localisé au pied de la façade, joint refait ensuite.' },
      { t: 'La terrasse en lames qui s’affaisse', x: 'Situation type : une lame plie sous le pas et de grosses fourmis apparaissent dans l’interstice. En dessous, un lambourdage gorgé d’eau. Les galeries sont traitées, puis la structure doit être séchée, ventilée et réparée, faute de quoi la charpentière retrouverait un abri à sa mesure.' },
      { t: 'Le garage en contrebas', x: 'Situation type : le sac de graines pour oiseaux est posé au sol, et une ligne brune le relie à la porte basculante. Nous déplaçons la nourriture, repérons le joint d’où sortent les ouvrières et appâtons derrière un obstacle, hors de portée des roues et des animaux.' },
      { t: 'La loggia du dernier étage', x: 'Situation type : trois bacs d’herbes aromatiques, un coussin de jardin, quelques fourmis noires devant le coulissant. L’exterminateur soulève les pots et inspecte la terre avant de toucher à la façade. Si la colonie vit dans un bac, c’est le bac qui est traité ou remplacé.' },
      { t: 'Le studio de passage', x: 'Situation type : l’occupant est là deux semaines par mois et découvre des fourmis à chaque retour. Une photo de la piste, un placard vidé de ses denrées ouvertes, un appât qui agit pendant l’absence : le calendrier du locataire devient un avantage pour le traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Talus commun, terrasse privative, logement loué : qui règle le traitement des fourmis à Issy ?',
    paras: [
      'Tout part de l’endroit où vit la colonie. Un talus, un jardin de résidence, un mur de soutènement appartiennent en général à la copropriété ; un bac sur votre loggia est à vous. Consultez le règlement de copropriété, qui précise ce qui est commun, privatif ou à jouissance exclusive, avant de demander un devis au nom de l’immeuble.',
      'En location, le bailleur doit remettre un logement décent (loi du 6 juillet 1989, article 6), ce qui exclut la présence de nuisibles d’après service-public.fr. Une entrée liée à un défaut du bâti se signale donc par écrit, avec la date, une vue de la file et une autre du mur concerné. Pour un entretien négligé, un jardin privatif laissé en friche par exemple, la charge peut revenir à l’occupant.',
      'Lorsque le syndic fait traiter des parties communes, la dépense de désinsectisation peut être répercutée au locataire parmi les charges récupérables. En cas de désaccord, rassemblez vos courriers et prenez conseil auprès de l’ADIL des Hauts-de-Seine ; un conciliateur de justice peut ensuite réunir les parties. Voir aussi notre article sur [la prise en charge des nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour éliminer des fourmis à Issy-les-Moulineaux ?', a: 'Comptez à partir de **120 € TTC** pour un appartement. Une maison sur plusieurs niveaux, une terrasse en bois, une péniche ou un local professionnel reçoivent un devis gratuit, ajusté à ce qu’il faut réellement inspecter et traiter.' },
    { q: 'Mon appartement est au premier côté rue et au niveau du jardin à l’arrière : quel côté inspecter ?', a: 'L’arrière d’abord. C’est là que la terre se rapproche des ouvertures. Regardez le bas des fenêtres, les grilles et les joints au ras de l’herbe, puis comparez avec l’endroit où la file apparaît à l’intérieur. Deux photos, une de chaque côté du mur, nous seront très utiles.' },
    { q: 'Des fourmis sortent d’un mur de soutènement : le mur est-il menacé ?', a: 'Leur présence ne permet pas de le dire. Elles profitent d’un joint creusé, qui a sa propre cause. Si le mur penche, gonfle ou se fissure, faites-le examiner par un professionnel du bâtiment. De notre côté, nous traitons seulement si la file gagne le logement.' },
    { q: 'J’habite l’écoquartier du Fort : dois-je prévenir le syndic pour une file sur ma loggia ?', a: 'Pas tout de suite. Commencez par vos propres pots et votre mobilier. Si la terre est saine et que les ouvrières viennent d’un joint de façade ou d’une descente d’eau, l’affaire dépasse votre lot : envoyez alors au syndic une photo, l’étage et l’orientation.' },
    { q: 'Traitez-vous les fourmis à bord d’une péniche habitée ?', a: 'Oui. L’inspection porte sur les bacs de terre, la passerelle, les denrées et surtout les bois humides. Le gel est placé dans des recoins secs, loin de l’eau. Précisez l’emplacement d’amarrage et les conditions d’accès au quai lorsque vous réservez.' },
    { q: 'Une crue de la Seine peut-elle faire entrer des fourmis dans les logements ?', a: 'Aucune règle ne permet de le prévoir. Ce qu’une montée des eaux laisse à coup sûr derrière elle, ce sont des bois et des murs mouillés. Faites-les sécher et surveillez les boiseries : la fourmi charpentière creuse le bois humide ou abîmé.' },
    { q: 'Ma terrasse en bois donne sur un jardin en pente : comment la protéger ?', a: 'Laissez circuler l’air sous les lames, écartez la terre des poteaux et dirigez l’eau de pluie ailleurs. Une fois par an, soulevez une lame ou glissez une lampe dessous. Un bois mou, une sciure claire ou de grosses fourmis justifient un avis avant que la réparation ne s’étende.' },
    { q: 'Le paillage de mes massifs favorise-t-il les fourmis ?', a: 'Collé à la façade, il les rapproche de vos murs. L’université de Californie conseille d’éloigner paillage et végétation des bâtiments. Gardez-le au centre des massifs et laissez une bande dégagée le long de la maison : vous verrez aussi plus vite une piste se former.' },
    { q: 'Faut-il détruire toutes les fourmilières du jardin avant l’été ?', a: 'Non. Au jardin, les fourmis aèrent la terre et recyclent les débris, rappelle l’université du Kentucky. Réservez le traitement à celles qui entrent chez vous ou qui abîment un ouvrage. Un nid au fond du terrain peut rester où il est.' },
    { q: 'Mon logement reste vide plusieurs mois par an : comment éviter une mauvaise surprise ?', a: 'Partez sans nourriture ouverte, sans soucoupe pleine et sans fuite sous l’évier. L’Insee recense 2 483 résidences secondaires et logements occasionnels à Issy ; dans un logement peu occupé, une file se découvre tard. Un voisin qui passe voir une fois par mois rend déjà service.' },
    { q: 'Les fourmis peuvent-elles venir d’une bouche d’aération ?', a: 'Elles peuvent emprunter toute ouverture qui communique avec leur nid, une ventilation comme un soupirail. Ne la bouchez jamais : l’air doit circuler dans un logement. Nous cherchons la fente au bord de la grille ou du conduit et la refermons sans gêner l’aération.' },
    { q: 'Quelle différence entre des fourmis ailées et un nid de guêpes dans un mur ?', a: 'Des fourmis ailées correspondent à un essaimage, épisode limité dans le temps ; des guêpes, elles, vont et viennent jour après jour par le même trou. Restez à distance et filmez la scène. Pour des guêpes, consultez [destruction d’un nid de guêpes à Issy](/destruction-nid-guepes/issy-les-moulineaux).' },
    { q: 'Puis-je arroser mon jardin après un traitement contre les fourmis ?', a: 'Attendez les consignes du technicien : tout dépend de l’endroit traité. Un gel posé à l’intérieur n’est pas concerné. Un produit appliqué au pied d’un mur, lui, ne doit pas être lessivé dans la foulée. Coupez l’arrosage automatique la veille du rendez-vous.' },
    { q: 'Les fourmis reviennent chaque printemps au même endroit : est-ce la même colonie ?', a: 'C’est tout à fait envisageable, puisqu’une reine Lasius niger peut vivre une vingtaine d’années. Si le passage n’a jamais été fermé, la route reste bonne. D’où l’intérêt d’un appât qui vise la colonie, suivi d’un colmatage, au lieu d’un aérosol renouvelé tous les ans.' },
    { q: 'Combien de temps faut-il pour voir la différence ?', a: 'En général, le recul s’observe sous **48 h**. Avec un appât, l’université de Californie situe la nette diminution entre 5 et 10 jours et prévoit plusieurs semaines pour une colonie entière. Une photo du même point, prise chaque soir, montre mieux l’évolution qu’un souvenir.' },
    { q: 'Mon chien passe ses journées dans le jardin : où sera posé le produit ?', a: 'Là où il ne va pas : dans une fente, derrière une plinthe, sous un élément fixe. Si un nid extérieur doit être traité, le technicien vous indique la zone et la durée pendant laquelle tenir l’animal à l’écart. Signalez-nous sa présence dès le premier échange.' },
    { q: 'Une urgence fourmis un dimanche à Issy-les-Moulineaux : à qui m’adresser ?', a: 'À nous, au **07 68 07 72 19** : la ligne couvre les sept jours de la semaine. Dites où se trouvent les insectes, qui dort dans la pièce et depuis quand vous les voyez. Une photo envoyée dans la foulée permet de préparer le matériel.' },
    { q: 'La garantie vaut-elle pour un talus ou un jardin entier ?', a: 'Non, elle s’applique aux zones traitées, pendant un an. Sur un coteau, d’autres colonies vivent dehors et peuvent y rester. Si les fourmis reviennent dans la pièce ou sur la terrasse où nous sommes intervenus, contactez-nous avec une image récente.' },
    { q: 'Desservez-vous aussi les villes qui entourent Issy-les-Moulineaux ?', a: 'Oui. À l’est, [Vanves](/fourmis/vanves) ; au sud, [Clamart](/fourmis/clamart) ; à l’ouest, [Meudon](/fourmis/meudon) ; et sur l’autre rive, [Boulogne-Billancourt](/fourmis/boulogne-billancourt). Paris, limitrophe au nord, fait également partie de nos déplacements.' },
    { q: 'Où trouver des explications sur la vie des fourmis avant de décider ?', a: 'Notre guide [mode de vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) décrit la reine, les ouvrières et l’essaimage. Pour mettre un nom sur la vôtre, comparez avec les photos de la page [espèces de fourmis](/fourmis).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_ISSY,
    WIKI_ISSY,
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
      titre: 'Se débarrasser des fourmis à Issy-les-Moulineaux (92130) : 7 réflexes de terrain',
      points: [
        '**Cherchez où la terre touche le mur** : ce n’est pas forcément au rez-de-chaussée.',
        '**Photographiez les deux faces** de l’entrée, dedans et dehors.',
        '**Séparez les cas** : jardin, bois mouillé, dallage ou immeuble chauffé n’appellent pas le même traitement.',
        '**Laissez le talus en paix** si aucune file ne pénètre dans le logement.',
        '**Visez la reine** avec un appât adapté à l’espèce, pas les passantes avec un aérosol.',
        '**Prévoyez dès 120 € TTC** en appartement, un devis gratuit pour une maison, une péniche ou un local ([tarifs](/tarifs/fourmis)).',
        '**Conservez l’attestation** : l’intervention est garantie un an sur les zones traitées.',
      ],
    },
    barometre: 'Relief, logements, tailles des fourmis, délais d’action de l’appât : les données de cette page proviennent d’organismes publics, d’universités ou d’encyclopédies, listés tout en bas. Un insecte vous intrigue ? Passez-le au crible de notre [outil d’identification](/identifier-nuisible).',
    interventionNote: 'Vous voulez savoir comment se déroule une visite, quel que soit le type de logement ? La page [traitement des fourmis](/services/fourmis) reprend chaque étape, de la photo de départ au contrôle final.',
    methodes: {
      titre: 'Traitement anti-fourmis à Issy : quel geste pour quel niveau du bâtiment ?',
      intro: 'Sur un coteau, une même maison peut avoir un garage enterré, une cuisine de plain-pied et une chambre au ras d’un massif. La méthode s’ajuste à chaque niveau.',
      items: [
        { t: 'Niveau enterré : dégager, puis appâter', x: 'Cave ou garage se vident le long des murs. On retire les graines et les cartons, on suit la file jusqu’au joint, et le gel est posé derrière un obstacle.' },
        { t: 'Niveau du jardin : traiter le contact', x: 'La zone à surveiller est la ligne où la terre rencontre la façade. Un nid accessible à cet endroit reçoit un traitement ciblé, sans étendre le produit à la pelouse.' },
        { t: 'Étages : suivre l’eau et les câbles', x: 'Loin du sol, les passages de canalisations et les plinthes guident la recherche. L’appât va au plus près de la sortie, et les logements voisins sont interrogés si l’espèce est la pharaon.' },
        { t: 'Bois extérieur : assécher et réparer', x: 'Pour la charpentière, traiter les galeries n’est que la moitié du travail. Une pièce qui reste mouillée doit être remplacée ou mise hors d’eau.' },
        { t: 'Aucun niveau : le fumigène', x: 'L’université du Kentucky explique que les diffuseurs automatiques n’atteignent pas les insectes cachés. Un talus, un muret ou une cloison échappent à ce nuage.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Issy-les-Moulineaux : six bonnes raisons de demander un œil extérieur',
      items: [
        { t: 'Pour ne pas se tromper d’étage', x: 'Nous confrontons le plan du logement et le niveau réel du terrain.' },
        { t: 'Pour ne pas se tromper de fourmi', x: 'L’espèce détermine l’appât ; une photo nette lève déjà bien des doutes.' },
        { t: 'Pour doser juste', x: 'Nos techniciens Certibiocide appliquent un produit professionnel là où il est utile, et nulle part ailleurs.' },
        { t: 'Pour connaître la dépense', x: 'Le devis est gratuit et précède le rendez-vous.' },
        { t: 'Pour convaincre un tiers', x: 'Bailleur, syndic ou service d’hygiène peuvent recevoir l’attestation d’intervention.' },
        { t: 'Pour choisir votre moment', x: 'Soir, samedi, dimanche : nous intervenons aussi quand la maison est occupée, en véhicule banalisé si vous le souhaitez.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Issy-les-Moulineaux : préparer le terrain, au sens propre',
      faire: [
        'Dégager une **bande d’inspection** au pied de la façade.',
        'Repérer l’**heure** à laquelle la file est la plus fournie.',
        'Ranger les **graines** et les croquettes dans un seau à couvercle.',
        'Vérifier si une **gouttière** coule contre une boiserie.',
        'Prévoir la **clé** du garage, de la cave ou du portillon.',
      ],
      eviter: [
        'Retourner le **talus** à la bêche pour trouver la reine.',
        'Verser de l’**essence** ou de l’eau de Javel dans la terre.',
        'Arroser au **jet** le mur où passe la piste.',
        'Obturer une **grille d’aération**.',
        'Démonter seul une **terrasse** fragilisée.',
      ],
      note: 'Vous avez déjà employé un produit ? Gardez l’emballage : son nom nous aide à choisir l’emplacement de l’appât.',
    },
    tarifsIntro: 'Appartement en étage, maison sur coteau, péniche ou bureaux : l’inspection n’a pas la même étendue. Le traitement démarre à 120 € TTC pour un appartement, et tout autre lieu fait l’objet d’un devis gratuit, établi avec vos photos.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Issy : la zone traitée, sa limite et votre part',
      paras: [
        'Imaginez une file traitée sous la fenêtre côté jardin. Si elle se reforme au même endroit au cours des douze mois, la garantie s’applique : vous nous envoyez une photo, nous revenons contrôler et compléter le traitement si nécessaire. Si d’autres fourmis s’installent dans un garage où nous n’avons rien fait, il s’agit d’une nouvelle demande.',
        'Votre part tient en peu de choses : laisser l’appât en place, réparer un bois mouillé que nous vous avons signalé, garder le pied du mur dégagé. Sur un terrain incliné, la pluie déplace la terre ; un coup d’œil après l’hiver permet de vérifier qu’elle n’a pas recouvert un joint ou une grille.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, restaurants et foyers isséens : contenir les fourmis sans perturber l’activité',
      intro: 'L’Insee dénombre à Issy **14 hôtels**, soit 1 285 chambres, et **4 résidences de tourisme** ou assimilées, avec 1 848 places de lit. Les immeubles de bureaux du Val de Seine complètent ce paysage professionnel.',
      items: [
        { t: 'Hôtellerie et résidences de tourisme', x: 'Kitchenettes, buffets et réserves de linge sont inspectés pendant les heures creuses. La chambre concernée est traitée sans immobiliser tout l’étage.' },
        { t: 'Bureaux du Val de Seine', x: 'Tisanerie, plantes d’intérieur, faux plancher : nous cherchons la source avant l’arrivée des équipes ou après leur départ.' },
        { t: 'Restaurants et commerces de bouche', x: 'Le règlement (CE) 852/2004 impose de maîtriser les nuisibles. Nous travaillons cuisine à l’arrêt et remettons une attestation à joindre au dossier d’hygiène.' },
        { t: 'Foyers et Ehpad', x: 'Le traitement est préparé avec l’encadrement : emplacements hors d’atteinte, résidents prévenus, appât posé en dehors des heures de repas.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des fourmis à Issy-les-Moulineaux : cinq contrôles après l’hiver',
      items: [
        { t: 'La ligne de terre', x: 'Elle doit rester sous les seuils, les grilles et le bas des fenêtres. Une pelletée retirée évite parfois une saison de passages.' },
        { t: 'Le muret', x: 'Joints creusés, pierres descellées, plantes qui écartent la maçonnerie : notez-les avant les beaux jours.' },
        { t: 'L’eau de pluie', x: 'Suivez son trajet pendant une averse. Elle ne devrait finir ni contre un poteau ni sous une terrasse.' },
        { t: 'Le mobilier de jardin', x: 'Coussins, coffres et bois de chauffage hivernent au sec, à distance de la façade.' },
        { t: 'La porte du bas', x: 'Un joint de seuil neuf sur le garage ou la cave ferme la voie la plus directe vers la maison.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Issy-les-Moulineaux (92130) : quand la file ne peut pas attendre lundi',
      paras: [
        'Une chambre d’enfant traversée par une colonne, des insectes ailés qui jaillissent d’une boiserie, une cuisine de restaurant à quelques heures du service : dites-nous qu’il s’agit d’une **urgence**. Notre société de désinsectisation répond au **07 68 07 72 19**, y compris le soir et le week-end.',
        'Pendant l’appel, restez près de la file et décrivez ce que vous voyez : taille, couleur, sens de la marche, côté haut ou côté bas du logement. L’**exterminateur** arrive ainsi avec une première hypothèse et l’appât qui convient.',
      ],
    },
    mairieNote: 'Pour une fourmilière dans un parc ou sur un trottoir d’Issy-les-Moulineaux, le signalement se fait auprès des services municipaux. Dans une résidence, le jardin et les talus communs relèvent du syndic ; à l’intérieur du logement, voyez avec le propriétaire.',
  },
}

export default fiche
