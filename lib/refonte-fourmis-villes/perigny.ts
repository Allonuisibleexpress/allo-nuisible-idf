// Fourmis à Périgny (94520) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94056 : 2 724 habitants, 2,76 km², 987 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/perigny.txt complété par l’article complet (maquettes/outils/derat-blocs/wiki/perigny.txt) :
// nom Périgny-sur-Yerres, environ 30 km au sud-est de Paris, méandre de l’Yerres à l’est, Rigaude, rebord du plateau de Brie,
// Essonne au sud et Seine-et-Marne à l’est, altitude 42 à 97 m, climat océanique altéré (station de Mandres à 1 km : 11,9 °C,
// 698,3 mm sur 1991-2020), cadre champêtre, logements (171 en 1968, 1 064 en 2017, +1/4 de 2007 à 2017 ; 2017 : 852 maisons soit
// 80,1 %, 209 appartements soit 19,7 %), contrat de mixité sociale (17 % visés en 2030), trois fiefs autour de l’église
// Saint-Leu-et-Saint-Gilles (Périgny-le-Grand, Montigny, Périgny-le-Petit), canalisations anciennes du domaine de Périgny-le-Petit,
// moulin sur l’Yerres, Pont Fêtu et ponceau de la chaussée de Varennes (cadastre de 1810), château de Périgny-le-Petit (XVIIe),
// une école maternelle et une école élémentaire, ancienne Seine-et-Oise jusqu’en 1968.
// Voisines : infobox « Communes limitrophes » de l’article complet (Mandres-les-Roses au nord, Servon et Brie-Comte-Robert en
// Seine-et-Marne, Varennes-Jarcy et Boussy-Saint-Antoine en Essonne) ; seule Mandres-les-Roses a une page fourmis, les autres sans lien.
// Pas de page département fourmis : aucun lien /fourmis/val-de-marne.
// Photos : rue de la Fontaine, communs de Périgny-le-Petit, manoir de Montigny, chaussée de Varennes, chemin du Moulin (aucune n’est
// utilisée sur les pages chenilles ou cafards de Périgny ; fichiers Commons tous différents).
// Écartés par prudence : personnalités et maires, fondation politique de 1938 (personnes nommées), noms des écoles (personnes),
// menhir non confirmé, siècle de reconstruction de l’église (XVIe ou XVIIIe selon les passages), « grand centre urbain » (grille Insee
// trompeuse pour un lecteur), revenus, part de HLM (sous-part des résidences principales, inutile ici), pharmacie, jumelages.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94056', 'Périgny')
const WIKI_PG = wiki('Périgny (Val-de-Marne)', 'situation, méandre de l’Yerres et Rigaude, plateau de Brie, relief, climat et station de Mandres, logements de 1968 à 2017, trois fiefs, moulin, Pont Fêtu, château de Périgny-le-Petit, écoles, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Périgny, dite aussi Périgny-sur-Yerres, surplombe une boucle de l’Yerres depuis le rebord du plateau de Brie. En 2017, quatre logements sur cinq y étaient des maisons, rapporte Wikipédia. Les fourmis qui ennuient les Pérignons sortent donc d’abord des terrasses, des pelouses et des vieux murets : c’est là que nous cherchons la colonie, avant de viser sa reine avec un appât choisi pour l’espèce.',
  societe: {
    titre: 'Société de désinsectisation à Périgny (94520) : des fourmis entre plateau briard et méandre de l’Yerres',
    paras: [
      'La base geo.api.gouv.fr compte **2 724 habitants** à Périgny, avec **987 habitants par km²** pour **2,76 km²**. Wikipédia place la commune à environ 30 km au sud-est de la capitale, sur un terrain qui monte de 42 à 97 m : un méandre de l’**Yerres** la ferme à l’est, la **Rigaude** la draine, et le plateau de Brie s’étend au-dessus. La commune touche l’Essonne par le sud et la Seine-et-Marne par l’est. L’encyclopédie souligne enfin que Périgny a conservé un cadre champêtre, malgré la proximité de Paris.',
      'Pour une **société de désinsectisation**, ce décor dicte la méthode. En 2017, sur **1 064 logements**, la commune recensait **852 maisons** et **209 appartements**. Une fourmi croisée dans une cuisine pérignonne vient donc en règle générale du dehors : d’un nid creusé sous la terrasse, au pied d’une haie, sous une allée pavée ou dans un muret. La charpentière ne s’invite que si un bois reste mouillé, et la pharaon, fourmi des bâtiments chauffés, regarde les résidences collectives plus que les pavillons.',
      'Nos techniciens partent de **Saint-Maurice** et montent sur le plateau briard tous les jours, dimanche et soirées compris. À Périgny, nos équipes traitent également les [acariens](/acariens/perigny), les [punaises de lit](/punaises-de-lit/perigny), les [nids de guêpes](/destruction-nid-guepes/perigny) et les [chenilles processionnaires](/chenilles-processionnaires/perigny). Pour une souris au garage ou un rat dans le vide sanitaire, la page [dératisation à Périgny](/deratisation/perigny) décrit notre façon de faire.',
    ],
  },
  chiffres: [
    { valeur: '80,1 %', texte: 'des logements de Périgny étaient des maisons en 2017, selon le recensement cité par Wikipédia. Terrasses, potagers et allées pavées forment ici le premier terrain des fourmis, bien avant les cloisons d’un immeuble.', source: WIKI_PG },
    { valeur: '1 064 logements', texte: 'en 2017, contre 171 en 1968 (Wikipédia) : un parc principalement pavillonnaire, avec des dalles, des seuils et des terrasses que les colonies du sol savent exploiter dès leur premier printemps.', source: WIKI_PG },
    { valeur: '28 ans et 8 mois', texte: 'en laboratoire : c’est l’âge record atteint par une reine Lasius niger, qui vit d’ordinaire une vingtaine d’années. Une colonie dont la reine pond encore comble ses pertes, et c’est donc elle que vise notre traitement.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'mesure l’ouvrière de Camponotus ligniperda, que l’on repère sans loupe. Dans une commune de maisons, ce sont les poteaux, les appuis de fenêtres et les abris de jardin restés humides qu’il faut surveiller.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Périgny : des vieilles pierres au plateau, cinq terrains à examiner',
    intro: 'Trois petits fiefs serrés près de l’église Saint-Leu-et-Saint-Gilles ont donné naissance à Périgny, raconte Wikipédia : **Montigny**, **Périgny-le-Grand** et **Périgny-le-Petit**, ce dernier étant, semble-t-il, le seul cité par des actes médiévaux. Depuis 1968, le nombre de logements a été multiplié par six. Entre murs anciens et pavillons neufs, voici cinq lieux qui ne posent pas les mêmes questions face aux fourmis.',
    zones: [
      {
        nom: 'Une ruelle ancienne : la rue de la Fontaine',
        texte: 'Pavés en pente, mur de pierre tapissé de vigne vierge : la rue de la Fontaine montre un visage ancien de la commune. Avec les années, les joints de mortier se creusent et les plantes grimpantes gardent la fraîcheur contre la maçonnerie. Une colonie de fourmis noires des jardins peut loger son nid dans une telle fente, puis longer la façade jusqu’à une fenêtre ou une porte de cuisine. Il faut alors trouver la fissure d’entrée : le gel appât fait le reste, puis un joint refait ferme la route.',
        photo: photoVille('perigny', 'rue-de-la-fontaine.jpg', 'La rue de la Fontaine à Périgny, ruelle pavée en pente longée d’un mur couvert de vigne vierge', 'La **rue de la Fontaine** et son mur sous la vigne vierge : des joints creusés où une colonie de fourmis peut trouver refuge.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Fontaine_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le domaine de Périgny-le-Petit (XVIIe siècle)',
        texte: 'Le château de Périgny-le-Petit remonte au XVIIe siècle, indique Wikipédia, qui signale aussi des canalisations anciennes sur ce domaine. Ses communs, longue bâtisse à toit de tuiles dont le lierre habille la façade, rappellent qu’une dépendance de pierre ne vieillit pas comme un pavillon. Sous un feuillage épais, l’humidité stagne contre le mur ; si une poutre, un linteau ou un encadrement de bois en souffre, la fourmi charpentière peut y creuser ses galeries. Nous cherchons d’abord d’où vient l’eau, avant tout traitement du bois.',
        photo: photoVille('perigny', 'communs-perigny-le-petit.jpg', 'Les communs du château de Périgny-le-Petit, bâtiment à toit de tuiles dont la façade est couverte de lierre', 'Les **communs de Périgny-le-Petit** sous le lierre : un mur qui reste humide peut fragiliser un linteau de bois, terrain recherché par la charpentière.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Communs_du_ch%C3%A2teau_de_P%C3%A9rigny-le-Petit.JPG'),
      },
      {
        nom: 'Montigny, l’autre fief',
        texte: 'Montigny compte parmi les trois fiefs anciens de Périgny ; d’après Wikipédia, il n’apparaît qu’au début de l’époque moderne. Le manoir qui en porte le nom en garde la mémoire. Sur une demeure de cet âge, deux points retiennent notre attention : les boiseries extérieures exposées à la pluie, que la charpentière peut creuser si elles pourrissent, et les seuils usés par lesquels une colonne venue du terrain se glisse à l’intérieur.',
        photo: photoVille('perigny', 'manoir-de-montigny.jpg', 'Le manoir de Montigny à Périgny', 'Le **manoir de Montigny** rappelle l’un des trois fiefs : sur une demeure ancienne, seuils usés et boiseries exposées guident notre inspection.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Manoir_Montigny_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_4.jpg'),
      },
      {
        nom: 'Chaussée de Varennes : le ponceau du Pont Fêtu',
        texte: 'Le toponyme **Pont Fêtu**, sans doute une déformation de « pons vetus », le vieux pont, se rapporte peut-être au ponceau de la chaussée de Varennes, rapporte Wikipédia ; cet ouvrage franchit encore un ru qui descend vers l’Yerres et semble figurer sur le cadastre de 1810. Dans une commune traversée par des rus, une maison au bas d’une pente garde un sol plus frais : un poteau de clôture ou de véranda planté dans une terre mouillée peut intéresser la charpentière.',
        photo: photoVille('perigny', 'chaussee-de-varennes.jpg', 'La chaussée de Varennes à Périgny', 'La **chaussée de Varennes**, dont un ponceau enjambe un ru : sur un sol frais, les bois plantés en terre méritent un coup d’œil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chauss%C3%A9e_Varennes_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Talus et haies : le chemin du Moulin',
        texte: 'Le chemin du Moulin file entre talus et arbres. Son nom évoque un moulin, et Wikipédia en mentionne justement un sur l’Yerres, attesté à l’époque moderne mais probablement plus ancien ; la rivière borde la commune à l’est. Herbes hautes, souches, haies : sur ces abords, les colonies vivent dehors et ne demandent aucun traitement. Un jardin voisin de ces espaces verts peut en revanche voir une piste grimper le long d’un mur jusqu’à une porte-fenêtre. C’est alors l’entrée de la maison que nous traitons, pas le talus.',
        photo: photoVille('perigny', 'chemin-du-moulin.jpg', 'Le chemin du Moulin à Périgny, entre talus et arbres', 'Le **chemin du Moulin** entre talus et arbres : ici, les colonies retournent la terre et on les laisse travailler en paix.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Moulin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Périgny : à chaque espèce son traitement',
    intro: 'Dans une commune de pavillons et de jardins, l’erreur classique consiste à traiter toutes les fourmis de la même manière. Chaque espèce a pourtant ses goûts, son type de nid et ses chemins ; un appât qui plaît à l’une n’attire pas forcément sa voisine. Un cliché de l’insecte pris avec une pièce posée à côté permet ensuite de le confronter aux quatre fiches ci-dessous.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Brun-noir et longue de **3 à 5 mm**, l’ouvrière appartient à une société de **5 000 à 15 000** fourmis selon la saison. La pondeuse peut tenir une vingtaine d’années, et même 28 ans et 8 mois dans un élevage de laboratoire. Son nid se loge sous une dalle de terrasse, dans un muret, au pied d’un rosier ou d’une haie ; de là partent les colonnes qui visent le sucre d’une cuisine. Dans une maison avec jardin, c’est la première espèce à envisager quand une file apparaît au printemps.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pavillon pérignon, elle arrive en général de la terrasse ou de la pelouse.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'D’un jaune très pâle et longue de **1,5 à 2,5 mm**, elle échappe au regard. Le jardin ne l’intéresse pas : elle passe les douze mois de l’année dans des **bâtiments chauffés** (immeubles, hôpitaux, résidences), logée sous les plinthes, dans les gaines et près des canalisations tièdes. À Périgny, où un logement sur cinq est un appartement, on y pense d’abord dans une résidence collective. Une pulvérisation ne tue que les ouvrières visibles ; un appât qu’elle accepte, rapporté jusqu’aux reines, règle le problème à la source.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à Périgny, elle regarde un logement collectif chauffé ; une pelouse ne lui offre rien.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'C’est une grande fourmi : comptez **7 à 15 mm** pour une ouvrière et près de **19 mm** pour une reine. Ses galeries, elle les fore dans un bois **humide ou abîmé** : poteau de pergola, seuil de porte, bas de volet, charpente d’abri. Les sexués quittent le nid surtout de **mai à juin**, plus rarement jusqu’en août. Indice décisif : une sciure fine qui s’amasse sous une boiserie.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une maison pérignonne, elle signale un bois humide ou abîmé à faire réparer.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Sous les **pelouses**, les **dalles** et les **pavés** se cache Tetramorium, une petite fourmi **brun foncé**. Une fissure au bas d’une porte-fenêtre ou un joint ouvert sous une baie peut toutefois lui donner accès à la maison, et c’est à ce moment seulement qu’un traitement devient utile.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, **fourmi des gazons** : entre les pavés d’une allée pérignonne, on la tolère dehors et on la traite au seuil.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Périgny au fil des saisons : printemps sec, hivers froids, jardins vivants',
    paras: [
      'Météo-France range Périgny dans un climat **océanique altéré**, avec un printemps peu arrosé et un hiver froid, rapporte Wikipédia. La station de Mandres-les-Roses, à un kilomètre à vol d’oiseau, relève une moyenne annuelle de **11,9 °C** et **698,3 mm** de pluie sur la période 1991-2020. Pour les fourmis du jardin, ce climat signifie un long repos hivernal, puis un réveil net aux premières journées douces : c’est le moment où les files reprennent le chemin des cuisines.',
      'Le parc de logements a gagné un quart entre 2007 et 2017. Une maison neuve n’est pas protégée pour autant : les colonies du sol se moquent de l’âge d’un bâtiment et cherchent seulement une entrée. Joint de dilatation au bord d’une terrasse, gaine électrique qui traverse un mur, seuil de baie mal calfeutré : l’université du Kentucky invite à pister les ouvrières jusqu’à l’orifice qu’elles utilisent, puis à rendre étanches seuils, fenêtres et traversées de conduits ou de câbles.',
      'Près de la Rigaude, sur les berges de l’Yerres comme sur les talus du plateau, les fourmis rendent service : elles brassent la terre et transforment les débris de feuilles. L’université du Kentucky recommande de ne les combattre que si elles s’introduisent dans un bâtiment ou y font des dégâts. Nous suivons ce principe à la lettre : un nid au fond du potager n’a rien d’une urgence, une colonne sur le plan de travail en est une.',
      'Entre le printemps et la fin de l’été, il arrive que des fourmis munies d’ailes jaillissent d’une pelouse ou d’une fente de dallage : reines en devenir et mâles s’envolent alors pour fonder de nouvelles colonies. À l’intérieur, il trahit une colonie installée dans la maison, derrière une plinthe ou dans un bois, et appelle un diagnostic. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) explique comment réagir.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Périgny (94520) : de la photo au contrôle, notre méthode',
    etapes: [
      { t: 'Le cliché d’abord', x: 'Un cliché rapproché de la fourmi sur WhatsApp, avec une pièce de monnaie pour comparer, et l’indication du lieu (cuisine, salle d’eau, terrasse, véranda) : voilà notre point de départ. Taille et couleur suffisent en général à départager les quatre espèces. Vous connaissez le montant avant notre venue : le tarif d’un appartement part de **120 € TTC**, celui d’une maison, d’un jardin ou d’un local fait l’objet d’un devis ([nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La colonne jusqu’à son entrée', x: 'Sur place, le technicien observe la file et la remonte jusqu’à l’endroit où elle disparaît : fente de carrelage, plinthe décollée, gaine, bas de baie vitrée. Dans une maison pérignonne, la recherche continue dehors, sous la terrasse, le long du muret, dans l’abri de jardin ou au pied de la pergola, afin de localiser la fourmilière chaque fois que c’est possible.' },
      { t: 'Le gel, cheval de Troie de la colonie', x: 'Un **gel appât professionnel** adapté à la fourmi identifiée est déposé en petites gouttes sur le trajet des ouvrières. De retour à la fourmilière, elles en nourrissent larves et reine : voilà comment s’obtient l’élimination de la colonie. Quand la fourmilière se laisse atteindre, dans la terre ou dans un bois, s’y ajoute un traitement ciblé. L’équipe détient le **Certibiocide**.' },
      { t: 'Fermer, contrôler, garantir', x: 'Chaque accès découvert est bouché, ou noté s’il dépend d’un tiers. On constate en général une baisse sous **48 h** ; éteindre toute la colonie peut toutefois prendre plusieurs semaines. Nous revenons contrôler et assurons un second passage si besoin. Le résultat est garanti **un an**, avec une attestation à remettre au bailleur, au syndic ou à un inspecteur de l’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Périgny (94520) : cinq situations de maison et de jardin',
    cas: [
      { t: 'Une colonne qui traverse la terrasse jusqu’à la cuisine', x: 'Chaque matin, une file de fourmis noires part des joints de la terrasse, longe la façade et entre sous la baie vitrée. Le nid se trouve sous les dalles. Nous posons le gel au point d’entrée, puis conseillons de jointoyer le bas de la baie.' },
      { t: 'Une pergola qui laisse tomber de la sciure', x: 'Sous une pergola, de la sciure fine s’accumule au pied d’un poteau planté dans une terre humide, et de grosses fourmis sombres y entrent. Un traitement des galeries de la charpentière s’impose, puis nous recommandons de changer la pièce abîmée et de surélever le pied du poteau au-dessus du sol mouillé.' },
      { t: 'De minuscules fourmis dans la salle de bains d’un appartement', x: 'Dans un logement collectif, de petites fourmis claires apparaissent autour du lavabo et derrière la plinthe, même en plein hiver. Le profil fait penser à la pharaon. Nous travaillons uniquement au gel et, si d’autres foyers sont touchés, nous rédigeons une note pour le bailleur ou le syndic afin que tout l’immeuble soit traité.' },
      { t: 'Une maison ancienne mangée par le lierre', x: 'Lierre et vigne vierge montent jusqu’aux fenêtres d’une maison ancienne, et les fourmis s’en servent comme d’une échelle. Après le traitement du point d’entrée, nous conseillons de dégager le pied du mur et de rabattre la végétation autour des ouvertures, comme le suggère l’université de Californie.' },
      { t: 'Une allée pavée habitée par la fourmi des gazons', x: 'Devant un pavillon récent, de petites fourmis brun foncé circulent entre les pavés et sous les dalles. Tant qu’elles restent dehors, nous déconseillons tout traitement. Si elles franchissent le seuil, le gel se pose à l’entrée et nous faisons reprendre le joint sous la porte.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Périgny : propriétaire, locataire ou syndic, qui prend la dépense en charge ?',
    paras: [
      'L’article 6 de la loi du 6 juillet 1989 impose au bailleur de fournir un logement **décent**, notion que service-public.fr associe à l’absence de nuisibles et de parasites. Une colonie présente avant votre emménagement, ou favorisée par un défaut de la maison (bois pourri, fissure, seuil disjoint), pèse donc normalement sur le **propriétaire** : prévenez-le par courrier ou courriel, clichés datés joints.',
      'Lorsque les fourmis surgissent en cours de bail sans sortir de votre logement, la dépense suit la logique de l’entretien courant et incombe au locataire. Si plusieurs foyers d’une résidence sont touchés, l’initiative d’une opération collective revient au **syndic** ou au **bailleur** ; ce qui touche les parties communes peut être refacturé au titre des charges récupérables.',
      'Propriétaire de votre maison, vous réglez seul la note. Un commerce de bouche doit, en vertu du règlement (CE) 852/2004, prouver sa maîtrise des nuisibles ; le document que nous remettons nomme l’espèce, liste les pièces et localise les entrées bouchées. Les situations moins simples sont détaillées dans notre article [qui règle la facture des nuisibles entre bailleur, locataire et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour chasser les fourmis d’une maison ou d’un appartement à Périgny ?', a: 'En appartement, la facture commence à **120 € TTC**. Maison pérignonne avec terrasse, jardin, local d’activité : le devis est gratuit, calculé sur vos photos, sans visite préalable ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Ma maison de Périgny a un grand jardin : faut-il traiter toute la pelouse ?', a: 'Non. Dehors, elles retournent la terre et décomposent les débris, selon l’université du Kentucky. Notre traitement ne vise que les colonies qui entrent dans la maison ou abîment un bois, en commençant par le point d’entrée qu’elles empruntent.' },
    { q: 'J’habite près de la Rigaude : l’humidité attire-t-elle la fourmi charpentière ?', a: 'Un sol humide ne suffit pas : la charpentière cherche du **bois** mouillé ou abîmé. Surveillez les poteaux plantés en terre, les seuils en bois, les bas de volets et les abris de jardin. Un petit cône de sciure sous une boiserie doit vous alerter.' },
    { q: 'Notre maison ancienne, près de l’église Saint-Leu-et-Saint-Gilles, a des murs en pierre : les fourmis peuvent-elles y nicher ?', a: 'Oui, un joint de mortier creusé ou un muret disjoint peut abriter une colonie de fourmis noires des jardins. Nous suivons la piste jusqu’à la fissure, posons l’appât à proximité, puis vous indiquons quels joints reprendre une fois le traitement achevé.' },
    { q: 'Un logement sur cinq est un appartement à Périgny : la fourmi pharaon peut-elle s’y installer ?', a: 'Elle vit dans les bâtiments chauffés, si bien qu’une résidence collective peut l’abriter. Si de minuscules fourmis jaune pâle circulent chez vous en plein hiver, signalez-le par écrit au gestionnaire de la résidence et faites-nous parvenir un cliché pour confirmer l’espèce avant tout traitement.' },
    { q: 'Notre pavillon pérignon a moins de quinze ans : pourquoi des fourmis dès le premier printemps ?', a: 'Une construction récente n’arrête pas les fourmis du sol. Un joint de terrasse, une gaine qui traverse le mur ou un seuil mal calfeutré leur suffit. L’université du Kentucky conseille de calfeutrer ces passages une fois la piste remontée : nous les repérons et vous les signalons.' },
    { q: 'Nous avons une pergola et une terrasse en bois à Périgny : comment éviter la charpentière ?', a: 'Gardez le bois au sec : pieds de poteaux isolés de la terre, gouttières qui débordent réparées, lames abîmées remplacées. Un bois sec et sain ne l’attire pas : elle ne colonise que des pièces mouillées ou déjà abîmées.' },
    { q: 'Les fourmis montent par le lierre de ma façade : que faire ?', a: 'Dégager le pied des murs et éloigner la végétation des ouvertures fait partie des conseils de l’université de Californie. Rabattez lierre et vigne vierge autour des fenêtres ; de notre côté, nous traitons l’entrée par laquelle la colonne pénètre.' },
    { q: 'Les écoles de Périgny peuvent-elles faire appel à vous ?', a: 'Oui. Périgny dispose d’une maternelle et d’une élémentaire, rattachées à l’académie de Créteil. Nous intervenons hors de la présence des enfants, avec un gel placé hors de portée, et laissons un compte rendu écrit à la direction.' },
    { q: 'Dans une grange ou une remise ancienne, faut-il craindre la charpentière ?', a: 'Seulement si une poutre, une porte ou un plancher prend l’eau. Toiture qui fuit, gouttière bouchée, bois posé contre une terre humide : réglez d’abord la source d’humidité, puis faites traiter les galeries. Les dépendances des anciens domaines pérignons méritent ce contrôle au printemps.' },
    { q: 'Une colonne envahit la maison un samedi soir à Périgny : pouvez-vous venir en urgence ?', a: 'Oui, notre planning tourne tous les jours, soirées incluses. Une chambre d’enfant envahie ou des ailés qui sortent d’une plinthe sont traités avant le reste. Composez le **07 68 07 72 19**, ou envoyez votre photo par WhatsApp, et l’horaire se fixe tout de suite.' },
    { q: 'J’ai vidé deux bombes sur les fourmis : pourquoi sont-elles revenues ?', a: 'Selon l’université de Californie, l’aérosol abat les ouvrières qu’il touche mais épargne le nid ; les diffuseurs automatiques, observe l’université du Kentucky, ne parviennent pas jusqu’aux insectes cachés. Pendant ce temps la pondeuse poursuit son œuvre, et les résidus laissés sur le trajet nuisent ensuite au gel.' },
    { q: 'Au bout de combien de temps les fourmis disparaissent-elles ?', a: 'En général, il y a moins de fourmis dès les **48 h** suivantes. Avec un appât, l’université de Californie observe un net recul au bout de 5 à 10 jours ; la colonie entière peut demander quelques semaines.' },
    { q: 'Que faire pendant que le gel agit ?', a: 'Laissez la piste telle quelle : pas de lavage, pas d’aérosol, pas de gouttes déplacées. Fruits, sucre, miel et croquettes vont dans des contenants hermétiques, pour que l’appât reste la seule nourriture à portée.' },
    { q: 'Chien, chat ou bambin à la maison : où mettez-vous le gel ?', a: 'Le gel se dépose en gouttes de la taille d’une tête d’épingle, au fond des fentes ou dans des boîtiers clos, là où ni une main d’enfant ni une truffe ne passent. Prévenez-nous à la prise de rendez-vous : nous choisissons les emplacements en conséquence et vous les indiquons en fin de visite.' },
    { q: 'Comment distinguer la charpentière de la fourmi noire des jardins ?', a: 'Mesurez : la noire des jardins plafonne à 5 mm, quand la charpentière en fait de 7 à 15. Observez ensuite les traces : sciure sous une boiserie d’un côté, colonne vers le sucrier de l’autre. Des photos comparées vous attendent sur notre page [fourmis d’Île-de-France](/fourmis).' },
    { q: 'Des fourmis ailées dans le salon : est-ce grave ?', a: 'Des ailés qui émergent dans une pièce habitée indiquent qu’un nid se trouve dans les murs ou les bois de la maison. Enfermez quelques spécimens dans un pot, photographiez-les et vérifiez avec notre [outil d’identification des nuisibles](/identifier-nuisible) avant de nous écrire.' },
    { q: 'Que couvre votre garantie d’un an ?', a: 'Un an durant, un retour de la même fourmi dans une pièce traitée déclenche une visite de contrôle et un complément de traitement. Il suffit de ne pas avoir aspergé l’appât d’insecticide et de nous alerter aux premières ouvrières revues.' },
    { q: 'Quelles communes voisines de Périgny desservez-vous ?', a: 'Toutes. Au nord, [Mandres-les-Roses](/fourmis/mandres-les-roses) touche la commune. Côté Seine-et-Marne, Servon et Brie-Comte-Robert sont limitrophes, et côté Essonne, Varennes-Jarcy et Boussy-Saint-Antoine : nos techniciens s’y rendent aussi. Notre méthode est détaillée sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Par quel moyen demander un devis fourmis à Périgny ?', a: 'Photographiez la fourmi et son chemin, puis envoyez le tout sur WhatsApp ; vous pouvez aussi composer le **07 68 07 72 19**. Dès l’identification faite, un chiffrage écrit vous parvient, gratuit et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_PG,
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
      titre: 'Se débarrasser des fourmis à Périgny (94520) : l’essentiel en 7 points',
      points: [
        '**Tarif** : à partir de 120 € TTC en appartement ; pour une maison avec jardin ou un local, devis offert ([tarifs](/tarifs/fourmis)).',
        '**Quatre profils à Périgny** : Lasius niger sous les terrasses, pharaon dans un collectif chauffé, Camponotus dans un bois mouillé, Tetramorium entre les pavés.',
        '**D’abord la piste** : nous trouvons l’entrée des ouvrières avant de poser le moindre produit.',
        '**Ensuite la reine** : un gel professionnel adapté à l’espèce, que la colonie partage jusqu’au nid.',
        '**Pas de bombe** en attendant notre passage : elle épargne le nid et compromet l’appât.',
        '**Douze mois de garantie**, attestation remise pour le propriétaire, la copropriété ou l’inspecteur.',
        '**Disponibles 7j/7**, soirées comprises, depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Mesures des ouvrières, âge des reines, vitesse d’action d’un appât : rien ici n’est avancé sans référence universitaire ou encyclopédique, et la liste complète figure en bas de page. Les espèces sont comparées une à une sur notre page [espèces de fourmis](/fourmis).',
    interventionNote: 'Fourmi, termite ou poisson d’argent ? En cas de doute, passez par notre [outil d’identification](/identifier-nuisible) ; notre protocole complet figure sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Appât, nid, joints, végétation : notre traitement anti-fourmis à Périgny',
      intro: 'Colonne venue de la terrasse, charpentière dans une pergola, pharaon dans un appartement : à Périgny, chaque situation demande sa réponse.',
      items: [
        { t: 'Un appât à son goût', x: 'Selon l’espèce et le mois, une colonie réclame du sucré, des protéines ou du gras. Le gel adapté se pose en gouttes discrètes sur la piste ; les ouvrières le portent ensuite aux larves et à la pondeuse.' },
        { t: 'Le nid, s’il est à portée', x: 'Sous une dalle, dans un muret ou dans un poteau, une fourmilière accessible est traitée sur place par notre technicien **Certibiocide**, en renfort du gel ; chez la charpentière, il dirige ce traitement vers les galeries du bois.' },
        { t: 'Les entrées refermées', x: 'Quand la colonne a été suivie jusqu’à son terme, l’université du Kentucky conseille de boucher ses passages : seuil, appui de fenêtre, traversée de tuyau ou de câble. Nous vous les désignons sur place.' },
        { t: 'Lierre, haies et bois humide', x: 'Une végétation écartée des murs supprime une passerelle, un bois sec n’attire plus la charpentière. Fuites, gouttières, paillis collé aux murs : l’université de Californie recommande de dégager les façades, et nous vous montrons où agir.' },
        { t: 'Les fausses bonnes idées', x: 'Aucun aérosol sur les files pendant que le gel circule, aucun fumigène qui laisse le nid intact : ce genre de solution offre un répit de quelques jours, après quoi la colonie trouve un autre passage.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Périgny : ce que notre société de désinsectisation vous apporte',
      items: [
        { t: 'Un prix clair', x: 'Appartement dès 120 € TTC ; pour une maison ou un local, devis écrit et gratuit.' },
        { t: 'L’espèce avant tout', x: 'Un appât n’agit que s’il convient à la fourmi visée : nous identifions avant d’intervenir.' },
        { t: 'La colonie comme cible', x: 'Viser la pondeuse, seule voie vers l’élimination de la colonie ; un carrelage net trois jours ne nous satisfait pas.' },
        { t: 'Des gestes maîtrisés', x: 'Certibiocide en poche, nos techniciens n’emploient que des produits autorisés, dosés avec mesure et posés hors d’atteinte.' },
        { t: 'Un regard sur la maison', x: 'Joints, lierre, bois humide : vous repartez avec la liste des accès à fermer.' },
        { t: 'Un suivi depuis le Val-de-Marne', x: 'Depuis Saint-Maurice, revenir contrôler sur le plateau briard se fait sans difficulté.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Périgny : gestes utiles et erreurs à ne pas commettre',
      faire: [
        'Mettre **confitures, sucre et biscuits** sous couvercle.',
        'Vider la **gamelle** du chien ou du chat entre deux repas.',
        'Noter le **trou** où la colonne s’engouffre.',
        'Prendre un cliché de l’insecte près d’une **pièce**.',
        'Signaler toute **poussière de bois** ou tout insecte ailé.',
      ],
      eviter: [
        'Asperger la piste d’**insecticide**.',
        'Allumer un **diffuseur fumigène**.',
        'Passer la **serpillière javellisée** sur le trajet la veille.',
        'Poser partout des **boîtes-pièges** achetées en magasin.',
        'Mastiquer la **fente** d’entrée avant notre diagnostic.',
      ],
      note: 'Une colonne sur le plan de travail ? Les conseils de notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aideront d’ici là.',
    },
    tarifsIntro: 'Pour une maison pérignonne, nous chiffrons le traitement anti-fourmis selon l’espèce en cause, le nombre de pièces visitées et ce qu’il faut traiter dehors (terrasse, pergola, jardin, véranda) ; trois ou quatre photos nous permettent de répondre.',
    garantie: {
      titre: 'Fourmis de retour à Périgny : ce que prévoit notre garantie',
      paras: [
        'Un retour s’explique d’ordinaire de trois façons : une colonie du terrain d’à côté a déniché un nouvel accès, une jeune reine de charpentière a élu domicile dans un poteau resté mouillé, ou bien une bombe utilisée trop vite a supprimé les porteuses avant leur retour au nid.',
        'Douze mois durant, toute réapparition de l’espèce traitée dans les mêmes pièces nous ramène chez vous pour compléter le traitement. Quand la source se trouve chez un voisin ou dans des locaux communs, notre rapport écrit appuie votre démarche auprès de lui ou du syndic.',
      ],
    },
    pros: {
      titre: 'Écoles, résidences et locaux de Périgny : un plan anti-fourmis adapté',
      intro: 'Écoles, résidences collectives, locaux d’activité : chaque passage chez un professionnel donne lieu à un rapport écrit.',
      items: [
        { t: 'Établissements scolaires', x: 'Passage hors présence des enfants, gel placé hors de portée, aucune pulvérisation, compte rendu à la direction.' },
        { t: 'Bailleurs et syndics', x: 'Visite de chaque appartement concerné et des communs, sans quoi la pharaon migre d’un palier à l’autre ; un bilan par logement.' },
        { t: 'Commerces alimentaires', x: 'Intervention après la fermeture, gel tenu à distance des denrées, justificatif aligné sur le règlement (CE) 852/2004.' },
        { t: 'Ateliers et petites entreprises', x: 'L’espèce est identifiée par notre exterminateur, qui passe en dehors de vos horaires, au volant d’un véhicule sans marquage si vous le demandez.' },
      ],
    },
    prevention: {
      titre: 'Périgny : empêcher les fourmis de revenir',
      items: [
        { t: 'Calfeutrer', x: 'Seuils, plinthes, passages de tuyaux : un joint souple neuf coupe la route des éclaireuses.' },
        { t: 'Dégager', x: 'Lierre, haies et paillis à distance des façades, pour supprimer les échelles vers les fenêtres.' },
        { t: 'Assécher', x: 'Gouttières réparées, pieds de poteaux isolés du sol, bois abîmé remplacé.' },
        { t: 'Ranger', x: 'Miettes, fruits trop mûrs et poubelle ouverte attirent les ouvrières : rien ne doit traîner.' },
        { t: 'Surveiller', x: 'Aux premiers beaux jours, un tour de la terrasse, des seuils et de la pergola suffit à repérer une nouvelle piste.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Périgny (94520) : notre société de désinsectisation intervient 7j/7',
      paras: [
        'Des ailés qui jaillissent d’une plinthe, une colonne dans la chambre d’un nourrisson, un commerce de bouche à la veille d’une inspection : ces **urgences** doublent le reste de notre planning, soirs et dimanches inclus.',
        'Téléphonez au **07 68 07 72 19** ou écrivez sur WhatsApp avec une image : tarif et créneau tombent dans la foulée. Notre **exterminateur** monte de Saint-Maurice prêt à traiter n’importe laquelle des quatre espèces, discrètement si vous le voulez.',
      ],
    },
    mairieNote: 'Si la colonie part d’une cave commune ou d’une gaine d’immeuble à Périgny, adressez d’abord un écrit au gestionnaire de la résidence. Faute de suite, et si l’insalubrité s’aggrave, la mairie peut être alertée.',
  },
}

export default fiche
