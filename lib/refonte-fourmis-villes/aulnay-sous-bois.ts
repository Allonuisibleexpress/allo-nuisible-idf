// Fourmis à Aulnay-sous-Bois (93600) : page refondue le 23/12/2026, écrite pour la ville. Angle : l’année de construction du logement.
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/aulnay-sous-bois.txt).
// Aucune mention de Tapinoma. Pas de lien vers la page département (absente). Voisines citées : celles que le dossier confirme.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('93005', 'Aulnay-sous-Bois')
const INSEE = { label: 'Insee, dossier complet, Aulnay-sous-Bois (93005) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93005' }
const WIKI_AUL = wiki('Aulnay-sous-Bois', 'occupation des sols, quartiers, Vieux Pays, gare de 1875, lotissement du Parc, Rose-des-Vents, canal de l’Ourcq, Morée, parcs, climat, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'De quand date votre logement ? À Aulnay-sous-Bois, cette question vaut un début de diagnostic. Un mur du Vieux Pays, un pavillon de lotissement, un immeuble de 1970 et une résidence neuve n’offrent pas la même porte aux fourmis. Donnez-nous l’époque et une photo de l’insecte : nous saurons par où commencer, et comment faire parvenir l’appât à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Aulnay-sous-Bois (93600) : des fourmis dans des logements de tous les âges',
    paras: [
      'Aulnay-sous-Bois rassemble **87 599 habitants** sur **16,15 km²**. Un village groupé autour de Saint-Sulpice, un chemin de fer en 1875, des terrains vendus par lots, puis de grands ensembles à partir de 1969 : la ville s’est construite par à-coups. D’après Wikipédia, les zones pavillonnaires couvrent **44 %** du territoire, les zones industrielles 30 %, les parcs 15 % et les grands ensembles 11 %.',
      'Chaque époque a laissé ses points faibles. Le mortier se creuse, le bois d’un appentis pourrit, le joint d’une baie se rétracte, une gaine relie dix cuisines. Une **société de désinsectisation** qui poserait le même produit partout passerait à côté du sujet. Nous commençons donc par le bâtiment, puis par l’espèce, et le choix du traitement vient en dernier.',
      'Notre équipe est basée à **Saint-Maurice** et se déplace sept jours sur sept, soirées et week-ends compris. Vous hésitez encore sur l’insecte ? Nous intervenons aussi à Aulnay pour les [punaises de lit](/punaises-de-lit/aulnay-sous-bois), les [rats et souris](/deratisation/aulnay-sous-bois), les [nids de guêpes](/destruction-nid-guepes/aulnay-sous-bois) et les [nids de frelons](/destruction-nid-frelon/aulnay-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '65,2 %', texte: 'des résidences principales achevées avant 2021 datent de 1946 à 1990, soit 20 372 logements sur 31 251. C’est l’époque des pavillons d’après-guerre et des grands ensembles, deux terrains très différents pour nous.', source: INSEE },
    { valeur: '4 493', texte: 'résidences principales sont antérieures à 1946. L’Insee recense des logements, jamais des insectes ; mais dans des murs de cet âge, nous vérifions les joints et les boiseries avant le reste.', source: INSEE },
    { valeur: '20 ans environ', texte: 'de vie pour une reine de fourmi noire des jardins. Elle peut donc survivre à plusieurs réfections de cuisine, et relancer la colonie à chaque printemps si l’appât ne lui parvient pas.', source: WIKI_LASIUS },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière de fourmi pharaon, l’espèce des bâtiments chauffés. À cette taille, une fente à peine visible entre une plinthe et le carrelage lui suffit.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Aulnay-sous-Bois : cinq époques de construction, cinq portes d’entrée',
    intro: 'Remontons le temps, du plus ancien au plus récent. À chaque étape, un lieu d’Aulnay sert de repère ; il illustre une époque, il ne désigne pas une adresse infestée. Cherchez la période la plus proche de votre logement et regardez aux endroits indiqués.',
    zones: [
      {
        nom: 'Le Vieux Pays, avant le chemin de fer',
        texte: 'L’église Saint-Sulpice date du XIIe siècle, et le quartier qui l’entoure est l’ancien village d’Aulnay. Dans une construction ancienne, le mur n’est pas un bloc : il contient des vides, des reprises, des enduits de plusieurs âges. Une file peut y disparaître à hauteur de plinthe et ressortir deux mètres plus loin. Nous suivons les ouvrières au lieu de sonder au hasard, car elles connaissent le mur mieux que nous.',
        photo: photoVille('aulnay-sous-bois', 'saint-sulpice-2.jpg', 'L’église Saint-Sulpice d’Aulnay-sous-Bois, murs clairs, contreforts de pierre et toits de tuiles, avec un jeune pin et des massifs au premier plan', 'L’**église Saint-Sulpice**, repère du Vieux Pays : dans un mur ancien, reprises et enduits superposés brouillent la piste des fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Sulpice_-_Aulnay_Bois_-_2020-08-22_-_1.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq, ouvert en 1813',
        texte: 'Creusé à partir de 1803, le canal longe la pointe sud-est de la commune, du côté de Livry-Gargan. Les talus herbeux et les alignements d’arbres conviennent aux espèces du sol, qui n’ont aucune raison d’en être chassées. Pour un jardin voisin, le point à surveiller est ailleurs : clôture, traverse de bordure, plancher de cabane, tout ce qui est en bois et reste en contact avec une terre fraîche. C’est là que la charpentière pourrait s’installer.',
        photo: photoVille('aulnay-sous-bois', 'canal-ourcq-berges.jpg', 'Le canal de l’Ourcq rectiligne à Aulnay-sous-Bois, entre deux talus herbeux, une barrière de bois et des rangées d’arbres sans feuilles', 'Le **canal de l’Ourcq** en fin d’automne : sur le talus, les fourmis sont chez elles ; dans votre abri de jardin, on vérifie le bois.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_Aulnay_Bois_3.jpg'),
      },
      {
        nom: 'Les lotissements du Parc, après 1883',
        texte: 'La gare ouvre en 1875 et, au sud, le quartier du Parc sort de terre à partir de 1883, sur un reste de la forêt de Bondy. Les grandes propriétés sont découpées et vendues par lots. Chanteloup, Nonneville et le Centre-Gare gardent ce paysage de pavillons. Une maison de lotissement a changé au fil des familles : garage accolé, cuisine agrandie, véranda. La jonction entre la partie ancienne et l’ajout est le premier endroit que nous éclairons à la lampe.',
        photo: photoVille('aulnay-sous-bois', 'avenue-nonneville-ancienne.jpg', 'Carte postale ancienne : l’avenue de Nonneville à Aulnay-sous-Bois, commerces à stores, maisons à étage et jardins clos', 'L’**avenue de Nonneville** sur une carte postale : depuis, les maisons de ce type ont pu gagner un garage ou une véranda, et donc un raccord.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Aulnay-sous-Bois.Avenue_de_Nonneville.jpg'),
      },
      {
        nom: 'Les grands ensembles du nord, à partir de 1969',
        texte: 'La Rose-des-Vents est édifiée à partir de 1969 pour loger les salariés d’une usine automobile voisine. Les Mille-Mille, les Étangs, les Merisiers complètent ce nord de la ville, où l’on trouve aussi des pavillons, aux Perrières et aux Ormes. Dans un immeuble de cette génération, les cuisines se superposent et partagent leurs arrivées d’eau. Une fourmi jaune minuscule y pose une question collective : qui d’autre en voit, au-dessus et en dessous ?',
        photo: photoVille('aulnay-sous-bois', 'parc-ballanger-2.jpg', 'Les vallons du parc Robert-Ballanger à Aulnay-sous-Bois, des pelouses, un plan d’eau et des tours au loin', 'Les pelouses du **parc Robert-Ballanger** et des tours à l’horizon : l’herbe pour les fourmis des gazons, le chauffage pour la pharaon.', 'Hervé Suaudeau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Aulnay-sous-Bois,_Parc_Robert_Ballanger.jpg'),
      },
      {
        nom: 'La ville récente, depuis 2006',
        texte: 'L’Insee compte 3 952 résidences principales achevées entre 2006 et 2020, soit une sur huit. La gare a été modernisée de 2009 à 2016, et une station du futur métro est attendue au nord de la commune. Dans le neuf, on accuse vite le chantier. Le plus utile est de regarder les trois raccords qui travaillent les premières années : le bas de la baie vitrée, le tour des tuyaux sous l’évier, la jonction entre la terrasse et la façade.',
        photo: photoVille('aulnay-sous-bois', 'gare.jpg', 'La gare d’Aulnay-sous-Bois, longue façade de briques claires ajourée au-dessus d’un rez-de-chaussée vitré', 'La **gare d’Aulnay** et sa façade de briques refaite : un bâtiment neuf a, lui aussi, ses joints et ses passages de câbles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Aulnay_Bois_-_Aulnay-sous-Bois_(FR93)_-_2022-08-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à connaître à Aulnay-sous-Bois, et le type de logement où on les attend',
    intro: 'L’âge du bâtiment oriente la recherche, l’insecte la confirme. Une photo nette, prise de près sur une feuille blanche, permet en général de séparer ces quatre profils. Elles n’acceptent pas toutes le même appât, ne logent pas au même endroit et ne se traitent pas de la même manière.',
    items: [
      {
        nom: 'Fourmi noire des jardins (Lasius niger) : la maison sur son terrain',
        texte: 'Brun-noir, **3 à 5 mm**, elle forme des colonies de 5 000 à 15 000 individus selon la saison. Le nid est creusé dans la terre, contre un soubassement ou sous un dallage. Dans une ville où l’Insee dénombre 13 095 maisons, c’est la première hypothèse quand une file traverse un cellier ou une cuisine ouverte sur le jardin. Sa reine continue de pondre quoi qu’il arrive aux ouvrières : le traitement doit l’atteindre.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pavillon aulnaysien, elle entre par le bas, au ras du sol extérieur.' },
      },
      {
        nom: 'Fourmi pharaon (Monomorium pharaonis) : l’immeuble chauffé',
        texte: 'Une poussière jaune pâle qui avance en ligne, même en février : voilà le signalement. Elle vit toute l’année dans les **bâtiments chauffés**, immeubles, hôpitaux ou résidences. Le jardin ne l’intéresse pas. Comme elle peut occuper plusieurs logements reliés par les mêmes conduits, un traitement isolé risque de la laisser en place à l’étage voisin.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble aulnaysien, comparez vos observations avec celles du palier avant de nous appeler.' },
      },
      {
        nom: 'Fourmi charpentière (Camponotus ligniperda) : le bois qui a pris l’eau',
        texte: 'Avec ses **7 à 15 mm**, elle impressionne. Elle creuse le bois **humide ou abîmé** : pied de poteau, bas de porte de garage, solive sous une fuite. La sciure rejetée au sol est son meilleur indice. Ses individus ailés volent surtout de mai à juin, parfois jusqu’en août. La traiter sans réparer la fuite, c’est lui garder la chambre libre.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **charpentière** : à Aulnay, pensez aux abris, aux portes de garage et aux vieux planchers qui ont été mouillés.' },
      },
      {
        nom: 'Fourmi des gazons (Tetramorium) : la pelouse et le dallage',
        texte: 'Petite, brun foncé, elle occupe les pelouses, les dalles et les pavés. On remarque surtout la terre fine qu’elle remonte entre deux carreaux. Tant qu’elle reste dehors, notre conseil est de ne rien faire. Un seuil mal jointoyé peut lui ouvrir le salon ; à ce moment-là, le traitement se limite au passage.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : un petit tas de terre entre deux dalles de votre allée, et rien de plus à signaler.' },
      },
    ],
  },
  local: {
    titre: 'Un nom d’arbre, une rivière enterrée, des maisons agrandies : ce qui explique les fourmis à Aulnay',
    paras: [
      'Aulnay viendrait du latin « alnetum », un endroit planté d’aulnes. La Morée et le Sausset arrosaient ces terres ; la première a été enterrée au XXe siècle et ne se voit plus dans la commune. Pour autant, un terrain ne perd pas sa mémoire d’un coup. Si votre cave sent le moisi ou si le bas d’un mur reste sombre après la pluie, regardez les bois voisins : une porte, une étagère fixée au mur, une plinthe gonflée. La charpentière cherche ce genre de matière, et l’humidité intéresse aussi votre maçon.',
      'L’**agrandissement** des maisons compte aussi. Quand une pièce est ajoutée à une maison, deux fondations, deux sols et deux murs se rencontrent. Le raccord est couvert par une plinthe ou par un joint, puis on l’oublie. Les années passent, le joint se fend. Nous demandons donc si la cuisine se trouve dans la partie d’origine ou dans l’extension, et nous cherchons la file le long de cette ligne. Ce contrôle simple évite de déplacer inutilement les meubles.',
      'Vient ensuite la durée. Plus d’un ménage aulnaysien sur deux (**52,8 %**) habite le même logement depuis dix ans ou plus. Cette stabilité est une chance pour nous : vous savez si les fourmis reviennent chaque avril, si elles ont changé de pièce après des travaux, si un voisin en parle aussi. Une colonie dont la reine vit une vingtaine d’années peut très bien être plus ancienne que votre cuisine équipée. Racontez-nous cette histoire, elle vaut plus qu’un long examen à la loupe.',
      'Reste le dehors. La commune compte **153 hectares d’espaces verts**, du parc du Sausset au parc Dumont. L’université du Kentucky rappelle que les fourmis y aèrent le sol et y recyclent les débris. Dans votre propre jardin, gardez la même règle : on intervient quand elles entrent ou quand elles abîment un bois, pas parce qu’on les aperçoit au pied d’un rosier. À la belle saison, un envol d’insectes ailés peut surprendre ; notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) aide à faire la part des choses.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Aulnay-sous-Bois (93600) : quatre temps, du plan de la maison au dernier joint',
    etapes: [
      { t: 'Dater et photographier', x: 'Par WhatsApp ou au téléphone, dites-nous l’époque du logement, les travaux récents et la pièce touchée, avec une image de la fourmi. Nous répondons par une espèce probable et un prix : **dès 120 € TTC** pour un appartement, devis gratuit pour une maison, un jardin ou un local professionnel. Le détail figure sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Lire le bâtiment', x: 'Sur place, le technicien suit la file à la lampe et note les raccords : ancien et neuf, carrelage et plinthe, mur et tuyau. Il sort ensuite faire le tour de la maison, ou demande à voir la gaine et les locaux communs dans un immeuble. L’espèce est confirmée à l’œil sur un individu vivant ou mort.' },
      { t: 'Nourrir la colonie avec l’appât', x: 'Un **gel appât professionnel** adapté à l’espèce est déposé en points minuscules, là où passent les ouvrières. Elles le rapportent au nid et le partagent jusqu’à la reine : l’élimination de la colonie se joue à ce moment, loin de vos yeux. Un nid accessible, dehors ou dans une boiserie, reçoit en plus un traitement ciblé. Nos techniciens détiennent le **Certibiocide**.' },
      { t: 'Fermer, puis garantir', x: 'Une fois les ouvrières parties, le passage est colmaté, ou signalé s’il demande un artisan. Les premiers effets se voient en général sous **48 h**. Un contrôle et un second passage sont prévus si besoin. Vous recevez une attestation pour votre bailleur ou votre syndic, et une **garantie d’un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Aulnay-sous-Bois (93600) : cinq cas types, de la vieille remise à la baie toute neuve',
    cas: [
      { t: 'Cas type : la remise devenue bureau', x: 'Une dépendance ancienne a été isolée et chauffée. Des fourmis noires apparaissent sous la fenêtre, là où le doublage neuf cache le vieux mur. On ne démonte rien : l’appât est posé à la sortie de la file, les ouvrières l’emportent derrière la cloison, et le bas du doublage est jointoyé ensuite.' },
      { t: 'Cas type : la cuisine dans l’extension', x: 'Un pavillon des années 1930 a reçu une cuisine à l’arrière vers 1990. Chaque printemps, la file longe exactement la ligne où les deux carrelages se touchent. Le nid est sous la terrasse, contre la fondation la plus ancienne. Gel au raccord, traitement du nid, puis joint souple entre les deux sols.' },
      { t: 'Cas type : la même colonne d’eau, trois logements', x: 'Au quatrième, une famille voit de minuscules fourmis jaunes près du siphon. Au cinquième aussi, mais personne ne l’avait dit. Nous conseillons de prévenir le bailleur avec la liste des étages concernés, afin que les logements touchés soient traités dans la même période et avec le même appât.' },
      { t: 'Cas type : la porte de garage en bois', x: 'Le bas du battant touche une flaque à chaque averse. De grosses fourmis sombres y circulent et une sciure claire s’accumule dans l’angle. Après le traitement des galeries, il reste à remplacer la planche molle et à renvoyer l’eau ailleurs, faute de quoi le bois redeviendra accueillant.' },
      { t: 'Cas type : la terrasse posée l’an dernier', x: 'Les locataires d’un logement récent trouvent des fourmis sous la baie dès les premiers beaux jours. Le joint entre la dalle et le seuil s’est ouvert de quelques millimètres. Un seul point d’entrée, une seule pièce : c’est un traitement court, suivi d’un signalement écrit pour faire reprendre ce joint.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans un logement d’Aulnay-sous-Bois : qui paie, selon que vous louez ou possédez ?',
    paras: [
      'La ville compte **53,4 %** de ménages locataires et **45,1 %** de propriétaires. Si vous louez, la règle de départ est l’article 6 de la loi du 6 juillet 1989 : le logement remis doit être décent et exempt de nuisibles. Informez votre bailleur par écrit, en indiquant la date, les pièces et l’état des joints ou des bois autour de la file. Gardez une copie de ce message.',
      'L’âge du bâtiment pèse alors dans la discussion. Un raccord d’extension ouvert, une porte pourrie ou un mur qui boit l’eau relèvent plutôt du propriétaire. Une file attirée en cours de bail par de la nourriture laissée ouverte se discute autrement. Personne ne peut trancher à distance : en cas de blocage, l’ADIL informe gratuitement et un conciliateur de justice peut rapprocher les points de vue.',
      'En immeuble, la cave, le hall et les gaines dépendent du syndic ou du bailleur, qui commande l’intervention. Le coût de la désinsectisation des parties communes peut ensuite entrer dans les charges récupérables. Et si vous êtes propriétaire de votre pavillon, la décision comme la facture vous reviennent. D’autres situations sont expliquées dans [nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon pavillon de Nonneville a été agrandi deux fois : où chercher l’entrée des fourmis ?', a: 'Le long des raccords, d’abord à l’intérieur, ensuite dehors. Une ligne de carrelage qui change, une plinthe interrompue ou une marche entre deux pièces signale la rencontre de deux constructions. Repérez à quel endroit la file croise cette ligne et photographiez-le.' },
    { q: 'Combien faut-il prévoir pour traiter les fourmis à Aulnay-sous-Bois ?', a: 'Pour un appartement, le traitement commence à **120 € TTC**. Une maison, un jardin ou une entreprise reçoit un devis gratuit, calculé d’après vos photos. Vous trouverez les critères sur la page [tarifs du traitement anti-fourmis](/tarifs/fourmis).' },
    { q: 'J’habite la Rose-des-Vents et je vois des fourmis en hiver : est-ce normal ?', a: 'Ce n’est pas le rythme des fourmis du jardin. Une file en plein hiver, dans un immeuble chauffé, fait penser à la fourmi pharaon, surtout si les insectes sont jaune pâle et mesurent moins de 3 mm. Prévenez votre bailleur par écrit et demandez aux voisins s’ils en ont aussi.' },
    { q: 'Les maisons du Vieux Pays sont-elles plus exposées que les autres ?', a: 'Pas forcément. Un mur ancien offre davantage de vides, mais une maison bien jointoyée et sèche tient mieux qu’un logement récent dont le seuil s’est ouvert. L’état des joints compte plus que la date gravée sur le linteau.' },
    { q: 'Mon logement a moins de cinq ans : faut-il prévenir le vendeur ou une entreprise de désinsectisation ?', a: 'Les deux démarches n’ont pas le même but. Le traitement vise la colonie ; le joint défectueux, lui, se signale par écrit à celui qui vous a vendu ou loué le bien. Notre attestation indique où passaient les fourmis, ce qui facilite l’échange.' },
    { q: 'Le canal de l’Ourcq est au bout de ma rue : faut-il traiter la clôture ?', a: 'Seulement si vous y trouvez de la sciure ou de grosses fourmis qui entrent dans le bois. Une clôture saine n’a pas besoin de produit. Dégagez la terre au pied des poteaux et remplacez les lames ramollies : c’est la meilleure protection.' },
    { q: 'Nous avons un cabanon au fond du jardin à Chanteloup : peut-il abriter le nid ?', a: 'Oui, sous son plancher ou dans une planche humide. Soulevez ce qui est posé à même le sol, par temps sec, et regardez s’il y a de la terre fine ou de la sciure. Ne videz pas de produit dessus : une photo suffit pour décider de la suite.' },
    { q: 'Des fourmis dans l’atelier d’une zone d’activité : intervenez-vous pour les entreprises ?', a: 'Oui, bureaux, ateliers et commerces. Le coin repas est en général le point de départ de la recherche. Nous fixons l’horaire avec le responsable du site et nous laissons une attestation. Le prix est établi sur devis, après échange de photos.' },
    { q: 'Mon immeuble va être rénové : faut-il traiter les fourmis avant ou après les travaux ?', a: 'Avant, si la file est active, car un chantier déplace les ouvrières et cache les passages derrière du neuf. Profitez ensuite des travaux pour faire fermer les tours de tuyaux. Prévenez le maître d’ouvrage : une gaine ouverte se rebouche facilement pendant le chantier, moins bien une fois le mur refermé.' },
    { q: 'Une fourmilière sous le trottoir devant ma maison : qui s’en occupe ?', a: 'La voie publique dépend de son gestionnaire, pas de vous. Ces fourmis ne posent un problème chez vous que si une file franchit votre seuil. Dans ce cas, nous traitons à l’entrée de la maison, sur votre terrain, sans toucher au trottoir.' },
    { q: 'Peut-on vous joindre en urgence le soir à Aulnay-sous-Bois ?', a: 'Oui, au **07 68 07 72 19**, tous les jours, en soirée et le week-end. Décrivez la pièce, l’espèce si vous l’avez identifiée et la présence d’un jeune enfant. L’horaire du traitement est convenu avec vous selon le planning.' },
    { q: 'Pourquoi les fourmis reviennent-elles chaque année au même mois ?', a: 'Parce que la colonie n’a jamais disparu : elle a seulement ralenti pendant l’hiver. Tant que la reine vit, les ouvrières reprennent la route au retour de la douceur. Un appât qui atteint le nid interrompt ce cycle, un coup d’éponge ne fait que le reporter.' },
    { q: 'Je viens de refaire ma cuisine et les fourmis ont changé de place : que s’est-il passé ?', a: 'Vous avez fermé leur ancien passage sans toucher au nid. Elles en ont trouvé un autre, derrière un meuble ou le long d’un tuyau. Montrez-nous des photos d’avant et d’après : la différence indique le chemin probable.' },
    { q: 'Quelle différence entre un gel appât et une poudre du commerce ?', a: 'Le gel est un aliment que les ouvrières transportent et partagent. Plus que la forme du produit, c’est ce transport qui compte : sans lui, seules les fourmis de passage sont touchées et la reine poursuit sa ponte.' },
    { q: 'Le technicien va-t-il démonter mes meubles ou percer un mur ?', a: 'Non, ce n’est pas le but. L’appât se place dans les fentes existantes et les ouvrières font le reste du trajet. Il peut vous demander de vider le dessous de l’évier ou d’avancer un meuble léger pour voir la plinthe.' },
    { q: 'Nous avons des poules et un potager : le traitement est-il compatible ?', a: 'Dites-le dès le premier appel. Le gel se pose à l’intérieur ou dans des boîtes fermées, à l’écart du poulailler et des planches de culture. Si les fourmis restent au jardin, nous vous conseillerons simplement de ne pas traiter.' },
    { q: 'Comment distinguer une trace de charpentière d’un trou de vrillette ?', a: 'La charpentière est visible : grande fourmi sombre, sciure au pied de la pièce, bois humide autour. Des trous ronds sans fourmi orientent vers un autre insecte. Notre outil [identifier un nuisible](/identifier-nuisible) vous aide à comparer, photo à l’appui.' },
    { q: 'Que couvre exactement la garantie d’un an ?', a: 'Les zones traitées, telles qu’elles sont notées sur l’attestation. Si les fourmis y reviennent dans l’année, vous nous appelez et nous reprenons le traitement. Une autre pièce, avec une autre file, fait l’objet d’un nouvel examen.' },
    { q: 'Intervenez-vous aussi à Livry-Gargan, à Sevran et à Villepinte ?', a: 'Oui. Du côté du canal, voyez notre page [fourmis à Livry-Gargan](/fourmis/livry-gargan). Nous nous déplaçons aussi à Sevran, dont une station de tramway dessert Chanteloup, et à Villepinte, avec qui Aulnay partage le parc du Sausset. La méthode est la même : voir [traitement des fourmis](/services/fourmis).' },
    { q: 'Quels renseignements réunir avant de demander un devis à Aulnay ?', a: 'L’époque de construction, même approximative, les agrandissements ou travaux récents, la pièce et le mois où tout a commencé. Ajoutez deux images : la fourmi de près, le mur de loin. Envoyez le tout par WhatsApp ou appelez le **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_AUL,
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
      titre: 'Se débarrasser des fourmis à Aulnay-sous-Bois (93600) : sept informations avant de commencer',
      points: [
        '**Maison ancienne** : regardez les joints, les plinthes et les bois restés humides.',
        '**Pavillon agrandi** : suivez la ligne entre la partie d’origine et l’extension.',
        '**Immeuble des années 1970** : interrogez les voisins de la même colonne d’eau.',
        '**Logement récent** : contrôlez le seuil de la baie et le tour des tuyaux.',
        '**Prix** : à partir de 120 € TTC en appartement, sur devis gratuit ailleurs.',
        '**Méthode** : gel appât professionnel, partagé au nid, puis fermeture du passage.',
        '**Après** : contrôle si besoin, attestation, un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Les dates et les nombres de logements viennent de l’Insee et de Wikipédia, les tailles et la durée de vie des fourmis de sources encyclopédiques et universitaires, toutes citées au bas de la page. Pour voir les espèces côte à côte, ouvrez notre [guide des fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Cette page suit le bâti d’Aulnay. Le protocole général, de l’identification au contrôle, est présenté sur la page [traitement des fourmis en Île-de-France](/services/fourmis).',
    methodes: {
      titre: 'Quel traitement anti-fourmis pour quel âge de logement à Aulnay-sous-Bois ?',
      intro: 'L’appât reste la base. Ce qui change avec l’époque, c’est l’endroit où le poser, ce qu’il faut vérifier autour et la réparation à prévoir ensuite.',
      items: [
        { t: 'Avant 1946 : la patience', x: 'Les vides sont plus grands et le nid peut être profond. On multiplie les petits points de gel le long de la file au lieu d’en mettre un gros, puis on reprend les joints une fois la piste éteinte.' },
        { t: 'De 1946 à 1970 : le tour extérieur', x: 'Beau temps, terrasse, soubassement, garage : la visite se passe à moitié dehors. Un nid trouvé sous une dalle descellée reçoit un traitement ciblé en complément.' },
        { t: 'De 1971 à 1990 : les gaines', x: 'Dans un immeuble, l’appât se place près des arrivées d’eau et des plinthes. Le gestionnaire est prévenu si plusieurs logements sont atteints.' },
        { t: 'Depuis 1991 : le raccord précis', x: 'Nous cherchons d’abord une ouverture précise : bas de baie, tour de tuyau, bord de terrasse. Quelques points de gel y sont posés, puis le joint est repris, sans remuer toute la pièce.' },
        { t: 'À toute époque : pas de brouillard', x: 'Les diffuseurs automatiques n’atteignent pas les insectes cachés, indique l’université du Kentucky. Quant aux pulvérisations, l’université de Californie précise qu’elles tuent les ouvrières visibles et épargnent le nid.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Aulnay-sous-Bois : ce que nous nous engageons à faire contre les fourmis',
      items: [
        { t: 'Écouter l’histoire du logement', x: 'Travaux, dégâts des eaux, extension : ces détails orientent la lampe du technicien.' },
        { t: 'Nommer l’espèce', x: 'Une charpentière et une fourmi noire n’appellent ni le même appât ni la même suite.' },
        { t: 'Chiffrer avant de venir', x: 'Le devis est gratuit et vous l’avez en main avant la visite.' },
        { t: 'Employer des techniciens qualifiés', x: 'Tous disposent du **Certibiocide**, exigé pour les produits professionnels.' },
        { t: 'Vous dire quand ne rien traiter', x: 'Une fourmilière au fond du jardin peut rester où elle est.' },
        { t: 'Rester discrets', x: 'Un véhicule sans inscription peut être demandé, en pavillon comme en résidence.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Aulnay-sous-Bois : préparer la visite sans effacer les indices',
      faire: [
        'Retrouver l’**année** approximative de la maison et de ses extensions.',
        'Mettre le **sucre**, le miel et les biscuits en boîte fermée.',
        'Marquer au **crayon** l’endroit où la file disparaît.',
        'Ouvrir l’accès à la **cave**, au garage ou au vide sanitaire.',
        'Garder une ou deux fourmis dans un **petit bocal**.',
      ],
      eviter: [
        'Lancer un **fumigène** la veille du rendez-vous.',
        'Injecter de la **mousse** dans la fente avant le diagnostic.',
        'Verser de l’**eau bouillante** contre la façade.',
        'Arracher la **plinthe** pour regarder derrière.',
        'Laver la piste à la **Javel** ou au vinaigre.',
      ],
      note: 'La file mène au plan de travail ? Quelques gestes simples sont réunis dans notre article [fourmis dans la cuisine : comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Pour un pavillon aulnaysien, le devis tient compte du nombre d’entrées, des extensions, des annexes et du terrain à examiner. Pour un appartement, le prix de départ est fixe et la photo sert surtout à confirmer l’espèce.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Aulnay-sous-Bois : les zones traitées, noir sur blanc',
      paras: [
        'L’attestation remise à la fin de l’intervention liste les endroits traités : le raccord de la cuisine, le bas de la baie, l’abri de jardin. Pendant **un an**, si des fourmis réapparaissent à l’un de ces endroits, un appel suffit pour organiser notre retour.',
        'La garantie va de pair avec quelques réparations. Un joint laissé ouvert, une planche qui trempe ou un pot collé au mur peuvent offrir une nouvelle occasion à une autre colonie. Le technicien vous montre ces points pendant la visite : à vous de les réparer, ou de les signaler à votre bailleur.',
      ],
    },
    pros: {
      titre: 'Entreprises, hôtels et résidences d’Aulnay-sous-Bois : traiter les fourmis sans arrêter le travail',
      intro: 'Les zones industrielles occupent 30 % du territoire, et l’Insee recense cinq hôtels dans la commune. Chez un professionnel, la visite se règle sur vos horaires et le devis se fait sur photos.',
      items: [
        { t: 'Ateliers, dépôts et bureaux', x: 'Nous cherchons d’abord autour des distributeurs, des vestiaires et de la salle de pause, là où l’on mange.' },
        { t: 'Hôtels', x: 'Traitement au gel, chambre par chambre, sans pulvériser la literie ni les tissus. L’équipe d’étage sait quels points ne pas nettoyer.' },
        { t: 'Commerces alimentaires', x: 'Le règlement (CE) 852/2004 demande une maîtrise des nuisibles. L’attestation décrit l’espèce, les zones et la date.' },
        { t: 'Bailleurs et copropriétés', x: 'Un traitement par colonne d’eau, avec un accès aux gaines organisé à l’avance par le gardien ou le syndic.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les fourmis de revenir à Aulnay-sous-Bois : l’entretien qui correspond à votre maison',
      items: [
        { t: 'Mur ancien', x: 'Refaites les joints creusés au fil des ans, et surveillez le bas des murs qui restent humides.' },
        { t: 'Extension', x: 'Vérifiez une fois par an le joint entre les deux bâtis, dedans comme dehors.' },
        { t: 'Garage et abri', x: 'Posez le bois sur des cales, jamais sur la terre, et réparez la gouttière qui goutte dessus.' },
        { t: 'Appartement', x: 'Faites fermer le tour des tuyaux sous l’évier et derrière le lavabo.' },
        { t: 'Jardin', x: 'Éloignez le paillage et les plantes grimpantes des murs, comme le recommande l’université de Californie.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Aulnay-sous-Bois (93600) : un appel, une photo, une réponse',
      paras: [
        'Une file dans le lit d’un enfant, des insectes ailés qui sortent d’un plancher, une réserve de commerce envahie : dans ces cas, ne perdez pas la soirée à essayer trois produits. Composez le **07 68 07 72 19**, sept jours sur sept, ou envoyez une image par WhatsApp. Nous vous disons ce qui relève de l’**urgence** et ce qui peut attendre quelques jours.',
        'Notre **exterminateur** arrive avec les appâts correspondant aux quatre espèces décrites plus haut. En attendant, éloignez la nourriture, écartez le lit du mur si la file s’en approche, et laissez la piste visible : elle nous mènera au bon raccord.',
      ],
    },
    mairieNote: 'Pour une fourmilière dans un parc ou sur un trottoir d’Aulnay-sous-Bois, le bon interlocuteur est le gestionnaire du lieu. Si un logement loué se dégrade et que vos courriers restent sans réponse, la mairie peut vous renseigner sur les démarches à suivre.',
  },
}

export default fiche
