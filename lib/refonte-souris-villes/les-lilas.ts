import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris aux Lilas, refonte du 23/12/2026. Fil de la page : une ville minuscule et très dense, où tout se joue sur ce qui sépare deux
// logements (plancher, marche, mur, dalle, clôture). Faits : infos.py (Insee 93045 : 23 843 habitants, 1,26 km², 18 986 hab/km²),
// tableaux Insee RP 2023 (11 969 logements, 89,2 % d’appartements, 1 133 maisons, périodes d’achèvement, statut d’occupation, 47,4 % de
// ménages installés depuis dix ans ou plus, 43,7 % de personnes seules, une résidence de tourisme de 58 places) et dossier derat-blocs
// (article Wikipédia : colline de Belleville, 131 m, bois défriché à partir des années 1830, allées en étoile, commune créée en 1867,
// fort de 1844 à 1848, rue de Paris, ligne 11, théâtre de 1903 à 1905 ; Le Pré-Saint-Gervais et Romainville : dossiers de ces villes).
// Aucune commune limitrophe n’a de page souris : liens vers Paris et la Seine-Saint-Denis.
// Écartés : caves communicantes et terriers du fort (affirmés sur la page dératisation, sans source), usage des locaux du fort,
// personnalités, dépôt de bus, notion de « gentrification », lofts de la fabrique de boutons.
const GEO = geo('93045', 'Les Lilas')
const WIKI_VILLE = wiki('Les Lilas', 'colline de Belleville, point culminant, ancien bois, lotissement en étoile, création de la commune, fort, rue de Paris, métro, théâtre')
const INSEE_LIL = { label: 'Insee, dossier complet, Les Lilas (93045) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93045' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Aux Lilas, vingt-quatre mille personnes vivent sur 1,26 km². On entend le voisin éternuer, on partage un mur, une courette, un bout de jardin. La souris profite de cette proximité mieux que quiconque. Nous cherchons la séparation qu’elle franchit, nous la capturons au passage, puis nous rendons ce mur vraiment étanche.',
  societe: {
    titre: 'Société de dératisation aux Lilas (93260) : la souris du voisin est aussi la vôtre',
    paras: [
      'Prenez la population, **23 843 habitants**, divisez par la surface : vous obtenez **18 986 habitants au km²** (Insee). À ce niveau, un logement n’est jamais seul. Il a un voisin de côté, un autre au-dessus, un commerce ou une cour derrière. Une souris qui parcourt quelques mètres pour manger change donc facilement de foyer sans mettre le nez dehors. C’est la première chose que nous expliquons au téléphone : savoir qui habite de l’autre côté du mur compte autant que savoir où sont les crottes.',
      'Notre **société de dératisation** adapte la visite à cette réalité. Un tour rapide de l’appartement, puis une question simple devant chaque paroi : qu’y a-t-il derrière ? Une salle de bains, une gaine, un atelier, un remblai ? Le traitement se construit sur ces réponses. Il se fait dans un seul logement quand c’est suffisant, et à plusieurs lorsque la piste traverse une cloison.',
      'Les techniciens viennent de Saint-Maurice, tous les jours de la semaine, soirs compris, et possèdent tous le **Certibiocide**. Des trous larges au pied d’un talus ou des crottes de plus d’un centimètre annoncent un rat : la page [dératisation aux Lilas](/deratisation/les-lilas) traite ce sujet. Si vous trouvez en plus des insectes bruns près de l’évier, voyez [les cafards aux Lilas](/cafards/les-lilas).',
    ],
  },
  chiffres: [
    { valeur: '1,26 km²', texte: 'pour toute la commune (Insee). À pied, on en fait vite le tour. Sur un territoire aussi réduit, les logements se partagent des murs, des cours et des clôtures.', source: GEO },
    { valeur: '89,2 %', texte: 'des logements des Lilas sont des appartements (Insee, 2023), soit 10 680 sur 11 969. Le nombre décrit l’habitat et rien d’autre ; il explique notre insistance sur les planchers et les gaines.', source: INSEE_LIL },
    { valeur: '47,4 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus (Insee, 2023). En dix ans, on a changé une chaudière, un évier, une box internet : trois occasions de laisser un trou.', source: INSEE_LIL },
    { valeur: '50 à 75', texte: 'crottes par jour et par souris, selon l’université du Nebraska. En trois jours, un seul animal en laisse assez pour que son itinéraire se devine.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris aux Lilas : un plancher, une marche, un mur, une dalle, une clôture',
    intro: 'Aux Lilas, parler de quartiers éloignés n’a guère de sens : la commune tient dans un mouchoir. Nous préférons classer les adresses selon **ce qui les sépare du voisin**. Cinq limites, que l’on croit solides, et la façon dont une souris peut les franchir.',
    zones: [
      {
        nom: 'Le plancher : habiter au-dessus d’un commerce, rue de Paris',
        texte: 'La **rue de Paris** prolonge la rue de Belleville et traverse la ville en direction de Romainville (Wikipédia). C’est l’axe principal, et le théâtre du Garde-Chasse s’y dresse depuis 1905. Lorsqu’un logement surmonte une boutique, seul un plancher les sépare, avec ses passages de tuyaux et de câbles. Nous cherchons ces percements par en dessous comme par en dessus. Un faux plafond de magasin, rarement ouvert, mérite toujours un coup d’œil, si l’exploitant en est d’accord.',
        photo: photoVille('les-lilas', 'theatre-garde-chasse-facade.jpg', 'La façade en pierre du théâtre du Garde-Chasse, ses grandes baies cintrées et son perron', 'Le **théâtre du Garde-Chasse**, repère de la rue de Paris : dans les immeubles mixtes de cet axe, nous examinons le plancher entre commerce et logement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Garde_Chasse_Lilas_5.jpg'),
      },
      {
        nom: 'La marche : la cité Saint-Germain et la pente',
        texte: 'La ville occupe un morceau de la colline de Belleville et atteint **131 mètres**, record du département (Wikipédia). La **cité Saint-Germain** le rappelle avec son escalier de briques. Sur un terrain incliné, une pièce peut être enterrée d’un côté et de plain-pied de l’autre. La souris, elle, n’a pas besoin de l’escalier, elle entre au niveau qui l’arrange. Dans une maison en pente, nous relevons donc la hauteur du sol sur chaque façade avant de chercher les ouvertures correspondantes à l’intérieur.',
        photo: photoVille('les-lilas', 'cite-saint-germain.jpg', 'Escalier de briques, voie pavée, fontaine en fonte, mur de clôture à soubassement de pierres et maison blanche, cité Saint-Germain aux Lilas', 'L’**escalier de la cité Saint-Germain** : quand le sol change de niveau, le bas d’un mur chez vous peut être le milieu d’un mur chez le voisin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Saint_Germain_-_Les_Lilas_(FR93)_-_2021-04-27_-_1.jpg'),
      },
      {
        nom: 'Le mur : les maisons de l’ancien bois et leurs jardins clos',
        texte: 'À partir des années 1830, on a défriché un bois pour bâtir des maisons le long d’allées disposées en étoile, autour du rond-point devenu place du Général-de-Gaulle (Wikipédia). Il subsiste dans la commune **1 133 maisons** (Insee, 2023). Un haut mur protège des regards, pas des rongeurs. Couvert de lierre, il offre même une échelle et une cachette. Nous vérifions le côté jardin, le chaperon, la jonction avec la façade, puis la porte de service que plus personne n’utilise.',
        photo: photoVille('les-lilas', 'maison-rue-jean-moulin.jpg', 'Une maison bourgeoise derrière un haut mur couvert de lierre, rue Jean-Moulin aux Lilas', 'Rue Jean-Moulin, un **haut mur garni de lierre** : ce type de clôture se contrôle surtout au point où elle rejoint la maison.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Rue_Jean_Moulin_Les_Lilas_Maison_du_n%C2%B0_40_et_borne_des_eaux_de_Paris.jpg'),
      },
      {
        nom: 'La dalle : les grands immeubles près du parc Simone-Veil',
        texte: 'Les immeubles hauts dépassent des arbres du **parc Simone-Veil**. Dans un bâtiment de ce gabarit, une dalle de béton coupe la route mieux qu’un vieux plancher, sauf là où on l’a percée. Colonne d’eau, chauffage, ventilation, vide-ordures désaffecté : c’est une affaire de plombier plus que de chasseur. Nous demandons quels travaux ont été faits sur les colonnes et contrôlons les traversées, du local à déchets au dernier étage concerné.',
        photo: photoVille('les-lilas', 'parc-simone-veil-pelouse.jpg', 'Allée claire, portillon vert, ganivelles de bois, massifs et aire de jeux devant de grands immeubles, parc Simone-Veil aux Lilas', 'Le **parc Simone-Veil** et les immeubles derrière lui : un goûter ramassé et des bacs fermés font plus contre les souris qu’une pelouse rase.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Simone_Veil_-_Les_Lilas_(FR93)_-_2021-05-01_-_2.jpg'),
      },
      {
        nom: 'La clôture : le nord de la ville, autour du fort',
        texte: 'Le **fort de Romainville**, qui a gardé son nom en changeant de commune, a été construit à partir de **1844** ; le parc municipal des sports est à côté (Wikipédia). Ce secteur laisse un peu plus de place au vert. Les logements qui donnent sur un talus, une haie ou un terrain de jeu ont une façade à surveiller plus que les autres : la leur. Seuils, grilles basses, portes de cave et arrivée des gaines y passent au contrôle, quel que soit le rongeur aperçu dehors.',
        photo: photoVille('les-lilas', 'fort-remparts.jpg', 'Porte en pierre de taille du fort de Romainville dans un long mur de moellons, drapeau, arbres nus et base de la tour hertzienne, aux Lilas', 'L’enceinte du **fort de Romainville**, aux Lilas : pour un immeuble qui fait face à un espace ouvert, tout se joue au rez-de-chaussée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Romainville_-_Les_Lilas_(FR93)_-_2024-02-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Votre souris ou celle d’à côté ? Quatre observations pour trancher aux Lilas',
    intro: 'Un bruit dans un mur partagé ne dit pas de quel côté se trouve l’animal. Les traces, si. Consacrez dix minutes à cet examen avant de sonner chez le voisin : vous aurez quelque chose de concret à lui montrer.',
    items: [
      {
        nom: 'Vous l’avez vue : décrivez-la',
        texte: 'Couleur grise ou brune, oreilles rondes assez grandes, queue fine. L’université de Californie donne **13 à 18 cm** du museau au bout de la queue, laquelle en prend **7,5 à 10**. Une bestiole de **11 à 30 g** (Wikipédia) tient dans une boîte d’allumettes de cuisine. Retenez surtout la direction de sa fuite : vers un mur extérieur, vers la gaine ou vers la porte palière ? Ce détail oriente toute la suite.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** : dans un petit appartement, elle met moins de deux secondes à rejoindre son mur.' },
      },
      {
        nom: 'Vous trouvez des crottes : comptez-les',
        texte: 'Trois ou quatre grains isolés de **3 à 6 mm** évoquent une visite. Des dizaines, serrées dans un angle, indiquent qu’elle mange ou qu’elle niche tout près. Essuyez la zone, puis revenez le lendemain : s’il y en a de nouvelles, l’animal vit encore dans les parages. Notre comparatif [crottes de souris, crottes de rat](/blog/crottes-de-rat-ou-de-souris-reconnaitre) aide à ne pas confondre les deux.',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes** près de pièces de monnaie : le nombre et la fraîcheur en disent autant que la taille.' },
      },
      {
        nom: 'Vous sentez quelque chose : ouvrez les meubles un à un',
        texte: 'L’urine laisse une **odeur de musc**, plus forte là où l’air ne circule pas. Dans une cuisine de poche, tout est collé : meuble d’évier, lave-linge, poubelle. Tirez les paquets vers vous. Un coin de sachet grignoté, un torchon effiloché, une petite boule de papier : le nid peut se trouver à moins d’un mètre. Pour organiser votre cuisine en attendant, suivez [nos conseils cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **placard touché** jusqu’au fond : si ce panneau s’appuie sur un mur mitoyen, parlez-en au logement d’à côté.' },
      },
      {
        nom: 'Vous voyez un trou : cherchez ce qu’il y a derrière',
        texte: 'Un jour de **6 mm** environ laisse passer une souris. Présentez une feuille de papier devant : si elle frémit, l’air circule, donc le trou débouche quelque part. Vers la gaine, le voisin ou la rue, la réponse n’est pas la même. Le Nebraska recommande treillis de cuivre, fibre d’inox, grillage fin ou mortier. [Les entrées les plus courantes](/blog/souris-par-ou-entrent-elles) sont listées dans notre guide.',
        photo: { ...PH_FENTE, legende: 'Cette **petite souris** a trouvé un vide entre deux matériaux : dans une ville où les bâtiments se touchent, chaque raccord compte.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui peut aider une souris à circuler aux Lilas : le bâti, la place, les travaux',
    paras: [
      'Premier facteur, l’**histoire du bâti**. Un quart des résidences principales, **25,2 %**, date d’avant 1946, un autre quart des années 1946 à 1970, et **30,7 %** ont été achevées entre 1971 et 1990 (Insee, 2023). Une maison, un immeuble de rapport et une résidence moderne peuvent se suivre sur le même trottoir. Or une souris passe sans peine d’une époque à l’autre par le raccord, là où l’on a appuyé un mur neuf contre un vieux.',
      'Deuxième facteur, la taille des logements. Les deux et trois pièces représentent **57,5 %** des résidences principales (Insee, 2023). Quand la place manque, on range en hauteur, sous le lit, dans la cave, sur le balcon. Rien de honteux, mais une pile de sacs contre un mur mitoyen offre un abri que l’on ne soulève jamais. Dégager vingt centimètres le long des parois rend le traitement bien plus simple.',
      'Troisième facteur, la solitude. **43,7 %** des ménages comptent une seule personne (Insee, 2023). Seul chez soi, on doute de ce que l’on a entendu, on attend un second signe, on hésite à déranger. Pendant ce temps, une souris atteint l’âge adulte en **5 ou 6 semaines** (université de Californie). Une photo envoyée dès le premier indice ne vous engage à rien et lève le doute.',
      'Restent les **travaux**. **916** résidences principales ont été achevées entre 2006 et 2020 (Insee), et d’anciens bâtiments d’activité, comme la fabrique de boutons et sa verrière, témoignent du passé artisanal de la ville. Un atelier transformé, une cour refaite, une extension : chaque chantier crée des gaines neuves dans des murs anciens. Avant la réception, demandez que toutes les réservations soient comblées, même celles que cachera le doublage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris aux Lilas (93260) : votre côté du mur, puis l’autre',
    etapes: [
      { t: 'Dites-nous qui vit autour', x: 'Au **07 68 07 72 19** ou sur WhatsApp, décrivez les traces et le voisinage : mur commun, commerce, cour, étage du dessous. Le prix d’un traitement en appartement débute **dès 120 € TTC**. Une maison, un atelier ou des parties communes sont chiffrés gratuitement ([voir les tarifs](/tarifs/deratisation)).' },
      { t: 'Nous testons chaque paroi', x: 'Lumière rasante, souffle d’air, son creux : le technicien passe les murs en revue et classe les ouvertures, celles qui mènent dehors, celles qui mènent chez quelqu’un. Il vous montre ce qu’il trouve au fur et à mesure, vous n’avez pas à le croire sur parole.' },
      { t: 'Nous capturons au bon endroit', x: 'Dans peu d’espace, trop de pièges gênent. Quelques plaques ou pièges mécaniques bien orientés, collés au mur, par deux et à 3 mètres au plus les uns des autres, suffisent à couvrir un trajet. Le poste d’appâtage fermé à clé est gardé pour les foyers plus importants, et la [méthode sans raticide](/services/deratisation-ecologique) reste possible.' },
      { t: 'Nous scellons la limite', x: 'Une fois le calme revenu, les percements sont bouchés de votre côté et, si le voisin l’accepte, du sien. Un contrôle termine le travail, un second passage a lieu si besoin. Vous recevez une attestation et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris aux Lilas (93260) : cinq situations types entre voisins',
    cas: [
      { t: 'Exemple type : le mur de la salle de bains', x: 'Deux appartements, deux salles de bains dos à dos. Chacun entend gratter et croit l’autre responsable. La souris loge dans le coffrage commun. On ouvre une seule trappe, on piège de part et d’autre, puis on scelle autour des évacuations : un traitement, deux foyers tranquilles.' },
      { t: 'Exemple type : la maison et son appentis', x: 'Vélos, outils et sacs de terreau s’entassent dans un appentis collé à la cuisine. La souris y dort et vient dîner par le passage du robinet extérieur. On vide l’appentis, on équipe ses angles, et le percement du robinet est repris au mortier.' },
      { t: 'Exemple type : l’ancien atelier devenu logement', x: 'Grande hauteur, tuyaux apparents, dalle rapiécée. Les recoins sont hors d’atteinte et l’on ne sait pas où regarder. On suit alors les réseaux un par un jusqu’à leur sortie, et l’on place les dispositifs en hauteur autant qu’au sol, car la souris grimpe sur les gaines.' },
      { t: 'Exemple type : le commerce qui reçoit tôt', x: 'Livraison avant l’ouverture, porte arrière bloquée par une caisse. Une souris n’a besoin que de cet instant. Traitement de la réserve, bas de porte refait, et une habitude à prendre : ouvrir les cartons dehors ou dans une zone vide, jamais contre l’étagère.' },
      { t: 'Exemple type : la petite copropriété sans gardien', x: 'Six lots, un syndic que l’on ne voit guère, une cave où chacun a la clé de son seul box. Nous proposons une date unique pour ouvrir tous les box, puis un traitement du sous-sol entier. Le syndic sait ensuite ce qui a été posé, et où.' },
    ],
  },
  quiPaie: {
    titre: 'Des souris qui passent d’un logement à l’autre aux Lilas : à qui la charge du traitement ?',
    paras: [
      'Les locataires forment **58,2 %** des ménages lilasiens, et **27,0 %** du total loue en HLM (Insee, 2023). Pour eux, un texte de référence : la loi du 6 juillet 1989, dont l’article 6 demande au bailleur un logement exempt d’espèces nuisibles et de parasites. Un courriel suffit pour commencer, une lettre recommandée si rien ne vient. Joignez les images et précisez la pièce, le mur et l’heure.',
      'Quand la souris franchit une paroi commune, le partage se discute. Côté privatif, chaque propriétaire traite son lot. Côté gaine, cave, hall ou local à poubelles, c’est la copropriété, représentée par son syndic. Ces frais de dératisation des communs peuvent ensuite être récupérés dans les charges locatives, rappelle service-public.fr.',
      'Un accord amiable entre voisins est la voie la plus courte : une visite groupée, un devis par logement, et chacun règle le sien. Si l’un refuse, votre propre logement peut tout de même être traité et fermé. L’**ADIL** de Seine-Saint-Denis renseigne sur les cas litigieux. Pour préparer vos arguments : [nuisibles, location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les souris aux Lilas ?', a: 'Un appartement est traité **dès 120 € TTC**. Le devis, gratuit, précise ce qui est posé et ce qui est rebouché. Pour une maison, un commerce ou une cage d’escalier, l’étude se fait sur photos ou après une visite ([détail des prix](/tarifs/deratisation)).' },
    { q: 'Mon voisin a des souris et refuse de traiter : suis-je condamné à en avoir ?', a: 'Non. Fermer votre côté du mur réduit fortement les passages, même si le foyer reste en face. Nous capturons celles qui sont déjà chez vous, puis nous scellons plinthes et tuyaux. En parallèle, écrivez au syndic : lui peut demander un contrôle des parties communes.' },
    { q: 'La souris passe-t-elle à travers un mur mitoyen plein ?', a: 'À travers la maçonnerie saine, non. Elle utilise ce qui la traverse : une ancienne porte murée à la va-vite, un tuyau, une gaine électrique, une poutre. C’est pourquoi un mur de quarante centimètres peut être plus perméable qu’une cloison récente.' },
    { q: 'J’habite près de la place du Général-de-Gaulle dans une maison ancienne : par quoi commencer ?', a: 'Par la cave et par la cuisine, les deux bouts du trajet le plus courant. Cherchez les crottes sur le rebord des soupiraux, puis derrière le four. Si les deux endroits sont marqués, il existe un passage vertical entre eux, celui de l’eau ou du gaz par exemple.' },
    { q: 'Le métro amène-t-il des souris dans les immeubles autour de Mairie des Lilas ?', a: 'Aucune donnée publique ne permet de l’affirmer. Une souris s’éloigne peu de son nid, neuf mètres environ. Celle de votre cuisine vit donc, selon toute vraisemblance, dans votre immeuble ou dans celui qui le touche, et c’est là qu’il faut la chercher.' },
    { q: 'Notre immeuble est en haut de la colline, cela nous protège-t-il ?', a: 'Pas de la souris. L’altitude de 131 mètres change la vue, pas la qualité des joints. Elle ne craint ni l’escalier ni l’étage. En revanche, un terrain en pente crée des sous-sols semi-enterrés dont une façade est à hauteur de jardin : contrôlez celle-là avec soin.' },
    { q: 'Je vis dans un ancien atelier avec une verrière : où mettre les pièges ?', a: 'Le long des murs pleins, au pied des poteaux et sur le chemin des gaines, jamais au milieu du volume. Sous une verrière, évitez les plaques en plein soleil, la colle s’altère. Un repérage des sorties de réseaux, chauffage au sol compris, précède toujours la pose.' },
    { q: 'Puis-je laisser une gamelle de graines pour les oiseaux sur mon balcon ?', a: 'Mieux vaut éviter. Les graines tombent chez le voisin du dessous et nourrissent les rongeurs aussi bien que les mésanges. Si vous y tenez, choisissez une petite quantité dans une mangeoire suspendue, à retirer le soir, et balayez le sol du balcon chaque jour.' },
    { q: 'Peut-on organiser un traitement commun à plusieurs maisons d’un passage ?', a: 'Oui, et c’est plus logique lorsque les murs se touchent. Une personne nous transmet les coordonnées et les photos de chacun. Nous inspectons à la suite, puis chaque foyer reçoit son devis. Les accès communs, comme une courette ou un muret creux, sont examinés une seule fois.' },
    { q: 'La souris est-elle entrée par la grille de ventilation de ma cuisine ?', a: 'C’est à vérifier : une grille cassée ou trop large laisse le passage. Ne la bouchez pas, l’air doit circuler, surtout avec un appareil à gaz. La bonne réponse est un grillage métallique à mailles fines, 6 mm au plus, fixé derrière la grille d’origine.' },
    { q: 'J’ai un bébé qui rampe : quel traitement choisir ?', a: 'Uniquement des dispositifs inaccessibles : derrière une plinthe fixée, dans un coffrage, dans un boîtier à clé. Aucune plaque ne reste à découvert. Parlez-nous aussi de ses habitudes, coin tapis ou parc, afin que nous placions tout à l’opposé et que vous sachiez où chaque pièce se trouve.' },
    { q: 'Souris, bruits de tuyaux ou voisin bricoleur : comment faire la différence ?', a: 'Un tuyau claque quand l’eau chaude arrive, un voisin suit des horaires. La souris gratte par petites séries, surtout à la nuit tombée et un peu avant l’aube. Notez l’heure trois soirs de suite. Si le bruit se déplace le long de la plinthe, l’hypothèse du rongeur se renforce.' },
    { q: 'Est-ce la peine de relâcher la souris au parc Lucie-Aubrac ?', a: 'Non. L’université de Californie signale qu’une souris libérée jusqu’à 800 mètres environ peut revenir. Dans une ville de 1,26 km², vous seriez à peine assez loin. Et si elle ne retrouve pas votre porte, elle en cherchera une autre, chez un voisin du parc.' },
    { q: 'Quels aliments faut-il protéger en premier ?', a: 'Ceux qui restent ouverts : farine, riz, pâtes, chocolat, croquettes, pain de la veille. Le plastique souple ne l’arrête pas, le verre et le métal oui. Pensez aussi au sac de goûter dans l’entrée et au tiroir de l’ordinateur, où l’on oublie facilement une barre de céréales.' },
    { q: 'Une souris peut-elle entrer dans ma voiture garée au parking ?', a: 'Cela arrive : le compartiment moteur garde la chaleur et contient des mousses. Regardez les traces sous le capot et retirez toute nourriture de l’habitacle. Nous traitons le local et ses accès, à la demande du syndic s’il s’agit d’un parking commun ; les câbles se confient au garagiste.' },
    { q: 'Comment ramasser des crottes dans une cuisine sans fenêtre ?', a: 'Ouvrez la porte et la fenêtre la plus proche pendant une demi-heure, sans ventilateur dirigé vers les crottes. Gants aux mains, humidifiez avec de la Javel coupée à neuf volumes d’eau, laissez agir cinq minutes, essuyez au papier. Les CDC américains écartent balai et aspirateur, car ils soulèvent la poussière.' },
    { q: 'Après combien de prises peut-on dire que c’est fini ?', a: 'Ce n’est pas le nombre de prises qui compte, c’est l’arrêt des signes : pièges intacts, aucune crotte sur une surface propre, plus de bruit. Une seule capture peut suffire, comme il peut en falloir davantage. Nous décidons de reboucher à ce moment-là, pas avant.' },
    { q: 'Les boîtiers à ultrasons sont-ils utiles entre deux appartements ?', a: 'L’université de Californie juge leur utilité très limitée. Un son aigu ne traverse pas la cloison, or c’est derrière elle que se trouve la souris. Gardez plutôt ce budget pour des bocaux et un bon bas de porte ([ce qu’il faut savoir des ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)).' },
    { q: 'Et de l’autre côté de la limite, à Paris, Bagnolet ou Romainville, intervenez-vous ?', a: 'Oui. Paris, Pantin, Le Pré-Saint-Gervais, Bagnolet et Romainville entourent la commune, et une adresse limitrophe ne change rien pour nous. Consultez [les souris à Paris](/souris/paris) ou [en Seine-Saint-Denis](/souris/seine-saint-denis) selon votre côté de la rue.' },
    { q: 'Que se passe-t-il si une souris revient par le logement voisin pendant la garantie ?', a: 'Vous nous prévenez et nous revenons dans les pièces traitées. Nous vérifions d’abord que nos fermetures ont tenu, puis nous cherchons le nouvel accès. La garantie d’**un an** couvre votre logement ; pour celui d’à côté, il faudra l’accord et la commande de son occupant.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_LIL, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Les Lilas (93260) et les souris : sept choses à se dire entre voisins',
      points: [
        '**Parlez-vous** : un mur partagé, c’est un problème partagé, et deux témoignages valent mieux qu’un.',
        '**Regardez au sol** : les crottes, de 3 à 6 mm, trahissent le côté du mur où elle mange.',
        '**Ne bouchez rien** avant les captures, vous l’enverriez à côté.',
        '**Prix** : dès 120 € TTC pour un appartement, devis gratuit pour le reste.',
        '**Matériel** : plaques, pièges, postes fermés à clé, ou solution sans raticide.',
        '**Ouverture suspecte** : tout ce qui dépasse 6 mm environ.',
        '**Ensuite** : trous scellés, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Population, surface et logements : Insee. Relief, histoire et rues : Wikipédia. Comportement de la souris : universités de Californie et du Nebraska. Hygiène : CDC américains et Santé publique France. Pour la présentation générale de nos traitements, rendez-vous sur [notre page souris](/services/souris).',
    interventionNote: 'Une intervention réelle vaut mieux qu’un long discours : dans un immeuble de Paris 11e, [une souris a été prise sur plaque engluée](/blog/souris-plaque-engluee-paris-11), et nous en avons gardé les photos.',
    methodes: {
      titre: 'Piéger une souris aux Lilas quand chaque mètre carré est occupé',
      intro: 'Dans un petit logement, le dispositif doit disparaître sous un meuble, supporter un chat curieux et ne pas gêner le passage. Nous choisissons donc par place disponible autant que par efficacité.',
      items: [
        { t: 'Deux centimètres de libre : la plaque', x: 'Elle glisse sous un lave-linge ou derrière un socle. Nous la fixons pour qu’elle ne se déplace pas et la retirons à la fin du traitement.' },
        { t: 'Un angle de placard : le piège mécanique', x: 'Compact et réutilisable, il se place à angle droit du mur. On le double pour couvrir les deux sens de passage.' },
        { t: 'Une trappe ou un coffrage : le piège connecté', x: 'Inutile d’ouvrir chaque matin, l’appareil signale lui-même la capture. C’est pratique derrière une baignoire.' },
        { t: 'Une cave ou un local commun : le poste à clé', x: 'L’appât biocide y reste hors d’atteinte. Réservé au technicien certifié, il demande plusieurs jours pour agir.' },
        { t: 'Une courette ou un jardinet : l’Ekomille', x: 'Un appareil à captures multiples, [sans raticide](/services/deratisation-ecologique), quand l’espace extérieur est clos et que plusieurs rongeurs circulent.' },
      ],
    },
    pourquoi: {
      titre: 'Souris aux Lilas : l’intérêt d’un dératiseur qui sonne aussi chez le voisin',
      items: [
        { t: 'Un regard neutre', x: 'Nous montrons les traces, sans désigner de coupable. Les relations d’immeuble s’en portent mieux.' },
        { t: 'Des solutions à l’échelle du lieu', x: 'Un deux-pièces n’est pas équipé comme un entrepôt : juste ce qu’il faut, bien placé.' },
        { t: 'Une vraie compétence biocide', x: 'Le Certibiocide de nos intervenants atteste de leur formation à ces produits.' },
        { t: 'Des trous fermés, pas maquillés', x: 'Cuivre, inox, mortier : des matériaux que les dents ne traversent pas.' },
        { t: 'Un devis lisible', x: 'Le traitement, les fermetures et la garantie y figurent, avant tout engagement.' },
        { t: 'De la discrétion dans les petites rues', x: 'Sur demande, le véhicule arrive sans marquage.' },
      ],
    },
    attente: {
      titre: 'Souris aux Lilas : que faire ce soir, avec les moyens du bord ?',
      faire: [
        'Frapper chez le **voisin mitoyen** et comparer vos observations.',
        'Passer le **pain et les fruits** dans le four éteint ou le réfrigérateur.',
        'Dégager **vingt centimètres** le long du mur suspect.',
        'Marquer les trous avec un **ruban adhésif de couleur**.',
        'Descendre la **poubelle** avant la nuit.',
      ],
      eviter: [
        'Taper contre le **mur** pour la faire fuir : elle change de cloison.',
        'Poser du **raticide en vrac** sous l’évier ou dans la cour.',
        'Coller une **plaque** sur le passage d’un enfant.',
        'Balayer les **crottes** à sec sur le palier.',
        'Accuser l’étage du dessous sans la moindre **preuve**.',
      ],
      note: 'La souris se tient dans la cloison et vous ne savez pas quoi en penser ? Notre dossier sur [les bruits dans les murs](/blog/souris-dans-les-murs-cloisons) vous aide à patienter utilement.',
    },
    tarifsIntro: 'Aux Lilas, neuf logements sur dix sont des appartements : leur traitement est proposé dès 120 € TTC. Deux voisins qui commandent ensemble reçoivent chacun leur devis gratuit, tout comme les maisons, ateliers, commerces et copropriétés.',
    garantie: {
      titre: 'Douze mois de garantie aux Lilas, même avec des murs partagés',
      paras: [
        'Nous ne pouvons pas garantir l’appartement d’à côté, mais nous répondons du vôtre. Si des crottes réapparaissent dans l’année sur le périmètre traité, un appel suffit : le technicien revient, contrôle les fermetures et reprend le traitement.',
        'Pour en profiter pleinement, prévenez-nous quand un artisan touche à un mur, une gaine ou un évier. Un percement oublié est la cause la plus simple d’un retour, et la plus facile à corriger. Gardez aussi la première photo : comparée à la nouvelle, elle montre si la souris suit le même trajet.',
      ],
    },
    pros: {
      titre: 'Commerces, foyers et résidences des Lilas : protéger ses voisins en se protégeant',
      intro: 'Dans une ville aussi serrée, un professionnel touché inquiète tout l’immeuble. L’inverse est vrai aussi. Voici ce que nous proposons selon l’activité, en urgence comme en prévention.',
      items: [
        { t: 'Restaurants, boulangeries, épiceries', x: 'Le règlement (CE) 852/2004 exige des procédures contre les nuisibles. Traitement de la réserve et du sous-sol, conseils de stockage et attestation à présenter.' },
        { t: 'Hébergement de courte durée', x: 'L’Insee recense une résidence de tourisme de 58 places dans la commune. Pour ce genre d’adresse, nous intervenons entre deux séjours, chambre et kitchenette comprises.' },
        { t: 'Syndics et conseils syndicaux', x: 'Une inspection par cage, puis une proposition écrite : caves, gaines, local des bacs. Les occupants sont informés des dispositifs posés.' },
        { t: 'Bureaux, ateliers, foyers, Ehpad', x: 'Horaires choisis avec vous, matériel hors de portée des résidents, coins repas et réserves traités avec soin.' },
      ],
    },
    prevention: {
      titre: 'Vivre serrés sans souris aux Lilas : cinq accords simples entre habitants',
      items: [
        { t: 'Un jour fixe pour la cave', x: 'Une fois par an, chacun vide et trie son box le même week-end. Les cartons partent, les murs redeviennent visibles.' },
        { t: 'Des bacs toujours fermés', x: 'Un couvercle cassé se signale tout de suite. Rien ne se pose à côté du bac, pas même un sac bien noué.' },
        { t: 'Un mot avant les travaux', x: 'Prévenir le voisin que l’on va percer, c’est lui permettre de vérifier son côté et de reboucher aussitôt.' },
        { t: 'Un lierre tenu court', x: 'Coupez-le à vingt centimètres des fenêtres, des grilles et du toit, des deux côtés de la clôture.' },
        { t: 'Un bas de porte sur le palier', x: 'Une barre de seuil rigide protège du bruit, du courant d’air et des visiteuses de passage.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris aux Lilas (93260) : ne restez pas seul avec le problème',
      paras: [
        'Une souris coincée dans la chambre, une morsure, un nid découvert dans le tiroir d’un enfant, une prise qui grésille : chacun de ces cas est une **urgence**. Fermez la pièce, éloignez les enfants et les animaux, coupez le circuit électrique en cause. Une morsure se lave aussitôt à l’eau et au savon, puis se montre à un médecin.',
        'Appelez ensuite le **07 68 07 72 19**, jour de semaine ou non. L’exterminateur vous posera trois questions : que voyez-vous, de quel côté du mur, et qui habite derrière ? Avec ces réponses, il apporte le matériel adapté et peut démarrer le traitement dès sa venue. Si l’appel est impossible, une photo WhatsApp et votre adresse conviennent aussi.',
      ],
    },
    mairieNote: 'Une parcelle délaissée ou un local vide des Lilas pose problème à toute la rue ? Rassemblez les témoignages, écrivez au propriétaire, puis à la mairie si la situation touche la salubrité. Les logements habités restent à la charge de leur propriétaire, de leur bailleur ou de leur syndic.',
  },
}
export default fiche
