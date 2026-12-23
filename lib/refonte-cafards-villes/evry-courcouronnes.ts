// Cafards à Évry-Courcouronnes (91000) : page écrite pour la ville le 23/12/2026 (angle : agir à plusieurs dans un immeuble).
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/evry-courcouronnes.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, RUTGERS_1322, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91228', 'Évry-Courcouronnes')
const INSEE = { label: 'Insee, dossier complet, Évry-Courcouronnes (91228) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91228' }
const WIKI_VILLE = wiki('Évry-Courcouronnes', 'géographie, ville nouvelle, quartiers, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Évry-Courcouronnes, on habite rarement seul contre un mur : il y a un palier, un étage au-dessus, un gestionnaire, parfois des colocataires. Contre les cafards, cette proximité peut devenir une force. Nous traitons votre logement et nous vous aidons à prévenir les bonnes personnes, dans le bon ordre, sans dispute ni affichage humiliant.',
  societe: {
    titre: 'Société de désinsectisation à Évry-Courcouronnes (91000) : traiter les cafards à plusieurs, pas chacun de son côté',
    paras: [
      'La préfecture de l’Essonne réunit **66 919 habitants** sur 13,09 km². Quatorze quartiers de ville nouvelle y ont été bâtis entre 1969 et 2001, autour d’un village de bord de Seine et de l’ancien bourg de Courcouronnes. L’appartement domine : **24 438** sur 29 377 logements, soit 83,2 %. Quand une blatte apparaît au troisième étage, la question suivante est donc simple : et chez les autres ?',
      'Chacun réagit de son côté, avec sa bombe, son gel ou son silence. Les insectes, eux, passent d’une cuisine à la suivante dès qu’un passage de tuyau le permet. Une **société de désinsectisation** utile dans ce contexte sait traiter une cuisine, mais aussi rédiger un constat qu’un syndic comprend, préparer un message pour le palier et proposer une date commune.',
      'Nous rejoignons la ville depuis **Saint-Maurice**, sept jours sur sept, sans supplément le soir ni le week-end. Si l’insecte n’est pas une blatte, ces pages prendront le relais : [punaises de lit à Évry-Courcouronnes](/punaises-de-lit/evry-courcouronnes), [fourmis à Évry-Courcouronnes](/fourmis/evry-courcouronnes) ou [puces à Évry-Courcouronnes](/puces/evry-courcouronnes).',
    ],
  },
  chiffres: [
    { valeur: '83,2 %', texte: 'des logements d’Évry-Courcouronnes sont des appartements : 24 438 au total. Une cuisine y a des voisines, ce qui change la façon de chercher l’origine d’une blatte.', source: INSEE },
    { valeur: '15 836', texte: 'résidences principales de la commune ont été achevées entre 1971 et 1990, soit 59,1 % de celles construites avant 2021. Une même génération de bâtiments, avec des réseaux d’âge comparable.', source: INSEE },
    { valeur: '7 jours', texte: 'ou davantage sont nécessaires avant une baisse nette avec un gel appât. Tout le palier doit le savoir, pour que personne ne sorte une bombe le troisième soir.', source: UC_IPM },
    { valeur: '18 à 50', texte: 'œufs dans une seule oothèque de blatte germanique, une trentaine en moyenne. Un unique logement oublié peut suffire à relancer le problème de l’étage.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Pyramides, Parc-aux-Lièvres, Évry-Village : qui prévenir pour des cafards, quartier par quartier',
    intro: 'Selon l’adresse, l’interlocuteur n’est pas le même : un syndic, un bailleur, un voisin de clôture, ou personne d’autre que vous. Voici cinq secteurs, avec la première porte à laquelle frapper.',
    zones: [
      {
        nom: 'Le centre urbain et l’université : la colocation et le petit logement',
        texte: 'Hôtel de ville, gare du RER D, terminus du tramway T12 et université se côtoient. Dans une colocation, la première personne à prévenir est celle qui partage votre évier. Mettez-vous d’accord sur la date de la première observation, puis écrivez un seul message au bailleur, signé de tous. Trois courriers contradictoires font perdre du temps ; une photo commune en fait gagner.',
        photo: photoVille('evry-courcouronnes', 'hdv-1.jpg', 'Les immeubles de brique et un arbre d’alignement dans le centre urbain d’Évry-Courcouronnes', 'Le **centre urbain** et ses immeubles de brique : en colocation, un seul message commun vaut mieux que trois versions.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-14_%288897%29.jpg'),
      },
      {
        nom: 'Les Pyramides : comprendre un bâtiment en gradins',
        texte: 'Ce quartier emblématique empile des modules préfabriqués sur des poteaux et des dalles, d’après Wikipédia. Dans un volume en gradins, le logement du dessous n’est pas forcément à l’aplomb du vôtre. Nous demandons donc un plan au gestionnaire avant de désigner les voisins à contrôler. Sans plan, nous repérons les arrivées d’eau et remontons la liste des cuisines réellement reliées.',
        photo: photoVille('evry-courcouronnes', 'pyramides.jpg', 'Les immeubles en gradins du quartier des Pyramides autour de leur place', 'Les **Pyramides** : dans un immeuble en gradins, le voisin concerné n’est pas toujours celui que l’on croit.', 'Mecduhood', 'CC0', 'https://commons.wikimedia.org/wiki/File:La_tour_embl%C3%A9matique_du_quartier_des_Pyramides_%C3%A0_%C3%89vry-Courcouronnes.jpg'),
      },
      {
        nom: 'Le Parc-aux-Lièvres : un quartier à prévenir par escalier',
        texte: 'Premier secteur de la ville nouvelle, habité dès **1972**. Pour un immeuble collectif, l’échelle utile est l’escalier. Nous conseillons un relevé simple : numéro d’étage, présence ou absence, pièce, date. Pas de noms. Avec ce tableau, le gestionnaire décide s’il fait contrôler trois logements ou la cage entière, et chacun sait que son voisin a été consulté lui aussi.',
        photo: photoVille('evry-courcouronnes', 'parc-aux-lievres.jpg', 'Les immeubles du Parc-aux-Lièvres derrière la croix de bois de l’église', 'Le **Parc-aux-Lièvres** : un relevé par étage, sans nom, aide le gestionnaire à choisir la bonne échelle.', 'Guillaume70', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_aux_Li%C3%A8vres_%C3%A9glise_%C3%89vry.jpg'),
      },
      {
        nom: 'Évry-Village : la maison ancienne et son voisin de mur',
        texte: 'Autour de l’église Saint-Pierre-Saint-Paul, le vieil Évry garde l’allure d’un village au-dessus de la Seine. Dans une maison de village, pas de grand hall : la conversation se tient au portail. Si une blatte noire remonte de la cave, demandez au voisin s’il en voit aussi et depuis quand. Nous contrôlons les murs partagés, les siphons et le pourtour des canalisations, avec l’accord de chaque foyer.',
        photo: photoVille('evry-courcouronnes', 'eglise-village.jpg', 'L’église Saint-Pierre-Saint-Paul d’Évry et son clocher à horloge', 'L’**église du vieux village** : une question posée au portail renseigne parfois mieux qu’un long courrier.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EvryEgliseStPierreStPaul.JPG'),
      },
      {
        nom: 'La rue des Grands-Champs : le pavillon, seul décideur',
        texte: 'Des pavillons à toits de tuiles et des haies : dans une maison, vous n’avez aucun vote à attendre. Vous choisissez la date, vous ouvrez le garage, vous décidez du rebouchage. En contrepartie, personne d’autre ne remarquera l’insecte à votre place. Nous regardons la cuisine, la buanderie et le sous-sol s’il existe, puis nous laissons un piège témoin près de la porte de service.',
        photo: photoVille('evry-courcouronnes', 'rue-grands-champs.jpg', 'Rangée de pavillons à toits de tuiles avec haies et bac à ordures, rue des Grands-Champs à Évry-Courcouronnes', 'La **rue des Grands-Champs** : en pavillon, la décision est rapide, à condition de surveiller soi-même.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-16_(9243).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Est-ce bien un cafard ? Quatre images à partager avec vos voisins d’Évry-Courcouronnes',
    intro: 'Avant d’alerter un immeuble, vérifiez de quoi vous parlez. Un message qui dit « j’ai vu une bête » inquiète tout le monde ; un message avec une photo et le bon nom permet d’agir.',
    items: [
      {
        nom: 'Celle qui concerne le palier : blatte germanique',
        texte: 'Brun clair, **13 à 16 mm**, avec deux bandes sombres derrière la tête : retenez ces trois indices. Elle passe sa vie à l’intérieur, dans la cuisine, la salle de bains et les appareils électriques. C’est l’espèce pour laquelle une enquête chez les voisins a le plus de sens, puisqu’elle dépend des logements chauffés et de leurs points d’eau.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : si vous la reconnaissez, le palier mérite d’être consulté.' },
      },
      {
        nom: 'Celle qui concerne le sous-sol : blatte orientale',
        texte: 'Plus grande, de **18 à 29 mm**, elle est brun très foncé ou noire, brillante et sans hâte. Elle ne vole pas. On la relie aux caves, aux égouts et aux canalisations. La croiser près d’une porte de cave doit conduire à écrire au syndic, pas à soupçonner la famille du dessus ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : cherchez du côté des caves et des canalisations avant d’interroger les étages.' },
      },
      {
        nom: 'Le paquet d’œufs : l’oothèque',
        texte: 'Une petite gélule brune, striée, d’**environ 6 mm** chez la blatte germanique. La femelle la garde accrochée à l’arrière du corps pendant presque toute l’incubation. Ne l’écrasez pas sur le carrelage commun : ramassez-la avec un ruban adhésif, collez-la sur une feuille et notez l’endroit. Ce petit document parle à n’importe quel technicien.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle avec son **oothèque** : un ruban adhésif et une feuille suffisent pour conserver l’indice.' },
      },
      {
        nom: 'Les nouveau-nées : jeunes blattes',
        texte: 'Environ **3 mm**, sombres, aplaties, sans ailes. Elles prouvent une chose : une éclosion a eu lieu tout près. Quand deux logements voisins en trouvent la même semaine, l’hypothèse d’une source commune devient sérieuse, sans être encore démontrée. Comparez vos photos avant de comparer vos ménages.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : deux logements qui en voient la même semaine ont intérêt à se parler.' },
      },
    ],
  },
  local: {
    titre: 'Ce que la vie en collectif change contre les cafards : quatre réalités d’Évry-Courcouronnes',
    paras: [
      '**Des bâtiments du même âge.** Près de six résidences principales sur dix (59,1 %, Insee) datent des années 1971 à 1990. Dans des immeubles d’une même époque, les joints autour des tuyaux, les trappes et les meubles d’évier ont pu vieillir en même temps, ou avoir été refaits logement par logement. Nous vérifions donc chaque passage au lieu de supposer que la cuisine d’à côté ressemble à la vôtre.',
      '**Des habitants qui vivent seuls.** L’Insee recense **11 291** ménages d’une seule personne, soit 41,1 %. Quand personne d’autre n’utilise la cuisine, il est facile de douter de ce que l’on a vu, et difficile de se libérer pour ouvrir à un technicien. Désignez un voisin de confiance qui pourra confirmer l’observation ou garder une clé le jour du passage. Cette petite organisation évite qu’un appartement reste fermé pendant le traitement des autres.',
      '**Des familles et peu de temps.** La commune compte **7 312** couples avec enfants et **4 096** familles monoparentales. Le soir, entre les devoirs et le repas, personne n’a envie d’une réunion d’immeuble. Un message de quatre lignes suffit : ce que vous avez vu, où, quand, et la date proposée pour le contrôle. Nous pouvons vous aider à le formuler sans accuser quiconque.',
      '**Des arrivées régulières.** **3 645** ménages habitaient leur logement depuis moins de deux ans au recensement. Un nouveau venu ignore qu’un traitement a eu lieu avant lui et peut nettoyer l’appât en croyant bien faire. Après chaque intervention, une consigne écrite, remise à l’arrivée de l’occupant suivant, protège le travail déjà accompli par tous.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Évry-Courcouronnes (91000) : quatre étapes, et ce que les voisins doivent savoir à chacune',
    etapes: [
      { t: 'Identifier avant d’alerter', x: 'Vous envoyez une photo sur WhatsApp ou vous appelez. Nous confirmons l’espèce et posons quelques questions sur les logements proches. Le tarif démarre **à 120 € TTC pour un T1 ou un T2** ; pour un grand appartement, une maison ou un escalier entier, le devis est gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Situer la source', x: 'Chez vous, le technicien contrôle l’évier, les moteurs, les charnières et chaque passage de tuyau. Il note si les traces s’épaississent vers une cloison précise. Ce sens de circulation, même incertain, indique quel voisin prévenir en premier.' },
      { t: 'Traiter le bon périmètre', x: 'Le **gel appât** convient à un logement habité. La **vapeur sèche** complète le travail sur les joints et les recoins lavables. Une pulvérisation ciblée, réservée aux situations lourdes, est réalisée par un technicien **Certibiocide**, pièce vide. Si plusieurs logements participent, ils sont traités sur une période rapprochée.' },
      { t: 'Partager le résultat', x: 'Les pièges sont relevés au contrôle prévu par le devis. Chaque foyer reçoit ses propres conclusions, et le gestionnaire une synthèse par étage. Une **attestation** et une **garantie d’un an** couvrent les pièces traitées ; les passages repérés peuvent être refermés.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Évry-Courcouronnes (91000) : cinq situations types de vie en commun',
    cas: [
      { t: 'Exemple type : trois colocataires, trois théories', x: 'L’un accuse les courses, l’autre la poubelle, le troisième la voisine. Nous poserions un piège par zone et compterions après une semaine. Les captures se concentrent sous le lave-linge : la discussion change de sujet, le joint est refait et le traitement vise le bon endroit.' },
      { t: 'Exemple type : le palier qui se réveille ensemble', x: 'Une habitante laisse un mot poli dans le hall, avec une photo et une date. Deux voisins répondent qu’ils en voient aussi. Le gestionnaire reçoit un seul dossier au lieu de trois plaintes. Les trois cuisines seraient alors contrôlées dans la même demi-journée, puis comparées.' },
      { t: 'Exemple type : l’appartement qui ne répond pas', x: 'Quatre logements sont traités, le cinquième reste fermé. Nous le signalons par écrit au gestionnaire, sans pénétrer nulle part, et renforçons la surveillance sur la cloison commune. Lorsque l’occupant revient de voyage, un créneau du soir permet de compléter le travail.' },
      { t: 'Exemple type : le pavillon et la buanderie', x: 'Imaginons un propriétaire qui voit de petites blattes près du ballon d’eau chaude. Ses voisins n’ont rien. Un appareil d’occasion a été installé un mois plus tôt. Le traitement se limiterait à la buanderie et à la cuisine, avec un relevé chez lui seulement.' },
      { t: 'Exemple type : l’hôtel et la chambre signalée', x: 'Un client photographie un insecte dans une salle d’eau. La direction bloque la chambre, puis fait contrôler celles qui la touchent, au-dessus, au-dessous et de chaque côté. Notre rapport distingue les chambres saines de celles à traiter, et l’équipe d’étage sait quoi répondre.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards en immeuble à Évry-Courcouronnes : qui doit agir, et comment le demander sans se fâcher',
    paras: [
      '**Le locataire et son bailleur.** Dans la commune, **16 374** ménages louent leur résidence principale, soit 60,5 % (Insee). La loi du 6 juillet 1989, à son article 6, prévoit qu’un logement soit remis **exempt de toute infestation d’espèces nuisibles et parasites**. Prévenez le bailleur par un écrit daté, joignez les photos et demandez une intervention. Un entretien courant reste à votre charge, et les responsabilités s’apprécient au cas par cas.',
      '**Le copropriétaire et son syndic.** Vous gérez vos pièces ; le **syndic** gère le local à déchets, les caves et les gaines communes. Demandez que la question figure à l’ordre du jour si plusieurs lots sont touchés. Côté dépenses, la désinsectisation des parties communes entre dans les **charges récupérables** auprès des locataires, d’après service-public.fr.',
      '**Quand le dialogue coince.** Ne cessez pas de payer le loyer et n’accusez pas un voisin par affichage : ces deux réflexes compliquent tout. L’**ADIL** renseigne gratuitement sur vos droits, et un **conciliateur de justice** peut faciliter un accord, sans rendre de jugement. Nos constats décrivent ce que nous avons vu dans les logements ouverts, rien d’autre.',
    ],
  },
  faq: [
    { q: 'Comment annoncer à mes voisins d’Évry-Courcouronnes que j’ai des cafards ?', a: 'Restez factuel et bref : « j’ai vu une blatte dans ma cuisine tel jour, en voyez-vous aussi ? ». Ajoutez une photo nette et proposez une date de contrôle. N’écrivez ni reproche ni supposition. Un message poli obtient des réponses utiles, et ces réponses nous indiquent où poser les premiers pièges.' },
    { q: 'Quel est le prix d’un traitement contre les cafards à Évry-Courcouronnes ?', a: 'Il commence **à 120 € TTC** pour un T1 ou un T2. Au-delà, pour une maison ou pour plusieurs logements d’un même escalier, nous établissons un devis gratuit après lecture de vos photos. Les visites de contrôle prévues y sont écrites. Le détail se trouve sur la page [tarifs cafards](/tarifs/cafards).' },
    { q: 'Je loue un studio près de l’université : dois-je prévenir quelqu’un si je ne vois qu’un seul cafard ?', a: 'Oui, par un court message daté au bailleur ou au gestionnaire de la résidence. Un insecte isolé peut n’être qu’un passager, mais votre signalement fixe une date. Posez ensuite un piège sous l’évier pendant une dizaine de jours. S’il reste vide, dites-le aussi : cela clôt le dossier proprement.' },
    { q: 'Dans une colocation, qui doit vider la cuisine avant le traitement ?', a: 'Tout le monde, mais seulement la partie demandée. En général, le dessous de l’évier et les placards bas suffisent. Répartissez-vous une étagère chacun et gardez les affaires dans des caisses fermées. Nommez une personne présente le jour du passage : elle recevra les consignes et les transmettra aux absents.' },
    { q: 'Les immeubles en gradins des Pyramides compliquent-ils la recherche ?', a: 'Un peu, parce que les étages ne se superposent pas toujours. Le logement situé sous votre cuisine peut être celui d’une autre entrée. Nous demandons le plan des réseaux au gestionnaire et suivons les canalisations plutôt que les numéros de porte. Une photo de votre façade nous aide aussi à préparer la visite.' },
    { q: 'Faut-il traiter tout l’escalier au Parc-aux-Lièvres dès la première blatte ?', a: 'Non. On contrôle d’abord le logement concerné et ceux qui le touchent. Si les pièges restent vides autour, un traitement local suffit. Si plusieurs étages capturent des insectes, l’intervention s’élargit avec l’accord du bailleur ou du syndic. L’étendue suit les relevés, pas l’inquiétude du moment.' },
    { q: 'Mon voisin refuse d’ouvrir : le traitement de mon appartement a-t-il encore un intérêt ?', a: 'Oui, il réduit la colonie chez vous et protège votre cuisine. Nous surveillons alors la cloison commune et conseillons de refermer les passages. Signalez le refus au gestionnaire, seul à même d’organiser l’accès selon les règles de l’immeuble. Nous n’entrons jamais chez quelqu’un sans son accord.' },
    { q: 'J’habite une maison d’Évry-Village : les blattes viennent-elles de la Seine ?', a: 'Rien ne permet de l’affirmer. La blatte orientale se rattache aux caves et aux canalisations, pas à la promenade au bord de l’eau. Dans une maison proche du fleuve, nous cherchons surtout l’humidité : siphon peu utilisé, mur frais, évacuation fendue. La réponse se trouve peut-être à quelques mètres de l’endroit où l’insecte est apparu.' },
    { q: 'Le lac de Courcouronnes et ses roseaux attirent-ils les cafards dans les logements voisins ?', a: 'Non, la blatte germanique vit en intérieur et n’a pas besoin d’un lac. Les insectes aperçus sur une terrasse près de l’eau peuvent appartenir à de tout autres familles. Photographiez-les de dessus avant de traiter. Nous vous dirons si l’observation justifie un contrôle de la cuisine.' },
    { q: 'Le tramway T12 et le RER peuvent-ils disperser des cafards ?', a: 'Un insecte peut voyager dans un sac, comme partout, mais nous n’avons aucune donnée sur ces lignes. Ce qui compte, c’est la suite : une blatte sans abri, sans eau et sans nourriture ne fait pas une colonie. Videz vos sacs de courses en rentrant et gardez un piège près de l’évier.' },
    { q: 'Combien de temps faut-il pour ne plus en voir dans l’immeuble ?', a: 'Comptez au moins une semaine avant une diminution nette avec le gel, et davantage si plusieurs logements sont touchés. Les œufs déjà formés demandent environ trente jours pour éclore. C’est pourquoi nous comparons les pièges sur plusieurs semaines avant de conclure. Un calendrier affiché dans le hall limite les impatiences.' },
    { q: 'Pourquoi me demande-t-on de ne pas utiliser de bombe insecticide ?', a: 'Parce qu’elle chasse les blattes de leur cachette et peut les envoyer chez le voisin. Elle souille aussi l’appât, qui n’est plus consommé. Sur un palier, un seul aérosol peut gâcher le travail des autres. Notre article sur les [fumigènes anti-cafards](/blog/fumigene-anti-cafard) explique ce mécanisme.' },
    { q: 'Peut-on traiter quand un bébé ou une personne âgée vit dans le logement ?', a: 'Oui, en adaptant les produits et l’horaire. Le gel est déposé dans des fentes, hors de portée. Si une pulvérisation s’avère nécessaire, la pièce est évacuée puis aérée pendant la durée indiquée. Dites-nous aussi si quelqu’un est asthmatique, car les allergènes de blatte peuvent aggraver cette maladie.' },
    { q: 'Le chauffage collectif explique-t-il la présence de cafards ?', a: 'Il ne les fait pas apparaître, mais une température douce toute l’année leur convient. Sous 15 °C, les jeunes de la blatte germanique n’atteignent plus l’âge adulte, selon l’université Rutgers. Un appartement chauffé ne descend pas si bas. Inutile donc d’attendre l’hiver, et inutile de couper votre radiateur.' },
    { q: 'Faites-vous des interventions dans les hôtels et les résidences d’Évry-Courcouronnes ?', a: 'Oui. L’Insee dénombre **4 hôtels** et 489 chambres dans la commune, auxquels s’ajoute une résidence de tourisme. Nous contrôlons la chambre signalée et ses voisines directes, la lingerie et les offices. Les horaires sont fixés avec la direction, puis le traitement est programmé chambre par chambre.' },
    { q: 'Une association ou un bureau du centre-ville peut-il demander un contrôle ?', a: 'Oui, la kitchenette, la machine à café et la salle d’archives se visitent rapidement. Prévenez l’équipe la veille et demandez à chacun de reprendre sa nourriture. Une personne garde le plan des pièges. S’il s’agit de locaux loués, transmettez le rapport au propriétaire ou au gestionnaire du bâtiment.' },
    { q: 'Comment obtenir une venue en urgence un dimanche à Évry-Courcouronnes ?', a: 'Appelez le **07 68 07 72 19** et décrivez l’**urgence** en une phrase : nombre d’insectes, pièce, personne fragile éventuelle. Le tarif du dimanche est celui de la semaine. Nous annonçons le premier créneau libre et vous disons quels gestes éviter d’ici là. Une photo envoyée avant l’appel accélère l’échange.' },
    { q: 'Que faire si les cafards reviennent après un premier traitement collectif ?', a: 'Relevez les pièges, notez l’étage et prévenez-nous avant d’ajouter un produit. Le retour peut venir d’un logement resté fermé, d’un passage oublié ou d’un nouvel apport. Pendant l’année de garantie, nous revenons contrôler les pièces traitées. Le relevé initial sert de repère pour comprendre ce qui a changé.' },
    { q: 'Intervenez-vous aussi autour d’Évry-Courcouronnes ?', a: 'Oui. Au sud, consultez [cafards à Corbeil-Essonnes](/cafards/corbeil-essonnes) ; au nord, [cafards à Ris-Orangis](/cafards/ris-orangis). Pour Lisses, Bondoufle ou les autres communes proches, la page [cafards en Essonne](/cafards/essonne) présente notre zone. Un même gestionnaire peut nous confier des adresses situées dans deux villes.' },
    { q: 'À quoi reconnaît-on une bonne société de désinsectisation pour un immeuble ?', a: 'Elle demande combien de logements sont touchés avant d’annoncer un prix. Elle emploie des techniciens Certibiocide, remet un devis lisible et un rapport par logement. Elle respecte aussi la confidentialité : votre voisin n’a pas à connaître l’état de votre cuisine. Posez ces questions à chaque entreprise consultée, la nôtre comprise.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VILLE,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Évry-Courcouronnes (91000) : l’essentiel à transmettre au palier',
      points: [
        '**Première action** : une photo, une date, un message sans reproche.',
        '**Tarif de départ** : 120 € TTC pour un T1 ou un T2, devis gratuit pour un escalier ([tarifs](/tarifs/cafards)).',
        '**Périmètre** : le logement touché d’abord, puis ceux que les pièges désignent.',
        '**Interdit commun** : pas de bombe pendant que l’appât travaille.',
        '**Bon interlocuteur** : bailleur pour un logement loué, syndic pour les caves et gaines.',
        '**Confidentialité** : un compte rendu par foyer, une synthèse par étage.',
        '**Suivi** : contrôle prévu au devis, attestation, garantie d’un an.',
      ],
    },
    barometre: 'L’Insee indique combien d’appartements, de locataires ou de personnes seules compte la commune ; aucun de ces tableaux ne recense les blattes. Les faits sur les espèces viennent des sources scientifiques et encyclopédiques listées plus bas. Pour situer la ville dans le département, consultez [les cafards en Essonne](/cafards/essonne).',
    interventionNote: 'Les images de chantier ci-dessous proviennent de nos déplacements en Île-de-France. Elles montrent les endroits à éclairer chez vous comme chez le voisin. La technique est détaillée sur [notre page cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Gel, vapeur, pulvérisation : quel traitement des cafards choisir quand on partage un immeuble ?',
      intro: 'Une méthode n’a pas les mêmes conséquences pour vous et pour l’étage. Voici ce que chacune apporte, et ce qu’elle demande aux autres.',
      items: [
        { t: 'Le gel appât, compatible avec les voisins', x: 'Il ne se répand pas dans l’air et ne pousse pas les insectes à fuir. Les blattes le consomment près de leur cachette. L’université de Californie lui attribue de meilleurs résultats qu’aux pulvérisations. Il demande de la discipline : ni aérosol, ni détergent sur les points posés.' },
        { t: 'La vapeur sèche, pour les surfaces de contact', x: 'Joints de porte, glissières, dessous de plaque : la chaleur agit immédiatement là où elle passe. Elle ne protège pas les jours suivants. Nous l’utilisons donc en complément, sur les zones où l’on prépare les repas.' },
        { t: 'La pulvérisation ciblée, avec information préalable', x: 'Ce traitement place un produit professionnel dans les fentes et les plinthes. Il est réalisé par un technicien Certibiocide lorsque la colonie est forte. L’occupant s’absente, puis aère. Les voisins immédiats sont prévenus de la date, afin de garder leurs propres pièges en place.' },
        { t: 'Le rebouchage, étage par étage', x: 'Fermer un passage de tuyau chez soi limite les échanges, mais le trou d’en face compte aussi. Nous indiquons au gestionnaire les percements visibles dans les parties communes et le matériau adapté à chaque réseau.' },
        { t: 'Les pièges numérotés, langage commun de l’immeuble', x: 'Un numéro, une pièce, une date : tout le monde comprend. Ils montrent où l’activité baisse et où elle persiste. Si votre appât semble sans effet, relisez [pourquoi un gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas).' },
      ],
    },
    pourquoi: {
      titre: 'Six choses que notre société de désinsectisation apporte à un immeuble d’Évry-Courcouronnes',
      items: [
        { t: 'Un modèle de message', x: 'Vous ne savez pas comment écrire au syndic ou au palier ? Nous vous dictons l’essentiel en quelques phrases neutres.' },
        { t: 'Un rapport par logement', x: 'Chaque occupant reçoit ses résultats. Rien n’est affiché, rien n’est commenté dans l’ascenseur.' },
        { t: 'Une lecture des relevés', x: 'Les captures sont comparées dans le temps et par étage pour décider s’il faut élargir ou s’arrêter.' },
        { t: 'Un traitement groupé', x: 'Plusieurs foyers peuvent choisir la même plage, y compris le samedi ou en fin de journée, au tarif ordinaire.' },
        { t: 'Des techniciens formés', x: 'Le Certibiocide encadre l’usage des produits professionnels. Le nom de chaque produit figure sur l’attestation.' },
        { t: 'Une limite dite clairement', x: 'Si l’origine se trouve derrière une porte close ou dans une partie commune, nous l’écrivons au lieu de promettre l’impossible.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Évry-Courcouronnes : ce que le palier peut faire, ce qu’il vaut mieux éviter',
      faire: [
        'Choisir **une personne contact** pour recevoir les consignes.',
        'Noter **l’étage, la pièce et la date** de chaque observation.',
        'Demander au gestionnaire l’accès au **local à déchets**.',
        'Laisser le **dessous de l’évier** dégagé dans chaque cuisine.',
        'Garder les **insectes capturés** collés sur leur piège.',
      ],
      eviter: [
        'Coller une affiche avec **un nom ou un numéro de porte**.',
        'Traiter la cage d’escalier avec un **aérosol du commerce**.',
        'Déposer un meuble infesté dans le **hall ou la coursive**.',
        'Déplacer les pièges d’**un logement à l’autre**.',
        'Attendre la prochaine **assemblée générale** pour signaler.',
      ],
      note: 'Un doute sur la cause ? Notre dossier [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions) se partage facilement avec un voisin.',
    },
    tarifsIntro: 'Un studio d’étudiant, un cinq pièces familial et un escalier complet ne demandent pas la même visite. Dans la commune, 7 899 résidences principales n’ont qu’une ou deux pièces : elles relèvent du tarif de départ. Pour le reste, le devis gratuit précise le nombre de logements, les méthodes et les contrôles, afin que chacun sache ce qui lui revient.',
    garantie: {
      titre: 'Un an de garantie contre les cafards : comment elle fonctionne quand on vit en immeuble',
      paras: [
        'La **garantie** porte sur les pièces que nous avons traitées, pendant douze mois. Une blatte réapparaît ? Photographiez-la et indiquez la pièce. Nous reprenons le plan des pièges, vérifions les passages refermés et poursuivons le traitement si la colonie est encore là. Vous n’avez pas à prouver que votre ménage est irréprochable.',
        'Pour un étage entier, chaque logement traité dispose de son attestation. Un appartement qui n’a pas ouvert n’est pas couvert, et c’est écrit noir sur blanc. Cette clarté évite les malentendus entre voisins et donne au bailleur une vision exacte de ce qui a été fait, porte après porte.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, bureaux et Ehpad d’Évry-Courcouronnes : une équipe entière contre les cafards',
      intro: 'Dans un établissement, le collectif s’appelle une équipe. Les exploitants alimentaires doivent appliquer des procédures contre les nuisibles, selon le règlement (CE) 852/2004 ; encore faut-il que chacun sache quoi faire d’un insecte aperçu à la plonge.',
      items: [
        { t: 'Restaurants du centre urbain', x: 'Une fiche au vestiaire indique qui prévenir et où noter l’observation. Nous relevons les pièges avant l’ouverture et tenons à jour le registre. Voir aussi [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Hôtels et résidences de tourisme', x: 'Réception, étages et maintenance reçoivent la même consigne. Une chambre signalée entraîne le contrôle de celles qui l’entourent, avec une réponse écrite pour la direction.' },
        { t: 'Bureaux, écoles supérieures et associations', x: 'Les coins repas partagés n’appartiennent à personne, donc personne ne les surveille. Nous proposons un référent, deux ou trois pièges et un rappel affiché près de l’évier.' },
        { t: 'Ehpad et foyers', x: 'L’encadrement choisit l’heure et informe les résidents. Les appâts restent hors d’atteinte, et chaque unité garde son relevé pour éviter les confusions lors des changements d’équipe.' },
      ],
    },
    prevention: {
      titre: 'Garder un immeuble d’Évry-Courcouronnes sans cafards : cinq habitudes partagées',
      items: [
        { t: 'Un canal unique', x: 'Un carnet chez le gardien, une adresse électronique ou un tableau : choisissez un seul endroit pour signaler, et tout le monde saura où regarder.' },
        { t: 'Un local à déchets tenu', x: 'Sacs fermés, couvercles rabattus, cartons pliés. Si le local déborde, une photo au gestionnaire est plus efficace qu’un mot anonyme.' },
        { t: 'Un accueil des nouveaux', x: 'Expliquez où se trouvent les pièges et depuis quand l’immeuble est suivi. Deux minutes évitent un appât nettoyé par erreur.' },
        { t: 'Une fuite, un message', x: 'L’eau attire les blattes et abîme les murs. Prévenez dès la première auréole, chez vous comme dans l’entrée.' },
        { t: 'Un contrôle avant l’été', x: 'Même longtemps après un traitement, quelques pièges posés avant les départs en vacances renseignent sur les logements qui resteront fermés, et l’on part l’esprit plus léger.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Évry-Courcouronnes (91000) : quand tout l’étage appelle en même temps',
      paras: [
        'Une **urgence** collective se règle mal par dix coups de téléphone. Désignez quelqu’un qui nous appellera au **07 68 07 72 19** avec la liste des étages touchés, le nom du gestionnaire et le moyen d’entrer dans l’immeuble. Nous joindre est possible tous les jours, le soir compris.',
        'En attendant, protégez les aliments, rangez les biberons dans une boîte et laissez les insectes tranquilles. L’**exterminateur** commence par le logement le plus atteint ou la personne la plus fragile, puis contrôle les voisins disponibles. La suite du traitement est fixée le soir de la visite, avec ceux qui sont là.',
      ],
    },
    mairieNote: 'La mairie d’Évry-Courcouronnes ne traite pas les cafards des logements privés. Adressez-vous au **bailleur** si vous louez, au **syndic** pour une cave ou une gaine commune. Si un logement loué se dégrade gravement et que vos courriers datés restent sans réponse, la mairie peut vous indiquer le service compétent en matière d’hygiène de l’habitat.',
  },
}

export default fiche
