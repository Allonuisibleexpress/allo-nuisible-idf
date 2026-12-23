import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Savigny-sur-Orge, refonte du 23/12/2026. Fil de la page : une ville de grandes maisons que l’on garde longtemps
// (50,0 % de maisons, 33,0 % de logements de 5 pièces ou plus, 51,4 % de ménages présents depuis 10 ans ou plus, Insee 2023),
// donc des pièces peu ouvertes où la souris a la paix. Dossier derat-blocs : article Wikipédia (relief, quartiers, voies).
// Limitrophes avec page souris : Athis-Mons, Viry-Châtillon. Les autres (Épinay, Villemoisson, Morsang, Longjumeau, Morangis,
// Paray-Vieille-Poste, Juvisy) n’en ont pas. Écartés : fréquence du marché (non sourcée), pénalité SRU, personnes, « ville-dortoir ».
const GEO = geo('91589', 'Savigny-sur-Orge')
const WIKI_VILLE = wiki('Savigny-sur-Orge', 'coteaux, plateau de Longboyau, Orge et Yvette, quartiers, lotissement, gare, climat, communes limitrophes')
const INSEE_SAV = { label: 'Insee, dossier complet, Savigny-sur-Orge (91589) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91589' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'La chambre du fils parti étudier, l’atelier où l’on ne bricole plus, le cellier que l’on ouvre deux fois par mois : dans les grandes maisons de Savigny-sur-Orge, une souris n’a pas besoin de se cacher, il lui suffit d’une pièce où personne ne va. Nous retrouvons cette pièce, nous y mettons fin aux allées et venues et nous rebouchons ce qui l’a laissée entrer.',
  societe: {
    titre: 'Société de dératisation à Savigny-sur-Orge (91600) : rouvrir les pièces oubliées des grandes maisons',
    paras: [
      'Avec **37 601 habitants** sur **6,97 km²** (Insee), Savigny-sur-Orge est une ville dense qui garde un visage pavillonnaire. Un logement sur deux y est une **maison**, et un tiers des résidences principales possèdent **cinq pièces ou plus**. On s’y établit pour longtemps : un propriétaire savinien occupe son logement depuis **20,2 ans** en moyenne. En deux décennies, les enfants partent, les usages changent, et certaines pièces deviennent des réserves.',
      'C’est là que notre **société de dératisation** demande à aller en premier. Une souris qui s’installe derrière une pile de cartons peut y rester longtemps avant d’être aperçue dans la cuisine. Les traces y sont intactes, le nid n’est pas loin, et l’accès utilisé se voit mieux que dans une pièce rangée chaque jour. Le traitement commence donc par une question toute simple : quelle porte n’avez-vous pas ouverte ce mois-ci ?',
      'Nos dératiseurs, tous titulaires du **Certibiocide**, viennent de Saint-Maurice, y compris en soirée et le week-end. Le rat, qui suit plutôt les rivières et les réseaux, a sa propre page : [dératisation à Savigny-sur-Orge](/deratisation/savigny-sur-orge). Si la pièce peu utilisée abrite aussi de petites taches sur un matelas, regardez [punaises de lit à Savigny-sur-Orge](/punaises-de-lit/savigny-sur-orge) ; si une file d’insectes traverse la véranda, [fourmis à Savigny-sur-Orge](/fourmis/savigny-sur-orge).',
    ],
  },
  chiffres: [
    { valeur: '51,4 %', texte: 'des ménages de Savigny occupent leur logement depuis dix ans ou plus (Insee, 2023). Ces habitants connaissent les bruits de leur maison : un son nouveau la nuit mérite qu’on les écoute.', source: INSEE_SAV },
    { valeur: '8 833', texte: 'maisons recensées dans la commune (Insee, 2023), soit la moitié des logements. Le chiffre porte sur le bâti et non sur les rongeurs, mais il explique notre façon de travailler ici : pièce après pièce, annexes comprises.', source: INSEE_SAV },
    { valeur: '5 ou 6 semaines', texte: 'l’âge auquel une jeune souris devient adulte (université de Californie). Un cellier fermé pendant deux mois de vacances peut donc voir grandir une génération.', source: UC_IPM_SOURIS },
    { valeur: '2 à 3 ans', texte: 'la durée de vie possible d’une souris à l’abri, contre moins d’un an dehors (Wikipédia). Une pièce calme et chauffée est pour elle une assurance vie.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à Savigny-sur-Orge : cinq secteurs, cinq endroits que l’on n’ouvre jamais',
    intro: 'La ville descend du plateau vers deux rivières. Le vieux centre s’est formé près de l’Orge, le train a fait bâtir les coteaux, puis les pavillons et les grands immeubles ont gagné le reste (Wikipédia). À chaque époque correspond un recoin que l’on ne regarde plus : c’est lui que nous avons retenu pour chaque secteur.',
    zones: [
      {
        nom: 'La halle du marché : l’arrière-boutique après la fermeture',
        texte: 'Une **halle** vitrée, une charpente métallique verte, des portes que l’on referme une fois les étals pliés : voilà le Savigny commerçant. Dans une boutique ou un restaurant, le recoin négligé est toujours derrière : le dessous d’une chambre froide, la mezzanine aux emballages, le placard à balais. La souris travaille quand le rideau est baissé. Nous examinons ces zones après la vente, avec l’exploitant, en notant ce qui touche le sol et ce qui touche le mur. Un traitement discret suit, sans immobiliser le commerce.',
        photo: photoVille('savigny-sur-orge', 'halle-davout.jpg', 'La halle vitrée du marché à Savigny-sur-Orge', 'La **halle du marché** portes closes : dans un commerce, c’est à cette heure calme que l’on repère le mieux une souris, une lampe rasante à la main.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_110.jpg'),
      },
      {
        nom: 'Les coteaux lotis avec le train : la cave à charbon devenue débarras',
        texte: 'La gare date de **1888** et les coteaux se sont lotis dans son sillage. Murs de meulière, rangs de brique, grilles de fer : ces maisons disposent parfois d’une cave pensée pour un autre chauffage. Une trappe de livraison fermée par une planche, un ancien conduit qui s’arrête derrière une armoire : voilà le genre d’oubli que nous cherchons, dans un sous-sol où seule la souris descend encore. Nous vérifions les soupiraux, les trous laissés dans la maçonnerie et la porte intérieure de la cave, dont le bas est rarement ajusté.',
        photo: photoVille('savigny-sur-orge', 'mur-meuliere-brique.jpg', 'Mur de meulière surmonté d’un rang de briques rouges percé de petits trous à Savigny-sur-Orge', 'Un **mur de meulière et de brique** ponctué de petits trous et d’une fissure reprise : chaque orifice oublié peut servir à une souris, s’il traverse.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_085.jpg'),
      },
      {
        nom: 'Grand-Vaux : la cave d’immeuble dont on a perdu la clé',
        texte: 'Dans la boucle de l’**Yvette**, au sud-ouest, le grand ensemble de **Grand-Vaux** aligne barres et tours. Quand un immeuble possède des caves, il peut s’en trouver une fermée depuis des années, pleine de meubles et de tissus. Le traitement s’arrête devant ce cadenas si personne ne l’anticipe. Nous demandons donc au bailleur ou au syndic la liste des caves inaccessibles avant de venir. Dans les étages, c’est le caisson technique des toilettes ou de la cuisine que nous faisons ouvrir.',
        photo: photoVille('savigny-sur-orge', 'grand-vaux.jpg', 'Immeubles et tour du quartier de Grand-Vaux à Savigny-sur-Orge', '**Grand-Vaux**, ses façades et ses arbres : dans un ensemble de cette taille, une intervention contre les souris se prépare bâtiment par bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Paul_Gauguin_-_Savigny-sur-Orge_(FR91)_-_2024-04-17_-_2.jpg'),
      },
      {
        nom: 'Le Plateau et les Cherchefeuilles : le grenier de la maison familiale',
        texte: 'Plus haut, à plus de **80 mètres** d’altitude, le **Plateau** et les **Cherchefeuilles** sont des quartiers de pavillons. L’endroit délaissé est sous le toit : jouets, vêtements, papiers, décorations de Noël. Tout ce qu’il faut pour un nid, à deux mètres au-dessus des chambres. L’animal grimpe par une gaine, un doublage ou une plante qui touche la rive. Nous inspectons le tour du conduit de cheminée et les bas de pente, là où un adulte ne tient pas debout et où l’on ne range donc plus rien.',
        photo: photoVille('savigny-sur-orge', 'meuliere-1939.jpg', 'Le pignon d’une maison de meulière de Savigny-sur-Orge daté de 1939', 'Un pignon daté de **1939** sous sa toiture de tuiles : derrière ce genre de façade, le grenier garde parfois plus de souvenirs que de visiteurs.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_071.jpg'),
      },
      {
        nom: 'Vers la Voie Verte et le nord-est : le cabanon du fond',
        texte: 'Au nord-est, la rue de la Voie Verte sépare Savigny de ses voisines. Une promenade enherbée, des haies épaisses, des jardins qui y tournent le dos : le recoin sans visiteurs est ici le **cabanon**. Graines pour oiseaux, terreau, coussins de chaises longues y passent l’hiver. Un abri de jardin n’a pas à être étanche, ce serait peine perdue. Il doit seulement cesser de nourrir, et ne plus toucher la maison. Une allée dégagée entre les deux complique déjà le trajet.',
        photo: photoVille('savigny-sur-orge', 'allee-voie-verte.jpg', 'Une voie verte en pente à Savigny-sur-Orge, bordée d’une haie dense et d’une prairie d’herbes hautes', 'La **voie verte**, sa haie serrée et ses herbes : à découvert sur le bitume, une souris est vulnérable, d’où l’intérêt de garder un pied de façade bien net.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Verte_-_Savigny-sur-Orge_%28FR91%29_-_2024-04-17_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Savigny-sur-Orge : quatre découvertes que l’on fait en rouvrant une pièce',
    intro: 'Vous poussez la porte d’un cellier fermé depuis l’été. Avant de déplacer quoi que ce soit, prenez deux minutes pour observer : la poussière conserve très bien les passages. Voici, dans l’ordre où on les remarque, les quatre éléments qui permettent de reconnaître une souris et de choisir le traitement.',
    items: [
      {
        nom: 'L’occupante elle-même, surprise par la lumière',
        texte: 'Elle court au ras du mur et disparaît sous un meuble. Vous avez eu le temps de voir une petite boule grise, **7,5 à 10 cm** de queue, un corps qui forme avec elle un ensemble de **13 à 18 cm** (université de Californie). Son poids ne dépasse guère celui d’une lettre : **11 à 30 g** selon Wikipédia. Dans un cabanon, le visiteur peut aussi être un mulot venu du jardin. Une photo nous suffit en général à trancher.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** à découvert sur un sol dur : elle n’y reste pas, elle rejoint le mur le plus proche et le suit jusqu’à son accès.' },
      },
      {
        nom: 'Un semis de grains noirs, frais ou anciens',
        texte: 'Chaque souris abandonne **50 à 75 crottes** en une journée, entre **3 et 6 mm** (université du Nebraska). Dans une pièce fermée, elles s’accumulent et peuvent impressionner. Pour savoir si l’occupante est encore là, nettoyez un petit carré à l’humide, avec des gants, et revenez le lendemain : de nouveaux grains répondront à la question. Si leur taille vous fait hésiter, comparez avec [ce guide des crottes de rongeurs](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** et deux pièces : dans un débarras savinien, repérez d’abord où elles sont le plus serrées, le nid est à quelques pas.' },
      },
      {
        nom: 'Un placard qui sert de garde-manger',
        texte: 'Paquet de riz percé dans un angle, coques de graines derrière les bocaux, odeur **musquée** au premier souffle d’air : la souris mange là. Le nid, lui, est fait de ce qui traîne, papier journal, laine isolante, écharpe oubliée. Un buffet de famille posé contre un mur extérieur réunit les deux, le couvert et le lit. Avant de trier, lisez [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire) pour jeter ce qu’il faut et garder le reste.',
        photo: { ...PH_PLACARD, legende: 'Un **angle de placard** resté longtemps sans visite : ce sont les meubles que l’on n’ouvre plus qui racontent le mieux le passage des souris.' },
      },
      {
        nom: 'Le passage, derrière le meuble que l’on n’a jamais bougé',
        texte: 'Écartez l’armoire de vingt centimètres. Un tuyau qui traverse, une prise démontée, une plinthe absente : **6 mm** suffisent à l’animal. Le bourrage de laine d’acier dépanne mais **rouille**, et la mousse se ronge. Préférez du mortier, un treillis de cuivre ou de la fibre d’inox, comme le conseille l’université du Nebraska. Toutes les entrées à passer en revue sont décrites dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans l’ombre d’une fente**, entre un mur et une pierre : à Savigny, regardez aussi derrière les pots et les dalles rangées contre la façade.' },
      },
    ],
  },
  local: {
    titre: 'Savigny-sur-Orge vue par une souris : le calme, le papier, les graines et la chaleur',
    paras: [
      '**Le calme.** Une souris peut sortir jusqu’à 40 fois par jour, surtout après la tombée de la nuit et avant l’aube (université du Nebraska). Dans une pièce occupée, chaque sortie est un risque. Dans une chambre d’amis fermée, elle circule à son aise. L’Insee compte aussi **1 622 logements vacants** à Savigny en 2023 : un pavillon en succession ou un appartement en attente de travaux offre plusieurs mois de tranquillité, sans oreille pour entendre gratter.',
      '**Le papier et le tissu.** Garder un logement vingt ans, c’est aussi garder ce qu’il contient. Livres scolaires, vêtements de bébé, rideaux, cartons d’appareils : la souris déchiquette tout ce qui est fibreux. Une housse à fermeture éclair ne la décourage pas. Des caisses en plastique épais, fermées par un couvercle et posées sur une étagère, protègent mieux les souvenirs et suppriment la matière première du nid.',
      '**Les graines.** Autour des maisons, la nourriture vient du jardin : mangeoire, compost garni de pain, gazon à semer, noisettes tombées. À l’intérieur, elle vient d’un sac oublié. Près de l’**Orge** et de l’**Yvette**, on accuse vite l’eau, alors qu’une souris s’en passe. C’est le rat que la berge favorise. En cas de doute sur l’animal, notre comparatif [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) aide à ne pas se tromper de traitement.',
      '**La chaleur.** L’article de la commune mentionne un hiver froid, d’après Météo-France. Dans une grande maison, on ferme alors les radiateurs des pièces vides, mais les tuyaux qui les traversent restent tièdes. La souris suit cette ligne. Au moment où vous remettez le chauffage, ouvrez une fois toutes les portes de la maison, y compris celles du sous-sol et du grenier : cette ronde annuelle vaut bien des appareils.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Savigny-sur-Orge (91600) : d’abord la pièce calme, puis le reste de la maison',
    etapes: [
      { t: 'La liste des portes fermées', x: 'Au **07 68 07 72 19** ou sur WhatsApp, dites-nous quelles pièces ne servent plus et joignez des images des traces. Pour un appartement, le traitement est proposé **dès 120 € TTC**. Une maison, une boutique ou une copropriété reçoivent un devis gratuit ([notre page tarifs](/tarifs/deratisation)).' },
      { t: 'La réouverture, lampe à la main', x: 'Le technicien entre avant que l’on range, lit la poussière, repère les crottes fraîches et cherche le nid. Il élargit ensuite aux pièces voisines : la souris se tient en règle générale à moins de **9 mètres** de chez elle, ce qui limite la zone à fouiller.' },
      { t: 'La pose, là où elle se croit seule', x: 'Les pièges vont par deux contre le mur, espacés de 3 mètres au plus, avec des plaques engluées dans les passages secs et abrités. Dans une pièce rarement visitée, un piège connecté signale la prise. Un appât biocide, quand il est justifié, reste enfermé dans un poste verrouillé.' },
      { t: 'La fermeture et le tri', x: 'Une fois les captures arrêtées, nous rebouchons les accès trouvés et vous indiquons ce qu’il vaut mieux jeter, laver ou mettre en caisse. Un second passage est possible selon le devis. L’attestation et la **garantie d’un an** complètent le traitement.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Savigny-sur-Orge (91600) : cinq situations types, une porte fermée à chaque fois',
    cas: [
      { t: 'La chambre d’enfant devenue bureau', x: 'Un tiroir plein de papier haché, des crottes derrière le lit. Situation type d’une maison où une pièce a changé d’usage. Nous posons les pièges derrière le meuble fixe et sous la fenêtre, nous fermons le tour du radiateur, et le linge touché part en machine.' },
      { t: 'La maison héritée, à vendre', x: 'Le compteur est coupé, les placards sont pleins. Avant les travaux ou les visites d’acheteurs, nous inspectons tous les niveaux, équipons les points de passage avec des pièges connectés et indiquons aux héritiers les accès à refermer. Une attestation accompagne le dossier.' },
      { t: 'Le cellier attenant à la cuisine', x: 'Les denrées sont rongées, la cuisine paraît intacte. Tout se passe derrière une porte mince. Nous traitons les deux pièces ensemble, remplaçons la grille percée du cellier et vous conseillons des contenants rigides pour les réserves.' },
      { t: 'L’appartement au-dessus d’une cave encombrée', x: 'Une souris remonte par la colonne de la cuisine. Le logement est équipé, mais la source se trouve plus bas. Un courrier au bailleur ou au syndic permet de faire vider la cave et d’y placer des postes fermés à clé.' },
      { t: 'La remise d’un restaurant', x: 'Nappes, menus, vaisselle de réserve : une pièce ouverte deux fois l’an. Nous la traitons hors service, relevons tout de vingt centimètres et ajoutons cette remise au plan de lutte de l’établissement, d’où elle est facilement absente.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Savigny-sur-Orge : propriétaire, héritier, locataire, qui prend le traitement en charge ?',
    paras: [
      'Savigny est une ville de propriétaires : ils occupent **62,4 %** des résidences principales (Insee, 2023). Chez soi, on règle le traitement et l’on choisit les travaux. Lorsqu’une maison appartient à plusieurs héritiers, mettez-vous d’accord par écrit sur le devis avant l’intervention : c’est plus simple que de se répartir une facture après coup.',
      'Pour les **35,8 %** de ménages locataires, la loi du 6 juillet 1989 (article 6) demande au bailleur un logement exempt d’espèces nuisibles et de parasites, et Service-public.fr en fait un critère de décence. Écrivez-lui dès les premières crottes, avec la date et des images. Si vous louez une maison avec un cabanon ou une cave encombrés à votre arrivée, dites-le dans ce courrier : l’état des lieux d’entrée peut servir de preuve.',
      'En immeuble, c’est le syndic qui fait traiter les caves, les gaines et les locaux communs. La dératisation de ces parties compte parmi les charges que le bailleur peut récupérer (Service-public.fr). Un désaccord persiste ? L’ADIL et le conciliateur de justice sont là pour cela. Notre article [qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie) résume les cas courants.',
    ],
  },
  faq: [
    { q: 'Je rouvre une chambre fermée depuis un an et je trouve des crottes : par quoi commencer ?', a: 'Par des photos, sans rien déplacer. Ouvrez la fenêtre une demi-heure, sortez de la pièce, puis envoyez-nous les images. L’emplacement des crottes et la poussière dérangée indiquent le trajet de la souris. Si vous rangez d’abord, ces indices disparaissent et la recherche devient plus longue.' },
    { q: 'Ma maison en meulière a une ancienne trappe à charbon : est-ce un accès ?', a: 'Elle peut l’être si son cadre a bougé ou si une simple planche la ferme. Regardez de l’intérieur, en plein jour, s’il passe de la lumière. Nous la condamnons avec du mortier, ou avec une tôle et un grillage fin si vous souhaitez garder la trappe et une ventilation.' },
    { q: 'Nous vidons la maison de nos parents à Savigny : faut-il traiter avant ou après le tri ?', a: 'Faites constater avant, traitez pendant. Une première visite repère les pièces occupées par les souris et vous évite de transporter un nid dans un carton. Les pièges sont ensuite placés au fil des pièces libérées, et les accès fermés avant la remise des clés.' },
    { q: 'Mon pavillon des Cherchefeuilles a un grenier non aménagé : comment le surveiller ?', a: 'Montez-y deux fois par an, à l’automne et à la fin de l’hiver, avec une lampe. Regardez l’isolant près de la trappe et autour des conduits : des galeries ou des touffes tassées sont des signes. Un piège témoin près de l’entrée, vérifié à chaque montée, complète la surveillance.' },
    { q: 'À Grand-Vaux, une cave voisine déborde d’affaires : que puis-je exiger ?', a: 'Vous pouvez demander au bailleur ou au syndic, par écrit, de faire respecter le règlement de l’immeuble et de traiter les parties communes. Décrivez ce que vous voyez sans accuser une personne d’avoir amené les souris. Gardez une copie : elle appuiera la suite si rien ne bouge.' },
    { q: 'L’Yvette coule derrière mon bâtiment : est-ce la cause des souris ?', a: 'C’est peu probable. La souris domestique cherche de la nourriture et un abri chaud, pas une rivière. L’eau intéresse plutôt le rat. Mesurez les crottes : entre 3 et 6 mm, le diagnostic penche pour la souris. Nos conseils sur le rat sont à la page [dératisation à Savigny-sur-Orge](/deratisation/savigny-sur-orge).' },
    { q: 'Je vends au marché ou je tiens une boutique près de la halle : que contrôler le soir ?', a: 'Trois choses : aucun aliment au sol, aucun carton contre un mur, un bas de porte qui ferme vraiment. Si vous manipulez des denrées, le règlement (CE) 852/2004 vous demande des procédures contre les nuisibles. Nous pouvons traiter après la fermeture et vous remettre une attestation.' },
    { q: 'Mon cabanon est infesté, la maison non : est-ce grave ?', a: 'Pas encore. Retirez les graines et les tissus, dégagez l’espace entre le cabanon et la façade, puis vérifiez la porte et les grilles du côté exposé. Un piège à l’intérieur de l’abri réduit la pression. Appelez si des crottes apparaissent au garage ou au cellier.' },
    { q: 'Le passage du tramway et des trains peut-il pousser les souris vers les maisons ?', a: 'Rien ne le démontre à Savigny. Un chantier ou un gros terrassement peut déranger des rongeurs, mais une ligne en service n’explique pas à elle seule une présence chez vous. Cherchez plutôt un accès ouvert et une source de nourriture, les deux causes sur lesquelles on peut agir.' },
    { q: 'Faut-il chauffer les pièces vides pour éviter les souris ?', a: 'Non, la température n’est pas un moyen de lutte. Ce qui compte est de les visiter, de les vider des textiles et du papier, et de garder leur porte bien ajustée. Une pièce fraîche, rangée et ouverte une fois par semaine leur plaît bien moins qu’un débarras.' },
    { q: 'Combien coûte un traitement contre les souris à Savigny-sur-Orge ?', a: 'Le tarif démarre à **120 € TTC** en appartement. Pour une maison, il dépend des annexes à inspecter et des ouvertures à fermer : un devis gratuit le précise avant toute intervention. Tout est expliqué sur la page des [tarifs de dératisation](/tarifs/deratisation).' },
    { q: 'Comment protéger des cartons d’archives et de photos ?', a: 'Remplacez le carton par des caisses rigides à couvercle, posées sur une étagère métallique écartée du mur. Laissez vingt centimètres libres au sol pour voir les traces. Évitez les sachets de blé empoisonné glissés entre les boîtes : ils exposent les enfants et les animaux sans régler l’accès.' },
    { q: 'Un matelas entreposé peut-il contenir un nid ?', a: 'Oui, la mousse et le tissu se prêtent bien à la confection d’un nid. Cherchez un trou rond sur la tranche ou de la bourre au sol. Si c’est le cas, ne le secouez pas. Emballez-le dans un film après l’avoir humidifié autour du trou, et sortez-le lorsque les pièges sont en place.' },
    { q: 'Je n’ai vu qu’une souris en vingt ans dans cette maison : dois-je traiter ?', a: 'Un contrôle suffit peut-être. Nettoyez une zone de passage, placez deux pièges contre le mur et observez. Si des crottes reviennent, n’attendez pas : la gestation dure 18 à 21 jours d’après l’université de Californie. Nos conseils de pose sont dans [où mettre un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Quel est le risque pour la santé lorsque je trie une pièce souillée ?', a: 'Il vient des crottes, de l’urine et de la poussière. L’université de Californie cite la salmonellose, la leptospirose et la chorioméningite lymphocytaire. Aérez, portez des gants, mouillez avec de l’eau de Javel diluée (un volume pour neuf d’eau), patientez cinq minutes, essuyez. En cas de fièvre ensuite, parlez-en à un médecin.' },
    { q: 'Les plaques engluées sont-elles adaptées à une pièce fermée ?', a: 'Oui si l’endroit est sec, peu poussiéreux et contrôlé régulièrement. Une plaque ne doit pas être abandonnée des semaines. Dans une pièce que vous n’ouvrez pas, nous préférons le piège connecté. Pour voir une plaque à l’œuvre : [notre capture à Paris 11e](/blog/souris-plaque-engluee-paris-11).' },
    { q: 'Puis-je laisser la maison pendant que vous intervenez ?', a: 'C’est possible après la première visite, si quelqu’un nous donne accès et si les pièces à traiter sont identifiées. Pour cette première fois, votre présence est utile : vous seul savez quand le bruit a commencé, ce qui a été déplacé et quelle porte coince depuis l’hiver dernier.' },
    { q: 'Une souris dans la chambre de ma mère âgée, un dimanche : pouvez-vous venir ?', a: 'Nous travaillons aussi le dimanche et répondons au téléphone. Signalez l’urgence et l’état de santé de la personne. En attendant, installez-la dans une autre pièce, fermez la porte avec une serviette au sol et retirez la nourriture de la table de nuit.' },
    { q: 'Quelles villes voisines de Savigny-sur-Orge traitez-vous contre les souris ?', a: 'Au nord-est, [Athis-Mons](/souris/athis-mons) ; au sud-est, de l’autre côté de l’Orge, [Viry-Châtillon](/souris/viry-chatillon). Pour Épinay-sur-Orge, Morsang-sur-Orge, Longjumeau, Morangis ou Juvisy-sur-Orge, consultez la page [souris en Essonne](/souris/essonne) et appelez-nous avec votre adresse.' },
    { q: 'La garantie couvre-t-elle toutes les pièces de la maison ?', a: 'Elle couvre pendant **un an** les zones traitées, celles que mentionne le devis. C’est une bonne raison de nous parler dès le départ du grenier, du cabanon ou de la pièce du sous-sol. Si une souris revient dans ces zones, nous reprenons la recherche de l’accès et les captures.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_SAV,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Savigny-sur-Orge (91600) : sept points à lire avant d’ouvrir le cellier',
      points: [
        '**Le lieu à vérifier** : la pièce, la cave ou le grenier où vous n’êtes pas entré depuis un mois.',
        '**Le premier geste** : photographier avant de ranger, la poussière garde la trace des trajets.',
        '**L’accès à trouver** : une ouverture d’environ 6 mm, derrière un meuble ou autour d’un tuyau.',
        '**La matière du nid** : papier, laine, isolant, tout ce qui se déchire.',
        '**Le traitement** : pièges, plaques, appâts sous clé si nécessaire, puis rebouchage.',
        '**Le prix** : dès 120 € TTC pour un appartement, sur devis gratuit pour une maison ([voir les tarifs](/tarifs/deratisation)).',
        '**La durée de la garantie** : un an sur les pièces traitées, avec attestation.',
      ],
    },
    barometre: 'Les données sur les logements saviniens viennent du recensement de l’Insee, la description des quartiers de Wikipédia. Le comportement de la souris est documenté par les universités de Californie et du Nebraska, les règles de nettoyage par les CDC américains. Le fonctionnement général de nos interventions est présenté sur la page [service souris](/services/souris).',
    interventionNote: 'Un bruit dans une pièce vide ne vient pas toujours du sol : [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons) explique comment suivre le son. Et si la pièce libre accueille des voyageurs, lisez aussi [notre retour sur une location de courte durée](/blog/souris-airbnb-saint-maur-des-fosses).',
    methodes: {
      titre: 'Contre les souris à Savigny-sur-Orge, quel piège dans quelle pièce ?',
      intro: 'Une pièce visitée chaque jour et un débarras ouvert deux fois l’an ne se surveillent pas de la même manière. Le critère principal est donc le suivant : qui va contrôler le dispositif, et quand ?',
      items: [
        { t: 'Pièce fermée ou maison vide : le piège connecté', x: 'Il envoie une alerte au moment de la capture. Personne n’a besoin de passer chaque matin, et aucun animal mort ne reste en place pendant des semaines.' },
        { t: 'Cellier et sous-sol : le piège mécanique en double', x: 'Deux appareils voisins contre le mur interceptent la souris dans un sens comme dans l’autre. On les relève d’un coup d’œil.' },
        { t: 'Arrière de cuisine : la plaque engluée', x: 'Glissée derrière un socle ou un électroménager, contre la paroi, elle trouve sa place où rien d’autre ne tient. Elle demande un contrôle rapproché.' },
        { t: 'Caves collectives : le poste d’appât fermé à clé', x: 'Le produit, réservé aux professionnels, y est inaccessible aux enfants et aux animaux. Il agit en plusieurs jours, sous la responsabilité d’un technicien Certibiocide.' },
        { t: 'Potager et dépendance : l’Ekomille', x: 'Un appareil [multicapture sans raticide](/services/deratisation-ecologique), pensé pour les propriétaires qui refusent tout appât chez eux.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses souris à notre équipe à Savigny-sur-Orge : ce qui change chez vous',
      items: [
        { t: 'On vous écoute', x: 'Vous vivez là depuis des années. Vos souvenirs de travaux valent mieux qu’un détecteur pour trouver un ancien passage.' },
        { t: 'On ouvre tout', x: 'Grenier, cave, abri, placard sous l’escalier : la visite inclut ce que l’on préfère d’habitude ne pas montrer.' },
        { t: 'On respecte vos affaires', x: 'Rien n’est jeté sans votre accord. Nous signalons ce qui est souillé, vous décidez.' },
        { t: 'On utilise les bons produits', x: 'Nos intervenants détiennent le Certibiocide, et le raticide n’est pas la réponse automatique.' },
        { t: 'On rebouche', x: 'L’élimination des animaux présents ne vaut que si les suivants trouvent un mur fermé.' },
        { t: 'On annonce le prix', x: 'Devis gratuit, écrit, établi avant le traitement à partir de vos photos ou d’une visite.' },
      ],
    },
    attente: {
      titre: 'Souris découverte à Savigny-sur-Orge : ce que vous pouvez faire dès maintenant',
      faire: [
        'Refermer la **pièce touchée** et en interdire l’accès aux enfants.',
        'Prendre en photo le **sol poussiéreux**, les tiroirs et les angles.',
        'Mettre à l’abri les **réserves du cellier** dans des bocaux ou des boîtes en métal.',
        'Noter **les travaux** des dernières années, percements compris.',
        'Retrouver les **clés de la cave et du cabanon** pour le jour du rendez-vous.',
      ],
      eviter: [
        'Transporter les **cartons suspects** dans une autre pièce ou dans la voiture.',
        'Passer **l’aspirateur** sur les crottes ou secouer les couvertures.',
        'Lâcher **le chat** dans la pièce après avoir déposé du poison.',
        'Percer le mur pour **voir ce qu’il y a derrière**.',
        'Reporter l’appel **aux prochaines vacances**.',
      ],
      note: 'Pour un tri qui ne peut pas attendre, portez des gants, travaillez fenêtre ouverte et mouillez avant de ramasser. L’article [leptospirose, risques et prévention](/blog/leptospirose-ile-de-france-risques-prevention) rappelle pourquoi ces précautions comptent.',
    },
    tarifsIntro: 'Pour un appartement savinien, le traitement est proposé dès 120 € TTC. Une maison se chiffre sur devis gratuit, selon les pièces à rouvrir, les annexes et les passages à fermer. Quelques photos suffisent pour une première estimation.',
    garantie: {
      titre: 'Souris revenue dans votre maison de Savigny-sur-Orge : la garantie joue pendant un an',
      paras: [
        'Une grande maison se modifie sans cesse : on change une fenêtre, on installe une pompe à chaleur, on transforme le garage. Un nouvel accès peut naître de ces travaux. Pendant les douze mois qui suivent le traitement, une réapparition dans une zone traitée déclenche une nouvelle recherche de notre part.',
        'De votre côté, un geste compte plus que les autres : retourner voir la pièce concernée. Une visite par semaine le premier mois, puis une par mois, suffit pour repérer une crotte fraîche et nous appeler avant l’installation d’une portée.',
      ],
    },
    pros: {
      titre: 'Commerces, syndics, bureaux et Ehpad de Savigny-sur-Orge : surveiller aussi les locaux sans passage',
      intro: 'Dans un local professionnel, les espaces ouverts au public sont nettoyés chaque jour. La souris choisit l’autre côté de la porte. Voici où nous concentrons l’inspection, métier par métier.',
      items: [
        { t: 'Restaurants et alimentation', x: 'Réserve sèche, faux plafond, dessous des appareils froids. Le traitement a lieu hors service et l’attestation rejoint vos documents d’hygiène.' },
        { t: 'Copropriétés et bailleurs', x: 'Recensement des caves sans occupant connu, des gaines ouvertes et des locaux à encombrants, puis traitement groupé sur un seul devis.' },
        { t: 'Bureaux et associations', x: 'Salle d’archives, placard à fournitures, coin café : nous protégeons le papier et les câbles, avec une intervention en dehors des horaires d’accueil.' },
        { t: 'Ehpad et foyers', x: 'Offices d’étage, lingerie, chambres libérées : les dispositifs sont fermés à clé et leur emplacement est convenu avec la direction.' },
      ],
    },
    prevention: {
      titre: 'Une maison sans souris à Savigny-sur-Orge : faire vivre les pièces vides',
      items: [
        { t: 'Ouvrir', x: 'Choisissez un jour fixe par mois pour entrer dans chaque pièce, chaque placard et chaque annexe, même quelques secondes.' },
        { t: 'Alléger', x: 'Donnez ou jetez les textiles et papiers sans usage. Moins de matière à déchirer, moins d’endroits où nicher.' },
        { t: 'Écarter', x: 'Laissez un vide entre les meubles et le mur du sous-sol, assez large pour passer une lampe et voir le bas de la cloison.' },
        { t: 'Fermer', x: 'Ajustez les bas de porte intérieurs. Entre un cellier et une cuisine, une simple plinthe automatique peut protéger toute la maison.' },
        { t: 'Transmettre', x: 'Notez l’emplacement des accès rebouchés. Un futur acheteur, un locataire ou un artisan évitera ainsi de les rouvrir.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Savigny-sur-Orge (91600) : un exterminateur à joindre 7 jours sur 7',
      paras: [
        'Une odeur de brûlé près d’une gaine rongée, une souris dans la chambre d’une personne alitée ou un commerce qui ouvre le lendemain : appelez le **07 68 07 72 19** sans attendre. Le soir et le week-end, l’**urgence** reçoit la même écoute qu’un matin de semaine, et nous fixons le passage selon la situation.',
        'Pour gagner du temps, indiquez la pièce touchée, la date de sa dernière ouverture et l’endroit où vous avez rangé les clés des annexes. Le traitement peut démarrer à l’arrivée du technicien, pièce par pièce, sans mettre toute la maison sens dessus dessous.',
      ],
    },
    mairieNote: 'Un pavillon abandonné ou un terrain encombré attire les rongeurs dans votre rue de Savigny-sur-Orge ? Écrivez au propriétaire si vous le connaissez, puis signalez l’adresse en mairie, qui veille à la salubrité publique. À l’intérieur de votre logement, la démarche reste privée.',
  },
}
export default fiche
