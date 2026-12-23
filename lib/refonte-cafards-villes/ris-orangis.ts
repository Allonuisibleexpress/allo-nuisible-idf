// Cafards à Ris-Orangis (91130) : page écrite le 23/12/2026 pour la ville. Fil conducteur : le calendrier (de la première blatte au dernier piège vide, trente jours et plus).
// Faits : geo.api.gouv.fr (91521), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/ris-orangis.txt).
// Écartés par prudence : nombre de logements sociaux de 2009 (ancien), population du Plateau (chiffre absent), établissement de soins du château de la vallée (hors prestations confirmées).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91521', 'Ris-Orangis')
const INSEE = { label: 'Insee, dossier complet, Ris-Orangis (91521) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91521' }
const WIKI_RIS = wiki('Ris-Orangis', 'quartiers, gares, grands ensembles, relief, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Lundi, un cafard dans l’évier. Jeudi, deux autres près du four. À Ris-Orangis comme ailleurs, une colonie avance selon un calendrier assez régulier, et le traitement doit suivre le sien. Voici le nôtre, du premier appel aux derniers pièges vides, pour un appartement du Plateau, une maison de Grand Bourg ou un commerce des Docks.',
  societe: {
    titre: 'Société de désinsectisation à Ris-Orangis (91130) : un calendrier clair pour en finir avec les cafards',
    paras: [
      'Le client pressé veut une date de fin. C’est légitime, et nous préférons lui répondre honnêtement : une blatte germanique adulte peut mourir en quelques jours, ses œufs mettent environ **trente jours** à éclore. Entre les deux, il faut poser l’appât, attendre, vérifier, corriger. Une **société de désinsectisation** qui annonce une disparition immédiate oublie la moitié de l’histoire, celle qui se trouve encore dans les étuis.',
      'La ville nous fournit un autre repère. Parmi les résidences principales rissoises construites avant 2021, **6 076** ont été achevées entre 1946 et 1970, soit **52,4 %** (Insee). Une date de construction ne dit rien sur la présence de cafards. Elle nous invite seulement à demander, avant de fixer un rendez-vous, si l’immeuble a une gaine commune et qui en possède la clé : une trappe fermée le jour de la visite, c’est un rendez-vous à refaire.',
      'Notre base se situe à **Saint-Maurice** et nos journées incluent les soirées, les samedis et les dimanches, sans supplément. Pour un autre insecte ou un autre animal, voyez [punaises de lit à Ris-Orangis](/punaises-de-lit/ris-orangis), [acariens à Ris-Orangis](/acariens/ris-orangis), [nid de guêpes à Ris-Orangis](/destruction-nid-guepes/ris-orangis) ou [dératisation à Ris-Orangis](/deratisation/ris-orangis).',
    ],
  },
  chiffres: [
    { valeur: '52,4 %', texte: 'des résidences principales construites avant 2021 datent des années 1946 à 1970 (6 076 logements). Pour elles, nous prévoyons du temps pour ouvrir trappes et locaux communs.', source: INSEE },
    { valeur: '9 109', texte: 'appartements à Ris-Orangis, contre 3 294 maisons. Quand un mur est partagé, le calendrier du traitement gagne à l’être aussi.', source: INSEE },
    { valeur: '30 jours', texte: 'environ entre la formation de l’étui à œufs et l’éclosion chez la blatte germanique. C’est la durée qui rythme toute la surveillance.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'au minimum pour qu’un gel appât fasse nettement chuter le nombre de blattes, d’après l’université de Californie. Avant ce délai, on observe, on ne conclut pas.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Ris-Orangis d’une gare à l’autre : quand chercher les cafards dans votre quartier ?',
    intro: 'Trois gares du RER D desservent la commune, étagée entre le fleuve et le plateau. Chaque secteur a son rythme : heures de départ, chauffage, week-ends fermés. Nous y adaptons le moment de l’inspection.',
    zones: [
      {
        nom: 'La gare, le Val de Ris et les Docks : regarder avant le premier train',
        texte: 'La **gare de Ris-Orangis** se trouve entre les Docks de Ris et le Val de Ris. Si vous quittez la cuisine tôt pour la retrouver tard, les blattes disposent de longues heures sans témoin. Le bon moment pour regarder est le lever, avant d’allumer la cafetière. Une lampe de téléphone sous l’évier, trente secondes, trois matins de suite. Notez ce que vous voyez, même quand il n’y a rien. Un appartement où l’on ne fait que dormir et petit-déjeuner a peu de miettes, mais il a de l’eau.',
        photo: photoVille('ris-orangis', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Ris-Orangis', 'La **gare de Ris-Orangis** : pour ceux qui partent tôt, trois contrôles à l’aube valent une soirée de recherches.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Ris_Orangis_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Le Parc de Fromont et les Hameaux de la Roche : la saison du chauffage',
        texte: 'Au nord de l’ancienne nationale 7, entre la route et la Seine, le **Parc de Fromont** et les **Hameaux de la Roche** se partagent la descente vers le fleuve. L’hiver n’y arrête pas la blatte germanique, qui vit au chaud à l’intérieur. Nous regardons derrière le ballon d’eau chaude, autour des arrivées de chauffage et sous les appareils encastrés. Si l’on n’a rien vu depuis des mois et qu’un insecte apparaît en janvier, nous cherchons un objet entré pendant les fêtes.',
        photo: photoVille('ris-orangis', 'hameaux-roche.jpg', 'Rue enneigée de nuit éclairée par des lampadaires, vue depuis un balcon décoré d’une guirlande, aux Hameaux de la Roche à Ris-Orangis', 'Les **Hameaux de la Roche** sous la neige : dehors il gèle, derrière le ballon d’eau chaude les blattes ne le savent pas.', 'Romu91', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Neige_Hameaux_de_la_Roche_-_18_d%C3%A9cembre_2010_-_panoramio.jpg'),
      },
      {
        nom: 'Le Plateau, le Moulin à Vent et l’Aunette : la même semaine pour tout le palier',
        texte: 'Sur les hauteurs, autour de l’ancien village d’Orangis, se dressent les grands ensembles du **Plateau** et du **Moulin à Vent**, avec le domaine de l’Aunette. Ici, la date commune est la clé. Un logement traité en mars et son voisin en juin peuvent se renvoyer les mêmes insectes pendant des mois. Nous proposons au bailleur ou au syndic une semaine unique : affiche dans le hall, passage logement par logement, second relevé fixé d’avance, liste des portes restées closes.',
        photo: photoVille('ris-orangis', 'chateau-orangis.jpg', 'Grille ouvragée encadrée de deux piliers maçonnés devant la façade claire du château d’Orangis, à Ris-Orangis', 'Le **château d’Orangis**, souvenir du village du plateau : autour, les immeubles se traitent mieux à date commune.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_Chateau_Orangis.JPG'),
      },
      {
        nom: 'Grand Bourg : la maison au fil des saisons',
        texte: '**Grand Bourg**, secteur pavillonnaire partagé avec Évry, a sa propre gare. Dans une maison, l’année compte plus que l’heure. Au printemps, on rouvre le garage et l’on déplace les cartons. En été, une douche de sous-sol reste sans eau pendant les congés. À l’automne, on rentre les affaires du jardin. Ces trois moments sont les meilleurs pour contrôler évacuations et rangements. Une bête noire et lente, vue en bas, nous fait commencer par le siphon de sol.',
        photo: photoVille('ris-orangis', 'ecorne-boeuf.jpg', 'Chemin de l’Écorne-Bœuf entre un haut mur de meulière couvert de mousse et une palissade de bois, à Ris-Orangis', 'Le **chemin de l’Écorne-Bœuf**, à la limite d’Évry : côté maisons, on vérifie les évacuations à chaque changement de saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_%C3%89corne_B%C5%93uf_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Le Bois de l’Épine et l’Orme Pomponne : du vendredi soir au lundi matin',
        texte: 'Au sud, près de la gare d’**Orangis-Bois de l’Épine**, s’étendent les zones d’activités. Un local professionnel a un avantage : il ferme. Entre le vendredi soir et le lundi matin, la salle de pause est vide, le réfrigérateur collectif tourne et le gel travaille sans dérangement. Nous posons donc l’appât et les pièges en fin de semaine, puis un responsable relève les captures à la reprise. Personne ne perd une heure de travail.',
        photo: photoVille('ris-orangis', 'voie-verte-vanne.jpg', 'Voie verte de terre battue entre des talus couverts de végétation dense, le long de l’aqueduc de la Vanne à Ris-Orangis', 'La **voie verte de l’aqueduc de la Vanne**, à Ris-Orangis : pour les locaux d’activités, le week-end est le meilleur créneau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Verte_Aqueduc_Vanne_-_Ris-Orangis_(FR91)_-_2024-05-18_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À quel stade en sont les cafards de votre logement rissois ? Quatre photos pour dater l’infestation',
    intro: 'Adulte, étui, petit : ce que vous trouvez situe la colonie dans son cycle. Une seule image ne donne pas une date exacte, mais elle permet de savoir s’il faut agir contre un visiteur ou contre une famille installée.',
    items: [
      {
        nom: 'Un adulte brun clair, seul : peut-être le début',
        texte: 'Taille **13 à 16 mm**, teinte noisette, deux bandes noires juste après la tête : c’est la **blatte germanique**. Un unique spécimen, découvert le lendemain d’une livraison, peut être un passager. Trois spécimens en une semaine racontent autre chose. Datez chaque rencontre sur un papier collé au réfrigérateur : en dix jours, la tendance devient lisible.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte : datez chaque observation, la répétition compte plus que la taille.' },
      },
      {
        nom: 'Un gros insecte noir : une autre horloge',
        texte: 'La **blatte orientale**, de **18 à 29 mm**, luisante et peu rapide, se plaît dans les caves, les canalisations et les égouts. Elle ne vole pas. Son apparition ne se lit pas comme celle de sa cousine : nous cherchons quand une évacuation a cessé de servir, ou quand un regard a été ouvert. L’article [cafard noir dans la maison](/blog/cafard-noir-maison) détaille ces pistes.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : demandez-vous depuis quand l’eau ne coule plus dans l’évacuation voisine.' },
      },
      {
        nom: 'Un étui : l’éclosion est au programme',
        texte: 'Brun, renflé, long de **6 mm** environ, il contient une trentaine d’œufs en moyenne. La femelle germanique le garde sur elle presque jusqu’au terme. Si vous en trouvez un détaché, l’éclosion est proche ou déjà passée. Notre calendrier se décale alors : le contrôle doit tomber après cette naissance, pas avant ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : la date du contrôle se choisit en fonction de cet étui.' },
      },
      {
        nom: 'Des petits sans ailes : la colonie est lancée',
        texte: 'À la naissance, une blatte mesure environ **3 mm**, elle est sombre et vive. En voir plusieurs, de tailles différentes, signifie que des éclosions successives ont eu lieu. Le traitement reste possible, bien sûr, mais il lui faut un suivi : la dernière génération doit rencontrer l’appât avant de se reproduire à son tour.',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes de tailles différentes** : plusieurs éclosions, donc plusieurs relevés à prévoir.' },
      },
    ],
  },
  local: {
    titre: 'Le temps qui passe dans les logements de Ris-Orangis, et ce que les cafards en font',
    paras: [
      'Prenez d’abord ceux qui viennent d’arriver. **1 081 ménages** rissois occupent leur logement depuis moins de deux ans, et **2 371** depuis deux à quatre ans (Insee, 2023). Un emménagement concentre tous les risques d’apport : cartons empruntés, meubles achetés à la hâte, électroménager qui a vécu ailleurs. Il offre aussi la meilleure occasion de contrôle, car une cuisine vide se vérifie en dix minutes. Faites-le avant de ranger la vaisselle, pas après.',
      'Puis il y a ceux qui restent. **5 848 ménages**, 50,0 % du total, sont là depuis dix ans ou plus. Ils connaissent leur immeuble par cœur : l’année où la colonne a été refaite, le voisin qui stocke, l’hiver de la grande fuite. Cette mémoire vaut de l’or pour nous. Un problème qui revient tous les ans à la même période, par exemple après la remise en route du chauffage, oriente vers un refuge jamais atteint par les traitements précédents.',
      'La taille des foyers joue sur le rythme quotidien. **3 731 personnes** vivent seules à Ris-Orangis, et **3 852 couples** ont des enfants à la maison. Chez les premières, la cuisine peut rester éteinte vingt heures par jour. Chez les seconds, elle ne se vide qu’à la nuit. Nous n’indiquons donc pas le même créneau d’observation : tôt le matin pour les uns, une heure après l’extinction des lumières pour les autres.',
      'Reste le relief. La commune s’élève de trente-deux mètres au bord du fleuve à quatre-vingt-deux mètres au plus haut, d’après Wikipédia. Cela ne trie pas les cafards, mais cela change les bâtiments que nous visitons, avec ou sans niveau enterré selon le terrain. Nous posons la question au téléphone : y a-t-il une pièce sous le niveau de la rue ? Un oui allonge un peu la visite et ajoute une lampe à la mallette.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Ris-Orangis (91130) : jour 0, jour 1, semaine 1, mois 1',
    etapes: [
      { t: 'Jour 0 : vous appelez', x: 'Vous envoyez une photo et vos dates d’observation. Nous donnons notre avis sur l’espèce et un prix : **dès 120 € TTC** pour un T1 ou un T2, devis gratuit pour les surfaces plus grandes, les immeubles et les locaux professionnels ([grille tarifaire](/tarifs/cafards)). Le créneau se choisit ensemble.' },
      { t: 'Jour 1 : nous intervenons', x: 'Inspection, plan des refuges, pose du **gel appât**, vapeur ou pulvérisation si l’état des lieux le demande. Le technicien, titulaire du **Certibiocide**, colle une date sur chaque piège. Vous restez chez vous pendant la pose du gel. Une pulvérisation impose de libérer la pièce.' },
      { t: 'Semaine 1 : vous observez', x: 'Des blattes sortent en plein jour, d’autres meurent au milieu du carrelage. Vous les ramassez, vous ne nettoyez pas les points de gel. En fin de semaine, une photo des pièges nous montre la pente : ça descend, ça stagne ou ça se déplace.' },
      { t: 'Mois 1 : nous concluons', x: 'Les derniers étuis ont eu le temps d’éclore. Le contrôle, s’il est inscrit au devis, porte sur les jeunes et les points restés actifs. Quand les pièges restent vides, on rebouche autour des tuyaux. Vous recevez l’attestation et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Ris-Orangis (91130) : cinq calendriers imaginés, du plus court au plus long',
    cas: [
      { t: 'Imaginons : une seule blatte, une semaine', x: 'Un colis alimentaire déballé le mardi, un insecte le mercredi, puis plus rien. Nous conseillons trois pièges et sept nuits d’attente. Ils restent vides : aucun traitement n’est vendu. L’occupant garde les pièges un mois et reprend le cours de sa vie.' },
      { t: 'Imaginons : le studio près de la gare, un mois', x: 'Des adultes et un étui dans le bloc cuisine. Le gel est posé le soir même du rendez-vous, l’évacuation de la douche est contrôlée. À la fin de la première semaine, les captures chutent. Le contrôle a lieu après la période d’éclosion et le tour du tuyau est fermé.' },
      { t: 'Imaginons : le pavillon, deux niveaux, un mois et demi', x: 'Blattes noires dans la buanderie, rien à l’étage. On remet les siphons en eau, on traite le bas des murs et le regard, puis on surveille. Quand un nouvel insecte apparaît, la date et l’endroit prouvent qu’il vient d’une évacuation oubliée derrière un meuble.' },
      { t: 'Imaginons : le palier entier, deux mois', x: 'Quatre logements, trois présents le jour prévu. Le quatrième est absent, et c’est lui qui aurait des captures au second relevé. Le bailleur obtient l’accès, le traitement reprend chez lui, les trois autres gardent leurs pièges. Sans liste des absents, tout serait reparti de zéro.' },
      { t: 'Imaginons : le restaurant, un suivi à l’année', x: 'La plonge est traitée un lundi de fermeture. Les relevés deviennent mensuels, puis s’espacent si les pièges restent vides. Un nouveau fournisseur, un four remplacé, une équipe qui change : chaque événement est inscrit au registre avec sa date.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Ris-Orangis : qui doit agir, et dans quel ordre, avant de parler d’argent',
    paras: [
      '**D’abord, signaler.** Un locataire écrit à son bailleur dès la découverte : lieu, photo, date, et présence éventuelle chez un voisin. La loi du 6 juillet 1989, article 6, oblige le propriétaire à fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**. À Ris-Orangis, **5 736 ménages** sont locataires, dont 3 406 d’un logement HLM loué vide.',
      '**Ensuite, constater.** Le débat sur la responsabilité devient plus simple quand un document décrit l’étendue des dégâts, l’emplacement des refuges et le chemin suivi. Un défaut d’entretien peut être reproché à l’occupant, une gaine infestée ne dépend pas de lui. Dans une copropriété, le **syndic** fait traiter les parties communes. Cette désinsectisation entre dans la liste des charges récupérables auprès des locataires, d’après service-public.fr.',
      '**Enfin, relancer.** Pas de réponse ? Envoyez un second courrier daté, puis prenez conseil auprès de l’**ADIL**. Le **conciliateur de justice** peut proposer une rencontre et aider à un accord écrit, sans pouvoir de décision. Les **5 858 ménages propriétaires** de leur logement, eux, commandent directement chez eux. Toutes ces étapes sont reprises dans [notre guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Avant d’appeler : combien de cafards faut-il voir pour s’inquiéter ?', a: 'Un seul mérite une vérification, plusieurs méritent un appel. Posez trois pièges collants : sous l’évier, derrière le réfrigérateur et dans la salle de bains. Relevez-les au bout de quelques nuits. Un jeune insecte, un étui ou des captures répétées indiquent une colonie. Des pièges vides pendant deux semaines sont un signe plutôt rassurant.' },
    { q: 'Quel est le prix d’un traitement anti-cafards à Ris-Orangis ?', a: 'Il commence à **120 € TTC pour un T1 ou un T2**. La ville compte surtout des logements plus grands : 3 584 résidences principales de trois pièces et 3 385 de quatre pièces (Insee, 2023). Pour elles, comme pour une maison, le devis est gratuit et détaillé. Tout est expliqué sur [la page des tarifs](/tarifs/cafards).' },
    { q: 'J’emménage au Moulin à Vent la semaine prochaine : que contrôler dans un appartement vide ?', a: 'Ouvrez chaque meuble de cuisine, passez une lampe dans les angles et derrière le socle, regardez l’arrivée d’eau et la bouche de ventilation. Cherchez des grains noirs et des étuis. Photographiez tout pendant l’état des lieux et faites-le inscrire. Si des traces existent, demandez un traitement avant l’arrivée de vos meubles.' },
    { q: 'Un traitement collectif est affiché dans mon hall au Plateau : dois-je ouvrir ma porte ?', a: 'Nous vous le conseillons vivement, même si vous n’avez rien vu. Un logement sauté peut servir de refuge et faire échouer le travail réalisé chez les autres. Si la date ne convient pas, prévenez le gestionnaire pour obtenir un autre créneau. Préparez l’accès à l’évier et au réfrigérateur, cela suffit dans un premier temps.' },
    { q: 'Je rentre du travail par le dernier RER : pouvez-vous venir le soir ?', a: 'Oui, nous proposons des créneaux en soirée et le week-end, au même tarif. L’heure exacte dépend de la tournée et se fixe au téléphone. Une visite tardive a un avantage : les blattes germaniques sont actives la nuit, et l’on peut observer leurs trajets en éteignant la cuisine quelques minutes.' },
    { q: 'Ma maison de Grand Bourg a une douche au sous-sol que personne n’utilise : est-ce un problème ?', a: 'Cela peut le devenir. L’eau du siphon s’évapore et l’évacuation reste ouverte, ce qui peut laisser passer une blatte orientale. Faites couler l’eau une fois par mois et posez un bouchon sur la bonde. Si des insectes noirs sont déjà là, photographiez-les avant de verser quoi que ce soit dans le conduit.' },
    { q: 'La proximité de la Seine et du lac des Docks amène-t-elle des cafards ?', a: 'Non, rien ne permet de l’affirmer. La blatte des cuisines vit dans les logements et voyage avec nos affaires. La blatte noire recherche les caves et les canalisations d’un bâtiment, qu’il soit proche du fleuve ou perché sur le plateau. Nous contrôlons vos évacuations, pas le bord du lac.' },
    { q: 'Le jour du traitement, dois-je être présent ?', a: 'Oui, au moins au début. Vous connaissez les horaires et les endroits où vous avez vu les insectes. Une personne de confiance peut vous remplacer si vous lui laissez vos notes et un numéro où vous joindre. Il faudra seulement qu’elle puisse signer le document de passage et vous transmettre les consignes.' },
    { q: 'Combien de temps dure la visite pour un appartement de trois ou quatre pièces ?', a: 'Nous ne donnons pas de durée fixe, car l’accès aux meubles change tout. Un évier vidé et un réfrigérateur dégagé raccourcissent la visite. Une cuisine encastrée sans trappe l’allonge. Après vos photos, nous pouvons vous indiquer une fourchette, afin que vous organisiez la garde des enfants ou votre retour au travail.' },
    { q: 'Puis-je cuisiner le soir même ?', a: 'Avec un traitement au gel seul, oui : essuyez les plans de travail et évitez les endroits indiqués par le technicien. Si une pulvérisation a eu lieu, respectez d’abord le délai de retour qu’il vous donne, puis aérez. Rangez les restes au réfrigérateur et sortez la poubelle, pour que l’appât n’ait aucun rival.' },
    { q: 'Au bout de trois jours, je vois toujours des cafards : faut-il vous rappeler ?', a: 'Non, pas encore, sauf si leur nombre explose ou qu’ils gagnent une nouvelle pièce. Trois jours sont trop courts pour juger. Attendez la fin de la première semaine, photographiez les pièges et envoyez-nous l’image. D’ici là, aucun aérosol : il éloignerait les blattes du gel et brouillerait la lecture.' },
    { q: 'Pourquoi un retour après un mois si je n’en vois plus ?', a: 'Parce que des œufs peuvent éclore après la disparition des adultes. Un contrôle fait trop tôt les manquerait. Il n’est pas systématique : le devis indique s’il est prévu, à quel moment et dans quelles pièces. Dans un cas léger, une simple photo de vos pièges peut suffire à répondre.' },
    { q: 'Les cafards reviennent chaque hiver chez moi : est-ce une nouvelle invasion ?', a: 'Pas forcément. Il peut s’agir de la même colonie, restée dans un refuge jamais traité, qui se fait remarquer quand le logement se réchauffe. Donnez-nous les dates des années précédentes et les produits utilisés. Nous examinerons en priorité les passages de tuyaux chauds, le ballon et le mur partagé avec le voisin.' },
    { q: 'Je pars trois semaines en vacances : traiter avant ou après ?', a: 'Avant, si possible quelques jours plus tôt, pour vérifier que tout se passe bien. Une cuisine inoccupée laisse le gel sans concurrence. Videz la poubelle, débranchez les petits appareils, remplissez les siphons. Au retour, regardez les pièges avant de passer la serpillière, puis envoyez-nous une photo.' },
    { q: 'Mon entreprise est au Bois de l’Épine : le week-end suffit-il pour traiter une salle de pause ?', a: 'Il suffit pour l’intervention elle-même. L’effet de l’appât, lui, se juge sur une semaine ou plus. Nous programmons la pose après la fermeture, un premier relevé la semaine suivante et un second si nécessaire. Demandez à chacun de reprendre ses provisions le vendredi, sinon le gel devra rivaliser avec les biscuits.' },
    { q: 'Un hôtel de Ris-Orangis peut-il garder ses chambres ouvertes pendant le traitement ?', a: 'Oui, pour celles qui ne sont pas concernées. La chambre signalée est mise de côté, ainsi que celles qui la touchent, le temps de les contrôler. L’office et la buanderie sont inspectés dans la foulée. L’Insee recense un hôtel de 52 chambres dans la commune : à cette échelle, un plan par étage tient sur une page.' },
    { q: 'Un cafard dans la chambre de mon fils : faut-il traiter toute la maison ?', a: 'Non, pas d’emblée. L’insecte peut suivre un verre de lait, un goûter ou un tuyau de radiateur. Nous contrôlons la chambre, la salle de bains voisine et la cuisine, puis nous traitons les seuls endroits positifs. Voyez aussi [que faire d’un cafard dans une chambre](/blog/cafard-dans-la-chambre).' },
    { q: 'En cas d’urgence un dimanche, que se passe-t-il quand j’appelle ?', a: 'Vous nous dites où sont les insectes, combien, et qui vit là. Nous vous indiquons les gestes à faire tout de suite et le premier créneau disponible, sans promettre une heure que nous ne tiendrions pas. Le numéro est le **07 68 07 72 19**. L’**urgence** du dimanche n’est pas facturée plus cher.' },
    { q: 'Quelles villes proches de Ris-Orangis avez-vous au programme ?', a: 'La voisine directe est [Évry-Courcouronnes](/cafards/evry-courcouronnes), au sud-est. Sans être limitrophes, [Viry-Châtillon](/cafards/viry-chatillon) et [Sainte-Geneviève-des-Bois](/cafards/sainte-genevieve-des-bois) ont aussi leur page. Pour Grigny, Bondoufle, Fleury-Mérogis, Draveil ou Soisy-sur-Seine, appelez-nous et parcourez la page [cafards en Essonne](/cafards/essonne).' },
    { q: 'Et après un an, que devient la garantie ?', a: 'Elle prend fin à la date écrite sur l’attestation. Rien ne vous empêche de garder un ou deux pièges en place et de nous envoyer une photo en cas de doute, l’avis reste gratuit. Pour un commerce ou un immeuble, un suivi régulier peut prendre le relais, avec un devis à part.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_RIS,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Ris-Orangis (91130) : sept dates et délais à connaître',
      points: [
        '**Aujourd’hui** : une photo, une date, trois pièges. Aucun aérosol.',
        '**Dans la foulée** : un message au bailleur ou au syndic si le logement est loué ou en copropriété.',
        '**Au téléphone** : un prix dès 120 € TTC pour un T1 ou un T2, un devis gratuit pour le reste ([voir les tarifs](/tarifs/cafards)).',
        '**Le jour du passage** : l’évier vidé, le réfrigérateur accessible, les clés des trappes demandées.',
        '**À sept jours** : le premier bilan, pas avant.',
        '**À trente jours environ** : la fin probable des éclosions, donc le bon moment pour contrôler.',
        '**Pendant douze mois** : la garantie, attestation en main.',
      ],
    },
    barometre: 'Les délais cités ici proviennent de travaux universitaires et de fiches encyclopédiques. Les chiffres de logement sortent du recensement. Aucune de ces sources ne compte les cafards à Ris-Orangis, et nous n’avons pas de statistique communale à vous montrer. Pour comprendre d’où viennent les trente jours, lisez [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'La galerie qui suit réunit des clichés de nos interventions. Chez vous, le jour 1 commencera par le dessous de l’évier et le fond des placards. La page [cafards et blattes, notre service](/services/cafards-blattes) complète ces images par des explications.',
    methodes: {
      titre: 'Agir tout de suite, agir longtemps : la durée d’action de chaque méthode contre les cafards',
      intro: 'Certaines techniques frappent à l’instant, d’autres travaillent en silence pendant des semaines. Un bon traitement combine les deux, dans le bon ordre.',
      items: [
        { t: 'Effet immédiat : la vapeur sèche', x: 'Elle tue au contact, adultes et œufs compris, quand la chaleur les atteint. Son action s’arrête avec l’appareil. Nous l’utilisons en début de visite, sur carrelage et métal, avant de déposer l’appât.' },
        { t: 'Effet en quelques jours : le gel appât', x: 'La blatte mange, repart et meurt dans son refuge. Il faut sept jours ou plus pour un net recul, mais le résultat dépasse celui des pulvérisations, note l’université de Californie. C’est le cœur de notre calendrier.' },
        { t: 'Effet ciblé : l’insecticide pulvérisé', x: 'Il sert dans les vides, les caves et les gaines quand la population est forte. La pièce se libère pendant l’application et le séchage. Jamais sur le gel, sous peine de détourner les insectes de l’appât.' },
        { t: 'Effet de contrôle : les pièges datés', x: 'Ils ne vident pas une colonie. Ils mesurent. Le même piège, relevé au même endroit chaque semaine, donne une courbe que tout le monde comprend, du locataire au gestionnaire.' },
        { t: 'Effet durable : le rebouchage', x: 'On ferme les passages autour des tuyaux à la fin, lorsque plus rien ne bouge. Fermer dès le premier jour pousserait des blattes à chercher une autre sortie, peut-être chez le voisin.' },
      ],
    },
    pourquoi: {
      titre: 'Six engagements de calendrier que nous prenons envers les Rissois',
      items: [
        { t: 'Répondre à une photo', x: 'Un avis vous est donné avant tout déplacement, même s’il se résume à « ce n’est pas un cafard ».' },
        { t: 'Annoncer un créneau crédible', x: 'Nous préférons une heure réaliste à une promesse intenable.' },
        { t: 'Écrire les étapes', x: 'Le devis mentionne ce qui est fait le premier jour, ce qui est contrôlé ensuite et ce qui vous revient.' },
        { t: 'Envoyer un technicien certifié', x: 'Le **Certibiocide** conditionne l’usage des biocides professionnels. Chacun de nos applicateurs en est titulaire.' },
        { t: 'Rester joignable entre deux dates', x: 'Une question à la fin de la première semaine ? Un message avec une photo suffit, nous n’attendons pas le prochain passage pour répondre.' },
        { t: 'Dire quand c’est terminé', x: 'Des pièges vides, un contrôle fait, une attestation remise. Si le doute persiste, nous le disons aussi.' },
      ],
    },
    attente: {
      titre: 'Compte à rebours avant le traitement à Ris-Orangis : que faire des cafards d’ici là ?',
      faire: [
        '**Trois jours avant** : demander au gardien l’accès aux gaines et au sous-sol.',
        '**Deux jours avant** : terminer les paquets entamés ou les enfermer.',
        '**La veille** : vider le meuble sous évier et sortir les ordures.',
        '**Le matin même** : relever les pièges et les photographier avec l’heure.',
        '**À l’arrivée** : signaler les animaux, les allergies et les pièces occupées par un bébé.',
      ],
      eviter: [
        'Avancer la date avec un **fumigène** acheté en urgence.',
        'Reporter le rendez-vous parce que l’on **ne voit plus rien** depuis deux nuits.',
        'Décaper la cuisine à la **javel** juste avant la pose du gel.',
        'Laisser un **voisin absent** sans l’avoir signalé au bailleur.',
        'Déplacer les **pièges** d’une pièce à l’autre pour voir.',
      ],
      note: 'Pressé d’en finir ? Vérifiez d’abord [ce que fait vraiment un fumigène](/blog/fumigene-anti-cafard) : le raccourci peut coûter plusieurs semaines.',
    },
    tarifsIntro: 'Une seule date ou trois rendez-vous, un logement ou une cage d’escalier : c’est le calendrier qui fait le prix, autant que la surface. Nous l’écrivons sur le devis, gratuit, avec le nombre de passages prévus. Un créneau du soir ou du dimanche coûte la même somme qu’un mardi à dix heures.',
    garantie: {
      titre: 'Douze mois de garantie contre les cafards à Ris-Orangis : le mode d’emploi, mois après mois',
      paras: [
        '**Le premier mois**, quelques insectes tardifs peuvent encore se montrer : signalez-les, ils font partie du suivi. **À partir du deuxième**, toute blatte vue dans une pièce traitée justifie un message. Nous comparons avec les relevés du départ et nous revenons, la **garantie d’un an** étant prévue pour cela.',
        '**En cours d’année**, gardez deux pièges sous l’évier et changez-les quand ils se couvrent de poussière. Prévenez-nous si le logement voisin change d’occupant ou si des travaux ouvrent une gaine. **Au douzième mois**, un dernier regard derrière le réfrigérateur ferme le dossier, ou nous permet d’agir pendant qu’il est encore ouvert.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtel, bureaux et foyers de Ris-Orangis : planifier les contrôles de cafards sur l’année',
      intro: 'Un professionnel n’attend pas le premier insecte pour ouvrir son agenda. Dans l’alimentaire, le règlement (CE) 852/2004 exige des procédures contre les nuisibles, et un calendrier rempli en est une bonne preuve.',
      items: [
        { t: 'Restauration', x: 'Un passage calé sur le jour de fermeture, des relevés réguliers, un point complet avant l’été et avant les fêtes. L’ensemble alimente votre [plan de lutte contre les nuisibles](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Hôtellerie', x: 'Contrôle des offices à chaque saison, chambre isolée dès le premier signalement, remise en vente après vérification et trace écrite.' },
        { t: 'Bureaux et locaux d’activités', x: 'Traitement le vendredi, relevé la semaine suivante. Une affichette rappelle de vider le réfrigérateur commun avant le week-end.' },
        { t: 'Foyers et Ehpad', x: 'Les dates tiennent compte des repas, des soins et des visites. Chaque unité a sa fiche, chaque passage son compte rendu.' },
      ],
    },
    prevention: {
      titre: 'Une année sans cafards dans un logement rissois : cinq rendez-vous à noter',
      items: [
        { t: 'Janvier, après les cadeaux', x: 'Emballages dehors, nouveaux appareils inspectés, anciens appareils nettoyés avant d’être donnés.' },
        { t: 'Avril, le ménage de printemps', x: 'Tirez le réfrigérateur, aspirez la grille, éclairez la plinthe. C’est la tâche que tout le monde remet, et celle qui rapporte le plus.' },
        { t: 'Juillet, avant les valises', x: 'Siphons pleins, fruits mangés, gamelles lavées. Laissez un piège daté sous l’évier : il vous racontera l’été.' },
        { t: 'Septembre, la rentrée', x: 'Videz sacs de sport et cartables, vérifiez les meubles achetés pour la chambre d’étudiant avant de les monter.' },
        { t: 'Novembre, le chauffage', x: 'Regardez autour des tuyaux qui se remettent à chauffer. Un trou ? Demandez au bailleur ou au plombier de le fermer.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Ris-Orangis (91130) : la première heure compte, la première semaine aussi',
      paras: [
        '**Dans l’heure**, mettez les aliments sous couvercle, éloignez le lit du bébé du mur de la cuisine et enfermez un insecte dans un bocal. Un commerce arrête la zone touchée et note l’heure. Puis appelez le **07 68 07 72 19**, disponible tous les jours de la semaine.',
        '**Dans la semaine**, laissez le traitement avancer. L’**exterminateur** réduit d’abord la gêne visible, puis l’appât atteint ceux que vous ne voyez pas. Si la situation s’aggrave entre-temps, un message suffit pour modifier le programme.',
      ],
    },
    mairieNote: 'Les services de la ville de Ris-Orangis ne traitent pas les cafards d’un appartement privé. L’ordre des démarches est le suivant : le **bailleur** ou le **syndic** d’abord, une relance écrite ensuite, et la mairie si l’hygiène de l’immeuble reste dégradée malgré vos courriers datés. Joignez-en des copies.',
  },
}

export default fiche
